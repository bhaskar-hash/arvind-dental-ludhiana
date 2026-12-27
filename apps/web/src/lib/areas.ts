import { business } from "./business";

/**
 * Towns whose patients the clinic serves, for the /areas pages. The clinic has
 * ONE address, in Ludhiana; these pages say so plainly and never suggest a
 * branch elsewhere.
 *
 * Only public geography lives here (district, local spellings). No travel
 * times or distances: AGENTS.md forbids inventing them, and the Google Maps
 * link below gives each patient a live route instead.
 */
export interface Area {
  slug: string;
  name: string;
  /** Spelling patients search with, if different (e.g. "Philaur"). */
  altNames?: string[];
  punjabi: string;
  hindi: string;
  district: string;
  /** True for Ludhiana itself: no "travelling from" framing. */
  local?: boolean;
  /** A short intro written for this town; never a copy of another's. */
  intro: string;
  /** One planning tip that fits patients from this town. */
  tip: { title: string; body: string };
}

export const areas: Area[] = [
  {
    slug: "ludhiana",
    name: "Ludhiana",
    punjabi: "ਲੁਧਿਆਣਾ",
    hindi: "लुधियाना",
    district: "Ludhiana district",
    local: true,
    intro:
      "RedCity is in South Model Gram, near South Model Town, Ludhiana. Fees are published before you visit, treatment starts only after an examination and a written estimate, and the dentist you see is a prosthodontist, the specialist who plans and replaces teeth.",
    tip: {
      title: "Use the Google pin, not the street name alone",
      body: "South Model Gram and South Model Town are next to each other, and the names are easy to mix up. Open the Google Maps link on this page for the exact entrance.",
    },
  },
  {
    slug: "jagraon",
    name: "Jagraon",
    punjabi: "ਜਗਰਾਉਂ",
    hindi: "जगराओं",
    district: "Ludhiana district",
    intro:
      "If you live in or around Jagraon and need an implant, a crown, new dentures or a full-mouth plan, this page sets out what it costs at RedCity in Ludhiana and how to plan your visits, so you can decide before you travel.",
    tip: {
      title: "Ask for the first and last appointment of the day",
      body: "If you're coming in from Jagraon, ask for an early or late slot when you call, so the visit fits around work or the bus timetable.",
    },
  },
  {
    slug: "mullanpur-dakha",
    name: "Mullanpur Dakha",
    altNames: ["Mullanpur", "Mullanpur Dakha"],
    punjabi: "ਮੁੱਲਾਂਪੁਰ ਦਾਖਾ",
    hindi: "मुल्लांपुर दाखा",
    district: "Ludhiana district",
    intro:
      "For families in Mullanpur Dakha and the villages around it, RedCity in Ludhiana publishes its fees online and gives a written estimate before any treatment, so the cost is clear before the first appointment.",
    tip: {
      title: "Book family check-ups together",
      body: "If several family members need a check-up, ask to book them back to back, so everyone is seen in one trip.",
    },
  },
  {
    slug: "phillaur",
    name: "Phillaur",
    altNames: ["Philaur", "Phillaur"],
    punjabi: "ਫਿਲੌਰ",
    hindi: "फिल्लौर",
    district: "Jalandhar district",
    intro:
      "Phillaur is in Jalandhar district, on the other bank of the Sutlej from Ludhiana. This page explains RedCity's published fees, how a treatment plan works, and how to plan visits from Phillaur.",
    tip: {
      title: "Send photos before the first trip",
      body: "A WhatsApp photo review lets you hear from Dr. Sahu before you decide to travel, so the first visit is for a proper examination rather than a first look.",
    },
  },
  {
    slug: "moga",
    name: "Moga",
    punjabi: "ਮੋਗਾ",
    hindi: "मोगा",
    district: "Moga district",
    intro:
      "Patients from Moga who are planning implants, dentures or a full-mouth treatment often want to know the full cost and the number of visits before they commit. This page gives RedCity's published fees and a simple way to plan your visits from Moga.",
    tip: {
      title: "Plan the visits before you start",
      body: "Implants and full-mouth treatment take more than one visit, with healing time in between. Ask for the full visit plan with your written estimate, so you can plan your trips from Moga in advance.",
    },
  },
  {
    slug: "malerkotla",
    name: "Malerkotla",
    altNames: ["Maler Kotla", "Malerkotla"],
    punjabi: "ਮਾਲੇਰਕੋਟਲਾ",
    hindi: "मलेरकोटला",
    district: "Malerkotla district",
    intro:
      "For patients in Malerkotla who want a specialist opinion on missing teeth, loose dentures or worn teeth, this page lists RedCity's published fees in Ludhiana and the steps from a WhatsApp photo review to treatment.",
    tip: {
      title: "Bring your old reports and dentures",
      body: "Bring any previous X-rays, prescriptions and your current denture if you wear one. It helps Dr. Sahu plan in one visit instead of two.",
    },
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}

/** A Google Maps route from the town to the clinic's pin. */
export function directionsUrl(area: Area) {
  const dest = `${business.geo.latitude},${business.geo.longitude}`;
  const origin = area.local ? "" : `&origin=${encodeURIComponent(`${area.name}, Punjab`)}`;
  return `https://www.google.com/maps/dir/?api=1${origin}&destination=${dest}`;
}
