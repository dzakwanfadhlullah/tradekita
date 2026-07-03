import { Check, Minus } from "lucide-react";

export function ComparisonTable({ rows }: { rows: string[] }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-white shadow-paper">
      <div className="grid grid-cols-[1fr_88px_88px] border-b border-line bg-canvas-soft px-4 py-3 font-mono text-[9px] text-muted sm:grid-cols-[1fr_160px_160px] sm:px-6">
        <span>Kemampuan</span>
        <span className="text-center">TradeKita Pro</span>
        <span className="text-center">Excel Manual</span>
      </div>
      {rows.map((row, index) => (
        <div
          key={row}
          className="grid grid-cols-[1fr_88px_88px] items-center border-b border-line-soft px-4 py-4 last:border-b-0 sm:grid-cols-[1fr_160px_160px] sm:px-6"
        >
          <span className="pr-3 text-xs leading-5 text-ink-soft sm:text-sm">
            {row}
          </span>
          <span className="mx-auto grid size-6 place-items-center rounded-full bg-profit-soft text-profit">
            <Check aria-label="Tersedia" size={13} />
          </span>
          <span className="mx-auto grid size-6 place-items-center rounded-full bg-canvas-soft text-muted-light">
            {index % 3 === 0 ? (
              <Check aria-label="Tersedia manual" size={13} />
            ) : (
              <Minus aria-label="Tidak tersedia atau memerlukan setup" size={13} />
            )}
          </span>
        </div>
      ))}
    </div>
  );
}
