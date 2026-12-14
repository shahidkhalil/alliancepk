"use client";
import {
  Phone,
  MessageCircle,
  Globe,
  MapPin,
  Megaphone,
  Smartphone,
  Stethoscope,
  Search,
  ClipboardCheck,
  Building2,
  Sparkles,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";
import { useMarket } from "@/context/MarketContext";
import { getMarketContent } from "@/lib/marketContent";

type Tag = {
  label: string;
  href: string;
  Icon: LucideIcon;
};

const iconByHref: Record<string, LucideIcon> = {
  "/ai-receptionist": Phone,
  "/whatsapp-ai-automation": MessageCircle,
  "/clinic-website-design": Globe,
  "/local-seo-for-clinics": MapPin,
  "/digital-marketing-for-clinics": Megaphone,
  "/clinic-mobile-app": Smartphone,
  "/ehr-platform": Stethoscope,
  "/seo-for-clinics": Search,
  "/free-website-audit": ClipboardCheck,
  "/dental-clinic-houston": Building2,
  "/pricing": Building2,
  "/dental-clinic-growth": Sparkles,
  "/aesthetic-clinic-growth": HeartPulse,
};

function TagSet({ items, setKey, inert }: { items: Tag[]; setKey: string; inert?: boolean }) {
  return (
    <div className="capability-marquee-set" aria-hidden={inert || undefined}>
      {items.map((tag, i) => (
        <a
          key={`${setKey}-${tag.label}-${i}`}
          href={tag.href}
          className="capability-tag"
          tabIndex={inert ? -1 : undefined}
          data-analytics-label={`capability_${tag.label}`}
          data-analytics-location="capability_strip"
        >
          <tag.Icon className="h-4 w-4 shrink-0 text-[#00B4D8]" strokeWidth={2} />
          <span>{tag.label}</span>
        </a>
      ))}
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
  duration,
}: {
  items: Tag[];
  direction: "ltr" | "rtl";
  duration: number;
}) {
  return (
    <div className="capability-marquee">
      <div
        className={`capability-marquee-track ${
          direction === "ltr" ? "capability-marquee-ltr" : "capability-marquee-rtl"
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        <TagSet items={items} setKey="a" />
        <TagSet items={items} setKey="b" inert />
      </div>
    </div>
  );
}

/** Dual marquees — larger tags, slower scroll, contained width */
export default function CapabilityStrip() {
  const { market } = useMarket();
  const capability = getMarketContent(market).capability;
  const toTags = (rows: { label: string; href: string }[]): Tag[] =>
    rows.map((t) => ({ ...t, Icon: iconByHref[t.href] ?? Sparkles }));

  const rowOne = toTags(capability.rowOne);
  const rowTwo = toTags(capability.rowTwo);

  return (
    <section
      className="capability-strip relative overflow-hidden py-8 sm:py-10"
      aria-label="Capabilities"
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-3.5 sm:gap-4">
          <MarqueeRow items={rowOne} direction="rtl" duration={48} />
          <MarqueeRow items={rowTwo} direction="ltr" duration={52} />
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-[#021016]"
      />
    </section>
  );
}
