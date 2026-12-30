"use client";

import Link from "next/link";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { whatsappLink } from "@/lib/business";
import { sourceLine } from "@/lib/attribution";
import { gtagEvent } from "@/lib/gtag";
import { trackLead } from "@/lib/ads";
import { field } from "@/lib/styles";

/**
 * There's no booking backend yet, so these forms don't store anything: on
 * submit they open WhatsApp with the patient's request already written, and
 * the patient sends it themselves. Nothing is kept on the website.
 */

const TOPICS = [
  "Tooth pain",
  "Missing teeth or implants",
  "Dentures",
  "A brighter or straighter smile",
  "My child's teeth",
  "Cost of a treatment",
  "Something else",
];
const TIMES = ["Morning", "Afternoon", "Evening"];

/**
 * Every word of the booking form. English is the default; the Punjabi and
 * Hindi pages hand in their own (lib/i18n-forms.ts), so other visitors don't
 * download them.
 */
export interface BookingText {
  greeting: string;
  button: string;
  name: string;
  phone: string;
  day: string;
  time: string;
  times: string[];
  note: string;
  optional: string;
  consent: string;
  privacy: string;
  after: string;
  errors: { name: string; phone: string; consent: string };
  /** Labels in the WhatsApp message. */
  message: { name: string; phone: string; day: string; anyDay: string; time: string; note: string };
  /** Sunday to Saturday and January to December: many browsers can't write dates in Punjabi. */
  days?: string[];
  months?: string[];
}

/**
 * The chosen day in words. A date field gives midnight UTC, so it is read back
 * in UTC: in local time, a visitor in Canada would ask for the day before.
 */
function dayInWords(day: string, t: BookingText) {
  const d = new Date(day);
  return t.days && t.months
    ? `${t.days[d.getUTCDay()]}, ${d.getUTCDate()} ${t.months[d.getUTCMonth()]}`
    : d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
}

const ERRORS: BookingText["errors"] = {
  name: "Please add your name.",
  phone: "Please add a 10-digit mobile number, for example 98765 43210.",
  consent: "Please tick this box so we can contact you.",
};

const BOOKING_EN: BookingText = {
  greeting: "Hi, I'd like to book a consultation at RedCity Dental Care.",
  button: "Request this appointment",
  name: "Your name",
  phone: "Mobile number",
  day: "Preferred day",
  time: "Preferred time",
  times: TIMES,
  note: "What's bothering you?",
  optional: "Optional",
  consent: "I agree to RedCity Dental contacting me about this request by phone or WhatsApp. My details are used only for this. See our",
  privacy: "privacy policy",
  after: "This opens WhatsApp with your request ready to send, and we confirm the time with you. Nothing is stored on this website.",
  errors: ERRORS,
  message: { name: "Name", phone: "Mobile", day: "Preferred day", anyDay: "any", time: "Preferred time", note: "About" },
};

function Field({
  label,
  hint,
  error,
  children,
  id,
  wide,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  id: string;
  wide?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="font-body text-sm font-semibold">
        {label}
        {hint ? <span className="ml-1.5 font-normal text-brand-muted">{hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="font-body text-sm font-semibold text-brand-red">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const REQUEST_EVENTS = { callback: "callback_request", booking: "booking_request", camp: "camp_request" } as const;

/** An Indian mobile number as 10 digits, or null. Accepts +91, 91, 0 and spaces or dashes. */
function indianMobile(raw: string): string | null {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

function useRequest(kind: keyof typeof REQUEST_EVENTS, messages = ERRORS) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(e: FormEvent<HTMLFormElement>, build: (data: FormData) => string[]) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    if (String(data.get("name") ?? "").trim().length < 2) next.name = messages.name;
    const mobile = indianMobile(String(data.get("phone") ?? ""));
    if (!mobile) next.phone = messages.phone;
    if (!data.get("consent")) next.consent = messages.consent;
    setErrors(next);
    const firstBad = (["name", "phone", "consent"] as const).find((k) => next[k]);
    if (firstBad) {
      form.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    // Send the cleaned-up number and where the patient came from, so the
    // clinic can reply and see which pages and sources bring enquiries.
    data.set("phone", `+91 ${mobile!.slice(0, 5)} ${mobile!.slice(5)}`);
    const lines = build(data);
    lines.push(`Page: ${window.location.pathname}`);
    const source = sourceLine();
    if (source) lines.push(source);

    gtagEvent({ action: REQUEST_EVENTS[kind], params: {} });
    trackLead("form");
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return { errors, submit };
}

function Consent({ id, error, text = BOOKING_EN }: { id: string; error?: string; text?: Pick<BookingText, "consent" | "privacy"> }) {
  return (
    <div className="sm:col-span-2">
      <label htmlFor={id} className="flex items-start gap-3 font-body text-sm text-brand-muted">
        <input
          id={id}
          name="consent"
          type="checkbox"
          required
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 h-[22px] w-[22px] shrink-0 accent-brand-red"
        />
        <span>
          {text.consent}{" "}
          <Link href="/privacy" className="font-semibold text-brand-red underline">
            {text.privacy}
          </Link>
          .
        </span>
      </label>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 font-body text-sm font-semibold text-brand-red">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const formShell =
  "grid gap-5 rounded-3xl border border-brand-line bg-white p-6 shadow-[0_24px_48px_-28px_rgba(43,10,15,0.35)] sm:grid-cols-2 sm:p-8";

const submitBtn =
  "sm:col-span-2 min-h-[54px] rounded-xl bg-brand-red font-body text-base font-semibold text-white hover:bg-brand-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2";

export function CallbackForm() {
  const id = useId();
  const { errors, submit } = useRequest("callback");

  return (
    <form
      noValidate
      onSubmit={(e) =>
        submit(e, (d) => [
          "Hi, I'd like a call back from RedCity Dental Care.",
          `Name: ${d.get("name")}`,
          `Mobile: ${d.get("phone")}`,
          `About: ${d.get("topic")}`,
          `Best time to call: ${d.get("time")}`,
        ])
      }
      className={formShell}
    >
      <h3 className="font-headline text-[22px] font-bold sm:col-span-2">Request a call back</h3>
      <Field label="Your name" id={`${id}-name`} error={errors.name} wide>
        <input id={`${id}-name`} name="name" type="text" autoComplete="name" required maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-error` : undefined} className={field} />
      </Field>
      <Field label="Mobile number" id={`${id}-phone`} error={errors.phone} wide>
        <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required maxLength={17} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-error` : undefined} className={field} />
      </Field>
      <Field label="What would you like help with?" id={`${id}-topic`}>
        <select id={`${id}-topic`} name="topic" className={field}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field label="Best time to call" id={`${id}-time`}>
        <select id={`${id}-time`} name="time" className={field}>
          {TIMES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Consent id={`${id}-consent`} error={errors.consent} />
      <button type="submit" className={submitBtn}>
        Request a call back
      </button>
      <p className="font-body text-xs text-brand-muted sm:col-span-2">
        This opens WhatsApp with your request ready to send. Nothing is stored on this website.
      </p>
    </form>
  );
}

export function BookingForm({ text: t = BOOKING_EN }: { text?: BookingText } = {}) {
  const id = useId();
  const { errors, submit } = useRequest("booking", t.errors);
  // Set after mount: today's date differs between the server and the browser.
  const [today, setToday] = useState<string | undefined>();
  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  return (
    <form
      noValidate
      onSubmit={(e) =>
        submit(e, (d) => {
          const day = String(d.get("day") ?? "");
          const note = String(d.get("note") ?? "").trim();
          const m = t.message;
          return [
            t.greeting,
            `${m.name}: ${d.get("name")}`,
            `${m.phone}: ${d.get("phone")}`,
            `${m.day}: ${day ? dayInWords(day, t) : m.anyDay}`,
            `${m.time}: ${d.get("time")}`,
            ...(note ? [`${m.note}: ${note}`] : []),
          ];
        })
      }
      className={formShell}
    >
      <Field label={t.name} id={`${id}-name`} error={errors.name}>
        <input id={`${id}-name`} name="name" type="text" autoComplete="name" required maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-error` : undefined} className={field} />
      </Field>
      <Field label={t.phone} id={`${id}-phone`} error={errors.phone}>
        <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required maxLength={17} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-error` : undefined} className={field} />
      </Field>
      <Field label={t.day} id={`${id}-day`}>
        <input id={`${id}-day`} name="day" type="date" min={today} className={field} />
      </Field>
      <Field label={t.time} id={`${id}-time`}>
        <select id={`${id}-time`} name="time" className={field}>
          {t.times.map((time) => (
            <option key={time}>{time}</option>
          ))}
        </select>
      </Field>
      <Field label={t.note} hint={t.optional} id={`${id}-note`} wide>
        <textarea id={`${id}-note`} name="note" rows={3} className={`${field} py-3`} />
      </Field>
      <Consent id={`${id}-consent`} error={errors.consent} text={t} />
      <button type="submit" className={submitBtn}>
        {t.button}
      </button>
      <p className="font-body text-xs text-brand-muted sm:col-span-2">{t.after}</p>
    </form>
  );
}

/**
 * Short form for the ads landing pages: name, mobile, treatment and time.
 * Any link with a `data-treatment` attribute (the treatment cards) picks that
 * treatment here, so a tap on a card lands on a form that is already filled in.
 */
export function QuickBookForm({
  greeting,
  button,
  treatments,
}: {
  greeting: string;
  button: string;
  treatments: string[];
}) {
  const id = useId();
  const { errors, submit } = useRequest("booking");
  const [treatment, setTreatment] = useState(treatments[0]);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-treatment]");
      const value = el?.dataset.treatment;
      if (!value || !treatments.includes(value)) return;
      setTreatment(value);
      setPicked(true);
      clearTimeout(timer);
      timer = setTimeout(() => setPicked(false), 1600);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(timer);
    };
  }, [treatments]);

  return (
    <form
      noValidate
      onSubmit={(e) =>
        submit(e, (d) => [
          greeting,
          `Name: ${d.get("name")}`,
          `Mobile: ${d.get("phone")}`,
          `Treatment: ${d.get("treatment")}`,
          `Preferred time: ${d.get("time")}`,
        ])
      }
      className={formShell}
    >
      <Field label="Your name" id={`${id}-name`} error={errors.name} wide>
        <input id={`${id}-name`} name="name" type="text" autoComplete="name" required maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-error` : undefined} className={field} />
      </Field>
      <Field label="Mobile number" id={`${id}-phone`} error={errors.phone} wide>
        <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required maxLength={17} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-error` : undefined} className={field} />
      </Field>
      <Field label="Treatment" id={`${id}-treatment`}>
        <select
          id={`${id}-treatment`}
          name="treatment"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          className={`${field} transition-shadow ${picked ? "border-brand-red ring-4 ring-brand-red/20" : ""}`}
        >
          {treatments.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field label="Preferred time" id={`${id}-time`}>
        <select id={`${id}-time`} name="time" className={field}>
          {["Any time", ...TIMES].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Consent id={`${id}-consent`} error={errors.consent} />
      <button type="submit" className={submitBtn}>
        {button}
      </button>
      <p className="font-body text-xs text-brand-muted sm:col-span-2">
        This opens WhatsApp with your request ready to send, and we confirm the time with you.
        Nothing is stored on this website.
      </p>
    </form>
  );
}

const ORG_TYPES = ["Office", "Factory or workshop", "Housing society or other group"];

/** Enquiry for dental check-ups at a workplace (not schools or colleges: see /dental-camps). */
export function WorkplaceForm() {
  const id = useId();
  const { errors, submit } = useRequest("camp");

  return (
    <form
      noValidate
      onSubmit={(e) =>
        submit(e, (d) => {
          const optional = (key: string, label: string) => {
            const v = String(d.get(key) ?? "").trim();
            return v ? [`${label}: ${v}`] : [];
          };
          return [
            "Hi, I'd like to plan dental check-ups at our workplace with RedCity Dental Care.",
            `Name: ${d.get("name")}`,
            `Mobile: ${d.get("phone")}`,
            `Organisation: ${String(d.get("org") ?? "").trim() || "not given"} (${d.get("type")})`,
            ...optional("people", "About how many people"),
            ...optional("dates", "Preferred dates"),
            ...optional("place", "Where"),
            ...optional("note", "Anything else"),
          ];
        })
      }
      className={formShell}
    >
      <h3 className="font-headline text-[22px] font-bold sm:col-span-2">Plan a workplace visit</h3>
      <Field label="Your name" id={`${id}-name`} error={errors.name}>
        <input id={`${id}-name`} name="name" type="text" autoComplete="name" required maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-error` : undefined} className={field} />
      </Field>
      <Field label="Mobile number" id={`${id}-phone`} error={errors.phone}>
        <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required maxLength={17} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-error` : undefined} className={field} />
      </Field>
      <Field label="Organisation name" id={`${id}-org`}>
        <input id={`${id}-org`} name="org" type="text" autoComplete="organization" className={field} />
      </Field>
      <Field label="Type of organisation" id={`${id}-type`}>
        <select id={`${id}-type`} name="type" className={field}>
          {ORG_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field label="About how many people?" hint="Optional" id={`${id}-people`}>
        <input id={`${id}-people`} name="people" type="number" inputMode="numeric" min={1} className={field} />
      </Field>
      <Field label="Preferred dates" hint="Optional" id={`${id}-dates`}>
        <input id={`${id}-dates`} name="dates" type="text" placeholder="e.g. a weekday in November" className={field} />
      </Field>
      <Field label="Where in Ludhiana?" hint="Optional" id={`${id}-place`} wide>
        <input id={`${id}-place`} name="place" type="text" className={field} />
      </Field>
      <Field label="Anything else we should know?" hint="Optional" id={`${id}-note`} wide>
        <textarea id={`${id}-note`} name="note" rows={3} className={`${field} py-3`} />
      </Field>
      <Consent id={`${id}-consent`} error={errors.consent} />
      <button type="submit" className={submitBtn}>
        Send request
      </button>
      <p className="font-body text-xs text-brand-muted sm:col-span-2">
        This opens WhatsApp with your request ready to send, and we reply with a plan and a
        quote. Nothing is stored on this website.
      </p>
    </form>
  );
}
