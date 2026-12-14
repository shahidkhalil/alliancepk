"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, ArrowRight, Gauge, Search, Users } from "lucide-react";
import { useMarket } from "@/context/MarketContext";
import { getMarketContent } from "@/lib/marketContent";

export default function AuditPromo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { market } = useMarket();
  const copy = getMarketContent(market).auditPromo;

  return (
    <section ref={ref} className="py-14 bg-[#00283C]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col lg:flex-row items-center gap-8"
        >
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-[#9FD3E8] text-xs font-bold uppercase tracking-wider mb-4">
              <Bot className="w-3.5 h-3.5" /> {copy.badge}
            </div>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight mb-3">
              {copy.titleLine1}
              <br className="hidden lg:block" />
              <span className="text-[#9FD3E8]"> {copy.titleHighlight}</span>
            </h2>
            <p className="text-white/60 text-sm max-w-xl mb-6">{copy.blurb}</p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6 text-xs text-white/60">
              <span className="flex items-center gap-1.5"><Gauge className="w-4 h-4 text-[#9FD3E8]" /> Speed test</span>
              <span className="flex items-center gap-1.5"><Search className="w-4 h-4 text-[#9FD3E8]" /> SEO check</span>
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-[#9FD3E8]" /> Competitor benchmark</span>
            </div>
            <a
              href="/free-website-audit"
              className="inline-flex items-center gap-2 bg-white text-[#00283C] font-bold px-7 py-3.5 rounded-md text-sm hover:bg-[#9FD3E8] transition-colors"
            >
              {copy.ctaLabel} <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="w-full max-w-sm rounded-2xl bg-white shadow-2xl overflow-hidden flex-shrink-0">
            <div className="bg-[#0077A8] px-4 py-3 flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center"><Bot className="w-4 h-4 text-white" /></div>
              <div>
                <p className="text-xs font-bold text-white">Alliance Audit Bot</p>
                <p className="text-[10px] text-white/60">online</p>
              </div>
            </div>
            <div className="p-4 space-y-2.5 bg-[#F8FAFC]">
              <div className="bg-white border border-gray-100 rounded-xl rounded-bl-sm px-3 py-2 text-xs text-gray-600 max-w-[85%]">
                👋 Paste your website and I&apos;ll audit it in 30 seconds.
              </div>
              <div className="bg-[#00283C] text-white rounded-xl rounded-br-sm px-3 py-2 text-xs ml-auto max-w-[70%]">
                yourclinic.com
              </div>
              <div className="bg-white border border-gray-100 rounded-xl rounded-bl-sm px-3 py-2 text-xs text-gray-600 max-w-[85%]">
                {copy.chatScoreLine}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
