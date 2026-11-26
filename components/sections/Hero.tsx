import type { Dictionary } from "@/lib/i18n";
import { GetRiseButton } from "@/components/install/GetRiseButton";
import { SunArt } from "@/components/visual/SunArt";

export function Hero({ t }: { t: Dictionary }) {
  return (
    <header className="hero band" id="top">
      <div className="wrap">
        <div className="hero-copy">
          <h1>{t.hero.title}</h1>
          <p className="lede">{t.hero.lede}</p>
          <div className="cta-row">
            <GetRiseButton label={t.getRise} />
            <a className="btn line" href="#features">
              {t.hero.secondary}
            </a>
          </div>
          <p className="hero-note">{t.hero.note}</p>
        </div>
        <div className="sunfig">
          <SunArt />
        </div>
      </div>
    </header>
  );
}
