"use client";

import { Logo } from "@/components/visual/Logo";
import { Icon } from "@/components/ui/Icon";
import { footer, siteName } from "@/lib/site-content";

export function Footer() {
  return (
    <footer id="contact" className="w-full bg-surface-container-low dark:bg-inverse-surface/10 border-t border-outline-variant/40">
      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-lg">
        <div className="lg:col-span-2 flex flex-col gap-space-md">
          <Logo className="h-9 w-auto" />
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant max-w-sm">
            {footer.description}
          </p>
          <span className="inline-flex items-center gap-2 w-fit px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 font-label-sm text-label-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {footer.status}
          </span>
        </div>

        <div className="flex flex-col gap-space-sm">
          <h3 className="font-label-md text-label-md uppercase tracking-wider font-bold text-on-surface dark:text-inverse-on-surface">
            {footer.navigation.title}
          </h3>
          <ul className="flex flex-col gap-2">
            {footer.navigation.links.map((label) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant hover:text-primary-container transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-space-sm">
          <h3 className="font-label-md text-label-md uppercase tracking-wider font-bold text-on-surface dark:text-inverse-on-surface">
            {footer.contact.title}
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <a href={`mailto:${footer.contact.email}`} className="inline-flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant hover:text-primary-container transition-colors">
                <Icon name="mail" size={16} />
                {footer.contact.email}
              </a>
            </li>
            <li>
              <a href={`mailto:${footer.contact.communityEmail}`} className="inline-flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant hover:text-primary-container transition-colors">
                <Icon name="forum" size={16} />
                {footer.contact.communityEmail}
              </a>
            </li>
            <li>
              <span className="inline-flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
                <Icon name="place" size={16} />
                {footer.contact.locations}
              </span>
            </li>
            <li className="flex gap-space-sm pt-space-xs">
              {footer.contact.legal.map((item) => (
                <a key={item} href="#" className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant hover:text-primary-container transition-colors">
                  {item}
                </a>
              ))}
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-space-sm">
          <h3 className="font-label-md text-label-md uppercase tracking-wider font-bold text-on-surface dark:text-inverse-on-surface">
            Newsletter
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
            Product updates, founder stories, and ecosystem news. No spam.
          </p>
          <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              required
              placeholder="you@example.com"
              className="px-4 py-2.5 rounded-full bg-surface-container-lowest dark:bg-surface-container border border-outline-variant/60 text-on-surface placeholder:text-on-surface-variant font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary-container"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-container text-on-primary hover:opacity-95 transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-container px-6 py-2.5 font-label-md text-label-md"
            >
              Subscribe
              <Icon name="send" size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-outline-variant/40">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile lg:px-margin py-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
            {footer.copyright}
          </p>
          <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
            Made in Africa with <span className="text-error">heart</span> · {siteName}
          </span>
        </div>
      </div>
    </footer>
  );
}