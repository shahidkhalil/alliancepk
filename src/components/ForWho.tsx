"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  PhoneCall,
  MessageSquare,
  CalendarCheck,
  BellRing,
} from "lucide-react";
import { Card, CardIconWell } from "@/components/ui/Card";
import { useMarket } from "@/context/MarketContext";
import { getMarketContent } from "@/lib/marketContent";

const outcomeIcons = [PhoneCall, MessageSquare, CalendarCheck, BellRing] as const;

export default function ForWho() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { market } = useMarket();
  const copy = getMarketContent(market).forWho;
  const pricingHref = market === "pk" ? "/pricing" : "/pricing#ai-automation";

  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="badge-light mb-4">{copy.badge}</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] tracking-tight mt-4 mb-3">
            {copy.titleBefore} <span className="gradient-heading">{copy.titleHighlight}</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{copy.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          {copy.clinicTypes.map((type) => (
            <span
              key={type}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#00283C] bg-white border border-[#00283C]/10 shadow-[0_1px_2px_rgba(0,40,60,0.04)]"
            >
              {type}
            </span>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 mb-10">
          {copy.outcomes.map(({ title, desc }, i) => {
            const Icon = outcomeIcons[i] ?? PhoneCall;
            return (
              <Card key={title} accent feature delay={0.12 + i * 0.06} className="p-6 lg:p-7 flex gap-4 items-start">
                <CardIconWell className="flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#0077A8]" strokeWidth={2} aria-hidden />
                </CardIconWell>
                <div className="pt-1">
                  <h3 className="text-base font-extrabold text-[#00283C] mb-1.5 tracking-tight">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </Card>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <a
            href={pricingHref}
            data-analytics-label="view_maya_plans"
            data-analytics-location="for_who"
            className="btn-dark px-8 py-4 text-base inline-flex items-center justify-center"
          >
            {copy.ctaLabel}
          </a>
          <p className="text-gray-400 text-sm mt-3">{copy.trustLine}</p>
        </motion.div>
      </div>
    </section>
  );
}
