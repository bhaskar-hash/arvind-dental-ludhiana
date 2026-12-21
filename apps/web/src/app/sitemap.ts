import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { ARTICLES_UPDATED, blogPosts } from "@/lib/blog";
import { business } from "@/lib/business";
import { pricingApproved } from "@/lib/pricing";
import { policiesApproved } from "@/lib/policies";
import { PAGES_UPDATED } from "@/lib/seo";

/**
 * Only indexable pages belong here (no /lp ad pages, nothing marked noindex).
 * lastModified uses real dates (PAGES_UPDATED, ARTICLES_UPDATED), not the build
 * time: a date that changes on every deploy teaches search engines to ignore it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = new Date(PAGES_UPDATED);
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${business.siteUrl}${path}`,
    lastModified: pages,
    changeFrequency,
    priority,
  });

  const staticRoutes: MetadataRoute.Sitemap = [
    page("", 1.0, "weekly"),
    page("/services", 0.9, "weekly"),
    page("/location", 0.8),
    page("/about", 0.8),
    ...(pricingApproved ? [page("/cost-and-payment", 0.8)] : []),
    ...(policiesApproved ? [page("/policies", 0.6)] : []),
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

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
