import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { OpenStatus } from "@/components/OpenStatus";
import { areas, directionsUrl } from "@/lib/areas";
import { business, whatsappLink } from "@/lib/business";
import { doctor } from "@/lib/doctor";
import { AREAS_UI, AREA_FEES, AREA_TREATMENTS, areaAlternates, localArea, townName } from "@/lib/i18n-areas";
import { LANG_INFO, LANGS, type Lang } from "@/lib/i18n";
import { formatRupees, implantFromFee, routineFees } from "@/lib/pricing";
import { buildDentistSchema, buildFaqSchema } from "@/lib/schema";
import { PAGES_UPDATED, pageTitle } from "@/lib/seo";
import { btn, container } from "@/lib/styles";

/** Punjabi and Hindi town pages: /pa/areas/<town>, /hi/areas/<town>. Text in lib/i18n-areas.ts. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => areas.map((a) => ({ lang, slug: a.slug })));
}

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  const lang = params.lang as Lang;
  const p = LANGS.includes(lang) ? localArea(lang, params.slug) : undefined;
  if (!p) return {};
  const url = `${business.siteUrl}/${lang}/areas/${p.area.slug}`;
  return {
    title: pageTitle(p.title),
    description: p.description,
    alternates: { canonical: url, languages: areaAlternates(p.area.slug) },
    openGraph: { title: p.title, description: p.description, url, locale: LANG_INFO[lang].ogLocale, type: "website" },
  };
}


export default function LocalAreaPage({ params }: { params: { lang: string; slug: string } }) {
  const lang = params.lang as Lang;
  const p = LANGS.includes(lang) ? localArea(lang, params.slug) : undefined;
  if (!p) notFound();
  const { area } = p;
  const t = AREAS_UI[lang];
  const font = lang === "pa" ? "font-gurmukhi" : "font-body";
  const h2 = `${font} text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-[1.3] text-brand-ink`;
  const url = `${business.siteUrl}/${lang}/areas/${area.slug}`;
  const waUrl = whatsappLink(p.whatsappMessage);
  const regNo = doctor.registration?.match(/([0-9A-Z]+)$/)?.[1];
  const others = areas.filter((a) => a.slug !== area.slug);

  return (
    <main lang={LANG_INFO[lang].hreflang} className={font}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { ...buildDentistSchema(), areaServed: areas.map((a) => ({ "@type": "City", name: a.name })) },
            {
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name: p.title,
              description: p.description,
              inLanguage: LANG_INFO[lang].hreflang,
              about: { "@id": `${business.siteUrl}/#dentist` },
              dateModified: PAGES_UPDATED,
              spatialCoverage: { "@type": "City", name: area.name, containedInPlace: { "@type": "State", name: "Punjab" } },
            },
            buildFaqSchema(p.faqs),
          ],
        }}
      />
      <section className="bg-brand-warm pb-14 md:pb-20">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: t.home, path: `/${lang}` },
            { name: t.areas, path: `/${lang}/areas` },
            { name: p.name, path: `/${lang}/areas/${area.slug}` },
          ]}
        />
        <div className={`${container} mt-6 grid gap-10 md:mt-10 md:grid-cols-[1.25fr_1fr] md:items-start md:gap-14`}>
          <div>
            <p className={`hero-in hero-in-1 ${font} text-sm font-bold text-brand-red`}>
              {p.eyebrow} · {p.district}
            </p>
            <h1 className={`hero-in hero-in-2 mt-3 ${font} text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.25] text-brand-ink`}>
              {p.h1}
            </h1>
            <p className="hero-in hero-in-3 mt-5 max-w-2xl text-lg leading-relaxed text-brand-muted">{p.intro}</p>
            <div className="hero-in hero-in-4 mt-7 flex flex-wrap gap-3">
              <a href={waUrl} className={`${btn.wa} ${font}`}>
                <Icon name="chat" />
                {t.sendPhotos}
              </a>
              <a href={directionsUrl(area)} className={`${btn.outline} ${font}`} target="_blank" rel="noopener noreferrer">
                <Icon name="navigate" />
                {p.directions}
              </a>
            </div>
            <p className="mt-5 font-body text-sm">
              <Link href={`/areas/${area.slug}`} hrefLang="en-IN" lang="en" className="font-semibold text-brand-red underline underline-offset-2">
                {t.readInEnglish}
              </Link>
            </p>
          </div>

          <aside className="hero-in hero-in-5 rounded-[24px] border border-brand-line bg-white p-6 shadow-[0_20px_50px_-30px_rgba(43,10,15,0.35)] sm:p-7">
            <p className="text-sm font-bold text-brand-muted">{t.clinic}</p>
            <p className="mt-2 font-headline text-xl font-bold text-brand-ink">{business.name}</p>
            <p className="mt-1 text-[15px] text-brand-muted">{t.whereValue}</p>
            <OpenStatus className="mt-3 font-body" />
            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-brand-warm p-4">
                <dt className="text-xs text-brand-muted">{t.checkupLabel}</dt>
                <dd className="font-headline text-2xl font-extrabold text-brand-ink">{formatRupees(routineFees.checkup)}</dd>
              </div>
              <div className="rounded-2xl bg-brand-warm p-4">
                <dt className="text-xs text-brand-muted">{t.implantsLabel}</dt>
                <dd className="font-headline text-2xl font-extrabold text-brand-ink">{formatRupees(implantFromFee)}</dd>
              </div>
            </dl>
            <p className="mt-4 font-body text-sm text-brand-muted">
              {doctor.name}, {doctor.credentials}
              {regNo ? ` · ${t.registrationLabel} ${regNo}` : ""}
            </p>
            <a href={`tel:${business.telephone}`} className={`${btn.primary} mt-5 w-full ${font}`}>
              <Icon name="phone" />
              {t.call}
            </a>
          </aside>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className={`${container} grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14`}>
          <div>
            <p className="text-sm font-bold text-brand-red">{t.pricesEyebrow}</p>
            <h2 className={`${h2} mt-2`}>{p.pricesHeading}</h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-muted">{t.pricesText}</p>
            <Link href={`/${lang}/cost-and-payment`} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-red">
              {t.fullPriceList} <Icon name="arrow" size={16} />
            </Link>
          </div>
          <ul className="divide-y divide-brand-line overflow-hidden rounded-[20px] border border-brand-line bg-white">
            {AREA_FEES[lang].map((f) => (
              <li key={f.item} className="flex items-center justify-between gap-4 px-5 py-4">
                <span className="text-[15px] font-semibold text-brand-ink">{f.item}</span>
                <span className="shrink-0 text-right">
                  <span className="block font-headline text-lg font-bold text-brand-ink">{f.price}</span>
                  {f.note ? <span className="block text-xs text-brand-muted">{f.note}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-warm py-16 md:py-24">
        <div className={container}>
          <p className="text-sm font-bold text-brand-red">{p.stepsEyebrow}</p>
          <h2 className={`${h2} mt-2 max-w-3xl`}>{t.stepsHeading}</h2>
          <ol className="mt-9 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-4">
            {p.steps.map((s, i) => (
              <li key={s.title} className="rounded-[20px] border border-brand-line bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red font-headline text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex items-start gap-4 rounded-[20px] border border-brand-gold/40 bg-[#FFF8E6] p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold text-brand-maroon">
              <Icon name="alert" size={18} />
            </span>
            <div>
              <p className="text-lg font-bold text-brand-ink">
                {t.tip} {p.tip.title}
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-brand-muted">{p.tip.body}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className={container}>
          <p className="text-sm font-bold text-brand-red">{t.treatmentsEyebrow}</p>
          <h2 className={`${h2} mt-2 max-w-3xl`}>{t.treatmentsHeading}</h2>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
            {AREA_TREATMENTS[lang].map((tr) => (
              <Link
                key={tr.href}
                href={tr.href}
                {...(tr.english ? { hrefLang: "en-IN" } : {})}
                className="group flex items-center justify-between gap-4 rounded-[20px] border border-brand-line bg-white p-5 transition-colors hover:border-brand-red/40 hover:bg-brand-warm"
              >
                <span>
                  <span className="block text-lg font-bold text-brand-ink">{tr.label}</span>
                  <span className="mt-1 block text-sm text-brand-muted">
                    {tr.line}
                    {tr.english ? ` ${t.inEnglish}` : ""}
                  </span>
                </span>
                <Icon name="arrow" size={18} className="shrink-0 text-brand-red transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-warm py-16 md:py-24">
        <div className={`${container} max-w-3xl`}>
          <p className="text-sm font-bold text-brand-red">{t.questions}</p>
          <h2 className={`${h2} mt-2`}>{p.faqHeading}</h2>
          <div className="mt-8">
            <FaqAccordion faqs={p.faqs} />
          </div>
        </div>
      </section>

      <section className="bg-brand-maroon py-14 text-white md:py-20">
        <div className={`${container} max-w-3xl text-center`}>
          <h2 className={`${font} text-[clamp(1.5rem,3vw,2.1rem)] font-bold leading-[1.3]`}>{p.photoHeading}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#E9DAD7]">{t.photoText}</p>
          <a href={waUrl} className={`${btn.wa} mt-7 ${font}`}>
            <Icon name="chat" />
            {t.photoButton}
          </a>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className={container}>
          <p className="text-sm font-semibold text-brand-muted">{t.otherTowns}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {others.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/${lang}/areas/${a.slug}`}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-brand-line px-4 text-sm font-medium text-brand-ink hover:border-brand-red hover:text-brand-red"
                >
                  {townName(lang, a)}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-brand-muted">{t.disclaimer}</p>
        </div>
      </section>
    </main>
  );
}
