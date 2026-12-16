"use client";

import { forwardRef } from "react";

/**
 * Demo móvil del Hero (< 768px).
 * Motor + datos = prototipo validado (SEC, flujos, cola, WA…).
 * Alturas fijas del prototipo: CRM 300 / Aut 218 / móvil+IA 262.
 */
export const MOBILE_DEMO_SRC = "/demos/hero-ventana-movil.html?v=2";
export const MOBILE_DEMO_HEIGHT = 900;

type Props = {
  className?: string;
};

export const HeroDemoMobile = forwardRef<HTMLIFrameElement, Props>(
  function HeroDemoMobile({ className = "" }, ref) {
    return (
      <iframe
        ref={ref}
        title="Demostración interactiva del ecosistema IBS (móvil)"
        src={MOBILE_DEMO_SRC}
        className={`block w-full border-0 bg-transparent ${className}`}
        style={{
          height: MOBILE_DEMO_HEIGHT,
          backgroundColor: "transparent",
          colorScheme: "normal",
        }}
        loading="eager"
        allow="autoplay"
      />
    );
  },
);
