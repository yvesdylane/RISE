/**
 * Photo assets in /public/images (free Pexels photos, illustrative only).
 * `f-*` files are square face crops, `p-*` files are full photos.
 */
export const faces = ["12455720", "5089387", "30929642", "7657229", "8303436", "30247274", "4559697"].map(
  (id) => `/images/f-${id}.webp`,
);

export const photo = (id: string) => `/images/p-${id}.webp`;

/** Community mosaic, in display order (matches `community.alts`). */
export const mosaic = [
  { id: "6146951", span: "big" },
  { id: "30929642" },
  { id: "7657229" },
  { id: "8303436" },
  { id: "12455720" },
  { id: "6238198", span: "wide" },
  { id: "30247274" },
  { id: "33203798" },
] as const;

/** One photo per audience card (matches `audience.items`). */
export const audiencePhotos = ["7594321", "4559697", "6147067", "30464941"];

export const ctaPhoto = "6147083";
