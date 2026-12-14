"use client";

import { ArrowRight, Check, MapPin, Megaphone, Clapperboard, LineChart } from "lucide-react";
import { usePackageOrder } from "@/context/PackageOrderContext";
import { getServicePricing } from "@/lib/pricingByMarket";
import { pkFunnelContent } from "@/lib/pkFunnelContent";
import type { PricingPackage, ServicePricing } from "@/lib/pricingData";

const growthIncludeIcons = [MapPin, Megaphone, Clapperboard, LineChart] as const;

/** Expand “Everything in Basic…” so each tier shows the full deliverable list. */
function expandFeatures(service: ServicePricing, pkg: PricingPackage): string[] {
  const basic = service.packages[0];
  const looksLikeIncludesBasic = pkg.features.some((f) =>
    /^everything in basic/i.test(f.trim()),
  );
  if (!looksLikeIncludesBasic || !basic || pkg === basic) {
    return pkg.features;
  }
  const extras = pkg.features.filter((f) => !/^everything in basic/i.test(f.trim()));
  const merged = [...basic.features];
  for (const f of extras) {
    if (!merged.some((m) => m.toLowerCase() === f.toLowerCase())) merged.push(f);
  }
  return merged;
}

function PackageGrid({
  service,
  analyticsLocation,
  showAllFeatures = false,
}: {
  service: ServicePricing;
  analyticsLocation: string;
  showAllFeatures?: boolean;
}) {
  const { openOrder } = usePackageOrder();

  return (
    <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
      {service.packages.map((pkg) => {
        const features = expandFeatures(service, pkg);
        const visible = showAllFeatures ? features : features.slice(0, 6);

        return (
          <div
            key={pkg.name}
            className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-[0_1px_2px_rgba(0,40,60,0.04),0_12px_32px_rgba(0,40,60,0.06)] ${
              pkg.popular ? "border-[#00B4D8] ring-1 ring-[#00B4D8]/25" : "border-[#E8EEF2]"
            }`}
          >
            {pkg.popular ? (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider bg-[#00B4D8] text-white px-3 py-1 rounded-full">
                Most popular
              </span>
            ) : null}

            <h3 className="text-lg font-extrabold text-[#00283C] mb-1">{pkg.name}</h3>
            <p className="text-2xl font-extrabold text-[#00283C] mb-1">
              {pkg.price}
              <span className="text-sm font-semibold text-gray-400 ml-1">{pkg.period}</span>
            </p>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">{pkg.description}</p>

            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0077A8] mb-2">
              What you get
            </p>
            <ul className="space-y-2 mb-6 flex-1">
              {visible.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-[#0077A8] flex-shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() =>
                openOrder({
                  serviceId: service.id,
                  serviceName: service.name,
                  packageName: pkg.name,
                  price: pkg.price,
                  period: pkg.period,
                })
              }
              data-analytics-label="order_package"
              data-analytics-location={analyticsLocation}
              data-analytics-package={pkg.name}
              className={`w-full py-3.5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 ${
                pkg.popular
                  ? "bg-gradient-to-r from-[#0077A8] to-[#00B4D8] text-white"
                  : "bg-[#00283C] text-white"
              }`}
            >
              {pkg.cta}
              <ArrowRight className="w-4 h-4" aria-hidden />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default function PkPackageSections() {
  const copy = pkFunnelContent.packages;
  const website = getServicePricing("healthcare-website", "pk");
  const growth = getServicePricing("healthcare-growth", "pk");

  if (!website || !growth) return null;

  return (
    <section id="packages" className="py-16 lg:py-20 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="badge-light mb-4">{copy.badge}</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#00283C] tracking-tight mt-4 mb-3">
            {copy.titleBefore}{" "}
            <span className="gradient-heading">{copy.titleHighlight}</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{copy.subtitle}</p>
        </div>

        <div className="mb-14">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h3 className="text-2xl font-extrabold text-[#00283C] tracking-tight">{copy.growthHeading}</h3>
              <p className="text-sm text-gray-500 mt-1">{copy.growthSub}</p>
            </div>
            <a
              href="/pricing?market=pk#healthcare-growth"
              className="text-sm font-semibold text-[#0077A8] hover:underline"
            >
              {copy.compareGrowth}
            </a>
          </div>

          <div className="mb-8 rounded-2xl border border-[#D6EEF5] bg-[#F4FBFD] p-5 sm:p-6">
            <h4 className="text-sm font-extrabold text-[#00283C] tracking-tight mb-4">
              {copy.growthIncludesTitle}
            </h4>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              {copy.growthIncludes.map((item, i) => {
                const Icon = growthIncludeIcons[i] ?? MapPin;
                return (
                  <div key={item.title} className="flex gap-3 items-start">
                    <span className="w-9 h-9 rounded-lg bg-white border border-[#D6EEF5] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#0077A8]" strokeWidth={2} aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#00283C]">{item.title}</p>
                      <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-[#0077A8] font-medium">{copy.growthNote}</p>
          </div>

          <PackageGrid service={growth} analyticsLocation="pk_funnel_growth" showAllFeatures />
        </div>

        <div>
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h3 className="text-2xl font-extrabold text-[#00283C] tracking-tight">{copy.websiteHeading}</h3>
              <p className="text-sm text-gray-500 mt-1">{copy.websiteSub}</p>
            </div>
            <a
              href="/pricing?market=pk#healthcare-website"
              className="text-sm font-semibold text-[#0077A8] hover:underline"
            >
              {copy.compareWebsite}
            </a>
          </div>
          <PackageGrid service={website} analyticsLocation="pk_funnel_website" showAllFeatures />
        </div>
      </div>
    </section>
  );
}
