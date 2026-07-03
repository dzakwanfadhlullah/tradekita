import { Check } from "lucide-react";

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2.5 text-sm leading-6 text-ink-soft"
        >
          <Check
            aria-hidden="true"
            className="mt-1 shrink-0 text-gold-muted"
            size={14}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
