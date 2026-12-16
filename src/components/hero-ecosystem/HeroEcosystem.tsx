"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { activeModuleForPhase } from "@/lib/content/hero-sectors";
import { useAssistant } from "@/components/assistant/AssistantProvider";
import { useEcosystemMachine } from "./useEcosystemMachine";
import { SectorSelector } from "./SectorSelector";
import { AINucleus, cubeStateForPhase } from "./AINucleus";
import { AITrace } from "./AITrace";
import { ChannelPanel } from "./ChannelPanel";
import { ManagementPanel } from "./ManagementPanel";
import { AutomationRail } from "./AutomationRail";
import { GoldThread } from "./GoldThread";
import { OutcomeCard } from "./OutcomeCard";
import { StageControls } from "./StageControls";

export function HeroEcosystem() {
  const systemReduced = useReducedMotion();
  const reducedMotion = systemReduced === true;
  const { setHeroVisible } = useAssistant();
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageEl, setStageEl] = useState<HTMLElement | null>(null);
  const {
    state,
    sector,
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
  } = useEcosystemMachine(reducedMotion);
  const active = activeModuleForPhase(state.phase);
  const dimOthers = state.phase > 0;

  useEffect(() => {
    setStageEl(stageRef.current);
  }, []);

  useEffect(() => {
    const hero = document.getElementById("inicio") ?? rootRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.intersectionRatio >= 0.2),
      { threshold: [0, 0.2, 0.5, 1] },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [setHeroVisible]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) hide();
        else show();
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    const onVisibility = () => {
      if (document.hidden) hide();
      else show();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [hide, show]);

  useEffect(() => {
    const onGuided = () => {
      guide();
      rootRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      rootRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("ibs:guided", onGuided);
    return () => window.removeEventListener("ibs:guided", onGuided);
  }, [guide, reducedMotion]);

  const opacityFor = (module: "comunicacion" | "gestion" | "automatizacion" | "ia") => {
    if (!dimOthers) return "opacity-100";
    return active === module || (module === "ia" && (state.phase === 2 || state.phase === 3 || state.phase === 4 || state.phase === 6))
      ? "opacity-100"
      : "opacity-60";
  };

  const mobileShowsProposal = state.phase === 4;
  const mobileShowsManagement = state.phase === 7;
  const mobileDimPanel = state.phase === 2 || state.phase === 3 || state.phase === 6;

  return (
    <section
      ref={rootRef}
      id="ecosistema"
      tabIndex={-1}
      aria-label="Demostración del ecosistema IBS"
      onPointerDown={(event) => {
        if ((event.target as HTMLElement).closest("button,a")) return;
        touch();
      }}
      onKeyDown={(event) => {
        if ((event.target as HTMLElement).closest("button,a")) return;
        touch();
      }}
      className="relative z-[2] w-full scroll-mt-24 rounded-2xl p-2 text-white outline-none sm:p-3"
    >
      <SectorSelector
        sectorId={state.sectorId}
        phase={state.phase}
        mode={state.mode}
        onSelect={(id) => {
          touch();
          selectSector(id);
        }}
      />

      <div ref={stageRef} className="relative">
        <GoldThread root={stageEl} active={active} reducedMotion={reducedMotion} />

        {/* Desktop / tablet composition */}
        <div className="relative z-[2] hidden items-start gap-3 md:grid md:grid-cols-[minmax(0,1fr)_minmax(130px,.72fr)_minmax(0,1.15fr)]">
          <div className={`transition-opacity duration-300 ${opacityFor("comunicacion")}`}>
            <ChannelPanel
              sector={sector}
              phase={state.phase}
              waiting={state.waiting}
              onDecide={decide}
              onTouch={touch}
              showProposal={state.phase === 4}
            />
          </div>
          <div className={`flex flex-col items-center justify-center gap-2 py-1 transition-opacity duration-300 ${opacityFor("ia")}`}>
            <AINucleus
              state={cubeStateForPhase(state.phase, state.waiting)}
              size={120}
              onActivate={() => touch()}
              className="lg:scale-110"
            />
            <AITrace sector={sector} phase={state.phase} decisionId={state.decisionId} />
          </div>
          <div className={`transition-opacity duration-300 ${opacityFor("gestion")}`}>
            <ManagementPanel sector={sector} phase={state.phase} onTouch={touch} />
          </div>
        </div>

        {/* Mobile composition */}
        <div className="relative z-[2] grid gap-3 md:hidden">
          <div className="flex flex-col items-center gap-2">
            <AINucleus
              state={cubeStateForPhase(state.phase, state.waiting)}
              size={68}
              onActivate={() => touch()}
            />
            <AITrace sector={sector} phase={state.phase} decisionId={state.decisionId} compact />
          </div>
          <div className={`transition-opacity duration-300 ${opacityFor("automatizacion")}`}>
            <AutomationRail sector={sector} phase={state.phase} onTouch={touch} compact />
          </div>
          <div className={`transition-opacity duration-300 ${mobileDimPanel ? "opacity-40" : "opacity-100"}`}>
            {mobileShowsManagement ? (
              <ManagementPanel sector={sector} phase={state.phase} onTouch={touch} />
            ) : (
              <ChannelPanel
                sector={sector}
                phase={state.phase}
                waiting={state.waiting}
                onDecide={decide}
                onTouch={touch}
                showProposal={mobileShowsProposal && state.phase === 4}
              />
            )}
          </div>
        </div>

        <div className={`relative z-[2] mt-3 hidden transition-opacity duration-300 md:block ${opacityFor("automatizacion")}`}>
          <AutomationRail sector={sector} phase={state.phase} onTouch={touch} />
        </div>
      </div>

      {state.phase === 8 && (
        <OutcomeCard
          sector={sector}
          onOtherSector={(id) => {
            touch();
            selectSector(id);
          }}
        />
      )}

      <StageControls
        active={active}
        mode={state.mode}
        reducedMotion={reducedMotion}
        onPauseToggle={() => {
          if (state.mode === "paused") resume();
          else pause();
        }}
        onRestart={restart}
        onNextStep={nextStep}
      />

      {state.waiting && (
        <p className="sr-only" aria-live="polite">
          Elige una opción para continuar.
        </p>
      )}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {state.mode === "autoplay" ? "" : state.announcement}
      </p>
      <details className="sr-only">
        <summary>Resumen accesible de {sector.label}</summary>
        <ol>
          {sector.summary.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </details>
    </section>
  );
}
