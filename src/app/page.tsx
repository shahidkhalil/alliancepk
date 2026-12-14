"use client";

import dynamic from "next/dynamic";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";
import HomeBelowFold from "@/components/HomeBelowFold";
import PkFunnelHome from "@/components/pk-funnel/PkFunnelHome";
import { FormProvider, useForm } from "@/context/FormContext";
import { PackageOrderProvider } from "@/context/PackageOrderContext";
import { useMarket } from "@/context/MarketContext";

const ConsultationForm = dynamic(() => import("@/components/ConsultationForm"), { ssr: false });
const AuditChatWidget = dynamic(() => import("@/components/AuditChatWidget"), { ssr: false });
const MobileStickySalesBar = dynamic(() => import("@/components/MobileStickySalesBar"), { ssr: false });
const PackageOrderForm = dynamic(() => import("@/components/PackageOrderForm"), { ssr: false });

function HomeContent() {
  const { isOpen, closeForm } = useForm();
  const { market, ready } = useMarket();
  // Keep first paint US-shaped until market resolves (avoids hydration mismatch).
  const showPkFunnel = ready && market === "pk";

  return (
    <main className="relative min-h-screen w-full max-w-full overflow-x-clip bg-white">
      {isOpen && <ConsultationForm isOpen={isOpen} onClose={closeForm} />}
      <PackageOrderForm />
      <AuditChatWidget />
      <Navigation />
      {showPkFunnel ? (
        <PkFunnelHome />
      ) : (
        <>
          <Hero />
          <HomeBelowFold />
          <FinalCTA />
        </>
      )}
      <Footer />
      <MobileStickySalesBar />
    </main>
  );
}

export default function Home() {
  return (
    <FormProvider>
      <PackageOrderProvider>
        <HomeContent />
      </PackageOrderProvider>
    </FormProvider>
  );
}
