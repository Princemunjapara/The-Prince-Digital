"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { useIntroReady } from "@/components/layout/intro-loader";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SITE } from "@/lib/constants";

const HeroCanvas = dynamic(
  () =>
    import("@/components/home/hero-canvas").then((mod) => mod.HeroCanvas),
  { ssr: false, loading: () => null },
);

const lines = ["We Create.", "We Innovate.", "We Elevate."];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const introReady = useIntroReady();
  const play = introReady && !reduceMotion;

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden grain bg-background pb-16 pt-32 sm:pb-20 sm:pt-36">
      {introReady ? <HeroCanvas /> : null}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 70% 35%, transparent 0%, var(--hero-veil) 70%, var(--background) 100%)",
        }}
        aria-hidden
      />

      <Container className="relative z-10 w-full">
        <div className="max-w-4xl">
          <motion.p
            className="mb-8 font-display text-[0.7rem] uppercase tracking-[0.24em] text-muted"
            initial={play ? { opacity: 0, y: 12 } : false}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Creative · Digital · Technology · {SITE.location}
          </motion.p>

          <h1 className="font-display text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            {lines.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={play ? { y: "110%" } : false}
                  animate={introReady ? { y: 0 } : { y: "110%" }}
                  transition={{
                    duration: 0.9,
                    delay: play ? 0.08 + index * 0.12 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            initial={play ? { opacity: 0, y: 16 } : false}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: play ? 0.5 : 0 }}
          >
            {SITE.description}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={play ? { opacity: 0, y: 16 } : false}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: play ? 0.65 : 0 }}
          >
            <Button href="/portfolio" size="lg">
              Explore Our Work
            </Button>
            <Button href="/get-a-quote" variant="secondary" size="lg">
              Start a Project
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 flex items-end justify-between gap-6 border-t border-foreground/10 pt-6"
          initial={play ? { opacity: 0 } : false}
          animate={introReady ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: play ? 0.8 : 0 }}
        >
          <p className="max-w-xs font-display text-[0.65rem] uppercase tracking-[0.18em] text-muted">
            {SITE.name}
            <span className="mt-2 block normal-case tracking-normal text-foreground/80">
              {SITE.tagline}
            </span>
          </p>
          <a
            href="#showreel"
            className="font-display text-[0.65rem] uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:text-foreground"
          >
            Scroll
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
