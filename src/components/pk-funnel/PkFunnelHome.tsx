"use client";

import PkFunnelHero from "./PkFunnelHero";
import PkPillars from "./PkPillars";
import PkProblems from "./PkProblems";
import PkPackageSections from "./PkPackageSections";
import PkProcess from "./PkProcess";
import PkProof from "./PkProof";
import PkFaq from "./PkFaq";
import PkFinalCta from "./PkFinalCta";

export default function PkFunnelHome() {
  return (
    <>
      <PkFunnelHero />
      <PkPillars />
      <PkProblems />
      <PkPackageSections />
      <PkProcess />
      <PkProof />
      <PkFaq />
      <PkFinalCta />
    </>
  );
}
