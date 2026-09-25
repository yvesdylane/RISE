# RISE Social Nexus — Landing Page Implementation Design

Date: 2026-09-21
Status: Approved
Source: Stitch project `projects/17805041917963245327` ("RISE Social Nexus Landing Page")

## Overview

Build a single-page, production-ready landing site for **RISE Social Nexus**, an
African social + professional ecosystem. The implementation is a token-faithful
rebuild of the approved Stitch design in Next.js (App Router) + TypeScript +
Tailwind CSS v4. The page is purely a frontend marketing site — no backend, no
API calls, no auth.

All copy is in English, matching the Stitch design.

## Requirements (approved in brainstorming)

- **Scope:** single landing page only, implemented exactly as designed.
- **Assets:** image assets from the design are Google AIDA-generated and no
  longer retrievable → recreate the logo, hero illustration, and app-phone
  mockup as SVG/CSS art that matches brand (cobalt, plus-jakarta, pill shapes).
- **Theme:** light + dark with a persisted toggle, respecting system preference
  on first visit.
- **Motion:** full micro-delight — instant button/card feedback, hover lifts,
  scroll reveals, softly bobbing floating badges, reduced-motion support.
- **Language:** English, as designed.

## Approach

**Next.js App Router + Tailwind rebuild.** No animation library; motion is
hand-rolled with CSS transitions and a tiny IntersectionObserver reveal hook.

## Tech stack & tooling

- Next.js 15 (App Router), TypeScript, Tailwind CSS v4, npm.
- Fonts: Plus Jakarta Sans (400–800) via `next/font`.
- Icons: Material Symbols Outlined via a small `<Icon/>` wrapper.
- Tests: Vitest + React Testing Library (unit/component), Playwright (E2E smoke).

## Folder structure

```
rise/
├─ app/
│  ├─ layout.tsx        # fonts, theme, metadata
│  ├─ page.tsx          # composes section components
│  └─ globals.css       # design tokens as CSS variables
├─ components/
│  ├─ ui/               # Button, Badge, SectionHeading, Icon, Card, StepBadge, ThemeToggle
│  └─ sections/         # Navbar, Hero, Problem, Journey, Features, Audience,
│                       #   Playbook, Story, MissionVision, Team, CTA, Footer
├─ hooks/               # useTheme, useReveal
├─ lib/                 # site-content.ts (all copy), design tokens
└─ tests/e2e/           # Playwright specs
```

## Design tokens

Ported verbatim from the Stitch `designMd` into CSS variables in
`globals.css`, then mapped into the Tailwind theme.

- **Colors:** full Material-style role set (~25 roles): `primary #004ac6`,
  `primary-container #2563eb`, `on-primary #ffffff`, `surface` tiers
  `#f7f9fb → #ffffff`, `on-surface #191c1e`, `surface-container-lowest`
  `#ffffff`, `error #ba1a1a`, plus brand trio cobalt `#2563EB`, obsidian
  `#0F172A`, cloud `#F8FAFC`.
- **Typography:** type scale `display` (48px/800/-0.03em) → `body-sm`
  (14px/400), `label-sm` (11px/700/+0.04em); mobile display variant 36px.
- **Radii:** `sm .5rem`, default `1rem`, `md 1.5rem`, `lg 2rem`, `xl 3rem`,
  `full` (pills).
- **Spacing:** `space-xs .25rem` → `space-xl 2.5rem`; gutters/margins per
  breakpoint (`1.5rem`/`2rem` desktop, `1rem`/`1rem` mobile).
- **Shadows (cobalt-tinted rgba):** L1 `0 4px 20px -2px rgba(15,23,42,.04)`;
  L2 `0 12px 32px -4px rgba(15,23,42,.08)`; L3 `0 24px 48px -8px
  rgba(15,23,42,.16)`.
- **Dark mode (class strategy):** canvas `#0B1120`, cards `#0F172A` /
  `#1E293B`, text `#F8FAFC` / `#94A3B8`, primary holds `#3B82F6`.

## Page sections & components

Every section gets reveal-on-scroll and hover micro-interactions. All copy in
`lib/site-content.ts`.

1. **Navbar** — sticky, backdrop-blur-xl, logo, anchor links, theme toggle,
   "Get Started" pill CTA.
2. **Hero** — "Every connection is an opportunity" H1, subcopy, App Store +
   Google Play buttons, "Explore Ecosystem", avatar cluster (KO/AM/ZA, 5k+
   builders), floating cards (Clan: AfroTech Creatives 42k+, "New Match
   Found"), CSS-built phone mockup w/ app-feed screen.
3. **Problem** — "Too many apps, zero synergy" + 4 silo cards: Scattered Chat,
   Sterile Networks, Unverified Trade, Missed Capital.
4. **Journey** — "One Platform, Endless Possibilities" + 6 numbered steps:
   Discover → Interact → Communicate → Connect → Collaborate → Opportunities.
5. **Features** — 9 cards: Social Feed, Messaging, Clans, Pages, Reels,
   Passion-Based Matching, Rise Coins & Rewards, RISE Professionnel, Marketplace
   & Certification.
6. **Audience** — 4 segment cards (Creators & Talents / Entrepreneurs & Startups
   / Everyday Connectors / Small Businesses & Sellers) w/ hashtag chips.
7. **Playbook** — "Seven simple steps" numbered list w/ icon tiles.
8. **Story** — founder quote ("With RISE, we're reinventing how we connect…"),
   origin blurb, Mission + Vision pills.
9. **Team** — 4 leader cards: Adebayo Alabi, Zainab Mwangi, Kofi Mensah, Tariq
   El-Amin.
10. **CTA** — dark panel, store buttons, "Scan to Download" QR, join copy.
11. **Footer** — brand blurb, navigation, contact (hello@rise-nexus.com),
    Privacy/Terms, copyright.

## SVG-recreated assets

- `Logo` — RISE mark (pill-shaped, cobalt).
- `HeroIllustration` — warm anime-flavored inline SVG of three African creators
  collaborating with a smartphone, cobalt accents, soft pastel background.
- `AppPreview` — phone mockup screen showing a stylized social feed.

All inline, theme-aware where sensible, `aria-hidden` (decorative).

## Data flow

No backend. Copy is static, centralized in `lib/site-content.ts` as typed
constants. Theme state lives in a `useTheme` hook, persisted to
`localStorage`, defaulting to system preference on first visit.

## Error handling

- No network failures (static site). Graceful degradation: if JS unavailable,
  sections still render (server-rendered content).
- Fonts/images load with known fallbacks.

## Accessibility

- Semantic landmarks (`header`, `main`, `nav`, `footer`, `section aria-labelledby`).
- Decorative SVGs `aria-hidden`; interactive elements have accessible names.
- Keyboard-visible cobalt focus rings.
- Contrast validated against token roles.
- `prefers-reduced-motion: reduce` disables non-essential motion.

## Testing

- **Vitest + RTL (components):**
  - Hero renders H1/copy and store buttons.
  - Navbar theme toggle flips `data-theme` and persists.
  - Button renders variants (primary/secondary/ghost).
  - Playbook renders all 7 steps.
  - Badge renders with optional status dot.
- **Playwright (E2E smoke, against `npm run build && start`):**
  - Page loads without console errors.
  - Nav anchors smooth-scroll to sections.
  - Dark toggle flips theme; persists across reload.
  - Responsive: no horizontal overflow at mobile/tablet/desktop widths.

## Out of scope

- Backend/API, auth, forms that hit a server.
- Multi-page site, routing beyond the single page.
- Real brand imagery (replaced by SVG/CSS per approval).
- Real App Store / Play Store deep links and QR payloads (placeholders, easily
  swapped in `site-content.ts`).