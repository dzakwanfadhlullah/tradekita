import { ArrowRight } from "lucide-react";
import type { Feature } from "@/types/content";
import { Badge } from "@/components/ui/badge";
import { BulletList } from "@/components/ui/bullet-list";
import { ProductVisual } from "./product-visual";
import { Reveal } from "@/components/motion/reveal";

export function FeatureShowcase({ items }: { items: Feature[] }) {
  return (
    <div className="space-y-24 md:space-y-32">
      {items.map((feature, index) => (
        <Reveal
          as="article"
          key={feature.title}
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div className={index % 2 ? "lg:order-2" : undefined}>
            <Badge gold={feature.category.includes("AI")}>
              {String(index + 1).padStart(2, "0")} · {feature.category}
            </Badge>
            <h3 className="balance display-title mt-5 text-[34px] leading-[1.04] md:text-[44px]">
              {feature.title}
            </h3>
            {feature.subtitle && (
              <p className="mt-4 text-base font-medium leading-7 text-ink-soft">
                {feature.subtitle}
              </p>
            )}
            <p className="mt-4 text-[15px] leading-7 text-muted">
              {feature.description}
            </p>
            {feature.bullets && (
              <div className="mt-6">
                <BulletList items={feature.bullets} />
              </div>
            )}
            <a
              href="/fitur"
              className="mt-7 inline-flex items-center gap-2 text-sm underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              Pelajari fitur <ArrowRight size={14} />
            </a>
          </div>
          <div className={index % 2 ? "lg:order-1" : undefined}>
            <ProductVisual type={feature.visual} label={feature.category} />
          </div>
        </Reveal>
      ))}
    </div>
  );
}
