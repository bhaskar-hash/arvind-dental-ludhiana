import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { ArticleCover } from "@/components/AiImage";
import { blogPosts } from "@/lib/blog";
import { articleTopics, readingMinutes, topicOf } from "@/lib/article-meta";
import { business } from "@/lib/business";
import { container, eyebrow } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Dental Health Articles",
  description: `Dental health articles from ${business.name}, ${business.addressLocality}: implants, root canals, dentures, crowns, veneers and children's teeth, explained plainly.`,
  alternates: { canonical: `${business.siteUrl}/blog` },
};

export default function BlogIndexPage() {
  const groups = articleTopics
    .map((t) => ({ ...t, posts: blogPosts.filter((p) => topicOf(p).id === t.id) }))
    .filter((g) => g.posts.length);

  return (
    <main>
      <section className="bg-brand-warm pb-16 pt-20">
        <div className={container}>
          <p className={`hero-in hero-in-1 ${eyebrow}`}>Articles</p>
          <h1 className="hero-in hero-in-2 max-w-3xl font-headline text-[clamp(2.3rem,4.6vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.02em]">
            Plain-English guides from Dr. Sahu
          </h1>
          <p className="hero-in hero-in-3 mt-5 max-w-2xl font-body text-lg text-brand-muted">
            Straight answers about treatments, costs and caring for your teeth, from{" "}
            {business.name} in {business.addressLocality}.
          </p>
        </div>
      </section>
      {/* Topic chips, then one section per topic (shorter scroll, clearer internal links) */}
      <nav aria-label="Article topics" className="sticky top-[72px] z-30 border-b border-brand-line bg-white/95 backdrop-blur">
        <div className={`${container} flex gap-2 overflow-x-auto py-3`}>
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
        <section key={g.id} id={g.id} className={`scroll-mt-32 py-16 ${gi % 2 ? "bg-brand-warm" : ""}`}>
          <div className={container}>
            <h2 className="font-headline text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-tight">{g.title}</h2>
            <div className="mt-8 grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
              {g.posts.map((post, i) => (
                <Reveal key={post.slug} delay={i % 3} className="h-full">
                  <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-brand-line bg-white text-brand-ink hover-lift">
                    <ArticleCover slug={post.slug} service={post.relatedService} iconClass="h-12 w-12" />
                    <span className="flex flex-col gap-2 px-[26px] pb-7 pt-6">
                      <span className="font-headline text-xl font-bold leading-snug">{post.title}</span>
                      <span className="font-body text-[15px] text-brand-muted">{post.metaDescription}</span>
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
