"use client";

import { useTheme } from "@/hooks/useTheme";
import { Icon } from "@/components/ui/Icon";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container hover:bg-surface-container-high text-on-surface transition-all focus:outline-none focus:ring-2 focus:ring-primary-container active:scale-95"
    >
      <Icon name="light_mode" size={20} className="dark:hidden" />
      <Icon name="dark_mode" size={20} className="hidden dark:inline-block" />
    </button>
  );
}