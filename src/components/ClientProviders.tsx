"use client";

import type { ReactNode } from "react";
import { MarketProvider } from "@/context/MarketContext";

/** Root client providers shared by every route (including pages that skip PageWrapper). */
export default function ClientProviders({ children }: { children: ReactNode }) {
  return <MarketProvider>{children}</MarketProvider>;
}
