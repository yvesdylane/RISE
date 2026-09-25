import { render, screen } from "@testing-library/react";
import { Problem } from "@/components/sections/Problem";
import { Journey } from "@/components/sections/Journey";
import { problemSilos, journey } from "@/lib/site-content";
import { test, expect } from "vitest";

test("problem section shows heading and all four silos", () => {
  render(<Problem />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Too many apps, zero synergy.");
  for (const silo of problemSilos) {
    expect(screen.getByText(silo.title)).toBeInTheDocument();
    expect(screen.getByText(silo.body)).toBeInTheDocument();
  }
});

test("journey section shows six numbered steps", () => {
  render(<Journey />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("One Platform, Endless Possibilities");
  for (const step of journey) {
    expect(screen.getByText(step.step)).toBeInTheDocument();
    expect(screen.getByText(step.title)).toBeInTheDocument();
  }
});