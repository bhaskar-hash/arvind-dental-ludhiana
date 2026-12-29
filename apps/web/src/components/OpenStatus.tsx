"use client";

import { useEffect, useState } from "react";
import { statusAt, type SiteLang } from "@/lib/hours";

/**
 * "Open now · closes 8 pm", worked out in India time from the clinic's regular
 * hours (lib/hours.ts). It appears only after the page loads, because the
 * server doesn't know the visitor's current time; the space is reserved so
 * nothing below it moves. Public holidays aren't in the hours, so pages that
 * show this also ask visitors to call first on a holiday.
 */

const SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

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

export function OpenStatus({ className = "font-body", lang = "en" }: { className?: string; lang?: SiteLang }) {
  const [status, setStatus] = useState<ReturnType<typeof statusAt>>(null);

  useEffect(() => {
    const update = () => {
      const { day, mins } = nowInIndia();
      setStatus(day >= 0 ? statusAt(day, mins, lang) : null);
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [lang]);

  return (
    <span className={`inline-flex min-h-[24px] items-center gap-2 text-sm font-semibold ${className}`}>
      {status ? (
        <>
          <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full ${status.open ? "bg-brand-wa" : "bg-brand-red"}`} />
          <span className={status.open ? "text-brand-ink" : "text-brand-muted"}>{status.text}</span>
        </>
      ) : null}
    </span>
  );
}
