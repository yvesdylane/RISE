import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import { ctaPhoto, photo } from "@/lib/media";
import { GetRiseButton } from "@/components/install/GetRiseButton";

export function FinalCta({ t, getRise }: { t: Dictionary["cta"]; getRise: string }) {
  return (
    <section className="final band" id="download">
      <div className="wrap">
        <div>
          <h2>{t.title}</h2>
          <p className="lede">{t.lede}</p>
          <div className="cta-row">
            <GetRiseButton label={getRise} />
          </div>
        </div>
        <div className="cta-pic">
          <Image src={photo(ctaPhoto)} alt={t.alt} fill sizes="(max-width: 760px) 100vw, 420px" />
        </div>
      </div>
    </section>
  );
}
