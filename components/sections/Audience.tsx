import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import { audiencePhotos, photo } from "@/lib/media";

export function Audience({ t }: { t: Dictionary["audience"] }) {
  return (
    <section className="aud band" id="who">
      <div className="wrap">
        <h2>{t.title}</h2>
        <p className="lede">{t.lede}</p>
        <div className="people">
          {t.items.map((item, n) => (
            <article className="who" key={item.title}>
              <div className="pic">
                <Image src={photo(audiencePhotos[n])} alt={item.alt} fill sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <div className="tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
