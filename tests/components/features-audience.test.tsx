import { render, screen } from "@testing-library/react";
import { Features } from "@/components/sections/Features";
import { Audience } from "@/components/sections/Audience";
import { features, audience } from "@/lib/site-content";
import { test, expect } from "vitest";

test("features section shows heading and all nine feature cards", () => {
  render(<Features />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
    "Engineered for your entire creative lifecycle."
  );
  for (const feature of features) {
    expect(screen.getByText(feature.title)).toBeInTheDocument();
  }
});

test("audience section shows four segments with hashtag chips", () => {
  render(<Audience />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
    "Built for those who build the future."
  );
  for (const segment of audience) {
    expect(screen.getByText(segment.title)).toBeInTheDocument();
    for (const tag of segment.tags) {
      expect(screen.getByText(`#${tag}`)).toBeInTheDocument();
    }
  }
});