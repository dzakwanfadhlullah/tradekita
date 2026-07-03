import Link from "next/link";
import { footerContent } from "@/content/footer";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-warm">
      <Reveal variant="fade">
        <Container className="grid gap-12 py-14 md:grid-cols-[1.2fr_2fr] md:py-20">
          <div className="max-w-sm">
            <Link href="/" className="font-display text-3xl tracking-[-0.03em]">
              {footerContent.brand}
            </Link>
            <p className="mt-4 text-sm leading-6 text-muted">
              {footerContent.description}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerContent.columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-light">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="footer-link text-sm text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Reveal>
      <div className="border-t border-line-soft">
        <Container className="flex flex-col gap-3 py-5 font-mono text-[10px] text-muted-light sm:flex-row sm:items-center sm:justify-between">
          <p>{footerContent.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <p>{footerContent.disclaimer}</p>
            <a
              href="#main-content"
              className="footer-link transition-colors hover:text-ink"
            >
              {footerContent.backToTop} ↑
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
