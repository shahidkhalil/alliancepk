"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  PhoneMissed,
  MessageSquareOff,
  CalendarX,
  ClipboardList,
  BellRing,
  UserRoundX,
} from "lucide-react";
import { FeatureCardGrid } from "@/components/ui/Card";
import { useMarket } from "@/context/MarketContext";
import { getMarketContent } from "@/lib/marketContent";

const iconClass = "w-5 h-5 text-[#0077A8]";
const problemIcons = [
  <PhoneMissed key="1" className={iconClass} strokeWidth={2} aria-hidden />,
  <MessageSquareOff key="2" className={iconClass} strokeWidth={2} aria-hidden />,
  <CalendarX key="3" className={iconClass} strokeWidth={2} aria-hidden />,
  <BellRing key="4" className={iconClass} strokeWidth={2} aria-hidden />,
  <ClipboardList key="5" className={iconClass} strokeWidth={2} aria-hidden />,
  <UserRoundX key="6" className={iconClass} strokeWidth={2} aria-hidden />,
];

export default function Problems() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { market } = useMarket();
  const copy = getMarketContent(market).problems;
  const items = copy.cards.map((card, i) => ({
    icon: problemIcons[i],
    title: card.title,
    desc: card.desc,
  }));

  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-12">
          <span className="badge-light mb-4">{copy.badge}</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] mt-4 mb-4 tracking-tight">
            {copy.titleLine1}
            <br />
            <span className="gradient-heading">{copy.titleHighlight}</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{copy.blurb}</p>
        </motion.div>

        <FeatureCardGrid items={items} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.5 }}
          whileHover={{ scale: 1.01, y: -3 }}
          whileTap={{ scale: 0.98 }}
          className="mt-10 rounded-2xl p-6 lg:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 card-cta-dark card-cta-glow"
        >
          <div>
            <p className="text-white font-bold text-base">{copy.ctaTitle}</p>
            <p className="text-white/60 text-sm mt-0.5">{copy.ctaSub}</p>
          </div>
          <a href="/#services" className="flex-shrink-0 bg-white text-[#00283C] font-bold px-5 py-2.5 rounded-md text-sm hover:bg-gray-100 transition-colors whitespace-nowrap">
            {copy.ctaLabel}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
