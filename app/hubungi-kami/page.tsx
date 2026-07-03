import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { legalContent } from "@/content/legal";
import { pageContent } from "@/content/pages";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { InnerPageHero } from "@/components/sections/shared/inner-page";

export const metadata: Metadata = {
  title: "Hubungi TradeKita",
  description: pageContent.contact.description,
};

export default function ContactPage() {
  return (
    <>
      <InnerPageHero {...pageContent.contact} />
      <Section className="border-t border-line">
        <Container size="editorial">
          <div className="dot-field rounded-[24px] border border-line bg-white p-3 shadow-card">
            <div className="rounded-[16px] border border-line bg-canvas-soft p-7 md:p-10">
              <Mail className="text-gold-muted" size={22} />
              <h2 className="display-title mt-7 text-[36px]">
                {legalContent.contact.email}
              </h2>
              <p className="mt-3 font-mono text-[10px] text-muted-light">
                {pageContent.contact.response}
              </p>
              <a
                href={`mailto:${legalContent.contact.email}`}
                className="mt-8 inline-flex min-h-11 items-center rounded-full bg-black px-5 text-sm font-medium !text-white"
              >
                {pageContent.contact.emailLabel}
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
