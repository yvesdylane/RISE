import { Reveal } from "@/components/ui/Reveal";
import { story } from "@/lib/site-content";

const avatars = ["bg-primary-container text-on-primary", "bg-secondary-container text-on-secondary-container", "bg-tertiary-fixed text-tertiary"];

export function Story() {
  return (
    <section
      id="story"
      className="relative w-full py-20 lg:py-32 overflow-hidden bg-gradient-to-b from-surface-container-low/50 to-surface dark:from-inverse-surface/20 dark:to-surface dark:bg-inverse-surface/5"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[380px] bg-primary-fixed/40 dark:bg-primary/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[960px] mx-auto px-margin-mobile lg:px-margin flex flex-col items-center gap-space-md text-center">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary font-label-md uppercase font-bold tracking-wider shadow-md">
            {story.eyebrow}
          </span>
        </Reveal>

        <Reveal delay={80}>
          <blockquote className="font-display text-display text-on-surface dark:text-inverse-on-surface tracking-tight leading-tight max-w-4xl">
            {story.quote}
          </blockquote>
        </Reveal>

        <Reveal delay={160}>
          <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-outline-variant max-w-3xl">
            {story.mention}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="flex flex-col items-center gap-space-sm pt-space-sm">
            <div className="flex -space-x-2">
              {story.avatars.map((initial, i) => (
                <span
                  key={initial}
                  className={`w-10 h-10 rounded-full ${avatars[i % avatars.length]} flex items-center justify-center text-sm font-bold border-2 border-surface dark:border-surface`}
                >
                  {initial}
                </span>
              ))}
            </div>
            <div className="font-label-md text-label-md text-on-surface dark:text-inverse-on-surface font-bold">
              {story.collective}
            </div>
            <div className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
              {story.locations}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}