"use client";

import { IntroGate } from "@/components/layout/intro-loader";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { ThemeProvider } from "@/components/providers/theme-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <IntroGate>
        <SmoothScroll>{children}</SmoothScroll>
      </IntroGate>
    </ThemeProvider>
  );
}
