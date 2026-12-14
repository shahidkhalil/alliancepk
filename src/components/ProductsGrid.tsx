"use client";

import { ArrowRight } from "lucide-react";
import { useMarket } from "@/context/MarketContext";
import { getProductsForMarket } from "@/lib/productsData";

export default function ProductsGrid() {
  const { market } = useMarket();
  const items = getProductsForMarket(market);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
      {items.map(({ name, blurb, href, badge, cta, Icon, external }) => (
        <a
          key={href}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group rounded-2xl bg-white border border-[#E8EEF2] shadow-[0_1px_2px_rgba(0,40,60,0.04),0_12px_32px_rgba(0,40,60,0.06)] p-6 lg:p-7 hover:border-[#00B4D8]/40 hover:shadow-[0_12px_36px_rgba(0,119,168,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0077A8]/25 transition-all duration-200"
        >
          <div className="flex items-start justify-between gap-3 mb-5">
            <span className="w-11 h-11 rounded-xl bg-[#E8F7FB] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#00283C]">
              <Icon
                className="w-5 h-5 text-[#0077A8] transition-colors duration-200 group-hover:text-white"
                strokeWidth={2}
                aria-hidden
              />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0077A8] bg-[#E8F7FB] border border-[#D6EEF5] rounded-full px-2.5 py-1">
              {badge}
            </span>
          </div>
          <h2 className="text-lg font-extrabold text-[#00283C] mb-2 tracking-tight">{name}</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-5">{blurb}</p>
          <span className="text-sm font-bold text-[#0077A8] inline-flex items-center gap-1">
            {cta}
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </span>
        </a>
      ))}
    </div>
  );
}
