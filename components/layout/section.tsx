import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  id,
  compact = false,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  compact?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        compact ? "py-16 md:py-20" : "py-20 md:py-28 lg:py-32",
        className,
      )}
    >
      {children}
    </section>
  );
}
