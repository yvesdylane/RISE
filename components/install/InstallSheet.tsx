"use client";

import { useEffect, useRef } from "react";
import type { Dictionary } from "@/lib/i18n";
import { useInstall } from "./InstallProvider";

/** Manual "add to home screen" guide, for browsers without a native install prompt (e.g. iOS Safari). */
export function InstallSheet({ t }: { t: Dictionary["install"] }) {
  const { guideOpen, closeGuide } = useInstall();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!guideOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGuide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guideOpen, closeGuide]);

  if (!guideOpen) return null;

  return (
    <div
      className="sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeGuide();
      }}
    >
      <div className="box">
        <h3 id="install-title">{t.title}</h3>
        <p>{t.body}</p>
        <ol>
          {[t.ios, t.android].map(([before, action, after]) => (
            <li key={action}>
              {before}
              <b>{action}</b>
              {after}
            </li>
          ))}
        </ol>
        <button ref={closeRef} type="button" className="btn" onClick={closeGuide}>
          {t.close}
        </button>
      </div>
    </div>
  );
}
