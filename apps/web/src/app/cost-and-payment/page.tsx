import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DraftBanner } from "@/components/DraftBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LanguageLinks } from "@/components/LanguageLinks";
import { MembershipPlans } from "@/components/MembershipPlans";
import { ON_THIS_PAGE_ANCHOR, OnThisPage } from "@/components/OnThisPage";
import { PlanTable } from "@/components/PlanTable";
import { Reveal } from "@/components/Reveal";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { PhotoReviewCta } from "@/components/Sections";
import { business } from "@/lib/business";
import { languageAlternates } from "@/lib/i18n";
import {
  crownFromFee,
  formatRupees,
  implantFromFee,
  payment,
  priceGuide,
  pricingApproved,
  routineFees,
  type PriceGuideItem,
} from "@/lib/pricing";
import { buildFaqSchema } from "@/lib/schema";
import { ogCard, pageTitle } from "@/lib/seo";
import { btn, card, container, eyebrow, h2, lead, narrow } from "@/lib/styles";

const checkup = formatRupees(routineFees.checkup);
const cleaning = formatRupees(routineFees.cleaning);
const implant = formatRupees(implantFromFee);
const pfm = formatRupees(crownFromFee.pfm);
const zirconia = formatRupees(crownFromFee.zirconia);

const title = "Dental Treatment Cost in Ludhiana: Price List & Plans";
const description = `Dental prices at RedCity in Ludhiana: check-up ${checkup}, cleaning ${cleaning}, crowns from ${pfm} per tooth, implants from ${implant}. What each includes and what can change it.`;

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: `${business.siteUrl}/cost-and-payment`, languages: languageAlternates("/cost-and-payment") },
  openGraph: { title, description, url: `${business.siteUrl}/cost-and-payment`, type: "website", images: ogCard("prices", "Dental prices at RedCity Dental Care, Ludhiana") },
  robots: pricingApproved ? undefined : { index: false, follow: false },
};

const COST_FAQS = [
  {
    question: "What do common dental treatments cost at RedCity?",
    answer: `A check-up with Dr. Sahu is ${checkup} and a cleaning is ${cleaning}. Crowns start from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth, and dental implants from ${implant} per implant. Fillings, root canals, extractions, dentures and whitening are quoted in writing after an examination.`,
  },
  {
    question: "Can you tell me the price over the phone?",
    answer:
      "We can share starting prices, like those in the price guide. An exact figure needs an examination, because it depends on your teeth, gums and bone.",
  },
  {
    question: "Will the cost change once treatment starts?",
    answer:
      "You agree the plan and its cost before we begin. If something new comes up, Dr. Sahu explains it and your options first, and nothing extra is done without your agreement.",
  },
  {
    question: "Is a cheaper option always worse?",
    answer:
      "Not necessarily. A PFM crown, for example, is a good, strong choice for back teeth. Dr. Sahu tells you where paying more makes a difference and where it doesn't.",
  },
  {
    question: "Can I pay in stages?",
    answer:
      "Yes, for longer treatment such as implants: you pay at each stage rather than all at once. You can pay by UPI, debit or credit card, or cash.",
  },
  {
    question: "Is the membership dental insurance?",
    answer:
      "No. It's a prepaid membership: set visits are included and you pay member prices on treatment. It does not pay for treatment the way insurance does.",
  },
  {
    question: "Will insurance pay for my dental treatment?",
    answer:
      "Often not. Health insurance in India commonly leaves out routine dental care, and may pay only when an accident or illness needs treatment in hospital. Read the dental section of your policy, or ask your insurer. Before treatment you get a written estimate, and longer treatment can be paid for in stages.",
  },
];

/** The five prices people ask for most, beside the heading. */
const AT_A_GLANCE = [
  { item: "Check-up with Dr. Sahu", price: checkup },
  { item: "Cleaning", price: cleaning },
  { item: "PFM crown, per tooth", price: `from ${pfm}` },
  { item: "Zirconia crown, per tooth", price: `from ${zirconia}` },
  { item: "Dental implant, each", price: `from ${implant}` },
];

const STEPS = [
  {
    title: "Check-up",
    price: checkup,
    body: "Dr. Sahu examines your teeth and gums and tells you what, if anything, needs doing.",
  },
  {
    title: "Written estimate",
    body: "Every option that could work for you, with what each one costs. Take it home and think it over.",
  },
  {
    title: "You decide",
    body: "Treatment starts only when you agree the plan and its cost. Nothing extra is done without asking you.",
  },
];

const WAITING = [
  { when: "Found at a check-up", what: "A small cavity usually needs only a filling.", cost: "One simple repair" },
  {
    when: "Left for months",
    what: "Decay can reach the nerve and cause pain or infection. The tooth may then need a root canal.",
    cost: "More visits, higher cost",
  },
  {
    when: "After a root canal",
    what: `A back tooth often needs a crown to protect it, from ${pfm} per tooth*.`,
    cost: "A crown as well",
  },
];

const TOC = [
  { id: "prices", label: "Price list" },
  { id: "how-it-works", label: "How it works" },
  { id: "membership", label: "Membership plans" },
  { id: "calculator", label: "Savings calculator" },
  { id: "pay", label: "Ways to pay" },
  { id: "questions", label: "Questions" },
];

function priceText(row: PriceGuideItem) {
  if (row.price === null) return "After examination";
  return [row.from ? "from" : null, formatRupees(row.price), row.unit].filter(Boolean).join(" ");
}

export default function CostAndPaymentPage() {
  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", ...buildFaqSchema(COST_FAQS) }} />

      {pricingApproved ? null : (
        <DraftBanner>
          Membership prices, discounts and the routine fees used in the calculator are
          proposals. This page is hidden from search engines and menus until approved.
        </DraftBanner>
      )}

      {/* Hero */}
      <section className="bg-brand-warm pb-14 md:pb-20">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: "Home", path: "/" },
            { name: "Prices & plans", path: "/cost-and-payment" },
          ]}
        />
        <div className={`${container} mt-6 flex flex-wrap items-center gap-10 md:mt-10 md:gap-14`}>
          <div className="min-w-0 flex-[1_1_480px]">
            <h1>
              <span className={`hero-in hero-in-1 block ${eyebrow}`}>Dental treatment costs in Ludhiana</span>
              <span className="sr-only">: </span>
              <span className="hero-in hero-in-2 block font-headline text-[clamp(2.3rem,4.6vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.02em]">
                Clear prices, <span className="text-brand-red">before you begin.</span>
              </span>
            </h1>
            <p className="hero-in hero-in-3 mt-5 max-w-[600px] font-body text-[19px] text-brand-muted">
              See what treatment costs at RedCity, what each price includes, and what can change it. You get a written
              estimate before anything starts.
            </p>
            <LanguageLinks path="/cost-and-payment" className="hero-in hero-in-3 mt-3" />
            <div className="hero-in hero-in-4 mt-8 flex flex-wrap gap-3">
              <Link href={business.bookHref} className={btn.primary}>
                Book a check-up
              </Link>
              <a href={`tel:${business.telephone}`} className={btn.outline}>
                Call {business.telephoneShort}
              </a>
            </div>
          </div>
          <div className="hero-in hero-in-5 min-w-0 flex-[1_1_360px]">
            <div className="rounded-[26px] border border-brand-line bg-white p-6 shadow-[0_30px_60px_-32px_rgba(43,10,15,0.4)] sm:p-8">
              <h2 className="font-headline text-xl font-bold">Prices at a glance</h2>
              <dl className="mt-4 font-body">
                {AT_A_GLANCE.map((r) => (
                  <div key={r.item} className="flex items-baseline justify-between gap-4 border-t border-brand-line py-3.5 first:border-t-0">
                    <dt className="text-base text-brand-muted">{r.item}</dt>
                    <dd className="whitespace-nowrap font-headline text-lg font-bold">{r.price}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-body text-sm text-brand-muted">
                Everything else is priced after an examination, in writing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <OnThisPage items={TOC} />

      {/* Price list */}
      <section id="prices" className={`${ON_THIS_PAGE_ANCHOR} py-16 md:py-24`}>
        <div className={container}>
          <Reveal className="max-w-[760px]">
            <p className={eyebrow}>Price list</p>
            <h2 className={h2}>What common treatments cost</h2>
            <p className={lead}>
              Starting prices, what each includes, and what can change it. Choose a treatment to read how it works.
            </p>
          </Reveal>
          <PlanTable
            className="mt-9 font-body md:mt-11"
            strong={1}
            links={Object.fromEntries(priceGuide.map((r) => [r.item, r.href]))}
            table={{
              caption: "Dental treatment prices at RedCity Dental Care, Ludhiana",
              columns: ["Treatment", "Price", "What's included", "What can change it"],
              rows: priceGuide.map((r) => [r.item, priceText(r), r.includes, r.varies]),
              note: "*Final treatment cost may vary depending on clinical requirements.",
            }}
          />
        </div>
      </section>

      {/* From check-up to agreed price */}
      <section id="how-it-works" className={`${ON_THIS_PAGE_ANCHOR} bg-brand-warm py-16 md:py-24`}>
        <div className={container}>
          <Reveal className="max-w-[760px]">
            <p className={eyebrow}>How it works</p>
            <h2 className={h2}>From check-up to agreed price</h2>
          </Reveal>
          <ol className="mt-9 grid gap-4 md:mt-11 md:grid-cols-3 md:gap-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-[22px] border border-brand-line bg-white p-6 md:p-[30px]">
                <span className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-red font-body text-lg font-bold text-white">
                    {i + 1}
                  </span>
                  {s.price ? <span className="font-headline text-2xl font-extrabold text-brand-red">{s.price}</span> : null}
                </span>
                <h3 className="mt-4 font-headline text-[22px] font-bold">{s.title}</h3>
                <p className="mt-2 font-body text-base text-brand-muted">{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
            <Reveal>
              <h2 className={h2}>Why a check-up costs less than waiting</h2>
              <p className={lead}>
                Regular check-ups find problems while they&apos;re small, simpler and cheaper to fix. That&apos;s what our
                memberships are built around.
              </p>
            </Reveal>
            <ol className="relative flex flex-col gap-7 border-l-2 border-brand-line pl-7">
              {WAITING.map((s, i) => (
                <li key={s.when} className="relative">
                  <span
                    aria-hidden
                    className={`absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-[3px] border-brand-warm ${
                      ["bg-brand-wa", "bg-brand-gold", "bg-brand-red"][i]
                    }`}
                  />
                  <h3 className="font-headline text-xl font-bold">{s.when}</h3>
                  <p className="mt-1 font-body text-base text-brand-muted">{s.what}</p>
                  <p className="mt-1.5 font-body text-[15px] font-semibold">{s.cost}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className={`${ON_THIS_PAGE_ANCHOR} py-16 md:py-24`}>
        <div className={container}>
          <Reveal className="max-w-[760px]">
            <p className={eyebrow}>Membership plans</p>
            <h2 className={h2}>Regular care for one simple fee</h2>
            <p className={lead}>
              Choose 3, 6 or 12 months. Basic and Advanced pay for themselves with the included visits alone; Pro pays off
              when you&apos;re having treatment. The calculator below shows which suits you.
            </p>
          </Reveal>
          <div className="mt-9">
            <MembershipPlans />
          </div>
          <p className="mt-6 font-body text-[15px] text-brand-muted">
            A membership is not insurance.{" "}
            <Link href="/blog/dental-membership-vs-insurance" className="font-semibold text-brand-red underline underline-offset-4">
              See how the two compare
            </Link>
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className={`${ON_THIS_PAGE_ANCHOR} bg-brand-warm py-16 md:py-24`}>
        <div className={container}>
          <Reveal className="max-w-[760px]">
            <p className={eyebrow}>Savings calculator</p>
            <h2 className={h2}>Will a membership save you money?</h2>
            <p className={lead}>
              Tell us who&apos;s covered and the care you expect. We compare every option with paying as you go, and
              we&apos;ll tell you if a membership isn&apos;t worth it.
            </p>
          </Reveal>
          <div className="mt-9">
            <SavingsCalculator />
          </div>
        </div>
      </section>

      {/* Ways to pay */}
      <section id="pay" className={`${ON_THIS_PAGE_ANCHOR} py-16 md:py-24`}>
        <div className={container}>
          <Reveal className="max-w-[760px]">
            <p className={eyebrow}>Ways to pay</p>
            <h2 className={h2}>Pay in the way that suits you</h2>
          </Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 md:mt-11 lg:grid-cols-4">
            <div className={`${card} p-7`}>
              <Icon name="card" size={26} strokeWidth={1.8} className="text-brand-red" />
              <h3 className="mt-4 font-headline text-xl font-bold">At the clinic</h3>
              <ul className="mt-2 flex flex-col gap-1 font-body text-[15px] text-brand-muted">
                {payment.methods.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
            {payment.stagedPayments ? (
              <div className={`${card} p-7`}>
                <Icon name="calendar" size={26} strokeWidth={1.8} className="text-brand-red" />
                <h3 className="mt-4 font-headline text-xl font-bold">Pay in stages</h3>
                <p className="mt-2 font-body text-[15px] text-brand-muted">
                  For longer treatment like implants, pay at each stage rather than all at once.
                </p>
              </div>
            ) : null}
            {payment.emi ? (
              <div className={`${card} p-7`}>
                <Icon name="scale" size={26} strokeWidth={1.8} className="text-brand-red" />
                <h3 className="mt-4 font-headline text-xl font-bold">EMI</h3>
                <p className="mt-2 font-body text-[15px] text-brand-muted">
                  Through {payment.emi.partner}, on treatment over {formatRupees(payment.emi.minimum)}.
                </p>
              </div>
            ) : null}
            <div className={`${card} p-7`}>
              <Icon name="receipt" size={26} strokeWidth={1.8} className="text-brand-red" />
              <h3 className="mt-4 font-headline text-xl font-bold">Itemised bills</h3>
              <p className="mt-2 font-body text-[15px] text-brand-muted">
                Every bill lists each treatment and its fee, so you know exactly what you paid for.
              </p>
            </div>
            <div className="rounded-[20px] bg-brand-maroon p-7 text-white">
              <Icon name="shield" size={26} strokeWidth={1.8} className="text-brand-gold" />
              <h3 className="mt-4 font-headline text-xl font-bold">Implant warranty</h3>
              <p className="mt-2 font-body text-[15px] text-[#E3D1CE]">
                5-year, 10-year or lifetime, depending on your implant option. Covers implant failure; not breakage or
                failure from poor hygiene.
              </p>
              <Link href="/policies#implant-warranty" className="mt-3 inline-flex font-body text-sm font-semibold text-brand-gold hover:underline">
                Read the warranty policy
              </Link>
            </div>
          </div>
          <p className="mt-6 font-body text-base text-brand-muted">
            Rescheduling, refunds and changes to a treatment plan are covered in our{" "}
            <Link href="/policies" className="font-semibold text-brand-red underline underline-offset-2">
              patient policies
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Questions */}
      <section id="questions" className={`${ON_THIS_PAGE_ANCHOR} bg-brand-warm py-16 md:py-24`}>
        <div className={narrow}>
          <p className={eyebrow}>Before you decide</p>
          <h2 className={h2}>Questions about cost</h2>
          <div className="mt-8">
            <FaqAccordion faqs={COST_FAQS} />
          </div>
        </div>
      </section>

      <PhotoReviewCta />
    </main>
  );
}
