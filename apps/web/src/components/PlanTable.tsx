/**
 * One table that stays readable on a phone: from `md` up it is an ordinary
 * table; below that each row becomes a card, and each cell shows its column
 * name (from data-label, so the words are not repeated in the HTML). The
 * roles keep it a table for screen readers when CSS changes `display`.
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

const label =
  "max-md:before:mb-0.5 max-md:before:block max-md:before:text-xs max-md:before:font-semibold max-md:before:text-brand-muted max-md:before:content-[attr(data-label)]";

export function PlanTable({
  table,
  className = "",
  headingFont = "font-headline",
  strongLast = false,
}: {
  table: PlanTableData;
  className?: string;
  /** Font class for row headings (Gurmukhi and Devanagari pages pass their own). */
  headingFont?: string;
  /** Make the last column stand out, for tables that end in a price. */
  strongLast?: boolean;
}) {
  const last = table.columns.length - 1;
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
            {table.rows.map((row) => (
              <tr
                key={row[0]}
                role="row"
                className="max-md:block max-md:rounded-[20px] max-md:border max-md:border-brand-line max-md:bg-white max-md:p-5 md:border-t md:border-brand-line"
              >
                <th
                  role="rowheader"
                  scope="row"
                  className={`align-top font-bold text-brand-ink max-md:block max-md:text-lg max-md:leading-snug md:w-[24%] md:px-5 md:py-4 ${headingFont}`}
                >
                  {row[0]}
                </th>
                {row.slice(1).map((cell, i) => (
                  <td
                    key={i}
                    role="cell"
                    data-label={table.columns[i + 1]}
                    className={`align-top max-md:mt-3 max-md:block md:px-5 md:py-4 ${label} ${
                      strongLast && i + 1 === last ? "font-semibold text-brand-ink" : "text-brand-ink md:text-brand-muted"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note ? <p className="mt-4 text-sm text-brand-muted">{table.note}</p> : null}
    </div>
  );
}
