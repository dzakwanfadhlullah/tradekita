import { Check, Sparkles } from "lucide-react";
import { faqContent } from "@/content/faq";
import { featuresContent } from "@/content/features";
import { routes } from "@/lib/routes";
import { Badge } from "@/components/ui/badge";
import { BulletList } from "@/components/ui/bullet-list";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ComparisonTable } from "@/components/marketing/comparison-table";
import { FAQAccordion } from "@/components/marketing/faq-accordion";
import { ProductVisual } from "@/components/marketing/product-visual";
import { WorkflowCard } from "@/components/marketing/workflow-card";

export function FeaturesHero() {
  const { hero } = featuresContent;
  return (
    <section className="pb-20 pt-16 md:pb-28 md:pt-24">
      <Container>
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_0.7fr]">
          <div className="max-w-[760px]">
            <Badge>{hero.eyebrow}</Badge>
            <h1 className="balance display-title mt-6 text-[48px] leading-[0.98] md:text-[64px]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-[16px] leading-8 text-muted">
              {hero.description}
            </p>
          </div>
          <dl className="grid grid-cols-3 overflow-hidden rounded-[18px] border border-line bg-white shadow-paper">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="border-r border-line p-4 text-center last:border-r-0 sm:p-5"
              >
                <dd className="font-display text-3xl">{stat.value}</dd>
                <dt className="mt-1 font-mono text-[8px] leading-4 text-muted-light">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

export function HighlightCardsSection() {
  return (
    <Section compact className="border-y border-line bg-paper-warm">
      <Container>
        <div className="grid gap-5 md:grid-cols-3">
          {featuresContent.highlights.map((item, index) => (
            <article key={item.title} className="paper-card p-6">
              <span className="font-mono text-[9px] text-gold-muted">
                0{index + 1} · {item.category}
              </span>
              <h2 className="display-title mt-8 text-[30px]">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                {item.description}
              </p>
              <div className="mt-6">
                <BulletList items={item.bullets} />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function WorkflowSection() {
  const content = featuresContent.workflow;
  return (
    <Section>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader
              eyebrow={content.eyebrow}
              title={content.title}
              description={content.description}
            />
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {content.benefits.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-ink-soft"
                >
                  <Check size={14} className="text-gold-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <WorkflowCard
            title={content.cardTitle}
            subtitle={content.cardSubtitle}
            status={content.status}
            steps={content.steps}
          />
        </div>
      </Container>
    </Section>
  );
}

export function AllFeaturesSection() {
  const content = featuresContent.all;
  return (
    <Section className="border-y border-line bg-canvas-soft">
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item) => (
            <article
              key={item.title}
              className="min-h-56 bg-white p-5 transition-colors hover:bg-paper-warm sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <Badge gold={item.category.includes("AI")}>
                  {item.category}
                </Badge>
                {item.category.includes("AI") && (
                  <Sparkles size={15} className="text-gold-muted" />
                )}
              </div>
              <h3 className="display-title mt-7 text-[27px]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function ComparisonSection() {
  const content = featuresContent.comparison;
  return (
    <Section>
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          align="center"
        />
        <div className="mt-12">
          <ComparisonTable rows={content.rows} />
        </div>
        <p className="mt-4 font-mono text-[9px] text-muted-light">
          {content.note}
        </p>
      </Container>
    </Section>
  );
}

export function FeaturesFAQSection() {
  return (
    <Section className="border-y border-line bg-paper-warm">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader
            eyebrow={faqContent.eyebrow}
            title={faqContent.title}
            description={faqContent.description}
          />
          <FAQAccordion items={faqContent.items} />
        </div>
      </Container>
    </Section>
  );
}

export function FeaturesCTASection() {
  const content = featuresContent.cta;
  return (
    <Section>
      <Container>
        <div className="grid items-center gap-10 rounded-[28px] border border-line bg-white p-6 shadow-card md:grid-cols-[1fr_0.9fr] md:p-10">
          <div>
            <h2 className="balance display-title text-[42px] leading-none md:text-[52px]">
              {content.title}
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-muted">
              {content.description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={routes.app}>{content.primary}</Button>
              <Button href={routes.pricing} variant="secondary">
                {content.secondary}
              </Button>
            </div>
          </div>
          <ProductVisual type="performance" compact label="Ringkasan akun" />
        </div>
      </Container>
    </Section>
  );
}
