import type { Metadata } from "next";
import { blogContent } from "@/content/blog";
import { pageContent } from "@/content/pages";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BlogList } from "@/components/marketing/blog-list";
import { InnerPageHero } from "@/components/sections/shared/inner-page";

export const metadata: Metadata = {
  title: "Blog Jurnal Trading & Edukasi",
  description:
    "Artikel TradeKita tentang jurnal trading, evaluasi performa, forex untuk pemula, backtest, dan manajemen risiko.",
};

export default function BlogPage() {
  return (
    <>
      <InnerPageHero {...pageContent.blog} />
      <Section className="border-t border-line">
        <Container>
          <BlogList articles={blogContent.articles} />
        </Container>
      </Section>
    </>
  );
}
