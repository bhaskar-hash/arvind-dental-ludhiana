import Link from "next/link";
import { Icon } from "@/components/Icon";
import { doctor } from "@/lib/doctor";
import { formatRupees, priceGuide, routineFees } from "@/lib/pricing";
import { refundWorkingDays } from "@/lib/policies";
import { container, eyebrow, h2 } from "@/lib/styles";

/**
 * The clinic's published prices as compact rows, read from pricing.ts.
 * X-ray charges are never listed (Dr. Sahu, 14 Nov 2026).
 */
export function PriceList({ priced = false }: { /** Only the treatments with a published price. */ priced?: boolean }) {
  const rows = priced ? priceGuide.filter((r) => r.price !== null) : priceGuide;
  return (
    <ul className="divide-y divide-brand-line overflow-hidden rounded-[20px] border border-brand-line bg-white">
      {rows.map((row) => (
        <li key={row.item} className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6">
          <span className="min-w-0">
            <span className="block font-body text-[15px] font-semibold text-brand-ink sm:text-base">{row.item}</span>
            <span className="mt-0.5 block font-body text-sm text-brand-muted">{row.includes}</span>
          </span>
          <span className="shrink-0 text-right">
            {row.price === null ? (
              <span className="font-body text-sm text-brand-muted">After examination</span>
            ) : (
              <>
                {row.from ? <span className="block font-body text-xs text-brand-muted">from</span> : null}
                <span className="font-headline text-lg font-extrabold text-brand-ink">{formatRupees(row.price)}</span>
                {row.unit ? <span className="block font-body text-xs text-brand-muted">{row.unit}</span> : null}
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The three things RedCity leads with: clear prices, a qualified specialist, checks you can ask about. */
export function StandardsBand({ heading = "Clear prices. A qualified specialist. Checks you can ask about." }: { heading?: string }) {
  const pillars = [
    {
      icon: "receipt" as const,
      title: "Prices before treatment",
      body: `Fees are published on this website. A check-up is ${formatRupees(routineFees.checkup)}, and every treatment comes with a written estimate before it starts. Refunds reach you in ${refundWorkingDays} working days.`,
      href: "/cost-and-payment",
      cta: "See all prices",
    },
    {
      icon: "cap" as const,
      title: "A registered specialist",
      body: `${doctor.name}, ${doctor.credentials}${doctor.registration ? `, ${doctor.registration}` : ""}. A prosthodontist is the dental specialist who plans and replaces teeth.`,
      href: "/about",
      cta: "Meet Dr. Sahu",
    },
    {
      icon: "shield" as const,
      title: "Safety checks you can ask about",
      body: "Examination first, X-rays only when needed to diagnose, and a list of the infection-control checks every patient can expect at a dental clinic.",
      href: "/quality-and-safety",
      cta: "Quality & safety",
    },
  ];
  return (
    <section className="bg-white py-16 md:py-24">
      <div className={container}>
        <p className={eyebrow}>How we work</p>
        <h2 className={`${h2} max-w-3xl`}>{heading}</h2>
        <div className="mt-9 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {pillars.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="group flex flex-col rounded-[20px] border border-brand-line bg-brand-warm p-6 transition-colors hover:border-brand-red/40 hover:bg-white sm:p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red text-white">
                <Icon name={p.icon} size={22} />
              </span>
              <span className="mt-5 font-headline text-xl font-bold text-brand-ink">{p.title}</span>
              <span className="mt-2 font-body text-[15px] leading-relaxed text-brand-muted">{p.body}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-body text-sm font-semibold text-brand-red">
                {p.cta}
                <Icon name="arrow" size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
