"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/** Chrome/Edge/Samsung event; not in the standard DOM typings. */
export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface InstallContextValue {
  /** Uses the browser's native install prompt when available, otherwise shows the manual guide. */
  install: () => Promise<void>;
  guideOpen: boolean;
  closeGuide: () => void;
}

const InstallContext = createContext<InstallContextValue>({
  install: async () => {},
  guideOpen: false,
  closeGuide: () => {},
});

export function InstallProvider({ children }: { children: ReactNode }) {
  const deferred = useRef<BeforeInstallPromptEvent | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      deferred.current = e as BeforeInstallPromptEvent;
    };
    const onInstalled = () => {
      deferred.current = null;
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = useCallback(async () => {
    const prompt = deferred.current;
    if (!prompt) {
      setGuideOpen(true);
      return;
    }
    deferred.current = null;
    await prompt.prompt();
    try {
      await prompt.userChoice;
    } catch {
      /* user closed the prompt */
    }
  }, []);

  const closeGuide = useCallback(() => setGuideOpen(false), []);

  return <InstallContext.Provider value={{ install, guideOpen, closeGuide }}>{children}</InstallContext.Provider>;
}

export function useInstall() {
  return useContext(InstallContext);
}
