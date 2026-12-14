"use client";
import PageWrapper from "@/components/PageWrapper";
import ServicePageHero from "@/components/ServicePageHero";
import FinalCTA from "@/components/FinalCTA";
import { FeatureCardGrid, AnimatedSurface } from "@/components/ui/Card";
import { staggerDelay } from "@/lib/motionVariants";
import WhatsAppDemo from "@/components/WhatsAppDemo";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useMarket } from "@/context/MarketContext";
import { getWhatsAppPageContent } from "@/lib/servicePageContent";

const stats = [
  { stat: "5s", label: "Reply time" },
  { stat: "3x", label: "More bookings" },
  { stat: "60%", label: "Fewer no-shows" },
  { stat: "24/7", label: "Always on" },
];

function StepsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { market } = useMarket();
  const { steps } = getWhatsAppPageContent(market);

  return (
    <section className="py-14 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-3xl mx-auto px-6">
        <motion.h2 initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-[#00283C] text-center mb-8">How It Works</motion.h2>
        <div className="space-y-4">
          {steps.map((s, i) => (
            <AnimatedSurface key={s.n} delay={staggerDelay(i)} className="p-6 border border-gray-100 flex gap-5">
              <div className="text-2xl font-extrabold text-[#00B4D8] flex-shrink-0 w-10">{s.n}</div>
              <div>
                <h3 className="font-bold text-[#00283C] mb-1">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </AnimatedSurface>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { market } = useMarket();
  const { features, featuresSubtitle } = getWhatsAppPageContent(market);

  return (
    <section className="py-16 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-[#00283C] mb-3">
            What It <span className="gradient-heading">Does Automatically</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">{featuresSubtitle}</p>
        </motion.div>
        <FeatureCardGrid items={features} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" />
      </div>
    </section>
  );
}

export default function WhatsAppAIAutomation() {
  return (
    <PageWrapper>
      <ServicePageHero
        badge="WHATSAPP AI FOR CLINICS"
        headline="Reply to Every Patient"
        highlight="in Under 5 Seconds"
        subheadline="Our WhatsApp AI handles patient messages, books appointments, and sends reminders — automatically, in English, round the clock."
      />

      <section className="py-12 bg-[#F8FAFC] border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-extrabold text-[#00283C] mb-1">{s.stat}</div>
              <div className="text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <WhatsAppDemo />
      <FeaturesSection />
      <StepsSection />
      <FinalCTA />
    </PageWrapper>
  );
}
