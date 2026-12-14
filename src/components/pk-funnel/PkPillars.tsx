"use client";

import { MapPin, Share2, Target, Globe } from "lucide-react";
import { pkFunnelContent } from "@/lib/pkFunnelContent";

const icons = [MapPin, Share2, Target, Globe] as const;

export default function PkPillars() {
  const copy = pkFunnelContent.pillars;

  return (
    <section className="py-14 lg:py-16 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="badge-light mb-4">{copy.badge}</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] tracking-tight mt-4">
            {copy.titleBefore}{" "}
            <span className="gradient-heading">{copy.titleHighlight}</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
          {copy.items.map((item, i) => {
            const Icon = icons[i] ?? Globe;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E8EEF2] bg-[#F8FAFC] p-6 flex gap-4 items-start shadow-[0_1px_2px_rgba(0,40,60,0.04)]"
              >
                <span className="w-11 h-11 rounded-xl bg-white border border-[#D6EEF5] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#0077A8]" strokeWidth={2} aria-hidden />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0077A8] mb-1">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-base font-extrabold text-[#00283C] mb-1.5 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
