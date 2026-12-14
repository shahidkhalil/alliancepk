"use client";

import { useMarket } from "@/context/MarketContext";
import { getBlogHeroContent } from "@/lib/servicePageContent";

export default function BlogHero() {
  const { market } = useMarket();
  const copy = getBlogHeroContent(market);

  return (
    <section className="pt-28 pb-12 bg-[#00283C]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-3">Blog</p>
        <h1 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
          {copy.titleBefore}{" "}
          <span className="text-[#00B4D8]">{copy.titleHighlight}</span>
        </h1>
        <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">{copy.sub}</p>
      </div>
    </section>
  );
}
