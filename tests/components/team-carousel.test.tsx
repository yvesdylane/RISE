import { render, screen, fireEvent, within } from "@testing-library/react";
import { Team, TeamCard } from "@/components/sections/Team";
import { team } from "@/lib/site-content";
import type { TeamMember } from "@/lib/types";
import { test, expect } from "vitest";

const region = () => screen.getByRole("region", { name: "Team members carousel" });
const track = (container: HTMLElement) => container.querySelector("[data-marquee]") as HTMLElement;

test("renders all members with roles inside the carousel region", () => {
  render(<Team />);
  for (const member of team) {
    expect(within(region()).getAllByText(member.name).length).toBeGreaterThan(0);
    expect(within(region()).getAllByText(member.role).length).toBeGreaterThan(0);
  }
});

test("every member links to Facebook and LinkedIn with accessible names", () => {
  render(<Team />);
  for (const member of team) {
    const fbLink = within(region()).getAllByRole("link", { name: `${member.name} on Facebook` })[0];
    expect(fbLink).toHaveAttribute("href", member.facebook);
    const inLink = within(region()).getAllByRole("link", { name: `${member.name} on LinkedIn` })[0];
    expect(inLink).toHaveAttribute("href", member.linkedin);
  }
});

test("shows the big initials portrait fallback when no photo is set", () => {
  render(<Team />);
  for (const member of team) {
    expect(within(region()).getAllByText(member.initials).length).toBeGreaterThan(0);
  }
  expect(document.querySelector("img")).toBeNull();
});

test("TeamCard renders a portrait photo when provided", () => {
  const member: TeamMember = {
    name: "Test Person",
    role: "Tester",
    bio: "Does tests",
    initials: "TP",
    tone: 0,
    facebook: "#",
    linkedin: "#",
    photo: "https://example.com/test-person.jpg",
  };
  render(<TeamCard member={member} />);
  const img = screen.getByRole("img", { name: member.name });
  expect(img).toHaveAttribute("src", member.photo);
});

test("TrackCard renders a portrait-shaped image area", () => {
  render(<Team />);
  const imageAreas = region().querySelectorAll(".aspect-\\[3\\/4\\]");
  expect(imageAreas.length).toBeGreaterThan(0);
});

test("duplicates members so the marquee loops seamlessly", () => {
  const { container } = render(<Team />);
  expect(track(container)).not.toBeNull();
  expect(track(container).querySelectorAll("[data-slide]").length).toBe(team.length * 2);
});

test("animates continuously with the rise-marquee keyframes", () => {
  const { container } = render(<Team />);
  expect(track(container).style.animation).toContain("rise-marquee");
});

test("pauses on hover and resumes when the pointer leaves", () => {
  const { container } = render(<Team />);
  fireEvent.mouseEnter(region());
  expect(track(container).style.animationPlayState).toBe("paused");
  fireEvent.mouseLeave(region());
  expect(track(container).style.animationPlayState).toBe("running");
});

test("pauses while a social link is focused and resumes on blur", () => {
  const { container } = render(<Team />);
  const link = within(region()).getAllByRole("link", { name: `${team[0].name} on Facebook` })[0];
  fireEvent.focus(link);
  expect(track(container).style.animationPlayState).toBe("paused");
  fireEvent.blur(link);
  expect(track(container).style.animationPlayState).toBe("running");
});