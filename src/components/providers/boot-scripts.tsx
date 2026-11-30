"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

const themeInitScript = `(() => {
  try {
    var key = 'tpd-theme';
    var stored = localStorage.getItem(key);
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  } catch (_) {}
})();`;

const introBootScript = `(() => {
  try {
    var path = window.location.pathname;
    if (path === '/' || path === '') {
      document.documentElement.classList.add('tpd-intro-active');
    }
  } catch (_) {}
})();`;

/**
 * Injects blocking boot scripts into the SSR HTML outside the React tree
 * so React 19 does not warn about <script> inside components.
 */
export function BootScripts() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return (
      <>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </>
    );
  });

  return null;
}
