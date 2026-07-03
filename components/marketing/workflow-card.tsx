import { CheckCircle2 } from "lucide-react";

export function WorkflowCard({
  title,
  subtitle,
  status,
  steps,
}: {
  title: string;
  subtitle: string;
  status: string;
  steps: { label: string; description: string }[];
}) {
  return (
    <div className="dot-field rounded-[24px] border border-line bg-white p-3 shadow-card sm:p-5">
      <div className="rounded-[16px] border border-line bg-canvas p-5 sm:p-7">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <div>
            <h3 className="font-display text-2xl">{title}</h3>
            <p className="mt-1 font-mono text-[9px] text-muted-light">
              {subtitle}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-profit-soft px-2.5 py-1.5 font-mono text-[9px] text-profit">
            <CheckCircle2 size={12} /> {status}
          </span>
        </div>
        <div className="mt-5 space-y-3">
          {steps.map((step, index) => (
            <div
              key={step.label}
              className="grid grid-cols-[32px_1fr] items-start gap-3 rounded-xl border border-line bg-white p-3.5"
            >
              <span className="grid size-8 place-items-center rounded-lg bg-black font-mono text-[9px] !text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-xs font-medium">{step.label}</p>
                <p className="mt-1 text-[11px] leading-5 text-muted">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
