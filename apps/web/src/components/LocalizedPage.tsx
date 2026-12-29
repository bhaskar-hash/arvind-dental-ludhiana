import Link from "next/link";
import type { Metadata } from "next";
import { AiImage } from "@/components/AiImage";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClinicPhoto } from "@/components/ClinicPhoto";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HoursTable } from "@/components/HoursTable";
import { Icon } from "@/components/Icon";
import { PlanTable } from "@/components/PlanTable";
import { JsonLd } from "@/components/JsonLd";
import { OpenStatus } from "@/components/OpenStatus";
import { business, whatsappLink } from "@/lib/business";
import { HOURS_TEXT } from "@/lib/hours";
import { doctor } from "@/lib/doctor";
import { areas } from "@/lib/areas";
import {
  LANG_INFO,
  languageAlternates,
  localizedPath,
  localizedUrl,
  type Lang,
  type LocalizedPath,
} from "@/lib/i18n";
import { PAGES, UI } from "@/lib/i18n-content";
import { illustration, treatmentHero } from "@/lib/illustrations";
import { crownFromFee, formatRupees, implantFromFee, routineFees } from "@/lib/pricing";
import { buildDentistSchema, buildFaqSchema, buildWebSiteSchema } from "@/lib/schema";
import { reviewSchema } from "@/lib/doctor-review";
import { ogCard, pageTitle, pageUpdated } from "@/lib/seo";
import { btn, container, narrow } from "@/lib/styles";

/**
 * One Punjabi or Hindi page (see lib/i18n.ts). Prices, the phone number and
 * the doctor's details come from lib/; the translated hours and address live
 * in lib/i18n-content.ts, so update them there when business.ts changes.
 * Headings use the Gurmukhi font for Punjabi; Hindi uses the system's
 * Devanagari font.
 */

/** Share card for a translated page: pa-home, hi-location, pa-service-dental-implants, … */
function localizedCard(lang: Lang, path: LocalizedPath) {
  const name = path === "/" ? "home" : path.slice(1).replace("services/", "service-").replace("cost-and-payment", "prices");
  return `${lang}-${name}`;
}

export function localizedMetadata(lang: Lang, path: LocalizedPath): Metadata {
  const page = PAGES[lang][path];
  const url = localizedUrl(lang, path);
  return {
    title: pageTitle(page.title),
    description: page.description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      locale: LANG_INFO[lang].ogLocale,
      type: "website",
      images: ogCard(localizedCard(lang, path)),
    },
  };
}

const SWITCH: { lang: Lang | "en"; name: string; hreflang: string }[] = [
  { lang: "en", name: "English", hreflang: "en-IN" },
  { lang: "pa", name: LANG_INFO.pa.name, hreflang: LANG_INFO.pa.hreflang },
  { lang: "hi", name: LANG_INFO.hi.name, hreflang: LANG_INFO.hi.hreflang },
];

export function LocalizedPage({ lang, path }: { lang: Lang; path: LocalizedPath }) {
  const page = PAGES[lang][path];
  const ui = UI[lang];
  const url = localizedUrl(lang, path);
  const head = lang === "pa" ? "font-gurmukhi" : "font-headline";
  const regNo = doctor.registration?.match(/([0-9A-Z]+)$/)?.[1];

  const facts = [
    { label: ui.facts.treatedBy, value: `${doctor.name}, ${doctor.credentialsShort}${regNo ? ` · ${ui.registrationLabel} ${regNo}` : ""}` },
    { label: ui.facts.cost, value: page.cost ?? ui.costDefault },
    { label: ui.facts.firstStep, value: ui.firstStepValue },
    { label: ui.facts.where, value: ui.whereValue },
    { label: ui.facts.hours, value: ui.hoursValue },
    { label: ui.facts.languages, value: ui.languagesValue },
  ];

  const slug = path.startsWith("/services/") ? path.slice("/services/".length) : null;
  const picture = slug
    ? slug === "dental-implants"
      ? illustration("home-implant")
      : (treatmentHero(slug) ?? illustration("cat-full-mouth"))
    : null;

  const feeRows: { label: string; value: string; unit?: string }[] =
    path === "/cost-and-payment"
      ? [
          { label: ui.fees.checkup, value: formatRupees(routineFees.checkup) },
          { label: ui.fees.cleaning, value: formatRupees(routineFees.cleaning) },
          { label: ui.fees.pfm, value: `${formatRupees(crownFromFee.pfm)} ${ui.fees.from}`, unit: ui.fees.perTooth },
          { label: ui.fees.zirconia, value: `${formatRupees(crownFromFee.zirconia)} ${ui.fees.from}`, unit: ui.fees.perTooth },
          { label: ui.fees.implants, value: `${formatRupees(implantFromFee)} ${ui.fees.from}`, unit: ui.fees.perImplant },
          { label: ui.fees.others, value: ui.fees.afterExam },
        ]
      : [];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildDentistSchema(),
      buildWebSiteSchema(),
      {
        "@type": "MedicalWebPage",
        "@id": url,
        url,
        name: page.title,
        description: page.description,
        inLanguage: LANG_INFO[lang].hreflang,
        isPartOf: { "@id": `${business.siteUrl}/#website` },
        publisher: { "@id": `${business.siteUrl}/#dentist` },
        dateModified: pageUpdated(localizedPath(lang, path)),
        ...reviewSchema(localizedPath(lang, path)),
        translationOfWork: { "@id": localizedUrl("en", path) },
        ...(page.procedure ? { about: { "@type": "MedicalProcedure", name: page.procedure } } : {}),
      },
      ...(page.faqs?.length ? [buildFaqSchema(page.faqs)] : []),
    ],
  };

  const crumbs =
    path === "/"
      ? [
          { name: "English", path: "/" },
          { name: page.crumb, path: localizedPath(lang, "/") },
        ]
      : [
          { name: LANG_INFO[lang].name, path: localizedPath(lang, "/") },
          { name: page.crumb, path: localizedPath(lang, path) },
        ];

  return (
    <main lang={LANG_INFO[lang].hreflang} className={lang === "pa" ? "font-gurmukhi" : undefined}>
      <JsonLd data={schema} />

      {/* Hero */}
      <section className="overflow-hidden bg-brand-warm pb-14 md:pb-20">
        <Breadcrumbs width="max-w-6xl" items={crumbs} />
        <div className={`${container} mt-4 flex flex-wrap items-center gap-10 md:mt-8 md:gap-14`}>
          <div className="min-w-0 flex-[1_1_520px]">
            <nav aria-label="Language" className="flex flex-wrap gap-2 font-body text-sm">
              {SWITCH.map((s) => (
                <Link
                  key={s.lang}
                  href={localizedPath(s.lang, path)}
                  hrefLang={s.hreflang}
                  lang={s.hreflang}
                  aria-current={s.lang === lang ? "page" : undefined}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-brand-line bg-white px-3.5 font-semibold text-brand-ink hover:border-brand-red aria-[current=page]:border-brand-red aria-[current=page]:text-brand-red"
                >
                  {s.name}
                </Link>
              ))}
            </nav>
            <p className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-3.5 py-1.5 text-[13px] font-semibold text-brand-ink">
              <Icon name="pin" size={15} className="text-brand-red" />
              {ui.locationChip}
            </p>
            <h1 className={`${head} mt-4 max-w-3xl text-[clamp(2rem,5.5vw,3.2rem)] font-bold leading-[1.2] text-brand-ink`}>{page.h1}</h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-brand-muted sm:text-lg">{page.intro}</p>
            {page.priceLine ? (
              <p className="mt-5 inline-block rounded-full border border-brand-line bg-white px-4 py-2 text-sm font-semibold text-brand-ink">{page.priceLine}</p>
            ) : null}
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsappLink(page.whatsapp)} target="_blank" rel="noopener noreferrer" className={btn.wa}>
                <Icon name="chat" size={18} />
                {ui.whatsapp}
              </a>
              <a href={`tel:${business.telephone}`} className={btn.outline}>
                <Icon name="phone" size={18} />
                {ui.call} {business.telephoneShort}
              </a>
              {path === "/location" ? (
                <a href={business.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className={btn.outline}>
                  <Icon name="navigate" size={18} />
                  {ui.directions}
                </a>
              ) : null}
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_340px]">
            {feeRows.length ? (
              <table className="w-full border-separate border-spacing-0 rounded-[24px] border border-brand-line bg-white px-6 py-3 text-left">
                <thead className="sr-only">
                  <tr>
                    <th scope="col">{ui.fees.item}</th>
                    <th scope="col">{ui.fees.price}</th>
                  </tr>
                </thead>
                <tbody className="[&>tr:first-child>*]:border-t-0">
                  {feeRows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" className="border-t border-brand-line py-3.5 pr-4 text-[15px] font-medium text-brand-muted">{r.label}</th>
                      <td className="border-t border-brand-line py-3.5 text-right text-[17px] font-bold leading-snug text-brand-ink">
                        {r.value}
                        {r.unit ? <span className="block text-[13px] font-medium text-brand-muted">{r.unit}</span> : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : picture ? (
              <AiImage
                image={{ ...picture, alt: page.crumb }}
                priority
                className="mx-auto block aspect-square w-full max-w-[420px] rounded-[28px] object-cover shadow-[0_30px_60px_-32px_rgba(43,10,15,0.4)]"
                wrapperClassName="mx-auto max-w-[420px]"
              />
            ) : (
              <ClinicPhoto priority sizes="(min-width: 1024px) 480px, 100vw" className="aspect-[4/3] w-full rounded-[28px] object-cover shadow-[0_30px_60px_-32px_rgba(43,10,15,0.4)]" />
            )}
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section className="py-12">
        <div className={container}>
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">{ui.atAGlance}</h2>
          <dl className="mt-3 grid gap-px overflow-hidden rounded-2xl border border-brand-line bg-brand-line sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="bg-white px-5 py-4">
                <dt className="text-xs font-semibold text-brand-muted">{f.label}</dt>
                <dd className="mt-1 text-[15px] font-medium leading-snug text-brand-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Opening hours (location page) */}
      {path === "/location" ? (
        <section className="pb-12">
          <div className={narrow}>
            <h2 className={`${head} text-2xl font-bold leading-snug text-brand-ink`}>{HOURS_TEXT[lang].caption}</h2>
            <HoursTable lang={lang} className="mt-4 border-t border-brand-line" />
            <OpenStatus lang={lang} className={`mt-3 ${lang === "pa" ? "font-gurmukhi" : "font-body"}`} />
          </div>
        </section>
      ) : null}

      {/* Sections */}
      {page.sections?.length ? (
        <div className={`${narrow} flex flex-col gap-12 pb-12`}>
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2 className={`${head} text-2xl font-bold leading-snug text-brand-ink`}>{s.heading}</h2>
              {s.text ? <p className="mt-3 text-[17px] leading-relaxed text-brand-muted">{s.text}</p> : null}
              {s.bullets ? (
                <ul className="mt-4 flex flex-col gap-3 text-[17px]">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <Icon name="check" size={22} strokeWidth={2.4} className="mt-0.5 shrink-0 text-brand-red" />
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
              {s.steps ? (
                <ol className="mt-4 flex flex-col gap-3">
                  {s.steps.map((st, i) => (
                    <li key={st.title} className="flex gap-4 rounded-2xl bg-brand-warm px-4 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-red font-body text-sm font-bold text-white">{i + 1}</span>
                      <span className="text-[16px] leading-relaxed">
                        <strong className="block text-brand-ink">{st.title}</strong>
                        <span className="text-brand-muted">{st.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              ) : null}
              {s.table ? <PlanTable table={s.table} headingFont={head} className="mt-5" /> : null}
              {s.note ? <p className="mt-4 text-[15px] text-brand-muted">{s.note}</p> : null}
            </section>
          ))}
        </div>
      ) : null}

      {/* Hub: links to the other pages in this language */}
      {page.cards?.length ? (
        <section className="pb-12">
          <div className={container}>
            <h2 className={`${head} text-2xl font-bold text-brand-ink`}>{ui.otherPages}</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.cards.map((c) => (
                <li key={c.path}>
                  <Link
                    href={localizedPath(lang, c.path)}
                    className="group flex h-full flex-col gap-1.5 rounded-2xl border border-brand-line bg-white p-5 hover:border-brand-red/50"
                  >
                    <span className={`${head} text-lg font-bold text-brand-ink group-hover:text-brand-red`}>{c.title}</span>
                    <span className="text-[15px] leading-snug text-brand-muted">{c.body}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Town pages in Punjabi or Hindi (home and location) */}
      {path === "/" || path === "/location" ? (
        <nav aria-label={lang === "pa" ? "ਸ਼ਹਿਰਾਂ ਦੇ ਪੰਨੇ" : "शहरों के पेज"} className="bg-white py-10">
          <div className={container}>
            <p className="text-sm font-semibold text-brand-muted">
              <Link href={`/${lang}/areas`} className="text-brand-red underline underline-offset-2">
                {lang === "pa" ? "ਆਲੇ-ਦੁਆਲੇ ਦੇ ਸ਼ਹਿਰਾਂ ਤੋਂ ਆਉਣ ਦੀ ਯੋਜਨਾ" : "आस-पास के शहरों से आने की योजना"}
              </Link>
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/${lang}/areas/${a.slug}`}
                    className="inline-flex min-h-[40px] items-center rounded-full border border-brand-line px-4 text-sm font-medium text-brand-ink hover:border-brand-red hover:text-brand-red"
                  >
                    {lang === "pa" ? a.punjabi : a.hindi}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      ) : null}

      {/* Dr. Sahu's message in his own Punjabi words (Punjabi home only) */}
      {lang === "pa" && path === "/" ? (
        <section className="bg-brand-warm py-12">
          <blockquote className={narrow}>
            <p className="text-[clamp(1.3rem,2.4vw,1.6rem)] font-semibold leading-[1.75]">“{doctor.punjabi.quote}”</p>
            {doctor.punjabi.paragraphs.slice(0, 2).map((para) => (
              <p key={para} className="mt-3 text-[17px] leading-[1.9] text-brand-muted">{para}</p>
            ))}
            <footer className="mt-4 font-body text-sm font-semibold text-brand-ink">— {doctor.name}</footer>
          </blockquote>
        </section>
      ) : null}

      {/* FAQs */}
      {page.faqs?.length ? (
        <section className="pb-12 pt-4">
          <div className={narrow}>
            <h2 className={`${head} text-2xl font-bold text-brand-ink`}>{ui.questions}</h2>
            <div className="mt-4">
              <FaqAccordion faqs={page.faqs} font={lang === "pa" ? "font-gurmukhi" : "font-body"} />
            </div>
          </div>
        </section>
      ) : null}

      {/* Photo review */}
      <section className="bg-brand-red px-6 py-12 text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className={`${head} text-2xl font-bold`}>{ui.photoHeading}</h2>
          <p className="mt-3 text-[17px] text-[#F7E3E1]">{ui.photoText}</p>
          <a href={whatsappLink(ui.photoMessage)} target="_blank" rel="noopener noreferrer" className={`${btn.white} mt-6`}>
            {ui.photoButton}
          </a>
        </div>
      </section>

      {/* Doctor, disclaimer, English version */}
      <section className="py-12">
        <div className={narrow}>
          <p className="font-body text-lg font-bold text-brand-ink">{doctor.name}</p>
          <p className="font-body text-[15px] text-brand-muted">
            {doctor.credentials} · {ui.doctorRole}
            {regNo ? ` · ${ui.registrationLabel} ${regNo}` : ""}
          </p>
          <p className="mt-6 text-sm leading-relaxed text-brand-muted">{ui.disclaimer}</p>
          <p className="mt-4 font-body text-sm">
            <Link href={localizedPath("en", path)} hrefLang="en-IN" lang="en" className="font-semibold text-brand-red underline underline-offset-2">
              {ui.readInEnglish}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
