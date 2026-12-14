"use client";

import { ArrowRight, Check } from "lucide-react";
import { useForm } from "@/context/FormContext";
import { pkFunnelContent } from "@/lib/pkFunnelContent";
import PkFunnelVideo from "./PkFunnelVideo";

export default function PkFunnelHero() {
  const { openForm } = useForm();
  const copy = pkFunnelContent.hero;

  return (
    <section className="relative pt-20 overflow-hidden bg-white">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,40,60,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,40,60,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[420px] rounded-full pointer-events-none opacity-[0.08]"
        style={{ background: "radial-gradient(circle, #00B4D8, transparent 70%)", filter: "blur(80px)" }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <span className="badge-light inline-flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" aria-hidden />
              {copy.badge}
            </span>

            <h1 className="text-[2.1rem] sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#00283C] tracking-tight leading-[1.12] mb-5">
              {copy.h1Before}{" "}
              <span className="gradient-heading">{copy.h1Highlight}</span>
            </h1>

            <p className="text-base sm:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              {copy.sub}
            </p>

            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 mb-8">
              <button
                type="button"
                onClick={openForm}
                data-analytics-label="book_consultation"
                data-analytics-location="pk_funnel_hero"
                className="btn-dark min-h-[52px] px-8 py-4 text-base w-full sm:w-auto inline-flex items-center justify-center gap-2"
              >
                {copy.primaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden />
              </button>
              <a
                href="#packages"
                data-analytics-label="see_packages"
                data-analytics-location="pk_funnel_hero"
                className="inline-flex min-h-[52px] items-center justify-center px-8 py-4 text-base font-bold text-[#0077A8] hover:underline w-full sm:w-auto"
              >
                {copy.secondaryCta}
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2">
              {copy.trust.map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500">
                  <span className="w-4 h-4 rounded-full bg-[#00B4D8]/10 flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-[#0077A8]" strokeWidth={3} aria-hidden />
                  </span>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="w-full text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0077A8] mb-2">
              {copy.videoLabel}
            </p>
            <PkFunnelVideo />
            <p className="mt-4 text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">
              {copy.videoCaption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
