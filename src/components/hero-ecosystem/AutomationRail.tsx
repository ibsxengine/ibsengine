"use client";

import { useState } from "react";
import type { Sector } from "@/lib/content/hero-sectors";

type Props = {
  sector: Sector;
  phase: number;
  onTouch: () => void;
  compact?: boolean;
};

export function AutomationRail({ sector, phase, onTouch, compact }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const active = phase === 6;
  const steps = [{ label: sector.automation.trigger, rule: `Cuando ${sector.automation.trigger.toLowerCase()} → iniciar flujo` }, ...sector.automation.steps];

  return (
    <div data-anchor="automatizacion" className={`rounded-xl border border-white/10 bg-[#1c2230] p-3 ${compact ? "" : "min-h-[100px]"}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-wide text-white/65">Automatización</p>
        <span className="text-[11px] text-white/50">{sector.shortLabel}</span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {steps.map((step, index) => {
          const lit = active && index <= Math.min(steps.length - 1, 3);
          return (
            <div key={step.label} className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onTouch();
                  setOpen(open === step.label ? null : step.label);
                }}
                className={`min-h-11 max-w-[180px] rounded border px-2.5 text-left font-mono text-[12px] transition focus-visible:outline-2 focus-visible:outline-gold-to ${lit ? "border-gold-to bg-gold-to/15 text-white" : "border-white/15 bg-white/[0.03] text-white/75"}`}
              >
                {step.label}
              </button>
              {index < steps.length - 1 && <span className="text-white/35" aria-hidden="true">→</span>}
            </div>
          );
        })}
      </div>
      {open && (
        <p className="mt-2 font-mono text-[12px] text-gold-to">
          Cuando… → entonces… · {steps.find((s) => s.label === open)?.rule}
        </p>
      )}
    </div>
  );
}
