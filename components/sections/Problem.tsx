import type { Dictionary } from "@/lib/i18n";

export function Problem({ t }: { t: Dictionary["problem"] }) {
  return (
    <section className="problem band" id="problem">
      <div className="wrap">
        <h2>{t.title}</h2>
        <p className="lede">{t.lede}</p>
        <div className="silos">
          {t.items.map((item, n) => (
            <div className="silo" key={item.title}>
              <b aria-hidden="true">{n + 1}</b>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
