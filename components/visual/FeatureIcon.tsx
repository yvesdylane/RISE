export const featureKeys = ["feed", "chat", "clan", "page", "reel", "match", "games", "coin", "pro", "shop"] as const;
export type FeatureKey = (typeof featureKeys)[number];

const paths: Record<FeatureKey, React.ReactNode> = {
  feed: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 9h8M8 13h8M8 17h5" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  clan: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 14c3 0 6 2 6 5" />
    </>
  ),
  page: (
    <>
      <path d="M5 3h10l4 4v14H5z" />
      <path d="M15 3v4h4M9 12h6M9 16h6" />
    </>
  ),
  reel: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="3" />
      <path d="M11 9.5v5l4-2.5z" />
    </>
  ),
  match: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  games: (
    <>
      <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
      <path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v3M8 20h8M9 17h6" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4" />
    </>
  ),
  pro: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V4h6v3M3 13h18" />
    </>
  ),
  shop: (
    <>
      <path d="M4 9h16l-1.5 11h-13z" />
      <path d="M8 9V7a4 4 0 0 1 8 0v2" />
    </>
  ),
};

export function FeatureIcon({ name }: { name: FeatureKey }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
