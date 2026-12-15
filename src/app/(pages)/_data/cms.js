// Shared helper for every _data/*.js fetch function. Builds the CMS API URL
// for a collection, but throws synchronously (before fetch() is ever called)
// if NEXT_PUBLIC_CMS_BASE_URL isn't configured. Without this guard, the
// template literal produces an unparseable URL string like
// "undefined/api/content/x?_published=true" — passing that straight to
// fetch() reliably hung the entire `next build` (Turbopack's fetch/Data
// Cache instrumentation never resolves the rejection), rather than just
// rejecting fast like a normal network error does. Every caller already has
// a try/catch that falls back to hardcoded data, so throwing here routes
// through the exact same fallback path a network failure would.
export function cmsUrl(collection) {
  const base = process.env.NEXT_PUBLIC_CMS_BASE_URL;
  if (!base) {
    throw new Error("NEXT_PUBLIC_CMS_BASE_URL is not configured");
  }
  return `${base}/api/content/${collection}?_published=true`;
}

// Display widths (px) requested from Cloudinary for each kind of image —
// roughly 2x the CSS size so they stay sharp on high-DPI screens. Keeping
// the list short means each uploaded image only gets a couple of resized
// variants, each generated once and then served from Cloudinary's cache.
export const IMAGE_WIDTHS = {
  avatar: 500,   // member/alumni photos, committee icons (~130–250px wide)
  card: 800,     // past-event photos, history timeline cards (~340–400px)
  logo: 720,     // partner logos (carousel card is 358px wide)
  hero: 1000,    // page hero carousels (500px wide container)
  fullBleed: 1920, // homepage full-screen slideshow
};

// Returns a resized, compressed version of a Cloudinary image URL.
// CMS uploads are stored at camera-original size (up to 8192px / 8 MB);
// serving those directly is what exhausted the Cloudinary bandwidth quota.
//   f_auto  — WebP/AVIF for browsers that support them
//   q_auto  — perceptual compression
//   c_limit — shrink to at most `width`, never upscale
// Non-Cloudinary URLs (local /public fallbacks) are returned unchanged.
export function resizeImage(src, width) {
  if (typeof src !== "string" || !src.startsWith("https://res.cloudinary.com/")) {
    return src;
  }
  return src.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}

// Reads the first image of a MEDIA_LIST field and resizes it.
export function cmsImage(media, width) {
  return resizeImage(media?.[0]?.src, width);
}
