import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ThemeProvider, useTheme } from "@/hooks/useTheme";
import { beforeEach, test, expect } from "vitest";

function Harness() {
  const { theme } = useTheme();
  return <div data-testid="theme">{theme}</div>;
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
});

test("defaults to light when no preference stored", () => {
  render(
    <ThemeProvider>
      <Harness />
      <ThemeToggle />
    </ThemeProvider>
  );
  expect(screen.getByTestId("theme")).toHaveTextContent("light");
});

test("toggle flips theme and persists to localStorage", () => {
  render(
    <ThemeProvider>
      <Harness />
      <ThemeToggle />
    </ThemeProvider>
  );
  fireEvent.click(screen.getByRole("button", { name: /toggle theme/i }));
  expect(screen.getByTestId("theme")).toHaveTextContent("dark");
  expect(localStorage.getItem("rise-theme")).toBe("dark");
  expect(document.documentElement.classList.contains("dark")).toBe(true);
});

test("restores persisted theme on mount", () => {
  localStorage.setItem("rise-theme", "dark");
  render(
    <ThemeProvider>
      <Harness />
    </ThemeProvider>
  );
  expect(screen.getByTestId("theme")).toHaveTextContent("dark");
});