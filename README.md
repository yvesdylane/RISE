# RISE Social Nexus - Landing Page

Single-page marketing site for RISE, in English and French.
Built with Next.js 16 (App Router), React 19 and TypeScript, with plain CSS.

## Scripts

```bash
npm run dev          # development server
npm run dev:clean    # development server with a fresh dev cache (see Troubleshooting)
npm run build        # production build
npm run start        # serve production build
npm run lint         # eslint
npx vitest run       # unit/component tests
npx tsc --noEmit     # typecheck (run `npx next typegen` first on a fresh clone)
npx playwright test  # E2E (requires: npm run build, npx playwright install firefox)
```

## Structure

- `proxy.ts` - sends `/` to `/en` or `/fr` (saved choice, then browser language)
- `app/[lang]/` - root layout (fonts, theme script, SEO metadata), the page and its social card (`opengraph-image.tsx`)
- `app/robots.ts`, `app/sitemap.ts`, `public/llms.txt` - files for search engines and AI assistants
- `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`, `public/logo.png` - made from `public/images/logo.jpg`
- `app/globals.css` - all styles and design tokens
- `components/sections/` - one file per section (Navbar, Hero, Problem, FeatureOrbit, Journey, Community, Audience, Guide, Faq, Mission, FinalCta, Footer)
- `components/ui/` - Logo, LanguageSwitch, ThemeToggle, GetRiseLink
- `components/seo/JsonLd.tsx` - schema.org structured data (organisation, web app, FAQ)
- `components/visual/` - hero sun art, feature icons, phone mock-up screens
- `lib/i18n/` - `en.ts` (defines the shape) and `fr.ts`; all page copy lives here
- `lib/media.ts` - photo lists
- `lib/site.ts` - brand details, web app links and this site's public address
- `public/images/` - photos (free Pexels photos, illustrative)
- `tests/`, `e2e/` - Vitest and Playwright suites

## "Get RISE" and the web app

The RISE app is a separate web app (PWA). Every "Get RISE" button opens its install page,
https://rise-social-nexus.vercel.app/install, and the footer links to its privacy and terms pages.
`NEXT_PUBLIC_RISE_APP_URL` can override the install link (see `.env.example`).

## SEO and AI search

- Per-language title, description and keywords live in `lib/i18n/*.ts` under `meta`.
- Canonical and `hreflang` links (en, fr-FR, x-default), Open Graph and Twitter cards.
- schema.org JSON-LD: Organization, WebSite, WebPage, WebApplication and FAQPage
  (the FAQ section on the page is the same content).
- `robots.txt` allows all crawlers, including AI assistants (GPTBot, ClaudeBot, PerplexityBot...).
- `sitemap.xml` lists `/en` and `/fr`; `llms.txt` is a plain summary for AI assistants.
- Set `NEXT_PUBLIC_SITE_URL` to the public domain so these use absolute URLs
  (on Netlify and Vercel the production address is used automatically).

## Adding or changing text

Edit the same key in `lib/i18n/en.ts` and `lib/i18n/fr.ts`. The French file is typed
against the English one, and `tests/lib/i18n.test.ts` fails if the two drift apart.

## Design

- Brand blue `#2563eb`, deep blue `#0a1a4a`, coral accent `#ff7a45`; Unbounded + DM Sans.
- Night mode: `<html data-theme="dark">`, saved in `localStorage` (`rise-theme`).
- The feature wheel (`FeatureOrbit`) is scroll-driven: the section is `9 x 55svh` tall with a
  sticky stage; items travel along an arc and the active one is shown large beside it.

## Troubleshooting

- **Turbopack "FATAL ... Failed to write app endpoint" in `npm run dev`, with the page
  reloading over and over:** the dev cache in `.next/dev` still refers to routes that no
  longer exist (for example after the move from `app/page.tsx` to `app/[lang]/page.tsx`).
  Stop the server and run `npm run dev:clean`, then reload the browser tab.

## Still to do

- Replace `public/images/logo.jpg` with a larger (512 px+) or SVG logo, then regenerate the icons.
- Register the site in Google Search Console and Bing Webmaster Tools, and submit the sitemap.
- Swap stock photos for photos of the real RISE community when available.
