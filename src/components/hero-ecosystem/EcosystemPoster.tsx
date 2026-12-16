import { SECTORS } from "@/lib/content/hero-sectors";

/** Static first frame for SSR / dynamic loading placeholder. */
export function EcosystemPoster() {
  const sector = SECTORS[0];
  return (
    <div
      id="ecosistema"
      aria-hidden="true"
      className="w-full scroll-mt-24 rounded-2xl p-2 text-white sm:p-3"
    >
      <div className="mb-3 flex gap-2 overflow-hidden">
        {SECTORS.map((item, i) => (
          <span
            key={item.id}
            className={`min-h-11 shrink-0 rounded-full border px-3 text-xs font-medium ${i === 0 ? "border-gold-to bg-gold-to text-[#17243a]" : "border-white/20 bg-white/5 text-white/70"}`}
          >
            {item.icon} {item.shortLabel}
          </span>
        ))}
      </div>
      <div className="grid items-start gap-3 md:grid-cols-[minmax(0,1fr)_minmax(120px,.7fr)_minmax(0,1fr)]">
        <div className="hidden min-h-[220px] rounded-xl bg-[#eaf7ed] p-3 md:block md:min-h-[280px]">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1f6b3a]">WhatsApp</p>
          <div className="mt-4 max-w-[90%] rounded-2xl rounded-tl-sm bg-white p-3 text-[13px] text-[#1d2939] shadow-sm">
            {sector.channel.incoming.text}
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 py-2">
          <div className="size-16 rounded-full bg-gold-to/10 sm:size-[88px] lg:size-[120px]" />
          <div className="h-14 w-full max-w-[240px] rounded-lg border border-white/10 bg-[#0d1e3a]/95" />
        </div>
        <div className="hidden min-h-[220px] rounded-xl bg-[#faf9f6] p-3 md:block md:min-h-[280px]">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#536176]">Gestión · Taller</p>
        </div>
        <div className="min-h-[180px] rounded-xl bg-[#eaf7ed] p-3 md:hidden" />
      </div>
      <div className="mt-3 min-h-[88px] rounded-xl border border-white/10 bg-[#1c2230]" />
    </div>
  );
}
