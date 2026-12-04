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
 * NEXT_PUBLIC_SITE_URL wins; otherwise the host's production address is used
 * (Netlify sets URL, Vercel sets VERCEL_PROJECT_PRODUCTION_URL).
 */
function resolveSiteUrl(env: Record<string, string | undefined> = process.env): string {
  if (env.NEXT_PUBLIC_SITE_URL?.trim()) return env.NEXT_PUBLIC_SITE_URL.trim();
  if (env.NETLIFY === "true" && env.URL) return env.URL;
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}
export { resolveSiteUrl };

export const siteUrl = new URL(resolveSiteUrl());

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

export const brand = {
  name: "RISE Social Nexus",
  shortName: "RISE",
  alternateNames: ["RISE", "RSN", "RISE Social", "Rise Social Nexus"],
  founder: "Loïc Darl",
  logo: "/logo.png",
  email: "hello@rise-nexus.com",
};
