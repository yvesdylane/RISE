# RISE Social Nexus - Landing Page

Single-page marketing site for RISE, token-faithful to the approved Stitch design.
Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.

## Stack

- Next.js 16.3.5, React 19, TypeScript (strict)
- Tailwind CSS v4 (design tokens in `app/globals.css`, `@theme inline`)
- Material Symbols icon glyphs are replaced by **lucide-react** (bundled SVG icons, no webfont)
- Plus Jakarta Sans (`next/font/google`)
- Vitest 5 + Testing Library + jsdom for unit/component tests
- Playwright for E2E

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # serve production build
npm run lint       # eslint
npx vitest run     # unit/component tests
npx tsc --noEmit   # typecheck
npx playwright test  # E2E (requires: npm run build, npx playwright install chromium)
```

## Structure

- `app/` - layout, page composition, global tokens (`globals.css`)
- `components/ui/` - reusable primitives (Button, Badge, Card, StepBadge, SectionHeading, Reveal, Icon, ThemeToggle)
- `components/sections/` - one file per landing section (Navbar, Hero, Problem, Journey, Features, Audience, Playbook, Story, MissionVision, Team, Cta, Footer)
- `components/visual/` - SVG/CSS art (Logo, HeroIllustration, AppPreview)
- `hooks/` - `useTheme`, `useReveal`
- `lib/` - `site-content.ts` (all copy, authoritative), `types.ts`
- `tests/` - Vitest suites
- `e2e/` - Playwright specs
- `request.txt` - endpoint record (static site, no API)

## Theme

Light/dark toggle persists to `localStorage` key `rise-theme`; first visit follows
system preference via a pre-hydration inline script (no flash of wrong theme).

## Design

The approved design spec lives in `docs/superpowers/specs/2026-09-21-rise-social-nexus-landing-design.md`.
Original image assets were unavailable, so logo, hero art, and the phone mockup are
recreated with inline SVG/CSS using the design's Material color tokens.