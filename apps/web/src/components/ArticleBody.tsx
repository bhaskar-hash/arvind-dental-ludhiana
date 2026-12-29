import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Shows the small markup used in lib/blog.ts: blank lines between paragraphs,
 * "• " lists, "1. " lists, **bold**, [links](/to-our-own-pages) and images.
 */
export function ArticleBody({ body }: { body: string }) {
  const blocks = body
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="mt-3 flex flex-col gap-4 text-[17px] leading-[1.7] text-brand-ink">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: string }) {
  const image = block.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
  if (image) return <Picture alt={image[1]} src={image[2]} />;

  const lines = block.split("\n").map((l) => l.trim());
  const listStart = lines.findIndex((l) => /^(•|\d+\.)\s/.test(l));
  if (listStart === -1) return <p>{inline(lines.join(" "))}</p>;

  const intro = lines.slice(0, listStart).join(" ");
  const ordered = /^\d/.test(lines[listStart]);
  const items = lines.slice(listStart).map((l) => l.replace(/^(•|\d+\.)\s+/, ""));
  const List = ordered ? "ol" : "ul";
  return (
    <div>
      {intro ? <p className="mb-2">{inline(intro)}</p> : null}
      <List
        className={
          ordered
            ? "list-decimal space-y-2.5 pl-6 marker:font-bold marker:text-brand-red"
            : "list-disc space-y-2 pl-5 marker:text-brand-red"
        }
      >
        {items.map((item, i) => (
          <li key={i} className="pl-1">
            {inline(item)}
          </li>
        ))}
      </List>
    </div>
  );
}

/** Bold text and links. Links only ever point to pages on this site. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)\s]*\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
    if (link) {
      return (
        <Link
          key={i}
          href={link[2]}
          className="font-semibold text-brand-red underline decoration-brand-red/30 underline-offset-4 hover:decoration-brand-red"
        >
          {link[1]}
        </Link>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold">
          {inline(part.slice(2, -2))}
        </strong>
      );
    }
    return part;
  });
}

function Picture({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="my-2">
      <span className="relative block overflow-hidden rounded-[20px] border border-brand-line bg-white">
        <Image src={src} alt={alt} width={1024} height={1024} className="h-auto w-full object-contain" sizes="(min-width: 768px) 704px, 100vw" />
        <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white">
          AI illustration
        </span>
      </span>
    </figure>
  );
}
