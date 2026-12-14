export type MarketId = "us" | "pk";

export const MARKET_COOKIE = "alliance_market";
export const MARKET_STORAGE_KEY = "alliance_market";
/** Set only when the visitor picks US/PK in the nav — auto geo must not override it. */
export const MARKET_MANUAL_KEY = "alliance_market_manual";

export type MarketConfig = {
  id: MarketId;
  label: string;
  currency: "USD" | "PKR";
  currencySymbol: string;
  localeHint: string;
  phoneDigits: string;
  phoneDisplay: string;
  whatsappDigits: string;
  email: string;
  addressLine: string;
  locationBadge: string;
  locationBadgeHref: string;
  primaryCta: string;
  pricingEyebrow: string;
  pricingTrustLine: string;
  whyHealthcareTitle: string;
  whyHealthcareDesc: string;
  homepagePricingBadge: string;
  homepagePricingSub: string;
  complianceMode: "hipaa" | "clinic";
  /** Homepage featured pricing service ids */
  featuredPricingIds: string[];
  /** Pricing page active catalog order */
  activePricingIds: string[];
};

const US_PHONE = (process.env.NEXT_PUBLIC_SALES_PHONE || "").replace(/\D/g, "");

export const MARKETS: Record<MarketId, MarketConfig> = {
  us: {
    id: "us",
    label: "United States",
    currency: "USD",
    currencySymbol: "$",
    localeHint: "en-US",
    phoneDigits: US_PHONE.length >= 10 ? US_PHONE : "",
    phoneDisplay: "",
    whatsappDigits: "",
    email: "Sales@alliancetechltd.com",
    addressLine: "67 Lona Ln, Rensselaer, NY 12144, United States",
    locationBadge: "Houston, TX",
    locationBadgeHref: "/dental-clinic-houston",
    primaryCta: "Book a Strategy Call",
    pricingEyebrow: "US-MARKET PRICING",
    pricingTrustLine: "US-market pricing",
    whyHealthcareTitle: "US Healthcare Focused",
    whyHealthcareDesc:
      "Built for US clinics only — HIPAA-ready infrastructure, US-market pricing, and copywriting that sounds like your front desk.",
    homepagePricingBadge: "AUTOMATION PRICING",
    homepagePricingSub:
      "Receptionist, WhatsApp, workflows, and records — see full details on the pricing page.",
    complianceMode: "hipaa",
    featuredPricingIds: ["ai-automation", "whatsapp-automation", "emr-ehr"],
    activePricingIds: [
      "ai-automation",
      "healthcare-website",
      "mobile-app",
      "whatsapp-automation",
      "emr-ehr",
      "local-seo",
      "seo",
      "google-ads",
      "meta-ads",
    ],
  },
  pk: {
    id: "pk",
    label: "Pakistan",
    currency: "PKR",
    currencySymbol: "Rs.",
    localeHint: "en-PK",
    phoneDigits: "923207800010",
    phoneDisplay: "+92 320 7800010",
    whatsappDigits: "923207800010",
    email: "sales@alliancetechltd.com",
    addressLine: "Pakistan — serving clinics nationwide",
    locationBadge: "Pakistan",
    locationBadgeHref: "/about",
    primaryCta: "Book Free Consultation",
    pricingEyebrow: "PAKISTAN CLINIC PACKAGES",
    pricingTrustLine: "Pakistan-market pricing",
    whyHealthcareTitle: "Built for Pakistan Clinics",
    whyHealthcareDesc:
      "Priced for the local market — WhatsApp-first patient journeys, PKR packages, and support for doctors, clinics, and hospitals across Pakistan.",
    homepagePricingBadge: "GROWTH + WEBSITE (PKR)",
    homepagePricingSub:
      "Business growth retainers and clinic website packages — published PKR prices for Pakistan.",
    complianceMode: "clinic",
    featuredPricingIds: ["healthcare-growth", "healthcare-website"],
    activePricingIds: [
      "healthcare-growth",
      "healthcare-website",
      "whatsapp-automation",
      "ai-automation",
      "mobile-app",
      "emr-ehr",
    ],
  },
};

export function isMarketId(value: unknown): value is MarketId {
  return value === "us" || value === "pk";
}

export function parseMarketParam(value: string | null | undefined): MarketId | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === "pk" || normalized === "pakistan") return "pk";
  if (normalized === "us" || normalized === "usa" || normalized === "united-states") return "us";
  return null;
}

export function marketFromCountryCode(countryCode: string | null | undefined): MarketId {
  return (countryCode || "").toUpperCase() === "PK" ? "pk" : "us";
}

export function getMarketConfig(market: MarketId): MarketConfig {
  return MARKETS[market];
}

export function formatMarketPhoneDisplay(market: MarketId): string {
  const config = MARKETS[market];
  if (market === "pk") return config.phoneDisplay;
  const digits = config.phoneDigits;
  if (digits.length === 11 && digits.startsWith("1")) {
    return `(${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return digits;
}

export function getTelHref(market: MarketId): string {
  const digits = MARKETS[market].phoneDigits;
  return digits ? `tel:+${digits}` : "";
}

export function getWhatsAppHref(market: MarketId, text?: string): string {
  const digits = MARKETS[market].whatsappDigits;
  if (!digits) return "";
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${digits}${q}`;
}

export function readQueryMarket(): MarketId | null {
  if (typeof window === "undefined") return null;
  try {
    return parseMarketParam(new URLSearchParams(window.location.search).get("market"));
  } catch {
    return null;
  }
}

/** Market the visitor explicitly chose in the US/PK switcher. */
export function readManualMarket(): MarketId | null {
  if (typeof window === "undefined") return null;
  try {
    if (window.localStorage.getItem(MARKET_MANUAL_KEY) !== "1") return null;
    return parseMarketParam(window.localStorage.getItem(MARKET_STORAGE_KEY));
  } catch {
    return null;
  }
}

/** @deprecated Prefer readQueryMarket / readManualMarket — kept for callers that only need any stored value. */
export function readStoredMarket(): MarketId | null {
  const fromQuery = readQueryMarket();
  if (fromQuery) return fromQuery;
  const manual = readManualMarket();
  if (manual) return manual;
  if (typeof window === "undefined") return null;
  try {
    const cookie = document.cookie
      .split(";")
      .map((c) => c.trim())
      .find((c) => c.startsWith(`${MARKET_COOKIE}=`));
    if (cookie) {
      const value = parseMarketParam(decodeURIComponent(cookie.split("=")[1] || ""));
      if (value) return value;
    }
  } catch {
    /* ignore */
  }
  try {
    return parseMarketParam(window.localStorage.getItem(MARKET_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function persistMarket(market: MarketId, opts?: { manual?: boolean }) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MARKET_STORAGE_KEY, market);
    if (opts?.manual) {
      window.localStorage.setItem(MARKET_MANUAL_KEY, "1");
    } else {
      window.localStorage.removeItem(MARKET_MANUAL_KEY);
    }
  } catch {
    /* ignore */
  }
  try {
    const maxAge = 60 * 60 * 24 * 180;
    document.cookie = `${MARKET_COOKIE}=${encodeURIComponent(market)}; path=/; max-age=${maxAge}; SameSite=Lax`;
  } catch {
    /* ignore */
  }
}

/** Pakistan timezone — works even when IP APIs are blocked by CSP or VPN. */
export function detectMarketFromTimezone(): MarketId | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Karachi") return "pk";
  } catch {
    /* ignore */
  }
  return null;
}

async function countryFromIpApi(url: string, signal?: AbortSignal): Promise<string | null> {
  const res = await fetch(url, { signal });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    country_code?: string;
    country_code2?: string;
    country?: string;
  };
  return data.country_code || data.country_code2 || data.country || null;
}

/** IP geolocation — static export can't do edge geo, so we resolve in the browser. */
export async function detectMarketFromIp(signal?: AbortSignal): Promise<MarketId> {
  const endpoints = [
    "https://ipapi.co/json/",
    "https://get.geojs.io/v1/ip/country.json",
  ];
  for (const url of endpoints) {
    try {
      const code = await countryFromIpApi(url, signal);
      if (code) return marketFromCountryCode(code);
    } catch {
      /* try next */
    }
  }
  return detectMarketFromTimezone() ?? "us";
}
