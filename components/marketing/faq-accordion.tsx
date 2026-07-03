"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { FAQ } from "@/types/content";

export function FAQAccordion({ items }: { items: FAQ[] }) {
  return (
    <Accordion.Root type="single" collapsible className="border-t border-line">
      {items.map((item, index) => (
        <Accordion.Item
          key={item.question}
          value={`item-${index}`}
          className="border-b border-line"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-medium leading-6 md:text-base">
              {item.question}
              <Plus
                aria-hidden="true"
                className="shrink-0 transition-transform group-data-[state=open]:rotate-45"
                size={17}
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="faq-content overflow-hidden">
            <p className="max-w-2xl pb-6 text-sm leading-7 text-muted">
              {item.answer}
            </p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
