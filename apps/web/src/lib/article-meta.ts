import { ARTICLES_UPDATED, type BlogPost } from "./blog";
import { SOURCES, type Source, type SourceKey } from "./sources";

/**
 * Facts about the articles that live outside blog.ts: first-published dates,
 * further reading (the links are in sources.ts), and the topic groups on /blog.
 *
 * Published dates are when each article first appeared in the repo (git
 * history), so they are real, not today's date. A new article without an entry
 * falls back to ARTICLES_UPDATED.
 */

export const articlePublished: Record<string, string> = {
  "signs-you-might-need-a-root-canal": "2026-10-06",
  "dental-implants-vs-bridges": "2026-10-06",
  "dental-implant-cost-factors": "2026-10-06",
  "veneers-vs-crowns": "2026-10-06",
  "root-canal-aftercare-tips": "2026-10-06",
  "what-is-laser-dentistry": "2026-10-06",
  "how-to-choose-a-dentist-in-ludhiana": "2026-10-06",
  "living-with-dental-implants-long-term": "2026-10-06",
  "teeth-whitening-myths": "2026-10-06",
  "denture-care-guide": "2026-10-06",
  "dental-emergency-first-aid": "2026-10-06",
  "childs-first-dental-visit": "2026-10-06",
  "zirconia-vs-pfm-crowns": "2026-10-28",
  "does-teeth-cleaning-damage-enamel": "2026-10-28",
  "severe-toothache-relief-at-night": "2026-10-28",
  "snap-on-dentures-overdentures": "2026-10-28",
  "nri-dental-implants-cost-punjab": "2026-10-28",
  "all-on-4-vs-all-on-6-implants": "2026-10-28",
  "composite-bonding-vs-porcelain-veneers": "2026-10-28",
  "single-visit-root-canal": "2026-10-28",
  "fast-track-same-day-teeth-nri": "2026-10-28",
  "dental-membership-vs-insurance": "2026-10-28",
  "dental-fluorosis-treatment-punjab": "2026-11-05",
  "full-mouth-rehabilitation-tooth-wear-bruxism": "2026-11-05",
  "wisdom-tooth-impaction-pain-swelling-ludhiana": "2026-11-05",
  "bridal-pre-wedding-smile-makeover-timeline": "2026-11-05",
  "guided-dental-implant-surgery": "2026-11-24",
  "dental-implants-with-bone-loss": "2026-12-03",
  "clear-aligners-vs-braces": "2026-12-03",
  "sensitive-teeth-causes-and-relief": "2026-12-21",
  "bleeding-gums-causes-and-treatment": "2026-12-21",
};

export function publishedDate(post: BlogPost) {
  return articlePublished[post.slug] ?? ARTICLES_UPDATED;
}

/** Articles whose content changed after ARTICLES_UPDATED, with the date of that change. */
const articleUpdated: Record<string, string> = {
  "dental-implant-cost-factors": "2026-12-30",
  "dental-fluorosis-treatment-punjab": "2026-12-30",
  "wisdom-tooth-impaction-pain-swelling-ludhiana": "2026-12-30",
  "bridal-pre-wedding-smile-makeover-timeline": "2026-12-30",
  "guided-dental-implant-surgery": "2026-12-30",
};

export function updatedDate(post: BlogPost) {
  return articleUpdated[post.slug] ?? ARTICLES_UPDATED;
}

/**
 * Whose name an article carries. A new article is published under the clinic's
 * name until Dr. Sahu has read it. After that, take it off this list and add
 * the date to doctor-review.ts.
 */
const CLINIC_BYLINE = new Set<string>([]);

export function articleByline(post: BlogPost): "doctor" | "clinic" {
  return CLINIC_BYLINE.has(post.slug) ? "clinic" : "doctor";
}


const articleSourceKeys: Record<string, SourceKey[]> = {
  "signs-you-might-need-a-root-canal": ["nhsRootCanal", "aaeRootCanal", "nhsAbscess"],
  "dental-implants-vs-bridges": ["ohfImplants", "ccBridges", "adaImplants"],
  "dental-implant-cost-factors": ["ohfImplants", "ccImplants"],
  "veneers-vs-crowns": ["ccCrowns"],
  "root-canal-aftercare-tips": ["nhsRootCanal", "aaeRootCanal"],
  "how-to-choose-a-dentist-in-ludhiana": ["nhsCheckups", "whoOralHealth"],
  "living-with-dental-implants-long-term": ["ohfImplants", "adaImplants"],
  "teeth-whitening-myths": ["nhsWhitening"],
  "denture-care-guide": ["nhsDentures", "ohfDentures"],
  "dental-emergency-first-aid": ["nhsToothache", "nhsAbscess", "iadt"],
  "childs-first-dental-visit": ["nhsChildren", "nhsCheckups"],
  "zirconia-vs-pfm-crowns": ["ccCrowns"],
  "does-teeth-cleaning-damage-enamel": ["nhsGum", "nhsCheckups"],
  "severe-toothache-relief-at-night": ["nhsToothache", "nhsAbscess"],
  "snap-on-dentures-overdentures": ["nhsDentures", "ohfImplants"],
  "nri-dental-implants-cost-punjab": ["ohfImplants", "ccImplants"],
  "all-on-4-vs-all-on-6-implants": ["ccImplants", "adaImplants"],
  "single-visit-root-canal": ["aaeRootCanal", "nhsRootCanal"],
  "fast-track-same-day-teeth-nri": ["ccImplants", "ohfImplants"],
  "dental-membership-vs-insurance": ["nhsCheckups"],
  "dental-fluorosis-treatment-punjab": ["whoFluoride"],
  "full-mouth-rehabilitation-tooth-wear-bruxism": ["nhsGrinding"],
  "wisdom-tooth-impaction-pain-swelling-ludhiana": ["nhsWisdom"],
  "bridal-pre-wedding-smile-makeover-timeline": ["nhsWhitening"],
  "guided-dental-implant-surgery": ["ccImplants", "ohfImplants"],
  "dental-implants-with-bone-loss": ["ccImplants", "adaImplants"],
  "clear-aligners-vs-braces": ["nhsBraces"],
  "sensitive-teeth-causes-and-relief": ["ohfSensitive", "adaSensitive", "nhsToothache", "nhsGum"],
  "bleeding-gums-causes-and-treatment": ["nhsGum", "ohfGum", "whoOralHealth", "adaGum"],
};

export function articleSources(post: BlogPost): Source[] {
  return (articleSourceKeys[post.slug] ?? []).map((k) => SOURCES[k]);
}

/** Topic groups for /blog, keyed by each article's relatedService. */
export const articleTopics: { id: string; title: string; services: string[] }[] = [
  { id: "implants", title: "Dental implants", services: ["dental-implants"] },
  { id: "tooth-pain", title: "Tooth pain, root canals & emergencies", services: ["root-canal-treatment", "tooth-fillings", "tooth-extraction", "emergency-dental-care"] },
  { id: "gums", title: "Gums & cleaning", services: ["teeth-cleaning"] },
  { id: "dentures", title: "Dentures & full-mouth rehabilitation", services: ["dentures-bridges", "full-mouth-rehabilitation"] },
  { id: "smile", title: "Crowns, veneers & your smile", services: ["crowns", "veneers", "teeth-whitening", "laser-dentistry"] },
  { id: "children", title: "Children's teeth", services: ["paediatric-dentistry"] },
  { id: "planning", title: "Check-ups, costs & choosing a dentist", services: [] },
];

export function topicOf(post: BlogPost) {
  return (
    articleTopics.find((t) => post.relatedService && t.services.includes(post.relatedService)) ??
    articleTopics[articleTopics.length - 1]
  );
}

/** About 200 words a minute, rounded up. */
export function readingMinutes(post: BlogPost) {
  const words = post.sections.map((s) => `${s.heading} ${s.body}`).join(" ").split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

/** Up to `n` other articles: same treatment first, then the same topic. */
export function relatedArticles(post: BlogPost, all: BlogPost[], n = 3) {
  const others = all.filter((p) => p.slug !== post.slug);
  const sameService = others.filter((p) => post.relatedService && p.relatedService === post.relatedService);
  const topic = topicOf(post);
  const sameTopic = others.filter((p) => !sameService.includes(p) && topicOf(p).id === topic.id);
  return [...sameService, ...sameTopic].slice(0, n);
}
