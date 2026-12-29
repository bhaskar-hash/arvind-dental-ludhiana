import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { StandardsBand } from "@/components/Standards";
import { areaPlan } from "@/lib/area-plans";
import { areas } from "@/lib/areas";
import { business } from "@/lib/business";
import { areaAlternates } from "@/lib/i18n-areas";
import { formatRupees, implantFromFee, priceGuide, routineFees } from "@/lib/pricing";
import { buildDentistSchema, buildFaqSchema } from "@/lib/schema";
import { ogCard, pageTitle } from "@/lib/seo";
import { container, eyebrow, h1, h2, lead } from "@/lib/styles";

const checkup = formatRupees(routineFees.checkup);
const implants = formatRupees(implantFromFee);
const crowns = formatRupees(priceGuide.find((p) => p.item === "PFM crown")?.price ?? 0);

const TITLE = "Dentist for Ludhiana, Jagraon, Moga, Malerkotla & Phillaur";
const DESCRIPTION = `One dental clinic in Ludhiana for patients from Mullanpur Dakha, Jagraon, Phillaur, Moga and Malerkotla. Check-up ${checkup}, implants from ${implants}.`;

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `${business.siteUrl}/areas`, languages: areaAlternates(null) },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${business.siteUrl}/areas`, type: "website", locale: "en_IN", images: ogCard("areas") },
};

const FAQS = [
  {
    question: "Does RedCity have a branch in any of these towns?",
    answer: `No. There is one clinic, at ${business.streetAddress}, ${business.addressLocality}. Patients from the other towns travel to Ludhiana.`,
  },
  {
    question: "Do patients from outside Ludhiana pay different prices?",
    answer: `No. The fees are the same for everyone: check-up ${checkup}, crowns from ${crowns} per tooth and implants from ${implants} per implant.`,
  },
  {
    question: "How many trips will I need?",
    answer:
      "It depends on the treatment. A crown or a bridge usually takes about three visits over two to three weeks, dentures take a few weeks, and an implant takes at least four visits over several months. Your written plan lists your own visits.",
  },
  {
    question: "My town isn't on the list. Can I still come?",
    answer: `Yes. These pages only help with planning. Call ${business.telephoneShort}, or send photos of your teeth on WhatsApp first.`,
  },
];

export default function AreasPage() {
  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [buildDentistSchema(), buildFaqSchema(FAQS)] }} />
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
            RedCity has a single clinic, at {business.streetAddress}, {business.addressLocality}. Choose your town: each page
            has the published prices, the route, and a visit plan for the treatment patients often travel for.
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
                    <span className="mt-2.5 block font-body text-[15px] leading-relaxed text-brand-ink">
                      {areaPlan("en", a.slug).summary}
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
      <section className="bg-brand-warm py-16 md:py-24">
        <div className={`${container} max-w-3xl`}>
          <p className={eyebrow}>Coming from out of town</p>
          <h2 className={h2}>Questions before you travel</h2>
          <div className="mt-8">
            <FaqAccordion faqs={FAQS} />
          </div>
        </div>
      </section>
    </main>
  );
}
