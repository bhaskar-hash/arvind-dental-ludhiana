import { container } from "@/lib/styles";

/**
 * Links to a page's sections. Sticky under the header on wide screens, so the
 * sections it points to need `ON_THIS_PAGE_ANCHOR` to clear both bars.
 */
export const ON_THIS_PAGE_ANCHOR = "scroll-mt-20 md:scroll-mt-36";

export function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="border-b border-brand-line bg-white md:sticky md:top-[72px] md:z-30">
      <div className={`${container} flex items-center gap-2 overflow-x-auto py-2.5 [scrollbar-width:none] [mask-image:linear-gradient(to_right,#000_85%,transparent)] md:[mask-image:none]`}>
        <span className="mr-1 shrink-0 font-body text-xs font-bold uppercase tracking-[0.14em] text-brand-muted">On this page</span>
        {items.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className="inline-flex min-h-[38px] shrink-0 items-center rounded-full border border-brand-line px-3.5 font-body text-sm font-semibold text-brand-ink hover:border-brand-red hover:text-brand-red"
          >
            {t.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
