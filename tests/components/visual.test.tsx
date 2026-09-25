import { render } from "@testing-library/react";
import { Logo } from "@/components/visual/Logo";
import { HeroIllustration } from "@/components/visual/HeroIllustration";
import { AppPreview } from "@/components/visual/AppPreview";
import { test, expect } from "vitest";

test("Logo renders an aria-hidden SVG wordmark containing RISE", () => {
  const { container } = render(<Logo />);
  const svg = container.querySelector("svg");
  expect(svg).toHaveAttribute("aria-hidden", "true");
  expect(svg?.textContent).toContain("RISE");
});

test("HeroIllustration renders decorative SVG", () => {
  const { container } = render(<HeroIllustration />);
  const svg = container.querySelector("svg");
  expect(svg).toHaveAttribute("aria-hidden", "true");
  expect(svg?.getAttribute("viewBox")).toBeTruthy();
});

test("AppPreview renders device mockup", () => {
  const { container } = render(<AppPreview />);
  expect(container.querySelector('[data-testid="app-preview"]')).toBeInTheDocument();
});