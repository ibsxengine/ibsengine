"use client";

import type { Sector, SectorId } from "@/lib/content/hero-sectors";
import { SECTORS } from "@/lib/content/hero-sectors";

type Props = {
  sector: Sector;
  onOtherSector: (id: SectorId) => void;
};

export function OutcomeCard({ sector, onOtherSector }: Props) {
  const next = SECTORS[(SECTORS.findIndex((s) => s.id === sector.id) + 1) % SECTORS.length];
  return (
    <div className="mt-3 rounded-xl border border-gold-to/35 bg-navy/70 p-3">
      <p className="text-xs font-semibold text-gold-to">Lo que no tuviste que hacer</p>
      <ul className="mt-2 grid gap-1 text-sm text-white/80 sm:grid-cols-3">
        {sector.outcome.savedTasks.map((task) => (
          <li key={task}>
            <span aria-hidden="true" className="mr-1 text-emerald-300">✓</span>
            <s>{task}</s>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onOtherSector(next.id)}
          className="min-h-11 text-sm text-gold-to underline underline-offset-4"
        >
          Ver otro sector
        </button>
        <a href="/contacto" className="inline-flex min-h-11 items-center text-sm text-gold-to underline underline-offset-4">
          Quiero recuperar mi tiempo →
        </a>
      </div>
    </div>
  );
}
