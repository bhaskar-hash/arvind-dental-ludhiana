import type { ReactNode } from "react";
import { LocalizedFooter } from "@/components/LocalizedFooter";
import { LANGS, type Lang } from "@/lib/i18n";

/** Punjabi and Hindi pages: the shared header and phone bar, and a footer in the page's own language. */
export default function LocalizedLayout({ children, params }: { children: ReactNode; params: { lang: string } }) {
  return (
    <>
      {children}
      {LANGS.includes(params.lang as Lang) ? <LocalizedFooter lang={params.lang as Lang} /> : null}
    </>
  );
}
