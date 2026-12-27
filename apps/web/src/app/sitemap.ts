import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { ARTICLES_UPDATED, blogPosts } from "@/lib/blog";
import { business } from "@/lib/business";
import { pricingApproved } from "@/lib/pricing";
import { policiesApproved } from "@/lib/policies";
import { PAGES_UPDATED } from "@/lib/seo";
import { areas } from "@/lib/areas";
import { areaAlternates } from "@/lib/i18n-areas";
import { LANGS, LOCALIZED_PATHS, isLocalizedPath, languageAlternates, localizedUrl } from "@/lib/i18n";

/**
 * Only indexable pages belong here (no /lp ad pages, nothing marked noindex).
 * lastModified uses real dates (PAGES_UPDATED, ARTICLES_UPDATED), not the build
 * time: a date that changes on every deploy teaches search engines to ignore it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = new Date(PAGES_UPDATED);
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => {
    // Pages with Punjabi and Hindi versions list them, so Google links the three.
    const key = path || "/";
    return {
      url: `${business.siteUrl}${path}`,
      lastModified: pages,
      changeFrequency,
      priority,
      ...(isLocalizedPath(key) ? { alternates: { languages: languageAlternates(key) } } : {}),
    };
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    page("", 1.0, "weekly"),
    page("/services", 0.9, "weekly"),
    page("/location", 0.8),
    page("/about", 0.8),
    ...(pricingApproved ? [page("/cost-and-payment", 0.8)] : []),
    ...(policiesApproved ? [page("/policies", 0.6)] : []),
    page("/quality-and-safety", 0.8),
    { ...page("/areas", 0.7), alternates: { languages: areaAlternates(null) } },
    ...areas.map((a) => ({ ...page(`/areas/${a.slug}`, 0.8), alternates: { languages: areaAlternates(a.slug) } })),
    ...LANGS.flatMap((lang) => [
      { ...page(`/${lang}/areas`, 0.6), alternates: { languages: areaAlternates(null) } },
      ...areas.map((a) => ({ ...page(`/${lang}/areas/${a.slug}`, 0.7), alternates: { languages: areaAlternates(a.slug) } })),
    ]),
    page("/resources", 0.7),
    page("/dental-camps", 0.6),
    { ...page("/blog", 0.8, "weekly"), lastModified: new Date(ARTICLES_UPDATED) },
    page("/privacy", 0.3, "yearly"),
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => page(`/services/${service.slug}`, 0.9));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${business.siteUrl}/blog/${post.slug}`,
    lastModified: new Date(ARTICLES_UPDATED),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const localizedRoutes: MetadataRoute.Sitemap = LANGS.flatMap((lang) =>
    LOCALIZED_PATHS.filter((path) => pricingApproved || path !== "/cost-and-payment").map((path) => ({
      url: localizedUrl(lang, path),
      lastModified: pages,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 0.8 : 0.7,
      alternates: { languages: languageAlternates(path) },
    })),
  );

  return [...staticRoutes, ...serviceRoutes, ...localizedRoutes, ...blogRoutes];
}
