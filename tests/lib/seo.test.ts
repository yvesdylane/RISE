import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { buildJsonLd } from "@/components/seo/JsonLd";
import { getDictionary } from "@/lib/i18n";
import { resolveSiteUrl } from "@/lib/site";

type Node = Record<string, unknown> & { "@type": string };
const graph = (locale: "en" | "fr") => buildJsonLd(getDictionary(locale), locale)["@graph"] as Node[];
const node = (locale: "en" | "fr", type: string) => graph(locale).find((n) => n["@type"] === type)!;

describe("structured data", () => {
  it("describes the organisation with its other names", () => {
    const org = node("en", "Organization");
    expect(org.name).toBe("RISE Social Nexus");
    expect(org.alternateName).toEqual(expect.arrayContaining(["RISE", "RSN"]));
  });

  it("describes the free web app and where to install it", () => {
    const app = node("en", "WebApplication");
    expect(app.applicationCategory).toBe("SocialNetworkingApplication");
    expect(app.installUrl).toBe("https://rise-social-nexus.vercel.app/install");
    expect((app.offers as { price: string }).price).toBe("0");
  });

  it("publishes the visible FAQ, in the page's language", () => {
    const faq = node("fr", "FAQPage");
    const questions = faq.mainEntity as { name: string }[];
    expect(questions.map((q) => q.name)).toEqual(getDictionary("fr").faq.items.map((i) => i.q));
    expect(faq.inLanguage).toBe("fr-FR");
  });
});

describe("robots and sitemap", () => {
  it("lets search engines and AI crawlers in and points to the sitemap", () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    expect(rules.every((rule) => rule.allow === "/" && !rule.disallow)).toBe(true);
    expect(rules.flatMap((rule) => rule.userAgent)).toEqual(expect.arrayContaining(["*", "GPTBot", "ClaudeBot", "PerplexityBot"]));
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
  });

  it("lists both languages with hreflang alternates", () => {
    const entries = sitemap();
    expect(entries.map((e) => new URL(e.url).pathname)).toEqual(["/en", "/fr"]);
    expect(Object.keys(entries[0].alternates?.languages ?? {})).toEqual(["en", "fr-FR"]);
  });
});

describe("site address", () => {
  it("prefers the explicit setting, then the host's production address", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://rise.example", NETLIFY: "true", URL: "https://x.netlify.app" })).toBe("https://rise.example");
    expect(resolveSiteUrl({ NETLIFY: "true", URL: "https://rise-qnbd.netlify.app" })).toBe("https://rise-qnbd.netlify.app");
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "rise.vercel.app" })).toBe("https://rise.vercel.app");
    expect(resolveSiteUrl({})).toBe("http://localhost:3000");
  });
});
