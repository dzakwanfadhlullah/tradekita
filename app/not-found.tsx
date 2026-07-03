import { pageContent } from "@/content/pages";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export default function NotFound() {
  const content = pageContent.notFound;
  return (
    <Container className="py-28 text-center md:py-40" size="editorial">
      <p className="font-mono text-[10px] text-gold-muted">{content.eyebrow}</p>
      <h1 className="display-title mt-5 text-[52px]">{content.title}</h1>
      <p className="mx-auto mt-5 max-w-lg text-[15px] leading-7 text-muted">
        {content.description}
      </p>
      <div className="mt-8">
        <Button href="/">{content.cta}</Button>
      </div>
    </Container>
  );
}
