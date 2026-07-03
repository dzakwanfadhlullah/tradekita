import { cn } from "@/lib/utils";

export function Badge({
  children,
  gold = false,
  className,
}: {
  children: React.ReactNode;
  gold?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-full border border-line bg-white px-2.5 font-mono text-[10px] text-muted",
        gold && "border-gold/25 bg-gold-pale text-gold-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
