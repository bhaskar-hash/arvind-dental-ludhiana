import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { areas } from "@/lib/areas";
import { business } from "@/lib/business";
import { PA_AREAS_UI as t, areaAlternates, paArea } from "@/lib/i18n-areas";
import { pageTitle } from "@/lib/seo";
import { container } from "@/lib/styles";

/** Punjabi hub: /pa/areas. */
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "pa" }];
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (params.lang !== "pa") return {};
  const url = `${business.siteUrl}/pa/areas`;
  return {
    title: pageTitle(t.hubTitle),
    description: t.hubDescription,
    alternates: { canonical: url, languages: areaAlternates(null) },
    openGraph: { title: t.hubTitle, description: t.hubDescription, url, locale: "pa_IN", type: "website" },
  };
}

export default function PaAreasHub({ params }: { params: { lang: string } }) {
  if (params.lang !== "pa") notFound();
  return (
    <main lang="pa-IN" className="font-gurmukhi">
      <section className="bg-brand-warm pb-16 md:pb-24">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: t.home, path: "/pa" },
            { name: t.areas, path: "/pa/areas" },
          ]}
        />
        <div className={`${container} mt-6 md:mt-10`}>
          <p className="text-sm font-bold text-brand-red">{t.areas}</p>
          <h1 className="mt-3 max-w-3xl font-gurmukhi text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.25] text-brand-ink">{t.hubH1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-muted">{t.hubLead}</p>
          <p className="mt-4 font-body text-sm">
            <Link href="/areas" hrefLang="en-IN" lang="en" className="font-semibold text-brand-red underline underline-offset-2">
              {t.readInEnglish}
            </Link>
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {areas.map((a) => {
              const p = paArea(a.slug);
              return (
                <li key={a.slug}>
                  <Link
                    href={`/pa/areas/${a.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-[20px] border border-brand-line bg-white p-5 transition-colors hover:border-brand-red/40"
                  >
                    <span>
                      <span className="block text-xl font-bold text-brand-ink">{a.punjabi}</span>
                      <span className="mt-1 block text-sm text-brand-muted">
                        {p?.district} · <span className="font-body">{a.name}</span>
                      </span>
                    </span>
                    <Icon name="arrow" size={18} className="shrink-0 text-brand-red transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
