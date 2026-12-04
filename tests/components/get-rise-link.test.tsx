import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GetRiseLink } from "@/components/ui/GetRiseLink";

describe("GetRiseLink", () => {
  it("opens the install page of the RISE web app by default", () => {
    render(<GetRiseLink label="Get RISE" />);
    expect(screen.getByRole("link", { name: "Get RISE" })).toHaveAttribute("href", "https://rise-social-nexus.vercel.app/install");
  });

  it("accepts another address", () => {
    render(<GetRiseLink label="Get RISE" href="https://app.example.com" />);
    expect(screen.getByRole("link", { name: "Get RISE" })).toHaveAttribute("href", "https://app.example.com");
  });
});
