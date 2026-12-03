"use client";

import { useSyncExternalStore } from "react";

export const THEME_KEY = "rise-theme";
type Theme = "light" | "dark";

/** The theme lives on <html data-theme>; it is set before paint by the layout's inline script. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const getServerTheme = (): Theme => "light";

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage unavailable: the theme still applies for this visit */
  }
}

export function ThemeToggle({ toNight, toLight }: { toNight: string; toLight: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const night = theme === "dark";
  const label = night ? toLight : toNight;

  return (
    <button type="button" className="tog" aria-label={label} title={label} onClick={() => setTheme(night ? "light" : "dark")}>
      {night ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
    </button>
  );
}
