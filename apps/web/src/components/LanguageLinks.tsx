import Link from "next/link";
import { LANG_INFO, LANGS, localizedPath, type LocalizedPath } from "@/lib/i18n";

/** "Read in Punjabi / Hindi" buttons from an English page to its translations. */
const READ_IN = { pa: "ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ", hi: "हिंदी में पढ़ें" } as const;

export function LanguageLinks({ path, className = "" }: { path: LocalizedPath; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {LANGS.map((lang) => (
        <Link
          key={lang}
          href={localizedPath(lang, path)}
          hrefLang={LANG_INFO[lang].hreflang}
          lang={LANG_INFO[lang].hreflang}
          className={`inline-flex min-h-[36px] items-center rounded-full border border-brand-line bg-white px-3.5 text-sm font-semibold text-brand-ink hover:border-brand-red hover:text-brand-red ${lang === "pa" ? "font-gurmukhi" : "font-body"}`}
        >
          {READ_IN[lang]}
        </Link>
      ))}
    </div>
  );
}
