"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  Loader2,
  Phone,
  Mail,
  Building2,
  User,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
  Stethoscope,
  Sparkles,
  MapPin,
} from "lucide-react";
import {
  FormFields,
  getFormSessionId,
  hasMeaningfulData,
  saveFormDraft,
  submitCompleteLead,
} from "@/lib/formTracking";
import { trackEvent, trackFormSubmit } from "@/lib/analytics";
import { useMarket } from "@/context/MarketContext";
import { getWhatsAppHref } from "@/lib/market";

const usClinicTypes = [
  { label: "Dental Clinic", icon: Stethoscope },
  { label: "Aesthetic Clinic", icon: Sparkles },
  { label: "Cosmetic Surgery Clinic", icon: Sparkles },
  { label: "Dermatology Clinic", icon: Stethoscope },
  { label: "Multi-Specialty Clinic", icon: Building2 },
  { label: "Other Healthcare Provider", icon: Building2 },
];

const pkClinicOptions = [
  "Dental Clinic",
  "Aesthetic / Skin Clinic",
  "Hair Transplant Clinic",
  "Medical Clinic",
  "Other",
];

const pkChallengeOptions = [
  "Getting more patient inquiries",
  "Improving social media presence",
  "Getting found on Google",
  "Need a better website",
  "Booking and patient management",
];

const pkBudgetOptions = [
  "Under PKR 35,000",
  "PKR 35,000 - 50,000",
  "PKR 50,000 - 80,000",
  "PKR 80,000 - 100,000",
];

const usSteps = ["Service", "Your Details", "Review & Confirm"];
const pkSteps = ["Clinic", "Website", "Challenges", "Budget", "Contact"];

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const emptyForm: FormFields = {
  name: "",
  phone: "",
  email: "",
  clinicName: "",
  clinicType: "",
  message: "",
  hasWebsite: "",
  challenges: "",
  budget: "",
  city: "",
};

function parseList(value: string): string[] {
  return value
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);
}

function joinList(values: string[]): string {
  return values.join("|");
}

function toggleInList(current: string, option: string): string {
  const list = parseList(current);
  return joinList(list.includes(option) ? list.filter((v) => v !== option) : [...list, option]);
}

export default function ConsultationForm({ isOpen, onClose }: Props) {
  const { market, config } = useMarket();
  const isPk = market === "pk";
  const steps = isPk ? pkSteps : usSteps;
  const lastStep = steps.length - 1;

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormFields>(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const sessionIdRef = useRef("");
  const formRef = useRef(form);
  const stepRef = useRef(step);
  const submittedRef = useRef(false);
  const startedRef = useRef(false);
  const draftTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const marketRef = useRef(market);

  formRef.current = form;
  stepRef.current = step;
  marketRef.current = market;

  useEffect(() => {
    if (isOpen) {
      sessionIdRef.current = getFormSessionId();
      submittedRef.current = false;
      startedRef.current = false;
      trackEvent("form_view", { form_id: "consultation_form", market });
    }
  }, [isOpen, market]);

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("form_start", { form_id: "consultation_form", market });
  };

  const persistDraft = useCallback(async () => {
    if (submittedRef.current) return;
    const sid = sessionIdRef.current;
    const current = formRef.current;
    if (!sid || !hasMeaningfulData(current)) return;
    try {
      await saveFormDraft(sid, current, stepRef.current, marketRef.current);
    } catch (err) {
      console.error("Draft save failed:", err);
    }
  }, []);

  const scheduleDraftSave = useCallback(() => {
    if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
    draftTimerRef.current = setTimeout(() => {
      void persistDraft();
    }, 800);
  }, [persistDraft]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    markStarted();
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    scheduleDraftSave();
  };

  const selectUsClinicType = (label: string) => {
    markStarted();
    setForm((p) => ({ ...p, clinicType: label }));
    scheduleDraftSave();
  };

  const togglePkClinic = (label: string) => {
    markStarted();
    setForm((p) => ({ ...p, clinicType: toggleInList(p.clinicType, label) }));
    scheduleDraftSave();
  };

  const toggleChallenge = (label: string) => {
    markStarted();
    setForm((p) => ({ ...p, challenges: toggleInList(p.challenges, label) }));
    scheduleDraftSave();
  };

  const selectHasWebsite = (value: "yes" | "no") => {
    markStarted();
    setForm((p) => ({ ...p, hasWebsite: value }));
    scheduleDraftSave();
  };

  const selectBudget = (value: string) => {
    markStarted();
    setForm((p) => ({ ...p, budget: value }));
    scheduleDraftSave();
  };

  const reset = () => {
    setStep(0);
    setForm(emptyForm);
    setStatus("idle");
    setErrorMsg("");
  };

  const handleClose = () => {
    if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
    if (startedRef.current && !submittedRef.current) {
      trackEvent("form_abandon", {
        form_id: "consultation_form",
        form_step: stepRef.current,
        market,
      });
    }
    void persistDraft();
    onClose();
    setTimeout(reset, 300);
  };

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
  const phoneOk = form.phone.replace(/\D/g, "").length >= 7;
  const selectedClinics = parseList(form.clinicType);
  const selectedChallenges = parseList(form.challenges);

  const canContinue = (() => {
    if (!isPk) {
      return step === 0
        ? !!form.clinicType
        : form.name.trim().length >= 2 && phoneOk && emailOk;
    }
    switch (step) {
      case 0:
        return selectedClinics.length > 0;
      case 1:
        return form.hasWebsite === "yes" || form.hasWebsite === "no";
      case 2:
        return selectedChallenges.length > 0;
      case 3:
        return !!form.budget;
      case 4:
        return form.name.trim().length >= 2 && phoneOk && form.city.trim().length >= 2;
      default:
        return false;
    }
  })();

  const handleSubmit = async () => {
    if (isPk) {
      if (form.name.trim().length < 2 || !phoneOk || form.city.trim().length < 2) {
        setErrorMsg("Please enter your name, phone number, and city.");
        return;
      }
    } else if (!form.name.trim() || !phoneOk || !emailOk) {
      setErrorMsg("Please enter your name, phone number, and a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    submittedRef.current = true;
    if (draftTimerRef.current) clearTimeout(draftTimerRef.current);

    const messageParts = [
      form.message.trim(),
      form.hasWebsite ? `Has website: ${form.hasWebsite}` : "",
      form.challenges ? `Challenges: ${selectedChallenges.join(", ")}` : "",
      form.budget ? `Budget: ${form.budget}` : "",
      form.city ? `City: ${form.city}` : "",
    ].filter(Boolean);

    const payload: FormFields = {
      ...form,
      message: messageParts.join("\n"),
    };

    try {
      await submitCompleteLead(payload, sessionIdRef.current, "consultation_form", market);
      setStatus("success");
      trackFormSubmit("consultation_form", {
        service: form.clinicType,
        lead_source: "consultation_form",
        market,
      });
      trackEvent("form_submit", {
        form_id: "consultation_form",
        clinic_type: form.clinicType,
        market,
        budget: form.budget || undefined,
      });
      trackEvent("generate_lead", {
        lead_source: "consultation_form",
        market,
        currency: config.currency,
        clinic_type: form.clinicType,
      });
    } catch (err) {
      console.error("Lead save failed:", err);
      submittedRef.current = false;
      setErrorMsg("Something went wrong. Please try again or email Sales@alliancetechltd.com");
      setStatus("error");
    }
  };

  const optionBtn = (selected: boolean) => ({
    background: selected ? "rgba(0,102,255,0.15)" : "rgba(255,255,255,0.05)",
    border: selected ? "1px solid #0066FF" : "1px solid rgba(255,255,255,0.08)",
  });

  const fieldStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
  };

  const whatsappHref = getWhatsAppHref(
    "pk",
    "Hi Alliance Tech — I just submitted the consultation form and want to chat."
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[80]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto pointer-events-auto rounded-3xl shadow-2xl"
              style={{ background: "#0A1628", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <div
                className="h-1 sticky top-0 z-10"
                style={{ background: "linear-gradient(90deg, #0066FF, #00D4FF, #7B61FF)" }}
              />

              <div className="flex items-start justify-between px-6 pt-6 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {isPk ? "Grow Your Clinic" : "Get Your Free Clinic Audit"}
                  </h2>
                  <p className="text-sm text-white/60 mt-1">
                    {isPk
                      ? "A few quick questions — then we’ll reach out"
                      : "Takes 60 seconds — we’ll get back to you within 2 hours"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {status !== "success" && (
                <div className="flex items-center gap-1.5 px-6 pb-5">
                  {steps.map((label, i) => (
                    <div key={label} className="flex items-center flex-1 last:flex-none min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors shrink-0"
                          style={{
                            background: i <= step ? "linear-gradient(135deg, #0066FF, #00D4FF)" : "rgba(255,255,255,0.08)",
                            color: i <= step ? "white" : "rgba(255,255,255,0.4)",
                          }}
                        >
                          {i < step ? "✓" : i + 1}
                        </div>
                        {!isPk && (
                          <span
                            className="text-xs font-medium hidden sm:inline truncate"
                            style={{ color: i <= step ? "white" : "rgba(255,255,255,0.35)" }}
                          >
                            {label}
                          </span>
                        )}
                      </div>
                      {i < steps.length - 1 && (
                        <div
                          className="h-px flex-1 mx-1.5 min-w-[6px]"
                          style={{ background: i < step ? "#00D4FF" : "rgba(255,255,255,0.08)" }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-6 pb-8 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {isPk ? "Thanks, you're all set." : "Request Received!"}
                  </h3>
                  <p className="text-white/60 text-sm mb-6">
                    {isPk
                      ? "You can chat with us on WhatsApp or close this form."
                      : "Thanks — our team has your details and will reply within 2 hours. Check your phone or email."}
                  </p>
                  {isPk && whatsappHref ? (
                    <div className="space-y-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics-label="whatsapp_after_form"
                        data-analytics-location="consultation_form_success"
                        className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-white w-full"
                        style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
                      >
                        Chat on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-6 py-3 rounded-full text-sm font-semibold text-white/70 hover:text-white w-full"
                        style={{ background: "rgba(255,255,255,0.06)" }}
                      >
                        Close
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-6 py-3 rounded-full text-sm font-semibold text-white w-full"
                      style={{ background: "linear-gradient(135deg, #0066FF, #00D4FF)" }}
                    >
                      Close
                    </button>
                  )}
                </motion.div>
              ) : (
                <div className="px-6 pb-6">
                  <AnimatePresence mode="wait">
                    {/* ─── US steps ─── */}
                    {!isPk && step === 0 && (
                      <motion.div
                        key="us-step0"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-2 gap-3"
                      >
                        {usClinicTypes.map(({ label, icon: Icon }) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => selectUsClinicType(label)}
                            className="flex flex-col items-start gap-2 p-4 rounded-xl text-left transition-all"
                            style={optionBtn(form.clinicType === label)}
                          >
                            <Icon
                              className="w-5 h-5"
                              style={{ color: form.clinicType === label ? "#00D4FF" : "rgba(255,255,255,0.4)" }}
                            />
                            <span
                              className="text-sm font-semibold"
                              style={{ color: form.clinicType === label ? "white" : "rgba(255,255,255,0.7)" }}
                            >
                              {label}
                            </span>
                          </button>
                        ))}
                      </motion.div>
                    )}

                    {!isPk && step === 1 && (
                      <motion.div
                        key="us-step1"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                          <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Your name"
                            className="w-full pl-9 pr-3 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                            style={fieldStyle}
                          />
                        </div>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                          <input
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            required
                            placeholder="Phone number"
                            className="w-full pl-9 pr-3 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                            style={fieldStyle}
                          />
                        </div>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                          <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="Email address"
                            className="w-full pl-9 pr-3 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                            style={fieldStyle}
                          />
                        </div>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                          <input
                            name="clinicName"
                            value={form.clinicName}
                            onChange={handleChange}
                            placeholder="Clinic / business name (optional)"
                            className="w-full pl-9 pr-3 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                            style={fieldStyle}
                          />
                        </div>
                        <div className="relative">
                          <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-white/60" />
                          <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            rows={2}
                            placeholder="What's your biggest challenge? (optional)"
                            className="w-full pl-9 pr-3 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none resize-none"
                            style={fieldStyle}
                          />
                        </div>
                      </motion.div>
                    )}

                    {!isPk && step === 2 && (
                      <motion.div
                        key="us-step2"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2"
                      >
                        {[
                          ["Service", form.clinicType],
                          ["Name", form.name],
                          ["Phone", form.phone],
                          ["Email", form.email || "—"],
                          ["Clinic", form.clinicName || "—"],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex items-center justify-between py-2.5 px-3 rounded-lg"
                            style={{ background: "rgba(255,255,255,0.04)" }}
                          >
                            <span className="text-xs text-white/60">{label}</span>
                            <span className="text-sm text-white font-medium text-right">{value}</span>
                          </div>
                        ))}
                        <p className="text-xs text-white/60 pt-1">
                          On confirm, we&apos;ll save your details and our team will reach out within 2 hours.
                        </p>
                      </motion.div>
                    )}

                    {/* ─── PK steps ─── */}
                    {isPk && step === 0 && (
                      <motion.div
                        key="pk-step0"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <div>
                          <p className="text-base font-bold text-white mb-1">What type of clinic do you operate?</p>
                          <p className="text-xs text-white/50 mb-3">Select all that apply.</p>
                        </div>
                        {pkClinicOptions.map((label) => {
                          const selected = selectedClinics.includes(label);
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => togglePkClinic(label)}
                              className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all"
                              style={optionBtn(selected)}
                            >
                              <span
                                className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
                                  selected ? "border-[#00D4FF] bg-[#00D4FF]/20" : "border-white/30"
                                }`}
                              >
                                {selected && <span className="w-2.5 h-2.5 rounded-sm bg-[#00D4FF]" />}
                              </span>
                              <span className="text-sm font-semibold text-white/90">{label}</span>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}

                    {isPk && step === 1 && (
                      <motion.div
                        key="pk-step1"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <p className="text-base font-bold text-white mb-3">Do you currently have a website?</p>
                        {(["yes", "no"] as const).map((value) => {
                          const selected = form.hasWebsite === value;
                          return (
                            <button
                              key={value}
                              type="button"
                              onClick={() => selectHasWebsite(value)}
                              className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all"
                              style={optionBtn(selected)}
                            >
                              <span
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                  selected ? "border-[#00D4FF]" : "border-white/30"
                                }`}
                              >
                                {selected && <span className="w-2.5 h-2.5 rounded-full bg-[#00D4FF]" />}
                              </span>
                              <span className="text-sm font-semibold text-white/90 capitalize">{value}</span>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}

                    {isPk && step === 2 && (
                      <motion.div
                        key="pk-step2"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <div>
                          <p className="text-base font-bold text-white mb-1">What is your biggest challenge right now?</p>
                          <p className="text-xs text-white/50 mb-3">Select all that apply.</p>
                        </div>
                        {pkChallengeOptions.map((label) => {
                          const selected = selectedChallenges.includes(label);
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => toggleChallenge(label)}
                              className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all"
                              style={optionBtn(selected)}
                            >
                              <span
                                className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
                                  selected ? "border-[#00D4FF] bg-[#00D4FF]/20" : "border-white/30"
                                }`}
                              >
                                {selected && <span className="w-2.5 h-2.5 rounded-sm bg-[#00D4FF]" />}
                              </span>
                              <span className="text-sm font-semibold text-white/90">{label}</span>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}

                    {isPk && step === 3 && (
                      <motion.div
                        key="pk-step3"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <p className="text-base font-bold text-white mb-3">
                          What is Your Estimated Monthly Budget for growing your clinic online?
                        </p>
                        {pkBudgetOptions.map((label) => {
                          const selected = form.budget === label;
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => selectBudget(label)}
                              className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all"
                              style={optionBtn(selected)}
                            >
                              <span
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                  selected ? "border-[#00D4FF]" : "border-white/30"
                                }`}
                              >
                                {selected && <span className="w-2.5 h-2.5 rounded-full bg-[#00D4FF]" />}
                              </span>
                              <span className="text-sm font-semibold text-white/90">{label}</span>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}

                    {isPk && step === 4 && (
                      <motion.div
                        key="pk-step4"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <p className="text-base font-bold text-white mb-1">Your contact details</p>
                        <p className="text-xs text-white/50 mb-2">We’ll use these to follow up — no email needed.</p>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                          <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Name"
                            className="w-full pl-9 pr-3 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                            style={fieldStyle}
                          />
                        </div>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                          <input
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            required
                            placeholder="Phone number"
                            className="w-full pl-9 pr-3 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                            style={fieldStyle}
                          />
                        </div>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                          <input
                            name="city"
                            value={form.city}
                            onChange={handleChange}
                            required
                            placeholder="City"
                            className="w-full pl-9 pr-3 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                            style={fieldStyle}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {status === "error" && (
                    <p className="text-red-400 text-xs text-center mt-3">{errorMsg}</p>
                  )}

                  <div className="flex items-center gap-3 mt-5">
                    {step > 0 && (
                      <button
                        type="button"
                        onClick={() => setStep((s) => s - 1)}
                        className="flex items-center justify-center gap-1 px-4 py-3 rounded-full text-sm font-semibold text-white/60 hover:text-white transition-colors"
                        style={{ background: "rgba(255,255,255,0.05)" }}
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>
                    )}
                    {step < lastStep ? (
                      <button
                        type="button"
                        disabled={!canContinue}
                        onClick={() => {
                          setStep((s) => s + 1);
                          scheduleDraftSave();
                        }}
                        className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-bold text-white transition-all duration-300 hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                        style={{ background: "linear-gradient(135deg, #0066FF, #00D4FF)" }}
                      >
                        Continue
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={status === "loading" || !canContinue}
                        onClick={handleSubmit}
                        className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-bold text-white transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
                        style={{ background: "linear-gradient(135deg, #0066FF, #00D4FF)" }}
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting...
                          </>
                        ) : isPk ? (
                          "Submit"
                        ) : (
                          "Confirm & Submit →"
                        )}
                      </button>
                    )}
                  </div>

                  <p className="text-center text-xs text-white/60 mt-4">
                    🔒 Your info is private. No spam, ever.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
