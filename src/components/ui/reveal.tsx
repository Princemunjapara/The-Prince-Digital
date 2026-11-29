"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article" | "section";
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const reduceMotion = useReducedMotion();

  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y },
        animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y },
        transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

  if (as === "li") {
    return (
      <motion.li ref={ref as never} className={cn(className)} {...motionProps}>
        {children}
      </motion.li>
    );
  }

  if (as === "article") {
    return (
      <motion.article ref={ref as never} className={cn(className)} {...motionProps}>
        {children}
      </motion.article>
    );
  }

  if (as === "section") {
    return (
      <motion.section ref={ref as never} className={cn(className)} {...motionProps}>
        {children}
      </motion.section>
    );
  }

  return (
    <motion.div ref={ref} className={cn(className)} {...motionProps}>
      {children}
    </motion.div>
  );
}
