"use client";
import { useState, useEffect, useMemo } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useForm } from "@/context/FormContext";
import { useMarket } from "@/context/MarketContext";
import { products } from "@/lib/productsData";
import type { MarketId } from "@/lib/market";
import { getMarketContent } from "@/lib/marketContent";

interface DropdownLink { label: string; href: string; external?: boolean; }
interface DropdownGroup { title: string; links: DropdownLink[]; }
interface Dropdown {
  heading: string;
  links?: DropdownLink[];
  top?: DropdownLink[];
  groups?: DropdownGroup[];
}
interface NavLink { label: string; href: string; dropdown: Dropdown | null; }

const navLinks: NavLink[] = [
  {
    label: "Our Products",
    href: "/products",
    dropdown: {
      heading: "Our Products",
      top: [{ label: "All Products", href: "/products" }],
      groups: [
        {
          title: "Products",
          links: products.map((p) => ({
            label: p.name,
            href: p.href,
            external: p.external,
          })),
        },
      ],
    },
  },
  {
    label: "Services",
    href: "/#services",
    dropdown: {
      heading: "Services",
      top: [{ label: "All Services", href: "/services" }],
      groups: [
        {
          title: "AI Automation",
          links: [
            { label: "Maya AI Receptionist", href: "/ai-receptionist" },
            { label: "WhatsApp AI Automation", href: "/whatsapp-ai-automation" },
          ],
        },
        {
          title: "SEO",
          links: [
            { label: "SEO for Clinics", href: "/seo-for-clinics" },
            { label: "Local SEO for Clinics", href: "/local-seo-for-clinics" },
          ],
        },
        {
          title: "Digital Marketing",
          links: [
            { label: "Digital Marketing", href: "/digital-marketing-for-clinics" },
          ],
        },
        {
          title: "Web & App",
          links: [
            { label: "Clinic Websites", href: "/clinic-website-design" },
            { label: "Patient Mobile App", href: "/clinic-mobile-app" },
          ],
        },
        {
          title: "Platform",
          links: [
            { label: "EHR Platform", href: "/ehr-platform" },
          ],
        },
      ],
    },
  },
  {
    label: "About Us",
    href: "/about",
    dropdown: null,
  },
  {
    label: "Case Studies",
    href: "/portfolio",
    dropdown: null,
  },
  {
    label: "Blog",
    href: "/blog",
    dropdown: null,
  },
  {
    label: "Pricing",
    href: "/pricing",
    dropdown: null,
  },
];

function externalProps(external?: boolean) {
  return external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};
}

function MarketSwitcher({
  market,
  onChange,
  className = "",
}: {
  market: MarketId;
  onChange: (m: MarketId) => void;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center rounded-full border border-gray-200 bg-gray-50 p-0.5 text-[11px] font-bold ${className}`}>
      <button
        type="button"
        onClick={() => onChange("us")}
        className={`rounded-full px-2.5 py-1 transition-colors ${market === "us" ? "bg-white text-[#00283C] shadow-sm" : "text-gray-500 hover:text-[#00283C]"}`}
        aria-pressed={market === "us"}
      >
        US
      </button>
      <button
        type="button"
        onClick={() => onChange("pk")}
        className={`rounded-full px-2.5 py-1 transition-colors ${market === "pk" ? "bg-white text-[#00283C] shadow-sm" : "text-gray-500 hover:text-[#00283C]"}`}
        aria-pressed={market === "pk"}
      >
        PK
      </button>
    </div>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const { openForm } = useForm();
  const { market, config, setMarket } = useMarket();
  const hideHrefs = getMarketContent(market).navHideHrefs;

  const visibleNavLinks = useMemo(() => {
    if (!hideHrefs.length) return navLinks;
    const hide = new Set(hideHrefs);
    return navLinks.map((link) => {
      if (!link.dropdown?.groups) return link;
      return {
        ...link,
        dropdown: {
          ...link.dropdown,
          groups: link.dropdown.groups.map((g) => ({
            ...g,
            links: g.links.filter((d) => !hide.has(d.href)),
          })),
        },
      };
    });
  }, [hideHrefs]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white border-b border-gray-100 shadow-sm" : "bg-white/95 backdrop-blur-sm"
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Logo — horizontal lockup fits a header bar properly */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <a href="/" className="flex items-center bg-transparent">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-horizontal.png"
                  alt="Alliance Tech"
                  width={1043}
                  height={200}
                  className="h-9 lg:h-11 w-auto object-contain bg-transparent"
                  decoding="async"
                  fetchPriority="high"
                />
              </a>
              <a href={config.locationBadgeHref}
                className="hidden xl:inline-flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-[#00283C] border-l border-gray-200 pl-3 transition-colors">
                📍 {config.locationBadge}
              </a>
            </div>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {visibleNavLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.label} className="relative group">
                    <button
                      type="button"
                      aria-label={`${link.label} menu`}
                      aria-haspopup="true"
                      className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-[#00283C] transition-colors px-3 py-2 rounded-md hover:bg-gray-50"
                    >
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
                    </button>

                    {/* Transparent bridge + dropdown panel — pt-2 closes the hover gap */}
                    <div className={`absolute top-full left-0 pt-2 ${link.dropdown.groups ? "w-64" : "w-56"} opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50`}>
                      <div className="rounded-xl py-3 bg-white shadow-xl border border-gray-100">
                        {link.dropdown.groups ? (
                          <>
                            {link.dropdown.top?.map((d) => (
                              <a key={d.label} href={d.href}
                                className="block px-4 py-2 text-sm font-semibold text-[#00283C] hover:bg-[#F0F7FA] transition-colors">
                                {d.label}
                              </a>
                            ))}
                            {link.dropdown.groups.map((g, gi) => (
                              <div key={g.title} className={gi > 0 ? "mt-1 pt-2 border-t border-gray-100" : "mt-1"}>
                                <p className="px-4 pb-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">{g.title}</p>
                                {g.links.map((d) => (
                                  <a key={d.label} href={d.href} {...externalProps(d.external)}
                                    className="block px-4 py-2 text-sm text-gray-600 hover:text-[#00283C] hover:bg-[#F0F7FA] transition-colors">
                                    {d.label}
                                  </a>
                                ))}
                              </div>
                            ))}
                          </>
                        ) : (
                          <>
                            <p className="px-4 pb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">{link.dropdown.heading}</p>
                            {link.dropdown.links!.map((d) => (
                              <a key={d.label} href={d.href} {...externalProps(d.external)}
                                className="block px-4 py-2 text-sm text-gray-600 hover:text-[#00283C] hover:bg-[#F0F7FA] transition-colors">
                                {d.label}
                              </a>
                            ))}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a key={link.label} href={link.href}
                    className="text-sm font-medium text-gray-700 hover:text-[#00283C] transition-colors px-3 py-2 rounded-md hover:bg-gray-50 relative group">
                    {link.label}
                    <span className="absolute bottom-0 left-3 right-3 h-px bg-[#00283C] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </a>
                )
              )}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <MarketSwitcher market={market} onChange={setMarket} />
              <button
                onClick={openForm}
                data-analytics-label="book_consultation"
                data-analytics-location="desktop_navigation"
                className="btn-dark px-5 py-2.5 text-sm"
              >
                {config.primaryCta}
              </button>
            </div>

            {/* Mobile toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-[#00283C] hover:bg-gray-100 transition-colors">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
          <div className="fixed top-20 left-0 right-0 z-40 bg-white border-b border-gray-100 shadow-lg max-h-[80vh] overflow-y-auto">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {visibleNavLinks.map((link) => (
                <div key={link.label}>
                  {link.dropdown ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={mobileExpanded === link.label}
                        onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}
                        className="w-full flex items-center justify-between px-3 py-3 text-sm font-semibold text-gray-700 hover:text-[#00283C] hover:bg-[#F0F7FA] rounded-lg transition-colors">
                        {link.label}
                        <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === link.label ? "rotate-180" : ""}`} />
                      </button>
                      {mobileExpanded === link.label && (
                          <div className="overflow-hidden pl-4">
                            {link.dropdown.groups ? (
                              <>
                                {link.dropdown.top?.map((d) => (
                                  <a key={d.label} href={d.href} onClick={() => setMobileOpen(false)}
                                    className="block px-3 py-2 text-sm font-semibold text-[#00283C] hover:bg-[#F0F7FA] rounded-lg transition-colors">
                                    {d.label}
                                  </a>
                                ))}
                                {link.dropdown.groups.map((g) => (
                                  <div key={g.title} className="mt-1">
                                    <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">{g.title}</p>
                                    {g.links.map((d) => (
                                      <a key={d.label} href={d.href} {...externalProps(d.external)} onClick={() => setMobileOpen(false)}
                                        className="block px-3 py-2 text-sm text-gray-600 hover:text-[#00283C] hover:bg-[#F0F7FA] rounded-lg transition-colors">
                                        {d.label}
                                      </a>
                                    ))}
                                  </div>
                                ))}
                              </>
                            ) : (
                              link.dropdown.links!.map((d) => (
                                <a key={d.label} href={d.href} {...externalProps(d.external)} onClick={() => setMobileOpen(false)}
                                  className="block px-3 py-2 text-sm text-gray-600 hover:text-[#00283C] hover:bg-[#F0F7FA] rounded-lg transition-colors">
                                  {d.label}
                                </a>
                              ))
                            )}
                          </div>
                        )}
                    </>
                  ) : (
                    <a href={link.href} onClick={() => setMobileOpen(false)}
                      className="block px-3 py-3 text-sm font-semibold text-gray-700 hover:text-[#00283C] hover:bg-[#F0F7FA] rounded-lg transition-colors">
                      {link.label}
                    </a>
                  )}
                </div>
              ))}
              <div className="pt-3 border-t border-gray-100 mt-2 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-semibold text-gray-500">Market</span>
                  <MarketSwitcher market={market} onChange={setMarket} />
                </div>
                <button
                  type="button"
                  onClick={() => { setMobileOpen(false); openForm(); }}
                  data-analytics-label="book_consultation"
                  data-analytics-location="mobile_navigation"
                  className="btn-dark w-full py-3 text-sm">
                  {config.primaryCta}
                </button>
              </div>
            </div>
          </div>
        )}
    </>
  );
}
