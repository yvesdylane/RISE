import type { ReactNode } from "react";

export type BadgeTone = "primary" | "secondary" | "tertiary" | "error" | "outline" | "fixed";
export type BadgeDot = "live" | "online";

const toneClasses: Record<BadgeTone, string> = {
  primary: "bg-primary-container text-on-primary",
  secondary: "bg-secondary-container text-on-secondary-container",
  tertiary: "bg-tertiary-fixed text-tertiary",
  error: "bg-error-container text-on-error-container",
  outline: "bg-surface-container-highest text-on-surface-variant dark:text-outline-variant",
  fixed: "bg-primary-fixed text-on-primary-fixed-variant",
};

const dotClasses: Record<BadgeDot, string> = {
  live: "bg-emerald-500 animate-ping",
  online: "bg-primary animate-pulse",
};

interface BadgeProps {
  dot?: BadgeDot;
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ dot, tone = "primary", className = "", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label-sm text-label-sm ${toneClasses[tone]} ${className}`}
    >
      {dot ? <span data-testid="badge-dot" className={`w-2 h-2 rounded-full ${dotClasses[dot]}`} /> : null}
      {children}
    </span>
  );
}