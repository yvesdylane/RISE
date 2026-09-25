import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { features, featuresSection } from "@/lib/site-content";

const tileTones = [
  "bg-primary-container text-on-primary",
  "bg-secondary-fixed text-secondary",
  "bg-tertiary-fixed text-tertiary",
  "bg-primary-fixed text-primary-container",
  "bg-secondary-container text-on-secondary-container",
  "bg-tertiary-fixed-dim text-on-tertiary-fixed-variant",
];

export function Features() {
  return (
    <section id="features" className="w-full py-20 lg:py-28">
      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin flex flex-col gap-space-xl">
        <SectionHeading eyebrow={featuresSection.eyebrow} title={featuresSection.title} description={featuresSection.description} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 80} className="h-full">
              <Card className="p-space-lg h-full flex flex-col gap-space-sm">
                <span className={`w-12 h-12 rounded-2xl ${tileTones[i % tileTones.length]} flex items-center justify-center`}>
                  <Icon name={feature.icon} size={24} />
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
                  {feature.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant max-w-md">
                  {feature.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}