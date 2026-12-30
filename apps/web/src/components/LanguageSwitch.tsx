"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { inLanguage, LANGUAGES, langOf, NAV_TEXT } from "@/lib/i18n-nav";

/**
 * This page in English, Punjabi and Hindi. Articles and other English-only
 * pages lead to that language's home page instead. The names use the phone's
 * own fonts, so an English page doesn't fetch the Punjabi font for one word.
 */
const LOOK = {
  /** Header, from tablets up: the two other languages, side by side. */
  header: {
    list: "hidden shrink-0 items-center divide-x divide-brand-line rounded-full border border-brand-line text-[13.5px] md:flex",
    link: "inline-flex min-h-[38px] items-center px-3 font-semibold text-brand-ink hover:text-brand-red",
  },
  /** Top of the full-screen phone menu. */
  menu: {
    list: "mb-3 grid grid-cols-3 gap-2 text-[15px]",
    link: "flex min-h-[44px] items-center justify-center rounded-full border border-white/25 font-semibold text-white hover:bg-white/10 aria-[current=page]:border-brand-gold aria-[current=page]:text-brand-gold-light",
  },
  /** First screen of the Punjabi and Hindi pages, on phones. */
  page: {
    list: "flex flex-wrap gap-2 text-sm md:hidden",
    link: "inline-flex min-h-[36px] items-center rounded-full border border-brand-line bg-white px-3.5 font-semibold text-brand-ink hover:border-brand-red aria-[current=page]:border-brand-red aria-[current=page]:text-brand-red",
  },
  footer: {
    list: "flex flex-wrap items-center gap-x-5 text-[15px]",
    link: "inline-flex min-h-[36px] items-center text-[#E9DAD7] underline-offset-4 hover:text-white hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-white",
  },
};

export function LanguageSwitch({ look }: { look: keyof typeof LOOK }) {
  const pathname = usePathname() ?? "/";
  const current = langOf(pathname);
  const shown = look === "header" ? LANGUAGES.filter((l) => l.lang !== current) : LANGUAGES;
  return (
    <ul aria-label={NAV_TEXT[current].language} className={`font-body ${LOOK[look].list}`}>
      {shown.map((l) => (
        <li key={l.lang}>
          <Link
            href={inLanguage(pathname, l.lang)}
            hrefLang={l.tag}
            lang={l.tag}
            aria-current={l.lang === current ? "page" : undefined}
            className={LOOK[look].link}
          >
            {l.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
