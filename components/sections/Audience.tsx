import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { audience, audienceSection } from "@/lib/site-content";

const tileTones = [
  "bg-primary-container text-on-primary",
  "bg-secondary-fixed text-secondary",
  "bg-tertiary-fixed text-tertiary",
  "bg-primary-fixed text-primary-container",
];

const chipTones = [
  "text-primary-container bg-primary-fixed",
  "text-secondary bg-secondary-fixed",
  "text-tertiary bg-tertiary-fixed",
  "text-on-surface bg-surface-container-high",
];

export function Audience() {
  return (
    <section
      id="who-its-for"
      className="w-full py-20 lg:py-28 bg-surface-container-low/50 dark:bg-inverse-surface/20"
    >
      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin flex flex-col gap-space-xl">
        <SectionHeading eyebrow={audienceSection.eyebrow} title={audienceSection.title} description={audienceSection.description} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
          {audience.map((segment, i) => (
            <Reveal key={segment.title} delay={(i % 2) * 80} className="h-full">
              <Card className="p-space-lg h-full flex flex-col gap-space-sm">
                <span className={`w-12 h-12 rounded-2xl ${tileTones[i % tileTones.length]} flex items-center justify-center`}>
                  <Icon name={segment.icon} size={24} />
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
                  {segment.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant max-w-lg">
                  {segment.body}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-auto pt-space-sm">
                  {segment.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-1 rounded-full font-label-md text-label-md ${chipTones[i % chipTones.length]}`}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}