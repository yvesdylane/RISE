import type { Dictionary } from "@/lib/i18n";
import { GetRiseButton } from "@/components/install/GetRiseButton";

export function Guide({ t, getRise }: { t: Dictionary["guide"]; getRise: string }) {
  return (
    <section className="guide band" id="guide">
      <div className="wrap">
        <div className="sticky">
          <h2>{t.title}</h2>
          <p className="lede">{t.lede}</p>
          <div className="cta-row">
            <GetRiseButton label={getRise} />
          </div>
        </div>
        <ol className="steps">
          {t.steps.map((step) => (
            <li key={step.title}>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
