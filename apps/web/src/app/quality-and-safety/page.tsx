import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PhotoReviewCta } from "@/components/Sections";
import { PriceList } from "@/components/Standards";
import { business } from "@/lib/business";
import { doctor } from "@/lib/doctor";
import {
  implantWarranties,
  refundWorkingDays,
  rescheduleNoticeHours,
  warrantyCheckupMonths,
} from "@/lib/policies";
import { formatRupees, implantFromFee, payByText, payment, routineFees } from "@/lib/pricing";
import { clinicSafetySteps, generalChecklist, safetyConfirmedOn } from "@/lib/safety";
import { buildFaqSchema } from "@/lib/schema";
import { ogCard, pageTitle, pageUpdated } from "@/lib/seo";
import { btn, container, eyebrow, h1, h2, lead, narrow } from "@/lib/styles";

const TITLE = "Dental Prices and Safety Checks in Ludhiana";
const DESCRIPTION = `Published fees (check-up ${formatRupees(routineFees.checkup)}, implants from ${formatRupees(implantFromFee)}), a written estimate first, a registered prosthodontist, and the safety checks to ask about.`;

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `${business.siteUrl}/quality-and-safety` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${business.siteUrl}/quality-and-safety`, type: "website", images: ogCard("quality") },
};

const confirmedSteps = clinicSafetySteps.filter((s) => s.confirmed);

const faqs = [
  {
    question: "Will I know the cost before treatment starts?",
    answer: `Yes. The clinic's fees are published on this website, and after your examination you get a written estimate. Treatment starts only when you agree to it. You can pay by ${payByText}${payment.stagedPayments ? ", and longer treatment can be paid in stages" : ""}.`,
  },
  {
    question: "Who will treat me?",
    answer: `${doctor.name}, ${doctor.credentials}, ${doctor.registration ?? ""}. A prosthodontist is the dental specialist who plans and replaces teeth: implants, crowns, bridges, dentures and full-mouth treatment.`,
  },
  {
    question: "Do I need an X-ray?",
    answer: "Only when it is needed to diagnose. Dr. Sahu examines you first.",
  },
  {
    question: "What is the warranty on dental implants?",
    answer: `${implantWarranties.map((w) => w.label).join(", ").replace(/, ([^,]*)$/, " or $1")}, depending on the implant option, with a check-up every ${warrantyCheckupMonths} months. The full terms are on the patient policies page.`,
  },
  {
    question: "Can I ask how instruments are cleaned and sterilised?",
    answer: "Yes, and you should, at any dental clinic. The checklist on this page, from the American Dental Association, lists what every dental clinic should do between patients.",
  },
];

export default function QualityAndSafetyPage() {
  const url = `${business.siteUrl}/quality-and-safety`;
  const promises = [
    { icon: "receipt" as const, title: "Fees published online", body: `A check-up is ${formatRupees(routineFees.checkup)}. Cleaning is ${formatRupees(routineFees.cleaning)}. Implants start from ${formatRupees(implantFromFee)} per implant.` },
    { icon: "compare" as const, title: "Options explained, with costs", body: "Where there is more than one way to treat a tooth, you hear the options and what each costs, in plain words." },
    { icon: "card" as const, title: "Written estimate first", body: "After the examination you get the plan and its cost in writing. Nothing starts until you agree." },
    { icon: "calendar" as const, title: "Clear rescheduling and refunds", body: `Reschedule with ${rescheduleNoticeHours} hours' notice. Refunds reach your original payment method within ${refundWorkingDays} working days.` },
  ];
  const checks = [
    { title: "Examination before advice", body: `Treatment is advised only after Dr. Sahu has examined you. A check-up is ${formatRupees(routineFees.checkup)}.` },
    { title: "X-rays only when needed", body: "An X-ray is taken only when it is needed to diagnose." },
    { title: "Photos reviewed by Dr. Sahu", body: "Dr. Sahu will personally review your photos and send you a voice message — this is not an automated diagnosis." },
    { title: "Implant check-ups", body: `An implant needs a check-up every ${warrantyCheckupMonths} months, which also keeps its warranty valid.` },
  ];

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name: TITLE,
              description: DESCRIPTION,
              inLanguage: "en-IN",
              about: { "@id": `${business.siteUrl}/#dentist` },
              dateModified: pageUpdated("/quality-and-safety"),
              citation: { "@type": "CreativeWork", name: generalChecklist.source.title, url: generalChecklist.source.url, publisher: { "@type": "Organization", name: generalChecklist.source.publisher } },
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
            { name: "Quality & safety", path: "/quality-and-safety" },
          ]}
        />
        <div className={`${container} mt-6 md:mt-10`}>
          <h1>
            <span className={`hero-in hero-in-1 block ${eyebrow}`}>Dental prices and safety checks in {business.addressLocality}</span>
            <span className="sr-only">: </span>
            <span className={`hero-in hero-in-2 block ${h1} max-w-3xl`}>Know the price first, and ask about safety</span>
          </h1>
          <p className={`hero-in hero-in-3 ${lead}`}>
            This page sets out how RedCity works: what you pay, who treats you, what happens before any treatment, and
            what every dental clinic should do to keep you safe.
          </p>
          <div className="hero-in hero-in-4 mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p) => (
              <div key={p.title} className="rounded-[20px] border border-brand-line bg-white p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-blush text-brand-red">
                  <Icon name={p.icon} size={20} />
                </span>
                <p className="mt-4 font-headline text-lg font-bold text-brand-ink">{p.title}</p>
                <p className="mt-1.5 font-body text-[15px] leading-relaxed text-brand-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="prices" className="scroll-mt-24 bg-white py-16 md:py-24">
        <div className={`${container} grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14`}>
          <div>
            <p className={eyebrow}>Transparent prices</p>
            <h2 className={h2}>The fees, before you visit</h2>
            <p className="mt-4 font-body text-lg text-brand-muted">
              Where a price depends on your teeth, such as a root canal or dentures, it is given in writing after the
              examination. Implants are always quoted as &ldquo;from&rdquo; {formatRupees(implantFromFee)} per implant, because the
              total depends on how many you need and the implant option.
            </p>
            <Link href="/cost-and-payment" className={`${btn.outline} mt-7`}>
              Full price guide and payment options
            </Link>
          </div>
          <PriceList />
        </div>
      </section>

      <section id="specialist" className="scroll-mt-24 bg-brand-maroon py-16 text-white md:py-24">
        <div className={`${container} grid gap-10 md:grid-cols-2 md:items-center md:gap-14`}>
          <div>
            <p className="mb-3 font-body text-[13px] font-bold uppercase tracking-[0.14em] text-brand-gold">Who treats you</p>
            <h2 className="font-headline text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-[1.12]">
              A registered prosthodontist
            </h2>
            <p className="mt-4 font-body text-lg text-[#E9DAD7]">
              {doctor.name}, {doctor.credentials}
              {doctor.registration ? `, ${doctor.registration}` : ""}. Prosthodontics is the dental specialty that plans
              and replaces teeth.
            </p>
            <Link href="/about" className={`${btn.gold} mt-7`}>
              Meet Dr. Sahu
            </Link>
          </div>
          <ul className="grid gap-3">
            {doctor.education.map((e) => (
              <li key={e.qualification} className="flex items-start gap-4 rounded-[20px] bg-white/5 p-5 ring-1 ring-white/10">
                <Icon name="cap" size={22} className="mt-0.5 shrink-0 text-brand-gold" />
                <span>
                  <span className="block font-body font-semibold">{e.qualification}</span>
                  <span className="mt-0.5 block font-body text-sm text-[#CDBCB9]">
                    {e.institution}, {e.location}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="checks" className="scroll-mt-24 bg-white py-16 md:py-24">
        <div className={container}>
          <p className={eyebrow}>Before any treatment</p>
          <h2 className={`${h2} max-w-3xl`}>The checks that come first</h2>
          <ol className="mt-9 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-4">
            {checks.map((c, i) => (
              <li key={c.title} className="rounded-[20px] border border-brand-line bg-brand-warm p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red font-headline text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-headline text-lg font-bold text-brand-ink">{c.title}</h3>
                <p className="mt-2 font-body text-[15px] leading-relaxed text-brand-muted">{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="infection-control" className="scroll-mt-24 bg-brand-warm py-16 md:py-24">
        <div className={`${container} grid gap-10 md:grid-cols-2 md:gap-14`}>
          {confirmedSteps.length ? (
            <div>
              <p className={eyebrow}>Infection control at RedCity</p>
              <h2 className={h2}>What we do between patients</h2>
              <ul className="mt-8 grid gap-3">
                {confirmedSteps.map((s) => (
                  <li key={s.title} className="flex items-start gap-4 rounded-[20px] border border-brand-line bg-white p-5">
                    <Icon name="check" size={20} className="mt-0.5 shrink-0 text-brand-wa" />
                    <span>
                      <span className="block font-body font-semibold text-brand-ink">{s.title}</span>
                      <span className="mt-1 block font-body text-[15px] text-brand-muted">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {safetyConfirmedOn ? (
                <p className="mt-4 font-body text-sm text-brand-muted">Confirmed by Dr. Sahu on {safetyConfirmedOn}.</p>
              ) : null}
            </div>
          ) : (
            <div>
              <p className={eyebrow}>Infection control</p>
              <h2 className={h2}>What every dental clinic should do between patients</h2>
              <p className="mt-4 font-body text-lg text-brand-muted">
                This checklist is from the American Dental Association&apos;s guidance for patients. It applies to any
                dental clinic, so it is worth knowing wherever you are treated.
              </p>
              <Link href="/blog/how-to-choose-a-dentist-in-ludhiana" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-red">
                What to ask before you choose a dentist <Icon name="arrow" size={16} strokeWidth={2.2} />
              </Link>
            </div>
          )}
          <div className="rounded-[24px] border border-brand-line bg-white p-6 sm:p-8">
            <p className="font-body text-xs font-bold uppercase tracking-[0.14em] text-brand-muted">
              Checklist for any dental clinic
            </p>
            <ul className="mt-4 grid gap-3">
              {generalChecklist.items.map((item) => (
                <li key={item} className="flex items-start gap-3 font-body text-[15px] text-brand-ink">
                  <Icon name="shield" size={18} className="mt-0.5 shrink-0 text-brand-red" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 font-body text-sm text-brand-muted">
              Source:{" "}
              <a href={generalChecklist.source.url} className="underline underline-offset-2 hover:text-brand-red" target="_blank" rel="noopener noreferrer">
                {generalChecklist.source.title}, {generalChecklist.source.publisher}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="questions" className="scroll-mt-24 bg-white py-16 md:py-24">
        <div className={narrow}>
          <p className={eyebrow}>Questions</p>
          <h2 className={h2}>Questions about prices and safety</h2>
          <div className="mt-8">
            <FaqAccordion faqs={faqs} />
          </div>
          <p className="mt-8 font-body text-[15px] text-brand-muted">
            Full warranty, rescheduling and refund terms are on the{" "}
            <Link href="/policies" className="font-semibold text-brand-red underline-offset-2 hover:underline">
              patient policies
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      <PhotoReviewCta />
    </main>
  );
}
