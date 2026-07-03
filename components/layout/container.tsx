import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  size = "wide",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "wide" | "visual" | "editorial";
}) {
  const sizes = {
    wide: "max-w-[1200px]",
    visual: "max-w-[1080px]",
    editorial: "max-w-[720px]",
  };

  return (
    <div
      className={cn(
        "mx-auto w-full px-5 md:px-8 lg:px-12",
        sizes[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
