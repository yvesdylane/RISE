import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GetRiseLink } from "@/components/ui/GetRiseLink";

describe("GetRiseLink", () => {
  it("opens the RISE web app when its address is set", () => {
    render(<GetRiseLink label="Get RISE" href="https://app.example.com" />);
    expect(screen.getByRole("link", { name: "Get RISE" })).toHaveAttribute("href", "https://app.example.com");
  });

  it("falls back to the download section when no address is configured", () => {
    render(<GetRiseLink label="Get RISE" href={null} />);
    expect(screen.getByRole("link", { name: "Get RISE" })).toHaveAttribute("href", "#download");
  });
});
