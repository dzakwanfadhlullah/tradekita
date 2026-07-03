"use client";

import {
  BarChart3,
  CalendarDays,
  Check,
  FileSpreadsheet,
  Link2,
  Upload,
} from "lucide-react";
import { type CSSProperties, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const rows = [
  ["EUR/USD", "Long", "+1.8R"],
  ["XAU/USD", "Short", "+0.9R"],
  ["GBP/JPY", "Long", "-1.0R"],
];

function Chart({ muted = false }: { muted?: boolean }) {
  return (
    <svg
      viewBox="0 0 520 170"
      aria-hidden="true"
      className="h-full w-full"
    >
      <path d="M0 145H520M0 95H520M0 45H520" stroke="#F0ECE4" />
      <path
        data-demo-chart
        d="M4 142 C55 140,78 118,110 123 S172 86,214 92 S275 58,318 72 S388 30,428 45 S483 20,516 24"
        fill="none"
        stroke={muted ? "#8A857B" : "#D8A600"}
        strokeLinecap="round"
        strokeWidth="4"
      />
    </svg>
  );
}

function Metrics() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {[
        ["Net P&L", "+12.8R"],
        ["Win Rate", "58.4%"],
        ["Profit Factor", "1.82"],
      ].map(([label, value]) => (
        <div
          key={label}
          data-demo-item
          className="rounded-xl border border-line bg-white p-3"
        >
          <p className="font-mono text-[9px] text-muted-light">{label}</p>
          <p className="mt-2 font-display text-xl">{value}</p>
        </div>
      ))}
    </div>
  );
}

function JournalRows() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="grid grid-cols-[1.2fr_1fr_0.8fr] bg-canvas-soft px-3 py-2 font-mono text-[9px] text-muted-light">
        <span>Instrumen</span>
        <span>Arah</span>
        <span>Hasil</span>
      </div>
      {rows.map((row) => (
        <div
          key={row[0]}
          data-demo-item
          className="grid grid-cols-[1.2fr_1fr_0.8fr] border-t border-line-soft px-3 py-3 text-[11px]"
        >
          <span>{row[0]}</span>
          <span className="text-muted">{row[1]}</span>
          <span className={row[2].startsWith("+") ? "text-profit" : "text-loss"}>
            {row[2]}
          </span>
        </div>
      ))}
    </div>
  );
}

function CalendarVisual() {
  const positive = new Set([2, 4, 8, 9, 14, 17, 22, 24]);
  const negative = new Set([5, 11, 18, 26]);
  return (
    <div className="grid grid-cols-7 gap-1.5">
      {Array.from({ length: 28 }, (_, index) => index + 1).map((day) => (
        <div
          key={day}
          data-demo-item
          className={cn(
            "grid aspect-square place-items-center rounded-lg border border-line bg-white font-mono text-[9px] text-muted",
            positive.has(day) && "border-profit/20 bg-profit-soft text-profit",
            negative.has(day) && "border-loss/20 bg-loss-soft text-loss",
          )}
        >
          {day}
        </div>
      ))}
    </div>
  );
}

function CalculatorVisual() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {[
        ["Saldo akun", "Rp 25.000.000"],
        ["Risiko", "1%"],
        ["Stop loss", "25 pip"],
        ["Ukuran posisi", "0.40 lot"],
      ].map(([label, value], index) => (
        <div
          key={label}
          data-demo-item
          className={cn(
            "rounded-xl border border-line bg-white p-3",
            index === 3 && "border-gold/30 bg-gold-pale/60",
          )}
        >
          <p className="font-mono text-[9px] text-muted-light">{label}</p>
          <p className="mt-1.5 text-sm font-medium">{value}</p>
        </div>
      ))}
    </div>
  );
}

function ImportVisual() {
  return (
    <div className="space-y-3">
      <div
        data-demo-item
        className="flex items-center gap-3 rounded-xl border border-dashed border-line-strong bg-white p-4"
      >
        <span className="grid size-10 place-items-center rounded-xl bg-canvas-soft">
          <Upload size={17} />
        </span>
        <div>
          <p className="text-xs font-medium">MT5-history-June.csv</p>
          <p className="mt-1 font-mono text-[9px] text-muted-light">
            248 trade ditemukan
          </p>
        </div>
      </div>
      {["Trade valid · 241", "Duplikat dilewati · 5", "Non-trade · 2"].map(
        (item) => (
          <div
            key={item}
            data-demo-item
            className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-[11px]"
          >
            {item}
            <Check size={13} className="text-profit" />
          </div>
        ),
      )}
    </div>
  );
}

export function ProductVisual({
  type,
  compact = false,
  label,
}: {
  type: string;
  compact?: boolean;
  label?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      root.dataset.demoActive = "true";
      return;
    }

    root.dataset.demoReady = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        root.dataset.demoActive = "true";
        observer.unobserve(root);
      },
      { threshold: 0.35, rootMargin: "0px 0px -60px" },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const content = (() => {
    if (type === "calendar") return <CalendarVisual />;
    if (type === "calculator") return <CalculatorVisual />;
    if (type === "import") return <ImportVisual />;
    if (type === "journal" || type === "simulator") return <JournalRows />;
    if (type === "share")
      return (
        <div className="space-y-4" data-demo-item>
          <Chart />
          <div className="flex items-center justify-between rounded-xl border border-line bg-white p-3 text-xs">
            tradekita.id/backtest/tk-0182
            <Link2 size={14} />
          </div>
        </div>
      );
    if (type === "breakdown")
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["London", "64% win"],
            ["New York", "57% win"],
            ["EUR/USD", "+8.4R"],
            ["XAU/USD", "+5.1R"],
          ].map(([labelText, value], index) => (
            <div
              key={labelText}
              data-demo-item
              className="rounded-xl border border-line bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs">{labelText}</span>
                <BarChart3 size={14} className="text-gold-muted" />
              </div>
              <p className="mt-5 font-display text-2xl">{value}</p>
              <div className="mt-3 h-1.5 rounded-full bg-canvas-soft">
                <div
                  data-demo-bar
                  className="h-full rounded-full bg-gold"
                  style={
                    {
                      "--demo-width": `${78 - index * 10}%`,
                    } as CSSProperties
                  }
                />
              </div>
            </div>
          ))}
        </div>
      );
    return (
      <div className="space-y-3">
        <Metrics />
        <div className="h-40 rounded-xl border border-line bg-white p-3">
          <Chart muted={type === "backtest"} />
        </div>
      </div>
    );
  })();

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={label ?? "Visual ringkasan performa TradeKita"}
      className={cn(
        "product-demo dot-field relative overflow-hidden rounded-[24px] border border-line bg-paper p-3 shadow-card sm:p-5",
        compact ? "min-h-[260px]" : "min-h-[360px]",
      )}
    >
      <div className="relative z-10 h-full rounded-[16px] border border-line bg-canvas/95 p-4 sm:p-6">
        <div className="mb-5 flex items-center justify-between border-b border-line-soft pb-3">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-lg bg-black !text-white">
              {type === "calendar" ? (
                <CalendarDays size={13} />
              ) : (
                <FileSpreadsheet size={13} />
              )}
            </span>
            <span className="font-mono text-[9px] text-muted">
              {label ?? "TradeKita · Ringkasan performa"}
            </span>
          </div>
          <span className="rounded-full bg-profit-soft px-2 py-1 font-mono text-[8px] text-profit">
            Tersinkron
          </span>
        </div>
        {content}
      </div>
    </div>
  );
}
