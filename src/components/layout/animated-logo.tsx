"use client";

import { useEffect, useId, useState } from "react";
import { cn } from "@/lib/cn";
import { LOGO_VIEWBOX, LOGO_WORDMARK_PATH } from "@/lib/logo-mark";
import { SITE } from "@/lib/constants";

type AnimatedLogoProps = {
  className?: string;
  /** Play draw + shine animation (header). Static fill when false (footer). */
  animated?: boolean;
};

export function AnimatedLogo({
  className,
  animated = true,
}: AnimatedLogoProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = `logo-clip-${uid}`;
  const beamId = `logo-beam-${uid}`;
  const [filled, setFilled] = useState(!animated);

  useEffect(() => {
    if (!animated || filled) return;
    const timer = window.setTimeout(() => setFilled(true), 2800);
    return () => window.clearTimeout(timer);
  }, [animated, filled]);

  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role="img"
      aria-label={SITE.name}
      className={cn(
        "tpd-logo w-auto overflow-visible",
        !className?.includes("h-") && "h-14 sm:h-16 md:h-[4.5rem]",
        animated && "tpd-logo--animated",
        filled && "tpd-logo--filled",
        className,
      )}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={LOGO_WORDMARK_PATH} fillRule="evenodd" />
        </clipPath>
        <linearGradient id={beamId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--logo-shine)" stopOpacity="0" />
          <stop
            offset="0.5"
            stopColor="var(--logo-shine)"
            stopOpacity="0.9"
          />
          <stop offset="1" stopColor="var(--logo-shine)" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className="tpd-logo__mark">
        <path
          pathLength={1}
          fillRule="evenodd"
          d={LOGO_WORDMARK_PATH}
          onAnimationEnd={(event) => {
            if (event.animationName === "tpd-logo-fill") {
              setFilled(true);
            }
          }}
        />
      </g>

      {animated ? (
        <g clipPath={`url(#${clipId})`}>
          <rect
            className="tpd-logo__shine"
            x={-300}
            y={0}
            width={520}
            height={682}
            fill={`url(#${beamId})`}
          />
        </g>
      ) : null}
    </svg>
  );
}
