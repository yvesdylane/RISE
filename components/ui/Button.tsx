import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "dark" | "light" | "dark-inverse";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-container text-on-primary hover:opacity-95 shadow-[0_8px_24px_-4px_rgba(37,99,235,0.4)]",
  secondary:
    "bg-on-surface text-surface hover:bg-on-surface-variant shadow-md dark:bg-surface-container-lowest dark:text-on-surface",
  ghost: "text-on-surface-variant hover:text-primary-container",
  dark: "bg-inverse-surface text-inverse-on-surface hover:bg-on-surface shadow-l2",
  light: "bg-white text-on-surface hover:bg-surface-bright shadow-md",
  "dark-inverse":
    "bg-surface-container-lowest/15 text-inverse-on-surface backdrop-blur hover:bg-surface-container-lowest/25 shadow-md",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-space-md py-2 font-label-sm text-label-sm",
  md: "px-6 py-3 font-label-md text-label-md",
  lg: "px-6 py-3.5 font-label-md text-label-md",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface LinkProps extends CommonProps {
  href: string;
  onClick?: () => void;
}

interface ButtonProps extends CommonProps {
  href?: undefined;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-container";

export function Button(props: LinkProps | ButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (props.href) {
    return (
      <a href={props.href} onClick={props.onClick} className={classes}>
        {children}
      </a>
    );
  }
  const { type = "button", disabled = false } = props as ButtonProps;
  return (
    <button type={type} disabled={disabled} onClick={props.onClick} className={classes}>
      {children}
    </button>
  );
}