"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";
import { business, whatsappLink } from "@/lib/business";
import { langOf } from "@/lib/i18n-nav";

const WA_MESSAGE = {
  pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਨੂੰ RedCity Dental Care ਵਿੱਚ ਮੁਲਾਕਾਤ ਦਾ ਸਮਾਂ ਚਾਹੀਦਾ ਹੈ।",
  hi: "नमस्ते, मुझे RedCity Dental Care में मुलाक़ात का समय चाहिए।",
} as const;

/** Button labels, in the language of the page. */
const LABELS = {
  en: { nav: "Quick actions", call: "Call", whatsapp: "WhatsApp", book: "Book", chat: "Chat on WhatsApp" },
  pa: { nav: "ਤੁਰੰਤ ਸੰਪਰਕ", call: "ਕਾਲ ਕਰੋ", whatsapp: "WhatsApp", book: "ਸਮਾਂ ਲਓ", chat: "WhatsApp ਉੱਤੇ ਗੱਲ ਕਰੋ" },
  hi: { nav: "तुरंत संपर्क", call: "कॉल करें", whatsapp: "WhatsApp", book: "समय लें", chat: "WhatsApp पर बात करें" },
} as const;

export function StickyActions() {
  // On ads landing pages "Book" scrolls to the form on the same page.
  const pathname = usePathname() ?? "";
  const landing = pathname.startsWith("/lp/");
  // On Punjabi and Hindi pages the WhatsApp message is in that language.
  const lang = langOf(pathname);
  const waUrl = lang === "en" ? business.whatsappUrl : whatsappLink(WA_MESSAGE[lang]);
  const bookHref = lang === "en" ? business.bookHref : `/${lang}/location#book`;
  const tag = lang === "en" ? undefined : `${lang}-IN`;
  const t = LABELS[lang];
  const font = lang === "pa" ? "font-gurmukhi" : "font-body";
  // The first screen has its own buttons, and the floating one would cover part of it.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      {/* Mobile: full-width bottom action bar */}
      <nav
        aria-label={t.nav}
        lang={tag}
        data-bar="sticky"
        className={`fixed inset-x-0 bottom-0 z-50 grid h-[68px] grid-cols-3 ${font} text-[13px] font-semibold text-white shadow-[0_-8px_24px_rgba(0,0,0,0.15)] md:hidden`}
      >
        <a
          href={`tel:${business.telephone}`}
          className="flex flex-col items-center justify-center gap-1 bg-brand-ink"
        >
          <Icon name="phone" size={20} />
          {t.call}
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 bg-brand-wa"
        >
          <Icon name="chat" size={20} />
          {t.whatsapp}
        </a>
        <Link
          href={landing ? "#book" : bookHref}
          className="flex flex-col items-center justify-center gap-1 bg-brand-red"
        >
          <Icon name="calendar" size={20} />
          {t.book}
        </Link>
      </nav>
      {/* Spacer so the mobile bar never covers footer content */}
      <div className="h-[68px] bg-brand-footer md:hidden" aria-hidden />

      {/* Desktop: floating WhatsApp button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-placement="floating"
        lang={tag}
        className={`fixed bottom-6 right-6 z-50 hidden items-center gap-2 rounded-full bg-brand-wa px-5 py-3 ${font} text-sm font-semibold text-white shadow-lg transition-[opacity,visibility] duration-200 hover:brightness-110 md:flex ${
          scrolled ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <Icon name="chat" size={18} />
        {t.chat}
      </a>
    </>
  );
}
