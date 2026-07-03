"use client";

import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { PricingPlan } from "@/types/content";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function PricingCard({ plan }: { plan: PricingPlan }) {
  const [expanded, setExpanded] = useState(false);
  const visibleFeatures = plan.features.slice(0, 7);
  const additionalFeatures = plan.features.slice(7);

  return (
    <article
      className={cn(
        "paper-card flex h-full flex-col p-5 sm:p-7",
        plan.featured && "border-gold/35 bg-paper-warm shadow-card",
      )}
    >
      <div className="flex min-h-7 items-center justify-between gap-3">
        <Badge gold={plan.featured}>{plan.badge}</Badge>
        {plan.highlight && (
          <span className="font-mono text-[9px] text-gold-muted">
            {plan.highlight}
          </span>
        )}
      </div>
      <h3 className="display-title mt-7 text-4xl">{plan.name}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{plan.description}</p>
      <div className="mt-8 flex items-end gap-2">
        <span className="font-display text-[38px] leading-none tracking-[-0.03em]">
          {plan.price}
        </span>
        <span className="pb-1 text-xs text-muted">{plan.period}</span>
      </div>
      <p className="mt-3 font-mono text-[9px] text-muted-light">{plan.yearly}</p>
      {plan.exclusive && (
        <div className="mt-6 rounded-xl border border-gold/25 bg-gold-pale/55 p-4">
          <p className="font-mono text-[9px] uppercase tracking-wide text-gold-muted">
            Eksklusif Pro
          </p>
          <p className="mt-2 text-sm font-medium">{plan.exclusive}</p>
        </div>
      )}
      <ul className="mt-7 space-y-3 border-t border-line-soft pt-6">
        {visibleFeatures.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-sm text-ink-soft">
            <Check
              aria-hidden="true"
              size={14}
              className="mt-0.5 shrink-0 text-gold-muted"
            />
            {feature}
          </li>
        ))}
      </ul>
      {additionalFeatures.length > 0 && (
        <>
          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-300",
              expanded
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">
              <ul className="space-y-3 pt-3">
                {additionalFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 text-sm text-ink-soft"
                  >
                    <Check
                      aria-hidden="true"
                      size={14}
                      className="mt-0.5 shrink-0 text-gold-muted"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
            className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line px-4 text-xs font-medium transition-colors hover:bg-white"
          >
            {expanded ? plan.collapseLabel : plan.expandLabel}
            <ChevronDown
              aria-hidden="true"
              size={14}
              className={cn(
                "transition-transform duration-300",
                expanded && "rotate-180",
              )}
            />
          </button>
        </>
      )}
      <Button
        href={routes.app}
        variant={plan.featured ? "primary" : "secondary"}
        className="mt-8 w-full"
      >
        {plan.cta}
      </Button>
    </article>
  );
}
