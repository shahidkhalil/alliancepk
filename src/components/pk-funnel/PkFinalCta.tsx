"use client";

import { MessageCircle } from "lucide-react";
import { useForm } from "@/context/FormContext";
import { getWhatsAppHref } from "@/lib/market";
import { pkFunnelContent } from "@/lib/pkFunnelContent";

export default function PkFinalCta() {
  const { openForm } = useForm();
  const copy = pkFunnelContent.finalCta;
  const waHref = getWhatsAppHref(
    "pk",
    "Assalamualaikum — I’d like a free consultation for Website / Growth packages.",
  );

  return (
    <section className="relative py-16 lg:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-[#00283C]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(0,180,216,0.2), transparent 70%)",
        }}
      />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-4">
          {copy.title}
        </h2>
        <p className="text-white/75 mb-8 max-w-xl mx-auto leading-relaxed">{copy.sub}</p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={openForm}
            data-analytics-label="book_consultation"
            data-analytics-location="pk_funnel_final"
            className="bg-white text-[#00283C] font-bold px-8 py-4 rounded-md text-base hover:bg-[#E6F4F8] transition-colors w-full sm:w-auto"
          >
            {copy.primaryCta}
          </button>
          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-label="whatsapp_click"
              data-analytics-location="pk_funnel_final"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-bold px-8 py-4 rounded-md text-base hover:bg-white/10 transition-colors w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" aria-hidden />
              {copy.whatsappCta}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
