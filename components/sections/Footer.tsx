import type { Dictionary } from "@/lib/i18n";
import { appLinks, brand } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";

export function Footer({ t }: { t: Dictionary }) {
  const f = t.footer;
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <Logo name={brand.name} />
          <p>{f.description}</p>
        </div>
        <div>
          <h4>{f.explore}</h4>
          <a href="#features">{t.nav.links.features}</a>
          <a href="#who">{t.nav.links.audience}</a>
          <a href="#guide">{t.nav.links.guide}</a>
          <a href="#faq">{f.faq}</a>
          <a href="#mission">{t.nav.links.mission}</a>
        </div>
        <div>
          <h4>{f.contact}</h4>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <a href={appLinks.home}>{f.app}</a>
          <a href={appLinks.privacy}>{f.privacy}</a>
          <a href={appLinks.terms}>{f.terms}</a>
        </div>
      </div>
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <span>{f.credits}</span>
      </div>
    </footer>
  );
}
