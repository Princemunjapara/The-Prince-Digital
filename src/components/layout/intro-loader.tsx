"use client";

import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { AnimatedLogo } from "@/components/layout/animated-logo";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/cn";

type Phase =
  | "pending"
  | "line"
  | "frame"
  | "wipe"
  | "brand"
  | "dock"
  | "exit"
  | "done";

type IntroContextValue = {
  ready: boolean;
};

const IntroContext = createContext<IntroContextValue>({ ready: true });

export function useIntroReady() {
  return useContext(IntroContext).ready;
}

function isHomePath(pathname: string | null) {
  return pathname === "/" || pathname === "";
}

function clearBootCover() {
  // Never .remove() #tpd-intro-boot — React owns that node; removing it
  // breaks client navigations with insertBefore NotFoundError.
  const boot = document.getElementById("tpd-intro-boot");
  if (boot) {
    boot.style.opacity = "";
    boot.style.transition = "";
  }
  const navLogo = document.getElementById("tpd-nav-logo");
  if (navLogo) {
    navLogo.style.opacity = "";
    navLogo.style.transition = "";
  }
  document.documentElement.classList.remove("tpd-intro-active");
  document.body.style.overflow = "";
}

type IntroGateProps = {
  children: React.ReactNode;
};

/**
 * Intro only on first hard open of Home (`/`).
 * Soft navigations (navbar logo → home) and other pages skip it.
 * Hard refresh on `/` always replays the intro.
 */
export function IntroGate({ children }: IntroGateProps) {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("pending");
  const brandRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  /** False after first route decision — logo clicks won't replay intro. */
  const decidedRef = useRef(false);
  /** True while the intro sequence should keep running (survives Strict Mode remount). */
  const playingRef = useRef(false);

  const playing =
    phase === "line" ||
    phase === "frame" ||
    phase === "wipe" ||
    phase === "brand" ||
    phase === "dock" ||
    phase === "exit";

  const ready = phase === "done";

  useEffect(() => {
    const home = isHomePath(pathname);

    // Left home / opened another page → never show intro
    if (!home) {
      decidedRef.current = true;
      playingRef.current = false;
      startTransition(() => setPhase("done"));
      clearBootCover();
      return;
    }

    // Soft nav back to home after we already finished (or skipped) → no replay
    if (decidedRef.current && !playingRef.current) {
      startTransition(() => setPhase("done"));
      clearBootCover();
      return;
    }

    // First hard open of `/`, or Strict Mode remount mid-intro → (re)start timers
    decidedRef.current = true;
    playingRef.current = true;
    startTransition(() => setPhase("line"));
    document.documentElement.classList.add("tpd-intro-active");
    document.body.style.overflow = "hidden";

    const boot = document.getElementById("tpd-intro-boot");
    if (boot) {
      boot.style.transition = "opacity 0.25s linear";
      boot.style.opacity = "0";
    }

    const timers = [
      window.setTimeout(() => setPhase("frame"), 500),
      window.setTimeout(() => setPhase("wipe"), 1050),
      window.setTimeout(() => setPhase("brand"), 1750),
      window.setTimeout(() => setPhase("dock"), 4800),
      window.setTimeout(() => setPhase("exit"), 6000),
      window.setTimeout(() => {
        clearBootCover();
        playingRef.current = false;
        setPhase("done");
      }, 7200),
    ];

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [pathname]);

  useEffect(() => {
    if (phase !== "dock") return;

    const logoEl = logoWrapRef.current;
    const target = document.getElementById("tpd-nav-logo");
    if (!logoEl || !target) {
      setPhase("exit");
      return;
    }

    void target.offsetWidth;
    const from = logoEl.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const scale =
      Math.min(to.width / from.width, to.height / from.height) || 0.35;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);

    target.style.opacity = "0";
    logoEl.style.transition =
      "transform 1s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.4s ease 0.6s";

    const raf = window.requestAnimationFrame(() => {
      logoEl.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
      logoEl.style.opacity = "0";
    });

    brandRef.current?.classList.add("tpd-intro-brand--docking");

    const showNav = window.setTimeout(() => {
      target.style.transition = "opacity 0.5s ease";
      target.style.opacity = "1";
    }, 900);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(showNav);
    };
  }, [phase]);

  return (
    <IntroContext.Provider value={{ ready }}>
      <div id="tpd-site-root" className="flex min-h-full flex-1 flex-col">
        {children}
      </div>

      {playing ? (
        <div
          className={cn(
            "fixed inset-0 z-[9999] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-black",
            phase === "exit" && "tpd-intro-fade-out",
          )}
          aria-hidden
        >
          {(phase === "line" || phase === "frame" || phase === "wipe") && (
            <div
              className={cn(
                "tpd-intro-shape",
                phase === "line" && "tpd-intro-shape--line",
                phase === "frame" && "tpd-intro-shape--frame",
                phase === "wipe" && "tpd-intro-shape--wipe",
              )}
            />
          )}

          {(phase === "brand" || phase === "dock" || phase === "exit") && (
            <div
              ref={brandRef}
              className="tpd-intro-brand relative z-10 flex flex-col items-center gap-8 px-8 text-center text-white"
            >
              <div
                ref={logoWrapRef}
                className="tpd-intro-logo-fly will-change-transform"
              >
                <AnimatedLogo
                  animated
                  className="h-24 w-auto sm:h-32 md:h-40 lg:h-44"
                />
              </div>
              <p className="tpd-intro-tagline font-display text-xs uppercase tracking-[0.32em] text-white/65 sm:text-sm">
                {SITE.tagline}
              </p>
            </div>
          )}
        </div>
      ) : null}
    </IntroContext.Provider>
  );
}
