import type { ReactNode } from "react";

interface CardProps {
  radius?: "2xl" | "3xl";
  lift?: boolean;
  className?: string;
  children: ReactNode;
}

export function Card({ radius = "2xl", lift = true, className = "", children }: CardProps) {
  const radiusClass = radius === "3xl" ? "rounded-3xl" : "rounded-2xl";
  const liftClass = lift ? "hover:-translate-y-1 transition-all" : "";
  return (
    <div
      className={`${radiusClass} bg-surface-container-lowest dark:bg-surface-container shadow-md ${liftClass} ${className}`}
    >
      {children}
    </div>
  );
}