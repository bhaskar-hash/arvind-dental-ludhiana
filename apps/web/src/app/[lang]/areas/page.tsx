import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { areas } from "@/lib/areas";
import { business } from "@/lib/business";
import { AREAS_UI, areaAlternates, localArea, townName } from "@/lib/i18n-areas";
import { LANG_INFO, LANGS, type Lang } from "@/lib/i18n";
import { buildDentistSchema, buildFaqSchema } from "@/lib/schema";
import { ogCard, pageTitle } from "@/lib/seo";
import { container } from "@/lib/styles";

/** Punjabi and Hindi hubs: /pa/areas, /hi/areas. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = params.lang as Lang;
  if (!LANGS.includes(lang)) return {};
  const t = AREAS_UI[lang];
  const url = `${business.siteUrl}/${lang}/areas`;
  return {
    title: pageTitle(t.hubTitle),
    description: t.hubDescription,
    alternates: { canonical: url, languages: areaAlternates(null) },
    openGraph: {
      title: t.hubTitle,
      description: t.hubDescription,
      url,
      locale: LANG_INFO[lang].ogLocale,
      type: "website",
      images: ogCard(`${lang}-areas`),
    },
  };
}

export default function LocalAreasHub({ params }: { params: { lang: string } }) {
  const lang = params.lang as Lang;
  if (!LANGS.includes(lang)) notFound();
  const t = AREAS_UI[lang];
  const font = lang === "pa" ? "font-gurmukhi" : "font-body";
  return (
    <main lang={LANG_INFO[lang].hreflang} className={font}>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [buildDentistSchema(), buildFaqSchema(t.hubFaqs)] }} />
      <section className="bg-brand-warm pb-16 md:pb-24">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: t.home, path: `/${lang}` },
            { name: t.areas, path: `/${lang}/areas` },
          ]}
        />
        <div className={`${container} mt-6 md:mt-10`}>
          <p className="text-sm font-bold text-brand-red">{t.areas}</p>
          <h1 className={`mt-3 max-w-3xl ${font} text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.25] text-brand-ink`}>{t.hubH1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-muted">{t.hubLead}</p>
          <p className="mt-4 font-body text-sm">
            <Link href="/areas" hrefLang="en-IN" lang="en" className="font-semibold text-brand-red underline underline-offset-2">
              {t.readInEnglish}
            </Link>
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {areas.map((a) => {
              const p = localArea(lang, a.slug);
              return (
                <li key={a.slug}>
                  <Link
                    href={`/${lang}/areas/${a.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-[20px] border border-brand-line bg-white p-5 transition-colors hover:border-brand-red/40"
                  >
                    <span>
                      <span className="block text-xl font-bold text-brand-ink">{townName(lang, a)}</span>
                      <span className="mt-0.5 block text-sm text-brand-muted">
                        {p?.district} · <span className="font-body">{a.name}</span>
                      </span>
                      <span className="mt-2 block text-[15px] leading-relaxed text-brand-ink">{p?.plan.summary}</span>
                    </span>
                    <Icon name="arrow" size={18} className="shrink-0 text-brand-red transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className={`${container} max-w-3xl`}>
          <h2 className={`${font} text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-[1.3] text-brand-ink`}>{t.hubFaqHeading}</h2>
          <div className="mt-8">
            <FaqAccordion faqs={t.hubFaqs} font={font} />
          </div>
        </div>
      </section>
    </main>
  );
}
