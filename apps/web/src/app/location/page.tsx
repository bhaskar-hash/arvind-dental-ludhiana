import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClinicPhoto } from "@/components/ClinicPhoto";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HoursTable } from "@/components/HoursTable";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LanguageLinks } from "@/components/LanguageLinks";
import { OpenStatus } from "@/components/OpenStatus";
import { BookingForm } from "@/components/RequestForms";
import { areas } from "@/lib/areas";
import { business } from "@/lib/business";
import { hoursOn, hoursRows } from "@/lib/hours";
import { languageAlternates } from "@/lib/i18n";
import { formatRupees, routineFees } from "@/lib/pricing";
import { buildDentistSchema, buildFaqSchema } from "@/lib/schema";
import { ogCard, pageTitle } from "@/lib/seo";
import { btn, container, eyebrow, h1, h2, narrow } from "@/lib/styles";

const TITLE = "Dentist in South Model Gram, Ludhiana · Open on Sundays";
const DESCRIPTION = `RedCity Dental Care, ${business.streetAddress}, near South Model Town, Ludhiana. ${business.openingHours.join(", ")}. Directions, booking and what to bring.`;

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `${business.siteUrl}/location`, languages: languageAlternates("/location") },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${business.siteUrl}/location`,
    type: "website",
    locale: "en_IN",
    images: ogCard("location"),
  },
};

const FAQS = [
  {
    question: "Is RedCity Dental Care open on Sundays?",
    answer: `Yes, on Sundays from ${hoursOn(0)}. ${hoursRows()
      .filter((r) => r.days !== "Sunday")
      .map((r) => `${r.days}, ${r.hours}`)
      .join("; ")}.`,
  },
  {
    question: "Is the clinic open on public holidays?",
    answer: `Hours can change on public holidays, so call ${business.telephoneShort} before you set out.`,
  },
  {
    question: "Do I need an appointment?",
    answer: `Please book first, so that a time is kept for you. Call ${business.telephoneShort}, message on WhatsApp, or use the form on this page, and the clinic confirms the time with you. If you are in pain, call and say so.`,
  },
  {
    question: "How do I find the clinic?",
    answer: `Search for “${business.googleListedName}” on Google Maps, or open the directions link on this page. Look for a red three-storey building with the RedCity signboard. South Model Gram and South Model Town are next to each other and easy to mix up, so follow the pin rather than the street name.`,
  },
  {
    question: "What should I bring to the first visit?",
    answer:
      "Any past dental X-rays or reports, a list of the medicines you take, and your denture if you wear one. Tell Dr. Sahu about any medical condition or allergy before treatment.",
  },
  {
    question: "What does the first visit cost?",
    answer: `A check-up with Dr. Sahu is ${formatRupees(routineFees.checkup)}. If you need treatment, you get your options and their cost in writing, and nothing starts without your agreement.`,
  },
  { question: "Which languages can I speak at the clinic?", answer: "English, Punjabi or Hindi." },
];

const MAP_QUERY = `${business.googleListedName}, ${business.streetAddress}, ${business.addressLocality}, ${business.addressRegion} ${business.postalCode}`;

export default function LocationPage() {
  const tel = `tel:${business.telephone}`;
  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [buildDentistSchema(), buildFaqSchema(FAQS)] }} />

      {/* Hero */}
      <section className="bg-brand-warm pb-14 md:pb-20">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: "Home", path: "/" },
            { name: "Visit us", path: "/location" },
          ]}
        />
        <div className={`${container} mt-6 flex flex-wrap items-center gap-10 md:mt-10 md:gap-14`}>
          <div className="min-w-0 flex-[1_1_420px]">
            <p className={`hero-in hero-in-1 ${eyebrow}`}>Visit us</p>
            <h1 className={`hero-in hero-in-2 ${h1}`}>Your dentist in South Model Gram, Ludhiana</h1>
            <p className="hero-in hero-in-3 mt-5 font-body text-[19px] font-semibold text-brand-ink">
              {business.streetAddress}, {business.addressLocality}, {business.addressRegion} {business.postalCode}
            </p>
            <p className="hero-in hero-in-3 mt-2 font-body text-lg text-brand-muted">
              Look for the red three-storey building with the RedCity signboard, near South Model Town. The clinic is open
              seven days a week, Sundays included.
            </p>
            <LanguageLinks path="/location" className="hero-in hero-in-3 mt-2" />
            <div className="hero-in hero-in-4 mt-8 flex flex-wrap gap-3">
              <a href={business.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className={btn.primary}>
                <Icon name="navigate" size={18} />
                Get directions
              </a>
              <a href={tel} className={btn.outline}>
                Call {business.telephoneShort}
              </a>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_520px]">
            <ClinicPhoto priority sizes="(min-width: 1024px) 560px, 100vw" className="block aspect-[4/3] w-full rounded-[26px] object-cover shadow-[0_30px_60px_-30px_rgba(43,10,15,0.45)]" />
          </div>
        </div>
      </section>

      {/* Info cards */}
      <section className="py-14 md:py-20">
        <div className={`${container} grid gap-5 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1.1fr_1fr]`}>
          <div className="rounded-[22px] border border-brand-line p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand-blush text-brand-red">
              <Icon name="clock" size={22} />
            </span>
            <h2 className="mb-2 mt-4 font-headline text-[21px] font-bold">Clinic hours</h2>
            <HoursTable note={false} className="font-body" />
            <OpenStatus className="mt-3 font-body" />
            <p className="mt-1 font-body text-sm text-brand-muted">On public holidays, please call before you visit.</p>
          </div>
          <div className="rounded-[22px] border border-brand-line p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand-blush text-brand-red">
              <Icon name="phone" size={22} />
            </span>
            <h2 className="mb-2 mt-4 font-headline text-[21px] font-bold">Call or WhatsApp</h2>
            <a href={tel} className="block font-body text-xl font-bold text-brand-red">
              {business.telephoneDisplay}
            </a>
            <p className="mt-1.5 font-body text-[15px] text-brand-muted">In English, Punjabi or Hindi.</p>
          </div>
          <div className="rounded-[22px] border border-brand-line p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand-blush text-brand-red">
              <Icon name="pin" size={22} />
            </span>
            <h2 className="mb-2 mt-4 font-headline text-[21px] font-bold">Finding us</h2>
            <p className="font-body text-[15px] text-brand-muted">
              On Google Maps the clinic is listed as “{business.googleListedName}”.
            </p>
            <p className="mt-3 font-body text-sm text-brand-muted">
              Coming from{" "}
              {areas
                .filter((a) => !a.local)
                .map((a, i, list) => (
                  <span key={a.slug}>
                    <Link href={`/areas/${a.slug}`} className="font-semibold text-brand-red hover:underline">
                      {a.name}
                    </Link>
                    {i < list.length - 2 ? ", " : i === list.length - 2 ? " or " : ""}
                  </span>
                ))}
              ? See the route and a visit plan.
            </p>
          </div>
          <div className="rounded-[22px] bg-brand-red p-7 text-white">
            <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#8E1626]">
              <Icon name="alert" size={22} />
            </span>
            <h2 className="mb-2 mt-4 font-headline text-[21px] font-bold">Dental emergency?</h2>
            <p className="font-body text-[15px] text-[#F7E3E1]">
              Severe pain, swelling, or a broken or knocked-out tooth: call us first.
            </p>
            <Link href="/resources#emergency" className="mt-3 inline-flex font-body font-bold text-white underline">
              First-aid guide
            </Link>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 md:pb-24">
        <div className={container}>
          <div className="overflow-hidden rounded-3xl border border-brand-line">
            <iframe
              title={`Map showing ${business.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[380px] w-full sm:h-[440px]"
            />
          </div>
          <a
            href={business.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 font-body font-semibold text-brand-red"
          >
            Open in Google Maps <Icon name="arrow" size={16} strokeWidth={2.2} />
          </a>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="scroll-mt-20 bg-brand-warm py-16 md:py-24">
        <div className={`${container} flex flex-wrap items-start gap-14`}>
          <div className="min-w-0 flex-[1_1_380px]">
            <p className={eyebrow}>Book a consultation</p>
            <h2 className={h2}>Choose a time that suits you. We&apos;ll confirm it with you.</h2>
            <p className="mt-4 font-body text-[17px] text-brand-muted">
              Prefer to talk now? Call{" "}
              <a href={tel} className="font-bold text-brand-red">
                {business.telephoneShort}
              </a>
              , or message us on WhatsApp.
            </p>
            <a href={business.whatsappUrl} className={`${btn.wa} mt-6`}>
              <Icon name="chat" size={19} />
              Message on WhatsApp
            </a>
          </div>
          <div className="min-w-0 flex-[1_1_480px]">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Questions before a visit */}
      <section className="bg-white py-16 md:py-24">
        <div className={narrow}>
          <p className={eyebrow}>Before you come</p>
          <h2 className={h2}>Questions about your visit</h2>
          <div className="mt-8">
            <FaqAccordion faqs={FAQS} />
          </div>
        </div>
      </section>
    </main>
  );
}
