import type { Metadata } from "next";
import PageWrapper from "@/components/PageWrapper";
import FinalCTA from "@/components/FinalCTA";
import ProductsGrid from "@/components/ProductsGrid";

export const metadata: Metadata = {
  title: "Our Products | Alliance Tech",
  description:
    "Products from Alliance Tech — Maya AI Receptionist, Heloo Health, Free Website Audit, and AI Business Growth Audit.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <PageWrapper>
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

        <div className="relative max-w-6xl mx-auto px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-14">
            <span className="badge-light inline-flex items-center gap-2 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" aria-hidden />
              Our Products
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#00283C] tracking-tight leading-tight mb-4">
              Products from Alliance Tech
            </h1>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Alliance Tech products you can try — Maya AI Receptionist,{" "}
              <a href="https://heloohealth.web.app/" target="_blank" rel="noopener noreferrer" className="text-[#0077A8] font-semibold hover:underline">
                Heloo Health
              </a>
              , Free Website Audit, and AI Business Growth Audit. Agency services like SEO and marketing live under Services.
            </p>
          </div>

          <ProductsGrid />
        </div>
      </section>

      <FinalCTA />
    </PageWrapper>
  );
}
