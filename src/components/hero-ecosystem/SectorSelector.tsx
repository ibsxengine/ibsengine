"use client";

import { SECTORS, type SectorId } from "@/lib/content/hero-sectors";

type Props = {
  sectorId: SectorId;
  phase: number;
  mode: string;
  onSelect: (id: SectorId) => void;
};

export function SectorSelector({ sectorId, phase, mode, onSelect }: Props) {
  return (
    <div role="radiogroup" aria-label="Seleccionar sector" className="scrollbar-none mb-3 flex snap-x gap-2 overflow-x-auto pb-1">
      {SECTORS.map((item, index) => {
        const active = item.id === sectorId;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onSelect(item.id)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                const next = SECTORS[(index + 1) % SECTORS.length];
                onSelect(next.id);
                (event.currentTarget.parentElement?.children[(index + 1) % SECTORS.length] as HTMLButtonElement)?.focus();
              }
              if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                const prev = (index + SECTORS.length - 1) % SECTORS.length;
                onSelect(SECTORS[prev].id);
                (event.currentTarget.parentElement?.children[prev] as HTMLButtonElement)?.focus();
              }
            }}
            className={`relative min-h-11 shrink-0 snap-center overflow-hidden rounded-full border px-3 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-to ${active ? "border-gold-to bg-gold-to text-[#17243a]" : "border-white/20 bg-white/5 text-white/85 hover:bg-white/10"}`}
          >
            <span aria-hidden="true" className="mr-1.5">{item.icon}</span>
            {item.shortLabel}
            {active && mode === "autoplay" && phase > 0 && (
              <span
                className="absolute inset-x-2 bottom-1 h-0.5 origin-left rounded-full bg-[#17243a]/35"
                style={{ transform: `scaleX(${Math.min(1, phase / 8)})` }}
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
