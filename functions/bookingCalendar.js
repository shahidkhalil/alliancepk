const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");
const { applyCors, clientIp, stripHeaderInjection } = require("./lib/security");
const { checkRateLimit } = require("./lib/cache");
const { localPartsInTz, makeUtcFromZoned } = require("./lib/appointmentTime");

const GMAIL_USER = defineSecret("GMAIL_USER");
const GMAIL_APP_PASSWORD = defineSecret("GMAIL_APP_PASSWORD");

const TIMEZONE = "America/Chicago";
const SLOT_MINUTES = 30;
const MAX_DAYS = 21;
const MINIMUM_NOTICE_HOURS = 2;
const HOLD_MINUTES = 10;
const DAILY_LIMIT_PER_IP = 30;

function clean(value, max = 160) {
  return stripHeaderInjection(typeof value === "string" ? value : "", max);
}

function dateKey(parts) {
  return `${parts.year}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
}

function addDays(parts, amount) {
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + amount, 12));
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

function weekday(parts) {
  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day, 12)).getUTCDay();
}

function businessWindow(parts) {
  const day = weekday(parts);
  if (day >= 1 && day <= 5) return { startHour: 9, endHour: 17 };
  if (day === 6) return { startHour: 10, endHour: 14 };
  return null;
}

function overlaps(start, end, period) {
  return start < period.end && end > period.start;
}

function timestampDate(value) {
  if (!value) return null;
  if (typeof value.toDate === "function") return value.toDate();
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

async function reservedPeriods(db, rangeStart, rangeEnd) {
  const snapshot = await db
    .collection("booking_slots")
    .where("start", ">=", admin.firestore.Timestamp.fromDate(rangeStart))
    .where("start", "<", admin.firestore.Timestamp.fromDate(rangeEnd))
    .get();
  const staleBefore = Date.now() - HOLD_MINUTES * 60 * 1000;

  return snapshot.docs.flatMap((doc) => {
    const data = doc.data();
    const start = timestampDate(data.start);
    const end = timestampDate(data.end);
    const createdAt = timestampDate(data.createdAt);
    const activeHold =
      data.status === "holding" && (!createdAt || createdAt.getTime() >= staleBefore);
    if (!start || !end || (data.status !== "booked" && !activeHold)) return [];
    return [{ start, end }];
  });
}

async function blackoutPeriods(db, rangeStart, rangeEnd) {
  const snapshot = await db
    .collection("booking_blackouts")
    .where("start", "<", admin.firestore.Timestamp.fromDate(rangeEnd))
    .get();

  return snapshot.docs.flatMap((doc) => {
    const data = doc.data();
    const start = timestampDate(data.start);
    const end = timestampDate(data.end);
    if (data.active === false || !start || !end || end <= rangeStart) return [];
    return [{ start, end }];
  });
}

async function getAvailability(db) {
  const now = new Date();
  const today = localPartsInTz(now, TIMEZONE);
  const firstDay = { year: today.year, month: today.month, day: today.day };
  const lastDay = addDays(firstDay, MAX_DAYS);
  const rangeStart = makeUtcFromZoned(
    firstDay.year,
    firstDay.month,
    firstDay.day,
    0,
    0,
    TIMEZONE
  );
  const rangeEnd = makeUtcFromZoned(
    lastDay.year,
    lastDay.month,
    lastDay.day,
    23,
    59,
    TIMEZONE
  );
  const [reserved, blackouts] = await Promise.all([
    reservedPeriods(db, rangeStart, rangeEnd),
    blackoutPeriods(db, rangeStart, rangeEnd),
  ]);
  const unavailable = [...reserved, ...blackouts];
  const minimumNotice = new Date(now.getTime() + MINIMUM_NOTICE_HOURS * 60 * 60 * 1000);
  const days = [];

  for (let offset = 0; offset < MAX_DAYS; offset += 1) {
    const parts = addDays(firstDay, offset);
    const hours = businessWindow(parts);
    if (!hours) continue;
    const slots = [];

    for (let hour = hours.startHour; hour < hours.endHour; hour += 1) {
      for (const minute of [0, 30]) {
        const start = makeUtcFromZoned(
          parts.year,
          parts.month,
          parts.day,
          hour,
          minute,
          TIMEZONE
        );
        const end = new Date(start.getTime() + SLOT_MINUTES * 60 * 1000);
        if (
          start <= minimumNotice ||
          unavailable.some((period) => overlaps(start, end, period))
        ) {
          continue;
        }
        slots.push(start.toISOString());
      }
    }

    if (slots.length) days.push({ date: dateKey(parts), slots });
  }

  return days;
}

async function sendConfirmation(booking, start, user, pass) {
  const emailUser = String(user || "").trim();
  const emailPass = String(pass || "").replace(/\s+/g, "");
  if (!emailUser || !emailPass || !booking.email) return;
  const when = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(start);
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: emailUser, pass: emailPass },
  });
  await transporter.sendMail({
    from: `"Alliance Tech" <${emailUser}>`,
    to: booking.email,
    subject: `Strategy call confirmed — ${when}`,
    text: [
      `Hi ${booking.name},`,
      "",
      `Your free strategy call with Alliance Tech is confirmed for ${when}.`,
      `Duration: ${SLOT_MINUTES} minutes`,
      booking.clinicName ? `Clinic: ${booking.clinicName}` : null,
      "",
      "We’ll use the call to identify where patients are dropping off and recommend the highest-impact next step.",
      "",
      "Need to reschedule? Reply to this email.",
      "",
      "— Alliance Tech",
    ]
      .filter(Boolean)
      .join("\n"),
  });
}

exports.bookingCalendar = onRequest(
  {
    region: "asia-south1",
    cors: false,
    timeoutSeconds: 30,
    memory: "256MiB",
    secrets: [GMAIL_USER, GMAIL_APP_PASSWORD],
  },
  async (req, res) => {
    if (applyCors(req, res)) return;
    if (req.method !== "POST") {
      res.status(405).json({ error: "Use POST" });
      return;
    }

    const ip = clientIp(req);
    if (!(await checkRateLimit(ip, DAILY_LIMIT_PER_IP, "booking_calendar"))) {
      res.status(429).json({ error: "Too many booking requests. Please try again later." });
      return;
    }

    const db = admin.firestore();
    try {
      const action = clean(req.body?.action, 30);

      if (action === "availability") {
        const days = await getAvailability(db);
        res.status(200).json({
          days,
          timezone: TIMEZONE,
          slotMinutes: SLOT_MINUTES,
        });
        return;
      }

      if (action !== "book") {
        res.status(400).json({ error: "Unknown action." });
        return;
      }

      const booking = {
        name: clean(req.body?.name, 120),
        email: clean(req.body?.email, 160).toLowerCase(),
        phone: clean(req.body?.phone, 40),
        clinicName: clean(req.body?.clinicName, 160),
        clinicType: clean(req.body?.clinicType, 80),
        message: clean(req.body?.message, 1000),
      };
      const start = new Date(req.body?.start);
      const end = new Date(start.getTime() + SLOT_MINUTES * 60 * 1000);
      const parts = Number.isNaN(start.getTime()) ? null : localPartsInTz(start, TIMEZONE);
      const hours = parts ? businessWindow(parts) : null;
      const validMinute = parts && (parts.minute === 0 || parts.minute === 30);
      const validHour = parts && hours && parts.hour >= hours.startHour && parts.hour < hours.endHour;

      if (
        !booking.name ||
        !booking.email.includes("@") ||
        booking.phone.replace(/\D/g, "").length < 7 ||
        Number.isNaN(start.getTime()) ||
        start <= new Date(Date.now() + MINIMUM_NOTICE_HOURS * 60 * 60 * 1000) ||
        !validMinute ||
        !validHour
      ) {
        res
          .status(400)
          .json({ error: "Please choose a valid time and complete your contact details." });
        return;
      }

      const blackouts = await blackoutPeriods(db, start, end);
      if (blackouts.some((period) => overlaps(start, end, period))) {
        res.status(409).json({ error: "That time is unavailable. Please choose another slot." });
        return;
      }

      const slotId = start.toISOString().replace(/[.:]/g, "-");
      const slotRef = db.collection("booking_slots").doc(slotId);
      await db.runTransaction(async (transaction) => {
        const existing = await transaction.get(slotRef);
        if (existing.exists) {
          const data = existing.data();
          const createdAt = timestampDate(data.createdAt);
          const activeHold =
            data.status === "holding" &&
            (!createdAt || createdAt.getTime() >= Date.now() - HOLD_MINUTES * 60 * 1000);
          if (data.status === "booked" || activeHold) throw new Error("SLOT_TAKEN");
        }
        transaction.set(slotRef, {
          start: admin.firestore.Timestamp.fromDate(start),
          end: admin.firestore.Timestamp.fromDate(end),
          status: "holding",
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });
      });

      try {
        const leadRef = db.collection("leads").doc();
        const batch = db.batch();
        batch.set(leadRef, {
          ...booking,
          source: "website_booking",
          preferredTime: start.toISOString(),
          appointmentAt: admin.firestore.Timestamp.fromDate(start),
          timezone: TIMEZONE,
          bookingSlotId: slotId,
          completionStatus: "complete",
          status: "new",
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });
        batch.set(
          slotRef,
          {
            status: "booked",
            leadId: leadRef.id,
            name: booking.name,
            email: booking.email,
            phone: booking.phone,
            clinicName: booking.clinicName,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          },
          { merge: true }
        );
        await batch.commit();
        await sendConfirmation(
          booking,
          start,
          GMAIL_USER.value(),
          GMAIL_APP_PASSWORD.value()
        ).catch((error) => console.warn("Booking confirmation failed:", error.message));

        res.status(200).json({
          ok: true,
          reference: leadRef.id.slice(0, 6).toUpperCase(),
          start: start.toISOString(),
          timezone: TIMEZONE,
        });
      } catch (error) {
        await slotRef.delete().catch(() => {});
        throw error;
      }
    } catch (error) {
      if (error.message === "SLOT_TAKEN") {
        res.status(409).json({ error: "That time was just booked. Please choose another slot." });
        return;
      }
      console.error("Booking calendar failed:", error);
      res.status(500).json({ error: "We couldn't complete the booking. Please try again." });
    }
  }
);
