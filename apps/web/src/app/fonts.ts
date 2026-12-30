import localFont from "next/font/local";

/**
 * The site's fonts, kept in src/fonts (see the README there) so that a build
 * never depends on Google, and trimmed to what the pages use.
 */
export const bodyFont = localFont({
  src: "../fonts/inter.woff2",
  weight: "400 800",
  variable: "--font-body",
});

export const headlineFont = localFont({
  src: "../fonts/roboto-slab.woff2",
  weight: "600 800",
  variable: "--font-headline",
  adjustFontFallback: "Times New Roman",
});

/** Roboto Slab has no rupee sign, so headings take it from here. */
export const rupeeFont = localFont({
  src: "../fonts/rupee.woff2",
  weight: "600 800",
  variable: "--font-rupee",
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
  adjustFontFallback: false,
  preload: false,
});

/**
 * Punjabi letters only: Latin letters, numbers and the rupee sign beside them
 * use the body font. Loaded where Punjabi appears, so it isn't preloaded on every page.
 */
export const gurmukhiFont = localFont({
  src: "../fonts/noto-sans-gurmukhi.woff2",
  weight: "400 700",
  variable: "--font-gurmukhi",
  declarations: [
    {
      prop: "unicode-range",
      value: "U+0951-0952, U+0964-0965, U+0A01-0A76, U+200C-200D, U+25CC, U+262C, U+A830-A839",
    },
  ],
  adjustFontFallback: false,
  preload: false,
});
