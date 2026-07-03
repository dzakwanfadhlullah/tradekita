import { cn } from "@/lib/utils";
import { Badge } from "./badge";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-[720px]",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <Badge>{eyebrow}</Badge>}
      <h2 className="balance display-title mt-5 text-[38px] leading-[1.02] text-ink md:text-[48px]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
