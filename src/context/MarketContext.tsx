"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  detectMarketFromIp,
  getMarketConfig,
  persistMarket,
  readManualMarket,
  readQueryMarket,
  type MarketConfig,
  type MarketId,
} from "@/lib/market";

type MarketContextValue = {
  market: MarketId;
  config: MarketConfig;
  ready: boolean;
  setMarket: (market: MarketId) => void;
};

const MarketContext = createContext<MarketContextValue | null>(null);

/**
 * Always start as "us" so SSR HTML and the client's first paint match.
 * Stored / geo market is applied only after mount (avoids hydration mismatch).
 *
 * Priority: ?market= → manual US/PK toggle → IP/timezone geo → us
 */
export function MarketProvider({ children }: { children: ReactNode }) {
  const [market, setMarketState] = useState<MarketId>("us");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function resolve() {
      const fromQuery = readQueryMarket();
      if (fromQuery) {
        if (!cancelled) {
          setMarketState(fromQuery);
          persistMarket(fromQuery, { manual: true });
          setReady(true);
        }
        return;
      }

      const manual = readManualMarket();
      if (manual) {
        if (!cancelled) {
          setMarketState(manual);
          setReady(true);
        }
        return;
      }

      const detected = await detectMarketFromIp(controller.signal);
      if (cancelled) return;
      setMarketState(detected);
      persistMarket(detected);
      setReady(true);
    }

    void resolve();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const setMarket = useCallback((next: MarketId) => {
    setMarketState(next);
    persistMarket(next, { manual: true });
    setReady(true);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("market", next);
      window.history.replaceState({}, "", url.toString());
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<MarketContextValue>(
    () => ({
      market,
      config: getMarketConfig(market),
      ready,
      setMarket,
    }),
    [market, ready, setMarket],
  );

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
}

export function useMarket() {
  const ctx = useContext(MarketContext);
  if (!ctx) {
    throw new Error("useMarket must be used within MarketProvider");
  }
  return ctx;
}
