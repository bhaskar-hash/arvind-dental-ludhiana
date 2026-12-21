import { notFound } from "next/navigation";
import { LocalizedPage, localizedMetadata } from "@/components/LocalizedPage";
import { LANGS, type Lang } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: string } }) {
  if (!LANGS.includes(params.lang as Lang)) return {};
  return localizedMetadata(params.lang as Lang, "/cost-and-payment");
}

export default function Page({ params }: { params: { lang: string } }) {
  if (!LANGS.includes(params.lang as Lang)) notFound();
  return <LocalizedPage lang={params.lang as Lang} path="/cost-and-payment" />;
}
