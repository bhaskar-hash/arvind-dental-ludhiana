import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LanguageLinks } from "@/components/LanguageLinks";
import { DigitalWorkflow } from "@/components/Sections";
import { business, photoReviewUrl } from "@/lib/business";
import { doctor } from "@/lib/doctor";
import { languageAlternates } from "@/lib/i18n";
import { formatRupees, routineFees } from "@/lib/pricing";
import { buildDentistSchema, buildFaqSchema } from "@/lib/schema";
import { ogCard, pageTitle, pageUpdated } from "@/lib/seo";
import { clinicGallery } from "@/lib/site";
import { SOURCES } from "@/lib/sources";
import { btn, container, eyebrow, h2, narrow } from "@/lib/styles";

const url = `${business.siteUrl}/about`;
const TITLE = `${doctor.name}, MDS: Prosthodontist in ${business.addressLocality}`;
const DESCRIPTION = `Meet ${doctor.name}, ${doctor.credentials}, ${doctor.registration}: training, areas of work and what a prosthodontist does.`;

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: url, languages: languageAlternates("/about") },
  openGraph: { title: TITLE, description: DESCRIPTION, url, type: "profile", images: ogCard("about", `${doctor.name}, prosthodontist at ${business.name}`) },
};

/** What the specialty covers, with the page that explains each part. */
const SPECIALIST_WORK = [
  { label: "Dental implants", href: "/services/dental-implants" },
  { label: "Crowns", href: "/services/crowns" },
  { label: "Dentures and bridges", href: "/services/dentures-bridges" },
  { label: "Veneers", href: "/services/veneers" },
  { label: "Full-mouth treatment for worn or missing teeth", href: "/services/full-mouth-rehabilitation" },
];

const EVERYDAY_CARE = [
  { label: "Check-ups and cleaning", href: "/services/teeth-cleaning" },
  { label: "Fillings", href: "/services/tooth-fillings" },
  { label: "Root canal treatment", href: "/services/root-canal-treatment" },
  { label: "Children's dentistry", href: "/services/paediatric-dentistry" },
  { label: "Toothache and dental emergencies", href: "/services/emergency-dental-care" },
];

const FAQS = [
  {
    question: "What is a prosthodontist?",
    answer:
      "A dentist who has trained further in replacing and rebuilding teeth, with crowns, bridges, dentures, veneers and implants. In India the degree is the MDS in Prosthodontics and Crown & Bridge, taken after the BDS.",
  },
  {
    question: "Can I see Dr. Sahu for a check-up or a filling?",
    answer: `Yes. RedCity looks after everyday dental care too. A check-up is ${formatRupees(routineFees.checkup)} and a cleaning is ${formatRupees(routineFees.cleaning)}. The price of a filling depends on its size, so you get it after the examination.`,
  },
  {
    question: "Where did Dr. Sahu train?",
    answer: `${doctor.education
      .map((e) => `${e.qualification.includes("MDS") ? "MDS" : "BDS"} at ${e.institution}, ${e.location}`)
      .join(", then ")}.`,
  },
  {
    question: "How do I know a dentist is registered?",
    answer: `Ask for the registration number. Under India's code of ethics for dentists, it should be on show in the clinic and printed on prescriptions and receipts. Dr. Sahu's is ${doctor.registration?.replace("Registration No. ", "")}.`,
  },
  {
    question: "Can I ask about my teeth before I visit?",
    answer:
      "Yes. Send 3 photos on WhatsApp. Dr. Sahu will personally review your photos and send you a voice message — this is not an automated diagnosis.",
  },
];

/** A page about one person at the clinic, for search engines. */
const profileSchema = {
  "@type": "ProfilePage",
  "@id": `${url}#page`,
  url,
  name: TITLE,
  dateModified: pageUpdated("/about"),
  mainEntity: { "@id": `${url}#doctor` },
};

function WorkList({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="rounded-[20px] border border-brand-line bg-white p-6">
      <h3 className="font-headline text-lg font-bold">{title}</h3>
      <ul className="mt-3 divide-y divide-brand-line">
        {items.map((x) => (
          <li key={x.href}>
            <Link href={x.href} className="group flex min-h-[48px] items-center justify-between gap-3 py-2 font-semibold hover:text-brand-red">
              {x.label}
              <Icon name="chevronRight" size={18} className="shrink-0 text-brand-red transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [buildDentistSchema({ portrait: true }), profileSchema, buildFaqSchema(FAQS)] }} />

      {/* Who */}
      <section className="overflow-hidden bg-brand-warm pb-16 md:pb-24">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: "Home", path: "/" },
            { name: "About Dr. Sahu", path: "/about" },
          ]}
        />
        <div className={`${container} mt-6 grid items-center gap-14 md:mt-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20`}>
          <div>
            <h1>
              <span className={`hero-in hero-in-1 block ${eyebrow}`}>Prosthodontist in {business.addressLocality}</span>
              <span className="sr-only">: </span>
              <span className="hero-in hero-in-2 block font-headline text-[clamp(2.5rem,5vw,3.9rem)] font-extrabold leading-[1.04] tracking-[-0.02em]">
                {doctor.name}
              </span>
            </h1>
            <p className="mt-3.5 text-[17px] font-semibold text-brand-red">{doctor.credentials}</p>
            {doctor.registration ? <p className="mt-1 text-[15px] text-brand-muted">{doctor.registration}</p> : null}
            <p className="hero-in hero-in-3 mt-6 max-w-[36rem] text-lg leading-relaxed text-[#3E3536]">{doctor.intro}</p>
            <LanguageLinks path="/about" className="mt-4" />
            <div className="hero-in hero-in-4 mt-8 flex flex-wrap gap-3">
              <Link href={business.bookHref} className={btn.primary}>
                Book a consultation
              </Link>
              <a href={photoReviewUrl} className={btn.outline}>
                Send photos for review
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[340px] lg:mr-6">
            <div aria-hidden className="absolute -right-5 -top-5 bottom-5 left-5 rounded-[30px] border-2 border-brand-gold" />
            <picture>
              <source srcSet={doctor.photo.webp} type="image/webp" />
              <img
                src={doctor.photo.fallback}
                width={doctor.photo.width}
                height={doctor.photo.height}
                alt={doctor.photo.alt}
                fetchPriority="high"
                className="relative block aspect-[3/4] w-full rounded-[28px] object-cover object-top shadow-[0_30px_60px_-24px_rgba(43,10,15,0.45)]"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* What the specialty is */}
      <section id="prosthodontist" className="scroll-mt-24 py-16 md:py-24">
        <div className={`${container} grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16`}>
          <div>
            <h2 className={h2}>What does a prosthodontist do?</h2>
            <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-[#3E3536]">
              <p>
                A prosthodontist is a dentist who has trained further in <strong>replacing and rebuilding teeth</strong>.
                In India that is the MDS in Prosthodontics and Crown &amp; Bridge, taken after the BDS.
              </p>
              <p>
                General dentists fit crowns, bridges and dentures as well. The extra training matters most when a lot has
                to be planned together: several missing teeth, badly worn teeth, or implants that must line up with your
                bite.
              </p>
              <p>
                At RedCity, {doctor.name} plans that work and looks after everyday dental care too, so you can come for a
                check-up as well as a full set of teeth.
              </p>
            </div>
            <p className="mt-5 text-sm text-brand-muted">
              Source:{" "}
              <a
                href={SOURCES.ccProsthodontics.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-red underline underline-offset-4"
              >
                {SOURCES.ccProsthodontics.title}
              </a>
              , {SOURCES.ccProsthodontics.publisher}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <WorkList title="Replacing and rebuilding teeth" items={SPECIALIST_WORK} />
            <WorkList title="Everyday dental care" items={EVERYDAY_CARE} />
          </div>
        </div>
      </section>

      {/* Training + areas of work */}
      <section id="training" className="scroll-mt-24 bg-brand-warm py-16 md:py-24">
        <div className={`${container} grid gap-14 lg:grid-cols-2`}>
          <div>
            <h2 className={h2}>Education and training</h2>
            <ol className="mt-8">
              {doctor.education
                .slice()
                .reverse()
                .map((e, i, all) => (
                  <li key={e.institution} className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${
                          i === 0 ? "bg-brand-red text-white" : "bg-brand-blush text-brand-red"
                        }`}
                      >
                        <Icon name="cap" size={22} strokeWidth={1.8} />
                      </span>
                      {i < all.length - 1 ? <span aria-hidden className="min-h-10 w-0.5 flex-1 bg-brand-line" /> : null}
                    </div>
                    <div className={i < all.length - 1 ? "pb-8" : ""}>
                      <h3 className="mt-1.5 font-headline text-[21px] font-bold">{e.qualification.split(",")[0]}</h3>
                      {e.qualification.includes(",") ? (
                        <p className="mt-0.5 font-semibold text-brand-red">{e.qualification.split(", ").slice(1).join(", ")}</p>
                      ) : null}
                      <p className="mt-1 text-brand-muted">
                        {e.institution}, {e.location}
                      </p>
                    </div>
                  </li>
                ))}
            </ol>
          </div>
          <div>
            <h2 className={h2}>Areas of work</h2>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {doctor.expertise.map((x) => (
                <li key={x} className="rounded-full border border-brand-line bg-white px-[18px] py-2.5 text-[15px] font-semibold">
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[17px] leading-relaxed text-[#3E3536]">{doctor.approach}</p>
          </div>
        </div>
      </section>

      {/* Digital work */}
      <section className="py-16 md:py-24">
        <div className={container}>
          <DigitalWorkflow />
        </div>
      </section>

      {/* In Dr. Sahu's own words, in Punjabi */}
      <section className="bg-brand-maroon py-16 text-white md:py-24">
        <div className="mx-auto max-w-[900px] px-6">
          <h2 lang="pa" className="mb-5 font-gurmukhi text-[15px] font-semibold tracking-[0.04em] text-brand-gold">
            ਡਾ. ਸਾਹੂ ਦਾ ਸੁਨੇਹਾ
          </h2>
          <blockquote>
            <p lang="pa" className="font-gurmukhi text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.75] text-brand-gold-light">
              “{doctor.punjabi.quote}”
            </p>
            <div className="mt-7 flex flex-col gap-3.5">
              {doctor.punjabi.paragraphs.map((p) => (
                <p key={p} lang="pa" className="font-gurmukhi text-lg font-medium leading-[1.95] text-[#EADAD7]">
                  {p}
                </p>
              ))}
            </div>
          </blockquote>
          <p className="mt-8 text-[15px] text-[#CDB8B5]">
            {doctor.name}, {doctor.credentials}
            {doctor.registration ? `, ${doctor.registration}` : ""}
          </p>
        </div>
      </section>

      {/* The clinic */}
      <section className="py-16 md:py-24">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14`}>
          {clinicGallery.map((p) => (
            <picture key={p.fallback}>
              <source srcSet={p.webp} type="image/webp" />
              <img
                src={p.fallback}
                width={p.width}
                height={p.height}
                alt={p.alt}
                loading="lazy"
                className="block aspect-[4/3] w-full rounded-[20px] object-cover"
              />
            </picture>
          ))}
          <div>
            <h2 className={h2}>The clinic</h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-muted">
              {business.name} is at {business.streetAddress}, {business.addressLocality}, {business.addressRegion}{" "}
              {business.postalCode}. Look for the red building.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/location" className={btn.outline}>
                <Icon name="pin" size={18} />
                Hours and directions
              </Link>
              <Link href="/quality-and-safety" className={btn.outline}>
                <Icon name="shield" size={18} />
                Prices and safety checks
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="bg-brand-warm py-16 md:py-24">
        <div className={narrow}>
          <h2 className={h2}>Questions about Dr. Sahu</h2>
          <div className="mt-8">
            <FaqAccordion faqs={FAQS} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-red py-14 text-white md:py-20">
        <div className={`${container} flex flex-wrap items-center justify-between gap-8`}>
          <div className="min-w-0 flex-[1_1_480px]">
            <h2 className="font-headline text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-[1.15]">
              Talk to Dr. Sahu about your teeth
            </h2>
            <p className="mt-3.5 text-[17px] text-[#F7E3E1]">
              Book a consultation, or send 3 photos on WhatsApp first. Dr. Sahu will personally review your photos and
              send you a voice message — this is not an automated diagnosis.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={business.bookHref} className={btn.white}>
              Book a consultation
            </Link>
            <a href={photoReviewUrl} className={btn.whiteOutline}>
              Send photos on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
