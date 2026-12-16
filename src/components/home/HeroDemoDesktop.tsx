"use client";

import { forwardRef } from "react";

/** Demo escritorio del Hero (≥ 768px). No modificar el HTML v6. */
export const DESKTOP_DEMO_SRC = "/demos/hero-ventana-v6.html?v=desk2";
export const DESKTOP_DESIGN_WIDTH = 760;
export const DESKTOP_DESIGN_HEIGHT = 690;

type Props = {
  className?: string;
  scale?: number;
};

export const HeroDemoDesktop = forwardRef<HTMLIFrameElement, Props>(
  function HeroDemoDesktop({ className = "", scale = 1 }, ref) {
    const scaled = scale < 0.999;
    return (
      <iframe
        ref={ref}
        title="Demostración interactiva del ecosistema IBS"
        src={DESKTOP_DEMO_SRC}
        className={`block border-0 bg-transparent ${className}`}
        style={
          scaled
            ? {
                width: DESKTOP_DESIGN_WIDTH,
                height: DESKTOP_DESIGN_HEIGHT,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
                backgroundColor: "transparent",
                colorScheme: "normal",
              }
            : {
                width: "100%",
                height: DESKTOP_DESIGN_HEIGHT,
                backgroundColor: "transparent",
                colorScheme: "normal",
              }
        }
        loading="eager"
        allow="autoplay"
      />
    );
  },
);
