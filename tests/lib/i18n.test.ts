import { describe, expect, it } from "vitest";
import { getDictionary, localeFromAcceptLanguage, isLocale } from "@/lib/i18n";
import { audiencePhotos, mosaic } from "@/lib/media";

/** Every string path in the dictionary, with array lengths included, so en and fr must match exactly. */
function shape(value: unknown, path = ""): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))];
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => shape(v, path ? `${path}.${k}` : k));
  return [path];
}

describe("dictionaries", () => {
  const en = getDictionary("en");
  const fr = getDictionary("fr");

  it("have the same keys and list lengths in English and French", () => {
    expect(shape(fr)).toEqual(shape(en));
  });

  it("have no empty strings", () => {
    const strings = (d: unknown): string[] =>
      Array.isArray(d) ? d.flatMap(strings) : d && typeof d === "object" ? Object.values(d).flatMap(strings) : [String(d)];
    expect(strings(en).filter((s) => !s.trim())).toEqual([]);
    expect(strings(fr).filter((s) => !s.trim())).toEqual([]);
  });

  it("are actually translated", () => {
    expect(fr.hero.title).toBe("Chaque connexion est une opportunité.");
    expect(en.hero.title).toBe("Every connection is an opportunity.");
  });

  it("cover nine features, and match the photo lists", () => {
    expect(en.features.items).toHaveLength(9);
    expect(en.community.alts).toHaveLength(mosaic.length);
    expect(en.audience.items).toHaveLength(audiencePhotos.length);
  });
});

describe("localeFromAcceptLanguage", () => {
  it.each([
    ["fr-FR,fr;q=0.9,en;q=0.8", "fr"],
    ["en-US,en;q=0.9", "en"],
    ["de-DE,fr;q=0.7,en;q=0.5", "fr"],
    ["en;q=0.4,fr-CA;q=0.8", "fr"],
    ["de-DE,es", "en"],
    ["", "en"],
    [null, "en"],
  ])("%s -> %s", (header, expected) => {
    expect(localeFromAcceptLanguage(header)).toBe(expected);
  });

  it("validates locales", () => {
    expect(isLocale("fr")).toBe(true);
    expect(isLocale("de")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});
