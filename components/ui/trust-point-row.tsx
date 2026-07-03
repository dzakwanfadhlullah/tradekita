import { Check } from "lucide-react";

export function TrustPointRow({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-[10px] text-muted md:justify-start">
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-1.5">
          <span className="grid size-4 place-items-center rounded-full bg-gold-pale text-gold-muted">
            <Check aria-hidden="true" size={10} strokeWidth={2.5} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
