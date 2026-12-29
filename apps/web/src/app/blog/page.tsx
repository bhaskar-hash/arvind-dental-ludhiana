import Link from "next/link";
import type { Metadata } from "next";
import { ArticleCover } from "@/components/AiImage";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { blogPosts } from "@/lib/blog";
import { articleTopics, readingMinutes, topicOf } from "@/lib/article-meta";
import { business } from "@/lib/business";
import { pageTitle } from "@/lib/seo";
import { container } from "@/lib/styles";

const url = `${business.siteUrl}/blog`;
const DESCRIPTION = `${blogPosts.length} short guides to implants, root canals, dentures, crowns, gum problems, costs and children's teeth, written in plain English with sources.`;

export const metadata: Metadata = {
  title: pageTitle("Dental Guides: Treatments, Costs and Care"),
  description: DESCRIPTION,
  alternates: { canonical: url },
};

export default function BlogIndexPage() {
  const groups = articleTopics
    .map((t) => ({ ...t, posts: blogPosts.filter((p) => topicOf(p).id === t.id) }))
    .filter((g) => g.posts.length);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${url}#page`,
          url,
          name: "Dental guides",
          description: DESCRIPTION,
          isPartOf: { "@id": `${business.siteUrl}/#website` },
          publisher: { "@id": `${business.siteUrl}/#dentist` },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: blogPosts.length,
            itemListElement: groups
              .flatMap((g) => g.posts)
              .map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: `${url}/${p.slug}` })),
          },
        }}
      />
      <section className="bg-brand-warm pb-12 md:pb-16">
        <Breadcrumbs
          width="max-w-6xl"
          items={[
            { name: "Home", path: "/" },
            { name: "Articles", path: "/blog" },
          ]}
        />
        <div className={`${container} mt-6 md:mt-10`}>
          <h1 className="hero-in hero-in-1 max-w-3xl font-headline text-[clamp(2.3rem,4.8vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.02em]">
            Dental guides in plain English
          </h1>
          <p className="hero-in hero-in-2 mt-5 max-w-2xl text-lg leading-relaxed text-brand-muted">
            Each one starts with a short answer, then explains the choices, the costs and what to ask. The sources are
            listed at the end.
          </p>
        </div>
      </section>
      {/* Topic chips, then one section per topic (shorter scroll, clearer internal links) */}
      <nav aria-label="Article topics" className="sticky top-[72px] z-30 border-b border-brand-line bg-white/95 backdrop-blur">
        <div className={`${container} flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [mask-image:linear-gradient(to_right,#000_85%,transparent)] md:[mask-image:none]`}>
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="inline-flex min-h-[40px] shrink-0 items-center rounded-full border border-brand-line px-4 font-body text-sm font-semibold text-brand-ink hover:border-brand-red hover:text-brand-red"
            >
              {g.title} <span className="ml-1.5 text-brand-muted">{g.posts.length}</span>
            </a>
          ))}
        </div>
      </nav>
      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`scroll-mt-32 py-12 md:py-16 ${gi % 2 ? "bg-brand-warm" : ""}`}>
          <div className={container}>
            <h2 className="font-headline text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-tight">{g.title}</h2>
            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-[22px] lg:grid-cols-3">
              {g.posts.map((post, i) => (
                <Reveal key={post.slug} delay={i % 3} className="h-full">
                  {/* Phones: a scannable list of titles. Wider screens: cards with the cover. */}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full items-start gap-4 rounded-[18px] border border-brand-line bg-white p-4 text-brand-ink hover-lift sm:flex-col sm:gap-0 sm:overflow-hidden sm:rounded-[22px] sm:p-0"
                  >
                    <span className="hidden w-full sm:block">
                      <ArticleCover slug={post.slug} service={post.relatedService} iconClass="h-12 w-12" />
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blush text-brand-red sm:hidden">
                      <ServiceIcon slug={post.relatedService ?? ""} className="h-6 w-6" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-2 sm:px-[26px] sm:pb-7 sm:pt-6">
                      <span className="font-headline text-[17px] font-bold leading-snug sm:text-xl">{post.title}</span>
                      <span className="hidden font-body text-[15px] text-brand-muted sm:block">{post.metaDescription}</span>
                      <span className="font-body text-xs text-brand-muted">{readingMinutes(post)} min read</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
