"use client";

import { IBSCube } from "@/components/assistant/IBSCube";

export type CubeVisualState = "rest" | "reading" | "consulting" | "proposing" | "waiting" | "executing";

type Props = {
  state: CubeVisualState;
  size?: number;
  onActivate?: () => void;
  className?: string;
};

export function cubeStateForPhase(phase: number, waiting: boolean): CubeVisualState {
  if (waiting) return "waiting";
  if (phase === 0) return "rest";
  if (phase === 1 || phase === 2) return "reading";
  if (phase === 3) return "consulting";
  if (phase === 4) return "proposing";
  if (phase === 5) return waiting ? "waiting" : "proposing";
  if (phase === 6) return "executing";
  return "rest";
}

export function AINucleus({ state, size = 140, onActivate, className = "" }: Props) {
  const tilt = state === "consulting" ? "-rotate-6" : "rotate-0";
  const lift = state === "proposing" ? "-translate-y-1" : "translate-y-0";
  const glow =
    state === "reading" || state === "executing" || state === "waiting"
      ? "opacity-100"
      : state === "rest"
        ? "opacity-40"
        : "opacity-80";

  return (
    <button
      type="button"
      data-anchor="ia"
      onClick={onActivate}
      aria-label="Repetir rastro de acciones de la IA"
      className={`relative flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-to ${className}`}
      style={{ width: size, height: size }}
    >
      <span className={`absolute inset-2 rounded-full bg-gold-to/15 blur-xl transition-opacity duration-300 ${glow}`} aria-hidden="true" />
      <span className={`relative z-10 transition-transform duration-300 ease-in-out ${tilt} ${lift} ${state === "rest" ? "animate-[ibs-float_4s_ease-in-out_infinite]" : ""}`}>
        <IBSCube size={size} alt="" className="relative z-10" variant="nucleus" cubeState={state} />
        <svg className={`pointer-events-none absolute inset-[18%] transition-opacity duration-300 ${state === "reading" || state === "waiting" || state === "executing" ? "opacity-90" : "opacity-0"}`} viewBox="0 0 100 100" aria-hidden="true">
          <path d="M50 18 L78 82 H22 Z" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" strokeLinejoin="round" className={state === "waiting" ? "ecosystem-joint-pulse" : ""} />
        </svg>
      </span>
    </button>
  );
}
