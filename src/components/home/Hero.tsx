"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroTitle } from "@/components/home/HeroTitle";
import { HeroRiseMotif } from "@/components/home/HeroRiseMotif";
import { ClaudeHeroDemo, startHeroGuidedTour } from "@/components/home/ClaudeHeroDemo";
import { AmbientSection } from "@/components/layout/ActiveSectionProvider";
import { heroEase, heroFadeUp, staggerContainer } from "@/lib/motion/variants";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <AmbientSection
      sectionId="hero"
      id="inicio"
      solid={false}
      className="relative overflow-hidden py-6 sm:py-8 md:flex md:min-h-[calc(100svh-4rem)] md:flex-col md:justify-center md:py-10"
    >
      <HeroRiseMotif />

      <Container className="relative z-[1] !max-w-[1320px]">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] md:gap-5 lg:gap-8 xl:gap-10">
          {/* Columna texto — no puede quedar tapada por la demo */}
          <div className="relative z-20 overflow-visible max-md:min-h-[calc(100dvh-4.25rem)] md:min-h-0 md:min-w-[300px] md:pr-2">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="hero-mobile-large relative z-[2] flex min-h-[calc(100dvh-4.25rem)] flex-col justify-center text-center max-md:pb-2 md:min-h-0 md:justify-center md:pb-0 lg:pl-10 lg:text-left xl:pl-14"
            >
              <HeroTitle />

              <motion.p
                variants={heroFadeUp}
                transition={{ delay: 0.28, duration: 0.45, ease: heroEase }}
                className="hero-lead text-gold-to mx-auto mt-5 max-w-lg text-sm font-medium leading-relaxed sm:mt-6 sm:text-base md:mt-7 lg:mx-0"
              >
                El problema no es que te falte tiempo. Es que todavía no conocías IBS Engine.
              </motion.p>

              <motion.p
                variants={heroFadeUp}
                transition={{ delay: 0.33, duration: 0.45, ease: heroEase }}
                className="hero-lead text-text-secondary mx-auto mt-3 max-w-lg text-sm leading-relaxed sm:text-base md:mt-4 lg:mx-0"
              >
                ¿De verdad vas a ahorrarte unos duros a costa de seguir perdiendo tu tiempo?
              </motion.p>

              <motion.div
                variants={heroFadeUp}
                transition={{ delay: 0.38, duration: 0.45, ease: heroEase }}
                className="hero-cta-row mt-6 flex flex-col items-center justify-center gap-2.5 sm:mt-7 md:mt-8 md:items-stretch lg:items-start lg:justify-start xl:flex-row xl:flex-wrap"
              >
                <Button
                  href="/contacto"
                  variant="gold"
                  breathe
                  className="w-full max-w-[280px] shrink-0 !px-4 !py-2 !text-xs sm:max-w-none md:w-full lg:w-auto lg:!px-5 lg:!py-2.5 lg:!text-sm"
                >
                  Quiero recuperar mi tiempo
                </Button>
                <Button
                  href="#ecosistema"
                  variant="secondary"
                  onClick={startHeroGuidedTour}
                  className="w-full max-w-[280px] shrink-0 !px-4 !py-2 !text-xs sm:max-w-none md:w-full lg:w-auto lg:!px-5 lg:!py-2.5 lg:!text-sm"
                >
                  Enséñame cómo funciona
                </Button>
              </motion.div>

              <motion.p
                variants={heroFadeUp}
                transition={{ delay: 0.48, duration: 0.45, ease: heroEase }}
                className="hero-sector text-text-secondary mx-auto mt-5 max-w-lg text-sm leading-relaxed sm:mt-6 sm:text-base md:mt-7 lg:mx-0"
              >
                El tiempo es la moneda más cara que tienes... y tú sigues gastándolo en trabajos que ya puede hacer una máquina.
              </motion.p>
            </motion.div>
          </div>

          {/* Demo Claude v6 — debajo en móvil; a la derecha desde md, sin tapar textos */}
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.32, ease: heroEase }}
            className="relative z-10 w-full min-w-0 overflow-hidden md:pl-1"
            data-orb-minimal
          >
            <ClaudeHeroDemo />
          </motion.div>
        </div>
      </Container>
    </AmbientSection>
  );
}
