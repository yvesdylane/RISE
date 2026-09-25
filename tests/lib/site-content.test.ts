import { playbook, journey, features, audience, problemSilos, team, navLinks } from "@/lib/site-content";
import { test, expect } from "vitest";

test("all lists have their designed lengths", () => {
  expect(playbook).toHaveLength(7);
  expect(journey).toHaveLength(6);
  expect(features).toHaveLength(9);
  expect(audience).toHaveLength(4);
  expect(problemSilos).toHaveLength(4);
  expect(team).toHaveLength(4);
});

test("every content string is non-empty", () => {
  for (const list of [playbook, journey, features, audience, problemSilos, team]) {
    for (const item of list) {
      for (const value of Object.values(item)) {
        if (typeof value === "string") expect(value.trim().length).toBeGreaterThan(0);
      }
    }
  }
});

test("all nav links reference section anchors", () => {
  expect(navLinks).toHaveLength(8);
  for (const link of navLinks) {
    expect(link.href.startsWith("#")).toBe(true);
  }
});