import type { Metadata } from "next";
import { faqContent } from "@/content/faq";
import { pageContent } from "@/content/pages";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { FAQAccordion } from "@/components/marketing/faq-accordion";
import { InnerPageHero } from "@/components/sections/shared/inner-page";

export const metadata: Metadata = {
  title: "FAQ TradeKita",
  description:
    "Jawaban tentang import MT4/MT5, backtest, peringatan disiplin, pembayaran, langganan, dan penyimpanan data TradeKita.",
};

export default function FAQPage() {
  return (
    <>
      <InnerPageHero {...pageContent.faq} />
      <Section className="border-t border-line">
        <Container size="editorial">
          <FAQAccordion items={faqContent.items} />
        </Container>
      </Section>
    </>
  );
}
