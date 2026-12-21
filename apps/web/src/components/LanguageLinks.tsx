import Link from "next/link";
import { LANG_INFO, LANGS, localizedPath, type LocalizedPath } from "@/lib/i18n";

/** "Read in Punjabi · Hindi" links from an English page to its translations. */
const READ_IN = { pa: "ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ", hi: "हिंदी में पढ़ें" } as const;

export function LanguageLinks({ path, className = "" }: { path: LocalizedPath; className?: string }) {
  return (
    <p className={`font-body text-sm text-brand-muted ${className}`}>
      {LANGS.map((lang, i) => (
        <span key={lang}>
          {i ? " · " : ""}
          <Link
            href={localizedPath(lang, path)}
            hrefLang={LANG_INFO[lang].hreflang}
            lang={LANG_INFO[lang].hreflang}
            className={`font-semibold text-brand-red underline-offset-2 hover:underline ${lang === "pa" ? "font-gurmukhi" : ""}`}
          >
            {READ_IN[lang]}
          </Link>
        </span>
      ))}
    </p>
  );
}
