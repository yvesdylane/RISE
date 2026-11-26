# RISE Social Nexus - Landing Page

Single-page marketing site for RISE, in English and French.
Built with Next.js 16 (App Router), React 19 and TypeScript, with plain CSS.

## Scripts

```bash
npm run dev          # development server
npm run build        # production build
npm run start        # serve production build
npm run lint         # eslint
npx vitest run       # unit/component tests
npx tsc --noEmit     # typecheck (run `npx next typegen` first on a fresh clone)
npx playwright test  # E2E (requires: npm run build, npx playwright install firefox)
```

## Structure

- `proxy.ts` - sends `/` to `/en` or `/fr` (saved choice, then browser language)
- `app/[lang]/` - root layout (fonts, theme script, metadata) and the page
- `app/manifest.ts` - web app manifest for the "Get RISE" install button
- `app/globals.css` - all styles and design tokens
- `components/sections/` - one file per section (Navbar, Hero, Problem, FeatureOrbit, Journey, Community, Audience, Guide, Mission, FinalCta, Footer)
- `components/install/` - install prompt handling and the manual install guide
- `components/ui/` - Logo, LanguageSwitch, ThemeToggle
- `components/visual/` - hero sun art, feature icons, phone mock-up screens
- `lib/i18n/` - `en.ts` (defines the shape) and `fr.ts`; all page copy lives here
- `lib/media.ts` - photo lists
- `public/images/` - photos (free Pexels photos, illustrative); `public/icons/` - app icons
- `tests/`, `e2e/` - Vitest and Playwright suites

## Adding or changing text

Edit the same key in `lib/i18n/en.ts` and `lib/i18n/fr.ts`. The French file is typed
against the English one, and `tests/lib/i18n.test.ts` fails if the two drift apart.

## Design

- Brand blue `#2563eb`, deep blue `#0a1a4a`, coral accent `#ff7a45`; Unbounded + DM Sans.
- Night mode: `<html data-theme="dark">`, saved in `localStorage` (`rise-theme`).
- The feature wheel (`FeatureOrbit`) is scroll-driven: the section is `9 x 55svh` tall with a
  sticky stage; items travel along an arc and the active one is shown large beside it.

## Still to do

- Replace the placeholder app icons in `public/icons/` with the real logo.
- Point "Privacy policy" and "Terms of service" at real pages.
- Swap stock photos for photos of the real RISE community when available.
