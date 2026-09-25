import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { missionVision } from "@/lib/site-content";

const tones = [
  "bg-primary-container text-on-primary",
  "bg-secondary-container text-on-secondary-container",
];

const icons = ["flag", "visibility"];

export function MissionVision() {
  return (
    <section id="mission-vision" className="w-full py-20 lg:py-28 bg-surface-container-low/50 dark:bg-inverse-surface/20">
      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
          {missionVision.map((mv, i) => (
            <Reveal key={mv.category} delay={i * 80} className="h-full">
              <Card className="p-space-xl h-full flex flex-col gap-space-sm">
                <span className={`w-12 h-12 rounded-full ${tones[i % tones.length]} flex items-center justify-center`}>
                  <Icon name={icons[i % icons.length]} size={24} />
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface text-primary-container dark:text-primary-fixed uppercase tracking-wider font-bold">
                  {mv.category}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant">
                  {mv.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}