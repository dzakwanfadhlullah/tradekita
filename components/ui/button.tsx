import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "soft";
  className?: string;
}) {
  const variants = {
    primary:
      "bg-black !text-white hover:bg-ink-soft border border-black shadow-sm",
    secondary:
      "bg-transparent text-ink border border-line hover:bg-white",
    soft: "bg-canvas-soft text-ink border border-line hover:bg-white",
  };

  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[13px] font-medium transition-all hover:-translate-y-0.5 active:translate-y-0 active:opacity-85",
        variants[variant],
        className,
      )}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        size={15}
        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
