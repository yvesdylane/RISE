import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { journey, journeySection } from "@/lib/site-content";

export function Journey() {
  return (
    <section id="solution" className="w-full py-20 lg:py-28">
      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin">
        <div className="p-space-xl lg:p-20 rounded-3xl bg-inverse-surface text-inverse-on-surface relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-container/20 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col items-start gap-space-md mb-space-xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/10 backdrop-blur text-inverse-on-surface font-label-md text-label-md uppercase font-bold tracking-wider">
              <Icon name="radar" size={16} />
              {journeySection.eyebrow}
            </span>
            <h2 className="font-headline-lg text-headline-lg text-inverse-on-surface leading-tight max-w-2xl">
              {journeySection.title}
            </h2>
            <p className="font-body-md text-body-md text-inverse-on-surface/70 max-w-xl">
              {journeySection.description}
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-space-md">
            {journey.map((step, i) => (
              <Reveal key={step.title} delay={i * 60}>
                <div className="flex flex-col gap-space-sm h-full">
                  <span className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm bg-primary-container text-on-primary shadow-lg">
                    {step.step}
                  </span>
                  <Icon name={step.icon} size={26} className="text-inverse-on-surface/80" />
                  <h3 className="font-label-md text-label-md uppercase tracking-wider font-bold text-inverse-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-inverse-on-surface/70">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}