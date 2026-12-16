"use client";

import { useState } from "react";
import type { Sector } from "@/lib/content/hero-sectors";

type Props = {
  sector: Sector;
  phase: number;
  onTouch: () => void;
};

export function ManagementPanel({ sector, phase, onTouch }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);
  const updated = phase >= 7;
  const highlight = phase === 3 ? sector.ai.consult.recordId : updated ? sector.management.change.recordId : null;

  const statusOf = (record: Sector["management"]["records"][number]) => {
    if (updated && record.id === sector.management.change.recordId) return sector.management.change.to;
    return record.status;
  };

  return (
    <div data-anchor="gestion" className="flex h-full min-h-[220px] flex-col rounded-xl bg-[#faf9f6] p-3 text-[#1d2939] md:min-h-[280px]">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#536176]">Gestión · {sector.shortLabel}</p>

      {sector.management.view === "vehicle-board" && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {sector.management.columns?.map((col) => (
            <div key={col} className="min-w-[110px] flex-1">
              <p className="mb-2 text-[11px] font-medium text-[#536176]">{col}</p>
              <div className="space-y-2">
                {sector.management.records
                  .filter((r) => statusOf(r) === col)
                  .map((r) => (
                    <RecordCard
                      key={r.id}
                      title={r.title}
                      detail={r.detail}
                      active={highlight === r.id}
                      onClick={() => {
                        onTouch();
                        setOpenId(openId === r.id ? null : r.id);
                      }}
                    />
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {sector.management.view === "project-phases" && (
        <ol className="mt-3 space-y-2">
          {sector.management.columns?.map((col, i) => {
            const done = i === 0 || (updated && i <= 1);
            const current = col === "Fontanería";
            return (
              <li key={col} className={`rounded-md border px-3 py-2 text-[13px] ${current ? "border-[#c8aa70] bg-white" : "border-[#e5e2da] bg-white/70"}`}>
                <span className={done ? "text-emerald-600" : "text-[#536176]"}>{done ? "✓ " : "○ "}</span>
                {col}
                {col === "Alicatado" && updated && <span className="ml-2 text-[12px] text-amber-700">+1 día</span>}
              </li>
            );
          })}
          {updated && <p className="text-[12px] text-[#536176]">Total de obra +412 €</p>}
        </ol>
      )}

      {sector.management.view === "day-agenda" && (
        <div className="mt-3 grid gap-2">
          {sector.management.records.map((r) => (
            <RecordCard
              key={r.id}
              title={r.title}
              detail={`${statusOf(r)} · ${r.detail}`}
              active={highlight === r.id || (updated && r.id === "cita-marta")}
              onClick={() => {
                onTouch();
                setOpenId(openId === r.id ? null : r.id);
              }}
            />
          ))}
        </div>
      )}

      {sector.management.view === "order-lines" && (
        <div className="mt-3 space-y-2">
          {sector.management.records.map((r) => {
            const status = statusOf(r);
            const tone =
              status === "Sin stock" && !updated
                ? "border-amber-300 bg-amber-50"
                : status === "Disponible" || (updated && r.id === "BX-40")
                  ? "border-emerald-300 bg-emerald-50"
                  : "border-[#e5e2da] bg-white";
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  onTouch();
                  setOpenId(openId === r.id ? null : r.id);
                }}
                className={`w-full rounded-md border px-3 py-2 text-left text-[13px] ${tone} ${highlight === r.id ? "ring-2 ring-[#c8aa70]" : ""}`}
              >
                <span className="font-medium">{r.title}</span>
                <span className="mt-0.5 block text-[12px] text-[#536176]">
                  {updated && r.id === "BX-40" ? "Sustituida por BX-42" : status}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {sector.management.view === "pipeline" && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {sector.management.columns?.map((col) => (
            <div key={col} className="min-w-[100px] rounded-md border border-[#e5e2da] bg-white p-2">
              <p className="text-[11px] font-medium text-[#536176]">{col}</p>
              {sector.management.records
                .filter((r) => statusOf(r) === col)
                .map((r) => (
                  <p key={r.id} className={`mt-2 rounded bg-[#faf9f6] px-2 py-1.5 text-[12px] ${highlight === r.id ? "ring-2 ring-[#c8aa70]" : ""}`}>
                    {r.title}
                  </p>
                ))}
            </div>
          ))}
        </div>
      )}

      {openId && (
        <p className="mt-3 rounded-md bg-white p-3 text-[13px] shadow-sm">
          {sector.management.records.find((r) => r.id === openId)?.detail ?? sector.ai.consult.note}
        </p>
      )}
    </div>
  );
}

function RecordCard({
  title,
  detail,
  active,
  onClick,
}: {
  title: string;
  detail: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-md border bg-white px-2.5 py-2 text-left text-[13px] shadow-sm transition ${active ? "border-[#c8aa70] ring-2 ring-[#c8aa70]/70" : "border-[#e5e2da]"}`}
    >
      <span className="block font-medium">{title}</span>
      <span className="mt-0.5 block text-[12px] text-[#536176]">{detail}</span>
    </button>
  );
}
