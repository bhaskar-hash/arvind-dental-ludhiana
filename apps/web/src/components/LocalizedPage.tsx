import Link from "next/link";
import type { Metadata } from "next";
import { AiImage } from "@/components/AiImage";
import { PriceTiles } from "@/components/AreaSections";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClinicPhoto } from "@/components/ClinicPhoto";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HoursTable } from "@/components/HoursTable";
import { Icon, type IconName } from "@/components/Icon";
import { PlanTable } from "@/components/PlanTable";
import { JsonLd } from "@/components/JsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { OpenStatus } from "@/components/OpenStatus";
import { BookingForm } from "@/components/RequestForms";
import { ServiceIcon } from "@/components/ServiceIcon";
import { business, whatsappLink } from "@/lib/business";
import { HOURS_TEXT } from "@/lib/hours";
import { doctor } from "@/lib/doctor";
import { areas } from "@/lib/areas";
import {
  isLocalizedPath,
  LANG_INFO,
  languageAlternates,
  localizedPath,
  localizedUrl,
  type Lang,
  type LocalizedPath,
} from "@/lib/i18n";
import { AREAS_UI } from "@/lib/i18n-areas";
import { PAGES, UI } from "@/lib/i18n-content";
import { BOOKING_TEXT } from "@/lib/i18n-forms";
import { TREATMENT_GROUPS } from "@/lib/i18n-treatments";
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

/** A treatment's page in this language, or the English one if it isn't translated. */
function treatmentLink(lang: Lang, path: string) {
  return isLocalizedPath(path) ? { href: localizedPath(lang, path), english: false } : { href: path, english: true };
}

/** Icons for the home page's links; treatments use their own (ServiceIcon). */
const PAGE_ICON: Partial<Record<LocalizedPath, IconName>> = {
  "/services": "search",
  "/cost-and-payment": "receipt",
  "/about": "cap",
  "/location": "pin",
};

const IN_ENGLISH: Record<Lang, string> = { pa: "ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ", hi: "अंग्रेज़ी में" };

export function LocalizedPage({ lang, path }: { lang: Lang; path: LocalizedPath }) {
  const page = PAGES[lang][path];
  const ui = UI[lang];
  const url = localizedUrl(lang, path);
  const head = lang === "pa" ? "font-gurmukhi" : "font-body";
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
        "@type": path === "/about" ? "ProfilePage" : path === "/services" ? "CollectionPage" : "MedicalWebPage",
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
        ...(path === "/about" ? { mainEntity: { "@id": `${business.siteUrl}/about#doctor` } } : {}),
      },
      ...(page.faqs?.length ? [buildFaqSchema(page.faqs)] : []),
    ],
  };

  const crumbs = [
    { name: ui.home, path: localizedPath(lang, "/") },
    { name: page.crumb, path: localizedPath(lang, path) },
  ];

  return (
    <main lang={LANG_INFO[lang].hreflang} className={lang === "pa" ? "font-gurmukhi" : undefined}>
      <JsonLd data={schema} />

      {/* Hero */}
      <section className="overflow-hidden bg-brand-warm pb-14 md:pb-20">
        {path === "/" ? null : <Breadcrumbs width="max-w-6xl" items={crumbs} />}
        <div className={`${container} ${path === "/" ? "pt-6 md:pt-14" : "mt-4 md:mt-8"} flex flex-wrap items-center gap-10 md:gap-14`}>
          <div className="min-w-0 flex-[1_1_520px]">
            <LanguageSwitch look="page" />
            <p className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-3.5 py-1.5 text-[13px] font-semibold text-brand-ink md:mt-0">
              <Icon name="pin" size={15} className="text-brand-red" />
              {ui.locationChip}
            </p>
            <h1 className={`${head} mt-4 max-w-3xl text-balance text-[clamp(2rem,5.5vw,3.2rem)] font-bold leading-[1.2] text-brand-ink`}>{page.h1}</h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-brand-muted sm:text-lg">{page.intro}</p>
            {path === "/" ? <PriceTiles tiles={AREAS_UI[lang].tiles} className="mt-6 max-w-xl" /> : null}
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
            ) : page.concerns ? (
              <ul className="overflow-hidden rounded-[24px] border border-brand-line bg-white">
                {page.concerns.map((c) => {
                  const row = "group flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-brand-warm";
                  const text = (
                    <span>
                      <span className="block text-[17px] font-bold leading-snug text-brand-ink group-hover:text-brand-red">{c.title}</span>
                      <span className="mt-0.5 block text-[15px] leading-snug text-brand-muted">{c.body}</span>
                    </span>
                  );
                  const to = c.path ? treatmentLink(lang, c.path) : null;
                  return (
                    <li key={c.title} className="border-t border-brand-line first:border-t-0">
                      {to ? (
                        <Link href={to.href} {...(to.english ? { hrefLang: "en-IN" } : {})} className={row}>
                          {text}
                          <Icon name="chevronRight" size={18} className="shrink-0 text-brand-red" />
                        </Link>
                      ) : (
                        <a href={`tel:${business.telephone}`} className={row}>
                          {text}
                          <Icon name="phone" size={18} className="shrink-0 text-brand-red" />
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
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

      {/* Every treatment, grouped as on the English page */}
      {path === "/services"
        ? TREATMENT_GROUPS.map((g, gi) => (
            <section key={g.id} id={g.id} className={`scroll-mt-20 py-12 md:py-16 ${gi % 2 ? "bg-brand-warm" : ""}`}>
              <div className={container}>
                <h2 className={`${head} text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-snug text-brand-ink`}>{g.heading[lang]}</h2>
                <ul className={`mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 ${g.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                  {g.items.map((item) => {
                    const to = treatmentLink(lang, item.path);
                    return (
                      <li key={item.path}>
                        <Link
                          href={to.href}
                          {...(to.english ? { hrefLang: "en-IN" } : {})}
                          className="group flex h-full gap-4 rounded-[18px] border border-brand-line bg-white p-5 hover:border-brand-red/50 sm:flex-col"
                        >
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-blush text-brand-red">
                            <ServiceIcon slug={item.icon} className="h-6 w-6" />
                          </span>
                          <span className="flex min-w-0 flex-1 flex-col">
                            <span className={`${head} text-lg font-bold leading-snug text-brand-ink group-hover:text-brand-red`}>{item[lang].title}</span>
                            <span className="mt-1.5 text-[15px] leading-relaxed text-brand-muted">{item[lang].body}</span>
                            {to.english ? <span className="mt-auto pt-3 text-[13px] font-semibold text-brand-red">{IN_ENGLISH[lang]} →</span> : null}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          ))
        : null}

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

      {/* Booking form (location page) */}
      {path === "/location" ? (
        <section id="book" className="scroll-mt-20 bg-brand-warm py-14 md:py-20">
          <div className={`${container} flex flex-wrap items-start gap-10 md:gap-14`}>
            <div className="min-w-0 flex-[1_1_320px]">
              <h2 className={`${head} text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-snug text-brand-ink`}>{BOOKING_TEXT[lang].heading}</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-brand-muted">{BOOKING_TEXT[lang].lead}</p>
              <a href={`tel:${business.telephone}`} className={`${btn.outline} mt-6`}>
                <Icon name="phone" size={18} />
                {ui.call} {business.telephoneShort}
              </a>
            </div>
            <div className="min-w-0 flex-[1_1_480px]">
              <BookingForm text={BOOKING_TEXT[lang]} />
            </div>
          </div>
        </section>
      ) : null}

      {/* Sections */}
      {page.sections?.length ? (
        <div className={`${narrow} flex flex-col gap-12 pb-12 ${path === "/location" ? "pt-12" : ""}`}>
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
              {s.source ? (
                <p className="mt-4 text-sm text-brand-muted">
                  {lang === "pa" ? "ਸਰੋਤ" : "स्रोत"}:{" "}
                  <a href={s.source.url} target="_blank" rel="noopener noreferrer" lang="en" className="font-semibold text-brand-red underline underline-offset-4">
                    {s.source.title}, {s.source.publisher}
                  </a>
                </p>
              ) : null}
            </section>
          ))}
        </div>
      ) : null}

      {/* Hub: links to the other pages in this language */}
      {page.cards?.length ? (
        <section className="pb-12">
          <div className={container}>
            <h2 className={`${head} text-2xl font-bold text-brand-ink`}>{ui.otherPages}</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {page.cards.map((c) => (
                <li key={c.path}>
                  <Link
                    href={localizedPath(lang, c.path)}
                    className="group flex h-full gap-4 rounded-2xl border border-brand-line bg-white p-5 hover:border-brand-red/50 sm:flex-col"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-blush text-brand-red">
                      {PAGE_ICON[c.path] ? <Icon name={PAGE_ICON[c.path]!} size={22} /> : <ServiceIcon slug={c.path.split("/").pop() ?? ""} className="h-6 w-6" />}
                    </span>
                    <span className="min-w-0">
                      <span className={`${head} block text-lg font-bold leading-snug text-brand-ink group-hover:text-brand-red`}>{c.title}</span>
                      <span className="mt-1.5 block text-[15px] leading-snug text-brand-muted">{c.body}</span>
                    </span>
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

      {/* Dr. Sahu's own message, written in Punjabi: shortened on the home page, in full on About */}
      {lang === "pa" && (path === "/" || path === "/about") ? (
        <section className="bg-brand-warm py-12">
          <blockquote className={narrow}>
            <p className="text-[clamp(1.3rem,2.4vw,1.6rem)] font-semibold leading-[1.75]">“{doctor.punjabi.quote}”</p>
            {doctor.punjabi.paragraphs.slice(0, path === "/" ? 2 : undefined).map((para) => (
              <p key={para} className="mt-3 text-[17px] leading-[1.9] text-brand-muted">{para}</p>
            ))}
            <footer className="mt-4 font-body text-sm font-semibold text-brand-ink">
              {doctor.name}, {doctor.credentials}
              {doctor.registration ? `, ${doctor.registration}` : ""}
            </footer>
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

      {/* Doctor and English version. The disclaimer is in the footer. */}
      <section className="py-12">
        <div className={narrow}>
          <p className="font-body text-lg font-bold text-brand-ink">{doctor.name}</p>
          <p className="font-body text-[15px] text-brand-muted">
            {doctor.credentials} · {ui.doctorRole}
            {regNo ? ` · ${ui.registrationLabel} ${regNo}` : ""}
          </p>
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
