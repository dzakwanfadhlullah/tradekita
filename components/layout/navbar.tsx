"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navContent } from "@/content/nav";
import { cn } from "@/lib/utils";
import { Container } from "./container";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    const initialFrame = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-40 border-b border-line-soft/80 bg-canvas/88 backdrop-blur-md transition-[background-color,box-shadow] duration-300",
        scrolled && "bg-canvas/96 shadow-sm",
      )}
    >
      <Container
        className={cn(
          "flex h-[72px] items-center justify-between transition-[height] duration-300",
          scrolled && "h-16",
        )}
      >
        <Link
          href="/"
          aria-label="TradeKita beranda"
          className="group inline-flex items-center gap-2.5"
        >
          <span className="grid size-9 place-items-center rounded-full border border-line bg-white shadow-sm">
            <Image
              src="/images/brand/tradekita-logo.svg"
              alt=""
              width={28}
              height={28}
              priority
            />
          </span>
          <span className="font-display text-[22px] tracking-[-0.03em]">
            TradeKita
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <nav
            aria-label="Navigasi utama"
            className="flex items-center rounded-full border border-line-soft bg-white/75 p-1 shadow-sm"
          >
            {navContent.links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-[13px] text-muted transition-colors hover:bg-paper-warm hover:text-ink",
                    active && "bg-black !text-white",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <a
            href={navContent.cta.href}
            className="rounded-full bg-black px-4 py-2 text-[13px] font-medium !text-white transition-colors hover:bg-ink-soft"
          >
            {navContent.cta.label}
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-full border border-line bg-white md:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </Container>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cn(
          "grid border-t border-line-soft transition-[grid-template-rows,opacity] duration-300 md:hidden",
          open
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navContent.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm transition-colors hover:bg-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={navContent.cta.href}
              tabIndex={open ? 0 : -1}
              className="mt-2 rounded-full bg-black px-4 py-3 text-center text-sm font-medium !text-white"
            >
              {navContent.cta.label}
            </a>
          </Container>
        </div>
      </div>
    </header>
  );
}
