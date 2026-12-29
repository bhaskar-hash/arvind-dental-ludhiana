import { Icon } from "@/components/Icon";
import type { Timeline } from "@/lib/services";
import { h2 } from "@/lib/styles";

/**
 * A treatment visit by visit. Visits get a solid red marker and waiting time a
 * hollow one, so it is plain at a glance how often you come in and how long
 * the gaps are.
 */
export function TreatmentTimeline({ timeline, ground = "white" }: { timeline: Timeline; /** The section's background, behind the hollow markers. */ ground?: "white" | "warm" }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
      <div className="lg:sticky lg:top-40 lg:self-start">
        <h2 className={h2}>{timeline.heading}</h2>
        <p className="mt-4 text-lg leading-relaxed text-brand-muted">{timeline.lead}</p>
        {timeline.note ? (
          <p className="mt-6 flex items-start gap-3 border-t border-brand-line pt-5 text-[15px] leading-relaxed text-brand-muted">
            <Icon name="clock" size={20} className="mt-0.5 shrink-0 text-brand-red" />
            {timeline.note}
          </p>
        ) : null}
      </div>
      <ol>
        {timeline.steps.map((s, i) => {
          const last = i === timeline.steps.length - 1;
          return (
            <li key={`${s.when}-${s.title}`} className="grid grid-cols-[1.75rem_1fr] gap-x-4 sm:gap-x-6">
              <span aria-hidden className="flex flex-col items-center">
                <span
                  className={`mt-1 h-5 w-5 shrink-0 rounded-full border-[3px] border-brand-red ${
                    s.wait ? (ground === "warm" ? "bg-brand-warm" : "bg-white") : "bg-brand-red"
                  }`}
                />
                {last ? null : (
                  <span className={`w-0 flex-1 border-l-2 ${s.wait ? "border-dashed border-brand-red/40" : "border-brand-red/40"}`} />
                )}
              </span>
              <div className={last ? "" : "pb-8"}>
                <p className="text-[15px] font-semibold text-brand-red">{s.when}</p>
                <h3 className="mt-0.5 font-headline text-xl font-bold leading-snug">{s.title}</h3>
                <p className="mt-1.5 max-w-xl leading-relaxed text-brand-muted">{s.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
