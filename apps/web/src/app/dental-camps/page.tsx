import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { WorkplaceForm } from "@/components/RequestForms";
import { business, whatsappLink } from "@/lib/business";
import { doctor } from "@/lib/doctor";
import { buildFaqSchema } from "@/lib/schema";
import { btn, container, eyebrow, h2, lead, narrow } from "@/lib/styles";

/**
 * Check-ups at workplaces. This page used to offer camps in schools and
 * colleges too. The dentists' code of ethics (2014, clause 8.1.2) calls camps
 * in schools, colleges and old-age homes unethical unless a registered charity
 * runs them, so keep those out. The address stays the same because it is
 * already in Google.
 */
export const metadata: Metadata = {
  title: { absolute: `Workplace Dental Check-ups in ${business.addressLocality} | RedCity Dental` },
  description: `Dental check-ups for your team at your workplace in ${business.addressLocality}: short, private, with a written note for each person and nobody pushed to book.`,
  alternates: { canonical: `${business.siteUrl}/dental-camps` },
};

const visitWhatsapp = whatsappLink("Hi, I'd like to plan dental check-ups at our workplace with RedCity Dental Care.");

const INCLUDED = [
  "A short, private check-up for each person who wants one",
  "A talk on looking after teeth and gums, with a brushing demonstration",
  "A written note for each person: what we found, and what needs doing, if anything",
  "A summary for the organiser, with numbers only and no names",
];

const AUDIENCES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "briefcase",
    title: "Offices",
    body: "One person at a time in a quiet room, so nobody has to take time off for a first check-up.",
  },
  {
    icon: "clock",
    title: "Factories and workshops",
    body: "Timed around your shifts and breaks, so that work carries on.",
  },
  {
    icon: "users",
    title: "Housing societies and groups",
    body: "If your members ask for it and you can give us a suitable room, we can plan the same visit for you.",
  },
];

const STEPS = [
  { title: "Tell us about your team", body: "How many people, where you are, and the dates that suit you." },
  { title: "Get a plan and a price", body: "We agree the day, the timings and the room, and give you the cost in writing." },
  { title: "Check-ups on the day", body: "Each person has a short, private check-up and can ask anything they like. Nobody has to take part." },
  { title: "A note for each person", body: "They can take it to any dentist they choose. Nobody is asked to book there and then." },
];

const NEEDS = [
  "A room or corner with good light and some privacy",
  "A table, two chairs and a power point",
  "Someone from your side to help people find us on the day",
];

const FAQS = [
  {
    question: "How much does it cost?",
    answer:
      "It depends on how many people there are, where you are and how long it takes. Send us the details, and you get the cost in writing before you decide.",
  },
  {
    question: "Do people have to get their treatment at RedCity?",
    answer:
      "No. Everyone gets a written note of what we found, and they can take it to any dentist they choose.",
  },
  {
    question: "Is treatment done at the workplace?",
    answer:
      "No, only check-ups and advice. If someone needs treatment, it is done at a dental clinic, where the right equipment is.",
  },
  {
    question: "Does the employer see anyone's results?",
    answer:
      "No. The organiser gets a summary with numbers only. Each person's note is handed to them and nobody else.",
  },
  {
    question: "Do you hold camps in schools or colleges?",
    answer:
      "No. The dentists' code of ethics leaves camps in schools, colleges and old-age homes to registered charities. Children are welcome at the clinic with a parent.",
  },
];

export default function WorkplaceCheckupsPage() {
  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", ...buildFaqSchema(FAQS) }} />

      <section className="bg-brand-warm pb-16 md:pb-20">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: "Home", path: "/" },
            { name: "Workplace dental check-ups", path: "/dental-camps" },
          ]}
        />
        <div className={`${container} mt-6 grid items-center gap-10 md:mt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14`}>
          <div>
            <h1>
              <span className={`hero-in hero-in-1 block ${eyebrow}`}>
                Workplace dental check-ups in {business.addressLocality}
              </span>
              <span className="sr-only">: </span>
              <span className="hero-in hero-in-2 block font-headline text-[clamp(2.2rem,4.8vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.02em]">
                Dental check-ups where your team works.
              </span>
            </h1>
            <p className="hero-in hero-in-3 mt-5 max-w-[34rem] text-lg leading-relaxed text-brand-muted">
              {business.name} can come to your workplace for a day of short, private check-ups with {doctor.name},{" "}
              {doctor.credentialsShort}. Your people find out what their teeth need, without taking time off for a
              first visit.
            </p>
            <div className="hero-in hero-in-4 mt-7 flex flex-wrap gap-3">
              <a href={visitWhatsapp} className={btn.primary}>
                <Icon name="chat" size={19} />
                Ask on WhatsApp
              </a>
              <a href={`tel:${business.telephone}`} className={btn.outline}>
                <Icon name="phone" size={18} />
                Call {business.telephoneShort}
              </a>
            </div>
          </div>
          <div className="hero-in hero-in-5 rounded-[20px] border border-brand-line bg-white p-6 md:p-8">
            <h2 className="font-headline text-xl font-bold">What each visit includes</h2>
            <ul className="mt-5 flex flex-col gap-4">
              {INCLUDED.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Icon name="check" size={22} strokeWidth={2.4} className="mt-0.5 shrink-0 text-brand-wa" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className={container}>
          <h2 className={h2}>Who it suits</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="rounded-[20px] border border-brand-line bg-white p-6">
                <Icon name={a.icon} size={26} strokeWidth={1.8} className="text-brand-red" />
                <h3 className="mt-4 font-headline text-xl font-bold">{a.title}</h3>
                <p className="mt-2 text-brand-muted">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-warm py-14 md:py-20">
        <div className={container}>
          <h2 className={h2}>How it works</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-[20px] bg-white p-6">
                <span aria-hidden className="font-headline text-2xl font-extrabold text-brand-red">
                  {i + 1}
                </span>
                <h3 className="mt-2 font-headline text-lg font-bold leading-snug">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 max-w-3xl">
            <h3 className="font-headline text-xl font-bold">What we need from you</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {NEEDS.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Icon name="check" size={22} strokeWidth={2.4} className="mt-0.5 shrink-0 text-brand-wa" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className={narrow}>
          <h2 className={h2}>Common questions</h2>
          <div className="mt-8">
            <FaqAccordion faqs={FAQS} />
          </div>
          <p className="mt-6 text-[15px] text-brand-muted">
            How we handle personal details is in our{" "}
            <Link href="/privacy" className="font-semibold text-brand-red underline underline-offset-4">
              privacy policy
            </Link>
            , and the clinic&apos;s fees are on{" "}
            <Link href="/cost-and-payment" className="font-semibold text-brand-red underline underline-offset-4">
              prices and plans
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="plan" className="scroll-mt-24 bg-brand-warm py-14 md:py-20">
        <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14`}>
          <div>
            <h2 className={h2}>Tell us about your team</h2>
            <p className={lead}>
              Send a few details, and we reply on WhatsApp with a plan and the cost. Prefer to talk? Call{" "}
              <a href={`tel:${business.telephone}`} className="font-semibold text-brand-red">
                {business.telephoneShort}
              </a>
              .
            </p>
          </div>
          <WorkplaceForm />
        </div>
      </section>
    </main>
  );
}
