"use client";

import { useEffect, useRef } from "react";
import { SITE, WHATSAPP } from "@/lib/constants";
import { IBSCube } from "./IBSCube";

export function AssistantPanel({ section, onClose }: { section: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="assistant-panel fixed inset-0 z-[220] flex items-end justify-center bg-black/55 p-0 sm:items-end sm:justify-end sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="assistant-title" className="flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-[#0d1e3a] text-white shadow-2xl sm:h-[560px] sm:w-[380px] sm:rounded-xl">
        <header className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <IBSCube size={36} className="size-9" />
          <div className="min-w-0 flex-1"><h2 id="assistant-title" className="font-medium">Asistente IBS Engine</h2><p className="text-xs capitalize text-white/60">Estás en {section}</p></div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Cerrar panel" className="flex size-11 items-center justify-center rounded-full text-xl text-white/75 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold-to">×</button>
        </header>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="max-w-[270px] text-sm leading-6 text-white/80">¿Hablamos? Elige cómo prefieres contactar con IBS Engine.</p>
        </div>
        <footer className="grid gap-3 border-t border-white/10 p-5">
          <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 font-medium text-[#102218] transition hover:bg-[#35df74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Contactar por WhatsApp</a>
          <a href={`mailto:${SITE.email}`} className="flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-4 font-medium transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-to">Escribir un email</a>
        </footer>
      </section>
    </div>
  );
}






