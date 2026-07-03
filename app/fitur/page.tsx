import type { Metadata } from "next";
import {
  AllFeaturesSection,
  ComparisonSection,
  FeaturesCTASection,
  FeaturesFAQSection,
  FeaturesHero,
  HighlightCardsSection,
  WorkflowSection,
} from "@/components/sections/features/features-sections";

export const metadata: Metadata = {
  title: "Fitur Lengkap TradeKita",
  description:
    "Lihat semua fitur TradeKita: jurnal, laporan performa, kalender, backtest, kalkulator risiko, import MT4/MT5, dan AI Market Analyst.",
};

export default function FeaturesPage() {
  return (
    <>
      <FeaturesHero />
      <HighlightCardsSection />
      <WorkflowSection />
      <AllFeaturesSection />
      <ComparisonSection />
      <FeaturesFAQSection />
      <FeaturesCTASection />
    </>
  );
}
