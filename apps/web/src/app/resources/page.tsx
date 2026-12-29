import type { Metadata } from "next";
import Link from "next/link";
import { AiImage, ArticleCover } from "@/components/AiImage";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { blogPosts } from "@/lib/blog";
import { business } from "@/lib/business";
import { hoursOn } from "@/lib/hours";
import { illustration } from "@/lib/illustrations";
import { warrantyCheckupMonths } from "@/lib/policies";
import { crownFromFee, formatRupees, implantFromFee, payment, routineFees } from "@/lib/pricing";
import { buildFaqSchema } from "@/lib/schema";
import { pageTitle } from "@/lib/seo";
import { btn, container, eyebrow, h2, narrow } from "@/lib/styles";

const DESCRIPTION = `What to do first in a dental emergency, and answers about booking, prices, treatments and children's teeth from ${business.name}, ${business.addressLocality}.`;

export const metadata: Metadata = {
  title: pageTitle("Dental Emergency First Aid and Common Questions"),
  description: DESCRIPTION,
  alternates: { canonical: `${business.siteUrl}/resources` },
};

/**
 * First steps only. The full advice, with sources, is in the article
 * "dental-emergency-first-aid" and on /services/emergency-dental-care: keep
 * all three in step.
 */
const FIRST_AID = [
  {
    image: "aid-knocked-out",
    title: "Knocked-out adult tooth",
    body: "Hold it by the white part, never the root. If it is dirty, rinse it gently in milk. Put it back in the gap if it goes in easily, or keep it in milk, and see a dentist straight away.",
    warning: "Never put a baby tooth back in. It can harm the adult tooth underneath.",
  },
  {
    image: "aid-toothache",
    title: "Severe toothache",
    body: "Take paracetamol or ibuprofen as the packet says, if you can normally take them. Rinse with warm salt water, and eat soft food on the other side.",
    warning: "Never hold an aspirin against the gum. It burns.",
  },
  {
    image: "aid-broken",
    title: "Broken or chipped tooth",
    body: "Keep the pieces in milk and bring them with you. Rinse your mouth with warm water. Come the same day if the tooth hurts, is loose, or a large piece has gone.",
  },
  {
    image: "aid-bleeding",
    title: "Bleeding after a tooth is taken out",
    body: "Fold a clean, damp cloth or gauze, place it over the spot and bite firmly for 15 minutes without looking. If it still bleeds, call us.",
  },
];

const FAQ_GROUPS = [
  {
    id: "booking",
    title: "Booking and visits",
    faqs: [
      {
        question: "How do I book an appointment?",
        answer: `Call ${business.telephoneShort}, message us on WhatsApp, or ask for a time on this website. The clinic confirms it with you.`,
      },
      {
        question: "When is the clinic open?",
        answer: `Monday to Saturday from ${hoursOn(1)}, and Sunday from ${hoursOn(0)}. Hours can change on public holidays, so call first.`,
      },
      {
        question: "Can I send photos before I visit?",
        answer:
          "Yes. Send 3 photos on WhatsApp: your smile from the front, your upper teeth and your lower teeth. Dr. Sahu will personally review your photos and send you a voice message — this is not an automated diagnosis. You can then book a visit if you need one.",
      },
      {
        question: "Where exactly is the clinic?",
        answer: `${business.streetAddress}, ${business.addressLocality}, ${business.addressRegion} ${business.postalCode}, near South Model Town. Look for the red building with the RedCity signboard.`,
      },
    ],
  },
  {
    id: "cost",
    title: "Cost",
    faqs: [
      {
        question: "Which prices can you tell me before I visit?",
        answer: `A check-up is ${formatRupees(routineFees.checkup)} and a cleaning is ${formatRupees(routineFees.cleaning)}. Crowns start from ${formatRupees(crownFromFee.pfm)} per tooth and dental implants from ${formatRupees(implantFromFee)} per implant. Other prices depend on your teeth, so you get them in writing after the examination.`,
      },
      {
        question: "Is there a warranty on dental implants?",
        answer: `Yes: 5 years, 10 years or lifetime, depending on the implant option. It covers failure of the implant, and you need a check-up every ${warrantyCheckupMonths} months to keep it. Breakage, and failure caused by poor cleaning, are not covered.`,
      },
      ...(payment.stagedPayments
        ? [
            {
              question: "Can I pay in parts?",
              answer: "Yes, for longer treatment. The stages are written on your estimate. You can pay by UPI, card or cash.",
            },
          ]
        : []),
    ],
  },
  {
    id: "treatments",
    title: "Treatments",
    faqs: [
      {
        question: "Does every toothache mean I need a root canal?",
        answer:
          "No. Cavities, gum problems, sensitivity, grinding, small cracks and even sinus trouble can all make a tooth hurt. That is why the cause is found first.",
      },
      {
        question: "Does getting an implant hurt?",
        answer:
          "The area is numbed first, so you should feel pressure, not pain. Expect some soreness and swelling for a few days afterwards.",
      },
      {
        question: "How long does an implant take?",
        answer:
          "Usually several months, because the bone needs 3 to 4 months to heal around the implant before the crown is fitted. Expect at least four visits.",
      },
    ],
  },
  {
    id: "children",
    title: "Children",
    faqs: [
      {
        question: "When should my child first see a dentist?",
        answer: "When the first tooth appears, or by the first birthday. After that, every six months suits most children.",
      },
      {
        question: "What happens at a child's first visit?",
        answer:
          "Your child can sit on your lap while the teeth are counted and the gums are checked. Nothing is usually drilled or pulled. If something needs treating, it is explained to you first.",
      },
    ],
  },
];

const FEATURED_ARTICLES = [
  "signs-you-might-need-a-root-canal",
  "dental-implants-vs-bridges",
  "dental-implant-cost-factors",
  "bleeding-gums-causes-and-treatment",
  "sensitive-teeth-causes-and-relief",
  "childs-first-dental-visit",
];

export default function ResourcesPage() {
  const articles = FEATURED_ARTICLES.map((slug) => blogPosts.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", ...buildFaqSchema(FAQ_GROUPS.flatMap((g) => g.faqs)) }} />

      <section className="bg-brand-warm pb-12 md:pb-16">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: "Home", path: "/" },
            { name: "Questions and first aid", path: "/resources" },
          ]}
        />
        <div className={`${container} mt-6 md:mt-10`}>
          <h1>
            <span className={`hero-in hero-in-1 block ${eyebrow}`}>Dental first aid and questions</span>
            <span className="sr-only">: </span>
            <span className="hero-in hero-in-2 block max-w-3xl font-headline text-[clamp(2.2rem,4.8vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.02em]">
              What to do now, and what people ask us
            </span>
          </h1>
          <nav aria-label="On this page" className="hero-in hero-in-3 mt-7 flex flex-wrap gap-2.5">
            {[
              { href: "#emergency", label: "Emergency first aid" },
              ...FAQ_GROUPS.map((g) => ({ href: `#${g.id}`, label: g.title })),
              { href: "#articles", label: "Articles" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-brand-line bg-white px-[18px] text-[15px] font-semibold text-brand-ink hover:border-brand-red hover:text-brand-red"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section id="emergency" className="scroll-mt-20 py-14 md:py-20">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${h2} max-w-2xl`}>First aid before you reach the clinic</h2>
            <a href={`tel:${business.telephone}`} className={btn.primary}>
              <Icon name="phone" size={18} />
              Call {business.telephoneShort} before you travel
            </a>
          </div>
          <p className="mt-6 flex items-start gap-3 rounded-[16px] bg-brand-maroon px-5 py-4 leading-relaxed text-white">
            <Icon name="alert" size={22} className="mt-0.5 shrink-0 text-brand-gold" />
            <span>
              <strong>Go to a hospital, not a dentist,</strong> for swelling that makes it hard to breathe or swallow,
              heavy bleeding, or a head injury. In Punjab, dial 108 for an ambulance or 112 for any emergency.
            </span>
          </p>
          <div className="mt-8 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {FIRST_AID.map((f) => {
              const img = illustration(f.image);
              return (
                <article key={f.title} className="flex flex-col overflow-hidden rounded-[18px] border border-brand-line bg-white">
                  {img ? (
                    <AiImage image={img} sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="block aspect-[4/3] w-full object-cover" />
                  ) : null}
                  <div className="p-5">
                    <h3 className="font-headline text-lg font-bold leading-snug">{f.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">{f.body}</p>
                    {f.warning ? <p className="mt-3 text-[15px] font-semibold leading-relaxed text-brand-red">{f.warning}</p> : null}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
            <Link href="/blog/dental-emergency-first-aid" className="inline-flex items-center gap-2 font-semibold text-brand-red">
              The full first-aid guide <Icon name="arrow" size={16} strokeWidth={2.2} />
            </Link>
            <Link href="/services/emergency-dental-care" className="inline-flex items-center gap-2 font-semibold text-brand-red">
              Emergency care at RedCity <Icon name="arrow" size={16} strokeWidth={2.2} />
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-brand-warm py-14 md:py-20">
        <div className={`${narrow} flex flex-col gap-12`}>
          {FAQ_GROUPS.map((g) => (
            <div key={g.id} id={g.id} className="scroll-mt-24">
              <h2 className="font-headline text-[28px] font-extrabold">{g.title}</h2>
              <div className="mt-4">
                <FaqAccordion faqs={g.faqs} openFirst={false} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="articles" className="scroll-mt-20 py-14 md:py-20">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className={h2}>Guides in plain English</h2>
            <Link href="/blog" className={`${btn.outline} min-h-[48px]`}>
              All {blogPosts.length} articles
            </Link>
          </div>
          <div className="mt-9 grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-brand-line bg-white text-brand-ink hover-lift"
              >
                <ArticleCover slug={post.slug} service={post.relatedService} iconClass="h-14 w-14" />
                <span className="flex flex-col gap-2 px-6 pb-7 pt-6">
                  <span className="font-headline text-xl font-bold leading-snug">{post.title}</span>
                  <span className="text-[15px] leading-relaxed text-brand-muted">{post.metaDescription}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
