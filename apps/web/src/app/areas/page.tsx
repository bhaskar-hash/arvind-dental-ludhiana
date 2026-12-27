import { areaAlternates } from "@/lib/i18n-areas";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { StandardsBand } from "@/components/Standards";
import { areas } from "@/lib/areas";
import { business } from "@/lib/business";
import { formatRupees, implantFromFee, routineFees } from "@/lib/pricing";
import { pageTitle } from "@/lib/seo";
import { container, eyebrow, h1, lead } from "@/lib/styles";

export const metadata: Metadata = {
  title: pageTitle("Dentist for Ludhiana, Jagraon, Moga, Malerkotla & Phillaur"),
  description: `RedCity Dental Care in South Model Gram, Ludhiana, for patients from Ludhiana, Mullanpur Dakha, Jagraon, Phillaur, Moga and Malerkotla. Check-up ${formatRupees(routineFees.checkup)}, implants from ${formatRupees(implantFromFee)}.`,
  alternates: { canonical: `${business.siteUrl}/areas`, languages: areaAlternates(null) },
};

export default function AreasPage() {
  return (
    <main>
      <section className="bg-brand-warm pb-14 md:pb-20">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: "Home", path: "/" },
            { name: "Areas we serve", path: "/areas" },
          ]}
        />
        <div className={`${container} mt-6 md:mt-10`}>
          <p className={eyebrow}>Areas we serve</p>
          <h1 className={`${h1} max-w-3xl`}>One clinic in Ludhiana, for patients from across the area</h1>
          <p className={lead}>
            RedCity has a single clinic, at {business.streetAddress}, {business.addressLocality}. Each page below has the
            published prices, a Google Maps route from that town, and a simple plan for your visits.
          </p>
          <p className="mt-3">
            <Link href="/pa/areas" hrefLang="pa-IN" lang="pa-IN" className="font-gurmukhi text-sm font-semibold text-brand-red underline underline-offset-2">
              ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ
            </Link>
            <span className="mx-2 text-brand-line">|</span>
            <Link href="/hi/areas" hrefLang="hi-IN" lang="hi-IN" className="font-body text-sm font-semibold text-brand-red underline underline-offset-2">
              हिंदी में पढ़ें
            </Link>
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/areas/${a.slug}`}
                  className="group flex h-full items-center justify-between gap-4 rounded-[20px] border border-brand-line bg-white p-5 transition-colors hover:border-brand-red/40"
                >
                  <span>
                    <span className="block font-headline text-xl font-bold text-brand-ink">{a.name}</span>
                    <span className="mt-0.5 block font-body text-sm text-brand-muted">
                      <span className="font-gurmukhi">{a.punjabi}</span> · {a.hindi} · {a.district}
                    </span>
                  </span>
                  <Icon name="arrow" size={18} className="shrink-0 text-brand-red transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <StandardsBand />
    </main>
  );
}
