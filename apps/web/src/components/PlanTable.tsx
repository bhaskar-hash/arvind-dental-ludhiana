import Link from "next/link";

/**
 * One table that stays readable on a phone: from `md` up it is an ordinary
 * table; below that each row becomes a card, and each cell shows its column
 * name (from data-label, so the words are not repeated in the HTML). When a
 * table compares two things, the two sit side by side in the card. The roles
 * keep it a table for screen readers when CSS changes `display`.
 *
 * The first cell of every row is that row's heading.
 */
export interface PlanTableData {
  /** Says what the table shows, for screen readers and search engines. */
  caption: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

/** Phones: the column to notice sits right under the heading, with its name on the same line. */
const strongLabel = "max-md:before:content-[attr(data-label)_':_'] max-md:before:font-normal max-md:before:text-brand-muted";

const label =
  "max-md:before:mb-0.5 max-md:before:block max-md:before:text-xs max-md:before:font-semibold max-md:before:text-brand-muted max-md:before:content-[attr(data-label)]";

export function PlanTable({
  table,
  className = "",
  headingFont = "font-headline",
  strong,
  links,
}: {
  table: PlanTableData;
  className?: string;
  /** Font class for row headings (Gurmukhi and Devanagari pages pass their own). */
  headingFont?: string;
  /** Index of a column to make stand out, such as the price. */
  strong?: number;
  /** Pages the row headings link to, by heading. */
  links?: Record<string, string | undefined>;
}) {
  const sideBySide = table.columns.length === 3 && strong === undefined;
  return (
    <div className={className}>
      <div className="md:overflow-hidden md:rounded-[20px] md:border md:border-brand-line md:bg-white">
        <table role="table" className="w-full border-collapse text-left text-[15px] leading-relaxed max-md:block">
          <caption className="sr-only">{table.caption}</caption>
          <thead role="rowgroup" className="max-md:sr-only">
            <tr role="row" className="bg-brand-blush">
              {table.columns.map((c, i) => (
                <th key={i} role="columnheader" scope="col" className="px-5 py-4 text-sm font-bold text-brand-ink">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="max-md:flex max-md:flex-col max-md:gap-3">
            {table.rows.map((row) => {
              const href = links?.[row[0]];
              return (
                <tr
                  key={row[0]}
                  role="row"
                  className={`max-md:rounded-[20px] max-md:border max-md:border-brand-line max-md:bg-white max-md:p-5 md:border-t md:border-brand-line ${
                    sideBySide ? "max-md:grid max-md:grid-cols-2 max-md:gap-x-5" : "max-md:block"
                  }`}
                >
                  <th
                    role="rowheader"
                    scope="row"
                    className={`align-top font-bold text-brand-ink max-md:col-span-2 max-md:block max-md:text-lg max-md:leading-snug md:w-[24%] md:px-5 md:py-4 ${headingFont}`}
                  >
                    {href ? (
                      <Link
                        href={href}
                        className="text-brand-red underline decoration-brand-red/30 underline-offset-4 hover:decoration-brand-red"
                      >
                        {row[0]}
                      </Link>
                    ) : (
                      row[0]
                    )}
                  </th>
                  {row.slice(1).map((cell, i) => (
                    <td
                      key={i}
                      role="cell"
                      data-label={table.columns[i + 1]}
                      className={`align-top md:px-5 md:py-4 ${cell === "—" ? "max-md:hidden" : "max-md:block"} ${
                        strong === i + 1
                          ? `font-bold text-brand-ink max-md:mt-1 max-md:text-base ${strongLabel}`
                          : `text-brand-ink max-md:mt-3 md:text-brand-muted ${label}`
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {table.note ? <p className="mt-4 text-sm text-brand-muted">{table.note}</p> : null}
    </div>
  );
}
