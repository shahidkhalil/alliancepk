"use client";
import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import ServicePricingSection from "@/components/ServicePricingSection";
import { ServiceCategory } from "@/lib/pricingData";
import { getPricingServices } from "@/lib/pricingByMarket";
import { useForm } from "@/context/FormContext";
import { useMarket } from "@/context/MarketContext";
import { FeatureCardGrid } from "@/components/ui/Card";

/* ─── Why Alliance Tech ─────────────────────────────────────────────────────── */
function WhySection() {
  const { config, market } = useMarket();
  const points = [
    { title: "No Hidden Fees", desc: "Every line item is on this page. The number you see is the number on your invoice — no surprise setup or platform charges." },
    { title: "You Own Everything", desc: "Code, assets, ad accounts, and patient data are 100% yours at delivery. Walk away whenever you like and it all stays with you." },
    { title: config.whyHealthcareTitle, desc: config.whyHealthcareDesc },
    {
      title: "Guaranteed Results",
      desc: market === "pk"
        ? "Most services carry a clear delivery or satisfaction commitment. If we miss agreed setup milestones, we make it right."
        : "Most services carry a performance or satisfaction guarantee. If we miss the KPIs we agreed on, you don't pay for the month.",
    },
  ];
  return (
    <section className="border-t border-gray-100 py-14 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="badge-light">WHY ALLIANCE TECH</span>
          <h2 className="text-2xl font-black text-[#00283C] mt-4 tracking-tight">
            Built Different. <span className="gradient-heading">Priced Honestly.</span>
          </h2>
          <p className="text-gray-600 text-sm mt-3">
            {market === "pk"
              ? "Four promises we put in writing before you spend a rupee."
              : "Four promises we put in writing before you spend a dollar."}
          </p>
        </div>
        <FeatureCardGrid
          items={points.map((p) => ({ icon: <Check className="w-4 h-4 text-[#0077A8]" strokeWidth={3} />, title: p.title, desc: p.desc }))}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
        />
      </div>
    </section>
  );
}

/* ─── Bottom CTA ────────────────────────────────────────────────────────────── */
function BottomCTA() {
  const { openForm } = useForm();
  const { config } = useMarket();
  return (
    <section className="py-16 bg-[#00283C]">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <p className="text-[#00B4D8] text-xs font-black uppercase tracking-widest mb-4">NEXT STEP</p>
        <h2 className="text-2xl lg:text-3xl font-black text-white tracking-tight mb-4">
          Not sure which plan fits?
        </h2>
        <p className="text-white/55 text-sm leading-relaxed mb-8">
          Scroll up and request the plan in front of you. If you want a recommendation first, {config.primaryCta.toLowerCase()}.
        </p>
        <div className="flex flex-col items-center justify-center gap-4">
          <a
            href="#service-detail"
            data-analytics-label="choose_plan"
            data-analytics-location="pricing_bottom"
            className="px-8 py-3.5 bg-white text-[#00283C] rounded-xl font-black text-sm hover:bg-[#E8F7FB] transition-colors shadow flex items-center gap-2"
          >
            Choose a plan <ArrowRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={openForm}
            data-analytics-label="book_consultation"
            data-analytics-location="pricing_bottom"
            className="text-sm font-semibold text-[#00B4D8] hover:underline"
          >
            {config.primaryCta}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── Main page content ──────────────────────────────────────────────────────── */
function PricingContent() {
  const { openForm } = useForm();
  const { market, config } = useMarket();
  const pricingServices = useMemo(() => getPricingServices(market), [market]);
  const defaultServiceId = pricingServices[0]?.id ?? "healthcare-growth";
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");
  const [activeId, setActiveId] = useState(defaultServiceId);
  const [pickerOpen, setPickerOpen] = useState(false);

  /** Sidebar / mobile category order follows catalog order (Growth → Website → rest for PK). */
  const orderedCategories = useMemo(() => {
    const seen = new Set<string>();
    const cats: ServiceCategory[] = [];
    for (const s of pricingServices) {
      if (!seen.has(s.category)) {
        seen.add(s.category);
        cats.push(s.category as ServiceCategory);
      }
    }
    return cats;
  }, [pricingServices]);

  // When market changes, open the first catalog service (unless a hash deep-link is present).
  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
    if (hash && pricingServices.some((s) => s.id === hash)) {
      setActiveId(hash);
      setActiveCategory("All");
      return;
    }
    if (pricingServices[0]) {
      setActiveId(pricingServices[0].id);
      setActiveCategory("All");
    }
  }, [market, pricingServices]);

  const filtered = activeCategory === "All"
    ? pricingServices
    : pricingServices.filter((s) => s.category === activeCategory);

  useEffect(() => {
    if (!filtered.find((s) => s.id === activeId)) {
      setActiveId(filtered[0]?.id ?? pricingServices[0]?.id ?? "healthcare-growth");
    }
  }, [activeCategory]); // eslint-disable-line react-hooks/exhaustive-deps

  // Deep link: /pricing#service-id opens that service directly.
  useEffect(() => {
    const applyHash = () => {
      const id = window.location.hash.replace("#", "");
      const svc = pricingServices.find((s) => s.id === id);
      if (svc) {
        setActiveCategory("All");
        setActiveId(svc.id);
        setTimeout(() => document.getElementById("service-detail")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [pricingServices]);

  const active = pricingServices.find((s) => s.id === activeId) ?? pricingServices[0];

  if (!active) {
    return (
      <section className="pt-36 pb-20 px-6 text-center text-gray-500">
        Loading market pricing…
      </section>
    );
  }

  const selectService = (id: string) => {
    setActiveId(id);
    setPickerOpen(false);
    requestAnimationFrame(() => {
      document.getElementById("service-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const mobileCategories = orderedCategories;

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-36 pb-14 bg-white border-b border-gray-100 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,40,60,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,40,60,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          className="absolute top-0 right-0 w-[500px] h-[350px] pointer-events-none opacity-[0.06]"
          style={{ background: "radial-gradient(circle, #00B4D8, transparent 70%)", filter: "blur(80px)" }}
        />
        <div className="relative max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="badge-light mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8] animate-pulse" />
              {config.pricingEyebrow}
            </span>
            <h1 className="text-4xl lg:text-5xl font-black text-[#00283C] tracking-tight leading-tight mt-4 mb-4">
              Transparent Pricing.<br />
              <span className="gradient-heading">No Surprises, Ever.</span>
            </h1>
            <p className="text-gray-600 text-base leading-relaxed mb-6 max-w-2xl">
              {market === "pk"
                ? "Every Pakistan clinic package has published PKR prices and feature lists. Pick what you need and know exactly what you’re paying before you sign anything."
                : "Every service has clearly defined packages with published prices and feature lists. Pick what you need and know exactly what you’re paying before you sign anything."}
            </p>
            <div className="flex flex-col items-start gap-3 mb-6">
              <a
                href="#service-detail"
                data-analytics-label="choose_plan"
                data-analytics-location="pricing_hero"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00283C] text-white text-sm font-black hover:bg-[#003D5C] transition-colors"
              >
                Choose a plan <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-sm text-gray-500">
                <button
                  type="button"
                  onClick={openForm}
                  data-analytics-label="book_consultation"
                  data-analytics-location="pricing_hero"
                  className="font-semibold text-[#0077A8] hover:underline"
                >
                  {config.primaryCta}
                </button>
                <span aria-hidden> · </span>
                <a href="/ai-receptionist" className="font-semibold text-[#0077A8] hover:underline">
                  Try Maya
                </a>
              </p>
            </div>
            <p className="text-xs text-gray-500 mb-5 max-w-xl">
              Built for US healthcare clinics that need more booked appointments — not vanity traffic.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {["No hidden fees", "Cancel monthly plans anytime", "You own everything we build", config.pricingTrustLine].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Check className="w-3 h-3 text-[#00B4D8]" strokeWidth={3} /> {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Two-pane layout: sidebar + main ── */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stacks on mobile — side-by-side only once the sidebar appears (lg) */}
        <div className="flex flex-col lg:flex-row gap-10 lg:items-start">

          {/* Sidebar nav */}
          <aside className="hidden lg:block w-56 flex-shrink-0 sticky top-28">
            <div className="space-y-6">
              {orderedCategories.map((cat) => {
                const catServices = pricingServices.filter((s) => s.category === cat);
                return (
                  <div key={cat}>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{cat}</p>
                    <ul className="space-y-0.5">
                      {catServices.map((s) => (
                        <li key={s.id}>
                          <button
                            onClick={() => setActiveId(s.id)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-150 ${
                              activeId === s.id
                                ? "bg-[#00283C] text-white"
                                : "text-gray-500 hover:text-[#00283C] hover:bg-gray-100"
                            }`}
                          >
                            {s.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Mobile: category chips + expandable service picker */}
          <div className="lg:hidden w-full min-w-0 mb-6">
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#0077A8]">
                Browse by category
              </p>
              <p className="text-[10px] font-semibold text-gray-400">Swipe →</p>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-3 -mx-1 px-1 scrollbar-none mb-3">
              {mobileCategories.map((cat) => {
                const isCatActive =
                  activeCategory === cat || (activeCategory === "All" && active.category === cat);
                const count = pricingServices.filter((s) => s.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      const first = pricingServices.find((s) => s.category === cat);
                      if (first) {
                        setActiveId(first.id);
                        setPickerOpen(true);
                      }
                    }}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border-2 transition-colors ${
                      isCatActive
                        ? "bg-[#00283C] border-[#00283C] text-white"
                        : "bg-white border-gray-200 text-gray-600"
                    }`}
                  >
                    {cat}
                    <span
                      className={`text-[10px] tabular-nums px-1.5 py-0.5 rounded-full ${
                        isCatActive ? "bg-white/15 text-white" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[10px] font-black uppercase tracking-widest text-[#0077A8] mb-2">
              Current service · tap to switch
            </p>

            <div
              className={`rounded-2xl overflow-hidden transition-shadow duration-200 ${
                pickerOpen
                  ? "shadow-lg shadow-[#00283C]/10 ring-1 ring-[#00B4D8]/35"
                  : "shadow-sm ring-1 ring-gray-200"
              }`}
            >
              <button
                type="button"
                aria-expanded={pickerOpen}
                aria-label="Switch pricing service"
                onClick={() => setPickerOpen((o) => !o)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left bg-gradient-to-br from-white to-[#F0F9FC]"
              >
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white text-xs font-black"
                  style={{ background: "linear-gradient(135deg, #00283C, #0077A8)" }}
                >
                  {active.name.charAt(0)}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-bold text-[#00283C] truncate">{active.name}</span>
                  <span className="block text-[11px] font-semibold text-[#00B4D8] mt-0.5 truncate">
                    {active.category}
                  </span>
                </span>
                <span className="shrink-0 flex flex-col items-end gap-0.5">
                  <span
                    className={`text-[10px] font-bold ${
                      pickerOpen ? "text-[#0077A8]" : "text-[#00B4D8]"
                    }`}
                  >
                    {pickerOpen ? "Close" : "Change"}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      pickerOpen ? "bg-[#00B4D8] text-white" : "bg-[#E0F4F9] text-[#0077A8]"
                    }`}
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${pickerOpen ? "rotate-180" : ""}`} />
                  </span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {pickerOpen && (
                  <motion.div
                    key="picker-panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="overflow-hidden border-t border-[#00B4D8]/15 bg-white"
                  >
                    <div className="max-h-[min(58vh,380px)] overflow-y-auto overscroll-contain px-2 py-2">
                      {(activeCategory === "All" ? mobileCategories : [activeCategory]).map((cat) => {
                        const items = pricingServices.filter((s) => s.category === cat);
                        if (!items.length) return null;
                        return (
                          <div key={cat} className="mb-2 last:mb-0">
                            <p className="px-2.5 pt-2 pb-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#94A3B8]">
                              {cat}
                            </p>
                            <ul className="space-y-1">
                              {items.map((s) => {
                                const selected = s.id === activeId;
                                return (
                                  <li key={s.id}>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setActiveCategory(s.category as ServiceCategory);
                                        selectService(s.id);
                                      }}
                                      className={`w-full flex items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                                        selected
                                          ? "bg-[#00283C] text-white shadow-md shadow-[#00283C]/20"
                                          : "text-[#00283C] hover:bg-[#F0F9FC] active:bg-[#E0F4F9]"
                                      }`}
                                    >
                                      <span
                                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[11px] font-black ${
                                          selected
                                            ? "bg-[#00B4D8] text-white"
                                            : "bg-[#E0F4F9] text-[#0077A8]"
                                        }`}
                                      >
                                        {s.name.charAt(0)}
                                      </span>
                                      <span className="flex-1 min-w-0">
                                        <span className="block text-sm font-semibold leading-snug truncate">
                                          {s.name}
                                        </span>
                                        <span
                                          className={`block text-[11px] mt-0.5 truncate ${
                                            selected ? "text-white/60" : "text-gray-400"
                                          }`}
                                        >
                                          {s.packages[0]?.price}
                                          {s.packages.length > 1 ? "+" : ""} · {s.packages[0]?.period?.replace("/", "").trim() || "plan"}
                                        </span>
                                      </span>
                                      {selected && (
                                        <Check className="w-4 h-4 shrink-0 text-[#00B4D8]" strokeWidth={3} />
                                      )}
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        );
                      })}
                      {activeCategory !== "All" && (
                        <button
                          type="button"
                          onClick={() => setActiveCategory("All")}
                          className="w-full mt-1 mb-1 px-3 py-2.5 text-xs font-bold text-[#0077A8] hover:bg-[#F0F9FC] rounded-xl"
                        >
                          Show all categories
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {!pickerOpen && (
              <p className="mt-2.5 text-xs text-gray-500 leading-relaxed line-clamp-2 px-0.5">
                {active.tagline}
              </p>
            )}
          </div>

          {/* Main content */}
          <div id="service-detail" className="w-full lg:flex-1 min-w-0 scroll-mt-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <ServicePricingSection service={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <WhySection />
      <BottomCTA />
    </>
  );
}

export default function PricingPage() {
  return (
    <PageWrapper>
      <PricingContent />
    </PageWrapper>
  );
}
