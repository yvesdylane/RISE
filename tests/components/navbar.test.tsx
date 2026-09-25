import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/hooks/useTheme";
import { Navbar } from "@/components/sections/Navbar";
import { navLinks } from "@/lib/site-content";
import { test, expect } from "vitest";

function renderNav() {
  return render(
    <ThemeProvider>
      <Navbar />
    </ThemeProvider>
  );
}

test("renders all nav links", () => {
  renderNav();
  for (const link of navLinks) {
    expect(screen.getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
  }
});

test("renders theme toggle and Get Started CTA", () => {
  renderNav();
  expect(screen.getByRole("button", { name: "Toggle theme" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /get started/i })).toBeInTheDocument();
});