import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cta } from "@/lib/site-content";

export function Cta() {
  return (
    <section id="get-started" className="w-full py-20 lg:py-28">
      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin">
        <Reveal>
          <div className="p-space-xl lg:p-20 rounded-3xl bg-inverse-surface text-inverse-on-surface relative overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="absolute -bottom-24 right-0 w-[520px] h-[520px] bg-primary-container/25 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 lg:col-span-7 flex flex-col items-start gap-space-md">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/10 backdrop-blur text-inverse-on-surface font-label-md uppercase font-bold tracking-wider">
                <Icon name="auto_awesome" size={16} />
                {cta.eyebrow}
              </span>
              <h2 className="font-headline-lg text-headline-lg leading-tight max-w-2xl">
                {cta.title}
              </h2>
              <p className="font-body-md text-body-md text-inverse-on-surface/70 max-w-xl">
                {cta.subcopy}
              </p>
              <div className="flex flex-wrap gap-space-sm pt-space-xs">
                <Button href="#contact" variant="primary" size="lg">
                  <Icon name="smartphone" size={18} className="text-on-primary" />
                  {cta.appStoreLabel}
                </Button>
                <Button href="#contact" variant="dark-inverse" size="lg">
                  <Icon name="play_arrow" size={18} />
                  {cta.playStoreLabel}
                </Button>
              </div>
            </div>

            <div className="relative z-10 lg:col-span-5 flex justify-center lg:justify-end">
              <div className="flex flex-col items-center gap-space-sm p-space-lg rounded-3xl bg-surface-container-lowest/10 backdrop-blur">
                <Icon name="qr_code" size={120} className="text-inverse-on-surface" />
                <span className="font-label-md text-label-md font-bold uppercase tracking-wider">
                  {cta.scanLabel}
                </span>
                <span className="font-body-sm text-body-sm text-inverse-on-surface/70">
                  {cta.scanHint}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}