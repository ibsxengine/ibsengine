"use client";

import { useEffect, useState } from "react";
import type { ModuleId } from "@/lib/content/hero-sectors";

type Anchors = Partial<Record<ModuleId, DOMRect>>;

type Props = {
  root: HTMLElement | null;
  active: ModuleId;
  reducedMotion?: boolean;
  vertical?: boolean;
};

export function GoldThread({ root, active, reducedMotion, vertical }: Props) {
  const [anchors, setAnchors] = useState<Anchors>({});
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    if (!root) return;
    const measure = () => {
      const rootBox = root.getBoundingClientRect();
      const next: Anchors = {};
      (["ia", "comunicacion", "automatizacion", "gestion"] as ModuleId[]).forEach((id) => {
        const el = root.querySelector(`[data-anchor="${id}"]`);
        if (!el) return;
        const box = el.getBoundingClientRect();
        next[id] = new DOMRect(box.left - rootBox.left + box.width / 2, box.top - rootBox.top + box.height / 2, 0, 0);
      });
      setAnchors(next);
      setSize({ w: root.clientWidth, h: root.clientHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [root, active]);

  const ia = anchors.ia;
  if (!ia || size.w === 0) return null;

  const targets: ModuleId[] =
    active === "ia"
      ? ["comunicacion", "automatizacion", "gestion"]
      : active === "comunicacion"
        ? ["comunicacion"]
        : active === "automatizacion"
          ? ["automatizacion"]
          : ["gestion"];

  return (
    <svg className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible" width={size.w} height={size.h} aria-hidden="true">
      {targets.map((id) => {
        const t = anchors[id];
        if (!t || id === "ia") return null;
        const d = vertical
          ? `M ${ia.x} ${ia.y} L ${t.x} ${t.y}`
          : `M ${ia.x} ${ia.y} C ${ia.x} ${(ia.y + t.y) / 2}, ${t.x} ${(ia.y + t.y) / 2}, ${t.x} ${t.y}`;
        return (
          <g key={id}>
            <path d={d} fill="none" stroke="rgba(200,170,112,0.15)" strokeWidth="1.5" />
            {!reducedMotion && (
              <path
                d={d}
                fill="none"
                stroke="#c8aa70"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="0.18 0.82"
                className="ecosystem-thread-pulse"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
