import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AiImage } from "@/components/AiImage";
import { ClinicPhoto } from "@/components/ClinicPhoto";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { OpenStatus } from "@/components/OpenStatus";
import { CallbackForm } from "@/components/RequestForms";
import { Reveal } from "@/components/Reveal";
import { ConcernGrid, PhotoReviewCta } from "@/components/Sections";
import { ServiceIcon } from "@/components/ServiceIcon";
import { PriceList } from "@/components/Standards";
import { areas } from "@/lib/areas";
import { business, photoReviewUrl } from "@/lib/business";
import { doctor } from "@/lib/doctor";
import { hoursOn } from "@/lib/hours";
import { languageAlternates } from "@/lib/i18n";
import { articleCover, illustration, treatmentHero } from "@/lib/illustrations";
import { implantWarranties } from "@/lib/policies";
import { crownFromFee, formatRupees, implantFromFee, payByText, payment, routineFees } from "@/lib/pricing";
import { buildFaqSchema, buildSiteSchemaGraph } from "@/lib/schema";
import { introVideoUrl } from "@/lib/site";
import { btn, container, eyebrow, h2, lead } from "@/lib/styles";

const checkup = formatRupees(routineFees.checkup);
const implant = formatRupees(implantFromFee);

export const metadata: Metadata = {
  description: `Dental clinic in South Model Gram, Ludhiana, led by ${doctor.name}, ${doctor.credentialsShort}. Check-up ${checkup}, implants from ${implant}, open seven days a week.`,
  alternates: { canonical: `${business.siteUrl}/`, languages: languageAlternates("/") },
};

const TREATMENTS = [
  { slug: "dental-implants", name: "Dental implants", image: illustration("home-implant"), body: `A fixed replacement for one tooth or many, from ${implant} per implant.` },
  { slug: "crowns", name: "Crowns", image: treatmentHero("crowns"), body: `A cap that covers a weak or broken tooth, from ${formatRupees(crownFromFee.pfm)} per tooth.` },
  { slug: "root-canal-treatment", name: "Root canal treatment", image: treatmentHero("root-canal-treatment"), body: "Treating the infection inside a tooth, so that you can keep it." },
  { slug: "dentures-bridges", name: "Dentures and bridges", image: treatmentHero("dentures-bridges"), body: "Replacing several missing teeth, or a full set." },
  { slug: "full-mouth-rehabilitation", name: "Full-mouth treatment", image: illustration("cat-full-mouth"), body: "One plan for many worn, broken or missing teeth." },
  { slug: "veneers", name: "Veneers and smile design", image: treatmentHero("veneers"), body: "Changing the shape, spacing or colour of front teeth." },
];

const FAQS = [
  {
    question: "How much does a dental check-up cost at RedCity?",
    answer: `${checkup}. Dr. Sahu examines your teeth and gums and tells you what needs doing, if anything. A cleaning is ${formatRupees(routineFees.cleaning)}.`,
  },
  {
    question: "How much does a dental implant cost?",
    answer: `From ${implant} per implant. Your total depends on how many implants you need, the implant option and whether the bone needs grafting. You get it in writing after the examination, before anything starts.`,
  },
  {
    question: "Is the clinic open on Sundays?",
    answer: `Yes, from ${hoursOn(0)}. From Monday to Saturday it is open from ${hoursOn(1)}.`,
  },
  {
    question: "Do I need an appointment?",
    answer: `Please book first, so that a time is kept for you. Call or message ${business.telephoneShort}. If you are in pain, say so.`,
  },
  {
    question: "Who will treat me?",
    answer: `${doctor.name}, ${doctor.credentials}, ${doctor.registration}. A prosthodontist is a dentist who trained further in replacing and rebuilding teeth. RedCity looks after check-ups, fillings, root canals and children's teeth too.`,
  },
  {
    question: "Can I come from another town?",
    answer: `Yes. The clinic is in Ludhiana, and there are visit plans for people coming from ${areas
      .filter((a) => a.slug !== "ludhiana")
      .map((a) => a.name)
      .join(", ")
      .replace(/, ([^,]*)$/, " and $1")}, so that treatment fits into fewer trips.`,
  },
];

/** Guides that answer what people ask before a first visit. */
const GUIDES = [
  { title: "How to choose a dentist in Ludhiana", href: "/blog/how-to-choose-a-dentist-in-ludhiana" },
  { title: "What changes the cost of an implant", href: "/blog/dental-implant-cost-factors" },
  { title: "Toothache at night: what helps until morning", href: "/blog/severe-toothache-relief-at-night" },
  { title: "First aid for a knocked-out tooth", href: "/blog/dental-emergency-first-aid" },
  { title: "Your child's first dental visit", href: "/blog/childs-first-dental-visit" },
];

export default function Home() {
  const siteGraph = buildSiteSchemaGraph();
  const standards = [
    {
      image: articleCover("dental-implants-vs-bridges"),
      title: "A registered specialist",
      body: `${doctor.name}, ${doctor.credentialsShort}, ${doctor.registration}. Prosthodontics is the specialty of replacing and rebuilding teeth.`,
      href: "/about",
      cta: "Meet Dr. Sahu",
    },
    {
      image: illustration("home-diagnosis"),
      title: "Checks before treatment",
      body: "An examination before any advice, X-rays only when they are needed, and a list of safety checks you can ask about at any dental clinic.",
      href: "/quality-and-safety",
      cta: "Quality and safety",
    },
    {
      image: articleCover("dental-implant-cost-factors"),
      title: "A written estimate first",
      body: "You see your options and what each one costs on paper. Treatment starts only when you agree to it.",
      href: "/cost-and-payment",
      cta: "Prices and plans",
    },
  ];

  return (
    <main>
      <JsonLd data={{ ...siteGraph, "@graph": [...siteGraph["@graph"], buildFaqSchema(FAQS)] }} />

      {/* Hero */}
      <section className="overflow-hidden bg-brand-warm pb-16 pt-8 sm:pt-[60px] md:pb-24">
        <div className={`${container} grid items-center gap-14 lg:grid-cols-[1.35fr_1fr]`}>
          <div>
            <p className="hero-in hero-in-1 inline-flex items-center gap-2.5 rounded-full border border-brand-line bg-white px-4 py-2 text-[13px] font-semibold text-brand-muted sm:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-brand-red" aria-hidden />
              Prosthodontist-led · South Model Gram
            </p>
            <h1 className="hero-in hero-in-2 mt-6 font-headline text-[clamp(2.3rem,4.6vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.02em]">
              Specialist dental care in {business.addressLocality},{" "}
              <span className="text-brand-red sm:block">planned around you.</span>
            </h1>
            <p className="hero-in hero-in-3 mt-5 max-w-[36rem] text-lg leading-relaxed text-brand-muted sm:text-[19px]">
              {doctor.name}, {doctor.credentialsShort}, listens first, explains your options and what each one costs, and
              recommends only the treatment you need.
            </p>
            <div className="hero-in hero-in-4 mt-8 flex flex-wrap gap-3">
              <a href={photoReviewUrl} className={btn.primary}>
                <Icon name="camera" size={19} />
                Send 3 photos to Dr. Sahu
              </a>
              <a href={`tel:${business.telephone}`} className={btn.outline}>
                <Icon name="phone" size={18} />
                Call {business.telephoneShort}
              </a>
            </div>
            <p className="mt-4 max-w-[36rem] text-sm leading-relaxed text-brand-muted">
              Dr. Sahu will personally review your photos and send you a voice message — this is not an automated
              diagnosis.
            </p>
            <ul className="mt-8 grid gap-x-9 gap-y-5 border-t border-brand-line pt-7 sm:grid-cols-2">
              {[
                { icon: "receipt" as const, title: "Prices on this website", body: `Check-up ${checkup}, implants from ${implant}` },
                { icon: "check" as const, title: "A written estimate", body: "Before any treatment starts" },
                { icon: "shield" as const, title: "Implant warranty", body: `${implantWarranties.map((w) => w.label.replace(" warranty", "").toLowerCase()).join(", ").replace(/, ([^,]*)$/, " or $1")}, by implant option` },
              ].map((f) => (
                <li key={f.title} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blush text-brand-red">
                    <Icon name={f.icon} />
                  </span>
                  <span className="leading-snug">
                    <strong className="block text-[15px]">{f.title}</strong>
                    <span className="text-sm text-brand-muted">{f.body}</span>
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blush text-brand-red">
                  <Icon name="globe" />
                </span>
                <span className="leading-snug">
                  <strong className="block text-[15px]">
                    English · <Link href="/pa" hrefLang="pa-IN" lang="pa" className="font-body underline-offset-2 hover:text-brand-red hover:underline">ਪੰਜਾਬੀ</Link> ·{" "}
                    <Link href="/hi" hrefLang="hi-IN" lang="hi" className="underline-offset-2 hover:text-brand-red hover:underline">हिंदी</Link>
                  </strong>
                  <span className="text-sm text-brand-muted">Talk to us in your language</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="hero-in hero-in-5 relative mx-auto w-full max-w-[420px]">
            <div aria-hidden className="absolute -right-12 -top-10 h-[340px] w-[340px] rounded-full bg-[#F3DEDA]" />
            <ClinicPhoto priority sizes="(min-width: 1024px) 420px, 90vw" className="relative block aspect-[4/5] w-full rounded-[28px] object-cover object-[58%_50%] shadow-[0_30px_60px_-24px_rgba(43,10,15,0.45)] lg:aspect-[3/4]" />
            <div className="absolute inset-x-[18px] bottom-[18px] rounded-2xl bg-white px-[18px] py-3.5 shadow-[0_12px_30px_-12px_rgba(43,10,15,0.35)]">
              <strong className="block font-headline text-lg leading-snug">{business.name}</strong>
              <span className="block text-sm text-brand-muted">{business.streetAddress}, {business.addressLocality}</span>
              <OpenStatus className="mt-1" />
            </div>
          </div>
        </div>
      </section>

      {/* What brings you in */}
      <section className="py-16 md:py-24">
        <div className={container}>
          <Reveal className="max-w-[720px]">
            <p className={eyebrow}>Start with what&apos;s bothering you</p>
            <h2 className={h2}>What brings you in today?</h2>
            <p className={lead}>Choose what sounds like you, and see your options explained simply.</p>
          </Reveal>
          <div className="mt-11">
            <ConcernGrid />
          </div>
        </div>
      </section>

      {/* Prices */}
      <section className="bg-brand-maroon py-16 text-white md:py-24">
        <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16`}>
          <div>
            <h2 className="font-headline text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.01em]">
              Know the price before you visit
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#E3D1CE]">
              Some prices depend on your teeth, such as a root canal or a denture. For those, Dr. Sahu examines you first
              and gives you the cost in writing.
            </p>
            <ul className="mt-6 flex flex-col gap-3.5 text-[17px]">
              {[
                "Nothing starts until you agree to the estimate",
                `Pay by ${payByText}${payment.stagedPayments ? ". Longer treatment can be paid in stages" : ""}`,
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Icon name="check" size={22} strokeWidth={2.4} className="mt-0.5 shrink-0 text-brand-gold" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cost-and-payment" className={btn.gold}>
                All prices and plans
              </Link>
              <Link href="/policies#implant-warranty" className={btn.whiteOutline}>
                Implant warranty terms
              </Link>
            </div>
          </div>
          <PriceList priced />
        </div>
      </section>

      {/* Why RedCity */}
      <section className="py-16 md:py-24">
        <div className={container}>
          <Reveal className="max-w-[760px]">
            <h2 className={h2}>Clear prices. A qualified specialist. Checks you can ask about.</h2>
          </Reveal>
          <div className="mt-10 grid gap-9 md:mt-12 md:grid-cols-3 md:gap-7">
            {standards.map((x, i) => (
              <Reveal as="article" key={x.title} delay={i} className="flex flex-col">
                {x.image ? (
                  <AiImage image={x.image} sizes="(min-width: 1152px) 350px, (min-width: 768px) 33vw, 100vw" className="aspect-[4/3] w-full rounded-[20px] object-cover" />
                ) : null}
                <h3 className="mt-5 font-headline text-[22px] font-bold leading-tight">{x.title}</h3>
                <p className="mt-2 leading-relaxed text-brand-muted">{x.body}</p>
                <Link href={x.href} className="mt-3 inline-flex items-center gap-2 font-semibold text-brand-red">
                  {x.cta} <Icon name="arrow" size={16} strokeWidth={2.2} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="bg-brand-warm py-16 md:py-24">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className={h2}>Treatments at RedCity</h2>
            <Link href="/services" className={`${btn.outline} min-h-[48px]`}>
              See every treatment
            </Link>
          </div>
          <div className="mt-9 grid gap-3 sm:mt-11 sm:grid-cols-2 sm:gap-[22px] lg:grid-cols-3">
            {TREATMENTS.map((t, i) => (
              <Reveal key={t.slug} delay={i % 3} className="h-full">
                <Link
                  href={`/services/${t.slug}`}
                  className="group flex h-full items-start gap-4 overflow-hidden rounded-[18px] border border-brand-line bg-white p-4 hover-lift sm:flex-col sm:gap-0 sm:rounded-[22px] sm:p-0"
                >
                  {/* Phones: a small icon beside the text. Wider: the picture on top. */}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-red text-white sm:hidden">
                    <ServiceIcon slug={t.slug} className="h-6 w-6" />
                  </span>
                  {t.image ? (
                    <AiImage
                      image={t.image}
                      sizes="(min-width: 1152px) 352px, (min-width: 640px) 50vw, 1px"
                      wrapperClassName="hidden w-full sm:block"
                      className="aspect-[5/4] w-full object-cover"
                    />
                  ) : null}
                  <span className="flex min-w-0 flex-1 flex-col sm:w-full sm:p-6">
                    <span className="font-headline text-[19px] font-bold leading-tight sm:text-[22px]">{t.name}</span>
                    <span className="mt-1.5 text-[15px] leading-relaxed text-brand-muted sm:mt-2">{t.body}</span>
                    <span className="mt-auto hidden items-center gap-2 pt-4 text-[15px] font-semibold text-brand-red sm:inline-flex">
                      Learn more <Icon name="arrow" size={16} strokeWidth={2.2} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* A note from Dr. Sahu */}
      <section className="py-16 md:py-24">
        <div className={`${container} flex flex-wrap items-center gap-14`}>
          <div className="flex min-w-0 flex-[1_1_420px] justify-center">
            {introVideoUrl ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-brand-maroon">
                <iframe
                  src={introVideoUrl}
                  title="Dr. Sahu introduces himself"
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            ) : (
              // His photo introduces him here, with his degrees and registration
              // beside it. It stays off the ads landing pages (/lp) and out of ads.
              <figure className="relative w-full max-w-[400px]">
                <div aria-hidden className="absolute -left-4 -top-4 bottom-8 right-8 rounded-[32px] border-2 border-brand-gold/60 sm:-left-6 sm:-top-6 sm:bottom-6 sm:right-6" />
                <Image
                  src={doctor.photo.fallback}
                  width={doctor.photo.width}
                  height={doctor.photo.height}
                  alt={doctor.photo.alt}
                  sizes="(min-width: 1024px) 400px, 90vw"
                  quality={85}
                  className="relative block aspect-[3/4] w-full rounded-[28px] object-cover object-top shadow-[0_24px_50px_-20px_rgba(43,10,15,0.45)]"
                />
                <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur-sm">
                  <strong className="block font-headline text-lg font-bold text-brand-ink">{doctor.name}</strong>
                  <span className="block font-body text-xs font-semibold text-brand-red">{doctor.credentials}</span>
                  <span className="block font-body text-[11px] text-brand-muted">
                    {doctor.role}
                    {doctor.registration ? ` · ${doctor.registration}` : ""}
                  </span>
                </figcaption>
              </figure>
            )}
          </div>
          <Reveal className="min-w-0 flex-[1_1_420px]">
            <p className={eyebrow}>A note from Dr. Sahu</p>
            <blockquote>
              <p lang="pa" className="font-gurmukhi text-[clamp(1.4rem,2.4vw,1.7rem)] font-semibold leading-[1.75]">
                “{doctor.punjabi.quote}”
              </p>
              <p lang="pa" className="mt-4 font-gurmukhi text-[17px] font-medium leading-[1.9] text-brand-muted">
                {doctor.punjabi.paragraphs[2]}
              </p>
            </blockquote>
            <ul className="mt-6 flex flex-col gap-3 border-t border-brand-line pt-6">
              {doctor.education
                .slice()
                .reverse()
                .map((e) => (
                  <li key={e.institution} className="flex items-start gap-3">
                    <Icon name="cap" size={22} strokeWidth={1.8} className="mt-0.5 shrink-0 text-brand-red" />
                    <span>
                      <strong className="block">{e.qualification.startsWith("Bachelor") ? "BDS" : "MDS, Prosthodontics & Crown and Bridge"}</strong>
                      <span className="text-brand-muted">
                        {e.institution}, {e.location}
                      </span>
                    </span>
                  </li>
                ))}
            </ul>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-red">
              More about Dr. Sahu <Icon name="arrow" size={16} strokeWidth={2.2} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Visit */}
      <section className="bg-brand-warm py-16 md:py-24">
        <div className={`${container} flex flex-wrap items-center gap-14`}>
          <div className="relative min-w-0 flex-[1_1_480px]">
            <ClinicPhoto sizes="(min-width: 1024px) 560px, 100vw" className="block aspect-[4/3] w-full rounded-3xl object-cover" />
            <span className="absolute bottom-[18px] left-[18px] inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-body text-sm font-semibold shadow-[0_10px_24px_-10px_rgba(0,0,0,0.35)]">
              <Icon name="pin" size={16} className="text-brand-red" />
              Look for the red building
            </span>
          </div>
          <Reveal className="min-w-0 flex-[1_1_380px]">
            <p className={eyebrow}>Visit the clinic</p>
            <h2 className={h2}>Find us in South Model Gram</h2>
            <div className="mt-7 flex flex-col gap-[18px] font-body">
              {[
                { icon: "pin" as const, title: "Address", body: <>{business.streetAddress}, {business.addressLocality}, {business.addressRegion} {business.postalCode}</> },
                { icon: "clock" as const, title: "Clinic hours", body: business.openingHours.length ? business.openingHours.join(" · ") : "Call us for today's hours" },
                { icon: "phone" as const, title: "Call or WhatsApp", body: <a href={`tel:${business.telephone}`} className="font-semibold text-brand-red">{business.telephoneDisplay}</a> },
              ].map((r) => (
                <div key={r.title} className="flex gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blush text-brand-red">
                    <Icon name={r.icon} />
                  </span>
                  <span>
                    <strong className="block">{r.title}</strong>
                    <span className="text-brand-muted">{r.body}</span>
                    {r.icon === "clock" ? <OpenStatus className="mt-1 flex" /> : null}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={business.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className={btn.primary}>
                <Icon name="navigate" size={18} />
                Get directions
              </a>
              <Link href="/location" className={btn.outline}>
                Plan your visit
              </Link>
            </div>
            <nav aria-label="Visit plans by town" className="mt-7">
              <p className="font-body text-sm font-semibold text-brand-muted">Directions and visit plans from</p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {areas.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/areas/${a.slug}`}
                      className="inline-flex min-h-[38px] items-center rounded-full border border-brand-line bg-white px-3.5 font-body text-sm font-medium text-brand-ink hover:border-brand-red hover:text-brand-red"
                    >
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </div>
      </section>

      {/* Questions */}
      <section className="py-16 md:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16`}>
          <div>
            <h2 className={h2}>Common questions</h2>
            <div className="mt-8">
              <FaqAccordion faqs={FAQS} />
            </div>
          </div>
          <aside className="self-start rounded-[20px] bg-brand-warm p-6 sm:p-7 lg:mt-[76px]">
            <h3 className="font-headline text-xl font-bold">Helpful guides</h3>
            <ul className="mt-3 divide-y divide-brand-line">
              {GUIDES.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="group flex min-h-[52px] items-center justify-between gap-3 py-2.5 font-semibold leading-snug hover:text-brand-red">
                    {g.title}
                    <Icon name="chevronRight" size={18} className="shrink-0 text-brand-red transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[15px]">
              <Link href="/blog" className="font-semibold text-brand-red underline underline-offset-4">
                All articles
              </Link>{" "}
              ·{" "}
              <Link href="/resources" className="font-semibold text-brand-red underline underline-offset-4">
                Questions and answers
              </Link>
            </p>
          </aside>
        </div>
      </section>

      {/* Call back */}
      <section className="bg-brand-warm py-16 md:py-24">
        <div className={`${container} flex flex-wrap items-start gap-14`}>
          <Reveal className="min-w-0 flex-[1_1_400px]">
            <p className={eyebrow}>Have a question?</p>
            <h2 className={h2}>Tell us what&apos;s bothering you. We&apos;ll call you back.</h2>
            <ul className="mt-7 flex flex-col gap-3.5 font-body text-[17px]">
              {["A call from the RedCity team, not a call centre", "In English, Punjabi or Hindi", "No obligation to book"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Icon name="check" size={22} strokeWidth={2.4} className="mt-0.5 shrink-0 text-brand-wa" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="min-w-0 flex-[1_1_440px]">
            <CallbackForm />
          </div>
        </div>
      </section>

      <PhotoReviewCta />
    </main>
  );
}
