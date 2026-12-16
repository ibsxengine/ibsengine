"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAssistant } from "@/components/assistant/AssistantProvider";
import {
  DESKTOP_DESIGN_HEIGHT,
  DESKTOP_DESIGN_WIDTH,
  HeroDemoDesktop,
} from "@/components/home/HeroDemoDesktop";
import {
  HeroDemoMobile,
  MOBILE_DEMO_HEIGHT,
} from "@/components/home/HeroDemoMobile";

const GUIDE_MESSAGE = "Te lo enseño en 30 segundos";
const MOBILE_MQ = "(max-width: 767px)";

type Props = {
  className?: string;
};

function useIsMobileDemo() {
  const [mobile, setMobile] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    const apply = () => setMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return mobile;
}

export function ClaudeHeroDemo({ className = "" }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const [flash, setFlash] = useState(false);
  const [scale, setScale] = useState(1);
  const isMobile = useIsMobileDemo();
  const { setHeroVisible } = useAssistant();

  const postGuided = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage({ type: "ibs-hero-guided", message: GUIDE_MESSAGE }, "*");
    setFlash(true);
    window.setTimeout(() => setFlash(false), 1200);
  }, []);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.intersectionRatio >= 0.2),
      { threshold: [0, 0.2, 0.5, 1] },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [setHeroVisible]);

  useEffect(() => {
    const onGuide = () => {
      const start = () => postGuided();
      const narrow = window.matchMedia(MOBILE_MQ).matches;
      const node = document.getElementById("ecosistema");
      if (narrow && node) {
        node.scrollIntoView({ behavior: "smooth", block: "center" });
        window.setTimeout(start, 450);
      } else {
        start();
      }
    };
    window.addEventListener("ibs:guided", onGuide);
    return () => window.removeEventListener("ibs:guided", onGuide);
  }, [postGuided]);

  useEffect(() => {
    if (isMobile !== false) {
      setScale(1);
      return;
    }
    const shell = shellRef.current;
    if (!shell) return;
    const measure = () => {
      const w = shell.clientWidth;
      if (w <= 0) return;
      setScale(Math.min(1, w / DESKTOP_DESIGN_WIDTH));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(shell);
    return () => ro.disconnect();
  }, [isMobile]);

  const scaled = isMobile === false && scale < 0.999;

  return (
    <div
      id="ecosistema"
      ref={shellRef}
      className={`relative w-full min-w-0 scroll-mt-24 bg-transparent transition-[filter] duration-300 ${flash ? "drop-shadow-[0_0_22px_rgba(200,170,112,.35)]" : ""} ${className}`}
    >
      <div
        className="relative w-full bg-transparent"
        style={
          isMobile === true
            ? { height: MOBILE_DEMO_HEIGHT, overflow: "hidden" }
            : scaled
              ? { height: DESKTOP_DESIGN_HEIGHT * scale, overflow: "hidden" }
              : isMobile === null
                ? { minHeight: 360 }
                : undefined
        }
      >
        {isMobile === true ? (
          <HeroDemoMobile ref={iframeRef} />
        ) : isMobile === false ? (
          <HeroDemoDesktop ref={iframeRef} scale={scale} />
        ) : null}
      </div>
    </div>
  );
}

export function startHeroGuidedTour() {
  window.dispatchEvent(new Event("ibs:guided"));
}
