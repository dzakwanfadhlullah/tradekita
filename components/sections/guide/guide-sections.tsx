import {
  BarChart3,
  Bot,
  Calculator,
  CalendarDays,
  FilePlus2,
  Upload,
} from "lucide-react";
import { guideContent } from "@/content/guide";
import { routes } from "@/lib/routes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProductVisual } from "@/components/marketing/product-visual";

const quickIcons = [FilePlus2, Upload, Calculator, BarChart3, Bot, CalendarDays];

export function GuideHero() {
  const { hero } = guideContent;
  return (
    <section className="pb-20 pt-16 md:pb-28 md:pt-24">
      <Container>
        <div className="mx-auto max-w-[760px] text-center">
          <Badge>{hero.eyebrow}</Badge>
          <h1 className="balance display-title mt-6 text-[48px] leading-[0.98] md:text-[64px]">
            {hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[16px] leading-8 text-muted">
            {hero.description}
          </p>
        </div>
      </Container>
    </section>
  );
}

export function GuideStepsSection() {
  return (
    <Section className="border-y border-line bg-paper-warm">
      <Container>
        <ol className="space-y-5">
          {guideContent.steps.map((step, index) => (
            <li
              key={step.number}
              className="paper-card grid items-center gap-6 p-5 sm:grid-cols-[72px_1fr] sm:p-7 lg:grid-cols-[72px_1fr_0.9fr]"
            >
              <span className="grid size-14 place-items-center rounded-full border border-line bg-canvas font-display text-2xl">
                {step.number}
              </span>
              <div>
                <p className="font-mono text-[9px] text-gold-muted">
                  LANGKAH {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="display-title mt-2 text-[30px]">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {step.description}
                </p>
              </div>
              <div className="hidden lg:block">
                <ProductVisual
                  type={
                    index === 2
                      ? "journal"
                      : index === 3
                        ? "performance"
                        : index === 4
                          ? "calendar"
                          : "import"
                  }
                  compact
                  label={step.title}
                />
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

export function QuickNavigationSection() {
  return (
    <Section>
      <Container>
        <h2 className="display-title text-[42px]">
          {guideContent.quickNavTitle}
        </h2>
        <p className="mt-4 text-[15px] leading-7 text-muted">
          {guideContent.quickNavDescription}
        </p>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {guideContent.quickNav.map((item, index) => {
            const Icon = quickIcons[index];
            return (
              <article key={item.title} className="bg-white p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-canvas-soft text-gold-muted">
                  <Icon size={17} />
                </span>
                <h3 className="mt-7 font-display text-[27px]">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export function GuideCTASection() {
  const content = guideContent.cta;
  return (
    <Section className="pt-0">
      <Container>
        <div className="dot-field rounded-[28px] border border-line bg-white p-3 shadow-card">
          <div className="rounded-[20px] border border-line bg-canvas-soft px-6 py-14 text-center md:py-20">
            <h2 className="display-title text-[48px]">{content.title}</h2>
            <p className="mt-4 text-[15px] text-muted">
              {content.description}
            </p>
            <div className="mt-7">
              <Button href={routes.app}>{content.label}</Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
