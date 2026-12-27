import { useId } from "react";

/**
 * The RedCity logo, drawn as vector so it stays sharp at every size. It keeps
 * the signboard's idea (a red R holding a white tooth, with a swoosh) without
 * the night-skyline photo that the PNG filled its letters with, which turned
 * muddy at header size.
 */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#eef0f2" />
          <stop offset="1" stopColor="#c9ced4" />
        </linearGradient>
        <clipPath id={`${id}r`}>
          <path d={R} />
        </clipPath>
      </defs>
      <path fill="#A61C2E" d={R} />
      <path
        d="M3 61C17 50 33 45.5 52 45"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
        clipPath={`url(#${id}r)`}
      />
      <path
        fill={`url(#${id}s)`}
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinejoin="round"
        d="M17.5 15.2c0-5.4 4.6-7.6 9-6.4 2 .5 3.3 1.4 4.6 1.4s2.6-.9 4.6-1.4c4.4-1.2 9 1 9 6.4 0 5.6-2.4 9.4-3.4 14.6-.9 4.8-1.8 10.6-4.6 10.6-2.6 0-2.4-8.4-5.6-8.4s-3 8.4-5.6 8.4c-2.8 0-3.7-5.8-4.6-10.6-1-5.2-3.4-9-3.4-14.6z"
      />
    </svg>
  );
}

const R = "M7 6h25.5C45 6 53 13 53 24c0 8.2-4.6 14-11.8 16.4L54.5 58H40.6L29.4 42H19v16H7V6z";

/** Mark + "RedCity" + "Dental Care & Implant Centre". `tone="dark"` for dark backgrounds. */
export function Logo({ tone = "light", compact = false }: { tone?: "light" | "dark"; compact?: boolean }) {
  const dark = tone === "dark";
  return (
    <span className="flex items-center gap-2.5" aria-hidden="true">
      <LogoMark className={compact ? "h-9 w-9" : "h-9 w-9 sm:h-10 sm:w-10"} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-headline text-[24px] font-extrabold tracking-[-0.02em] sm:text-[26px] ${dark ? "text-white" : "text-brand-ink"}`}
        >
          <span className={dark ? "text-[#F2707E]" : "text-brand-red"}>Red</span>City
        </span>
        <span
          className={`mt-1 font-body text-[8.5px] font-semibold uppercase tracking-[0.15em] sm:text-[9px] ${dark ? "text-[#CDBCB9]" : "text-brand-muted"}`}
        >
          Dental Care &amp; Implant Centre
        </span>
      </span>
    </span>
  );
}
