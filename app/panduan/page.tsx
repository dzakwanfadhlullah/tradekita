import type { Metadata } from "next";
import {
  GuideCTASection,
  GuideHero,
  GuideStepsSection,
  QuickNavigationSection,
} from "@/components/sections/guide/guide-sections";

export const metadata: Metadata = {
  title: "Panduan Aplikasi TradeKita",
  description:
    "Ikuti panduan singkat TradeKita untuk mencatat trade, mengatur strategi, import MT4/MT5, memantau performa, dan memakai AI Market Analyst.",
};

export default function GuidePage() {
  return (
    <>
      <GuideHero />
      <GuideStepsSection />
      <QuickNavigationSection />
      <GuideCTASection />
    </>
  );
}
