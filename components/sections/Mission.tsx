import type { Dictionary } from "@/lib/i18n";

export function Mission({ t }: { t: Dictionary["mission"] }) {
  return (
    <section className="mission band" id="mission">
      <div className="wrap">
        <figure>
          <blockquote>{t.quote}</blockquote>
          <figcaption className="by">{t.author}</figcaption>
        </figure>
        <div className="mv">
          <div>
            <h3>{t.missionTitle}</h3>
            <p>{t.missionBody}</p>
          </div>
          <div>
            <h3>{t.ambitionTitle}</h3>
            <p>{t.ambitionBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
