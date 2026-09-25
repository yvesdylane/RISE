const tones = [
  "bg-primary-container text-on-primary",
  "bg-secondary-container text-on-secondary-container",
  "bg-tertiary-fixed text-tertiary",
  "bg-primary-fixed text-primary-container",
  "bg-secondary-fixed text-secondary",
];

interface StepBadgeProps {
  step: string;
  tone?: number;
  className?: string;
}

export function StepBadge({ step, tone = 0, className = "" }: StepBadgeProps) {
  return (
    <span
      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${tones[tone % tones.length]} ${className}`}
    >
      {step}
    </span>
  );
}