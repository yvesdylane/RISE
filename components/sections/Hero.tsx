import { HeroIllustration } from "@/components/visual/HeroIllustration";
import { AppPreview } from "@/components/visual/AppPreview";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { hero } from "@/lib/site-content";

const avatarTones = [
  "bg-primary-container text-on-primary",
  "bg-secondary-container text-on-secondary-container",
  "bg-tertiary-fixed text-tertiary",
];

export function Hero() {
  return (
    <section id="hero" className="relative w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin pt-24 pb-24 lg:pt-28 lg:pb-32 overflow-hidden">
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-primary-fixed/30 dark:bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center relative z-10">
        <div className="lg:col-span-6 flex flex-col items-start gap-space-md">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-container text-on-primary font-label-md text-label-md uppercase font-bold tracking-wider shadow-[0_8px_24px_-4px_rgba(37,99,235,0.35)]">
              <Icon name="auto_awesome" size={16} />
              {hero.eyebrow}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display text-display text-on-surface dark:text-inverse-on-surface tracking-tight leading-tight">
              {hero.title}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-outline-variant max-w-xl">
              {hero.subcopy}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs w-full sm:w-auto">
              <Button href="#get-started" variant="primary" size="md" className="group">
                <Icon name="smartphone" size={18} className="text-on-primary" />
                {hero.appStoreLabel}
              </Button>
              <Button href="#get-started" variant="secondary" size="md">
                <Icon name="play_arrow" size={18} />
                {hero.playStoreLabel}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <a
              href="#problem"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-on-surface-variant dark:text-outline-variant hover:text-primary-container font-label-md text-label-md transition-colors"
            >
              {hero.exploreLabel}
              <Icon name="arrow_downward" size={18} />
            </a>
          </Reveal>

          <Reveal delay={400}>
            <div className="flex flex-col gap-space-xs pt-space-xs">
              <div className="flex items-center gap-space-sm">
                <div className="flex -space-x-2">
                  {hero.stats.map((s, i) => (
                    <span
                      key={s.code}
                      className={`w-9 h-9 rounded-full ${avatarTones[i % avatarTones.length]} flex items-center justify-center text-sm font-bold border-2 border-surface-container-lowest ring-1 ring-outline-variant/40`}
                    >
                      {s.code}
                    </span>
                  ))}
                </div>
                <span className="font-label-md text-label-md text-on-surface dark:text-inverse-on-surface font-bold">
                  {hero.statPrefix}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
                {hero.socialProof}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6 relative flex justify-center items-center">
          <Reveal delay={200} className="w-full">
            <div className="relative w-full max-w-[520px] mx-auto">
              <div className="absolute inset-0 scale-105 opacity-70 hidden sm:block pointer-events-none">
                <HeroIllustration className="w-full h-full" />
              </div>

              <div className="relative animate-float">
                <AppPreview />
              </div>

              <div className="absolute -top-4 -left-2 sm:left-4 px-3.5 py-2 rounded-full bg-surface-container-lowest/95 dark:bg-inverse-surface/95 backdrop-blur-md shadow-lg flex items-center gap-2 animate-bounce [animation-duration:3s]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-label-md text-label-md text-on-surface font-semibold">
                  Clan: AfroTech Creatives
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">42k+ Talents</span>
              </div>

              <div className="absolute bottom-6 -right-2 sm:-right-6 px-3.5 py-2 rounded-full bg-primary-container text-on-primary shadow-xl flex items-center gap-1.5 animate-float-delayed">
                <Icon name="auto_awesome" filled size={16} />
                <span className="font-label-md text-label-md font-semibold">New Match Found</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}