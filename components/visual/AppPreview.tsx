import { Icon } from "@/components/ui/Icon";

interface AppPreviewProps {
  className?: string;
}

export function AppPreview({ className = "" }: AppPreviewProps) {
  return (
    <div
      data-testid="app-preview"
      aria-hidden="true"
      className={`relative w-full max-w-[560px] aspect-[1.79/1] rounded-3xl p-3 bg-surface-container dark:bg-surface-container-high shadow-[0_24px_48px_-12px_rgba(15,23,42,0.12)] ${className}`}
    >
      <div className="w-full h-full rounded-2xl bg-surface-container-lowest dark:bg-surface-container overflow-hidden flex flex-col">
        <div className="h-9 shrink-0 bg-gradient-to-r from-primary-container to-primary rounded-b-2xl px-3 flex items-center justify-between">
          <span className="font-headline-sm text-headline-sm text-on-primary tracking-tight font-bold">rise</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur px-2 py-0.5 font-label-sm text-label-sm text-on-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>
        </div>

        <div className="flex-1 min-h-0 px-3 pt-2 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-[11px] font-bold shrink-0">
              AC
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-label-md text-label-md text-on-surface font-bold truncate">
                AfroTech Creatives
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                42k+ Talents · 12 min
              </span>
            </div>
          </div>

          <div className="h-16 rounded-xl bg-gradient-to-br from-primary-fixed to-primary-container relative overflow-hidden shrink-0">
            <span className="absolute bottom-1.5 left-2 font-label-md text-label-md text-on-primary-container font-semibold">
              Pitch night is here ✨
            </span>
          </div>

          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed line-clamp-2">
            Co-founders, mentors & builders — join the live room to meet your future
            team. Lagos → Nairobi → Kigali, in real time.
          </p>

          <div className="flex items-center gap-5 text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm">
              <Icon name="favorite" filled size={16} className="text-error" /> 2.4k
            </span>
            <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm">
              <Icon name="chat_bubble_outline" size={16} /> 318
            </span>
            <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm">
              <Icon name="ios_share" size={16} /> 96
            </span>
          </div>
        </div>

        <div className="h-8 shrink-0 flex items-center justify-around px-4 text-on-surface-variant border-t border-outline-variant/60">
          <Icon name="home" filled size={16} className="text-primary-container" />
          <Icon name="explore" size={16} />
          <Icon name="add_circle" filled size={16} />
          <Icon name="forum" size={16} />
          <Icon name="person" size={16} />
        </div>
      </div>
    </div>
  );
}