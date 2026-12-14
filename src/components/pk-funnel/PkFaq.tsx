"use client";

import { useState } from "react";
import { pkFunnelContent } from "@/lib/pkFunnelContent";

export default function PkFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const copy = pkFunnelContent.faq;

  return (
    <section className="py-14 lg:py-16 bg-[#F8FAFC] border-y border-gray-100" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="badge-light mb-4">{copy.badge}</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] tracking-tight mt-4">
            {copy.titleBefore}{" "}
            <span className="gradient-heading">{copy.titleHighlight}</span>
          </h2>
        </div>

        <div className="space-y-3">
          {copy.items.map((f, i) => (
            <div
              key={f.q}
              className={`rounded-2xl bg-white border overflow-hidden ${
                open === i ? "border-[#00B4D8]/30 ring-1 ring-[#00B4D8]/20" : "border-[#E8EEF2]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 hover:bg-[#FAFCFD] transition-colors"
              >
                <span className="text-sm font-semibold text-[#00283C]">{f.q}</span>
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    open === i ? "bg-[#00283C] text-white rotate-45" : "bg-[#E6F4F8] text-[#00B4D8]"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              {open === i ? (
                <p className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
                  {f.a}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
