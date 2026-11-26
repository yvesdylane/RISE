import { describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getDictionary } from "@/lib/i18n";
import { InstallProvider } from "@/components/install/InstallProvider";
import { InstallSheet } from "@/components/install/InstallSheet";
import { GetRiseButton } from "@/components/install/GetRiseButton";

const t = getDictionary("en");
const renderInstall = () =>
  render(
    <InstallProvider>
      <GetRiseButton label={t.getRise} />
      <InstallSheet t={t.install} />
    </InstallProvider>,
  );

describe("Get RISE install", () => {
  it("shows the manual guide when the browser has no install prompt", async () => {
    renderInstall();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Get RISE" }));
    expect(screen.getByRole("dialog", { name: "Add RISE to your phone" })).toBeInTheDocument();
    expect(screen.getByText("Add to Home Screen")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Got it" })).toHaveFocus();
  });

  it("closes the guide with the button or Escape", async () => {
    renderInstall();
    await userEvent.click(screen.getByRole("button", { name: "Get RISE" }));
    await userEvent.click(screen.getByRole("button", { name: "Got it" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Get RISE" }));
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("uses the native install prompt when the browser offers one", async () => {
    renderInstall();
    const prompt = vi.fn().mockResolvedValue(undefined);
    const event = Object.assign(new Event("beforeinstallprompt", { cancelable: true }), {
      prompt,
      userChoice: Promise.resolve({ outcome: "accepted" }),
    });
    act(() => {
      window.dispatchEvent(event);
    });
    expect(event.defaultPrevented).toBe(true);
    await userEvent.click(screen.getByRole("button", { name: "Get RISE" }));
    expect(prompt).toHaveBeenCalledOnce();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
