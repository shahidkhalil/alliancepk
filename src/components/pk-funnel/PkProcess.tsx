"use client";

import { pkFunnelContent } from "@/lib/pkFunnelContent";

export default function PkProcess() {
  const copy = pkFunnelContent.process;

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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {copy.steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl bg-white border border-[#E8EEF2] p-5 shadow-[0_1px_2px_rgba(0,40,60,0.04)]"
            >
              <span className="text-3xl font-extrabold text-[#00283C]/20">{step.num}</span>
              <h3 className="text-base font-extrabold text-[#00283C] mt-2 mb-1.5">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
