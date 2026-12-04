import type { Dictionary } from "@/lib/i18n";
import { brand } from "@/lib/site";

/** Visible FAQ; the same questions are published as FAQPage structured data (see JsonLd). */
export function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section className="faq band" id="faq">
      <div className="wrap">
        <div className="sticky">
          <h2>{t.title}</h2>
          <p className="lede">
            {t.lede} <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </p>
        </div>
        <div>
          {t.items.map((item, n) => (
            <details className="qa" key={item.q} open={n === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
