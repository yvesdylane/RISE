"use client";

import { useRouter } from "next/navigation";
import { LOCALE_COOKIE, locales, type Locale } from "@/lib/i18n/config";

function saveLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** Saves the choice in a cookie (read by proxy.ts on later visits) and moves to the other locale, keeping the section anchor. */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const router = useRouter();

  const choose = (next: Locale) => {
    saveLocale(next);
    if (next !== locale) router.replace(`/${next}${window.location.hash}`, { scroll: false });
  };

  return (
    <div className="lang" role="group" aria-label={label}>
      {locales.map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={l === locale} onClick={() => choose(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
