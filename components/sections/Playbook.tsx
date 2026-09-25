import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { playbook, playbookSection } from "@/lib/site-content";
import type { PlaybookStep } from "@/lib/types";

const tones = [
  "bg-primary-container text-on-primary",
  "bg-secondary-container text-on-secondary-container",
  "bg-tertiary-fixed text-tertiary",
  "bg-primary-fixed text-primary-container",
  "bg-secondary-fixed text-secondary",
  "bg-tertiary-container text-on-tertiary-container",
  "bg-surface-container-high text-on-surface",
];

export function Playbook() {
  return (
    <section id="playbook" className="w-full py-20 lg:py-28">
      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin flex flex-col items-center gap-space-xl text-center">
        <div className="flex flex-col gap-space-sm items-center max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label-md uppercase font-bold tracking-wider shadow-md">
            {playbookSection.eyebrow}
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-inverse-on-surface leading-tight">
            {playbookSection.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg w-full">
          {playbook.map((step, i) => (
            <Reveal key={step.title} delay={i * 60} className="h-full">
              <PlaybookCard step={step} index={i} tone={tones[i % tones.length]} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlaybookCard({ step, index, tone }: { step: PlaybookStep; index: number; tone: string }) {
  return (
    <div className="p-space-lg rounded-3xl bg-surface-container-lowest dark:bg-surface-container shadow-l1 hover:shadow-l3 transition-shadow h-full flex flex-col items-start gap-space-sm border border-outline-variant/40">
      <span className={`w-12 h-12 rounded-2xl ${tone} flex items-center justify-center`}>
        <Icon name={step.icon} size={24} />
      </span>
      <p className="font-headline-md text-headline-md text-primary-container dark:text-primary-fixed font-bold leading-none pt-space-xs">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface text-left">
        {step.title}
      </h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant text-left">
        {step.body}
      </p>
    </div>
  );
}