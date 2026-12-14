import type { MarketId } from "@/lib/market";

export type TextCard = { title: string; desc: string };
export type StatItem = { stat: string; label: string };
export type FaqItem = { q: string; a: string };
export type CapabilityTag = { label: string; href: string };
export type WorkflowStep = {
  verb: string;
  title: string;
  desc: string;
  outcome: string;
  href: string;
  feed: string[];
};
export type ProcessStep = { num: string; title: string; time: string; desc: string };
export type HeroSystem = { title: string; description: string };
export type ServiceHeroCopy = {
  badge: string;
  headline: string;
  highlight: string;
  subheadline: string;
};

export type MarketPageContent = {
  hero: {
    badge: string;
    h1Before: string;
    h1Highlight: string;
    sub: string;
    proof: string;
    proofLinkLabel: string;
    primaryPlanCta: string;
    demoLabel: string;
    systems: HeroSystem[];
    stats: StatItem[];
  };
  problems: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    blurb: string;
    cards: TextCard[];
    ctaTitle: string;
    ctaSub: string;
    ctaLabel: string;
  };
  forWho: {
    badge: string;
    titleBefore: string;
    titleHighlight: string;
    subtitle: string;
    clinicTypes: string[];
    outcomes: TextCard[];
    ctaLabel: string;
    trustLine: string;
  };
  solutions: {
    workflow: WorkflowStep[];
    locationTitle: string;
    locationSub: string;
    locationCta: string;
    locationHref: string;
  };
  aiReceptionist: {
    badge: string;
    titleBefore: string;
    titleHighlight: string;
    blurb: string;
    capabilities: string[];
    demoMessages: { from: "patient" | "ai"; text: string; confirmed?: boolean }[];
  };
  process: {
    badge: string;
    titleBefore: string;
    titleHighlight: string;
    subtitle: string;
    steps: ProcessStep[];
    footerNote: string;
    ctaLabel: string;
  };
  auditPromo: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    blurb: string;
    ctaLabel: string;
    chatScoreLine: string;
  };
  guarantee: {
    eyebrow: string;
    titleBefore: string;
    titleHighlight: string;
    p1: string;
    p2: string;
    ctaLabel: string;
    items: TextCard[];
    stats: StatItem[];
  };
  faq: { badge: string; titleBefore: string; titleHighlight: string; items: FaqItem[] };
  capability: { rowOne: CapabilityTag[]; rowTwo: CapabilityTag[] };
  whatsappDemo: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    blurb: string;
    bullets: string[];
    ctaLabel: string;
    messages: { from: string; text: string; time: string }[];
  };
  ehr: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    blurb: string;
    bullets: string[];
    ctaLabel: string;
  };
  mapsMockup: { clinicName: string; locationLine: string };
  seoMockup: {
    query: string;
    results: { name: string; url: string; you: boolean; snippet: string }[];
  };
  aboutHero: {
    eyebrow: string;
    brand: string;
    titleBefore: string;
    titleHighlight: string;
    sub: string;
    trustItems: string[];
    strategyCta: string;
  };
  aboutBody: {
    storyHighlight: string;
    whoSubtitle: string;
  };
  products: Record<string, { blurb: string; cta?: string }>;
  serviceHeroes: Record<string, ServiceHeroCopy>;
  navHideHrefs: string[];
};

const us: MarketPageContent = {
  hero: {
    badge: "Clinic Automation Experts",
    h1Before: "Automate Your Clinic.",
    h1Highlight: "Never Miss a Patient.",
    sub: "Alliance Tech builds AI automation for healthcare clinics — answering calls, handling messages, and booking appointments 24/7 so your team can focus on care.",
    proof:
      "Typical answer time is about 5 seconds — the appointment is booked while your front desk is with a patient.",
    proofLinkLabel: "See how Maya books",
    primaryPlanCta: "See Maya plans",
    demoLabel: "Try the live demo",
    systems: [
      { title: "Maya AI Receptionist", description: "Answers every call — day, night, and weekends." },
      { title: "Patient messaging", description: "Website chat that replies and qualifies instantly." },
      { title: "Auto booking", description: "Turns inquiries into confirmed appointments." },
    ],
    stats: [
      { stat: "100+", label: "Clinics Automated" },
      { stat: "24/7", label: "AI Front Desk" },
      { stat: "0", label: "Missed-Call Target" },
      { stat: "30–60", label: "Days to Results" },
    ],
  },
  problems: {
    badge: "WHERE CLINICS LOSE PATIENTS",
    titleLine1: "Manual Front-Desk Work Is",
    titleHighlight: "Costing You Appointments",
    blurb:
      "After auditing 100+ clinics across the United States, the same six gaps show up — and every one of them can be automated.",
    cards: [
      {
        title: "Calls answered by voicemail",
        desc: "Most patients who can't reach you on the first try call the next clinic. Every unanswered ring is revenue walking out the door.",
      },
      {
        title: "Messages sitting unread",
        desc: "Website chat, WhatsApp, and form inquiries pile up while your front desk is with patients. Automation replies in seconds.",
      },
      {
        title: "Manual back-and-forth booking",
        desc: "Phone tag to find an open slot costs your team hours a week. Automated booking closes the appointment on the first contact.",
      },
      {
        title: "No-shows nobody follows up",
        desc: "Without automated reminders and recovery, empty chairs stay empty. Reminders run themselves once they're set up.",
      },
      {
        title: "Paperwork and admin overload",
        desc: "Intake forms, records, and billing done by hand slow your clinic down and introduce errors that erode patient trust.",
      },
      {
        title: "Leads that go cold",
        desc: "Ad clicks and search traffic mean nothing if follow-up depends on someone remembering. Workflows never forget.",
      },
    ],
    ctaTitle: "Sound familiar? Every one of these is automatable.",
    ctaSub: "We've automated all six for clinics across the United States — we can do it for yours.",
    ctaLabel: "See What We Automate →",
  },
  forWho: {
    badge: "WHO WE AUTOMATE FOR",
    titleBefore: "Automation Built for",
    titleHighlight: "Healthcare Clinics",
    subtitle:
      "Any outpatient practice that runs on appointments — where every missed call and slow reply is a lost patient.",
    clinicTypes: [
      "Dental",
      "Dermatology",
      "Aesthetic / Med Spa",
      "Chiropractic",
      "Physio & Rehab",
      "Urgent Care",
      "ENT",
      "Primary Care",
      "Specialty Clinics",
    ],
    outcomes: [
      {
        title: "Every call answered",
        desc: "AI picks up when your front desk can't — nights, weekends, and busy hours.",
      },
      {
        title: "Instant replies",
        desc: "WhatsApp, chat, and form inquiries get a response in seconds, not hours.",
      },
      {
        title: "Bookings on autopilot",
        desc: "Qualified patients land on your calendar without phone tag.",
      },
      {
        title: "Fewer no-shows",
        desc: "Automated reminders and follow-ups keep chairs filled.",
      },
    ],
    ctaLabel: "See Maya plans →",
    trustLine: "Built for US healthcare clinics — solo practices to multi-location groups.",
  },
  solutions: {
    workflow: [
      {
        verb: "Answer",
        title: "Maya AI Receptionist",
        desc: "Every call gets picked up — nights, weekends, and peak hours — in your clinic's voice.",
        outcome: "0 missed calls",
        href: "/ai-receptionist",
        feed: [
          "Incoming call · 7:42 PM",
          "AI: “Thanks for calling — how can I help?”",
          "Patient qualified → sent to booking",
        ],
      },
      {
        verb: "Reply",
        title: "WhatsApp & Chat AI",
        desc: "Messages get an instant answer, the patient is qualified, and nothing sits unread.",
        outcome: "Replies in seconds",
        href: "/whatsapp-ai-automation",
        feed: [
          "New WhatsApp message received",
          "AI replied in 4 seconds",
          "Treatment + insurance confirmed",
        ],
      },
      {
        verb: "Book",
        title: "Auto Booking",
        desc: "Open slots are offered and confirmed automatically — no phone tag, no waiting.",
        outcome: "Booked on first contact",
        href: "/ai-receptionist",
        feed: [
          "Checking live calendar availability",
          "Tue 10:30 AM offered and accepted",
          "Appointment written to your system",
        ],
      },
      {
        verb: "Remind",
        title: "App & Reminders",
        desc: "Confirmations, reminders, and recovery messages run themselves so chairs stay full.",
        outcome: "Fewer no-shows",
        href: "/clinic-mobile-app",
        feed: [
          "Confirmation sent instantly",
          "Reminders at 24h and 2h before",
          "Missed? Rebooking offer goes out",
        ],
      },
      {
        verb: "Record",
        title: "Records & Admin",
        desc: "Intake, charting, and billing stay paperless and connected to every booking.",
        outcome: "100% paperless",
        href: "/ehr-platform",
        feed: [
          "Digital intake completed before arrival",
          "Chart and billing updated",
          "Zero paperwork at the front desk",
        ],
      },
    ],
    locationTitle: "Houston-based — automating clinics across the United States",
    locationSub: "Houston · Los Angeles · Chicago · Dallas · and beyond",
    locationCta: "Houston Clinics →",
    locationHref: "/dental-clinic-houston",
  },
  aiReceptionist: {
    badge: "Product · Maya AI Receptionist",
    titleBefore: "Your Clinic's",
    titleHighlight: "24/7 Maya AI Receptionist",
    blurb:
      "Never lose another patient to a missed call or unanswered message. Maya AI Receptionist handles everything — automatically, intelligently, around the clock.",
    capabilities: [
      "Answers patient questions instantly, 24/7",
      "Books appointments automatically",
      "Sends confirmation & reminders",
      "Handles FAQs without staff intervention",
      "Qualifies leads before follow-up",
      "Works via phone, website chat & voice",
    ],
    demoMessages: [
      { from: "patient", text: "How much is teeth whitening?" },
      {
        from: "ai",
        text: "From $300 — in-clinic laser (60 min) or a 14-day take-home kit. Want a free consult?",
      },
      { from: "patient", text: "Yes — Tuesday 3pm works" },
      {
        from: "ai",
        text: "✅ Booked — Tue · 3:00 PM\nFree whitening consult\nReminder sent",
        confirmed: true,
      },
    ],
  },
  process: {
    badge: "HOW IT WORKS",
    titleBefore: "Live Automation in",
    titleHighlight: "Two Weeks",
    subtitle:
      "A clear rollout with no guesswork and no disruption to your clinic. You'll always know what's being automated and why.",
    steps: [
      {
        num: "01",
        title: "Automation Audit",
        time: "Day 1",
        desc: "We map every way a patient reaches you — calls, chat, WhatsApp, forms — and pinpoint exactly where inquiries are being dropped.",
      },
      {
        num: "02",
        title: "Your Automation Blueprint",
        time: "Day 2–3",
        desc: "We show you which workflows to automate first, what each one recovers, and the results to expect in 30, 60, and 90 days.",
      },
      {
        num: "03",
        title: "Build & Connect",
        time: "Day 3–7",
        desc: "We configure your AI receptionist, messaging, booking, and reminders — connected to your calendar and EHR before anything goes live.",
      },
      {
        num: "04",
        title: "Train on Your Clinic",
        time: "Day 7–10",
        desc: "The AI learns your treatments, hours, pricing, and escalation rules, so every answer sounds like your front desk.",
      },
      {
        num: "05",
        title: "Go Live & Tune",
        time: "Day 10–14",
        desc: "We launch, listen to real conversations, and refine handling until bookings land cleanly and nothing needs a human chase.",
      },
      {
        num: "06",
        title: "Monitor & Expand",
        time: "Ongoing",
        desc: "Monthly reporting on calls answered, appointments booked, and no-shows recovered — then we automate the next workflow.",
      },
    ],
    footerNote:
      "Minimum 3–6 month engagement. Just enough time for results to compound and your ROI to become undeniable.",
    ctaLabel: "See Maya plans",
  },
  auditPromo: {
    badge: "Free AI Tool",
    titleLine1: "See What Your Clinic Could Automate",
    titleHighlight: "in 30 Seconds.",
    blurb:
      "Our AI audits your clinic's site with real data — speed, SEO, booking experience, and the competitors outranking you — then shows which gaps automation closes. Free, no signup.",
    ctaLabel: "Audit My Website Free",
    chatScoreLine:
      '⚡ Score: 54/100 — you\'re invisible for "dental implants Houston" and 3 clinics rank above you…',
  },
  guarantee: {
    eyebrow: "RISK-FREE GUARANTEE",
    titleBefore: "Automation That Pays for Itself —",
    titleHighlight: "Or You Don't Pay",
    p1: "Most agencies guess. We audit, prove, and guarantee. The free automation audit shows you exactly where patients are slipping through — whether you hire us or not, you walk away with a clear plan.",
    p2: "For qualifying clinics we guarantee measurable results within 60 days: more calls answered, more appointments booked, fewer no-shows. If we don't deliver, you don't pay. Minimum 3–6 month commitment.",
    ctaLabel: "See Maya plans",
    items: [
      {
        title: "Free automation audit — no strings",
        desc: "We map where inquiries are being dropped and hand you the written plan. You keep it even if you don't work with us.",
      },
      {
        title: "Measurable results in 60 days",
        desc: "We set the KPIs up front: calls answered, appointments booked, no-shows recovered. You watch it live.",
      },
      {
        title: "Works with your existing tools",
        desc: "We connect to the calendar, phone number, and EHR you already use. No rip-and-replace, no downtime for your team.",
      },
      {
        title: "A human behind the automation",
        desc: "One point of contact who knows your clinic and tunes the workflows. Not a ticket system. Not a call centre.",
      },
    ],
    stats: [
      { stat: "100+", label: "Clinics Automated" },
      { stat: "24/7", label: "Always Answering" },
      { stat: "60 days", label: "To Results" },
      { stat: "0", label: "Hidden Fees" },
    ],
  },
  faq: {
    badge: "FAQ",
    titleBefore: "Questions Clinics",
    titleHighlight: "Always Ask",
    items: [
      {
        q: "How does Maya AI Receptionist work?",
        a: "It's connected to your clinic's phone number and website chat. It answers in English, qualifies the patient, and books them directly into your appointment calendar — 24/7 without any staff involvement. WhatsApp is a separate automation service.",
      },
      {
        q: "What does Maya AI Receptionist cost?",
        a: "It's a one-time build: Basic $2,000, Standard $4,000, and Premium $6,000. Optional add-ons (extra conversations, live voice, CRM/EHR sync) can be monthly if you need them.",
      },
      {
        q: "Will Maya AI Receptionist replace my front desk staff?",
        a: "No. It covers missed calls, after-hours inquiries, and overflow so your team can focus on patients in the clinic. Staff can take over any conversation at any time.",
      },
      {
        q: "Can it book appointments into our existing calendar?",
        a: "Yes. Standard and Premium connect to your calendar (and CRM/EHR where needed) so bookings land automatically — no double entry.",
      },
      {
        q: "How long does Maya AI Receptionist setup take?",
        a: "Typically about 5 business days. We train it on your services, prices, hours, and escalation rules, test with your team, then go live.",
      },
      {
        q: "How quickly will I see results?",
        a: "Most clinics see measurable results — more calls answered, website chat replies, and booked appointments — within 30–45 days. We give you a clear month-by-month projection at the start.",
      },
      {
        q: "What is your minimum contract length?",
        a: "We require a minimum commitment of 3–6 months for ongoing growth work. One-time automation builds (like Maya AI Receptionist) are paid once at launch. 90%+ of our clients continue because the ROI speaks for itself.",
      },
      {
        q: "What kinds of clinics do you work with?",
        a: "Healthcare clinics that take appointments — dental, aesthetic/med spa, dermatology, chiropractic, physio, urgent care, ENT, primary care, and other outpatient practices. If patients call, search, and book, we can help fill the calendar.",
      },
      {
        q: "Can I see results before committing?",
        a: "Yes. We offer a free clinic audit with a written report showing exactly where patients are dropping off, what we'd automate first, and what results you could expect. No commitment required.",
      },
    ],
  },
  capability: {
    rowOne: [
      { label: "Maya AI Receptionist", href: "/ai-receptionist" },
      { label: "WhatsApp AI", href: "/whatsapp-ai-automation" },
      { label: "Clinic Websites", href: "/clinic-website-design" },
      { label: "Local SEO", href: "/local-seo-for-clinics" },
      { label: "Google Ads", href: "/digital-marketing-for-clinics" },
      { label: "Patient App", href: "/clinic-mobile-app" },
    ],
    rowTwo: [
      { label: "EHR Platform", href: "/ehr-platform" },
      { label: "SEO for Clinics", href: "/seo-for-clinics" },
      { label: "Free Website Audit", href: "/free-website-audit" },
      { label: "Houston Clinics", href: "/dental-clinic-houston" },
      { label: "Dental Growth", href: "/dental-clinic-growth" },
      { label: "Aesthetic Clinics", href: "/aesthetic-clinic-growth" },
    ],
  },
  whatsappDemo: {
    badge: "WHATSAPP AI AUTOMATION",
    titleLine1: "Your WhatsApp Books Patients",
    titleHighlight: "While You Sleep",
    blurb:
      "American patients prefer WhatsApp over phone calls. Our AI replies instantly in English, qualifies the patient, and books the appointment — all automatically, 24/7.",
    bullets: [
      "Instant replies in under 5 seconds",
      "English — natural conversation",
      "Books directly into your calendar",
      "Handles pricing, FAQ, directions",
      "Sends reminders to cut no-shows",
    ],
    ctaLabel: "Get WhatsApp AI for My Clinic",
    messages: [
      { from: "patient", text: "Hi, what are your clinic hours?", time: "9:02 AM" },
      {
        from: "ai",
        text: "Hello! We're open 9 AM to 7 PM, Monday through Saturday. Would you like to book an appointment?",
        time: "9:02 AM",
      },
      { from: "patient", text: "Yes, I need an appointment for a teeth cleaning", time: "9:03 AM" },
      {
        from: "ai",
        text: "Sure! What's your name and preferred date/time? I'll book it for you right now. 😊",
        time: "9:03 AM",
      },
      { from: "patient", text: "John Miller, tomorrow Saturday 11am", time: "9:04 AM" },
      {
        from: "ai",
        text: "✅ Done! John Miller — Saturday 11 AM. Confirmation sent. See you at the clinic!",
        time: "9:04 AM",
      },
    ],
  },
  ehr: {
    badge: "EHR PLATFORM",
    titleLine1: "Replace Your Paper Register",
    titleHighlight: "Go Fully Digital",
    blurb:
      "Built for dental and aesthetic clinics across the United States. Patient records, appointments, prescriptions, and billing — all on one screen, accessible from any device.",
    bullets: [
      "Digital patient records — searchable, secure",
      "Appointment calendar with SMS reminders",
      "Digital prescriptions — print or WhatsApp",
      "Billing & invoice tracking in USD",
      "Patient mobile app with booking",
    ],
    ctaLabel: "Book a Free EHR Demo",
  },
  mapsMockup: {
    clinicName: "Your Clinic — Dental & Implants",
    locationLine: "Dental clinic · River Oaks, Houston",
  },
  seoMockup: {
    query: "dental implants cost Houston",
    results: [
      {
        name: "Generic Dental Directory",
        url: "dentaldirectory.com",
        you: false,
        snippet: "★★★★★ 4.9 (210 reviews) — Trusted dental implant specialists in Houston. Free consultation available.",
      },
      {
        name: "Competitor Clinic Houston",
        url: "competitorclinic.com",
        you: false,
        snippet: "★★★★★ 4.9 (210 reviews) — Trusted dental implant specialists in Houston. Free consultation available.",
      },
      {
        name: "Your Clinic — Dental Implants Houston",
        url: "yourclinic.com",
        you: true,
        snippet: "★★★★★ 4.9 (210 reviews) — Trusted dental implant specialists in Houston. Free consultation available.",
      },
    ],
  },
  aboutHero: {
    eyebrow: "About Alliance Tech",
    brand: "Alliance Tech",
    titleBefore: "The growth partner for",
    titleHighlight: "healthcare clinics",
    sub: "We help US clinics get more patients with AI reception, converting websites, local SEO, and marketing measured by appointments — not impressions.",
    trustItems: [
      "Booked patients, not vanity metrics",
      "Built for US healthcare clinics",
      "Early results in 30–60 days",
    ],
    strategyCta: "Book a strategy call",
  },
  aboutBody: {
    storyHighlight:
      "We close that gap for healthcare clinics across the United States — with AI, websites, SEO, and marketing measured in appointments, not vanity metrics.",
    whoSubtitle: "Specialist growth systems for appointment-based practices across the United States.",
  },
  products: {
    "maya-ai-receptionist": {
      blurb:
        "24/7 AI front desk that answers calls, qualifies patients, and books appointments automatically.",
    },
    "heloo-health": {
      blurb:
        "Your personal AI health companion — understand lab reports, track meds, and get calm self-care guidance in plain language.",
    },
    "free-website-audit": {
      blurb:
        "Instant AI checkup of speed, SEO, and patient booking experience — see what's costing you appointments.",
    },
    "business-growth-audit": {
      blurb:
        "A focused clinic growth review — missed calls, search visibility, and booking friction with a clear plan to start.",
    },
  },
  serviceHeroes: {},
  navHideHrefs: [],
};

const pk: MarketPageContent = {
  hero: {
    badge: "Pakistan Clinic Growth Partner",
    h1Before: "Grow Your Clinic in Pakistan.",
    h1Highlight: "Never Miss a Patient.",
    sub: "Alliance Tech builds WhatsApp-first AI, websites, and growth systems for doctors, clinics, and hospitals across Pakistan — so every inquiry becomes a booked appointment.",
    proof:
      "Typical reply time is about 5 seconds on WhatsApp and calls — the appointment is booked while your team is with a patient.",
    proofLinkLabel: "See how Maya books",
    primaryPlanCta: "See PKR packages",
    demoLabel: "Try the live demo",
    systems: [
      { title: "Maya AI Receptionist", description: "Answers every call — day, night, and weekends." },
      {
        title: "WhatsApp patient messaging",
        description: "Urdu + English replies that qualify and book instantly.",
      },
      { title: "Auto booking", description: "Turns WhatsApp & call inquiries into confirmed visits." },
    ],
    stats: [
      { stat: "PKR", label: "Local Market Pricing" },
      { stat: "24/7", label: "WhatsApp + Calls" },
      { stat: "0", label: "Missed-Inquiry Target" },
      { stat: "Weeks", label: "To Go Live" },
    ],
  },
  problems: {
    badge: "WHERE PAKISTAN CLINICS LOSE PATIENTS",
    titleLine1: "Manual Front-Desk Work Is",
    titleHighlight: "Costing You Appointments",
    blurb:
      "Across clinics in Karachi, Lahore, Islamabad, and beyond, the same six gaps show up — and every one of them can be automated.",
    cards: [
      {
        title: "Calls go to voicemail or busy lines",
        desc: "Patients who can't reach you on the first try often message the next clinic on WhatsApp. Every missed ring is a lost booking.",
      },
      {
        title: "WhatsApp chats sitting unread",
        desc: "Inquiries pile up while doctors are in OPD. Automation replies in seconds in Urdu and English so leads never go cold.",
      },
      {
        title: "Manual booking back-and-forth",
        desc: "Staff spend hours coordinating slots on phone and WhatsApp. Automated booking confirms the visit on first contact.",
      },
      {
        title: "No-shows with no follow-up",
        desc: "Without reminders and recovery messages, empty chairs stay empty. Automated sequences keep your day full.",
      },
      {
        title: "Paper registers and admin overload",
        desc: "Handwritten records and billing slow the clinic down and create errors patients notice.",
      },
      {
        title: "Ad leads that go cold",
        desc: "Facebook and Google leads mean nothing if follow-up depends on someone remembering. Workflows never forget.",
      },
    ],
    ctaTitle: "Sound familiar? Every one of these is automatable.",
    ctaSub: "We've automated all six for clinics across Pakistan — we can do it for yours.",
    ctaLabel: "See What We Automate →",
  },
  forWho: {
    badge: "WHO WE AUTOMATE FOR",
    titleBefore: "Automation Built for",
    titleHighlight: "Pakistan Clinics",
    subtitle:
      "Doctors, polyclinics, and hospitals that run on appointments — where every missed WhatsApp and slow reply is a lost patient.",
    clinicTypes: [
      "Dental",
      "Dermatology",
      "Aesthetic / Skin",
      "Physio & Rehab",
      "Gynecology",
      "ENT",
      "General Physician",
      "Diagnostic Labs",
      "Multi-specialty",
    ],
    outcomes: [
      {
        title: "Every call answered",
        desc: "AI picks up when your front desk can't — nights, weekends, and peak OPD hours.",
      },
      {
        title: "Instant WhatsApp replies",
        desc: "Patient messages get a response in seconds in Urdu and English — not hours later.",
      },
      {
        title: "Bookings on autopilot",
        desc: "Qualified patients land on your calendar without phone tag.",
      },
      {
        title: "Fewer no-shows",
        desc: "Automated reminders and follow-ups keep chairs and OPD slots filled.",
      },
    ],
    ctaLabel: "See PKR packages →",
    trustLine: "Built for Pakistan clinics — solo practices to multi-doctor hospitals.",
  },
  solutions: {
    workflow: [
      {
        verb: "Answer",
        title: "Maya AI Receptionist",
        desc: "Every call gets picked up — nights, weekends, and peak hours — in your clinic's voice.",
        outcome: "0 missed calls",
        href: "/ai-receptionist",
        feed: [
          "Incoming call · 7:42 PM",
          "AI: “Assalam-o-Alaikum — how can I help?”",
          "Patient qualified → sent to booking",
        ],
      },
      {
        verb: "Reply",
        title: "WhatsApp AI",
        desc: "WhatsApp messages get an instant Urdu/English answer, the patient is qualified, and nothing sits unread.",
        outcome: "Replies in seconds",
        href: "/whatsapp-ai-automation",
        feed: [
          "New WhatsApp message received",
          "AI replied in 4 seconds (Urdu + English)",
          "Treatment + fee confirmed",
        ],
      },
      {
        verb: "Book",
        title: "Auto Booking",
        desc: "Open slots are offered and confirmed automatically — no phone tag, no waiting.",
        outcome: "Booked on first contact",
        href: "/ai-receptionist",
        feed: [
          "Checking live calendar availability",
          "Tue 10:30 AM offered and accepted",
          "Appointment written to your system",
        ],
      },
      {
        verb: "Remind",
        title: "App & Reminders",
        desc: "Confirmations, reminders, and recovery messages run on WhatsApp so chairs stay full.",
        outcome: "Fewer no-shows",
        href: "/clinic-mobile-app",
        feed: [
          "Confirmation sent on WhatsApp",
          "Reminders at 24h and 2h before",
          "Missed? Rebooking offer goes out",
        ],
      },
      {
        verb: "Record",
        title: "Records & Admin",
        desc: "Intake, charting, and billing stay paperless and connected to every booking.",
        outcome: "100% paperless",
        href: "/ehr-platform",
        feed: [
          "Digital intake completed before arrival",
          "Chart and billing updated in PKR",
          "Zero paperwork at the front desk",
        ],
      },
    ],
    locationTitle: "Serving clinics across Pakistan",
    locationSub: "Karachi · Lahore · Islamabad · Faisalabad · and nationwide",
    locationCta: "Talk to our Pakistan team →",
    locationHref: "/contact",
  },
  aiReceptionist: {
    badge: "Product · Maya AI Receptionist",
    titleBefore: "Your Clinic's",
    titleHighlight: "24/7 Maya AI Receptionist",
    blurb:
      "Never lose another patient to a missed call or unread WhatsApp. Maya answers, qualifies, and books — automatically, around the clock for Pakistan clinics.",
    capabilities: [
      "Answers patient questions instantly, 24/7",
      "Books appointments automatically",
      "Sends WhatsApp confirmation & reminders",
      "Handles FAQs without staff intervention",
      "Qualifies leads before follow-up",
      "Works via phone, WhatsApp & website chat",
    ],
    demoMessages: [
      { from: "patient", text: "Teeth whitening ka kitna charge hai?" },
      {
        from: "ai",
        text: "From Rs. 15,000 — in-clinic session (~60 min). Would you like a free consult?",
      },
      { from: "patient", text: "Haan — Tuesday 3pm theek hai" },
      {
        from: "ai",
        text: "✅ Booked — Tue · 3:00 PM\nFree whitening consult\nWhatsApp reminder sent",
        confirmed: true,
      },
    ],
  },
  process: {
    badge: "HOW IT WORKS",
    titleBefore: "Live Automation in",
    titleHighlight: "Two Weeks",
    subtitle:
      "A clear rollout for Pakistan clinics — no guesswork, no disruption to OPD. You'll always know what's being automated and why.",
    steps: [
      {
        num: "01",
        title: "Clinic Growth Audit",
        time: "Day 1",
        desc: "We map every way a patient reaches you — calls, WhatsApp, forms, ads — and pinpoint where inquiries are dropped.",
      },
      {
        num: "02",
        title: "Your Automation Blueprint",
        time: "Day 2–3",
        desc: "We show which workflows to automate first, PKR investment, and results to expect in 30, 60, and 90 days.",
      },
      {
        num: "03",
        title: "Build & Connect",
        time: "Day 3–7",
        desc: "We configure Maya, WhatsApp AI, booking, and reminders — connected to your calendar before anything goes live.",
      },
      {
        num: "04",
        title: "Train on Your Clinic",
        time: "Day 7–10",
        desc: "The AI learns your treatments, fees, hours, and escalation rules in Urdu and English.",
      },
      {
        num: "05",
        title: "Go Live & Tune",
        time: "Day 10–14",
        desc: "We launch, review real conversations, and refine until bookings land cleanly.",
      },
      {
        num: "06",
        title: "Monitor & Expand",
        time: "Ongoing",
        desc: "Monthly reporting on calls answered, WhatsApp bookings, and no-shows recovered — then we automate the next workflow.",
      },
    ],
    footerNote:
      "Flexible packages for Pakistan clinics. Enough time for results to compound and ROI to become clear.",
    ctaLabel: "See PKR packages",
  },
  auditPromo: {
    badge: "Free AI Tool",
    titleLine1: "See What Your Clinic Could Automate",
    titleHighlight: "in 30 Seconds.",
    blurb:
      "Our AI audits your clinic site with real data — speed, SEO, booking experience, and competitors outranking you in Pakistan search — then shows which gaps automation closes. Free, no signup.",
    ctaLabel: "Audit My Website Free",
    chatScoreLine:
      '⚡ Score: 54/100 — you\'re invisible for "dentist in Lahore" and 3 clinics rank above you…',
  },
  guarantee: {
    eyebrow: "RISK-FREE GUARANTEE",
    titleBefore: "Automation That Pays for Itself —",
    titleHighlight: "Or You Don't Pay",
    p1: "Most agencies guess. We audit, prove, and guarantee. The free clinic audit shows exactly where patients slip through — whether you hire us or not.",
    p2: "For qualifying Pakistan clinics we target measurable results within 60 days: more WhatsApp replies, more appointments booked, fewer no-shows. Clear KPIs. No hidden fees.",
    ctaLabel: "See PKR packages",
    items: [
      {
        title: "Free clinic audit — no strings",
        desc: "We map where inquiries are dropped and hand you the written plan. You keep it even if you don't work with us.",
      },
      {
        title: "Measurable results in 60 days",
        desc: "We set KPIs up front: calls answered, WhatsApp bookings, no-shows recovered. You watch it live.",
      },
      {
        title: "Works with tools you already use",
        desc: "We connect to your calendar, WhatsApp Business, and clinic systems. No rip-and-replace.",
      },
      {
        title: "A human behind the automation",
        desc: "One Pakistan-facing point of contact who knows your clinic and tunes the workflows.",
      },
    ],
    stats: [
      { stat: "PK", label: "Nationwide Clinics" },
      { stat: "24/7", label: "Always Answering" },
      { stat: "60 days", label: "To Results" },
      { stat: "0", label: "Hidden Fees" },
    ],
  },
  faq: {
    badge: "FAQ",
    titleBefore: "Questions Pakistan Clinics",
    titleHighlight: "Always Ask",
    items: [
      {
        q: "How does Maya AI Receptionist work?",
        a: "It's connected to your clinic phone and website chat. It answers in English (and can hand off to WhatsApp workflows), qualifies the patient, and books into your calendar — 24/7 without staff involvement.",
      },
      {
        q: "What does Maya / WhatsApp automation cost in Pakistan?",
        a: "We publish PKR packages on the pricing page — from WhatsApp Basic around Rs. 45,000 one-time up through Premium clinic builds. See Pricing for the full list.",
      },
      {
        q: "Will this replace my front desk staff?",
        a: "No. It covers missed calls, after-hours WhatsApp, and overflow so your team can focus on patients in the clinic. Staff can take over any conversation anytime.",
      },
      {
        q: "Can it book into our existing calendar?",
        a: "Yes. Standard and Premium connect to your calendar (and EMR where needed) so bookings land automatically — no double entry.",
      },
      {
        q: "Do you support Urdu on WhatsApp?",
        a: "Yes. WhatsApp AI can reply in Urdu and English so patients message the way they already prefer.",
      },
      {
        q: "How long does setup take?",
        a: "Typically about 5–14 business days depending on the package. We train on your services, fees, hours, and escalation rules, test with your team, then go live.",
      },
      {
        q: "How quickly will I see results?",
        a: "Most clinics see more answered inquiries and booked appointments within 30–45 days. We give a clear projection at the start.",
      },
      {
        q: "What kinds of clinics do you work with in Pakistan?",
        a: "Dental, skin/aesthetic, physio, gynecology, ENT, GP clinics, labs, and multi-specialty setups that take appointments. If patients call or WhatsApp to book, we can help.",
      },
      {
        q: "Can I see results before committing?",
        a: "Yes. We offer a free clinic audit with a written report showing where patients drop off and what to automate first. No commitment required.",
      },
    ],
  },
  capability: {
    rowOne: [
      { label: "Maya AI Receptionist", href: "/ai-receptionist" },
      { label: "WhatsApp AI", href: "/whatsapp-ai-automation" },
      { label: "Clinic Websites", href: "/clinic-website-design" },
      { label: "Local SEO", href: "/local-seo-for-clinics" },
      { label: "Digital Marketing", href: "/digital-marketing-for-clinics" },
      { label: "Patient App", href: "/clinic-mobile-app" },
    ],
    rowTwo: [
      { label: "EHR Platform", href: "/ehr-platform" },
      { label: "SEO for Clinics", href: "/seo-for-clinics" },
      { label: "Free Website Audit", href: "/free-website-audit" },
      { label: "PKR Pricing", href: "/pricing" },
      { label: "Dental Growth", href: "/dental-clinic-growth" },
      { label: "Aesthetic Clinics", href: "/aesthetic-clinic-growth" },
    ],
  },
  whatsappDemo: {
    badge: "WHATSAPP AI AUTOMATION",
    titleLine1: "Your WhatsApp Books Patients",
    titleHighlight: "While You Sleep",
    blurb:
      "In Pakistan, patients message on WhatsApp first. Our AI replies instantly in Urdu and English, qualifies the patient, and books the appointment — automatically, 24/7.",
    bullets: [
      "Instant replies in under 5 seconds",
      "Urdu + English — natural conversation",
      "Books directly into your calendar",
      "Handles fees, FAQ, directions",
      "Sends reminders to cut no-shows",
    ],
    ctaLabel: "Get WhatsApp AI for My Clinic",
    messages: [
      { from: "patient", text: "Assalam-o-Alaikum, clinic timings?", time: "9:02 AM" },
      {
        from: "ai",
        text: "Wa Alaikum Assalam! We're open 9 AM–7 PM, Mon–Sat. Would you like to book?",
        time: "9:02 AM",
      },
      { from: "patient", text: "Haan, cleaning ke liye appointment chahiye", time: "9:03 AM" },
      {
        from: "ai",
        text: "Sure! Name aur preferred time bata dein — main abhi book kar deta/deti hoon. 😊",
        time: "9:03 AM",
      },
      { from: "patient", text: "Ahmed Khan, kal Saturday 11am", time: "9:04 AM" },
      {
        from: "ai",
        text: "✅ Done! Ahmed Khan — Saturday 11 AM. Confirmation sent on WhatsApp. Clinic mein milte hain!",
        time: "9:04 AM",
      },
    ],
  },
  ehr: {
    badge: "EHR PLATFORM",
    titleLine1: "Replace Your Paper Register",
    titleHighlight: "Go Fully Digital",
    blurb:
      "Built for dental and specialty clinics across Pakistan. Patient records, appointments, prescriptions, and billing in PKR — all on one screen.",
    bullets: [
      "Digital patient records — searchable & secure",
      "Appointment calendar with WhatsApp reminders",
      "Digital prescriptions — print or WhatsApp",
      "Billing & invoice tracking in PKR",
      "Patient mobile app with booking",
    ],
    ctaLabel: "Book a Free EHR Demo",
  },
  mapsMockup: {
    clinicName: "Your Clinic — Dental & Implants",
    locationLine: "Dental clinic · DHA, Lahore",
  },
  seoMockup: {
    query: "dental implants cost Lahore",
    results: [
      {
        name: "Generic Dental Directory",
        url: "dentaldirectory.pk",
        you: false,
        snippet: "★★★★★ 4.9 (210 reviews) — Trusted dental implant specialists in Lahore. Free consultation available.",
      },
      {
        name: "Competitor Clinic Lahore",
        url: "competitorclinic.pk",
        you: false,
        snippet: "★★★★★ 4.9 (210 reviews) — Trusted dental implant specialists in Lahore. Free consultation available.",
      },
      {
        name: "Your Clinic — Dental Implants Lahore",
        url: "yourclinic.pk",
        you: true,
        snippet: "★★★★★ 4.9 (210 reviews) — Trusted dental implant specialists in Lahore. Free consultation available.",
      },
    ],
  },
  aboutHero: {
    eyebrow: "About Alliance Tech",
    brand: "Alliance Tech",
    titleBefore: "The growth partner for",
    titleHighlight: "Pakistan clinics",
    sub: "We help clinics across Pakistan get more patients with WhatsApp AI, Maya reception, converting websites, and marketing measured by appointments — not vanity metrics.",
    trustItems: [
      "Booked patients, not vanity metrics",
      "Built for Pakistan clinics",
      "Early results in 30–60 days",
    ],
    strategyCta: "Book Free Consultation",
  },
  aboutBody: {
    storyHighlight:
      "We close that gap for healthcare clinics across Pakistan — with WhatsApp-first AI, websites, SEO, and marketing measured in appointments, not vanity metrics.",
    whoSubtitle:
      "Growth systems for appointment-based practices from Karachi to Islamabad — and everywhere in between.",
  },
  products: {
    "maya-ai-receptionist": {
      blurb:
        "24/7 AI front desk for Pakistan clinics — answers calls, qualifies patients, and books appointments automatically.",
      cta: "Try live demo",
    },
    "heloo-health": {
      blurb:
        "Your personal AI health companion — understand lab reports, track meds, and get calm self-care guidance in plain language.",
    },
    "free-website-audit": {
      blurb:
        "Instant AI checkup of speed, SEO, and booking experience for Pakistan clinic sites — see what's costing you appointments.",
    },
    "business-growth-audit": {
      blurb:
        "A focused clinic growth review — missed calls, WhatsApp follow-up, and search visibility with a clear plan to start.",
    },
  },
  serviceHeroes: {
    "/ai-receptionist": {
      badge: "MAYA AI RECEPTIONIST · PAKISTAN",
      headline: "AI Receptionist That Never Misses",
      highlight: "a Patient Call",
      subheadline:
        "Busy Pakistan clinics miss calls at peak OPD hours — every one a lost patient. Maya answers every call and chat 24/7 and books automatically. Try the live demo below.",
    },
    "/whatsapp-ai-automation": {
      badge: "WHATSAPP AI · PAKISTAN",
      headline: "WhatsApp AI That Books",
      highlight: "Patients in Urdu & English",
      subheadline:
        "Patients in Pakistan message on WhatsApp first. Our AI replies in seconds, qualifies the lead, and books the appointment — 24/7.",
    },
    "/clinic-website-design": {
      badge: "CLINIC WEBSITES · PAKISTAN",
      headline: "Clinic Websites Built to",
      highlight: "Convert Visitors into Bookings",
      subheadline:
        "Fast, mobile-first sites for Pakistan clinics — designed so WhatsApp and call CTAs turn search traffic into appointments.",
    },
    "/local-seo-for-clinics": {
      badge: "LOCAL SEO · PAKISTAN",
      headline: "Rank First When Patients Search",
      highlight: "Near You in Pakistan",
      subheadline:
        "When patients search 'dentist near me' in Lahore, Karachi, or Islamabad — your clinic appears first. We make that happen.",
    },
    "/seo-for-clinics": {
      badge: "SEO FOR CLINICS · PAKISTAN",
      headline: "Organic Growth for",
      highlight: "Pakistan Clinics",
      subheadline:
        "Keyword strategy and content that match how Pakistani patients search — so you win appointments, not just traffic.",
    },
    "/digital-marketing-for-clinics": {
      badge: "DIGITAL MARKETING · PAKISTAN",
      headline: "Ads & Content That Fill",
      highlight: "Your Appointment Book",
      subheadline:
        "Google & Meta campaigns for Pakistan clinics — measured by booked patients, not vanity likes.",
    },
    "/clinic-mobile-app": {
      badge: "PATIENT APP · PAKISTAN",
      headline: "A Branded App Your",
      highlight: "Patients Actually Use",
      subheadline:
        "Booking, reminders, and records in one app — built for clinics that want fewer no-shows across Pakistan.",
    },
    "/ehr-platform": {
      badge: "EHR · PAKISTAN",
      headline: "Clinic Records, Billing &",
      highlight: "Appointments in One Place",
      subheadline:
        "Patient records, appointments, billing in PKR, and communications — built for dental and specialty clinics across Pakistan.",
    },
    "/dental-clinic-growth": {
      badge: "DENTAL GROWTH · PAKISTAN",
      headline: "More Patients for",
      highlight: "Dental Clinics in Pakistan",
      subheadline:
        "WhatsApp AI, local SEO, and conversion systems built for dental practices from DHA clinics to multi-chair hospitals.",
    },
    "/aesthetic-clinic-growth": {
      badge: "AESTHETIC GROWTH · PAKISTAN",
      headline: "Fill the Book for",
      highlight: "Skin & Aesthetic Clinics",
      subheadline:
        "Attract high-intent patients for injectables, laser, and skin with WhatsApp-first follow-up and local search.",
    },
    "/pricing": {
      badge: "PAKISTAN CLINIC PACKAGES",
      headline: "Clear PKR Pricing for",
      highlight: "Clinic Automation",
      subheadline:
        "Published Pakistan-market packages for websites, WhatsApp, Maya, growth, and EHR — know the investment before you start.",
    },
  },
  navHideHrefs: ["/dental-clinic-houston"],
};

export const marketContent: Record<MarketId, MarketPageContent> = { us, pk };

export function getMarketContent(market: MarketId): MarketPageContent {
  return marketContent[market];
}

export function getServiceHeroForMarket(
  market: MarketId,
  pathname: string,
  fallback: ServiceHeroCopy,
): ServiceHeroCopy {
  const overrides = marketContent[market].serviceHeroes[pathname];
  return overrides ?? fallback;
}

export function getProductCopy(market: MarketId, productId: string) {
  return marketContent[market].products[productId];
}
