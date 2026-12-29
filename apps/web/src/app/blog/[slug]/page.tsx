import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AiImage } from "@/components/AiImage";
import { ArticleBody } from "@/components/ArticleBody";
import { PlanTable } from "@/components/PlanTable";
import { PhotoReviewCta } from "@/components/Sections";
import { articleCover } from "@/lib/illustrations";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/services";
import { buildBlogPostSchemaGraph } from "@/lib/schema";
import { business } from "@/lib/business";
import { doctor } from "@/lib/doctor";
import { ogImagesFor, pageTitle } from "@/lib/seo";
import { articleByline, articleSources, publishedDate, readingMinutes, relatedArticles, topicOf, updatedDate } from "@/lib/article-meta";
import { reviewedOn } from "@/lib/doctor-review";
import { slugify } from "@/lib/treatment-menu";
import { container, eyebrow } from "@/lib/styles";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: pageTitle(post.title),
    description: post.metaDescription,
    alternates: { canonical: `${business.siteUrl}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: `${business.siteUrl}/blog/${post.slug}`,
      type: "article",
      publishedTime: publishedDate(post),
      modifiedTime: updatedDate(post),
      authors: [articleByline(post) === "doctor" ? `${business.siteUrl}/about` : business.siteUrl],
      // The article's own cover, so a link shared on WhatsApp shows its picture.
      images: ogImagesFor(articleCover(post.slug)),
    },
  };
}

const longDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const relatedService = post.relatedService
    ? getServiceBySlug(post.relatedService)
    : undefined;
  const cover = articleCover(post.slug);
  const sources = articleSources(post);
  const related = relatedArticles(post, blogPosts);
  const url = `${business.siteUrl}/blog/${post.slug}`;
  const published = publishedDate(post);
  const updated = updatedDate(post);
  const byClinic = articleByline(post) === "clinic";
  const reviewed = reviewedOn(`/blog/${post.slug}`);

  // The treatment page (or the price list) first, then three more articles.
  const nextLinks = [
    relatedService
      ? { kind: "Treatment", title: relatedService.name, href: `/services/${relatedService.slug}` }
      : { kind: "Prices", title: "Prices and plans at RedCity Dental", href: "/cost-and-payment" },
    ...related.map((r) => ({ kind: `Article · ${readingMinutes(r)} min`, title: r.title, href: `/blog/${r.slug}` })),
  ];

  // Stable anchor ids for the contents list ("In this article").
  const seen = new Set<string>();
  const sectionIds = post.sections.map((sec, i) => {
    let id = slugify(sec.heading) || `section-${i + 1}`;
    if (seen.has(id)) id = `${id}-${i + 1}`;
    seen.add(id);
    return id;
  });

  const topic = topicOf(post);
  const toc = (
    <ol className="mt-3 flex flex-col gap-2 text-[15px] leading-snug">
      {post.sections.map((sec, i) => (
        <li key={sectionIds[i]}>
          <a href={`#${sectionIds[i]}`} className="block text-brand-ink underline-offset-4 hover:text-brand-red hover:underline">
            {sec.heading}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <main>
      <JsonLd data={buildBlogPostSchemaGraph(post, { image: cover?.src, sources })} />
      <Breadcrumbs
        width="max-w-6xl"
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      {/* On wide screens the contents list sits beside the text and stays in view. */}
      <article
        className={`${container} grid pb-16 pt-8 sm:pb-20 md:pt-12 lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)] lg:gap-x-16`}
      >
        <header>
          <Link href={`/blog#${topic.id}`} className={`${eyebrow} underline-offset-4 hover:underline`}>
            {topic.title}
          </Link>
          <h1 className="mt-3 font-headline text-[clamp(2rem,4.4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.02em]">
            {post.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-brand-muted">
            {byClinic ? (
              <>By {business.name}</>
            ) : (
              <>
                By{" "}
                <Link href="/about" className="font-semibold text-brand-ink underline-offset-2 hover:underline">
                  {doctor.name}
                </Link>
                , {doctor.credentials}
                {doctor.registration ? ` · ${doctor.registration}` : ""}
              </>
            )}
            <br />
            {reviewed ? (
              <>
                Reviewed by {doctor.name} on <time dateTime={reviewed}>{longDate(reviewed)}</time> ·{" "}
              </>
            ) : null}
            Updated <time dateTime={updated}>{longDate(updated)}</time> · {readingMinutes(post)} min read
          </p>

          <div className="mt-7 rounded-[20px] bg-brand-blush p-6 md:p-7">
            <p className="text-sm font-bold text-brand-red">The short answer</p>
            <p className="mt-2 text-lg leading-relaxed text-brand-ink">{post.answer}</p>
          </div>
        </header>

        <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <nav
            aria-label="In this article"
            className="mt-8 rounded-[20px] border border-brand-line bg-white p-6 lg:sticky lg:top-28 lg:mt-0"
          >
            <p className="text-sm font-bold text-brand-ink">In this article</p>
            {toc}
          </nav>
        </aside>

        <div className="lg:col-start-1">
          {cover ? (
            <figure className="mt-10">
              <span className="relative block overflow-hidden rounded-[20px] border border-brand-line bg-white">
                <AiImage
                  image={cover}
                  priority
                  sizes="(min-width: 768px) 704px, 100vw"
                  className="block h-auto w-full object-contain"
                />
              </span>
            </figure>
          ) : null}

          <div className="mt-12 flex flex-col gap-12">
            {post.sections.map((section, i) => (
              <section key={sectionIds[i]} id={sectionIds[i]} className="scroll-mt-24">
                <h2 className="font-headline text-[1.65rem] font-bold leading-tight tracking-[-0.01em]">{section.heading}</h2>
                <ArticleBody body={section.body} />
                {section.table ? <PlanTable table={section.table} className="mt-6" /> : null}
              </section>
            ))}
          </div>

          {sources.length ? (
            <section aria-labelledby="sources" className="mt-14 border-t border-brand-line pt-8">
              <h2 id="sources" className="font-headline text-xl font-bold">
                Where this comes from
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-[15px]">
                {sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-red underline decoration-brand-red/30 underline-offset-4 hover:decoration-brand-red"
                    >
                      {src.title}
                    </a>
                    <span className="text-brand-muted"> · {src.publisher}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section aria-labelledby="about-article" className="mt-10 rounded-[20px] bg-brand-warm p-6 md:p-7">
            <h2 id="about-article" className="font-headline text-lg font-bold">
              About this article
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-brand-muted">
              General information for patients, not a diagnosis or a treatment plan. Your own dentist will advise you
              after an examination. First published <time dateTime={published}>{longDate(published)}</time>, last updated{" "}
              <time dateTime={updated}>{longDate(updated)}</time>.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              {byClinic ? `Published by ${business.name}, where the dentist is ` : "Written by "}
              <Link href="/about" className="font-semibold text-brand-ink underline decoration-brand-line underline-offset-4 hover:decoration-brand-red">
                {doctor.name}
              </Link>
              , {doctor.credentials}
              {doctor.registration ? `, ${doctor.registration}` : ""}.
            </p>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              data-share="whatsapp"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand-wa px-4 text-sm font-semibold text-white hover:brightness-110"
            >
              Share on WhatsApp
            </a>
          </section>
        </div>
      </article>

      <section aria-labelledby="read-next" className="bg-brand-warm">
        <div className={`${container} py-14 md:py-16`}>
          <h2 id="read-next" className="font-headline text-2xl font-bold tracking-[-0.01em]">
            Read next
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {nextLinks.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="group flex h-full flex-col gap-2 rounded-[20px] border border-brand-line bg-white p-5 hover:border-brand-red/50"
                >
                  <span className="text-[13px] font-semibold text-brand-muted">{n.kind}</span>
                  <span className="font-headline text-[17px] font-bold leading-snug group-hover:text-brand-red">{n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PhotoReviewCta heading="Have a question about your own teeth? Send us 3 photos." />
    </main>
  );
}
