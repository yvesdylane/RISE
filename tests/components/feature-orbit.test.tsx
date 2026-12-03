import { beforeAll, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getDictionary } from "@/lib/i18n";
import { FeatureOrbit, orbitGeometry, placeNode } from "@/components/sections/FeatureOrbit";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

describe("orbit geometry", () => {
  it("puts the active item to the right of the centre on desktop", () => {
    const g = orbitGeometry(1440, 900);
    expect(g.cx).toBeLessThan(0);
    const p = placeNode(3, 3, g);
    expect(p.x).toBeCloseTo(g.cx + g.R);
    expect(p.y).toBeCloseTo(450);
    expect(p.scale).toBeCloseTo(1.55);
  });

  it("puts the active item on top of the arc on phones", () => {
    const g = orbitGeometry(390, 800);
    const p = placeNode(0, 0, g);
    expect(p.x).toBeCloseTo(195);
    expect(p.y).toBeCloseTo(g.cy - g.R);
  });

  it("shrinks and hides items far from the active one", () => {
    const g = orbitGeometry(1440, 900);
    expect(placeNode(1, 0, g).scale).toBeCloseTo(1);
    expect(placeNode(2, 0, g).opacity).toBe(1);
    expect(placeNode(6, 0, g).opacity).toBe(0);
  });
});

describe("FeatureOrbit", () => {
  const t = getDictionary("fr");

  it("renders the nine features and starts on the first", () => {
    render(<FeatureOrbit t={t.features} mock={t.mock} />);
    const nodes = screen.getAllByRole("button", { current: true });
    expect(nodes).toHaveLength(1);
    expect(nodes[0]).toHaveAccessibleName("Réseau social");
    expect(screen.getByRole("heading", { level: 3, name: "Réseau social" })).toBeInTheDocument();
    expect(screen.getByText("Pour vous")).toBeInTheDocument();
    expect(screen.getByText("1 / 9")).toBeInTheDocument();
    for (const item of t.features.items) expect(screen.getByRole("button", { name: item.title })).toBeInTheDocument();
  });

  it("scrolls the page to turn the wheel", async () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(<FeatureOrbit t={t.features} mock={t.mock} />);
    await userEvent.click(screen.getByRole("button", { name: "Fonctionnalité suivante" }));
    await userEvent.click(screen.getByRole("button", { name: "Boutique et certification" }));
    expect(scrollTo).toHaveBeenCalledTimes(2);
    scrollTo.mockRestore();
  });
});
