import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { problemSilos } from "@/lib/site-content";

const tileTones = [
  "bg-primary-container text-on-primary",
  "bg-secondary-container text-on-secondary-container",
  "bg-tertiary-fixed text-tertiary",
  "bg-primary-fixed text-primary-container",
];

export function Problem() {
  return (
    <section id="problem" className="w-full py-20 lg:py-28 bg-surface-container-low/50 dark:bg-inverse-surface/20">
      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin flex flex-col gap-space-xl">
        <SectionHeading
          eyebrow="The Fragmentation Dilemma"
          title="Too many apps, zero synergy."
          description="Today, creators and founders juggle separate apps for chatting, building communities, pitching businesses, and selling goods. Disconnected networks mean lost momentum, isolated talent, and missed funding opportunities."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {problemSilos.map((silo, i) => (
            <Reveal key={silo.title} delay={i * 80} className="h-full">
              <Card className="p-space-lg h-full flex flex-col gap-space-sm">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant dark:text-outline-variant font-label-sm text-[10px] uppercase w-fit">
                  {silo.tag}
                </span>
                <span className={`w-12 h-12 rounded-2xl ${tileTones[i % tileTones.length]} flex items-center justify-center`}>
                  <Icon name={silo.icon} size={24} />
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface">
                  {silo.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
                  {silo.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}