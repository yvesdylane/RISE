import { appLinks } from "@/lib/site";

/** "Get RISE" call to action: opens the install page of the RISE web app (PWA). */
export function GetRiseLink({ label, className = "btn dark", href = appLinks.install }: { label: string; className?: string; href?: string }) {
  return (
    <a className={className} href={href}>
      {label}
    </a>
  );
}
