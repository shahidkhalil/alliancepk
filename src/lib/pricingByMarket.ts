import type { MarketId } from "@/lib/market";
import { MARKETS } from "@/lib/market";
import { pricingServices, type ServicePricing } from "@/lib/pricingData";
import { pkPricingServices } from "@/lib/pricingData.pk";

const usPricingById = new Map(pricingServices.map((s) => [s.id, s]));
const pkPricingById = new Map(pkPricingServices.map((s) => [s.id, s]));

export function getPricingServices(market: MarketId = "us"): ServicePricing[] {
  if (market === "pk") {
    return MARKETS.pk.activePricingIds
      .map((id) => pkPricingById.get(id))
      .filter((s): s is ServicePricing => Boolean(s));
  }
  return MARKETS.us.activePricingIds
    .map((id) => usPricingById.get(id))
    .filter((s): s is ServicePricing => Boolean(s));
}

export function getServicePricing(id: string, market: MarketId = "us"): ServicePricing | undefined {
  if (market === "pk") return pkPricingById.get(id) ?? usPricingById.get(id);
  return usPricingById.get(id);
}
