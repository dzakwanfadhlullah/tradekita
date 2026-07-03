import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";

export function InnerPageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="pb-16 pt-16 md:pb-24 md:pt-24">
      <Container>
        <div className="max-w-[760px]">
          <Badge>{eyebrow}</Badge>
          <h1 className="balance display-title mt-6 text-[48px] leading-[0.98] md:text-[64px]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-8 text-muted">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}

export function EditorialDocument({
  title,
  description,
  sections,
}: {
  title: string;
  description: string;
  sections: string[][];
}) {
  return (
    <>
      <InnerPageHero
        eyebrow="Legal TradeKita"
        title={title}
        description={description}
      />
      <section className="border-t border-line py-16 md:py-24">
        <Container size="editorial">
          <div className="space-y-12">
            {sections.map(([sectionTitle, body]) => (
              <section key={sectionTitle}>
                <h2 className="display-title text-[32px]">{sectionTitle}</h2>
                <p className="mt-4 text-[15px] leading-8 text-muted">{body}</p>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
