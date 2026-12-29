#!/usr/bin/env node
/**
 * Checks every built page before it goes live: SEO basics, broken links,
 * share cards, structured data, and the advertising rules in AGENTS.md (praise
 * words, offers, X-ray prices, invented prices, where Dr. Sahu's photo appears).
 *
 *   pnpm --filter @redcity/web build
 *   node scripts/site-check.mjs            # ERRORS fail the check; NOTES need a human look
 *   node scripts/site-check.mjs --notes    # also list every note in full
 *   node scripts/site-check.mjs --pages    # one line per page: title, words, links in
 *
 * It reads the HTML that `next build` writes, so nothing is sent anywhere.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "apps/web/.next/server/app");
const PUBLIC = join(ROOT, "apps/web/public");
const SITE = "https://www.redcitydental.com";
const IMPLANT_FROM = "18,000";
const showNotes = process.argv.includes("--notes");
const showPages = process.argv.includes("--pages");

if (!existsSync(OUT)) {
  console.error("No build found. Run: pnpm --filter @redcity/web build");
  process.exit(2);
}

/* ---------- reading pages ---------- */

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"');

const textOf = (html) =>
  decode(
    html
      .replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1>/gi, " ")
      // Block ends become breaks, so text from separate cards doesn't run together.
      .replace(/<\/(p|div|li|h\d|td|th|tr|dt|dd|section|article|summary|button|a|figcaption)>/gi, " ¶ ")
      .replace(/<br\s*\/?>/gi, " ¶ ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t\n\r]+/g, " ")
    .trim();

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"));
  return m ? decode(m[1]) : undefined;
};

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

const pages = new Map();
for (const file of walk(OUT)) {
  const rel = relative(OUT, file).replace(/\.html$/, "");
  if (rel.startsWith("_")) continue;
  const route = rel === "index" ? "/" : `/${rel}`;
  const html = readFileSync(file, "utf8");
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/i)?.[1] ?? "";
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
  const meta = (key, value) => metas.find((t) => attr(t, key)?.toLowerCase() === value);
  pages.set(route, {
    route,
    html,
    mainHtml: main,
    text: textOf(main),
    title: decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim(),
    description: meta("name", "description") ? attr(meta("name", "description"), "content") : undefined,
    noindex: /noindex/i.test(attr(meta("name", "robots") ?? "", "content") ?? ""),
    canonical: attr(links.find((l) => attr(l, "rel") === "canonical") ?? "", "href"),
    alternates: links
      .filter((l) => attr(l, "rel") === "alternate" && attr(l, "hreflang"))
      .map((l) => ({ lang: attr(l, "hreflang"), href: attr(l, "href") })),
    ogImage: meta("property", "og:image") ? attr(meta("property", "og:image"), "content") : undefined,
    h1: (html.match(/<h1\b/gi) ?? []).length,
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1]))),
    jsonLd: [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]),
    images: [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]),
  });
}

/* ---------- findings ---------- */

const errors = [];
const notes = [];
const error = (route, msg) => errors.push(`${route}  ${msg}`);
const note = (route, msg) => notes.push(`${route}  ${msg}`);

const around = (text, index, length) =>
  text.slice(Math.max(0, index - 45), index + length + 45).replace(/¶/g, "|").replace(/\s+/g, " ").trim();

const toRoute = (href) => {
  if (!href) return null;
  let h = href;
  if (h.startsWith(SITE)) h = h.slice(SITE.length) || "/";
  if (!h.startsWith("/") || h.startsWith("//")) return null;
  const [path, hash] = h.split("#");
  const clean = path.split("?")[0].replace(/\/+$/, "") || "/";
  return { path: clean, hash };
};

/* ---------- SEO basics ---------- */

const indexable = [...pages.values()].filter((p) => !p.noindex);
for (const p of indexable) {
  if (!p.title) error(p.route, "no <title>");
  if (!p.description) error(p.route, "no meta description");
  if (p.h1 !== 1) error(p.route, `${p.h1} <h1> headings (should be 1)`);
  // The picture WhatsApp and Facebook show. A missing file means a blank preview.
  const card = toRoute(p.ogImage)?.path;
  if (!card) error(p.route, "no share image (og:image)");
  else if (!existsSync(join(PUBLIC, card))) error(p.route, `share image doesn't exist: ${card} (run node scripts/og-cards.mjs)`);
  const want = p.route === "/" ? [`${SITE}/`, SITE] : [`${SITE}${p.route}`];
  if (!want.includes(p.canonical)) error(p.route, `canonical is ${p.canonical ?? "missing"}`);
  if (p.title.length > (/^\/(pa|hi)(\/|$)/.test(p.route) ? 78 : 65)) note(p.route, `title is ${p.title.length} characters: "${p.title}"`);
  if (p.description && (p.description.length > 165 || p.description.length < 70))
    note(p.route, `description is ${p.description.length} characters: "${p.description}"`);
  const words = p.text.replace(/¶/g, " ").split(/\s+/).length;
  p.words = words;
  if (words < 250) note(p.route, `only ${words} words of page content`);
}
for (const field of ["title", "description"]) {
  const seen = new Map();
  for (const p of indexable) if (p[field]) seen.set(p[field], [...(seen.get(p[field]) ?? []), p.route]);
  for (const [value, routes] of seen) if (routes.length > 1) error(routes[0], `same ${field} as ${routes.slice(1).join(", ")}: "${value}"`);
}

for (const p of pages.values()) {
  for (const raw of p.jsonLd) {
    try {
      JSON.parse(raw);
    } catch (e) {
      error(p.route, `structured data doesn't parse: ${e.message}`);
    }
  }
  for (const img of p.images) if (attr(img, "alt") === undefined) error(p.route, `image without alt: ${img.slice(0, 120)}`);
}

/* ---------- links ---------- */

const inbound = new Map([...pages.keys()].map((r) => [r, new Set()]));
const isFile = (path) =>
  existsSync(join(PUBLIC, path)) || existsSync(join(OUT, `${path}.body`)) || /^\/(_next|api)\//.test(path);
for (const p of pages.values()) {
  const seen = new Set();
  for (const m of p.html.matchAll(/<a\b[^>]*\shref="([^"]*)"/gi)) {
    const href = decode(m[1]);
    if (href.startsWith("#")) {
      if (href.length > 1 && !p.ids.has(decodeURIComponent(href.slice(1)))) error(p.route, `link to missing section ${href}`);
      continue;
    }
    const t = toRoute(href);
    if (!t) continue;
    const key = `${t.path}#${t.hash ?? ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const target = pages.get(t.path);
    if (!target) {
      if (!isFile(t.path)) error(p.route, `broken link ${href}`);
      continue;
    }
    if (t.hash && !target.ids.has(decodeURIComponent(t.hash))) error(p.route, `link to missing section ${href}`);
    if (t.path !== p.route && p.mainHtml.includes(`href="${m[1]}"`)) inbound.get(t.path)?.add(p.route);
  }
}
for (const p of indexable) {
  p.inbound = inbound.get(p.route).size;
  if (p.inbound === 0) note(p.route, "no page links here from its main content (only the menu or footer)");
}

/* ---------- hreflang ---------- */

for (const p of indexable) {
  for (const alt of p.alternates) {
    const t = toRoute(alt.href);
    const other = t && pages.get(t.path);
    if (!other) error(p.route, `hreflang ${alt.lang} points to a missing page ${alt.href}`);
    else if (other.noindex) error(p.route, `hreflang ${alt.lang} points to a noindex page`);
    else if (!other.alternates.some((a) => toRoute(a.href)?.path === p.route)) error(p.route, `hreflang ${alt.lang} -> ${alt.href} doesn't link back`);
  }
}

/* ---------- sitemap ---------- */

const sitemapFile = join(OUT, "sitemap.xml.body");
if (existsSync(sitemapFile)) {
  const listed = new Set([...readFileSync(sitemapFile, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => toRoute(decode(m[1]))?.path));
  for (const path of listed) {
    if (!pages.has(path)) error(path, "in the sitemap but not built");
    else if (pages.get(path).noindex) error(path, "in the sitemap but noindex");
  }
  for (const p of indexable) if (!listed.has(p.route)) error(p.route, "indexable but not in the sitemap");
}

/* ---------- advertising rules (AGENTS.md) ---------- */

// Each rule: pattern, message, and what makes a match acceptable.
const RULES = [
  [/\bbest\b/gi, "praise word", /best (time|way|place|results? (come|depend))|do(ing)? (your|its|their) best|at best|works best|best (kept|left|done|before|avoided|to)/i],
  [/\bno\.? ?1\b|\bnumber one\b/gi, "praise word"],
  [/\btop\b/gi, "praise word?", /top (of|and|part|edge|surface|teeth|jaw|row|denture|layer|up)|on top|over the top|from top|the top\b|top-up/i],
  [/\bleading\b/gi, "praise word?", /leading (to|up)/i],
  [/\badvanced\b/gi, "praise word?", /advanced (decay|gum|bone|wear|stage|periodont|disease|case|plan|cavit|infection|and pro|member)|(basic|pro|family|basic,?|than|and|or|with|the) advanced|advanced[ ,:]*(₹|\||¶|or|and|pro|includes|for|:)/i],
  [/world.?class|state.of.the.art|cutting.edge|renowned|award.winning|unmatched|premier|top.rated|highly.rated/gi, "praise word"],
  [/\b(affordable|cheapest|lowest price|budget.friendly)\b/gi, "price claim"],
  [/\b(painless|pain.?free|guarantee[ds]?|forever|instant(ly)?)\b|\b100 ?%/gi, "outcome promise", /not (a )?guarantee|no guarantee|cannot be guaranteed|can't be guaranteed|100 ?% (of|off)|isn't forever|not forever|painless (chip|crack|cavit|swelling)/i],
  [/\bfree\b/gi, "offer?", /metal.?free|free (from|of)|(sugar|smoke|alcohol|gluten|fluoride|hands|cavity|decay|disease|interest|germ|dust|nickel|bpa|infection|debt|obligation).?free|feel free|free (hand|edge|end|gingiva|gum)|free,? no/i],
  [/\b(limited time|special offer|discounts?|sale|deal)\b/gi, "offer?", /member|plan|discounts? (on|don't|do not|apply)|deal with|good deal of|great deal of/i],
  [/\b(testimonials?|rate us|leave (us )?a review|google reviews?|star rating|5.star)\b/gi, "reviews"],
  [/\bbefore.and.after\b/gi, "before/after", /appear on this website only with|before and after (meals|eating|the|each|every|you|your|treatment|surgery|a|brushing|food)/i],
  [/\b(corporate|cut.price|weekend course|other clinics|unlike other|chain clinics?)\b/gi, "comparison"],
  [/\b(triage|diagnostic tool)\b/gi, "photo review wording"],
  [/x.?ray[^.₹¶]{0,25}₹\s?[\d,]+|₹\s?[\d,]+\s+(a |for )?(digital )?x.?ray/gi, "X-ray price"],
  // Hindi and Punjabi praise, price and offer words
  [/सबसे अच्छ|सर्वश्रेष्ठ|बेहतरीन|नंबर ?(1|वन)|गारंटी|मुफ़?्त|सस्त|दर्द.?रहित|छूट/g, "Hindi praise or offer word"],
  [/ਸਭ ਤੋਂ ਵਧੀਆ|ਬਿਹਤਰੀਨ|ਨੰਬਰ ?(1|ਵਨ)|ਗਾਰੰਟੀ|ਮੁਫ਼?ਤ|ਸਸਤ|ਦਰਦ.?ਰਹਿਤ|ਛੋਟ(?![\u0A3E-\u0A4C])/g, "Punjabi praise or offer word"],
];

for (const p of pages.values()) {
  const text = p.text;
  for (const [pattern, label, ok] of RULES) {
    for (const m of text.matchAll(pattern)) {
      const context = around(text, m.index, m[0].length);
      if (ok && ok.test(context)) continue;
      const line = `${label} "${m[0]}": …${context}…`;
      // Praise, offers and X-ray prices are certain breaches; "?" ones need a human look.
      (label.endsWith("?") ? note : error)(p.route, line);
    }
  }
  // Implant prices: only "from ₹18,000".
  for (const m of text.matchAll(/implants?\b[^₹¶]{0,60}₹\s?([\d,]+)/gi)) {
    if (m[1] !== IMPLANT_FROM) {
      const context = around(text, m.index, m[0].length);
      if (!/check-?up|crown|pfm|zirconia|clean|consult|examin|plan|member/i.test(context)) note(p.route, `implant price? ₹${m[1]}: …${context}…`);
    }
  }
  // Dr. Sahu's portrait: only the home page and /about.
  const portrait = /dr-arvind-sahu\.(jpe?g|webp|png|avif)|%2Fdr-arvind-sahu/i.test(p.html.replace(/<script[\s\S]*?<\/script>/gi, ""));
  if (portrait && !["/", "/about"].includes(p.route)) error(p.route, "Dr. Sahu's portrait is shown here (only / and /about may use it)");
}

/* ---------- prices ---------- */

// Every rupee amount has to be one of the clinic's own, from lib/pricing.ts.
// The prices pages are left out: their calculator shows sums.
const priceFile = readFileSync(join(ROOT, "apps/web/src/lib/pricing.ts"), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
const ownPrices = new Set([...priceFile.matchAll(/\b\d{3,6}\b/g)].map((m) => Number(m[0])));
// Sums the pages work out from those prices: [which pages, amount, what it adds up].
const SUMS = [
  [/\/areas\/mullanpur-dakha$/, 1200, "a check-up each for four people"],
  [/^\/blog\/dental-membership-vs-insurance$/, 2600, "two check-ups and two cleanings"],
];
const strangePrices = (route, text) => {
  for (const m of text.matchAll(/(?:₹|\bRs\.?|\brupees)\s?(\d[\d,]*)/gi)) {
    const amount = Number(m[1].replace(/,/g, ""));
    if (ownPrices.has(amount) || SUMS.some(([on, sum]) => on.test(route) && sum === amount)) continue;
    error(route, `price not in lib/pricing.ts: …${around(text, m.index, m[0].length)}…`);
  }
};
for (const p of pages.values()) if (!p.route.endsWith("/cost-and-payment")) strangePrices(p.route, p.text);

/* ---------- text files for AI assistants ---------- */

for (const name of ["llms.txt", "llms-full.txt"]) {
  const file = join(OUT, `${name}.body`);
  if (!existsSync(file)) {
    error(`/${name}`, "not built");
    continue;
  }
  const text = readFileSync(file, "utf8");
  strangePrices(`/${name}`, text);
  for (const m of text.matchAll(/https:\/\/www\.redcitydental\.com[^\s),]*/g)) {
    const t = toRoute(m[0].replace(/[.:;]+$/, ""));
    const target = pages.get(t.path);
    if (!target && !isFile(t.path)) error(`/${name}`, `broken link ${m[0]}`);
    else if (t.hash && target && !target.ids.has(t.hash)) error(`/${name}`, `link to missing section ${m[0]}`);
  }
}

/* ---------- report ---------- */

console.log(`Checked ${pages.size} pages (${indexable.length} indexable).\n`);
if (showPages) {
  for (const p of [...pages.values()].sort((a, b) => a.route.localeCompare(b.route)))
    console.log(`${p.route.padEnd(58)} ${String(p.words ?? "-").padStart(5)} words  ${String(p.inbound ?? "-").padStart(3)} in  ${p.title.length}c "${p.title}"${p.noindex ? "  [noindex]" : ""}`);
  console.log();
}
const byRoute = (list) => list.sort((a, b) => a.localeCompare(b));
console.log(errors.length ? `ERRORS (${errors.length})` : "No errors.");
for (const e of byRoute(errors)) console.log(`  ✗ ${e}`);
if (notes.length) {
  console.log(`\nNOTES to look at (${notes.length})${showNotes ? "" : ": add --notes to list them"}`);
  if (showNotes) for (const n of byRoute(notes)) console.log(`  · ${n}`);
}
process.exit(errors.length ? 1 : 0);
