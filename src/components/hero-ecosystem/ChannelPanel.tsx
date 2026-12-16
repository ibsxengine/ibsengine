"use client";

import type { Sector } from "@/lib/content/hero-sectors";

type Props = {
  sector: Sector;
  phase: number;
  waiting: boolean;
  onDecide: (id: string) => void;
  onTouch: () => void;
  showProposal?: boolean;
};

export function ChannelPanel({ sector, phase, waiting, onDecide, onTouch, showProposal }: Props) {
  const showPortal = phase >= 5 && phase < 8 && Boolean(sector.channel.portal) && !showProposal;
  const showResult = phase >= 8;
  const showIncoming = phase <= 1 || (phase > 1 && phase < 4);
  const kind = sector.channel.kind;
  const proposalVisible = showProposal || phase === 4 || (phase === 5 && !sector.channel.portal);

  if (proposalVisible) {
    return (
      <div data-anchor="comunicacion" className="flex h-full min-h-[220px] flex-col rounded-xl bg-[#faf9f6] p-3 text-[#1d2939] md:min-h-[280px]">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#536176]">Propuesta</p>
        <h3 className="mt-2 text-[13px] font-semibold">{sector.ai.proposal.title}</h3>
        <ul className="mt-2 space-y-1.5 text-[13px] leading-snug">
          {sector.ai.proposal.lines.map((line) => (
            <li key={line} className="rounded-md bg-white px-2.5 py-2 shadow-sm">{line}</li>
          ))}
        </ul>
        {phase === 5 && waiting && (
          <div className="mt-auto grid gap-2 pt-3">
            {sector.decision.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  onTouch();
                  onDecide(opt.id);
                }}
                className="ecosystem-decision-pulse min-h-11 rounded-md bg-[#142949] px-3 text-left text-[13px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8aa70]"
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (showResult || showPortal) {
    return (
      <div data-anchor="comunicacion" className="flex h-full min-h-[220px] flex-col rounded-xl bg-[#faf9f6] p-3 text-[#1d2939] md:min-h-[280px]">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#536176]">
          {sector.channel.portal?.title ?? "Confirmación"}
        </p>
        {showResult ? (
          <div className="mt-4 rounded-2xl rounded-tl-sm bg-white p-3 text-[13px] shadow-sm">{sector.channel.reply}</div>
        ) : (
          <>
            <p className="mt-3 text-[13px]">{sector.channel.portal?.status}</p>
            {phase === 5 && waiting && sector.channel.portal?.action && (
              <button
                type="button"
                onClick={() => {
                  onTouch();
                  onDecide(sector.decision.defaultOptionId ?? sector.decision.options[0]?.id ?? "ok");
                }}
                className="ecosystem-decision-pulse mt-auto min-h-11 rounded-md bg-[#142949] px-3 text-[13px] font-medium text-white"
              >
                {sector.channel.portal.action}
              </button>
            )}
          </>
        )}
      </div>
    );
  }

  if (kind === "whatsapp") {
    return (
      <div data-anchor="comunicacion" className="flex h-full min-h-[220px] flex-col rounded-xl bg-[#eaf7ed] p-3 md:min-h-[280px]">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1f6b3a]">WhatsApp</p>
        <div className={`mt-4 max-w-[92%] rounded-2xl rounded-tl-sm bg-white p-3 text-[13px] text-[#1d2939] shadow-sm transition-transform duration-200 ${showIncoming ? "translate-y-0 opacity-100" : "translate-y-2 opacity-70"}`}>
          <p className="text-[11px] font-medium text-[#536176]">{sector.channel.incoming.from}</p>
          <p className="mt-1">{sector.channel.incoming.text}</p>
        </div>
      </div>
    );
  }

  if (kind === "call") {
    return (
      <div data-anchor="comunicacion" className="flex h-full min-h-[220px] flex-col rounded-xl bg-[#121826] p-3 text-white md:min-h-[280px]">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-white/55">Llamada · IVR</p>
        <p className="mt-4 text-[12px] text-gold-to">Asistente de la clínica</p>
        <p className="mt-2 text-[13px] text-white/85">«Hola, soy el asistente de la clínica. ¿En qué puedo ayudarte?»</p>
        <div className="mt-4 rounded-lg bg-white/5 p-3 text-[13px]">
          <p className="text-[11px] text-white/50">{sector.channel.incoming.from}</p>
          <p className="mt-1">{sector.channel.incoming.text}</p>
          <div className="mt-3 flex h-6 items-end gap-0.5" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="w-1 flex-1 rounded-sm bg-[#c8aa70]/80" style={{ height: `${30 + ((i * 37) % 70)}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === "email") {
    return (
      <div data-anchor="comunicacion" className="flex h-full min-h-[220px] flex-col rounded-xl bg-white p-3 text-[#1d2939] md:min-h-[280px]">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#536176]">Correo</p>
        <p className="mt-3 text-[12px] text-[#536176]">De: {sector.channel.incoming.from}</p>
        <p className="mt-2 text-[13px] font-medium">{sector.channel.incoming.text}</p>
        {sector.channel.incoming.attachment && (
          <div className="mt-4 rounded-md border border-[#d7dbe3] bg-[#f7f8fa] px-3 py-2 text-[12px]">
            📎 {sector.channel.incoming.attachment}
          </div>
        )}
      </div>
    );
  }

  return (
    <div data-anchor="comunicacion" className="flex h-full min-h-[220px] flex-col rounded-xl bg-[#1a2233] p-3 text-white md:min-h-[280px]">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-white/55">Nota de voz</p>
      <p className="mt-3 text-[12px] text-white/55">{sector.channel.incoming.from}</p>
      <p className="mt-2 text-[13px] leading-relaxed">«{sector.channel.incoming.text}»</p>
      {sector.channel.incoming.attachment && (
        <p className="mt-4 rounded-md bg-white/5 px-3 py-2 text-[12px] text-white/70">Foto adjunta · {sector.channel.incoming.attachment}</p>
      )}
    </div>
  );
}
