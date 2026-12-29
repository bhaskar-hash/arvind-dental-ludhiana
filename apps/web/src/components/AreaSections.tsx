import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PlanTable } from "@/components/PlanTable";
import type { AreaPlan } from "@/lib/area-plans";
import { container, eyebrow, h2 } from "@/lib/styles";

/** Sections shared by the English, Punjabi and Hindi town pages. Text comes from lib/. */

export interface PriceTile {
  label: string;
  /** "from", in the page's language. */
  from?: string;
  price: string;
  unit?: string;
}

/** Starting prices straight under the page heading, so they are on the first phone screen. */
export function PriceTiles({ tiles, className = "" }: { tiles: PriceTile[]; className?: string }) {
  return (
    <dl className={`grid grid-cols-3 gap-2 sm:gap-3 ${className}`}>
      {tiles.map((t) => (
        <div key={t.label} className="flex flex-col rounded-2xl border border-brand-line bg-white px-3 py-3.5 sm:px-5 sm:py-4">
          <dt className="text-[13px] font-semibold leading-snug text-brand-ink sm:text-sm">{t.label}</dt>
          <dd className="mt-auto pt-1.5 text-xs leading-snug text-brand-muted">
            {t.from ? `${t.from} ` : null}
            <span className="block font-headline text-[clamp(1.15rem,5vw,1.6rem)] font-extrabold leading-tight text-brand-ink">{t.price}</span>
            {t.unit}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The town's own visit plan (lib/area-plans.ts) with its planning tip. */
export function PlanSection({
  plan,
  tip,
  tipLabel,
  localFont,
}: {
  plan: AreaPlan;
  tip: { title: string; body: string };
  tipLabel: string;
  /** Font class for Punjabi and Hindi headings; English uses the site's heading styles. */
  localFont?: string;
}) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className={container}>
        <p className={localFont ? "text-sm font-bold text-brand-red" : eyebrow}>{plan.eyebrow}</p>
        <h2
          className={
            localFont ? `${localFont} mt-2 max-w-3xl text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-[1.3] text-brand-ink` : `${h2} max-w-3xl`
          }
        >
          {plan.heading}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-brand-muted">{plan.lead}</p>
        <PlanTable table={plan.table} className="mt-8 md:mt-10" headingFont={localFont ?? "font-headline"} />
        <div className="mt-6 flex items-start gap-4 rounded-[20px] border border-brand-gold/40 bg-[#FFF8E6] p-5 sm:p-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold text-brand-maroon">
            <Icon name="alert" size={18} />
          </span>
          <div>
            <p className={`text-lg font-bold leading-snug text-brand-ink ${localFont ?? "font-headline"}`}>
              {tipLabel} {tip.title}
            </p>
            <p className="mt-1 text-[15px] leading-relaxed text-brand-muted">{tip.body}</p>
          </div>
        </div>
        <Link href={plan.link.href} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-red">
          {plan.link.label} <Icon name="arrow" size={16} />
        </Link>
      </div>
    </section>
  );
}
