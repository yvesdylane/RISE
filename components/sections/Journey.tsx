import type { Dictionary } from "@/lib/i18n";

export function Journey({ t }: { t: Dictionary["journey"] }) {
  return (
    <section className="band" id="journey">
      <div className="wrap">
        <h2>{t.title}</h2>
        <p className="lede">{t.lede}</p>
        <ol className="path">
          {t.steps.map((step) => (
            <li className="stop" key={step.title}>
              <i aria-hidden="true" />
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
