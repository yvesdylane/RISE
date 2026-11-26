import type { Dictionary } from "@/lib/i18n";
import { Logo } from "@/components/ui/Logo";

export const CONTACT_EMAIL = "hello@rise-nexus.com";

export function Footer({ t }: { t: Dictionary }) {
  const f = t.footer;
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <Logo name="RISE Social Nexus" />
          <p>{f.description}</p>
        </div>
        <div>
          <h4>{f.explore}</h4>
          <a href="#features">{t.nav.links.features}</a>
          <a href="#who">{t.nav.links.audience}</a>
          <a href="#guide">{t.nav.links.guide}</a>
          <a href="#mission">{t.nav.links.mission}</a>
        </div>
        <div>
          <h4>{f.contact}</h4>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {/* TODO: point these at the real legal pages once they exist. */}
          <a href="#top">{f.privacy}</a>
          <a href="#top">{f.terms}</a>
        </div>
      </div>
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} RISE Social Nexus</span>
        <span>{f.credits}</span>
      </div>
    </footer>
  );
}
