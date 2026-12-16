"use client";

import { heroEase } from "@/lib/motion/variants";
import { motion, useReducedMotion } from "framer-motion";

/** Tamaños originales: 56 / 68 / 76 px → 3.5 / 4.25 / 4.75 rem */
const titleDesktop =
  "sm:text-5xl sm:leading-[1.08] lg:text-[3.5rem] xl:text-[4.25rem] 2xl:text-[4.75rem]";

export function HeroTitle() {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <h1 className={`hero-title-main font-bodoni mb-2 font-normal tracking-tight text-off-white md:mb-3 lg:mb-4 ${titleDesktop}`}>
        Ideas Become{" "}
        <span className="hero-title-accent text-gold-accent">Systems</span>
      </h1>
    );
  }

  return (
    <h1 className={`hero-title-main font-bodoni mb-2 font-normal tracking-tight md:mb-3 lg:mb-4 ${titleDesktop}`}>
      <span className="block overflow-hidden pb-1">
        <motion.span
          className="block text-off-white"
          initial={{ y: "112%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.62, ease: heroEase, delay: 0.04 }}
        >
          Ideas Become
        </motion.span>
      </span>

      {/* Misma animación visual; el glow va por CSS (no filter en Framer = sin lag) */}
      <span className="hero-title-systems-glow block pb-3">
        <span className="block">
          <motion.span
            className="hero-title-accent inline-block text-gold-accent"
            initial={{ y: "112%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2, ease: heroEase, delay: 0.22 }}
            style={{ willChange: "transform, opacity" }}
          >
            Systems
          </motion.span>
        </span>
      </span>
    </h1>
  );
}
