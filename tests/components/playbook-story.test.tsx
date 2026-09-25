import { render, screen } from "@testing-library/react";
import { Playbook } from "@/components/sections/Playbook";
import { Story } from "@/components/sections/Story";
import { MissionVision } from "@/components/sections/MissionVision";
import { playbook, story, missionVision } from "@/lib/site-content";
import { test, expect } from "vitest";

test("playbook shows heading and seven steps", () => {
  render(<Playbook />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Seven simple steps to unleash your nexus.");
  for (const step of playbook) {
    expect(screen.getByText(step.title)).toBeInTheDocument();
  }
});

test("story shows quote and founding collective", () => {
  render(<Story />);
  expect(screen.getByText(story.quote)).toBeInTheDocument();
  expect(screen.getByText(story.collective)).toBeInTheDocument();
  for (const a of story.avatars) {
    expect(screen.getByText(a)).toBeInTheDocument();
  }
});

test("mission and vision are both rendered", () => {
  render(<MissionVision />);
  for (const mv of missionVision) {
    expect(screen.getByText(mv.category)).toBeInTheDocument();
    expect(screen.getByText(mv.description)).toBeInTheDocument();
  }
});