import { APP_FALLBACK_HREF, appUrl } from "@/lib/site";

/** "Get RISE" call to action: opens the RISE web app, where people sign up and install it. */
export function GetRiseLink({ label, className = "btn dark", href = appUrl }: { label: string; className?: string; href?: string | null }) {
  return (
    <a className={className} href={href ?? APP_FALLBACK_HREF}>
      {label}
    </a>
  );
}
