"use client";

import { MODULES, type ModuleId } from "@/lib/content/hero-sectors";
import type { PlayMode } from "./useEcosystemMachine";

type Props = {
  active: ModuleId;
  mode: PlayMode;
  reducedMotion: boolean;
  onPauseToggle: () => void;
  onRestart: () => void;
  onNextStep: () => void;
};

export function StageControls({ active, mode, reducedMotion, onPauseToggle, onRestart, onNextStep }: Props) {
  const paused = mode === "paused";
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
      <div aria-label="Capacidades del ecosistema" className="flex flex-wrap gap-3">
        {MODULES.map((module) => (
          <span
            key={module.id}
            className={`text-xs transition-colors ${active === module.id ? "text-gold-to" : "text-white/55"}`}
          >
            <span className="mr-1" aria-hidden="true">●</span>
            {module.label}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={reducedMotion && paused ? onNextStep : onPauseToggle}
          className="min-h-11 min-w-11 rounded border border-white/25 px-3 text-sm hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold-to"
          aria-label={paused ? (reducedMotion ? "Siguiente paso" : "Reanudar demostración") : "Pausar demostración"}
        >
          {paused ? (reducedMotion ? "›" : "▶") : "Ⅱ"}
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="min-h-11 rounded border border-white/25 px-3 text-sm hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold-to"
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
}
