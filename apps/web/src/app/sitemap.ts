import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { blogPosts } from "@/lib/blog";
import { updatedDate } from "@/lib/article-meta";
import { business } from "@/lib/business";
import { pricingApproved } from "@/lib/pricing";
import { policiesApproved } from "@/lib/policies";
import { pageUpdated } from "@/lib/seo";
import { areas } from "@/lib/areas";
import { areaAlternates } from "@/lib/i18n-areas";
import { LANGS, LOCALIZED_PATHS, isLocalizedPath, languageAlternates, localizedPath, localizedUrl } from "@/lib/i18n";

/**
 * Only indexable pages belong here (no /lp ad pages, nothing marked noindex).
 * lastModified uses each page's real date (pageUpdated in lib/seo.ts, updatedDate
 * in lib/article-meta.ts), not the build time: a date that changes on every
 * deploy teaches search engines to ignore it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => {
    // Pages with Punjabi and Hindi versions list them, so Google links the three.
    const key = path || "/";
    return {
      url: `${business.siteUrl}${path}`,
      lastModified: new Date(pageUpdated(key)),
      changeFrequency,
      priority,
      ...(isLocalizedPath(key) ? { alternates: { languages: languageAlternates(key) } } : {}),
    };
  };

  const latestArticle = blogPosts.map(updatedDate).sort().at(-1) ?? pageUpdated("/blog");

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
    { ...page("/blog", 0.8, "weekly"), lastModified: new Date(latestArticle) },
    page("/privacy", 0.3, "yearly"),
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => page(`/services/${service.slug}`, 0.9));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${business.siteUrl}/blog/${post.slug}`,
    lastModified: new Date(updatedDate(post)),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const localizedRoutes: MetadataRoute.Sitemap = LANGS.flatMap((lang) =>
    LOCALIZED_PATHS.filter((path) => pricingApproved || path !== "/cost-and-payment").map((path) => ({
      url: localizedUrl(lang, path),
      lastModified: new Date(pageUpdated(localizedPath(lang, path))),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 0.8 : 0.7,
      alternates: { languages: languageAlternates(path) },
    })),
  );

  return [...staticRoutes, ...serviceRoutes, ...localizedRoutes, ...blogRoutes];
}
