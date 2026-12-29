/**
 * The default social-preview image (WhatsApp, Facebook, LinkedIn, X and
 * Google use it when a page is shared). The file is public/og-default.jpg,
 * 1200×630, built from the clinic's real exterior photo and logo.
 *
 * Pages that set their own `openGraph` replace the layout's, so they add
 * `images` themselves. Use `ogImagesFor` for that.
 */
export const defaultOgImage = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "RedCity Dental Care & Implant Centre, South Model Gram, Ludhiana",
};

/** A page's own image if it has one (e.g. an article cover), otherwise the default. */
export function ogImagesFor(image?: { src: string; width: number; height: number; alt: string } | null) {
  return image
    ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
    : [defaultOgImage];
}

/**
 * A page's own share card, made by scripts/og-cards.mjs into public/og/. The
 * script reads the same names and prices as the pages, so run it again after a
 * price, heading or logo changes.
 */
export function ogCard(id: string, alt = "RedCity Dental Care & Implant Centre, Ludhiana") {
  return [{ url: `/og/${id}.jpg`, width: 1200, height: 630, alt }];
}

const BRAND_SUFFIX = " | RedCity Dental Care";

/**
 * The layout appends " | RedCity Dental Care" to page titles. When that would
 * push a title past ~60 characters (where Google cuts it off), use the title on
 * its own so the words that matter stay visible.
 */
export function pageTitle(title: string) {
  return title.length + BRAND_SUFFIX.length > 60 ? { absolute: title } : title;
}

/**
 * When each page last changed in substance, for the sitemap and dateModified.
 * Change a page's date only when its content really changes: search engines
 * learn to ignore dates that always move. Pages not listed use PAGES_UPDATED.
 * Articles have their own dates in article-meta.ts, and "reviewed by Dr. Sahu"
 * has its own record in doctor-review.ts.
 */
export const PAGES_UPDATED = "2026-12-30";

const PAGE_DATES: Record<string, string> = {
  "/privacy": "2026-10-31",
  "/policies": "2026-11-14",
  "/dental-camps": "2026-12-21",
};

export function pageUpdated(path: string) {
  return PAGE_DATES[path] ?? PAGES_UPDATED;
}
