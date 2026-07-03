import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

type Article = {
  rank: string;
  category: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  count: string;
};

export function BlogList({ articles }: { articles: Article[] }) {
  return (
    <div className="border-t border-line">
      {articles.map((article) => (
        <Reveal
          as="article"
          key={article.title}
          className="group -mx-4 grid gap-3 rounded-xl border-b border-line px-4 py-6 transition-colors duration-200 hover:bg-paper-warm sm:grid-cols-[52px_1fr_auto] sm:gap-5"
        >
          <span className="font-mono text-[10px] text-muted-light">
            {article.rank}
          </span>
          <div>
            <div className="flex flex-wrap gap-2 font-mono text-[9px] text-muted-light">
              <span>{article.category}</span>
              <span>·</span>
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.readingTime}</span>
            </div>
            <h3 className="balance mt-3 font-display text-2xl leading-tight transition-colors group-hover:text-gold-muted md:text-[28px]">
              {article.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              {article.description}
            </p>
          </div>
          <Link
            href="/blog"
            aria-label={`Baca ${article.title}`}
            className="self-center justify-self-start rounded-full border border-line p-3 transition-[background-color,transform] duration-200 group-hover:translate-x-1 group-hover:bg-white sm:justify-self-end"
          >
            <ArrowRight size={15} />
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
