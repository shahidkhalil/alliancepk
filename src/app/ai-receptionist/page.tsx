"use client";
import PageWrapper from "@/components/PageWrapper";
import ServicePageHero from "@/components/ServicePageHero";
import AICallMockup from "@/components/AICallMockup";
import ReceptionistDemo from "@/components/ReceptionistDemo";
import FinalCTA from "@/components/FinalCTA";
import ParallaxSection from "@/components/ParallaxSection";
import { FeatureCardGrid, ContentCardList } from "@/components/ui/Card";
import { useForm } from "@/context/FormContext";
import { useMarket } from "@/context/MarketContext";
import { getMayaPageContent } from "@/lib/servicePageContent";

const stats = [
  { stat: "0", label: "Missed calls" },
  { stat: "24/7", label: "Availability" },
  { stat: "3x", label: "More bookings" },
  { stat: "5s", label: "Answer time" },
];

export default function AIReceptionist() {
  const { openForm } = useForm();
  const { market, config } = useMarket();
  const copy = getMayaPageContent(market);
  const features = copy.features;
  const faqs = copy.faqs;

  return (
    <PageWrapper>
      <ServicePageHero
        badge="PRODUCT · MAYA AI RECEPTIONIST FOR HOUSTON & TEXAS CLINICS"
        headline="Too Many Calls, Too Few Staff?"
        highlight="Never Miss a Patient Again"
        subheadline="Busy Houston clinics miss 25–40% of calls at peak hours — every one a lost patient. Maya AI Receptionist answers every call and chat at once, 24/7 in English, and books them automatically. Try the live demo below."
      />

      <section className="py-8 sm:py-12 bg-[#F8FAFC] border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-2xl sm:text-4xl font-extrabold text-[#00283C] mb-0.5 sm:mb-1">{s.stat}</div>
              <div className="text-[11px] sm:text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="demo" className="py-10 sm:py-16 bg-white border-b border-gray-100 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mb-6 sm:mb-10">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#00283C] mb-2 sm:mb-3">
            Try It <span className="gradient-heading">Right Now</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-500">
            This is Maya AI Receptionist for a sample clinic. Ask about prices, hours, treatments — or book an appointment.
          </p>
        </div>
        <ReceptionistDemo />
      </section>

      <section className="py-16 bg-[#F8FAFC] border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6 text-center mb-10">
          <h2 className="text-2xl lg:text-3xl font-extrabold text-[#00283C] mb-3">
            Hear It <span className="gradient-heading">In Action</span>
          </h2>
          <p className="text-gray-500">A real call, answered, qualified, and booked — without a single human involved.</p>
        </div>
        <AICallMockup />
      </section>

      <ParallaxSection id="maya-features" className="border-b border-[#00B4D8]/10 bg-gradient-to-b from-[#F4FBFD] to-white py-16 scroll-mt-20" intensity={34}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00B4D8]/25 bg-white/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0077A8] shadow-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00B4D8]" />
              Capabilities
            </span>
            <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-[#00283C]">
              What the AI <span className="gradient-heading">Handles For You</span>
            </h2>
            <p className="mx-auto max-w-xl text-gray-500">
              Every phone interaction your clinic receives — automated, professional, and never on hold.
            </p>
          </div>
          <FeatureCardGrid items={features} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" />
        </div>
      </ParallaxSection>

      <section className="py-16 bg-[#F8FAFC] border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl lg:text-3xl font-extrabold text-[#00283C] text-center mb-6">
            {copy.seoTitleBefore} <span className="gradient-heading">{copy.seoTitleHighlight}</span>
          </h2>
          <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
            {copy.seoParagraphs.map((para, i) => (
              <p key={i}>
                {para === "VALUE_PLACEHOLDER" ? (
                  <>
                    For a busy dental, aesthetic, dermatology, or multi-specialty clinic, the math is simple.{" "}
                    {copy.valueExample} That&apos;s the leak an AI receptionist closes.
                  </>
                ) : (
                  para
                )}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#00283C] text-center mb-8">Common Questions</h2>
          <ContentCardList items={faqs} />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
      </section>

      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-[#00283C]/10 bg-white p-5 sm:p-6 text-center">
            <p className="text-base sm:text-lg font-bold text-[#00283C] mb-1">
              Like what you just tried?
            </p>
            <p className="text-sm text-gray-500 mb-5 max-w-md mx-auto">
              Book a short setup call for your clinic — or run a free website audit first.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/free-website-audit"
                data-analytics-label="start_website_audit"
                data-analytics-location="maya_page_bottom"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#00283C] text-white text-sm font-bold hover:bg-[#003D5C] transition-colors"
              >
                Free Clinic Audit
              </a>
              <button
                type="button"
                onClick={openForm}
                data-analytics-label="book_consultation"
                data-analytics-location="maya_page_bottom"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-[#00283C]/20 text-[#00283C] text-sm font-bold hover:bg-white transition-colors"
              >
                {config.primaryCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </PageWrapper>
  );
}
