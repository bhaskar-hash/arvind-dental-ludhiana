"use client";

import { useEffect, useState } from "react";
import { business } from "@/lib/business";

/**
 * "Open now · closes 8 pm", worked out in India time from the clinic's regular
 * hours (business.openingHoursSchema). It appears only after the page loads,
 * because the server doesn't know the visitor's current time; the space is
 * reserved so nothing below it moves. Public holidays aren't in the hours, so
 * pages that show this also ask visitors to call first on a holiday.
 */

const CODES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Opening and closing time for each weekday (Sunday = 0), in minutes after midnight. */
export function weekHours(spec: readonly string[]): ([number, number] | null)[] {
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

function clock(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const h12 = h % 12 || 12;
  return `${h12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h >= 12 ? "pm" : "am"}`;
}

/** The status line for a weekday and time, or null if no hours are known. */
export function statusAt(spec: readonly string[], day: number, mins: number) {
  const week = weekHours(spec);
  const today = week[day];
  if (today && mins >= today[0] && mins < today[1]) {
    return { open: true, text: `Open now · closes ${clock(today[1])}` };
  }
  if (today && mins < today[0]) {
    return { open: false, text: `Closed now · opens ${clock(today[0])} today` };
  }
  for (let k = 1; k <= 7; k++) {
    const next = week[(day + k) % 7];
    if (next) {
      const when = k === 1 ? "tomorrow" : NAMES[(day + k) % 7];
      return { open: false, text: `Closed now · opens ${clock(next[0])} ${when}` };
    }
  }
  return null;
}

function nowInIndia() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: SHORT.indexOf(get("weekday")), mins: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<ReturnType<typeof statusAt>>(null);

  useEffect(() => {
    const update = () => {
      const { day, mins } = nowInIndia();
      setStatus(day >= 0 ? statusAt(business.openingHoursSchema, day, mins) : null);
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!business.openingHoursSchema.length) return null;

  return (
    <span className={`inline-flex min-h-[24px] items-center gap-2 font-body text-sm font-semibold ${className}`}>
      {status ? (
        <>
          <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full ${status.open ? "bg-brand-wa" : "bg-brand-red"}`} />
          <span className={status.open ? "text-brand-ink" : "text-brand-muted"}>{status.text}</span>
        </>
      ) : null}
    </span>
  );
}
