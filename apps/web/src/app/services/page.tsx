import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LanguageLinks } from "@/components/LanguageLinks";
import { Reveal } from "@/components/Reveal";
import { ConcernGrid, PhotoReviewCta } from "@/components/Sections";
import { ServiceIcon } from "@/components/ServiceIcon";
import { business, whatsappLink } from "@/lib/business";
import { languageAlternates } from "@/lib/i18n";
import { buildDentistSchema } from "@/lib/schema";
import { ogCard, pageTitle } from "@/lib/seo";
import { getServiceBySlug, moreServices } from "@/lib/services";
import { container, eyebrow, h2 } from "@/lib/styles";
import { opening } from "@/lib/text";
import { slugify } from "@/lib/treatment-menu";

const title = "Dental Treatments & Services in Ludhiana";
const description = `Dental treatments in ${business.addressLocality} at RedCity Dental Care: implants, root canal, fillings, cleaning, crowns, veneers, dentures, children's and emergency care.`;

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: `${business.siteUrl}/services`, languages: languageAlternates("/services") },
  openGraph: {
    title,
    description,
    url: `${business.siteUrl}/services`,
    type: "website",
    images: ogCard("services", "Dental treatments at RedCity Dental Care, Ludhiana"),
  },
};

/** Every treatment the clinic lists, grouped as in the header's Treatments menu. */
const GROUPS = [
  {
    id: "replace-missing-teeth",
    title: "Replace missing teeth",
    pages: ["dental-implants", "dentures-bridges", "full-mouth-rehabilitation", "crowns"],
    more: [],
  },
  {
    id: "treat-and-protect",
    title: "Treat & protect",
    pages: ["root-canal-treatment", "tooth-fillings", "teeth-cleaning", "tooth-extraction", "laser-dentistry", "paediatric-dentistry", "emergency-dental-care"],
    more: ["Routine Check-ups", "Digital Dental X-rays", "Mouth Guards & Night Guards", "Oral Surgery"],
  },
  {
    id: "improve-your-smile",
    title: "Improve your smile",
    pages: ["teeth-whitening", "veneers"],
    more: ["Smile Makeover", "Dental Bonding", "Teeth Reshaping"],
  },
];

export default function ServicesIndexPage() {
  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", ...buildDentistSchema() }} />

      <section className="bg-brand-warm pb-16 md:pb-20">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: "Home", path: "/" },
            { name: "Treatments", path: "/services" },
          ]}
        />
        <div className={`${container} mt-6 md:mt-10`}>
          <h1>
            <span className={`hero-in hero-in-1 block ${eyebrow}`}>Dental treatments in Ludhiana</span>
            <span className="sr-only">: </span>
            <span className="hero-in hero-in-2 block max-w-3xl font-headline text-[clamp(2.4rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.02em]">
              Every treatment, explained simply
            </span>
          </h1>
          <p className="hero-in hero-in-3 mt-5 max-w-2xl font-body text-lg text-brand-muted">
            Each one is planned by {business.doctorName}, {business.doctorCredentials}. Start with what&apos;s bothering
            you, or browse by treatment.
          </p>
          <LanguageLinks path="/services" className="mt-4" />
          <div className="mt-12">
            <ConcernGrid />
          </div>
        </div>
      </section>

      {GROUPS.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-20 py-16 md:py-24 ${gi % 2 ? "bg-brand-warm" : ""}`}>
          <div className={container}>
            <Reveal>
              <h2 className={h2}>{g.title}</h2>
            </Reveal>
            {/* Phones: icon beside the text. Wider: icon on top. */}
            <div
              className={`mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 ${
                g.pages.length + g.more.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {g.pages.map((slug, i) => {
                const s = getServiceBySlug(slug);
                if (!s) return null;
                return (
                  <Reveal key={slug} delay={i % 3} className="h-full">
                    <Link
                      href={`/services/${slug}`}
                      className="group flex h-full gap-4 rounded-[18px] border border-brand-line bg-white p-5 text-brand-ink hover-lift sm:flex-col sm:gap-5 sm:rounded-[22px] sm:p-7"
                    >
                      <span className="badge-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-red text-white sm:h-[60px] sm:w-[60px]">
                        <ServiceIcon slug={slug} className="h-6 w-6 sm:h-7 sm:w-7" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="font-headline text-[19px] font-bold leading-tight sm:text-[22px]">{s.shortName}</span>
                        <span className="mt-1.5 font-body text-[15px] text-brand-muted sm:mt-2">{opening(s.intro)}</span>
                        <span className="mt-auto inline-flex items-center gap-2 pt-3 font-body text-[15px] font-semibold text-brand-red sm:pt-4">
                          Learn more <Icon name="arrow" size={16} strokeWidth={2.2} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
              {g.more.map((name, i) => {
                const m = moreServices.find((x) => x.name === name);
                if (!m) return null;
                const slug = slugify(name);
                return (
                  <Reveal key={name} delay={i % 3} className="h-full">
                    <div
                      id={slug}
                      className="flex h-full scroll-mt-24 gap-4 rounded-[18px] border border-brand-line bg-white p-5 sm:flex-col sm:gap-5 sm:rounded-[22px] sm:p-7"
                    >
                      <span className="badge-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-blush text-brand-red sm:h-[60px] sm:w-[60px]">
                        <ServiceIcon slug={slug} className="h-6 w-6 sm:h-7 sm:w-7" />
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <h3 className="font-headline text-[19px] font-bold leading-tight sm:text-xl">{m.name}</h3>
                        <p className="mt-1.5 font-body text-[15px] text-brand-muted sm:mt-2">{m.body}</p>
                        <a
                          href={whatsappLink(`Hi, I'd like to ask about ${m.name.toLowerCase()} at RedCity Dental Care.`)}
                          className="mt-auto inline-flex items-center gap-2 pt-3 font-body text-[15px] font-semibold text-brand-red sm:pt-4"
                        >
                          Ask about this <Icon name="arrow" size={16} strokeWidth={2.2} />
                        </a>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            {g.id === "treat-and-protect" ? (
              <p className="mt-8 font-body text-brand-muted">
                Planning check-ups for a team? See{" "}
                <Link href="/dental-camps" className="font-semibold text-brand-red underline">
                  dental check-ups at your workplace
                </Link>
                .
              </p>
            ) : null}
          </div>
        </section>
      ))}

      <PhotoReviewCta heading="Not sure which treatment you need? Send us 3 photos." />
    </main>
  );
}
