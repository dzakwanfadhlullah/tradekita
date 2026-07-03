import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { blogContent } from "@/content/blog";
import { homeContent } from "@/content/home";
import { pricingContent } from "@/content/pricing";
import { routes } from "@/lib/routes";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { TrustPointRow } from "@/components/ui/trust-point-row";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BlogList } from "@/components/marketing/blog-list";
import { AsciiHeroBackground } from "@/components/marketing/ascii-hero-background";
import { FeatureShowcase } from "@/components/marketing/feature-showcase";
import { PricingCard } from "@/components/marketing/pricing-card";
import { Reveal, StaggerGroup } from "@/components/motion/reveal";

export function HomeHero() {
  const { hero } = homeContent;

  return (
    <section className="relative isolate min-h-[760px] overflow-hidden pb-0 pt-14 md:min-h-[820px] md:pt-20">
      <AsciiHeroBackground className="absolute inset-0 -z-10 h-full" />
      <Container className="relative z-10">
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal delay={0} distance={10}>
            <p className="font-mono text-[10px] leading-5 text-muted">
              {hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={70} distance={14}>
            <h1 className="balance display-title mt-6 text-[48px] leading-[0.96] md:text-[68px] lg:text-[76px]">
              {hero.title}
            </h1>
          </Reveal>
          <Reveal delay={140} distance={14}>
            <p className="mx-auto mt-7 max-w-[660px] text-[16px] leading-7 text-muted md:text-lg md:leading-8">
              {hero.description}
            </p>
          </Reveal>
          <Reveal delay={210} distance={12}>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={routes.app}>{hero.primaryCta}</Button>
              <Button href="#cara-kerja" variant="secondary">
                {hero.secondaryCta}
              </Button>
            </div>
          </Reveal>
          <Reveal delay={280} distance={10}>
            <div className="mt-7 flex justify-center">
              <TrustPointRow items={hero.trustPoints} />
            </div>
          </Reveal>
        </div>
        <div aria-hidden="true" className="h-[250px] md:h-[300px]" />
      </Container>
    </section>
  );
}

export function StatsSection() {
  return (
    <Section
      compact
      className="border-y border-line bg-paper-warm !pt-10 !pb-16 md:!pt-12 md:!pb-20"
    >
      <Container>
        <Reveal>
          <p className="mb-8 text-center font-display text-2xl">
            {homeContent.proofTitle}
          </p>
        </Reveal>
        <StaggerGroup
          as="dl"
          stagger={65}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-line bg-line lg:grid-cols-4"
        >
          {homeContent.stats.map((stat) => (
            <div key={stat.label} className="bg-white p-5 text-center md:p-7">
              <dt className="font-mono text-[9px] leading-4 text-muted-light">
                {stat.label}
              </dt>
              <dd className="mt-2 font-display text-4xl">{stat.value}</dd>
            </div>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}

export function FeaturesSection() {
  return (
    <Section id="fitur-utama">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow={homeContent.featureIntro.eyebrow}
            title={homeContent.featureIntro.title}
            description={homeContent.featureIntro.description}
          />
        </Reveal>
        <div className="mt-16 md:mt-24">
          <FeatureShowcase items={homeContent.features} />
        </div>
      </Container>
    </Section>
  );
}

export function PainPointsSection() {
  const content = homeContent.painPoints;
  return (
    <Section className="border-y border-line bg-canvas-soft">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeader
              eyebrow={content.eyebrow}
              title={content.title}
              description={content.description}
            />
          </Reveal>
          <StaggerGroup className="overflow-hidden rounded-[18px] border border-line bg-white shadow-paper">
            {content.items.map(([title, description], index) => (
              <article
                key={title}
                className="grid gap-3 border-b border-line p-5 last:border-b-0 sm:grid-cols-[42px_1fr] sm:p-6"
              >
                <span className="font-mono text-[10px] text-gold-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </StaggerGroup>
        </div>
        <Reveal delay={120}>
          <p className="mx-auto mt-10 max-w-2xl text-center font-display text-2xl leading-snug">
            {content.closing}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

export function HowItWorksSection() {
  const content = homeContent.howItWorks;
  return (
    <Section id="cara-kerja">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
            align="center"
          />
        </Reveal>
        <div className="relative mt-14">
          <Reveal
            variant="line"
            className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-line-strong md:block"
          />
          <StaggerGroup
            as="ol"
            stagger={90}
            className="relative z-10 grid gap-5 md:grid-cols-3"
          >
          {content.steps.map((step) => (
            <li key={step.number} className="paper-card p-6 md:p-7">
              <span className="font-mono text-[10px] text-gold-muted">
                {step.number}
              </span>
              <h3 className="display-title mt-8 text-[28px]">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {step.description}
              </p>
            </li>
          ))}
          </StaggerGroup>
        </div>
      </Container>
    </Section>
  );
}

export function InternalLinksSection() {
  return (
    <Section compact className="border-y border-line bg-paper-warm">
      <Container>
        <StaggerGroup className="grid gap-5 md:grid-cols-2">
          {homeContent.links.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="group paper-card flex min-h-64 flex-col justify-between p-6 transition-[transform,box-shadow,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:bg-paper-warm hover:shadow-card sm:p-8"
            >
              <span className="font-mono text-[10px] text-muted-light">
                0{index + 1} · Jelajahi
              </span>
              <div>
                <h2 className="display-title text-[36px]">{item.title}</h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted">
                  {item.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4">
                  {item.cta}{" "}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}

export function TestimonialsSection() {
  const content = homeContent.testimonials;
  return (
    <Section id="testimoni">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
        </Reveal>
        <StaggerGroup
          stagger={75}
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {content.items.map((item) => (
            <article key={item.name} className="paper-card flex flex-col p-6">
              <Quote size={18} className="text-gold-muted" />
              <blockquote className="mt-6 flex-1 font-display text-[23px] leading-[1.25] text-ink-soft">
                “{item.quote}”
              </blockquote>
              <div className="mt-8 flex items-center gap-3 border-t border-line-soft pt-5">
                <span className="grid size-9 place-items-center rounded-full bg-canvas-soft font-mono text-[10px]">
                  {item.initial}
                </span>
                <div>
                  <p className="text-xs font-medium">{item.name}</p>
                  <p className="mt-1 font-mono text-[9px] text-muted-light">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </StaggerGroup>
        <p className="mt-6 font-mono text-[9px] leading-5 text-muted-light">
          {content.disclaimer}
        </p>
      </Container>
    </Section>
  );
}

export function PricingSection() {
  return (
    <Section id="harga" className="border-y border-line bg-canvas-soft">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow={pricingContent.eyebrow}
            title={pricingContent.title}
            description={pricingContent.description}
            align="center"
          />
        </Reveal>
        <StaggerGroup
          stagger={90}
          className="mx-auto mt-14 grid max-w-[960px] gap-5 md:grid-cols-2"
        >
          {pricingContent.plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}

export function BlogPreviewSection() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow={blogContent.eyebrow}
              title={blogContent.title}
              description={blogContent.description}
            />
            <Button href="/blog" variant="secondary">
              {blogContent.cta}
            </Button>
          </div>
        </Reveal>
        <div className="mt-12">
          <BlogList articles={blogContent.articles} />
        </div>
      </Container>
    </Section>
  );
}

export function FinalCTASection() {
  const content = homeContent.finalCta;
  return (
    <Section className="pt-0">
      <Container>
        <Reveal className="dot-field dot-drift overflow-hidden rounded-[28px] border border-line bg-white p-3 shadow-card">
          <div className="rounded-[20px] border border-line bg-paper-warm px-6 py-14 text-center sm:px-10 md:py-20">
            <p className="font-mono text-[10px] text-muted">
              {content.eyebrow}
            </p>
            <h2 className="balance display-title mx-auto mt-5 max-w-2xl text-[46px] leading-none md:text-[64px]">
              {content.title}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-7 text-muted">
              {content.description}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={routes.app}>{content.primaryCta}</Button>
              <Button href={routes.login} variant="secondary">
                {content.secondaryCta}
              </Button>
            </div>
            <div className="mt-7 flex justify-center">
              <TrustPointRow items={content.trustPoints} />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
