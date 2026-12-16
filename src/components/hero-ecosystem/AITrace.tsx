"use client";

import type { Sector } from "@/lib/content/hero-sectors";
import { activeModuleForPhase } from "@/lib/content/hero-sectors";

type Props = {
  sector: Sector;
  phase: number;
  decisionId: string | null;
  compact?: boolean;
};

export function AITrace({ sector, phase, decisionId, compact }: Props) {
  const moduleLabel =
    activeModuleForPhase(phase) === "ia"
      ? "IA"
      : activeModuleForPhase(phase) === "comunicacion"
        ? "Comunicación"
        : activeModuleForPhase(phase) === "automatizacion"
          ? "Automatización"
          : "Gestión";

  const lines: string[] = [];
  if (phase <= 0) lines.push("Conectando capacidades…");
  else if (phase === 1) lines.push(`Entrada · ${sector.channel.kind}`);
  else if (phase === 2) lines.push(...sector.ai.understood.slice(0, 3));
  else if (phase === 3) lines.push(`Consultando ${sector.ai.consult.recordId}`, sector.ai.consult.note);
  else if (phase === 4 || phase === 5) lines.push(sector.ai.proposal.title, ...sector.ai.proposal.lines.slice(0, 2));
  else if (phase === 6) lines.push("Activando flujo…", sector.automation.trigger);
  else if (phase === 7) lines.push("Actualizando gestión…", `${sector.management.change.from} → ${sector.management.change.to}`);
  else lines.push(sector.channel.reply ?? "Resultado enviado");

  if (decisionId) {
    const label = sector.decision.options.find((o) => o.id === decisionId)?.label;
    if (label) lines.push(`✓ ${label}`);
  }

  const shown = lines.slice(-3);

  return (
    <div className="w-full max-w-[240px] rounded-lg border border-white/10 bg-[#0d1e3a]/95 p-2.5 font-mono text-[12px] leading-5 text-white/90 shadow-lg sm:p-3">
      <p className="mb-1 text-[10px] uppercase tracking-wider text-gold-to">{phase === 0 ? "Sistema IBS" : moduleLabel}</p>
      {compact ? (
        <p className="truncate">{shown[shown.length - 1]}</p>
      ) : (
        <ul className="space-y-0.5">
          {shown.map((line, i) => (
            <li key={`${line}-${i}`} className={i < shown.length - 1 ? "truncate text-white/45" : "truncate"}>
              {line}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
