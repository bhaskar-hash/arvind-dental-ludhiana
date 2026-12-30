import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { areas } from "@/lib/areas";
import { business } from "@/lib/business";
import { doctor } from "@/lib/doctor";
import { LANG_INFO, localizedPath, type Lang } from "@/lib/i18n";
import { UI } from "@/lib/i18n-content";
import { FOOTER_TEXT } from "@/lib/i18n-footer";
import { policiesApproved } from "@/lib/policies";
import { pricingApproved } from "@/lib/pricing";

const HEAD = "mb-1 text-[13px] font-bold text-brand-gold";
const LINK = "text-[15px] text-[#E9DAD7] hover:text-white";

/** The footer of the Punjabi and Hindi pages, in their own language. */
export function LocalizedFooter({ lang }: { lang: Lang }) {
  const t = FOOTER_TEXT[lang];
  const ui = UI[lang];
  return (
    <footer lang={LANG_INFO[lang].hreflang} className={`bg-brand-footer text-[#CDBCB9] ${lang === "pa" ? "font-gurmukhi" : "font-body"}`}>
      <div className="mx-auto max-w-6xl px-6 pb-7 pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <span className="self-start" role="img" aria-label={business.name}>
              <Logo tone="dark" />
            </span>
            <p className="text-[15px] leading-relaxed text-[#E9DAD7]">{t.about}</p>
            <div className="flex flex-col gap-1.5 text-sm leading-relaxed">
              <span>{ui.whereValue}</span>
              <a href={`tel:${business.telephone}`} className="font-semibold text-white">
                {business.telephoneDisplay}
              </a>
              <span>{ui.hoursValue}</span>
            </div>
            <LanguageSwitch look="footer" />
          </div>

          <nav aria-label={t.treatments} className="flex flex-col gap-2.5">
            <p className={HEAD}>{t.treatments}</p>
            {t.treatmentLinks.map((l) => (
              <Link key={l.path} href={localizedPath(lang, l.path)} className={LINK}>
                {l.label}
              </Link>
            ))}
          </nav>

          <nav aria-label={t.patients} className="flex flex-col gap-2.5">
            <p className={HEAD}>{t.patients}</p>
            {t.patientLinks
              .filter((l) => pricingApproved || l.path !== "/cost-and-payment")
              .map((l) => (
                <Link key={l.path} href={localizedPath(lang, l.path)} className={LINK}>
                  {l.label}
                </Link>
              ))}
            <Link href={`${localizedPath(lang, "/location")}#book`} className={LINK}>
              {t.book}
            </Link>
          </nav>

          <nav aria-label={t.english} className="flex flex-col gap-2.5">
            <p className={HEAD}>{t.english}</p>
            {t.englishLinks.map((l) => (
              <Link key={l.href} href={l.href} hrefLang="en-IN" className={LINK}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <nav aria-label={t.towns} className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#3A2A2C] pt-6 text-sm">
          <Link href={`/${lang}/areas`} className={`${HEAD} mb-0`}>
            {t.towns}
          </Link>
          {areas.map((a) => (
            <Link key={a.slug} href={`/${lang}/areas/${a.slug}`} className="text-[#E9DAD7] hover:text-white">
              {lang === "pa" ? a.punjabi : a.hindi}
            </Link>
          ))}
        </nav>

        <p className="mt-8 rounded-2xl border border-[#3A2A2C] px-5 py-4 text-[13px] leading-relaxed text-[#B7A5A2]">
          {ui.disclaimer} {ui.photoText}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#3A2A2C] pt-5 text-[13px]">
          <span>
            © {new Date().getFullYear()} {business.name} · {doctor.name}, {doctor.credentials}
            {doctor.registration ? ` · ${doctor.registration}` : ""}
          </span>
          <span className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" hrefLang="en-IN" className="hover:text-white">
              {t.privacy}
            </Link>
            {policiesApproved ? (
              <Link href="/policies" hrefLang="en-IN" className="hover:text-white">
                {t.policies}
              </Link>
            ) : null}
          </span>
        </div>
      </div>
    </footer>
  );
}
