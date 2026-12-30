import { business } from "./business";

/**
 * Punjabi and Hindi versions of the main pages. Each lives at the English
 * path with a language prefix (/pa/location, /hi/location), so every page
 * links to its other versions with hreflang and Google shows the right one.
 *
 * Nobody in Ludhiana had dental pages in Punjabi or Hindi when these were
 * added (Dec 2026), which is why these searches are easy to win. Content is
 * in lib/i18n-content.ts; prices and hours come from lib/ so they never drift.
 */

export type Lang = "pa" | "hi";
export const LANGS: Lang[] = ["pa", "hi"];

export const LANG_INFO: Record<Lang, { name: string; hreflang: string; ogLocale: string }> = {
  pa: { name: "ਪੰਜਾਬੀ", hreflang: "pa-IN", ogLocale: "pa_IN" },
  hi: { name: "हिंदी", hreflang: "hi-IN", ogLocale: "hi_IN" },
};

/** English pages that have Punjabi and Hindi versions. "/" is the home page. */
export const LOCALIZED_PATHS = [
  "/",
  "/services",
  "/services/dental-implants",
  "/services/dentures-bridges",
  "/services/full-mouth-rehabilitation",
  "/services/root-canal-treatment",
  "/cost-and-payment",
  "/about",
  "/location",
] as const;

export type LocalizedPath = (typeof LOCALIZED_PATHS)[number];

export function isLocalizedPath(path: string): path is LocalizedPath {
  return (LOCALIZED_PATHS as readonly string[]).includes(path);
}

/** The path of a page in a language: "/" → "/pa", "/location" → "/pa/location". */
export function localizedPath(lang: Lang | "en", path: LocalizedPath) {
  if (lang === "en") return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

export function localizedUrl(lang: Lang | "en", path: LocalizedPath) {
  return `${business.siteUrl}${localizedPath(lang, path)}`;
}

/** hreflang alternates for a page in every language, plus x-default (English). */
export function languageAlternates(path: LocalizedPath) {
  return {
    "en-IN": localizedUrl("en", path),
    "pa-IN": localizedUrl("pa", path),
    "hi-IN": localizedUrl("hi", path),
    "x-default": localizedUrl("en", path),
  };
}
