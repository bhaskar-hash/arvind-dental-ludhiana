"use client";

import { useId, useState } from "react";
import { TERMS, plans, formatRupees, type Term, type PlanId } from "@/lib/pricing";
import { whatsappLink } from "@/lib/business";

export function TermPicker({
  term,
  onChange,
  label = "Membership length",
  hint = true,
}: {
  term: Term;
  onChange: (term: Term) => void;
  label?: string;
  /** Point out the lowest monthly price. Off where there is no room for it. */
  hint?: boolean;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="sr-only">{label}</legend>
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-brand-blush p-1 sm:inline-grid sm:auto-cols-auto">
        {TERMS.map((t) => {
          const on = term === t;
          return (
            <label
              key={t}
              className={`relative flex min-h-[48px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-3 py-1.5 text-center font-body text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-brand-gold sm:flex-row sm:gap-2 sm:px-4 ${
                on
                  ? "bg-brand-red text-white"
                  : "text-brand-muted hover:text-brand-ink"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={t}
                checked={on}
                onChange={() => onChange(t)}
                className="sr-only"
              />
              {t} months
              {hint && t === 12 ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    on ? "bg-white/20 text-white" : "bg-white text-brand-red"
                  }`}
                >
                  Lowest monthly price
                </span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function whatsappFor(planName: string, term: Term) {
  return whatsappLink(`Hi, I'd like to know more about the ${planName} membership for ${term} months.`);
}

const Check = ({ className }: { className: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.4}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={`mt-0.5 shrink-0 ${className}`}
  >
    <path d="m5 12 5 5 9-10" />
  </svg>
);

const PLAN_ICONS: Record<PlanId, React.ReactElement> = {
  basic: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  advanced: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </svg>
  ),
  pro: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 9l3 3 5-6 5 6 3-3-1.5 9h-13L4 9Z" />
      <path d="M6.5 18h11" strokeWidth={1.2} />
    </svg>
  ),
  family: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
};

export function MembershipPlans() {
  const [term, setTerm] = useState<Term>(12);

  return (
    <div>
      <TermPicker term={term} onChange={setTerm} />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const price = plan.price[term];
          const family = plan.id === "family";
          const muted = family ? "text-[#E3D1CE]" : "text-brand-muted";
          return (
            <article
              key={plan.id}
              className={`flex flex-col rounded-[22px] p-6 ${
                family ? "bg-brand-maroon text-white" : "border border-brand-line bg-white"
              }`}
            >
              <span
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${
                  family ? "bg-white/15 text-brand-gold" : "bg-brand-blush text-brand-red"
                }`}
              >
                {PLAN_ICONS[plan.id]}
              </span>
              <h3 className="font-headline text-xl font-bold">{plan.name}</h3>
              <p className={`mt-1 font-body text-[15px] ${muted}`}>
                {plan.suits}
              </p>

              <p className="mt-5 font-headline text-4xl font-extrabold leading-none">
                {formatRupees(price)}
              </p>
              <p className={`mt-2 font-body text-sm ${muted}`}>
                for {term} months · about {formatRupees(price / term)} a month
              </p>

              <ul className="mt-5 flex flex-col gap-2.5 font-body text-[15px] leading-snug">
                {plan.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <Check className={family ? "text-brand-gold" : "text-brand-wa"} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {plan.family ? (
                <p className="mt-4 font-body text-sm text-[#E3D1CE]">
                  Extra family member: {formatRupees(plan.family.extraMember[term])} for{" "}
                  {term} months
                </p>
              ) : null}

              <div className="mt-auto pt-6">
                <a
                  href={whatsappFor(plan.name, term)}
                  className={`flex min-h-[48px] items-center justify-center rounded-xl px-4 font-body text-sm font-semibold transition-colors ${
                    family
                      ? "bg-brand-gold text-brand-maroon hover:bg-brand-gold-light"
                      : "border-[1.5px] border-brand-red text-brand-red hover:bg-brand-red hover:text-white"
                  }`}
                >
                  Ask about {plan.name}
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-1.5 font-body text-sm text-brand-muted">
        <p>
          *Larger discounts on crowns, bridges, dentures and implants apply to 6 and
          12-month memberships. Discounts apply to the clinic&apos;s fees; lab work and
          implant parts are charged at the normal price.
        </p>
        <p>This is a membership plan, not dental insurance.</p>
      </div>
    </div>
  );
}
