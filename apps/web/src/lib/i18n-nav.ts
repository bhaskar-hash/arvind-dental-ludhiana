import { business } from "./business";
import type { SiteLang } from "./hours";
import { isLocalizedPath, type Lang } from "./i18n";

/**
 * The menu in English, Punjabi and Hindi, and the way from a page to the same
 * page in another language. The header runs in every visitor's browser, so
 * keep this file small: page text belongs in i18n-content.ts.
 */

/** Each language in its own script, which is how its readers look for it. */
export const LANGUAGES: { lang: SiteLang; name: string; tag: string }[] = [
  { lang: "en", name: "English", tag: "en-IN" },
  { lang: "pa", name: "ਪੰਜਾਬੀ", tag: "pa-IN" },
  { lang: "hi", name: "हिंदी", tag: "hi-IN" },
];

/** The language of a page, read from its address. */
export function langOf(pathname: string): SiteLang {
  return (/^\/(pa|hi)(?=\/|$)/.exec(pathname)?.[1] as Lang | undefined) ?? "en";
}

/** This page in `lang`, or that language's home page if it isn't translated (articles, for example). */
export function inLanguage(pathname: string, lang: SiteLang): string {
  const path = langOf(pathname) === "en" ? pathname : pathname.slice(3) || "/";
  if (lang === "en") return path;
  const translated = path !== "/" && (isLocalizedPath(path) || /^\/areas(\/|$)/.test(path));
  return translated ? `/${lang}${path}` : `/${lang}`;
}

/** The four menu items, in order. Their names in each language are in NAV_TEXT. */
export const MENU = ["/services", "/cost-and-payment", "/about", "/location"] as const;

interface NavText {
  items: Record<(typeof MENU)[number], string>;
  home: string;
  language: string;
  book: string;
  call: string;
  openMenu: string;
  closeMenu: string;
  skip: string;
  popular: string;
  /** Treatments one tap away in the phone menu, as English paths. */
  quick: { path: string; label: string }[];
  address: string;
}

export const NAV_TEXT: Record<SiteLang, NavText> = {
  en: {
    items: { "/services": "Treatments", "/cost-and-payment": "Prices & plans", "/about": "About", "/location": "Visit us" },
    home: "Home",
    language: "Language",
    book: "Book a consultation",
    call: "Call",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to main content",
    popular: "Popular treatments",
    quick: [
      { path: "/services/dental-implants", label: "Implants" },
      { path: "/services/root-canal-treatment", label: "Root canal" },
      { path: "/services/crowns", label: "Crowns" },
      { path: "/services/dentures-bridges", label: "Dentures" },
      { path: "/services/emergency-dental-care", label: "Emergency" },
    ],
    address: `${business.streetAddress}, ${business.addressLocality}`,
  },
  pa: {
    items: { "/services": "ਇਲਾਜ", "/cost-and-payment": "ਫ਼ੀਸਾਂ ਅਤੇ ਪਲਾਨ", "/about": "ਸਾਡੇ ਬਾਰੇ", "/location": "ਪਤਾ ਅਤੇ ਸਮਾਂ" },
    home: "ਮੁੱਖ ਪੰਨਾ",
    language: "ਭਾਸ਼ਾ",
    book: "ਸਮਾਂ ਬੁੱਕ ਕਰੋ",
    call: "ਕਾਲ ਕਰੋ",
    openMenu: "ਮੀਨੂ ਖੋਲ੍ਹੋ",
    closeMenu: "ਮੀਨੂ ਬੰਦ ਕਰੋ",
    skip: "ਸਿੱਧਾ ਮੁੱਖ ਜਾਣਕਾਰੀ ਤੇ ਜਾਓ",
    popular: "ਆਮ ਇਲਾਜ",
    quick: [
      { path: "/services/dental-implants", label: "ਇਮਪਲਾਂਟ" },
      { path: "/services/root-canal-treatment", label: "ਰੂਟ ਕੈਨਾਲ" },
      { path: "/services/dentures-bridges", label: "ਡੈਂਚਰ ਅਤੇ ਬ੍ਰਿਜ" },
      { path: "/services/full-mouth-rehabilitation", label: "ਪੂਰੇ ਮੂੰਹ ਦਾ ਇਲਾਜ" },
    ],
    address: "47 A/1, ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ, ਲੁਧਿਆਣਾ",
  },
  hi: {
    items: { "/services": "इलाज", "/cost-and-payment": "फ़ीस और प्लान", "/about": "हमारे बारे में", "/location": "पता और समय" },
    home: "मुख्य पेज",
    language: "भाषा",
    book: "समय बुक करें",
    call: "कॉल करें",
    openMenu: "मेन्यू खोलें",
    closeMenu: "मेन्यू बंद करें",
    skip: "सीधे मुख्य जानकारी पर जाएँ",
    popular: "आम इलाज",
    quick: [
      { path: "/services/dental-implants", label: "इम्प्लांट" },
      { path: "/services/root-canal-treatment", label: "रूट कैनाल" },
      { path: "/services/dentures-bridges", label: "डेन्चर और ब्रिज" },
      { path: "/services/full-mouth-rehabilitation", label: "पूरे मुँह का इलाज" },
    ],
    address: "47 A/1, साउथ मॉडल ग्राम, लुधियाना",
  },
};
