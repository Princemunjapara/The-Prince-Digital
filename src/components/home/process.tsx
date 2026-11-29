"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/lib/demo-content";

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const rootRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reduceMotion || !rootRef.current) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-process-step]");
      items.forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 36,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });
      });
    },
    { scope: rootRef, dependencies: [reduceMotion] },
  );

  return (
    <section
      id="process"
      ref={rootRef}
      className="bg-background py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          className="mb-14"
          eyebrow="Process"
          title="A clear path from brief to launch."
          description="Four stages. No mystery theatre — just disciplined collaboration."
        />

        <ol className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step) => (
            <li
              key={step.step}
              data-process-step
              className="border-t border-foreground pt-6"
            >
              <p className="font-display text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                {step.step}
              </p>
              <h3 className="mt-4 font-display text-2xl tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
