# RISE Social Nexus Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a token-faithful, single-page, production-ready RISE Social Nexus landing site in Next.js, recreating the approved Stitch design with hand-drawn SVG assets, light/dark theming, micro-delight motion, and full component/E2E test coverage.

**Architecture:** Next.js 15 App Router static site. Design tokens from the Stitch `designMd` live as CSS variables in `globals.css` and are exposed as Tailwind v4 utilities via `@theme`. Each page region is a dedicated component in `components/sections/`, UI primitives in `components/ui/`, all copy centralized in `lib/site-content.ts`. Motion is hand-rolled (CSS + IntersectionObserver `useReveal` hook), no animation library.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, npm, Plus Jakarta Sans (`next/font`), Material Symbols Outlined (via `next/script`/link), Vitest + React Testing Library, Playwright.

## Global Constraints

- **Version floors:** Next.js 15, Tailwind CSS v4, TypeScript strict, npm.
- **Naming (our code):** components/classes PascalCase; functions/methods/variables camelCase; constants UPPER_SNAKE_CASE. Copy is English.
- **No backend:** static marketing page, zero API calls, zero auth. No `services/` layer.
- **Design tokens:** values verbatim from the Stitch `designMd` (colors, radii, spacing, type scale, elevation). See spec.
- **Motion:** micro-delight on interactive elements, scroll reveals, `prefers-reduced-motion: reduce` disables non-essential motion.
- **Theming:** light + dark class strategy, persisted in `localStorage`, system preference on first visit, no flash-of-wrong-theme (inline pre-hydration script).
- **Icons:** Material Symbols Outlined only, via `Icon` wrapper. No icon library dependency.
- **Assets:** logo, hero illustration, phone mockup recreated as inline SVG (originals are dead AIDA URLs). Decorative SVGs `aria-hidden`.
- **Testing:** every component ships with a Vitest+RTL test (render + behavior). Playwright E2E smoke covers load, nav anchors, theme toggle persistence, no-horizontal-overflow at 3 widths.
- **Copy:** exact strings from the design HTML (see Task 5). All in `lib/site-content.ts`.
- **Docs:** `request.txt` created at root noting the single static route (no API endpoints).
- **Git:** no commits in this plan (per project rules, commits require explicit user permission; the folder is not yet a git repo).

---

### Task 1: Scaffold Next.js project (root of `/home/yveane/Work/RISE`)

**Files:**
- Create: root `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.gitignore`, `.env.example` (empty placeholder), `postcss.config.mjs`, `public/` (favicon placeholder)
- Delete/avoid: scaffolded `app/` boilerplate page will be replaced in later tasks

**Interfaces:**
- Consumes: nothing
- Produces: a runnable `npm run dev` project at project root; `app/`, `components/`, `hooks/`, `lib/`, `tests/` dirs exist

- [ ] **Step 1: Scaffold in isolated dir (non-empty root workaround)**

```bash
cd /tmp/opencode && rm -rf rise-scaffold && npx -y create-next-app@latest rise-scaffold --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm --yes
```

- [ ] **Step 2: Move scaffold into project root (keep user files)**

```bash
cd /home/yveane/Work/RISE
rsync -a /tmp/opencode/rise-scaffold/ ./   # copies package.json, configs, app/, public/, etc.
rm -rf app/page.tsx app/favicon.ico   # placeholder page/icons replaced in later tasks
mkdir -p components/ui components/sections components/visual hooks lib tests/components e2e public/images
```

- [ ] **Step 3: Verify dev/build boots**

Run: `npm install && npm run build`
Expected: builds successfully (empty `app/page.tsx` stubbed via a minimal temporary page that is NOT committed; or keep the create-next-app default page temporarily).

- [ ] **Step 4: Verify versions**

Run: `node -e "const p=require('./package.json'); console.log(p.dependencies.next, p.devDependencies.tailwindcss)"`
Expected: `^15` and `^4`.

---

### Task 2: Design tokens + Tailwind v4 theme + base styles

**Files:**
- Create: `app/globals.css` (full rewrite), `lib/theme.css` (token variables, optional split kept in globals below)

**Interfaces:**
- Consumes: nothing
- Produces: utility classes used by every later task: `bg-primary`, `text-on-surface`, `bg-surface-container-lightest`… exactly per token names below. Dark variant token `dark:` works via `.dark` class on `<html>`.

- [ ] **Step 1: Write failing theme test**

Create `tests/components/theme-smoke.test.tsx`:
Render a test div with className `bg-primary text-on-surface rounded-full` inside a Next test render and assert the computed style the browser applies is non-empty (roundtrip through PostCSS would be overkill; instead this test asserts the class names used across the app resolve by snapshotting that tokens are wired).

Practical approach — this task's real verification is the dev server + a component in Task 4. So:

- [ ] **Step 2: Implement `app/globals.css` (Tailwind v4 theme)**

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

:root {
  --surface: #f7f9fb;
  --surface-container-lowest: #ffffff;
  --surface-container-low: #f2f4f6;
  --surface-container: #eceef0;
  --surface-container-high: #e6e8ea;
  --surface-container-highest: #e0e3e5;
  --on-surface: #191c1e;
  --on-surface-variant: #434655;
  --inverse-surface: #2d3133;
  --inverse-on-surface: #eff1f3;
  --outline: #737686;
  --outline-variant: #c3c6d7;
  --primary: #004ac6;
  --on-primary: #ffffff;
  --primary-container: #2563eb;
  --on-primary-container: #eeefff;
  --primary-fixed: #dbe1ff;
  --primary-fixed-dim: #b4c5ff;
  --on-primary-fixed: #00174b;
  --on-primary-fixed-variant: #003ea8;
  --secondary: #565e74;
  --on-secondary: #ffffff;
  --secondary-container: #dae2fd;
  --on-secondary-container: #5c647a;
  --secondary-fixed: #dae2fd;
  --secondary-fixed-dim: #bec6e0;
  --on-secondary-fixed: #131b2e;
  --on-secondary-fixed-variant: #3f465c;
  --tertiary: #943700;
  --on-tertiary: #ffffff;
  --tertiary-container: #bc4800;
  --on-tertiary-container: #ffede6;
  --tertiary-fixed: #ffdbcd;
  --tertiary-fixed-dim: #ffb596;
  --on-tertiary-fixed: #360f00;
  --on-tertiary-fixed-variant: #7d2d00;
  --error: #ba1a1a;
  --on-error: #ffffff;
  --error-container: #ffdad6;
  --on-error-container: #93000a;
  --background: #f7f9fb;
  --on-background: #191c1e;
  --brand-cobalt: #2563eb;
  --brand-obsidian: #0f172a;
  --brand-cloud: #f8fafc;
}

.dark {
  --background: #0b1120;
  --surface: #0b1120;
  --surface-container-lowest: #0f172a;
  --surface-container-low: #0f172a;
  --surface-container: #1e293b;
  --surface-container-high: #1e293b;
  --surface-container-highest: #334155;
  --on-surface: #f8fafc;
  --on-surface-variant: #94a3b8;
  --inverse-surface: #f8fafc;
  --inverse-on-surface: #0b1120;
  --outline: #94a3b8;
  --outline-variant: #475569;
  --primary: #3b82f6;
  --on-primary: #081126;
  --primary-container: #2563eb;
  --on-primary-container: #ffffff;
  --primary-fixed: #dbe1ff;
  --on-background: #f8fafc;
}

@theme {
  --color-surface: var(--surface);
  /* repeat the pattern for every --color-* above; map radii, spacing, fonts below */
  --radius-sm: 0.5rem;
  --radius-md: 1.5rem;
  --radius-lg: 2rem;
  --radius-xl: 3rem;
  --spacing-space-xs: 0.25rem;
  --spacing-space-sm: 0.5rem;
  --spacing-space-md: 1rem;
  --spacing-space-lg: 1.5rem;
  --spacing-space-xl: 2.5rem;
  --spacing-gutter: 1.5rem;
  --spacing-gutter-mobile: 1rem;
  --spacing-margin: 2rem;
  --spacing-margin-mobile: 1rem;
  --font-sans: var(--font-plus-jakarta), ui-sans-serif, system-ui, sans-serif;
}

@layer base {
  html { scroll-behavior: smooth; }
  body { @apply bg-background text-on-surface antialiased transition-colors duration-200; }
  ::selection { @apply bg-primary-fixed text-on-primary-fixed; }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
  }
}
```

> Note: the full `@theme` block must list every color, the full type scale utilities (`text-display`, `text-headline-lg`, `font-body-md`…) and shadow tokens. Names below follow the design tokens exactly:
> `--text-display: 48px; --text-headline-lg: 32px; --text-headline-md: 24px; --text-headline-sm: 20px; --text-body-lg: 18px; --text-body-md: 16px; --text-body-sm: 14px; --text-label-lg: 15px; --text-label-md: 13px; --text-label-sm: 11px` with matching `--font-weight-*`/`--tracking-*` and utilities like `font-display` / `text-display` / `tracking-tight` per the design's `typography` map.
> Add shadow tokens: `--shadow-l1`, `--shadow-l2`, `--shadow-l3` with the design's rgba values.

- [ ] **Step 3: Verify tokens resolve**

Run: `npm run build`
Expected: build succeeds; later tasks visually verify tokens via browser.

---

### Task 3: Root layout, fonts, theme pre-hydration

**Files:**
- Create: `app/layout.tsx` (rewrite), `components/ui/ThemeToggle.tsx`, `hooks/useTheme.ts`
- Modify: `app/globals.css` (set `--font-plus-jakarta`)

**Interfaces:**
- Consumes: nothing
- Produces: `useTheme(): { theme: "light" | "dark"; toggle(): void; setTheme(t: Theme): void }`, `<ThemeToggle/>` pure-styled component (no logic), and the `<html>` element carrying class `dark` when dark.

- [ ] **Step 1: Write failing tests**

`tests/components/theme-toggle.test.tsx` and `tests/hooks/use-theme.test.tsx`:

```tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useTheme, ThemeProvider } from "@/hooks/useTheme";

function Harness() {
  const { theme } = useTheme();
  return <div data-testid="theme">{theme}</div>;
}

test("toggle flips theme and persists", () => {
  render(
    <ThemeProvider>
      <Harness />
      <ThemeToggle />
    </ThemeProvider>
  );
  expect(screen.getByTestId("theme")).toHaveTextContent("light");
  fireEvent.click(screen.getByRole("button", { name: /toggle theme/i }));
  expect(screen.getByTestId("theme")).toHaveTextContent("dark");
});
```

- [ ] **Step 2: Run to verify failures**

Run: `npx vitest run tests/hooks/use-theme.test.tsx`
Expected: FAIL (module not found).

- [ ] **Step 3: Implement `hooks/useTheme.ts`**

```tsx
"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Theme = "light" | "dark";

const ThemeContext = createContext<{ theme: Theme; toggle: () => void; setTheme: (t: Theme) => void }>({
  theme: "light",
  toggle: () => {},
  setTheme: () => {},
});

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    const stored = localStorage.getItem("rise-theme");
    const t: Theme = stored === "dark" || stored === "light" ? stored : getSystemTheme();
    setThemeState(t);
    document.documentElement.classList.toggle("dark", t === "dark");
  }, []);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    document.documentElement.classList.toggle("dark", t === "dark");
    localStorage.setItem("rise-theme", t);
  };

  const toggle = () => setTheme(theme === "dark" ? "light" : "dark");

  return <ThemeContext.Provider value={{ theme, toggle, setTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
```

- [ ] **Step 4: Implement pre-hydration script + `ThemeToggle` + `layout.tsx`**

In `layout.tsx` head, inline script (before paint):

```tsx
<script
  dangerouslySetInnerHTML={{
    __html: `(function(){try{var s=localStorage.getItem('rise-theme');var d=s==='dark'||(s!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark')}catch(e){}})();`,
  }}
/>
```

`ThemeToggle`:

```tsx
"use client";
import { useTheme } from "@/hooks/useTheme";
import { Icon } from "@/components/ui/Icon";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container hover:bg-surface-container-high text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
    >
      <Icon name="light_mode" size={20} className="dark:hidden" />
      <Icon name="dark_mode" size={20} className="hidden dark:inline-block" />
    </button>
  );
}
```

`layout.tsx`: `Plus_Jakarta_Sans` from `next/font/google`, `metadata` (title "RISE Social Nexus — The All-in-One African Ecosystem", description from design), Material Symbols link tags in head.

- [ ] **Step 5: Run tests**

Run: `npx vitest run`
Expected: all PASS.

---

### Task 4: UI primitives

**Files:**
- Create: `components/ui/Icon.tsx`, `components/ui/Button.tsx`, `components/ui/Badge.tsx`, `components/ui/Card.tsx`, `components/ui/StepBadge.tsx`, `components/ui/SectionHeading.tsx`

**Interfaces:**
- `Icon({ name, size, filled, className })` → span with `material-symbols-outlined` (and `filled` class when true)
- `Button({ variant: "primary"|"secondary"|"ghost", size: "sm"|"md"|"lg", href?, className, children, ...rest })` → `a` if `href`, else `button`
- `Badge({ dot?: "live"|"online"|"none", tone?: "primary"|"secondary"|"tertiary"|"error"|"outline", children, className })`
- `Card({ as?, lift?, padding?: "md"|"lg", className, children })`
- `StepBadge({ step: string, tone?: 0..4 })` → numbered circle
- `SectionHeading({ eyebrow, title, description, align?: "center"|"left" })`

- [ ] **Step 1: Write failing tests**

`tests/components/ui.test.tsx` covering: Icon renders material symbol span with name; Button renders `<a>` when `href` and `<button>` otherwise, applies variant classes; Badge renders dot span when `dot` set; Card has correct radius class; StepBadge shows number; SectionHeading shows eyebrow/title.

```tsx
import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";

test("Button renders anchor when href given", () => {
  render(<Button href="/#hero" variant="primary">Get Started</Button>);
  const el = screen.getByRole("link", { name: "Get Started" });
  expect(el.tagName).toBe("A");
  expect(el.className).toContain("rounded-full");
});

test("Badge renders live dot", () => {
  render(<Badge dot="live">Live</Badge>);
  expect(screen.getByText("Live").tagName).toBe("SPAN");
  expect(screen.getByTestId("badge-dot")).toBeInTheDocument();
});

test("Icon renders material symbol", () => {
  render(<Icon name="favorite" />);
  const el = screen.getByText("favorite");
  expect(el.className).toContain("material-symbols-outlined");
});
```

- [ ] **Step 2: Run to verify failures**

Run: `npx vitest run tests/components/ui.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement primitives**

All primitives follow the design recipes from the scraped HTML:
- Button base `inline-flex items-center justify-center gap-2 rounded-full font-label-md transition-all active:scale-95`
  - primary: `bg-primary-container text-on-primary hover:opacity-95 shadow-[0_8px_24px_-4px_rgba(37,99,235,0.4)]`
  - secondary: `bg-on-surface text-surface hover:bg-on-surface-variant shadow-md`
  - ghost: `text-on-surface-variant hover:text-primary-container`
  - sizes: sm `px-space-md py-2 font-label-sm`, md `px-6 py-3`, lg `px-6 py-3.5`
- Icon: `<span className={cn("material-symbols-outlined text-[24px]", filled && "material-symbols-filled", className)} aria-hidden="true">{name}</span>` (add `font-variation-settings` via a `.material-symbols-outlined` rule in globals)
- Badge: `inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label-sm` + tone colors (`primary`: `bg-primary-container text-on-primary`, `outline`: `bg-surface-container-highest text-on-surface-variant`), dot span `data-testid="badge-dot"` `w-2 h-2 rounded-full bg-primary animate-pulse` (`live` → `bg-emerald-500 animate-ping`)
- Card: `rounded-2xl bg-surface-container-lowest dark:bg-surface-container shadow-md` (+ `hover:-translate-y-1` when `lift`)
- StepBadge: `flex items-center justify-center rounded-full font-bold` with rotating tones (primary/secondary/tertiary containers)
- SectionHeading: eyebrow `font-label-sm uppercase tracking-wider text-primary-container font-bold`, title `font-headline-lg`, description `font-body-lg text-on-surface-variant`

Add a tiny `cn()` helper at `lib/cn.ts` if needed (merge class strings).

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/components/ui.test.tsx`
Expected: PASS.

---

### Task 5: Content data model (`lib/site-content.ts`)

**Files:**
- Create: `lib/site-content.ts` (typed constants), `lib/types.ts`

**Interfaces:**
- Produces: `navLinks: { label, href }[]`, `problemSilos: { icon, title, body }[]`, `journey: { icon, step, title, body }[]`, `features: { icon, title, body }[]`, `audience: { icon, title, body, tags[] }[]`, `playbook: { icon, step, title, body }[]`, `storyQuote`, `origins: string[]`, `mission`, `vision`, `team: { name, role, bio, initials, tone }[]`, `cta`, `footer: { description, links, contact, legal }[]`, `hero` object. Types exported for consumers.

- [ ] **Step 1: Write failing test**

`tests/lib/site-content.test.ts`: assert `playbook.length === 7`, `journey.length === 6`, `features.length === 9`, `audience.length === 4`, `problemSilos.length === 4`, `team.length === 4`, and every string is non-empty.

```ts
import { playbook, journey, features, audience, problemSilos, team } from "@/lib/site-content";

test("all lists have expected lengths", () => {
  expect(playbook).toHaveLength(7);
  expect(journey).toHaveLength(6);
  expect(features).toHaveLength(9);
  expect(audience).toHaveLength(4);
  expect(problemSilos).toHaveLength(4);
  expect(team).toHaveLength(4);
});
```

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run tests/lib/site-content.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement content using the EXACT copy from the design HTML** (all strings from the scraped landing page — hero, problem, journey, features, audience, playbook, story, mission/vision, team, CTA, footer, as preserved in this plan's source HTML at `/tmp/opencode/rise/landing.html`). Every icon name is a Material Symbol name (e.g. `"feed"`, `"forum"`, `"shield_person"`, `"web"`, `"smart_display"`, `"psychology"`, `"toll"`, `"verified"`, `"local_mall"`, `"palette"`, `"trending_up"`, `"favorite_border"`, `"store"`, `"badge"`, `"dynamic_feed"`, `"sms"`, `"diversity_3"`, `"workspace_premium"`, `"storefront"`, `"video_spark"`, `"auto_stories"`, `"radar"`, `"favorite"`, `"chat"`, `"groups"`, `"handshake"`, `"rocket_launch"`, `"chat_bubble_outline"`, `"business_center"`, `"storefront"`, `"savings"`…).

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/lib/site-content.test.ts`
Expected: PASS.

---

### Task 6: Motion hooks

**Files:**
- Create: `hooks/useReveal.ts`, `components/ui/Reveal.tsx`

**Interfaces:**
- `useReveal<T extends HTMLElement>(options?): { ref, visible }`
- `<Reveal as? delay? className? children>` — wraps children, applies `opacity-0 translate-y-3` → `opacity-100 translate-y-0` with `transition-all duration-700 ease-out` when intersected; respects reduced motion; `delay` staggers via `transition-delay`.

- [ ] **Step 1: Write failing test**

`tests/components/reveal.test.tsx`: mock `IntersectionObserver`, render `<Reveal>content</Reveal>`, assert element starts hidden and (after observer callback) gains reveal class.

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run tests/components/reveal.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement**

```tsx
"use client";
import { useEffect, useRef, useState, ReactNode, ElementType } from "react";

export function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}
```

`Reveal` renders its children inside a `<div ref>` (or `as` element) and toggles the classes above.

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/components/reveal.test.tsx`
Expected: PASS.

---

### Task 7: SVG assets (Logo, HeroIllustration, AppPreview)

**Files:**
- Create: `components/visual/Logo.tsx`, `components/visual/HeroIllustration.tsx`, `components/visual/AppPreview.tsx`

**Interfaces:**
- `Logo({ className, invert?: boolean })` — pill badge with "RISE" wordmark + spark glyph
- `HeroIllustration({ className })` — decorative inline SVG (aria-hidden)
- `AppPreview({ className })` — phone frame with CSS-built feed (avatar row, cards, Live badges) using tokens

- [ ] **Step 1: Write failing tests**

`tests/components/visual.test.tsx`: Logo renders aria-hidden svg + accessible name on wordmark; HeroIllustration/AppPreview render without error and have `aria-hidden`.

- [ ] **Step 2: Run to verify failures**

Run: `npx vitest run tests/components/visual.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement SVG art**

- `Logo`: rounded-full image-like mark — obsidian pill with cobalt "RISE" text + a small 4-point star (`✦`) accent; `invert` flips colors. Use `currentColor`/tokens.
- `HeroIllustration`: 1376×768 viewBox, soft `#f2f4f6` rounded ground, three stylized African creators (warm skin tones, rounded "soft 3D" flat shapes), one holding a smartphone with cobalt UI glow; cobalt accent blobs, `rgba(37,99,235,.1)` glow circles. Flat, friendly, geometric (stylized — illustrative, not photoreal).
- `AppPreview`: rounded phone frame (`rounded-[2.5rem]`), notch, inner feed: gradient header bar, avatar + "Clan: AfroTech Creatives" card with live dot, a "New Match Found 🎉" notification pill, feed rows with cobalt heart/comment icons, all token colors.

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/components/visual.test.tsx`
Expected: PASS.

---

### Task 8: Navbar

**Files:**
- Create: `components/sections/Navbar.tsx`

**Interfaces:**
- Consumes: `Logo`, `ThemeToggle`, `Button`, `navLinks`
- Produces: `<Navbar/>` — fixed top, `backdrop-blur-xl`, logo, center nav links (desktop `xl:flex`), ThemeToggle, "Get Started" Button; mobile: logo + toggle + link to CTA (no hamburger needed — single page, anchor access in footer).

- [ ] **Step 1: Write failing test**

`tests/components/navbar.test.tsx`: renders logo, all `navLinks` labels, ThemeToggle, Get Started button.

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run tests/components/navbar.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement**

Fixed header: `fixed top-0 left-0 right-0 z-50 bg-surface/85 dark:bg-inverse-surface/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(15,23,42,0.04)]`. Inner: `h-20 w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin flex items-center justify-between gap-space-md`. Nav links: `font-label-md text-label-md text-on-surface-variant hover:text-primary-container transition-colors`. Use `navLinks` hrefs matching the sections' `id`s (see Task 18).

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/components/navbar.test.tsx`
Expected: PASS.

---

### Task 9: Hero

**Files:**
- Create: `components/sections/Hero.tsx`

**Interfaces:**
- Consumes: `hero` content, `AppPreview`, `HeroIllustration`, `Button`, `Badge`
- Produces: `<Hero/>` — section with `id="hero"`

- [ ] **Step 1: Write failing test**

`tests/components/hero.test.tsx`: renders H1 "Every connection is an opportunity.", App Store + Google Play buttons, avatar cluster labels, floating badges ("Clan: AfroTech Creatives", "New Match Found"), AppPreview present.

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run tests/components/hero.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement**

Layout: `grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center`, hero copy `lg:col-span-6`, visual `lg:col-span-6` (HeroIllustration as warm backdrop; AppPreview phone on top with floating badges absolutely positioned). Copy block order: eyebrow pill ("The All-in-One African Ecosystem"), H1 `font-display`, subcopy `font-body-lg text-on-surface-variant max-w-xl`, button row (`App Store`, `Google Play`, ghost "Explore Ecosystem ↓"), social proof row (avatar cluster `flex -space-x-2` w/ initials KO/AM/ZA circles + "Joined by builders from Lagos, Nairobi, Kigali & Accra"), store badges with Material icons `ios` and `play_arrow`. Background: `absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-primary-fixed/30 blur-[120px] rounded-full` glow. Section padding `pt-12 pb-24 lg:pt-16 lg:pb-32`. Wrap key blocks in `Reveal` with small delays.

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/components/hero.test.tsx`
Expected: PASS.

---

### Task 10: Problem + Journey

**Files:**
- Create: `components/sections/Problem.tsx`, `components/sections/Journey.tsx`

**Interfaces:**
- Consumes: `SectionHeading`, `Card`, `Icon`, `problemSilos`, `journey`
- Produces: `<Problem/>` (`id="problem"`), `<Journey/>` (`id="solution"`)

- [ ] **Step 1: Write failing tests**

`tests/components/problem.test.tsx` (4 silo cards, H2 "Too many apps, zero synergy.") and `tests/components/journey.test.tsx` (6 steps, each numbered 01–06).

- [ ] **Step 2: Run to verify failures**

Run: `npx vitest run tests/components/problem.test.tsx tests/components/journey.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement**

- Problem: `w-full py-20 lg:py-28` section, SectionHeading aligned center ("The Fragmentation Dilemma" / H2 "Too many apps, zero synergy." / body about scattered chat, sterile networks, unverified trade, missed capital). Grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg`. Each card: icon tile `w-12 h-12 rounded-2xl bg-<tone>-container text-on-<tone>-container`, title `font-headline-sm`, body `font-body-sm text-on-surface-variant`.
- Journey: dark panel `p-space-xl lg:p-20 rounded-3xl bg-inverse-surface text-inverse-on-surface relative overflow-hidden shadow-2xl`, eyebrow pill, H2 "One Platform, Endless Possibilities", grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-space-md`. Each step: StepBadge `01`, icon, title `font-label-md font-bold`, body `font-body-sm text-inverse-on-surface/70`.

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/components/problem.test.tsx tests/components/journey.test.tsx`
Expected: PASS.

---

### Task 11: Features + Audience

**Files:**
- Create: `components/sections/Features.tsx`, `components/sections/Audience.tsx`

**Interfaces:**
- Consumes: `SectionHeading`, `Card`, `Icon`, `Badge`, `features`, `audience`
- Produces: `<Features/>` (`id="features"`), `<Audience/>` (`id="who-its-for"`)

- [ ] **Step 1: Write failing tests**

`tests/components/features.test.tsx` (9 feature cards, H2 "Engineered for your entire creative lifecycle.") and `tests/components/audience.test.tsx` (4 segments, each with hashtag chips).

- [ ] **Step 2: Run to verify failures**

Run: `npx vitest run tests/components/features.test.tsx tests/components/audience.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement**

- Features: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg` of lift Cards; icon tile `w-12 h-12 rounded-2xl bg-<tone>` rotating tones, title `font-headline-sm`, body `font-body-sm text-on-surface-variant max-w-md`.
- Audience: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg`; card = centered `p-space-lg rounded-3xl bg-surface-container-low flex flex-col items-center text-center gap-space-sm`, icon `w-24 h-24 rounded-full bg-<tone> text-2xl` with hover scale, tags shown as `Badge` chips (`#DigitalArt #Afrobeats #Design` per segment).

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/components/features.test.tsx tests/components/audience.test.tsx`
Expected: PASS.

---

### Task 12: Playbook + Story + MissionVision

**Files:**
- Create: `components/sections/Playbook.tsx`, `components/sections/Story.tsx`, `components/sections/MissionVision.tsx`

**Interfaces:**
- Consumes: `SectionHeading`, `Card`, `StepBadge`, `Icon`, `playbook`, `storyQuote`, `origins`, `mission`, `vision`
- Produces: `<Playbook/>` (`id="how-to-begin"`), `<Story/>` (`id="story"`), `<MissionVision/>`

- [ ] **Step 1: Write failing tests**

`tests/components/playbook.test.tsx` (7 steps), `tests/components/story.test.tsx` (quote + "The Founding Collective"), `tests/components/mission-vision.test.tsx` (Mission + Vision blocks).

- [ ] **Step 2: Run to verify failures**

Run: `npx vitest run tests/components/playbook.test.tsx tests/components/story.test.tsx tests/components/mission-vision.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement**

- Playbook: flex column of rows `flex flex-col sm:flex-row items-start sm:items-center gap-space-md`, StepBadge number, icon tile `w-10 h-10 rounded-xl bg-<tone>`, title `font-label-md font-bold`, body `font-body-sm text-on-surface-variant`.
- Story: eyebrow "What Inspired RISE", big italic pull-quote `font-headline-lg italic`, body paragraphs, logo initials avatar + "The Founding Collective — Lagos • Nairobi • Remote" + flag icon.
- MissionVision: two `p-space-xl rounded-3xl bg-primary-fixed/30` / `bg-secondary-fixed/30` cards, title `font-label-md uppercase tracking-wider font-bold` + body `font-body-md`.

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/components/playbook.test.tsx tests/components/story.test.tsx tests/components/mission-vision.test.tsx`
Expected: PASS.

---

### Task 13: Team + CTA + Footer

**Files:**
- Create: `components/sections/Team.tsx`, `components/sections/CTA.tsx`, `components/sections/Footer.tsx`

**Interfaces:**
- Consumes: `team`, `cta`, `footer`, `Logo`, `Button`, `Badge`
- Produces: `<Team/>` (`id="team"`), `<CTA/>` (`id="get-started"`), `<Footer/>`

- [ ] **Step 1: Write failing tests**

`tests/components/team.test.tsx` (4 members with roles), `tests/components/cta.test.tsx` ("Join RISE today", Store buttons), `tests/components/footer.test.tsx` (contact email, nav links, copyright).

- [ ] **Step 2: Run to verify failures**

Run: `npx vitest run tests/components/team.test.tsx tests/components/cta.test.tsx tests/components/footer.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement**

- Team: SectionHeading ("Leadership" eyebrow / "Meet the Minds Behind RISE"), grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg`; card: avatar circle `w-24 h-24 rounded-full bg-<tone> text-2xl font-bold` initials, name `font-headline-sm`, role `font-label-sm uppercase text-<tone>`, bio `font-body-sm text-on-surface-variant text-center`.
- CTA: `p-space-xl lg:p-20 rounded-3xl bg-inverse-surface text-inverse-on-surface` panel with heading "Join RISE today and unlock your nexus.", subcopy, Store buttons (secondary-on-dark style), "Scan to Download" QR block (`aspect-square` CSS QR placeholder w/ dashed border + label), relative overflow-hidden glow blobs.
- Footer: `bg-inverse-surface text-inverse-on-surface pt-space-xl pb-space-lg`, `grid` with brand+description, navigation columns (the section anchors), contact (`hello@rise-nexus.com`, mailto), socials (Twitter/LinkedIn icons), bottom row with copyright "© 2025 RISE Social Nexus. Built with passion for African brilliance." + Privacy Policy / Terms of Service. `id="contact"`.

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/components/team.test.tsx tests/components/cta.test.tsx tests/components/footer.test.tsx`
Expected: PASS.

---

### Task 14: Page composition + PageShell (sections → layout)

**Files:**
- Create: `components/PageShell.tsx` (optional wrapper applying `Reveal` to sections), modify `app/page.tsx`, `app/layout.tsx`

**Interfaces:**
- Consumes: all sections; produces `app/page.tsx` composing `<Navbar/> <main> <Hero/> <Problem/> <Journey/> <Features/> <Audience/> <Playbook/> <Story/> <MissionVision/> <Team/> <CTA/> </main> <Footer/>` wrapped in `ThemeProvider`.

- [ ] **Step 1: Write failing test**

`tests/e2e` covered in Task 15; here add `tests/components/page.test.tsx` asserting `page` renders Navbar + all section headings (render `app/page.tsx`).

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run tests/components/page.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement**

`page.tsx`: server component wrapping `ThemeProvider` (client) + sections. Metadata + `viewport` in layout. All section components use `Reveal` internally (already in Tasks 9–13) so page stays a composition.

- [ ] **Step 4: Run tests**

Run: `npx vitest run`
Expected: all PASS.

---

### Task 15: E2E tests (Playwright)

**Files:**
- Create: `e2e/landing.spec.ts`, `playwright.config.ts`, `.github/workflows/` not needed

**Interfaces:**
- Consumes: built site

- [ ] **Step 1: Write failing spec file**

```ts
import { test, expect } from "@playwright/test";

test("landing page loads cleanly", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Every connection is an opportunity.");
  expect(errors).toEqual([]);
});

test("nav anchors scroll to sections", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "The Problem" }).click();
  await expect(page).toHaveURL(/#problem/);
});

test("theme toggle persists across reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("no horizontal overflow at common widths", async ({ page }) => {
  for (const width of [1440, 1024, 640, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
  }
});
```

- [ ] **Step 2: Configure Playwright**

`playwright.config.ts`: `webServer: { command: "npm run start", url: "http://localhost:3000", reuseExistingServer: true }`, chromium project, outputDir, testDir `e2e`.

- [ ] **Step 3: Run build + E2E**

Run: `npm run build && npx playwright install --with-deps chromium && npx playwright test`
Expected: 4 specs PASS.

---

### Task 16: Docs + final verification

**Files:**
- Create: `request.txt` at project root, `README.md` (short run instructions), finalize `app/globals.css` shadow/type tokens if any remain

- [ ] **Step 1: Write `request.txt`**

```text
RISE Social Nexus — Landing Page (Node)
NOTE: Static marketing site. No backend/API endpoints.

GET /  ->  200 HTML (landing page)
```

- [ ] **Step 2: Full verification battery**

Run: `npm run lint && npx tsc --noEmit && npm run build && npx vitest run && npx playwright test`
Expected: lint clean, typecheck clean, build ok, all Vitest + Playwright PASS.

- [ ] **Step 3: Manual QA checklist (reproducible)**

1. `npm run dev` → open `http://localhost:3000`.
2. Scroll full page; every section reveals smoothly; no console errors.
3. Toggle dark mode; refresh — theme persists; system-dark first visit shows dark without flash.
4. Resize to 390px; no horizontal scroll; nav + footer readable.
5. Hover buttons/cards — lift + shadow; press — scale(0.97).
6. `prefers-reduced-motion: reduce` on — reveals/motion disabled instantly.
7. Keyboard: Tab shows cobalt focus rings; nav links focusable.

---

## Self-Review Checklist

Run after writing (before execution):

1. **Spec coverage:** tokens (T2), theme/FOUC (T3), primitives (T4), content (T5), motion (T6), assets (T7), each of the 12 sections (T8–13), composition (T14), E2E (T15), docs+QA (T16) — all spec sections mapped.
2. **Placeholder scan:** verify no "TBD"/"TODO"/"similar to Task N" remains.
3. **Type/name consistency:** `useTheme`, `ThemeProvider`, `useReveal`, `Icon`, `Button`, `Badge`, `Card`, `StepBadge`, `SectionHeading`, section component names, `site-content` export names must match across tasks.