import { Logo } from "@/components/visual/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { navLinks, siteName } from "@/lib/site-content";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/85 dark:bg-inverse-surface/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(15,23,42,0.04)]">
      <nav
        aria-label="Main navigation"
        className="h-20 w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin flex items-center justify-between gap-space-md"
      >
        <a href="#hero" aria-label={`${siteName} home`} className="shrink-0">
          <Logo className="h-9 w-auto" />
        </a>

        <div className="hidden xl:flex items-center gap-space-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label-md text-label-md text-on-surface-variant dark:text-outline-variant hover:text-primary-container transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-space-sm shrink-0">
          <ThemeToggle />
          <Button href="#get-started" variant="primary" size="sm" className="hidden sm:inline-flex">
            Get Started
          </Button>
        </div>
      </nav>
    </header>
  );
}