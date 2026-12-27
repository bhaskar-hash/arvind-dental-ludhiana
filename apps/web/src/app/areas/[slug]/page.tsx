import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { OpenStatus } from "@/components/OpenStatus";
import { PhotoReviewCta } from "@/components/Sections";
import { PriceList } from "@/components/Standards";
import { areas, directionsUrl, getArea, type Area } from "@/lib/areas";
import { business, whatsappLink } from "@/lib/business";
import { doctor } from "@/lib/doctor";
import { implantWarranties, warrantyCheckupMonths } from "@/lib/policies";
import { formatRupees, implantFromFee, priceGuide, routineFees } from "@/lib/pricing";
import { buildDentistSchema, buildFaqSchema } from "@/lib/schema";
import { areaAlternates } from "@/lib/i18n-areas";
import { PAGES_UPDATED, pageTitle } from "@/lib/seo";
import { btn, container, eyebrow, h2 } from "@/lib/styles";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

function titleFor(area: Area) {
  return area.local
    ? `Dentist in Ludhiana with Published Prices · Implants from ${formatRupees(implantFromFee)}`
    : `Dentist for ${area.name} Patients · Implants from ${formatRupees(implantFromFee)}, Ludhiana`;
}

function descriptionFor(area: Area) {
  return area.local
    ? `RedCity Dental Care, South Model Gram, Ludhiana: check-up ${formatRupees(routineFees.checkup)}, implants from ${formatRupees(implantFromFee)}, written estimate before treatment, with ${doctor.name}, ${doctor.credentialsShort}.`
    : `Planning dental treatment from ${area.name}? RedCity in Ludhiana publishes its fees (check-up ${formatRupees(routineFees.checkup)}, implants from ${formatRupees(implantFromFee)}) and gives a written estimate before treatment.`;
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const area = getArea(params.slug);
  if (!area) return {};
  return {
    title: pageTitle(titleFor(area)),
    description: descriptionFor(area),
    alternates: { canonical: `${business.siteUrl}/areas/${area.slug}`, languages: areaAlternates(area.slug) },
  };
}

function faqsFor(area: Area) {
  const crown = (item: string) => priceGuide.find((p) => p.item === item)?.price;
  const pfm = crown("PFM crown");
  const zirconia = crown("Zirconia crown");
  const where = `${business.streetAddress}, ${business.addressLocality} (${business.landmark.toLowerCase()})`;
  const list = [
    area.local
      ? {
          question: "Where is RedCity Dental Care in Ludhiana?",
          answer: `At ${where}. It is open ${business.openingHours.join(" and ")}. The Google Maps link on this page opens a route from where you are.`,
        }
      : {
          question: `Is there a RedCity clinic in ${area.name}?`,
          answer: `No. RedCity has one clinic, at ${where}. Patients from ${area.name} visit the Ludhiana clinic; the Google Maps link on this page gives the route from ${area.name}.`,
        },
    {
      question: `How much does a dental implant cost${area.local ? " in Ludhiana" : ` for a patient from ${area.name}`}?`,
      answer: `Dental implants at RedCity start from ${formatRupees(implantFromFee)} per implant. The fee is the same wherever you live. Your total depends on how many implants you need, the implant option and whether bone grafting is needed, and you get it in writing after an examination, before treatment starts.`,
    },
    {
      question: "What does a check-up cost?",
      answer: `A check-up with ${doctor.name} costs ${formatRupees(routineFees.checkup)}. He examines your teeth, explains what, if anything, needs doing, and what each option costs.`,
    },
    ...(pfm && zirconia
      ? [
          {
            question: "How much is a crown (cap)?",
            answer: `PFM crowns start from ${formatRupees(pfm)} per tooth and zirconia crowns from ${formatRupees(zirconia)} per tooth.`,
          },
        ]
      : []),
    {
      question: area.local
        ? "Can Dr. Sahu look at my teeth before I book?"
        : `Can Dr. Sahu look at my teeth before I travel from ${area.name}?`,
      answer:
        "Yes. Send 3 clear photos (front smile, upper teeth, lower teeth) on WhatsApp. Dr. Sahu will personally review your photos and send you a voice message — this is not an automated diagnosis. Treatment is advised only after an examination at the clinic.",
    },
    {
      question: "Is the implant warranty valid if I live outside Ludhiana?",
      answer: `Yes. Your implant carries a ${implantWarranties.map((w) => w.label.replace(" warranty", "")).join(", ").replace(/, ([^,]*)$/, " or $1")} warranty, depending on the implant option. To keep it valid you need a check-up at the clinic every ${warrantyCheckupMonths} months, so plan those visits too.`,
    },
    {
      question: "Which languages can I speak at the clinic?",
      answer: `${business.languages.join(", ")}.`,
    },
  ];
  return list;
}

const TREATMENTS: { slug: string; label: string; line: (crown: (i: string) => number | null | undefined) => string }[] = [
  { slug: "dental-implants", label: "Dental implants", line: () => `From ${formatRupees(implantFromFee)} per implant` },
  { slug: "dentures-bridges", label: "Dentures & bridges", line: () => "Priced after examination, in writing" },
  { slug: "full-mouth-rehabilitation", label: "Full-mouth rehabilitation", line: () => "Itemised written plan before treatment" },
  {
    slug: "crowns",
    label: "Crowns (caps)",
    line: (c) => `PFM from ${formatRupees(c("PFM crown") ?? 0)}, zirconia from ${formatRupees(c("Zirconia crown") ?? 0)}`,
  },
  { slug: "root-canal-treatment", label: "Root canal treatment", line: () => "Priced after examination, in writing" },
];

export default function AreaPage({ params }: { params: { slug: string } }) {
  const area = getArea(params.slug);
  if (!area) notFound();
  const faqs = faqsFor(area);
  const crown = (item: string) => priceGuide.find((p) => p.item === item)?.price;
  const waUrl = whatsappLink(
    area.local
      ? "Hi Dr. Sahu, I'd like you to review photos of my teeth. I'll send 3 photos: front smile, upper teeth and lower teeth."
      : `Hi Dr. Sahu, I'm from ${area.name}. I'd like you to review photos of my teeth before I visit. I'll send 3 photos: front smile, upper teeth and lower teeth.`,
  );
  const others = areas.filter((a) => a.slug !== area.slug);
  const url = `${business.siteUrl}/areas/${area.slug}`;

  const steps = [
    {
      title: "Send 3 photos on WhatsApp",
      body: "Front smile, upper teeth, lower teeth. Dr. Sahu will personally review your photos and send you a voice message — this is not an automated diagnosis.",
    },
    {
      title: area.local ? "Book a time" : "Book a time before you travel",
      body: `Call ${business.telephoneShort}. The clinic is open ${business.openingHours.join(", ")}.`,
    },
    {
      title: "Examination and a written estimate",
      body: `The check-up is ${formatRupees(routineFees.checkup)}. X-rays are taken only when needed to diagnose. You leave with your options and their costs in writing, and nothing starts until you agree.`,
    },
    {
      title: "Treatment in planned visits",
      body: "Ask how many visits your treatment needs and how far apart they are. Implants and full-mouth treatment take several visits with healing time between, so you can plan your trips in advance.",
    },
  ];

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              ...buildDentistSchema(),
              areaServed: areas.map((a) => ({ "@type": "City", name: a.name })),
            },
            {
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name: titleFor(area),
              description: descriptionFor(area),
              inLanguage: "en-IN",
              about: { "@id": `${business.siteUrl}/#dentist` },
              dateModified: PAGES_UPDATED,
              spatialCoverage: { "@type": "City", name: area.name, containedInPlace: { "@type": "State", name: "Punjab" } },
            },
            buildFaqSchema(faqs),
          ],
        }}
      />
      <section className="bg-brand-warm pb-14 md:pb-20">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: "Home", path: "/" },
            { name: "Areas we serve", path: "/areas" },
            { name: area.name, path: `/areas/${area.slug}` },
          ]}
        />
        <div className={`${container} mt-6 grid gap-10 md:mt-10 md:grid-cols-[1.25fr_1fr] md:items-start md:gap-14`}>
          <div>
            <p className={`hero-in hero-in-1 ${eyebrow}`}>
              {area.local ? "Ludhiana" : `For patients from ${area.name}`} ·{" "}
              <span className="font-gurmukhi normal-case tracking-normal">{area.punjabi}</span> · {area.hindi}
            </p>
            <h1 className="hero-in hero-in-2 font-headline text-[clamp(2.2rem,4.4vw,3.4rem)] font-extrabold leading-[1.07] tracking-[-0.02em] text-brand-ink">
              {area.local ? "A dentist in Ludhiana who shows the price first" : `Dental treatment for ${area.name} patients, with the price shown first`}
            </h1>
            <p className="hero-in hero-in-3 mt-5 max-w-2xl font-body text-lg text-brand-muted">{area.intro}</p>
            <p className="mt-3">
              <Link href={`/pa/areas/${area.slug}`} hrefLang="pa-IN" lang="pa-IN" className="font-gurmukhi text-sm font-semibold text-brand-red underline underline-offset-2">
                ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ
              </Link>
              <span className="mx-2 text-brand-line">|</span>
              <Link href={`/hi/areas/${area.slug}`} hrefLang="hi-IN" lang="hi-IN" className="font-body text-sm font-semibold text-brand-red underline underline-offset-2">
                हिंदी में पढ़ें
              </Link>
            </p>
            <div className="hero-in hero-in-4 mt-7 flex flex-wrap gap-3">
              <a href={waUrl} className={btn.wa}>
                <Icon name="chat" />
                Send photos first
              </a>
              <a href={directionsUrl(area)} className={btn.outline} target="_blank" rel="noopener noreferrer">
                <Icon name="navigate" />
                {area.local ? "Directions" : `Directions from ${area.name}`}
              </a>
            </div>
          </div>

          <aside className="hero-in hero-in-5 rounded-[24px] border border-brand-line bg-white p-6 shadow-[0_20px_50px_-30px_rgba(43,10,15,0.35)] sm:p-7">
            <p className="font-body text-xs font-bold uppercase tracking-[0.14em] text-brand-muted">The clinic</p>
            <p className="mt-2 font-headline text-xl font-bold text-brand-ink">{business.name}</p>
            <p className="mt-1 font-body text-[15px] text-brand-muted">
              {business.streetAddress}, {business.addressLocality} {business.postalCode} · {business.landmark}
            </p>
            <OpenStatus className="mt-3" />
            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-brand-warm p-4">
                <dt className="font-body text-xs text-brand-muted">Check-up</dt>
                <dd className="font-headline text-2xl font-extrabold text-brand-ink">{formatRupees(routineFees.checkup)}</dd>
              </div>
              <div className="rounded-2xl bg-brand-warm p-4">
                <dt className="font-body text-xs text-brand-muted">Implants from</dt>
                <dd className="font-headline text-2xl font-extrabold text-brand-ink">{formatRupees(implantFromFee)}</dd>
              </div>
            </dl>
            <p className="mt-4 font-body text-sm text-brand-muted">
              {doctor.name}, {doctor.credentials}
              {doctor.registration ? ` · ${doctor.registration}` : ""}
            </p>
            <a href={`tel:${business.telephone}`} className={`${btn.primary} mt-5 w-full`}>
              <Icon name="phone" />
              Call {business.telephoneShort}
            </a>
          </aside>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className={`${container} grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14`}>
          <div>
            <p className={eyebrow}>Published prices</p>
            <h2 className={h2}>{area.local ? "What treatment costs" : `The same prices for ${area.name} and Ludhiana`}</h2>
            <p className="mt-4 font-body text-lg text-brand-muted">
              These are the clinic&apos;s published fees. Where a price depends on your teeth, it is given in writing after
              an examination, before any treatment starts.
            </p>
            <Link href="/cost-and-payment" className="mt-6 inline-flex items-center gap-1.5 font-body font-semibold text-brand-red">
              Full price guide, payment and membership plans <Icon name="arrow" size={16} />
            </Link>
          </div>
          <PriceList />
        </div>
      </section>

      <section className="bg-brand-warm py-16 md:py-24">
        <div className={container}>
          <p className={eyebrow}>{area.local ? "Your first visit" : `Planning visits from ${area.name}`}</p>
          <h2 className={`${h2} max-w-3xl`}>Four steps, with the cost clear before treatment</h2>
          <ol className="mt-9 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-[20px] border border-brand-line bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red font-headline text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-headline text-lg font-bold text-brand-ink">{s.title}</h3>
                <p className="mt-2 font-body text-[15px] leading-relaxed text-brand-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex items-start gap-4 rounded-[20px] border border-brand-gold/40 bg-[#FFF8E6] p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold text-brand-maroon">
              <Icon name="alert" size={18} />
            </span>
            <div>
              <p className="font-headline text-lg font-bold text-brand-ink">Tip: {area.tip.title}</p>
              <p className="mt-1 font-body text-[15px] text-brand-muted">{area.tip.body}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className={container}>
          <p className={eyebrow}>Treatments</p>
          <h2 className={`${h2} max-w-3xl`}>Treatments with a prosthodontist</h2>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
            {TREATMENTS.map((t) => (
              <Link
                key={t.slug}
                href={`/services/${t.slug}`}
                className="group flex items-center justify-between gap-4 rounded-[20px] border border-brand-line bg-white p-5 transition-colors hover:border-brand-red/40 hover:bg-brand-warm"
              >
                <span>
                  <span className="block font-headline text-lg font-bold text-brand-ink">{t.label}</span>
                  <span className="mt-1 block font-body text-sm text-brand-muted">{t.line(crown)}</span>
                </span>
                <Icon name="arrow" size={18} className="shrink-0 text-brand-red transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
            <Link
              href="/quality-and-safety"
              className="group flex items-center justify-between gap-4 rounded-[20px] bg-brand-maroon p-5 text-white"
            >
              <span>
                <span className="block font-headline text-lg font-bold">Quality & safety checks</span>
                <span className="mt-1 block font-body text-sm text-[#E9DAD7]">What to expect at the clinic, and what to ask</span>
              </span>
              <Icon name="shield" size={20} className="shrink-0 text-brand-gold" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-brand-warm py-16 md:py-24">
        <div className={`${container} max-w-3xl`}>
          <p className={eyebrow}>Questions</p>
          <h2 className={h2}>{area.local ? "Questions from Ludhiana patients" : `Questions from ${area.name} patients`}</h2>
          <div className="mt-8">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <PhotoReviewCta heading={area.local ? undefined : `In ${area.name}? Send photos before you travel.`} />

      <section className="bg-white py-12 md:py-16">
        <div className={container}>
          <p className="font-body text-sm font-semibold text-brand-muted">Pages for other towns</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {others.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/areas/${a.slug}`}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-brand-line px-4 font-body text-sm font-medium text-brand-ink hover:border-brand-red hover:text-brand-red"
                >
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
