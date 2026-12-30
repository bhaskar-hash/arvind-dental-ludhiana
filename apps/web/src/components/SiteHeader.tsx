"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { business } from "@/lib/business";
import { inLanguage, LANGUAGES, langOf, MENU, NAV_TEXT } from "@/lib/i18n-nav";
import { pricingApproved } from "@/lib/pricing";
import { Logo } from "@/components/Logo";

/**
 * Single-row editorial header, after the Shree Anand Fabrics shell: logo,
 * four text links with a sliding underline, the other two languages, the
 * phone number and a pill booking button. Below 1024px a round menu button
 * opens a full-screen maroon menu with large numbered links. The four items
 * stay as they are: Treatments, Prices & plans, About, Visit us. On Punjabi
 * and Hindi pages they are translated and lead to that language's pages.
 */

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  // Ads landing pages (/lp/...) keep visitors on the booking form: no menu.
  const landing = pathname.startsWith("/lp/");
  const lang = langOf(pathname);
  const t = NAV_TEXT[lang];
  const nav = MENU.filter((path) => pricingApproved || path !== "/cost-and-payment").map((path) => {
    const href = inLanguage(path, lang);
    return {
      href,
      label: t.items[path],
      current: pathname.startsWith(href) || (path === "/cost-and-payment" && pathname.startsWith("/policies")),
    };
  });
  const homeHref = lang === "en" ? "/" : `/${lang}`;
  const bookHref = landing ? "#book" : lang === "en" ? business.bookHref : `${inLanguage("/location", lang)}#book`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // While the full-screen menu is open: lock page scroll, move focus into the
  // menu, close on Escape and keep Tab inside the header.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    header.current?.querySelector<HTMLAnchorElement>("#mnav ol a[href]")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
      if (e.key === "Tab" && header.current) {
        const items = Array.from(header.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])")).filter(
          (el) => el.offsetParent !== null,
        );
        const first = items[0];
        const last = items[items.length - 1];
        if (!first || !last) return;
        const outside = !header.current.contains(document.activeElement);
        if (e.shiftKey && (document.activeElement === first || outside)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || outside)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-xl bg-brand-red px-4 py-3 font-body text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.skip}
      </a>
      <header
        ref={header}
        lang={lang === "en" ? undefined : LANGUAGES.find((l) => l.lang === lang)?.tag}
        className={`hdr sticky top-0 z-40 border-b transition-colors ${
          open ? "border-transparent bg-brand-maroon text-white" : `bg-brand-warm ${scrolled ? "border-brand-line" : "border-transparent"}`
        }`}
      >
        <div className="relative z-40 mx-auto flex min-h-[72px] max-w-6xl items-center justify-between gap-6 px-6">
          <Link
            href={homeHref}
            aria-label={`${business.name}, ${lang === "en" ? "home" : t.home}`}
            className="shrink-0 rounded-xl"
          >
            <Logo tone={open ? "dark" : "light"} />
          </Link>

          <nav aria-label="Main" className={landing ? "hidden" : "hidden items-center gap-6 lg:flex"}>
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={n.current ? "page" : undefined}
                className="nav-link whitespace-nowrap font-body text-[15px] font-medium text-brand-ink hover:text-brand-red aria-[current=page]:text-brand-red"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            {landing || open ? null : <LanguageSwitch look="header" />}
            <a
              href={`tel:${business.telephone}`}
              aria-label={lang === "en" ? `Call the clinic on ${business.telephoneShort}` : `${t.call} ${business.telephoneShort}`}
              className={`hidden items-center gap-2 whitespace-nowrap px-1 font-body text-[15px] font-semibold xl:inline-flex ${open ? "text-white" : "text-brand-ink hover:text-brand-red"}`}
            >
              <Icon name="phone" size={16} className={open ? "text-brand-gold" : "text-brand-red"} />
              {business.telephoneShort}
            </a>
            <Link href={bookHref} className="pill-btn hidden min-h-[44px] items-center px-5 text-[14.5px] sm:inline-flex">
              {t.book} <span className="arr" aria-hidden>→</span>
            </Link>
            <button
              ref={menuBtn}
              type="button"
              aria-expanded={open}
              aria-controls="mnav"
              aria-label={open ? t.closeMenu : t.openMenu}
              onClick={() => setOpen((o) => !o)}
              className={`menu-btn lg:hidden ${open ? "is-open" : ""} ${landing ? "!hidden" : ""}`}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {open ? (
          <nav id="mnav" aria-label="Mobile" className="mnav lg:hidden">
            <LanguageSwitch look="menu" />
            <ol>
              <li>
                <Link href={homeHref} aria-current={pathname === homeHref ? "page" : undefined}>
                  {t.home} <small>00</small>
                </Link>
              </li>
              {nav.map((n, i) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={n.current ? "page" : undefined}>
                    {n.label} <small>{String(i + 1).padStart(2, "0")}</small>
                  </Link>
                </li>
              ))}
            </ol>
            <ul aria-label={t.popular} className="mt-6 flex flex-wrap gap-2">
              {t.quick.map((q) => (
                <li key={q.path}>
                  <Link
                    href={inLanguage(q.path, lang)}
                    className="inline-flex min-h-[40px] items-center rounded-full border border-white/25 px-4 font-body text-sm text-white hover:bg-white/10"
                  >
                    {q.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mnav-foot">
              <div className="flex flex-wrap gap-3">
                <Link href={bookHref} className="pill-btn gold min-h-[52px] px-6">
                  {t.book} <span className="arr" aria-hidden>→</span>
                </Link>
                <a
                  href={`tel:${business.telephone}`}
                  className="hidden min-h-[52px] items-center gap-2 rounded-full border border-white/30 px-6 font-body text-[15px] font-semibold text-white md:inline-flex"
                >
                  <Icon name="phone" size={17} />
                  {t.call} {business.telephoneShort}
                </a>
              </div>
              <p>{t.address}</p>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
