/** The RISE web app (a separate PWA). */
export const APP_ORIGIN = "https://rise-social-nexus.vercel.app";

export const appLinks = {
  home: APP_ORIGIN,
  /** Install page of the PWA; can be overridden with NEXT_PUBLIC_RISE_APP_URL. */
  install: process.env.NEXT_PUBLIC_RISE_APP_URL?.trim() || `${APP_ORIGIN}/install`,
  register: `${APP_ORIGIN}/register`,
  professional: `${APP_ORIGIN}/professional`,
  privacy: `${APP_ORIGIN}/privacy`,
  terms: `${APP_ORIGIN}/terms`,
};

/**
 * Public address of this landing site, used for canonical URLs, the sitemap and social cards.
 * Set NEXT_PUBLIC_SITE_URL in production; on Vercel the production domain is used automatically.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
);

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

export const brand = {
  name: "RISE Social Nexus",
  shortName: "RISE",
  alternateNames: ["RISE", "RSN", "RISE Social", "Rise Social Nexus"],
  founder: "Loïc Darl",
  logo: "/logo.png",
  email: "hello@rise-nexus.com",
};
