import { render, screen } from "@testing-library/react";
import { Team } from "@/components/sections/Team";
import { Cta } from "@/components/sections/Cta";
import { Footer } from "@/components/sections/Footer";
import { team, cta, footer } from "@/lib/site-content";
import { test, expect } from "vitest";

test("team shows heading and all four members with roles", () => {
  render(<Team />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Meet the Minds Behind RISE");
  for (const member of team) {
    expect(screen.getAllByText(member.name).length).toBeGreaterThan(0);
    expect(screen.getAllByText(member.role).length).toBeGreaterThan(0);
    expect(screen.getAllByText(member.initials).length).toBeGreaterThan(0);
  }
});

test("cta shows headline, store links and scan hint", () => {
  render(<Cta />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Join RISE today and unlock your nexus.");
  expect(screen.getByRole("link", { name: /download on the app store/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /get it on google play/i })).toBeInTheDocument();
  expect(screen.getByText(cta.scanHint)).toBeInTheDocument();
});

test("footer shows brand description, emails and legal links", () => {
  render(<Footer />);
  expect(screen.getByText(footer.description)).toBeInTheDocument();
  expect(screen.getByText(footer.contact.email)).toBeInTheDocument();
  expect(screen.getByText(footer.contact.communityEmail)).toBeInTheDocument();
  expect(screen.getByText(footer.copyright)).toBeInTheDocument();
});