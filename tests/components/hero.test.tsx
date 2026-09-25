import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/sections/Hero";
import { test, expect } from "vitest";

test("hero renders headline, store buttons and social proof", () => {
  render(<Hero />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Every connection is an opportunity.");
  expect(screen.getByRole("link", { name: /download on the app store/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /get it on google play/i })).toBeInTheDocument();
  expect(screen.getByText("Joined by builders from Lagos, Nairobi, Kigali & Accra")).toBeInTheDocument();
});

test("hero shows avatar initials and floating badges", () => {
  render(<Hero />);
  expect(screen.getByText("KO")).toBeInTheDocument();
  expect(screen.getByText("AM")).toBeInTheDocument();
  expect(screen.getByText("ZA")).toBeInTheDocument();
  expect(screen.getByText("Clan: AfroTech Creatives")).toBeInTheDocument();
  expect(screen.getByText("New Match Found")).toBeInTheDocument();
});

test("hero includes the app preview mockup", () => {
  render(<Hero />);
  expect(screen.getByTestId("app-preview")).toBeInTheDocument();
});