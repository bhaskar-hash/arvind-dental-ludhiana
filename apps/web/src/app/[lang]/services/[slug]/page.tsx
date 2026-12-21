import { notFound } from "next/navigation";
import { LocalizedPage, localizedMetadata } from "@/components/LocalizedPage";
import { LANGS, LOCALIZED_PATHS, isLocalizedPath, type Lang } from "@/lib/i18n";

/** Punjabi and Hindi treatment pages, e.g. /pa/services/dental-implants. */
export const dynamicParams = false;

const SLUGS = LOCALIZED_PATHS.filter((p) => p.startsWith("/services/")).map((p) => p.slice("/services/".length));

export function generateStaticParams() {
  return LANGS.flatMap((lang) => SLUGS.map((slug) => ({ lang, slug })));
}

function resolve(params: { lang: string; slug: string }) {
  const path = `/services/${params.slug}`;
  if (!LANGS.includes(params.lang as Lang) || !isLocalizedPath(path)) return null;
  return { lang: params.lang as Lang, path };
}

export function generateMetadata({ params }: { params: { lang: string; slug: string } }) {
  const r = resolve(params);
  return r ? localizedMetadata(r.lang, r.path) : {};
}

export default function Page({ params }: { params: { lang: string; slug: string } }) {
  const r = resolve(params);
  if (!r) notFound();
  return <LocalizedPage lang={r.lang} path={r.path} />;
}
