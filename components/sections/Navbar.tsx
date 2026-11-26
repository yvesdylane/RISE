import type { Dictionary, Locale } from "@/lib/i18n";
import { GetRiseButton } from "@/components/install/GetRiseButton";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "@/components/ui/Logo";

export const sectionIds = {
  problem: "problem",
  features: "features",
  journey: "journey",
  community: "community",
  audience: "who",
  guide: "guide",
  mission: "mission",
} as const;

export function Navbar({ t, locale }: { t: Dictionary; locale: Locale }) {
  const links = Object.entries(sectionIds) as [keyof typeof sectionIds, string][];
  return (
    <nav className="nav" aria-label={t.nav.label}>
      <div className="nav-in">
        <Logo />
        <div className="links">
          {links.map(([key, id]) => (
            <a key={id} href={`#${id}`}>
              {t.nav.links[key]}
            </a>
          ))}
        </div>
        <LanguageSwitch locale={locale} label={t.nav.language} />
        <ThemeToggle toNight={t.nav.toNight} toLight={t.nav.toLight} />
        <GetRiseButton label={t.getRise} className="btn sun navget" />
      </div>
    </nav>
  );
}
