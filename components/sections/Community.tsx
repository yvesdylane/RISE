import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import { mosaic, photo } from "@/lib/media";

export function Community({ t }: { t: Dictionary["community"] }) {
  return (
    <section className="life band" id="community">
      <div className="wrap">
        <div className="top">
          <h2>{t.title}</h2>
          <p className="lede">{t.lede}</p>
        </div>
        <div className="mosaic">
          {mosaic.map((tile, n) => (
            <div key={tile.id} className={"span" in tile ? `tile ${tile.span}` : "tile"}>
              <Image
                src={photo(tile.id)}
                alt={t.alts[n]}
                fill
                sizes={"span" in tile ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 50vw, 25vw"}
              />
            </div>
          ))}
        </div>
        <p className="note">{t.note}</p>
      </div>
    </section>
  );
}
