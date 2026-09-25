import { render, screen, act, waitFor } from "@testing-library/react";
import { Reveal } from "@/components/ui/Reveal";
import { test, expect, vi, beforeEach } from "vitest";

type IOEntry = { isIntersecting: boolean };

beforeEach(() => {
  vi.unstubAllGlobals();
});

test("renders its children", () => {
  render(
    <Reveal>
      <p>Hello world</p>
    </Reveal>
  );
  expect(screen.getByText("Hello world")).toBeInTheDocument();
});

test("reveals instantly when IntersectionObserver is unavailable", async () => {
  render(
    <Reveal>
      <p>Instant</p>
    </Reveal>
  );
  const el = screen.getByText("Instant").parentElement!;
  await waitFor(() => expect(el.className).toContain("opacity-100"));
});

test("starts hidden and reveals when it intersects", () => {
  const captured: { current: ((entries: IOEntry[]) => void) | null } = { current: null };
  class MockIO {
    constructor(cb: (entries: IOEntry[]) => void) {
      captured.current = cb;
    }
    observe() {}
    disconnect() {}
    unobserve() {}
  }
  vi.stubGlobal("IntersectionObserver", MockIO);

  const { container } = render(
    <Reveal>
      <p>Later</p>
    </Reveal>
  );
  const el = container.querySelector("div")!;
  expect(el.className).toContain("opacity-0");

  act(() => {
    captured.current?.([{ isIntersecting: true }]);
  });
  expect(el.className).toContain("opacity-100");
});