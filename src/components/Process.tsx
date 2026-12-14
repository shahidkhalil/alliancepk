"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useMarket } from "@/context/MarketContext";
import { getMarketContent } from "@/lib/marketContent";

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { market } = useMarket();
  const copy = getMarketContent(market).process;
  const pricingHref = market === "pk" ? "/pricing" : "/pricing#ai-automation";

  return (
    <section className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="badge-light mb-4">{copy.badge}</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] tracking-tight mt-4 mb-3">
            {copy.titleBefore} <span className="gradient-heading">{copy.titleHighlight}</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">{copy.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {copy.steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.06 * i }}
              className="p-6 lg:p-7 rounded-2xl border border-[#E8EEF2] bg-white shadow-[0_1px_2px_rgba(0,40,60,0.04),0_12px_32px_rgba(0,40,60,0.06)] relative"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl font-extrabold bg-gradient-to-br from-[#00283C] to-[#0077A8] bg-clip-text text-transparent opacity-30">
                  {step.num}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0077A8] bg-[#E8F7FB] border border-[#D6EEF5] px-2.5 py-1 rounded-full">
                  {step.time}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#00283C] mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mb-6">{copy.footerNote}</p>
        <div className="flex justify-center">
          <a
            href={pricingHref}
            data-analytics-label="view_maya_plans"
            data-analytics-location="process"
            className="btn-dark px-8 py-4 text-base inline-flex items-center justify-center"
          >
            {copy.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
