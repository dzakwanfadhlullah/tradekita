import { createMetadata } from "@/lib/metadata";
import {
  BlogPreviewSection,
  FeaturesSection,
  FinalCTASection,
  HomeHero,
  HowItWorksSection,
  InternalLinksSection,
  PainPointsSection,
  PricingSection,
  StatsSection,
  TestimonialsSection,
} from "@/components/sections/home/home-sections";

export const metadata = createMetadata({
  title: "TradeKita — Jurnal Trading #1 untuk Trader Indonesia",
  description:
    "TradeKita adalah platform jurnal trading untuk trader Indonesia. Catat trade, analisis performa, simpan backtest, hitung risiko, dan import histori MT4/MT5.",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsSection />
      <FeaturesSection />
      <PainPointsSection />
      <HowItWorksSection />
      <InternalLinksSection />
      <TestimonialsSection />
      <PricingSection />
      <BlogPreviewSection />
      <FinalCTASection />
    </>
  );
}
