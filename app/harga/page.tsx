import type { Metadata } from "next";
import { faqContent } from "@/content/faq";
import { pageContent } from "@/content/pages";
import { pricingContent } from "@/content/pricing";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { FAQAccordion } from "@/components/marketing/faq-accordion";
import { PricingCard } from "@/components/marketing/pricing-card";
import { InnerPageHero } from "@/components/sections/shared/inner-page";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Harga Paket TradeKita",
  description:
    "Bandingkan paket Standar dan Pro TradeKita, tersedia bulanan atau tahunan dengan hemat 10%.",
};

export default function PricingPage() {
  return (
    <>
      <InnerPageHero {...pageContent.pricing} />
      <Section className="border-y border-line bg-canvas-soft">
        <Container>
          <div className="mx-auto grid max-w-[960px] gap-5 md:grid-cols-2">
            {pricingContent.plans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeader
              eyebrow={faqContent.eyebrow}
              title={faqContent.title}
              description={faqContent.description}
            />
            <FAQAccordion items={faqContent.items.slice(4)} />
          </div>
        </Container>
      </Section>
    </>
  );
}
