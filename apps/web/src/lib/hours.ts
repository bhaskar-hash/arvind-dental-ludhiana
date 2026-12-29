import { business } from "./business";

/**
 * The clinic's opening hours, worked out from business.openingHoursSchema for
 * every place that shows them: the hours table, "Open now", and structured
 * data, in English, Punjabi and Hindi. Change the hours in business.ts only.
 */

export type SiteLang = "en" | "pa" | "hi";

const CODES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const SCHEMA_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Opening and closing time for each weekday (Sunday = 0), in minutes after midnight. */
export function weekHours(spec: readonly string[] = business.openingHoursSchema): ([number, number] | null)[] {
  const week: ([number, number] | null)[] = Array(7).fill(null);
  for (const entry of spec) {
    const [days, times] = entry.split(" ");
    const [open, close] = (times ?? "").split("-").map((t) => {
      const [h, m] = t.split(":").map(Number);
      return h * 60 + m;
    });
    const [first, last = first] = (days ?? "").split("-");
    let d = CODES.indexOf(first);
    const end = CODES.indexOf(last);
    if (d < 0 || end < 0 || Number.isNaN(open) || Number.isNaN(close)) continue;
    for (let i = 0; i < 7; i++) {
      week[d] = [open, close];
      if (d === end) break;
      d = (d + 1) % 7;
    }
  }
  return week;
}

interface HoursText {
  days: string[];
  /** "10 am", "ਸਵੇਰੇ 10 ਵਜੇ", "सुबह 10 बजे" */
  clock: (mins: number) => string;
  range: (from: string, to: string) => string;
  dayRange: (from: string, to: string) => string;
  closed: string;
  caption: string;
  holidays: string;
  openNow: (closes: string) => string;
  opensToday: (opens: string) => string;
  opensTomorrow: (opens: string) => string;
  opensOn: (day: string, opens: string) => string;
}

const number = (mins: number) => {
  const h = Math.floor(mins / 60) % 12 || 12;
  const m = mins % 60;
  return m ? `${h}:${String(m).padStart(2, "0")}` : `${h}`;
};
/** Morning, afternoon, evening, night: Punjabi and Hindi name the part of the day. */
const part = (mins: number) => (mins < 12 * 60 ? 0 : mins < 16 * 60 ? 1 : mins < 19 * 60 ? 2 : 3);
const PA_PART = ["ਸਵੇਰੇ", "ਦੁਪਹਿਰ", "ਸ਼ਾਮ", "ਰਾਤ"];
const HI_PART = ["सुबह", "दोपहर", "शाम", "रात"];

export const HOURS_TEXT: Record<SiteLang, HoursText> = {
  en: {
    days: SCHEMA_DAYS,
    clock: (m) => `${number(m)} ${m >= 720 ? "pm" : "am"}`,
    range: (a, b) => `${a} to ${b}`,
    dayRange: (a, b) => `${a} to ${b}`,
    closed: "Closed",
    caption: "Clinic hours",
    holidays: "On public holidays, please call before you visit.",
    openNow: (t) => `Open now · closes ${t}`,
    opensToday: (t) => `Closed now · opens ${t} today`,
    opensTomorrow: (t) => `Closed now · opens ${t} tomorrow`,
    opensOn: (d, t) => `Closed now · opens ${t} ${d}`,
  },
  pa: {
    days: ["ਐਤਵਾਰ", "ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ", "ਸ਼ਨੀਵਾਰ"],
    clock: (m) => `${PA_PART[part(m)]} ${number(m)} ਵਜੇ`,
    // "ਸਵੇਰੇ 10 ਤੋਂ ਰਾਤ 8 ਵਜੇ": the word for "o'clock" is said once, at the end.
    range: (a, b) => `${a.replace(" ਵਜੇ", "")} ਤੋਂ ${b}`,
    dayRange: (a, b) => `${a} ਤੋਂ ${b}`,
    closed: "ਬੰਦ",
    caption: "ਕਲੀਨਿਕ ਦਾ ਸਮਾਂ",
    holidays: "ਸਰਕਾਰੀ ਛੁੱਟੀ ਵਾਲੇ ਦਿਨ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਕਾਲ ਕਰੋ।",
    openNow: (t) => `ਹੁਣ ਖੁੱਲ੍ਹਾ ਹੈ · ${t} ਬੰਦ ਹੋਵੇਗਾ`,
    opensToday: (t) => `ਹੁਣ ਬੰਦ ਹੈ · ਅੱਜ ${t} ਖੁੱਲ੍ਹੇਗਾ`,
    opensTomorrow: (t) => `ਹੁਣ ਬੰਦ ਹੈ · ਕੱਲ੍ਹ ${t} ਖੁੱਲ੍ਹੇਗਾ`,
    opensOn: (d, t) => `ਹੁਣ ਬੰਦ ਹੈ · ${d} ${t} ਖੁੱਲ੍ਹੇਗਾ`,
  },
  hi: {
    days: ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"],
    clock: (m) => `${HI_PART[part(m)]} ${number(m)} बजे`,
    range: (a, b) => `${a.replace(" बजे", "")} से ${b}`,
    dayRange: (a, b) => `${a} से ${b}`,
    closed: "बंद",
    caption: "क्लिनिक का समय",
    holidays: "सरकारी छुट्टी के दिन आने से पहले कॉल करें।",
    openNow: (t) => `अभी खुला है · ${t} बंद होगा`,
    opensToday: (t) => `अभी बंद है · आज ${t} खुलेगा`,
    opensTomorrow: (t) => `अभी बंद है · कल ${t} खुलेगा`,
    opensOn: (d, t) => `अभी बंद है · ${d} ${t} खुलेगा`,
  },
};

/** Table rows from Monday on, with neighbouring days that share hours joined. */
export function hoursRows(lang: SiteLang = "en"): { days: string; hours: string }[] {
  const t = HOURS_TEXT[lang];
  const week = weekHours();
  const groups: { first: number; last: number; hours: [number, number] | null }[] = [];
  for (const d of [1, 2, 3, 4, 5, 6, 0]) {
    const h = week[d];
    const prev = groups[groups.length - 1];
    if (prev && String(prev.hours) === String(h)) prev.last = d;
    else groups.push({ first: d, last: d, hours: h });
  }
  return groups.map((g) => ({
    days: g.first === g.last ? t.days[g.first] : t.dayRange(t.days[g.first], t.days[g.last]),
    hours: g.hours ? t.range(t.clock(g.hours[0]), t.clock(g.hours[1])) : t.closed,
  }));
}

/** One day's hours in words ("10 am to 2 pm"); Sunday = 0. */
export function hoursOn(day: number, lang: SiteLang = "en") {
  const t = HOURS_TEXT[lang];
  const h = weekHours()[day];
  return h ? t.range(t.clock(h[0]), t.clock(h[1])) : t.closed;
}

/** The status line for a weekday and time, or null if no hours are known. */
export function statusAt(day: number, mins: number, lang: SiteLang = "en") {
  const t = HOURS_TEXT[lang];
  const week = weekHours();
  const today = week[day];
  if (today && mins >= today[0] && mins < today[1]) return { open: true, text: t.openNow(t.clock(today[1])) };
  if (today && mins < today[0]) return { open: false, text: t.opensToday(t.clock(today[0])) };
  for (let k = 1; k <= 7; k++) {
    const next = week[(day + k) % 7];
    if (next) {
      const at = t.clock(next[0]);
      return { open: false, text: k === 1 ? t.opensTomorrow(at) : t.opensOn(t.days[(day + k) % 7], at) };
    }
  }
  return null;
}

/** schema.org OpeningHoursSpecification, the form Google documents for local businesses. */
export function openingHoursSpecification() {
  const time = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const groups = new Map<string, number[]>();
  weekHours().forEach((h, d) => {
    if (h) groups.set(h.join("-"), [...(groups.get(h.join("-")) ?? []), d]);
  });
  return Array.from(groups.entries()).map(([key, days]) => {
    const [opens, closes] = key.split("-").map(Number);
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days.map((d) => `https://schema.org/${SCHEMA_DAYS[d]}`),
      opens: time(opens),
      closes: time(closes),
    };
  });
}
