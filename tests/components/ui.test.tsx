import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Card } from "@/components/ui/Card";
import { StepBadge } from "@/components/ui/StepBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { test, expect } from "vitest";

test("Button renders anchor when href given", () => {
  render(
    <Button href="/#hero" variant="primary">
      Get Started
    </Button>
  );
  const el = screen.getByRole("link", { name: "Get Started" });
  expect(el.tagName).toBe("A");
  expect(el.className).toContain("rounded-full");
});

test("Button renders button element otherwise", () => {
  render(<Button variant="ghost">Explore</Button>);
  expect(screen.getByRole("button", { name: "Explore" }).tagName).toBe("BUTTON");
});

test("Button secondary variant applies dark surface classes", () => {
  render(<Button variant="secondary">Download</Button>);
  expect(screen.getByRole("button", { name: "Download" }).className).toContain("bg-on-surface");
});

test("Badge renders live dot", () => {
  render(<Badge dot="live">Live</Badge>);
  expect(screen.getByText("Live")).toBeInTheDocument();
  expect(screen.getByTestId("badge-dot")).toBeInTheDocument();
});

test("Badge omits dot by default", () => {
  render(<Badge>Clan</Badge>);
  expect(screen.queryByTestId("badge-dot")).not.toBeInTheDocument();
});

test("Icon renders an SVG with aria-hidden", () => {
  render(<Icon name="favorite" />);
  const svg = document.querySelector("svg");
  expect(svg).toBeInTheDocument();
  expect(svg).toHaveAttribute("aria-hidden", "true");
});

test("Card defaults to rounded-2xl and liftable", () => {
  render(<Card>Hello</Card>);
  const el = screen.getByText("Hello");
  expect(el.className).toContain("rounded-2xl");
  expect(el.className).toContain("hover:-translate-y-1");
});

test("StepBadge renders its step number", () => {
  render(<StepBadge step="01" tone={2} />);
  expect(screen.getByText("01")).toBeInTheDocument();
});

test("SectionHeading renders eyebrow, title and description", () => {
  render(
    <SectionHeading eyebrow="Problem" title="Too many apps." description="Zero synergy." />
  );
  expect(screen.getByText("Problem")).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Too many apps.");
  expect(screen.getByText("Zero synergy.")).toBeInTheDocument();
});