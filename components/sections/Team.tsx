"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { FacebookIcon, LinkedinIcon } from "@/components/visual/BrandIcons";
import { team, teamSection } from "@/lib/site-content";
import type { TeamMember } from "@/lib/types";

const tones = [
  "bg-primary-container text-on-primary",
  "bg-secondary-container text-on-secondary-container",
  "bg-tertiary-fixed text-tertiary",
  "bg-surface-container-highest text-primary-container",
];

const MARQUEE_SECONDS = 26;

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <Card className="flex h-full w-full flex-col overflow-hidden p-0">
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-space-sm ${tones[member.tone % tones.length]}`}
          >
            <span className="font-headline-lg text-headline-lg font-bold">{member.initials}</span>
            <span className="font-label-sm text-label-sm uppercase tracking-widest opacity-80">
              {member.role}
            </span>
          </div>
        )}
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 font-label-sm text-label-sm font-semibold text-white shadow-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          Online
        </span>
      </div>

      <div className="flex flex-col gap-2 p-space-lg">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
            {member.name}
          </h3>
          <p className="font-label-md text-label-md text-primary-container dark:text-primary-fixed font-bold uppercase tracking-wider">
            {member.role}
          </p>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
          {member.bio}
        </p>
      </div>

      <div className="mt-auto grid grid-cols-2 divide-x divide-outline-variant/40 border-t border-outline-variant/40">
        <a
          href={member.facebook}
          aria-label={`${member.name} on Facebook`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 font-label-sm text-label-sm font-bold text-[#1877f2] transition-colors hover:bg-[#1877f2]/10"
        >
          <FacebookIcon size={16} />
          <span className="uppercase tracking-wider">Facebook</span>
        </a>
        <a
          href={member.linkedin}
          aria-label={`${member.name} on LinkedIn`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 font-label-sm text-label-sm font-bold text-[#0a66c2] transition-colors hover:bg-[#0a66c2]/10"
        >
          <LinkedinIcon size={16} />
          <span className="uppercase tracking-wider">LinkedIn</span>
        </a>
      </div>
    </Card>
  );
}

function TeamMarquee() {
  const [paused, setPaused] = useState(false);
  const slides = [...team, ...team];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Team members carousel"
      className="flex w-full flex-col gap-space-lg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="overflow-hidden motion-reduce:overflow-x-auto motion-reduce:px-1 motion-reduce:pb-2 no-scrollbar">
        <div
          data-marquee
          className="flex w-max"
          style={{
            animation: `rise-marquee ${MARQUEE_SECONDS}s linear infinite`,
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          {slides.map((member, i) => (
            <div
              key={`${member.name}-${i}`}
              data-slide
              className="w-[clamp(220px,68vw,300px)] shrink-0 pr-space-lg"
            >
              <TeamCard member={member} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Team() {
  return (
    <section id="team" className="w-full py-20 lg:py-28">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-space-xl px-margin-mobile lg:px-margin">
        <SectionHeading eyebrow={teamSection.eyebrow} title={teamSection.title} />
        <Reveal>
          <TeamMarquee />
        </Reveal>
      </div>
    </section>
  );
}