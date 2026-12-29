import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AiImage } from "@/components/AiImage";
import { PhotoReviewCta } from "@/components/Sections";
import { articleCover } from "@/lib/illustrations";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/services";
import { buildBlogPostSchemaGraph } from "@/lib/schema";
import { business } from "@/lib/business";
import { routineFees } from "@/lib/pricing";
import { doctor } from "@/lib/doctor";
import { ogImagesFor, pageTitle } from "@/lib/seo";
import { articleByline, articleSources, publishedDate, readingMinutes, relatedArticles, updatedDate } from "@/lib/article-meta";
import { reviewedOn } from "@/lib/doctor-review";
import { slugify } from "@/lib/treatment-menu";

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
      authors: [`${business.siteUrl}/about`],
      // The article's own cover, so a link shared on WhatsApp shows its picture.
      images: ogImagesFor(articleCover(post.slug)),
    },
  };
}

function formatInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-brand-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function renderFormattedBody(body: string) {
  const blocks = body.split("\n\n").map((b) => b.trim()).filter(Boolean);

  return (
    <div className="mt-3 flex flex-col gap-4 font-body text-[17px] leading-relaxed text-brand-muted">
      {blocks.map((block, idx) => {
        // The first plain paragraph of a section answers its heading: shown as
        // a lead line (no "Direct Answer" label, which reads oddly to patients).
        if (idx === 0 && !/^(• |- |\d+\.\s)/.test(block) && !block.includes("\n• ")) {
          return (
            <p key={idx} className="font-medium leading-relaxed text-brand-ink">
              {formatInline(block)}
            </p>
          );
        }

        if (
          block.startsWith("**Direct Answer:**") ||
          block.startsWith("**Crisp Answer:**") ||
          block.startsWith("**Quick Answer:**") ||
          block.startsWith("**Key Takeaway:**") ||
          block.startsWith("**At a Glance:**")
        ) {
          return (
            <div
              key={idx}
              className="rounded-2xl border border-brand-red/20 bg-brand-warm/60 p-4 sm:p-5 text-brand-ink"
            >
              <p className="font-medium text-brand-ink leading-relaxed">
                {formatInline(block)}
              </p>
            </div>
          );
        }

        if (
          block.includes("\n• ") ||
          block.startsWith("• ") ||
          block.includes("\n- ") ||
          block.startsWith("- ")
        ) {
          const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
          const hasIntro = !lines[0].startsWith("• ") && !lines[0].startsWith("- ");
          const intro = hasIntro ? lines[0] : null;
          const items = (hasIntro ? lines.slice(1) : lines).map((l) =>
            l.replace(/^[•\-]\s*/, "")
          );

          return (
            <div key={idx} className="space-y-2">
              {intro ? <p>{formatInline(intro)}</p> : null}
              <ul className="list-disc pl-5 space-y-1.5 marker:text-brand-red">
                {items.map((item, itemIdx) => (
                  <li key={itemIdx} className="leading-relaxed">
                    {formatInline(item)}
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        if (/^\d+\.\s/.test(block)) {
          const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
          const hasIntro = !/^\d+\.\s/.test(lines[0]);
          const intro = hasIntro ? lines[0] : null;
          const items = (hasIntro ? lines.slice(1) : lines).map((l) =>
            l.replace(/^\d+\.\s*/, "")
          );

          return (
            <div key={idx} className="space-y-2">
              {intro ? <p>{formatInline(intro)}</p> : null}
              <ol className="list-decimal pl-5 space-y-2 marker:font-semibold marker:text-brand-ink">
                {items.map((item, itemIdx) => (
                  <li key={itemIdx} className="leading-relaxed">
                    {formatInline(item)}
                  </li>
                ))}
              </ol>
            </div>
          );
        }

        if (block.startsWith("![") && block.includes("](") && block.endsWith(")")) {
          const match = block.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
          if (match) {
            const [, alt, src] = match;
            return (
              <figure key={idx} className="my-4">
                <span className="relative block overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm">
                  <Image
                    src={src}
                    alt={alt}
                    width={1024}
                    height={1024}
                    className="w-full h-auto object-contain"
                    sizes="(min-width: 768px) 672px, 100vw"
                  />
                  <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 font-body text-[10px] font-semibold text-white">
                    AI illustration
                  </span>
                </span>
                {alt ? (
                  <figcaption className="mt-2 text-center font-body text-xs text-brand-muted">
                    {alt}
                  </figcaption>
                ) : null}
              </figure>
            );
          }
        }

        return <p key={idx}>{formatInline(block)}</p>;
      })}
    </div>
  );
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

  // Stable anchor ids for the contents list ("In this article").
  const seen = new Set<string>();
  const sectionIds = post.sections.map((sec, i) => {
    let id = slugify(sec.heading) || `section-${i + 1}`;
    if (seen.has(id)) id = `${id}-${i + 1}`;
    seen.add(id);
    return id;
  });

  return (
    <main>
      <JsonLd data={buildBlogPostSchemaGraph(post, { image: cover?.src, sources })} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <article className="px-6 py-16 sm:py-20 max-w-2xl mx-auto">
        {cover ? (
          <figure className="mb-10">
            <span className="relative block overflow-hidden rounded-3xl border border-brand-line/60 bg-white shadow-sm">
              <AiImage
                image={cover}
                priority
                sizes="(min-width: 768px) 720px, 100vw"
                className="block h-auto w-full object-contain"
              />
            </span>
            {cover.alt ? (
              <figcaption className="mt-2.5 text-center font-body text-xs text-brand-muted">
                {cover.alt}
              </figcaption>
            ) : null}
          </figure>
        ) : null}
        <h1 className="font-headline text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.01em]">
          {post.title}
        </h1>
        <p className="mt-4 font-body text-sm leading-relaxed text-brand-muted">
          {byClinic ? (
            <>
              By <span className="font-semibold text-brand-ink">{business.name}</span>
            </>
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
          Updated <time dateTime={updated}>{longDate(updated)}</time>
          {published !== updated ? (
            <>
              {" "}
              · first published <time dateTime={published}>{longDate(published)}</time>
            </>
          ) : null}{" "}
          · {readingMinutes(post)} min read
        </p>

        {post.sections.length >= 3 ? (
          <nav aria-label="In this article" className="mt-8 rounded-2xl border border-brand-line bg-brand-warm/40 px-5 py-4">
            <p className="font-body text-xs font-bold uppercase tracking-[0.12em] text-brand-red">In this article</p>
            <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-5 font-body text-[15px] marker:text-brand-muted">
              {post.sections.map((sec, i) => (
                <li key={sectionIds[i]}>
                  <a href={`#${sectionIds[i]}`} className="text-brand-ink underline-offset-2 hover:text-brand-red hover:underline">
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="mt-10 flex flex-col gap-10">
          {post.sections.map((section, i) => (
            <section key={sectionIds[i]} id={sectionIds[i]} className="scroll-mt-24">
              <h2 className="font-headline text-2xl font-bold">
                {section.heading}
              </h2>
              {renderFormattedBody(section.body)}
            </section>
          ))}
        </div>

        {sources.length ? (
          <section aria-labelledby="further-reading" className="mt-12">
            <h2 id="further-reading" className="font-headline text-xl font-bold">
              Further reading from health authorities
            </h2>
            <ul className="mt-3 flex flex-col gap-2 font-body text-[15px]">
              {sources.map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-red underline underline-offset-2">
                    {src.title}
                  </a>
                  <span className="text-brand-muted"> · {src.publisher}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            data-share="whatsapp"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand-wa px-4 font-body text-sm font-semibold text-white hover:brightness-110"
          >
            Share on WhatsApp
          </a>
          <span className="font-body text-sm text-brand-muted">Useful for someone you know? Send it to them.</span>
        </div>

        <aside className="mt-10 rounded-2xl border border-brand-line bg-brand-warm/30 p-6 sm:p-7" aria-label="About this article">
          <p className="font-headline text-lg font-bold text-brand-ink">About this article</p>
          <p className="mt-2 font-body text-[15px] leading-relaxed text-brand-muted">
            Written for patients, as general information. It is not a diagnosis or a treatment plan, and your own
            dentist will advise on your teeth after an examination.{" "}
            {byClinic
              ? `Published by ${business.name}.`
              : `Author: ${doctor.name}, ${doctor.credentials}${doctor.registration ? ` · ${doctor.registration}` : ""}.`}{" "}
            Last updated <time dateTime={updated}>{longDate(updated)}</time>.
          </p>
          <p className="mt-3 font-body text-[15px] leading-relaxed text-brand-muted">
            {business.name}, {business.streetAddress}, {business.addressLocality}. Check-up fee ₹{routineFees.checkup}.{" "}
            <Link href="/location" className="font-semibold text-brand-red underline underline-offset-2">
              Address and directions
            </Link>
          </p>
        </aside>

        {relatedService ? (
          <p className="font-body text-base mt-6 rounded-2xl bg-brand-warm px-6 py-5">
            Related treatment:{" "}
            <Link
              href={`/services/${relatedService.slug}`}
              className="font-semibold text-brand-red underline underline-offset-2"
            >
              {relatedService.name}
            </Link>
          </p>
        ) : null}

        {related.length ? (
          <section aria-labelledby="related-articles" className="mt-12">
            <h2 id="related-articles" className="font-headline text-xl font-bold">
              Related articles
            </h2>
            <ul className="mt-4 grid gap-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blog/${r.slug}`}
                    className="group flex flex-col gap-1 rounded-2xl border border-brand-line bg-white px-5 py-4 hover:border-brand-red/50"
                  >
                    <span className="font-headline text-[17px] font-bold leading-snug text-brand-ink group-hover:text-brand-red">
                      {r.title}
                    </span>
                    <span className="font-body text-xs text-brand-muted">{readingMinutes(r)} min read</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>

      <PhotoReviewCta heading="Have a question about your own smile? Send us 3 photos." />
    </main>
  );
}
