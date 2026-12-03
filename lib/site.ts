/**
 * Address of the RISE web app that "Get RISE" opens (the app handles its own install prompt).
 * Set NEXT_PUBLIC_RISE_APP_URL at build time, e.g. in .env.local. Until then the button
 * scrolls to the download section.
 */
export const appUrl: string | null = process.env.NEXT_PUBLIC_RISE_APP_URL?.trim() || null;

export const APP_FALLBACK_HREF = "#download";
