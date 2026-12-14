"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, FileCheck2, TrendingUp, PlugZap, UserCheck } from "lucide-react";
import { useCardMotion, staggerDelay } from "@/lib/motionVariants";
import { useMarket } from "@/context/MarketContext";
import { getMarketContent } from "@/lib/marketContent";

const itemIconClass = "w-[1.15rem] h-[1.15rem] text-[#0077A8]";
const guaranteeIcons = [FileCheck2, TrendingUp, PlugZap, UserCheck] as const;

export default function Guarantee() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { entrance, hoverProps } = useCardMotion();
  const { market } = useMarket();
  const copy = getMarketContent(market).guarantee;
  const pricingHref = market === "pk" ? "/pricing" : "/pricing#ai-automation";

  return (
    <section className="py-16 lg:py-20 bg-white" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="rounded-2xl overflow-hidden border border-[#00283C]/10 shadow-xl"
        >
          <div className="bg-[#00283C] px-8 py-4 flex items-center justify-between">
            <span className="text-xs font-bold text-white/60 uppercase tracking-widest">{copy.eyebrow}</span>
            <span className="text-xs text-white/60">Alliance Tech (PVT) LTD</span>
          </div>

          <div className="bg-white p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="w-16 h-16 rounded-2xl bg-[#E8F7FB] flex items-center justify-center mb-5">
                  <ShieldCheck className="w-8 h-8 text-[#0077A8]" strokeWidth={2} aria-hidden />
                </span>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] mb-4 leading-tight tracking-tight">
                  {copy.titleBefore}
                  <br />
                  <span className="gradient-heading">{copy.titleHighlight}</span>
                </h2>
                <p className="text-gray-500 leading-relaxed mb-6">{copy.p1}</p>
                <p className="text-gray-500 leading-relaxed mb-8">{copy.p2}</p>
                <a
                  href={pricingHref}
                  data-analytics-label="view_maya_plans"
                  data-analytics-location="guarantee"
                  className="btn-dark px-8 py-4 text-base inline-flex items-center justify-center"
                >
                  {copy.ctaLabel}
                </a>
              </div>

              <div className="space-y-4">
                {copy.items.map((item, i) => {
                  const Icon = guaranteeIcons[i] ?? FileCheck2;
                  return (
                    <motion.div
                      key={item.title}
                      {...entrance(staggerDelay(i))}
                      {...hoverProps(true)}
                      className="flex gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-gray-100 card-motion"
                    >
                      <span className="flex-shrink-0 mt-0.5">
                        <Icon className={itemIconClass} strokeWidth={2} aria-hidden />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#00283C]">{item.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-100 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {copy.stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-extrabold text-[#00283C]">{s.stat}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
