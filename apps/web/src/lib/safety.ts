/**
 * Infection-control steps at RedCity, for /quality-and-safety.
 *
 * Each step shows on the site ONLY once Dr. Sahu confirms the clinic does it
 * exactly as written (set `confirmed: true` and the date). Until then the page
 * shows only the general checklist below, which is sourced and describes what
 * any dental clinic should do, not a claim about this one.
 */
export const safetyConfirmedOn: string | null = null;

export const clinicSafetySteps: { title: string; body: string; confirmed: boolean }[] = [
  { title: "Instruments sterilised between patients", body: "Reusable instruments are cleaned and sterilised in an autoclave after every patient, and opened from sealed pouches in front of you.", confirmed: false },
  { title: "Single-use items used once", body: "Needles, gloves, masks, suction tips and cups are used for one patient and then thrown away.", confirmed: false },
  { title: "Surfaces cleaned for each patient", body: "The chair, light handles and counters are disinfected before every appointment, and protective covers are changed.", confirmed: false },
  { title: "Medical history checked first", body: "Before any treatment Dr. Sahu asks about your health, medicines and allergies, and checks blood pressure or sugar when the treatment needs it.", confirmed: false },
];

/**
 * What patients can expect at any dental clinic, from the ADA's patient page
 * on infection control (checked 27 Dec 2026). General, not a claim about RedCity.
 */
export const generalChecklist = {
  source: {
    title: "Infection control",
    publisher: "American Dental Association (MouthHealthy)",
    url: "https://www.mouthhealthy.org/all-topics-a-z/infection-control",
  },
  items: [
    "Surfaces such as the dental chair, light, handles and counters are cleaned and disinfected before you enter.",
    "Reusable dental tools are cleaned and sterilised between patients.",
    "Disposable tools and needles are never reused.",
    "The team wears gloves and masks, and eyewear or gowns when needed.",
    "Gloves and masks are thrown away after each patient, and hands are washed before new gloves go on.",
  ],
};
