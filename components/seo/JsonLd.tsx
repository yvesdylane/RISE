import type { Dictionary, Locale } from "@/lib/i18n";
import { absoluteUrl, appLinks, brand } from "@/lib/site";

/** schema.org graph describing RISE for search engines and AI assistants. */
export function buildJsonLd(t: Dictionary, locale: Locale) {
  const orgId = absoluteUrl("/#organization");
  const pageUrl = absoluteUrl(`/${locale}`);
  const inLanguage = locale === "fr" ? "fr-FR" : "en";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: brand.name,
        alternateName: brand.alternateNames,
        url: absoluteUrl("/"),
        logo: absoluteUrl(brand.logo),
        email: brand.email,
        founder: { "@type": "Person", name: brand.founder },
        foundingLocation: { "@type": "Country", name: "Cameroon" },
        areaServed: ["Cameroon", "Africa", "Worldwide"],
        sameAs: [appLinks.home],
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl("/"),
        name: brand.name,
        alternateName: brand.alternateNames,
        publisher: { "@id": orgId },
        inLanguage: ["en", "fr-FR"],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage,
        isPartOf: { "@id": absoluteUrl("/#website") },
        about: { "@id": `${absoluteUrl("/")}#app` },
        primaryImageOfPage: absoluteUrl(`/${locale}/opengraph-image`),
      },
      {
        "@type": "WebApplication",
        "@id": `${absoluteUrl("/")}#app`,
        name: brand.name,
        alternateName: brand.alternateNames,
        url: appLinks.home,
        installUrl: appLinks.install,
        applicationCategory: "SocialNetworkingApplication",
        operatingSystem: "Android, iOS, Web",
        browserRequirements: "Requires a modern browser (Chrome on Android, Safari on iOS).",
        inLanguage: ["fr", "en"],
        description: t.meta.description,
        featureList: t.features.items.map((f) => f.title),
        offers: { "@type": "Offer", price: "0", priceCurrency: "XAF" },
        publisher: { "@id": orgId },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage,
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function JsonLd({ t, locale }: { t: Dictionary; locale: Locale }) {
  // Escape "<" so the JSON can never close the script tag early.
  const json = JSON.stringify(buildJsonLd(t, locale)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
