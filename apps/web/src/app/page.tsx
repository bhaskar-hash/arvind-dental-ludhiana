import { ClinicPhoto } from "@/components/ClinicPhoto";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CallbackForm } from "@/components/RequestForms";
import { Reveal } from "@/components/Reveal";
import { ConcernGrid, PhotoReviewCta } from "@/components/Sections";
import { ServiceIcon } from "@/components/ServiceIcon";
import { OpenStatus } from "@/components/OpenStatus";
import { areas } from "@/lib/areas";
import { business, photoReviewUrl } from "@/lib/business";
import { doctor } from "@/lib/doctor";
import { crownFromFee, formatRupees, implantFromFee, payment, pricingApproved, routineFees } from "@/lib/pricing";
import { buildSiteSchemaGraph } from "@/lib/schema";
import { languageAlternates } from "@/lib/i18n";
import { introVideoUrl } from "@/lib/site";
import { btn, container, eyebrow, h2, lead } from "@/lib/styles";
import { illustration } from "@/lib/illustrations";
import { AiImage } from "@/components/AiImage";

export const metadata: Metadata = {
  alternates: { canonical: `${business.siteUrl}/`, languages: languageAlternates("/") },
};

const TREATMENTS = [
  { slug: "dental-implants", href: "/services/dental-implants", name: "Dental Implants", body: `A fixed, natural-looking replacement for one tooth or many, from ${formatRupees(implantFromFee)} per implant.`, badge: "Up to lifetime warranty*" },
  { slug: "full-mouth-rehabilitation", href: "/services/full-mouth-rehabilitation", name: "Full Mouth Rehabilitation", body: "Rebuilding many worn, broken or missing teeth with one plan." },
  { slug: "root-canal-treatment", href: "/services/root-canal-treatment", name: "Root Canal Treatment", body: "Saving an infected tooth, only when it is truly needed." },
  { slug: "crowns", href: "/services/crowns", name: "Crowns & Bridges", body: `Zirconia and PFM crowns, from ${formatRupees(crownFromFee.pfm)} per tooth*.` },
  { slug: "veneers", href: "/services/veneers", name: "Veneers & Smile Design", body: "Improving shape, spacing and colour, planned around your face." },
  { slug: "dentures-bridges", href: "/services/dentures-bridges", name: "Dentures & Overdentures", body: "Comfortable, natural-looking replacements for missing teeth." },
];

export default function Home() {
  const diagnosisImage = illustration("home-diagnosis");
  const specialistImage = illustration("crowns");

  return (
    <main>
      <JsonLd data={buildSiteSchemaGraph()} />

      {/* Hero */}
      <section className="overflow-hidden bg-brand-warm pb-16 pt-10 sm:pt-[72px] md:pb-24">
        <div className={`${container} flex flex-wrap items-center gap-14`}>
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="hero-in hero-in-1 inline-flex items-center gap-2.5 rounded-full border border-brand-line bg-white px-4 py-2 font-body text-sm font-semibold text-brand-muted">
              <span className="h-2 w-2 rounded-full bg-brand-red" aria-hidden />
              Prosthodontist-led dental clinic in South Model Gram, Ludhiana
            </p>
            <h1 className="hero-in hero-in-2 mt-6 font-headline text-[clamp(2.5rem,5.2vw,4.1rem)] font-extrabold leading-[1.04] tracking-[-0.02em]">
              Specialist dental care, <span className="text-brand-red">planned around you.</span>
            </h1>
            <p className="hero-in hero-in-3 mt-5 max-w-[560px] font-body text-[19px] text-brand-muted">
              {doctor.name} listens first, explains every option and what it costs in plain words,
              and recommends only the treatment you actually need.
            </p>
            <div className="hero-in hero-in-4 mt-8 flex flex-wrap gap-3">
              <a href={photoReviewUrl} className={btn.primary}>
                <Icon name="camera" size={19} />
                Get Dr. Sahu&apos;s opinion on your photos
              </a>
              <a href={`tel:${business.telephone}`} className={btn.outline}>
                <Icon name="phone" size={18} />
                Call {business.telephoneShort}
              </a>
            </div>
            <p className="mt-3.5 font-body text-sm text-brand-muted">
              Send 3 photos on WhatsApp and Dr. Sahu replies with a personal voice message — this
              is not an automated diagnosis.
            </p>
            <div className="mt-9 grid gap-x-9 gap-y-5 border-t border-brand-line pt-7 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blush text-brand-red">
                  <Icon name="receipt" />
                </span>
                <span className="flex flex-col font-body leading-snug">
                  <strong className="text-[15px]">Fees shown upfront</strong>
                  <span className="text-[13px] text-brand-muted">Check-up ₹{routineFees.checkup} · implants from {formatRupees(implantFromFee)}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-wa text-white">
                  <Icon name="mic" />
                </span>
                <span className="flex flex-col font-body leading-snug">
                  <strong className="text-[15px]">Personal voice replies</strong>
                  <span className="text-[13px] text-brand-muted">From Dr. Sahu himself, on WhatsApp</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blush text-brand-red">
                  <Icon name="shield" />
                </span>
                <span className="flex flex-col font-body leading-snug">
                  <strong className="text-[15px]">Up to lifetime warranty*</strong>
                  <span className="text-[13px] text-brand-muted">on dental implants</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blush text-brand-red">
                  <Icon name="globe" />
                </span>
                <span className="flex flex-col font-body leading-snug">
                  <strong className="text-[15px]">
                    English · <Link href="/pa" hrefLang="pa-IN" lang="pa" className="font-gurmukhi underline-offset-2 hover:text-brand-red hover:underline">ਪੰਜਾਬੀ</Link> ·{" "}
                    <Link href="/hi" hrefLang="hi-IN" lang="hi" className="underline-offset-2 hover:text-brand-red hover:underline">हिंदी</Link>
                  </strong>
                  <span className="text-[13px] text-brand-muted">Talk to us in your language</span>
                </span>
              </div>
            </div>
          </div>

          <div className="hero-in hero-in-5 flex min-w-0 flex-[1_1_380px] justify-center">
            <div className="relative w-full max-w-[420px]">
              <div aria-hidden className="absolute -right-12 -top-10 h-[340px] w-[340px] rounded-full bg-[#F3DEDA]" />
              <ClinicPhoto priority sizes="(min-width: 1024px) 420px, 90vw" className="relative block aspect-[3/4] w-full rounded-[28px] object-cover object-[58%_50%] shadow-[0_30px_60px_-24px_rgba(43,10,15,0.45)]" />
              <div className="absolute inset-x-[18px] bottom-[18px] rounded-2xl bg-white px-[18px] py-3.5 shadow-[0_12px_30px_-12px_rgba(43,10,15,0.35)]">
                <strong className="block font-headline text-lg">{business.name}</strong>
                <span className="font-body text-[13px] text-brand-muted">{business.streetAddress}, {business.addressLocality}</span>
              </div>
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
            <p className={lead}>
              Choose what sounds like you. We&apos;ll show you the options, explained simply, so
              you can decide with confidence.
            </p>
          </Reveal>
          <div className="mt-11">
            <ConcernGrid />
          </div>
        </div>
      </section>

      {/* Trust band */}
      <section className="bg-brand-maroon py-14 text-white md:py-[72px]">
        <div className={container}>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { value: `₹${routineFees.checkup}`, label: "Check-up with Dr. Sahu", sub: "Every fee published before treatment" },
              { value: "Lifetime", label: "Implant warranty, up to*", sub: "5-year, 10-year or lifetime options" },
              { value: "MDS", label: "Prosthodontics specialist", sub: "Restoring and replacing teeth" },
              { value: <AnimatedCounter to={20} suffix="+" />, label: "Treatments under one roof", sub: "From check-ups to full-mouth rehabilitation" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-headline text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-none text-brand-gold">{s.value}</p>
                <p className="mt-3 font-body text-base font-semibold">{s.label}</p>
                <p className="mt-0.5 font-body text-sm text-[#CDB8B5]">{s.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-[#4A2229] pt-8 font-body text-[15px]">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#CDB8B5]">Trained at</span>
            {doctor.education.map((e) => (
                <span key={e.institution} className="inline-flex items-center gap-2.5">
                  <Icon name="cap" className="text-brand-gold" strokeWidth={1.8} />
                  <span>
                    <strong>{e.institution}</strong>, {e.location} · {e.qualification.startsWith("Bachelor") ? "BDS" : "MDS, Prosthodontics & Crown and Bridge"}
                  </span>
                </span>
              ))}
          </div>
        </div>
      </section>

      {/* Why RedCity */}
      <section className="py-16 md:py-[104px]">
        <div className={container}>
          <Reveal className="max-w-[760px]">
            <p className={eyebrow}>How we work</p>
            <h2 className={h2}>Clear prices. A qualified specialist. Checks you can ask about.</h2>
          </Reveal>
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            <Reveal as="article" className="flex flex-col gap-3.5">
              {specialistImage ? (
                <AiImage image={specialistImage} className="aspect-[4/3] w-full rounded-[20px] object-cover" />
              ) : null}
              <h3 className="mt-2 font-headline text-[23px] font-bold leading-tight">A registered specialist</h3>
              <p className="font-body text-base text-brand-muted">
                {doctor.name}, {doctor.credentialsShort}
                {doctor.registration ? `, ${doctor.registration}` : ""}. Prosthodontics is the specialty of
                restoring and replacing teeth, and Dr. Sahu plans implants, full-mouth treatment and dentures himself.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 font-body font-semibold text-brand-red">
                Meet Dr. Sahu <Icon name="arrow" size={16} strokeWidth={2.2} />
              </Link>
            </Reveal>
            <Reveal as="article" delay={1} className="flex flex-col gap-3.5">
              {diagnosisImage ? (
                <AiImage image={diagnosisImage} className="aspect-[4/3] w-full rounded-[20px] object-cover" />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-[20px] bg-brand-blush text-brand-red">
                  <Icon name="search" size={64} strokeWidth={1.3} />
                  <span className="font-body text-sm font-semibold text-brand-muted">The real cause, found first</span>
                </div>
              )}
              <h3 className="mt-2 font-headline text-[23px] font-bold leading-tight">Checks before treatment</h3>
              <p className="font-body text-base text-brand-muted">
                An examination before any advice, X-rays only when needed to diagnose, and the
                infection-control checklist every patient can expect at a dental clinic.
              </p>
              <Link href="/quality-and-safety" className="inline-flex items-center gap-2 font-body font-semibold text-brand-red">
                Quality &amp; safety <Icon name="arrow" size={16} strokeWidth={2.2} />
              </Link>
            </Reveal>
            <Reveal as="article" delay={2} className="flex flex-col gap-3.5">
              <ClinicPhoto sizes="(min-width: 1024px) 380px, 100vw" className="aspect-[4/3] w-full rounded-[20px] object-cover" />
              <h3 className="mt-2 font-headline text-[23px] font-bold leading-tight">Prices before treatment</h3>
              <p className="font-body text-base text-brand-muted">
                Fees are published online: check-up {formatRupees(routineFees.checkup)}, implants from{" "}
                {formatRupees(implantFromFee)}. Every treatment comes with a written estimate before it starts.
              </p>
              {pricingApproved ? (
                <Link href="/cost-and-payment" className="inline-flex items-center gap-2 font-body font-semibold text-brand-red">
                  Cost &amp; payment <Icon name="arrow" size={16} strokeWidth={2.2} />
                </Link>
              ) : (
                <Link href="/services/crowns" className="inline-flex items-center gap-2 font-body font-semibold text-brand-red">
                  Compare crown options and prices <Icon name="arrow" size={16} strokeWidth={2.2} />
                </Link>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="bg-brand-warm py-16 md:py-[104px]">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <Reveal className="max-w-[680px]">
              <p className={eyebrow}>Treatments</p>
              <h2 className={h2}>Restore, repair and brighten, all under one roof</h2>
            </Reveal>
            <Link href="/services" className={`${btn.outline} min-h-[48px]`}>
              See all 20+ treatments
            </Link>
          </div>
          <div className="mt-9 grid gap-3 sm:mt-11 sm:grid-cols-2 sm:gap-[22px] lg:grid-cols-3">
            {TREATMENTS.map((t, i) => (
              <Reveal key={t.name} delay={i % 3} className="h-full">
                <Link
                  href={t.href}
                  className="group flex h-full items-start gap-4 rounded-[18px] border border-brand-line bg-white p-4 hover-lift sm:flex-col sm:gap-0 sm:rounded-[22px] sm:p-3.5 sm:pb-6"
                >
                  {/* Phones: a small icon beside the text */}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-red text-white sm:hidden">
                    <ServiceIcon slug={t.slug} className="h-6 w-6" />
                  </span>
                  <span className="relative hidden h-[150px] w-full items-center justify-center rounded-2xl bg-brand-blush sm:flex">
                    <span className="badge-pop flex h-[78px] w-[78px] items-center justify-center rounded-full bg-brand-red text-white">
                      <ServiceIcon slug={t.slug} className="h-[38px] w-[38px]" />
                    </span>
                    {t.badge ? (
                      <span className="absolute right-3 top-3 rounded-full bg-brand-maroon px-2.5 py-1 font-body text-xs font-bold text-brand-gold-light">
                        {t.badge}
                      </span>
                    ) : null}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col sm:contents">
                    <span className="font-headline text-[19px] font-bold leading-tight sm:mt-5 sm:px-3 sm:text-[22px]">{t.name}</span>
                    <span className="mt-1.5 font-body text-[15px] text-brand-muted sm:mt-2 sm:px-3">{t.body}</span>
                    {t.badge ? (
                      <span className="mt-2.5 self-start rounded-full bg-brand-maroon px-2.5 py-1 font-body text-xs font-bold text-brand-gold-light sm:hidden">
                        {t.badge}
                      </span>
                    ) : null}
                    <span className="mt-4 hidden px-3 font-body text-[15px] font-semibold text-brand-red sm:block">Learn more</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3.5">
            <a href={photoReviewUrl} className={btn.primary}>
              Ask if implants could work for you
            </a>
            <span className="font-body text-sm text-brand-muted">
              *Final cost depends on your clinical needs. Warranty period depends on the implant option; terms apply.
            </span>
          </div>
        </div>
      </section>

      {/* A note from Dr. Sahu */}
      <section className="py-16 md:py-[104px]">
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
            <p className="mt-6 border-t border-brand-line pt-5 font-body text-base text-brand-muted">
              <strong className="text-brand-ink">Dr. Sahu&apos;s philosophy:</strong> every patient
              deserves a treatment plan that is scientifically sound, aesthetically pleasing, and
              designed around their individual needs.
            </p>
            <Link href="/about" className="mt-5 inline-flex items-center gap-2 font-body font-semibold text-brand-red">
              Read Dr. Sahu&apos;s story <Icon name="arrow" size={16} strokeWidth={2.2} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Cost */}
      <section className="bg-brand-warm py-16 md:py-[104px]">
        <div className={container}>
          <Reveal className="max-w-[720px]">
            <p className={eyebrow}>Cost &amp; payment</p>
            <h2 className={h2}>A healthier smile is within reach</h2>
            <p className={lead}>We talk about cost openly, before any treatment starts.</p>
          </Reveal>
          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "receipt" as const, title: "A clear estimate first", body: "Before treatment starts, you'll know your options and what each one costs." },
              { icon: "scale" as const, title: "Choices explained", body: `Dental implants from ${formatRupees(implantFromFee)} per implant, zirconia crowns from ${formatRupees(crownFromFee.zirconia)} or PFM from ${formatRupees(crownFromFee.pfm)} per tooth*. We explain the difference in strength, look and price.` },
              { icon: "card" as const, title: "Easy ways to pay", body: `${payment.methods.map((m) => m.split(" (")[0]).join(", ")}${payment.stagedPayments ? ". Longer treatment can be paid in stages." : "."}` },
            ].map((c) => (
              <div key={c.title} className="rounded-[20px] bg-white p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand-blush text-brand-red">
                  <Icon name={c.icon} size={24} strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 font-headline text-xl font-bold">{c.title}</h3>
                <p className="mt-2 font-body text-[15px] text-brand-muted">{c.body}</p>
              </div>
            ))}
            <div className="rounded-[20px] bg-brand-maroon p-7 text-white">
              <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand-gold text-brand-maroon">
                <Icon name="shield" size={24} strokeWidth={1.8} />
              </span>
              <h3 className="mt-4 font-headline text-xl font-bold">Up to lifetime implant warranty*</h3>
              <p className="mt-2 font-body text-[15px] text-[#E3D1CE]">
                5-year, 10-year or lifetime, depending on your implant option. *Breakage and failure from poor hygiene aren&apos;t covered.
              </p>
              <Link href="/policies#implant-warranty" className="mt-3 inline-flex font-body text-sm font-semibold text-brand-gold hover:underline">
                Read the warranty policy
              </Link>
            </div>
          </div>
          {pricingApproved ? (
            <Link href="/cost-and-payment" className="mt-8 inline-flex items-center gap-2 font-body font-semibold text-brand-red">
              See costs &amp; payment options <Icon name="arrow" size={16} strokeWidth={2.2} />
            </Link>
          ) : null}
        </div>
      </section>

      {/* Call back */}
      <section className="py-16 md:py-[104px]">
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

      {/* Visit */}
      <section className="bg-brand-warm py-16 md:py-[104px]">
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

      <PhotoReviewCta />
    </main>
  );
}
