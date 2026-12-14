"use client";

import Link from "next/link";
import { getCaseStudiesForMarket } from "@/lib/caseStudies";
import { pkFunnelContent } from "@/lib/pkFunnelContent";

export default function PkProof() {
  const copy = pkFunnelContent.proof;
  const studies = getCaseStudiesForMarket("pk")
    .filter((c) => {
      const m = (c.market || "").toLowerCase();
      return m.includes("pakistan") && (c.type === "Website" || c.type === "Marketing");
    })
    .slice(0, 3);

  const fallback = getCaseStudiesForMarket("pk").slice(0, 3);
  const items = studies.length ? studies : fallback;

  if (!items.length) return null;

  return (
    <section className="py-14 lg:py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="badge-light mb-4">{copy.badge}</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] tracking-tight mt-4">
            {copy.titleBefore}{" "}
            <span className="gradient-heading">{copy.titleHighlight}</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-5 mb-8">
          {items.map((c) => (
            <Link
              key={c.slug}
              href={`/case-study/${c.slug}?market=pk`}
              className="rounded-2xl border border-[#E8EEF2] bg-white p-5 shadow-[0_1px_2px_rgba(0,40,60,0.04),0_12px_32px_rgba(0,40,60,0.06)] hover:border-[#00B4D8]/40 transition-colors"
            >
              <span
                className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-3"
                style={{ background: `${c.accent}1A`, color: c.accent }}
              >
                {c.type}
              </span>
              <h3 className="text-base font-extrabold text-[#00283C] mb-1.5 leading-snug">{c.client}</h3>
              <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{c.tagline}</p>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <a href="/portfolio?market=pk" className="text-sm font-bold text-[#0077A8] hover:underline">
            {copy.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
