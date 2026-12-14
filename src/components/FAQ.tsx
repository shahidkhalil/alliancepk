"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCardMotion, staggerDelay } from "@/lib/motionVariants";
import { useMarket } from "@/context/MarketContext";
import { getMarketContent } from "@/lib/marketContent";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const { entrance, hoverProps, expandTransition } = useCardMotion();
  const { market } = useMarket();
  const copy = getMarketContent(market).faq;

  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC] scroll-mt-24" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div {...entrance(0)} className="text-center mb-10">
          <span className="badge-light mb-4">{copy.badge}</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] tracking-tight mt-4 mb-3">
            {copy.titleBefore} <span className="gradient-heading">{copy.titleHighlight}</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {copy.items.map((f, i) => (
            <motion.div
              key={f.q}
              {...entrance(staggerDelay(i))}
              {...hoverProps(false)}
              layout
              className={`card-white card-accent-light rounded-2xl overflow-hidden card-shadow-hover ${
                open === i ? "ring-1 ring-[#00B4D8]/25" : ""
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 hover:bg-[#FAFCFD] transition-colors"
              >
                <span className="text-sm font-semibold text-[#00283C]">{f.q}</span>
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                    open === i ? "bg-[#00283C] text-white rotate-45" : "bg-[#E6F4F8] text-[#00B4D8]"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={expandTransition()}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
