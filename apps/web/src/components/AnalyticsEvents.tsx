"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackLead } from "@/lib/ads";
import { captureSource, visitRef } from "@/lib/attribution";
import { gtagEvent } from "@/lib/gtag";
import { business } from "@/lib/business";

/**
 * One listener for every call, WhatsApp and Book button on the site, so no
 * button needs its own tracking code. Events only go to Google Analytics when
 * NEXT_PUBLIC_GA_MEASUREMENT_ID is set; until then this only records the
 * visit's source for the forms (lib/attribution.ts).
 */
export function AnalyticsEvents() {
  const pathname = usePathname();
  const firstView = useRef(true);

  useEffect(() => {
    captureSource();
  }, []);

  useEffect(() => {
    const bookPath = business.bookHref.split("#")[0];
    const placementOf = (a: HTMLAnchorElement) =>
      a.dataset.placement ??
      (a.closest('[data-bar="sticky"]')
        ? "sticky_bar"
        : a.closest("header")
          ? "header"
          : a.closest("footer")
            ? "footer"
            : "page");

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      // "Share this article" links are not enquiries: no reference code, no lead.
      if (a.dataset.share) {
        gtagEvent({ action: "share", params: { method: a.dataset.share, page_path: window.location.pathname } });
        return;
      }
      const params = { placement: placementOf(a), page_path: window.location.pathname };
      if (href.startsWith("tel:")) {
        gtagEvent({ action: "call_click", params });
        trackLead("call");
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) {
        // Add the visit reference to the typed message, so the clinic can
        // match this chat to the ad or page that brought it.
        const ref = visitRef();
        if (ref) {
          const [base, query = ""] = href.split("?");
          const text = new URLSearchParams(query).get("text") ?? "";
          if (!text.includes("Ref:")) {
            a.href = `${base}?text=${encodeURIComponent(`${text}${text ? "\n" : ""}Ref: ${ref}`)}`;
          }
        }
        gtagEvent({ action: "whatsapp_click", params });
        trackLead("whatsapp");
      } else if (href === business.bookHref || href.startsWith(`${bookPath}#book`) || /^\/(pa|hi)\/location#book/.test(href)) gtagEvent({ action: "book_click", params });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Page views for client-side navigations. The first view is sent by the GA
  // config itself, so it is skipped here to avoid counting it twice.
  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    gtagEvent({ action: "page_view", params: { page_path: pathname } });
  }, [pathname]);

  return null;
}
