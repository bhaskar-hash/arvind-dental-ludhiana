import { business } from "./business";

/**
 * Pages Dr. Sahu has personally read and approved, with the date.
 *
 * "Reviewed by Dr. Sahu" appears on a page, and in its structured data, only
 * when the page is listed here. Add a page after Dr. Sahu has read it, using
 * the date they did, and update the date when they read it again:
 *
 *   "/services/dental-implants": "2027-01-05",
 *
 * Never add a page because its text was edited, and never on Dr. Sahu's behalf.
 */
export const doctorReviewed: Record<string, string> = {};

export function reviewedOn(path: string): string | undefined {
  return doctorReviewed[path];
}

/** schema.org fields for a reviewed page; nothing at all for the rest. */
export function reviewSchema(path: string) {
  const date = reviewedOn(path);
  return date ? { reviewedBy: { "@id": `${business.siteUrl}/about#doctor` }, lastReviewed: date } : {};
}
