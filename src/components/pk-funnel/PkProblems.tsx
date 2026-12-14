"use client";

import { MapPin, Share2, Globe } from "lucide-react";
import { pkFunnelContent } from "@/lib/pkFunnelContent";

const icons = [MapPin, Share2, Globe] as const;

export default function PkProblems() {
  const copy = pkFunnelContent.problems;

  return (
    <section className="py-14 lg:py-16 bg-[#F8FAFC] border-y border-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="badge-light mb-4">{copy.badge}</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] tracking-tight mt-4">
            {copy.titleBefore}{" "}
            <span className="gradient-heading">{copy.titleHighlight}</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
          {copy.cards.map((card, i) => {
            const Icon = icons[i] ?? Globe;
            return (
              <div
                key={card.title}
                className="rounded-2xl bg-white border border-[#E8EEF2] p-6 shadow-[0_1px_2px_rgba(0,40,60,0.04),0_12px_32px_rgba(0,40,60,0.06)]"
              >
                <span className="w-11 h-11 rounded-xl bg-[#E8F7FB] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#0077A8]" strokeWidth={2} aria-hidden />
                </span>
                <h3 className="text-base font-extrabold text-[#00283C] mb-2 tracking-tight">{card.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
