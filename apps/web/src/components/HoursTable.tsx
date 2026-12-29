import { HOURS_TEXT, hoursRows, type SiteLang } from "@/lib/hours";

/** The clinic's opening hours as a real table (lib/hours.ts), with the holiday note under it. */
export function HoursTable({ lang = "en", note = true, className = "" }: { lang?: SiteLang; note?: boolean; className?: string }) {
  const t = HOURS_TEXT[lang];
  return (
    <div className={className}>
      <table className="w-full border-collapse text-[15px]">
        <caption className="sr-only">{t.caption}</caption>
        <tbody>
          {hoursRows(lang).map((r) => (
            <tr key={r.days} className="border-b border-brand-line">
              <th scope="row" className="py-2.5 pr-4 text-left font-medium text-brand-muted">
                {r.days}
              </th>
              <td className="py-2.5 text-right font-semibold text-brand-ink">{r.hours}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {note ? <p className="mt-2.5 text-sm text-brand-muted">{t.holidays}</p> : null}
    </div>
  );
}
