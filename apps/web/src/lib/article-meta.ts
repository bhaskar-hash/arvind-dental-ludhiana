import { ARTICLES_UPDATED, type BlogPost } from "./blog";
import { reviewedOn } from "./doctor-review";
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
const articleUpdated: Record<string, string> = {};

export function updatedDate(post: BlogPost) {
  return articleUpdated[post.slug] ?? ARTICLES_UPDATED;
}

/**
 * Whose name an article carries. It is published under the clinic's name until
 * Dr. Sahu has read it: add the date they read it to doctor-review.ts and
 * their name appears on the article and in its structured data. Never add one
 * on their behalf.
 */
export function articleByline(post: BlogPost): "doctor" | "clinic" {
  return reviewedOn(`/blog/${post.slug}`) ? "doctor" : "clinic";
}

const articleSourceKeys: Record<string, SourceKey[]> = {
  "signs-you-might-need-a-root-canal": ["nhsRootCanal", "adaRootCanals", "nhsToothache", "nhsAbscess"],
  "dental-implants-vs-bridges": ["ccBridges", "ccImplants", "ohfImplants"],
  "dental-implant-cost-factors": ["ccImplants", "ccBoneGraft", "ohfImplants"],
  "veneers-vs-crowns": ["ccVeneers", "ccCrowns", "ohfVeneers"],
  "root-canal-aftercare-tips": ["nhsRootCanal", "adaRootCanals", "aaeRootCanal"],
  "what-is-laser-dentistry": ["ccLaser", "nhsGum"],
  "how-to-choose-a-dentist-in-ludhiana": ["dentistsCode", "nhsCheckups", "ccProsthodontics"],
  "living-with-dental-implants-long-term": ["ohfImplants", "ccImplants", "adaImplants"],
  "teeth-whitening-myths": ["adaNaturalWhitening", "adaWhitening", "nhsWhitening"],
  "denture-care-guide": ["ohfDentureCare", "nhsDentures", "ohfDentures"],
  "dental-emergency-first-aid": ["nhsKnockedOut", "nhsBroken", "nhsToothache", "nhsAbscess", "iadt"],
  "childs-first-dental-visit": ["nhsChildren", "nhsCheckups", "nhsKnockedOut"],
  "zirconia-vs-pfm-crowns": ["ccCrowns"],
  "does-teeth-cleaning-damage-enamel": ["ccCleaning", "nhsGum", "nhsCheckups"],
  "severe-toothache-relief-at-night": ["nhsToothache", "nhsAbscess"],
  "snap-on-dentures-overdentures": ["ohfImplants", "ohfDentures", "nhsDentures"],
  "nri-dental-implants-cost-punjab": ["ccImplants", "ohfImplants"],
  "all-on-4-vs-all-on-6-implants": ["fullArchReview", "fullArchCohort", "ccImplants"],
  "composite-bonding-vs-porcelain-veneers": ["ccBonding", "ccVeneers", "ohfVeneers"],
  "single-visit-root-canal": ["cochraneRootCanal", "nhsRootCanal", "adaRootCanals"],
  "fast-track-same-day-teeth-nri": ["cochraneLoading", "ccImplants"],
  "dental-membership-vs-insurance": ["arogyaSanjeevani", "nhsCheckups"],
  "dental-fluorosis-treatment-punjab": ["cgwbPunjab", "whoFluoride", "adaFluorosis", "adaFluorideFilters", "adaWhiteningTopic", "fluorosisReview"],
  "full-mouth-rehabilitation-tooth-wear-bruxism": ["ccBruxism", "nhsGrinding", "ohfErosion", "ccProsthodontics"],
  "wisdom-tooth-impaction-pain-swelling-ludhiana": ["nhsWisdom", "ccPericoronitis", "adaWisdom", "ohfWisdom"],
  "bridal-pre-wedding-smile-makeover-timeline": ["nhsWhitening", "ccBonding", "ccVeneers"],
  "guided-dental-implant-surgery": ["bdjGuided", "jpdGuided", "ccImplants"],
  "dental-implants-with-bone-loss": ["ccBoneGraft", "ccImplants", "ohfImplants"],
  "clear-aligners-vs-braces": ["aaoAligners", "nhsBraces"],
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

/** About 200 words a minute, counting the short answer and the tables. */
export function readingMinutes(post: BlogPost) {
  const words = [post.answer, ...post.sections.flatMap((s) => [s.heading, s.body, ...(s.table?.rows.flat() ?? [])])]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/** What to read next, picked by hand. Articles not listed here fall back to the same treatment, then the same topic. */
const readNext: Record<string, string[]> = {
  "dental-implants-vs-bridges": ["dental-implant-cost-factors", "dental-implants-with-bone-loss", "all-on-4-vs-all-on-6-implants"],
  "dental-implant-cost-factors": ["dental-implants-vs-bridges", "dental-implants-with-bone-loss", "guided-dental-implant-surgery"],
  "nri-dental-implants-cost-punjab": ["fast-track-same-day-teeth-nri", "dental-implant-cost-factors", "how-to-choose-a-dentist-in-ludhiana"],
  "all-on-4-vs-all-on-6-implants": ["snap-on-dentures-overdentures", "dental-implants-with-bone-loss", "fast-track-same-day-teeth-nri"],
  "fast-track-same-day-teeth-nri": ["nri-dental-implants-cost-punjab", "all-on-4-vs-all-on-6-implants", "guided-dental-implant-surgery"],
  "guided-dental-implant-surgery": ["dental-implants-with-bone-loss", "dental-implant-cost-factors", "dental-implants-vs-bridges"],
  "dental-implants-with-bone-loss": ["guided-dental-implant-surgery", "dental-implants-vs-bridges", "all-on-4-vs-all-on-6-implants"],
  "bridal-pre-wedding-smile-makeover-timeline": ["teeth-whitening-myths", "composite-bonding-vs-porcelain-veneers", "clear-aligners-vs-braces"],
  "severe-toothache-relief-at-night": ["signs-you-might-need-a-root-canal", "wisdom-tooth-impaction-pain-swelling-ludhiana", "dental-emergency-first-aid"],
  "dental-emergency-first-aid": ["severe-toothache-relief-at-night", "childs-first-dental-visit", "wisdom-tooth-impaction-pain-swelling-ludhiana"],
  "snap-on-dentures-overdentures": ["denture-care-guide", "all-on-4-vs-all-on-6-implants", "dental-implants-vs-bridges"],
  "childs-first-dental-visit": ["dental-emergency-first-aid", "dental-fluorosis-treatment-punjab", "does-teeth-cleaning-damage-enamel"],
  "how-to-choose-a-dentist-in-ludhiana": ["dental-membership-vs-insurance", "dental-implant-cost-factors", "dental-implants-vs-bridges"],
  "dental-membership-vs-insurance": ["how-to-choose-a-dentist-in-ludhiana", "dental-implant-cost-factors", "zirconia-vs-pfm-crowns"],
  "does-teeth-cleaning-damage-enamel": ["bleeding-gums-causes-and-treatment", "sensitive-teeth-causes-and-relief", "teeth-whitening-myths"],
  "bleeding-gums-causes-and-treatment": ["does-teeth-cleaning-damage-enamel", "sensitive-teeth-causes-and-relief", "what-is-laser-dentistry"],
  "full-mouth-rehabilitation-tooth-wear-bruxism": ["zirconia-vs-pfm-crowns", "sensitive-teeth-causes-and-relief", "all-on-4-vs-all-on-6-implants"],
  "clear-aligners-vs-braces": ["composite-bonding-vs-porcelain-veneers", "veneers-vs-crowns", "bridal-pre-wedding-smile-makeover-timeline"],
};

/** Up to `n` other articles: hand-picked, or the same treatment first and then the same topic. */
export function relatedArticles(post: BlogPost, all: BlogPost[], n = 3) {
  const others = all.filter((p) => p.slug !== post.slug);
  const picked = readNext[post.slug];
  if (picked) return picked.flatMap((slug) => others.filter((p) => p.slug === slug)).slice(0, n);
  const sameService = others.filter((p) => post.relatedService && p.relatedService === post.relatedService);
  const topic = topicOf(post);
  const sameTopic = others.filter((p) => !sameService.includes(p) && topicOf(p).id === topic.id);
  return [...sameService, ...sameTopic].slice(0, n);
}
