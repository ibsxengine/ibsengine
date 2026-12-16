"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import {
  PHASE_MS,
  SECTORS,
  TRANSITION_MS,
  type SectorId,
} from "@/lib/content/hero-sectors";

export type PlayMode = "autoplay" | "guided" | "manual" | "paused";

export type EcosystemState = {
  mode: PlayMode;
  resumeMode: PlayMode;
  sectorId: SectorId;
  phase: number;
  waiting: boolean;
  decisionId: string | null;
  transitioning: boolean;
  announcement: string;
};

type Event =
  | { type: "TICK" }
  | { type: "SELECT_SECTOR"; sectorId: SectorId }
  | { type: "DECIDE"; optionId: string }
  | { type: "TOUCH" }
  | { type: "PAUSE" }
  | { type: "RESUME" }
  | { type: "RESTART"; reducedMotion: boolean }
  | { type: "HIDDEN" }
  | { type: "VISIBLE" }
  | { type: "NEXT_STEP" }
  | { type: "GUIDE" }
  | { type: "END_TRANSITION" };

const initial: EcosystemState = {
  mode: "autoplay",
  resumeMode: "autoplay",
  sectorId: "taller",
  phase: 0,
  waiting: false,
  decisionId: null,
  transitioning: false,
  announcement: "",
};

function sectorIndex(id: SectorId) {
  return Math.max(0, SECTORS.findIndex((s) => s.id === id));
}

function nextSectorId(id: SectorId): SectorId {
  const i = sectorIndex(id);
  return SECTORS[(i + 1) % SECTORS.length].id;
}

function reducer(state: EcosystemState, event: Event): EcosystemState {

  switch (event.type) {
    case "TOUCH":
      if (state.mode === "autoplay") return { ...state, mode: "manual", resumeMode: "manual" };
      if (state.mode === "paused" && state.resumeMode === "autoplay") {
        return { ...state, mode: "manual", resumeMode: "manual" };
      }
      return state;

    case "SELECT_SECTOR":
      return {
        ...state,
        sectorId: event.sectorId,
        phase: 1,
        waiting: false,
        decisionId: null,
        transitioning: false,
        mode: "guided",
        resumeMode: "guided",
        announcement: `${SECTORS[sectorIndex(event.sectorId)].shortLabel}: historia iniciada`,
      };

    case "GUIDE":
      return {
        ...state,
        mode: "guided",
        resumeMode: "guided",
        phase: Math.max(state.phase, 1),
        waiting: false,
        transitioning: false,
      };

    case "DECIDE":
      if (!state.waiting && state.phase !== 5) return state;
      return {
        ...state,
        waiting: false,
        decisionId: event.optionId,
        phase: 6,
      };

    case "PAUSE":
      if (state.mode === "paused") return state;
      return { ...state, resumeMode: state.mode, mode: "paused" };

    case "RESUME":
      if (state.mode !== "paused") return state;
      return { ...state, mode: state.resumeMode === "paused" ? "manual" : state.resumeMode };

    case "RESTART":
      return {
        ...initial,
        mode: event.reducedMotion ? "paused" : "autoplay",
        resumeMode: "autoplay",
      };

    case "HIDDEN":
      if (state.mode === "paused") return state;
      return { ...state, resumeMode: state.mode, mode: "paused" };

    case "VISIBLE":
      if (state.mode !== "paused") return state;
      if (state.resumeMode === "autoplay") return { ...state, mode: "autoplay" };
      return state;

    case "NEXT_STEP":
      return advance(state, true);

    case "END_TRANSITION":
      return {
        ...state,
        transitioning: false,
        sectorId: nextSectorId(state.sectorId),
        phase: 1,
        decisionId: null,
        waiting: false,
      };

    case "TICK":
      return advance(state, false);

    default:
      return state;
  }

  function advance(current: EcosystemState, force: boolean): EcosystemState {
    if (current.transitioning) return current;
    const s = SECTORS[sectorIndex(current.sectorId)];

    if (current.phase === 5) {
      if (current.mode === "autoplay" || force) {
        const id = s.decision.defaultOptionId ?? s.decision.options[0]?.id ?? null;
        return { ...current, waiting: false, decisionId: id, phase: 6 };
      }
      return { ...current, waiting: true };
    }

    if (current.phase >= 8) {
      if (current.mode === "guided" || current.mode === "manual") {
        return {
          ...current,
          mode: "paused",
          resumeMode: current.mode,
          announcement: `${s.shortLabel}: ${s.channel.reply ?? "Historia completada"}`,
        };
      }
      if (current.mode === "autoplay") {
        return { ...current, transitioning: true, decisionId: null, waiting: false };
      }
      return current;
    }

    if (current.waiting && !force) return current;
    const nextPhase = current.phase + 1;
    if (nextPhase === 5 && current.mode !== "autoplay" && !force) {
      return { ...current, phase: 5, waiting: true };
    }
    return { ...current, phase: nextPhase, waiting: false };
  }
}

export function useEcosystemMachine(reducedMotion: boolean) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    ...initial,
    mode: reducedMotion ? ("paused" as const) : ("autoplay" as const),
  }));
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current != null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    clearTimer();
    if (state.transitioning) {
      timerRef.current = window.setTimeout(() => dispatch({ type: "END_TRANSITION" }), TRANSITION_MS);
      return clearTimer;
    }
    if (reducedMotion) return clearTimer;
    if (state.waiting) return clearTimer;
    if (state.mode !== "autoplay" && state.mode !== "guided" && state.mode !== "manual") return clearTimer;
    if (state.mode === "guided" && state.phase >= 8) return clearTimer;
    if (state.mode === "manual" && state.phase >= 8) return clearTimer;

    const ms = state.phase === 0 ? 1000 : PHASE_MS[state.phase] ?? 1500;
    timerRef.current = window.setTimeout(() => dispatch({ type: "TICK" }), ms);
    return clearTimer;
  }, [state.mode, state.phase, state.waiting, state.transitioning, reducedMotion]);

  const touch = useCallback(() => dispatch({ type: "TOUCH" }), []);
  const selectSector = useCallback((sectorId: SectorId) => dispatch({ type: "SELECT_SECTOR", sectorId }), []);
  const decide = useCallback((optionId: string) => dispatch({ type: "DECIDE", optionId }), []);
  const pause = useCallback(() => dispatch({ type: "PAUSE" }), []);
  const resume = useCallback(() => dispatch({ type: "RESUME" }), []);
  const restart = useCallback(() => dispatch({ type: "RESTART", reducedMotion }), [reducedMotion]);
  const nextStep = useCallback(() => dispatch({ type: "NEXT_STEP" }), []);
  const guide = useCallback(() => dispatch({ type: "GUIDE" }), []);
  const hide = useCallback(() => dispatch({ type: "HIDDEN" }), []);
  const show = useCallback(() => dispatch({ type: "VISIBLE" }), []);

  return {
    state,
    sector: SECTORS[sectorIndex(state.sectorId)],
    touch,
    selectSector,
    decide,
    pause,
    resume,
    restart,
    nextStep,
    guide,
    hide,
    show,
    dispatch,
  };
}


