"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { inLanguage, langOf } from "@/lib/i18n-nav";

/**
 * Hides the English footer on Punjabi and Hindi pages, which have their own
 * (app/[lang]/layout.tsx). An address that doesn't exist, such as /pa/xyz,
 * shows the English "not found" page, so it keeps the English footer.
 */
export function EnglishOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const lang = langOf(pathname);
  const hasOwnFooter = lang !== "en" && inLanguage(pathname, lang) === pathname;
  return hasOwnFooter ? null : <>{children}</>;
}
