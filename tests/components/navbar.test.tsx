import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getDictionary } from "@/lib/i18n";
import { Navbar } from "@/components/sections/Navbar";
import { InstallProvider } from "@/components/install/InstallProvider";

const replace = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }));

const renderNav = (locale: "en" | "fr") =>
  render(
    <InstallProvider>
      <Navbar t={getDictionary(locale)} locale={locale} />
    </InstallProvider>,
  );

describe("Navbar", () => {
  beforeEach(() => {
    replace.mockClear();
    document.cookie = "rise-lang=; max-age=0; path=/";
    document.documentElement.dataset.theme = "light";
    localStorage.clear();
  });

  it("shows translated links and the Get RISE button", () => {
    renderNav("fr");
    expect(screen.getByRole("link", { name: "Fonctionnalités" })).toHaveAttribute("href", "#features");
    expect(screen.getByRole("button", { name: "Installer RISE" })).toBeInTheDocument();
  });

  it("marks the current language", () => {
    renderNav("en");
    expect(screen.getByRole("button", { name: "EN" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "FR" })).toHaveAttribute("aria-pressed", "false");
  });

  it("switches language, remembers it and keeps the section anchor", async () => {
    window.location.hash = "#guide";
    renderNav("en");
    await userEvent.click(screen.getByRole("button", { name: "FR" }));
    expect(document.cookie).toContain("rise-lang=fr");
    expect(replace).toHaveBeenCalledWith("/fr#guide", { scroll: false });
    window.location.hash = "";
  });

  it("does not navigate when the current language is chosen again", async () => {
    renderNav("en");
    await userEvent.click(screen.getByRole("button", { name: "EN" }));
    expect(replace).not.toHaveBeenCalled();
    expect(document.cookie).toContain("rise-lang=en");
  });

  it("toggles night mode and remembers it", async () => {
    renderNav("en");
    await userEvent.click(screen.getByRole("button", { name: "Switch to night mode" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("rise-theme")).toBe("dark");
    expect(await screen.findByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });
});
