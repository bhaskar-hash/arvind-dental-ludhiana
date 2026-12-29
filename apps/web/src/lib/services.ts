import { business } from "./business";
import { hoursOn } from "./hours";
import { crownFromFee, formatRupees, implantFromFee, routineFees } from "./pricing";
import type { SourceKey } from "./sources";

/** Prices always come from pricing.ts, so a change there reaches every page. */
const checkup = formatRupees(routineFees.checkup);
const cleaning = formatRupees(routineFees.cleaning);
const implant = formatRupees(implantFromFee);
const pfm = formatRupees(crownFromFee.pfm);
const zirconia = formatRupees(crownFromFee.zirconia);

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface LabeledPoint {
  label: string;
  description: string;
}

export interface ComparisonTable {
  /** Small label above the heading; "Compare your choices" when left out. */
  eyebrow?: string;
  /** The first column holds each row's label. */
  columns: string[];
  rows: { label: string; values: string[] }[];
  footnote?: string;
}

export interface TitledText {
  title: string;
  body: string;
}

export interface Timeline {
  heading: string;
  lead: string;
  /** `when` is a visit ("Visit 1") or a wait ("3 to 4 months"); waits have `wait: true`. */
  steps: (TitledText & { when: string; wait?: boolean })[];
  note?: string;
}

export interface Service {
  slug: string;
  name: string;
  /** Title for search results and browser tabs, when it should differ from `name`. */
  metaTitle?: string;
  shortName: string;
  metaDescription: string;
  intro: string;
  /** The visit in three steps. Shown when the treatment has no `parts` and no `timeline`. */
  whatToExpect: { title: string; body: string }[];
  /** The treatment visit by visit, with the waiting time between. Shown instead of the three steps. */
  timeline?: Timeline;
  faqs: ServiceFaq[];

  /** One factual price line shown under the intro (a starting fee, never an offer). */
  priceLine?: string;
  /** Plain-words hero headline, shown under the treatment's name. */
  headline?: string;
  /** "Could this be right for you?" checklist. */
  forYou?: { heading: string; points: string[]; note?: string };
  /** How the treatment is built (implants: crown, abutment, fixture). */
  parts?: { heading: string; items: TitledText[] };
  /** Order of the middle sections when the usual one (steps, options, compare) doesn't suit. */
  order?: ("steps" | "options" | "compare")[];
  /** `eyebrow` is also the "On this page" label; "Your options" when left out. */
  options?: { eyebrow?: string; heading: string; items: TitledText[] };
  comparisonHeading?: string;
  costFactors?: { lead: string; items: TitledText[] };

  /** Other causes of the same problem (root canal). */
  reasonsHeading?: string;
  reasons?: LabeledPoint[];
  callout?: string;

  comparisonTable?: ComparisonTable;

  /** Health-authority pages for "Further reading" (links in sources.ts). */
  sources?: SourceKey[];
}

export const services: Service[] = [
  {
    slug: "dental-implants",
    name: "Dental Implants in Ludhiana",
    metaTitle: `Dental Implants in Ludhiana from ${implant} per Implant`,
    shortName: "Dental Implants",
    metaDescription: `Dental implants in Ludhiana from ${implant} per implant with Dr. Arvind Sahu, MDS (Prosthodontics). Visits, healing time, warranty and what changes the cost.`,
    priceLine: `Dental implants from ${implant} per implant · written estimate before treatment`,
    intro:
      "A dental implant replaces the root of a missing tooth with a titanium post, and a custom-made crown goes on top. Replacing teeth is what a prosthodontist trains in, so Dr. Sahu plans the whole treatment with you, from the first examination to the final crown.",
    headline: "Missing a tooth? Replace it with a fixed, natural-looking implant.",
    forYou: {
      heading: "Could an implant be right for you?",
      points: [
        "You've lost a tooth and would rather not wear a removable denture.",
        "Your bridge or denture feels loose or uncomfortable.",
        "You'd prefer not to have healthy neighbouring teeth shaped for a bridge.",
        "A gap is affecting how you chew, speak or smile.",
      ],
      note: "Whether an implant suits you depends on your bone, gums and general health. Dr. Sahu checks this in person before recommending anything.",
    },
    parts: {
      heading: "Three parts that work together like a natural tooth",
      items: [
        { title: "The crown", body: "The visible tooth, custom-made to match the shape and shade of your own teeth and adjusted for your bite." },
        { title: "The abutment", body: "A small connector that joins the crown to the implant, sitting just at the gum line." },
        { title: "The implant fixture", body: "A titanium post in the jawbone that takes the place of the root. This is the part your implant warranty covers." },
      ],
    },
    options: {
      heading: "One tooth, several, or a full arch",
      items: [
        { title: "Single-tooth implant", body: "One implant and crown replace one missing tooth, without touching the teeth beside it." },
        { title: "Implant-supported bridge", body: "Two or more implants hold a fixed bridge to replace several missing teeth in a row." },
        { title: "Implant-supported overdenture", body: "A full denture that clips onto implants, so it stays firmly in place when you eat and talk." },
      ],
    },
    comparisonHeading: "Implant, bridge or denture?",
    comparisonTable: {
      columns: ["Compare", "Implant", "Bridge", "Denture"],
      rows: [
        { label: "Fixed or removable", values: ["Fixed", "Fixed", "Removable"] },
        { label: "Neighbouring teeth", values: ["Left untouched", "Shaped to hold the bridge", "Left untouched"] },
        { label: "When you chew", values: ["Feels close to a natural tooth", "Stable", "Can move unless implant-supported"] },
        { label: "Daily care", values: ["Brush and floss like your own teeth", "Clean under the bridge", "Remove and clean daily"] },
        { label: "Time to finish", values: ["Several months: the bone needs 3 to 4 months to heal", "About 2 to 3 weeks", "A few weeks"] },
        { label: "Starting price", values: [`From ${implant} per implant`, `Priced per crown: from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth`, "After examination, in writing"] },
      ],
    },
    costFactors: {
      lead: `Dental implants start from ${formatRupees(implantFromFee)} per implant. Your own cost depends on the factors below, so you need an examination first. Dr. Sahu then gives you the full cost in writing, before anything begins.`,
      items: [
        { title: "How many teeth", body: "One implant, several, or a full arch." },
        { title: "Implant option and crown", body: "The options carry a 5-year, 10-year or lifetime warranty, and crowns come in different materials." },
        { title: "Bone graft", body: "Needed only when the bone is too thin to hold an implant." },
        { title: "Treatment needed first", body: "Gum disease, decay or a broken root is dealt with before an implant." },
      ],
    },
    whatToExpect: [],
    timeline: {
      heading: "How long does an implant take?",
      lead: "Usually several months from start to finish. You come in for about four visits, and the bone heals in between.",
      steps: [
        { when: "Visit 1", title: "Examination and plan", body: "Dr. Sahu checks your gums and bone, with an X-ray or scan if it is needed. You get the plan and its full cost in writing." },
        { when: "Visit 2", title: "The implant goes in", body: "The area is numbed and the titanium post is placed in the bone." },
        { when: "3 to 4 months", title: "Healing at home", body: "The bone joins with the implant. If the gap shows, ask about a temporary tooth for this time.", wait: true },
        { when: "Visit 3", title: "Impressions for the crown", body: "Moulds are taken so that the crown matches your bite and the teeth beside it." },
        { when: "7 to 14 days", title: "Your crown is made", body: "Nothing for you to do.", wait: true },
        { when: "Visit 4", title: "The crown is fitted", body: "The crown goes on, and your bite is checked." },
        { when: "Every 6 months", title: "Check-ups", body: "The implant and the gum around it are looked at. These visits also keep your warranty valid.", wait: true },
      ],
      note: "A bone graft first usually adds 4 to 6 months, and more visits. Your own plan is written down before you start.",
    },
    faqs: [
      {
        question: "How much does a dental implant cost in Ludhiana?",
        answer: `Dental implants at RedCity Dental Care start from ${formatRupees(implantFromFee)} per implant. The final cost depends on the number of implants, the implant option you choose and whether bone grafting is needed. Dr. Sahu gives you the full cost in writing after an examination, before any treatment begins.`,
      },
      {
        question: "How long does a dental implant take?",
        answer:
          "Usually several months. The implant needs about 3 to 4 months to join with the jawbone before the final crown goes on. If you need bone grafting first, that can add 4 to 6 months. Most people come for at least four visits, and the rest of the time is healing at home.",
      },
      {
        question: "Is getting a dental implant painful?",
        answer:
          "The area is numbed first, so you should feel pressure, not pain. Expect some soreness and swelling for a few days afterwards. Dr. Sahu tells you what to take for it and what to eat.",
      },
      {
        question: "Who can have dental implants?",
        answer:
          "Most adults with healthy gums and enough jawbone. Smoking, uncontrolled diabetes and gum disease can slow healing, so tell Dr. Sahu about them. Your gums, bone and general health are checked in person before any implant is planned.",
      },
      {
        question: "Is there a warranty on dental implants?",
        answer:
          "Yes. Depending on the implant option you choose, your implant carries a 5-year, 10-year or lifetime warranty against implant failure. Breakage, and failure caused by poor oral hygiene, are not covered. Your warranty is written on your treatment plan.",
      },
    ],
    sources: ["ohfImplants", "ccImplants", "ccBoneGraft"],
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment (RCT) in Ludhiana",
    shortName: "Root Canal Treatment",
    headline: "Tooth pain? Find the real cause before choosing a root canal.",
    metaTitle: "Root Canal Treatment (RCT) in Ludhiana: Visits & Cost",
    metaDescription:
      "Root canal treatment in Ludhiana with Dr. Arvind Sahu, MDS. Not every toothache needs one: how to tell, how many visits it takes and what decides the cost.",
    intro:
      "Root canal treatment removes the infected or inflamed pulp from inside a tooth, then cleans and seals the space. It stops the pain and keeps your own tooth in place. But not every toothache means you need one.",
    reasonsHeading: "What else can make a tooth hurt?",
    reasons: [
      { label: "A cavity", description: "Decay can sting with sweet, hot or cold food. If it hasn't reached the nerve, a filling is enough." },
      { label: "A gum problem", description: "Swollen or infected gums can feel like toothache. The gum is treated, not the nerve." },
      { label: "Sensitive teeth", description: "A short, sharp pain with cold, sweet or sour food. It often comes from worn enamel or a gum that has pulled back." },
      { label: "Grinding", description: "Clenching or grinding, often during sleep, can make teeth and jaw muscles ache." },
      { label: "A small crack", description: "A crack can hurt when you bite. Not every cracked tooth needs a root canal." },
      { label: "Something nearby", description: "A blocked sinus or a wisdom tooth can feel like pain in another tooth." },
    ],
    callout:
      "A root canal is needed only when the nerve inside the tooth is infected, or too inflamed to recover. If yours isn't, Dr. Sahu tells you so and suggests something simpler.",
    whatToExpect: [],
    timeline: {
      heading: "What happens, visit by visit",
      lead: "The root canal itself takes one or two visits. A back tooth usually needs a crown afterwards.",
      steps: [
        { when: "Visit 1", title: "Finding the cause", body: "Dr. Sahu examines the tooth, with an X-ray, and tells you whether the nerve is affected. You get the cost in writing." },
        { when: "Same or next visit", title: "Cleaning inside the tooth", body: "The tooth is numbed. The infected pulp is taken out, and the canals are cleaned and shaped." },
        { when: "7 to 10 days", title: "Medicine, if there is an abscess", body: "Medicine stays inside the tooth until the infection settles. Without an abscess, this wait is often not needed.", wait: true },
        { when: "To finish", title: "Sealing the tooth", body: "The canals are filled and sealed, and the tooth is closed with a filling." },
        { when: "10 to 14 days later", title: "The crown", body: "For most back teeth, a crown is placed to protect the tooth from cracking." },
      ],
    },
    faqs: [
      {
        question: "Does every tooth pain mean I need a root canal?",
        answer:
          "No. Cavities, gum problems, sensitivity, grinding, small cracks and even sinus issues can all cause tooth pain without needing a root canal. That is why the cause is found first.",
      },
      {
        question: "How much does a root canal cost in Ludhiana?",
        answer: `It depends on which tooth it is, how many roots it has and whether it needs a crown afterwards. At RedCity Dental Care a check-up is ${checkup}, and the root canal is then quoted in writing before anything starts. Crowns start from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth.`,
      },
      {
        question: "Does a root canal hurt?",
        answer:
          "The tooth is numbed first, so you should feel pressure, not pain. It can be sore to bite on for a few days afterwards.",
      },
      {
        question: "How many visits does root canal treatment take?",
        answer:
          "One or two, depending on the tooth and how far the infection has spread. If there is an abscess, medicine is usually left inside the tooth for 7 to 10 days and the treatment is finished at the second visit. The crown is a separate step.",
      },
      {
        question: "Will I need a crown after a root canal?",
        answer:
          "Usually, for a back tooth. Back teeth take heavy chewing, and by the time a tooth needs a root canal it has often lost a lot of its structure. A crown, placed about 10 to 14 days later, keeps it from cracking.",
      },
      {
        question: "What happens if I don't have the root canal?",
        answer:
          "The infection doesn't clear on its own. The pain may come and go, but the infection can spread to the bone around the root and form an abscess, and the tooth may then have to be taken out. If you have swelling or fever with tooth pain, call the clinic the same day.",
      },
    ],
    comparisonHeading: "Root canal, or take the tooth out?",
    comparisonTable: {
      columns: ["Compare", "Root canal and crown", "Taking the tooth out"],
      rows: [
        { label: "What happens", values: ["The infected pulp is removed, the inside is cleaned and sealed, and a crown covers the tooth", "The whole tooth is removed"] },
        { label: "Your own tooth", values: ["Stays in place", "Is lost, and the gap may need an implant, bridge or denture"] },
        { label: "When it suits", values: ["The root is sound and enough tooth is left to hold a crown", "The tooth is cracked through, too broken down, or loose from gum disease"] },
        { label: "Visits", values: ["One or two for the root canal, then the crown", "Often one, then more visits if you replace the tooth"] },
        { label: "Cost", values: [`Root canal after examination; crowns from ${pfm} per tooth`, `Extraction after examination; implants from ${implant} per implant`] },
      ],
      footnote: "Every quote is given in writing after an examination, before treatment starts.",
    },
    sources: ["nhsRootCanal", "adaRootCanals", "cochraneRootCanal", "nhsAbscess"],
  },
  {
    slug: "tooth-fillings",
    name: "Tooth Fillings in Ludhiana",
    metaTitle: "Tooth Fillings in Ludhiana: When You Need One, and Cost",
    shortName: "Fillings",
    headline: "A cavity is easier to fix while it's small.",
    metaDescription:
      "Tooth-coloured fillings in Ludhiana with Dr. Arvind Sahu, MDS. When a filling is enough, when a tooth needs a crown or root canal, and what decides the cost.",
    priceLine: `Check-up ${checkup} · filling quoted in writing after the examination`,
    intro:
      "A filling repairs the hole that decay leaves in a tooth. The decayed part is removed, the space is filled with tooth-coloured material, and you can chew on the tooth again.",
    forYou: {
      heading: "Signs you may need a filling",
      points: [
        "Sharp pain with hot, cold or sweet food and drink",
        "A white, brown or black spot on a tooth",
        "A hole or a rough edge you can feel with your tongue",
        "Food that keeps getting stuck in the same place",
        "An old filling that has chipped, cracked or fallen out",
      ],
      note: "Early decay often doesn't hurt at all, which is why it is usually found at a check-up.",
    },
    whatToExpect: [
      {
        title: "See how deep it goes",
        body: "Dr. Sahu examines the tooth, with an X-ray if it is needed, to see how far the decay has gone and whether a filling is enough.",
      },
      {
        title: "Remove the decay",
        body: "The tooth is numbed when the decay is deep enough to need it, and the decayed part is cleaned out.",
      },
      {
        title: "Fill and check your bite",
        body: "Tooth-coloured material is placed, hardened and shaped. Your bite is checked, so the filling doesn't feel high when you close your mouth.",
      },
    ],
    comparisonHeading: "Filling, crown or root canal?",
    comparisonTable: {
      columns: ["Compare", "Filling", "Crown", "Root canal"],
      rows: [
        { label: "Used when", values: ["There is a cavity and most of the tooth is sound", "The tooth is badly broken down or weak", "Decay or infection has reached the pulp inside the tooth"] },
        { label: "What it does", values: ["Fills the hole", "Covers and protects the whole tooth", "Cleans and seals the inside; a back tooth then usually needs a crown"] },
        { label: "Usual visits", values: ["Often one", "About three, over 2 to 3 weeks", "One or two, then the crown"] },
        { label: "Cost at RedCity", values: ["After examination, in writing", `From ${pfm} (PFM) or ${zirconia} (zirconia) per tooth`, "After examination, in writing"] },
      ],
    },
    faqs: [
      {
        question: "How much does a tooth filling cost in Ludhiana?",
        answer: `It depends on the size of the cavity and the material. At RedCity Dental Care a check-up is ${checkup}, and the filling is quoted in writing after it, before any treatment starts.`,
      },
      {
        question: "Can a cavity heal without a filling?",
        answer:
          "Only before a hole forms. The first sign of decay is often a white spot on the enamel, and at that stage fluoride can help the enamel repair itself. Once there is a hole, the tooth needs a filling.",
      },
      {
        question: "Does a filling hurt?",
        answer:
          "It shouldn't. The tooth is numbed with a local anaesthetic when the decay is deep enough to need it. Mild sensitivity for a short time afterwards is common. If it gets worse, or your bite feels high, call the clinic.",
      },
      {
        question: "How long does a filling last?",
        answer:
          "Fillings wear out in time and may need to be replaced. How long yours lasts depends on its size, your bite and how well you clean your teeth, so fillings are looked at whenever you come for a check-up.",
      },
      {
        question: "What happens if I leave a cavity alone?",
        answer:
          "It usually gets deeper. Decay that reaches the pulp can cause pain and infection, and the tooth may then need a root canal, or have to be taken out.",
      },
      {
        question: "Will people see the filling?",
        answer:
          "The fillings are tooth-coloured, and the shade is matched to your tooth, so they are hard to notice.",
      },
    ],
    sources: ["nidcrFillings", "nidcrDecay", "nhsDecay"],
  },
  {
    slug: "tooth-extraction",
    name: "Tooth Extraction & Wisdom Tooth Removal in Ludhiana",
    shortName: "Extractions & Wisdom Teeth",
    headline: "When a tooth has to come out, know what happens next.",
    metaDescription:
      "Tooth extraction and wisdom tooth removal in Ludhiana: when it is needed, what happens, how long healing takes, and your options for replacing the tooth.",
    priceLine: `Check-up ${checkup} · extraction quoted in writing after the examination`,
    intro:
      "A tooth is taken out when it can't be saved, or when a wisdom tooth keeps causing trouble. It is done under local anaesthesia. You go home with aftercare advice, and with a plan for the gap if it needs filling.",
    forYou: {
      heading: "When a tooth may have to come out",
      points: [
        "Decay or a crack has gone too far for a filling, crown or root canal",
        "Gum disease has left the tooth loose",
        "A wisdom tooth is stuck, or keeps causing pain, swelling or infection",
        "A tooth was badly broken in an accident",
      ],
      note: "A wisdom tooth that isn't causing problems is usually left where it is and looked at during check-ups.",
    },
    whatToExpect: [
      {
        title: "Examination and X-ray",
        body: "Dr. Sahu checks whether the tooth can be saved, and looks at the roots and the nerves near them. Say which medicines you take, and mention blood thinners, diabetes, heart problems or pregnancy.",
      },
      {
        title: "Numbing and removal",
        body: "The area is numbed, so you feel pressure rather than pain. A wisdom tooth that is stuck may need a small cut in the gum, or be taken out in two or three pieces.",
      },
      {
        title: "Healing at home",
        body: "You bite on a pad to stop the bleeding and go home the same day. Most people are back to normal within a few days, while the bone underneath takes longer.",
      },
    ],
    order: ["steps", "compare", "options"],
    comparisonHeading: "Simple extraction or stuck wisdom tooth?",
    comparisonTable: {
      eyebrow: "What to plan for",
      columns: ["Compare", "Simple extraction", "Stuck wisdom tooth"],
      rows: [
        { label: "The tooth", values: ["Can be seen and held", "Partly or fully under the gum"] },
        { label: "How it comes out", values: ["Loosened and lifted out", "Through a small cut in the gum, sometimes in 2 or 3 pieces"] },
        { label: "Stitches", values: ["Often not needed", "Sometimes, usually the kind that dissolves"] },
        { label: "Back to normal", values: ["Usually in 2 to 3 days", "Often the next day; allow 1 to 3 days off if it was difficult"] },
        { label: "Soreness and swelling", values: ["Should be gone within a week", "Starts to ease after 1 or 2 days and can last up to 2 weeks"] },
        { label: "Replacing the tooth", values: ["Worth planning: implant, bridge or denture", "Not needed"] },
      ],
      footnote: "These are typical times. Dr. Sahu tells you what to expect for your own tooth.",
    },
    options: {
      eyebrow: "After the tooth is out",
      heading: "Three ways to fill the gap",
      items: [
        { title: "Dental implant", body: `A fixed tooth on a titanium post, from ${implant} per implant. The bone usually needs a few months to heal first.` },
        { title: "Bridge", body: `A fixed tooth held by crowns on the teeth beside the gap. Crowns start from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth.` },
        { title: "Partial denture", body: "A removable tooth or teeth, with no surgery. Quoted in writing after an examination." },
      ],
    },
    faqs: [
      {
        question: "How much does tooth extraction cost in Ludhiana?",
        answer: `It depends on the tooth: one that lifts out simply is less work than a wisdom tooth stuck under the gum. At RedCity Dental Care a check-up is ${checkup}, and you get the cost of the extraction in writing before anything starts.`,
      },
      {
        question: "Does every wisdom tooth have to come out?",
        answer:
          "No. A wisdom tooth is removed when it is causing problems, such as repeated pain, swelling, infection, or decay in the tooth beside it. If it isn't causing problems, it is usually left alone and looked at during check-ups.",
      },
      {
        question: "Does taking a tooth out hurt?",
        answer:
          "The area is numbed first, so you should feel pressure and movement, not pain. If anything feels sharp, say so and more anaesthetic can be given. Expect some soreness and swelling at home, which usually starts to ease after a day or two.",
      },
      {
        question: "What should I do after an extraction?",
        answer:
          "Bite firmly on the pad until the bleeding stops. Rest, eat soft food, and for the first few days don't smoke, use a straw, spit hard or rinse hard, because these can disturb the blood clot that lets the socket heal. Rinse gently with warm salt water when the clinic says you can, and keep brushing your other teeth.",
      },
      {
        question: "How long does it take to heal?",
        answer:
          "Most people are back to their usual routine in two or three days. The bone takes several weeks to heal, and up to four months after a large back tooth.",
      },
      {
        question: "When should I call the clinic afterwards?",
        answer: `Call ${business.telephoneShort} if the bleeding doesn't stop, if pain or swelling gets worse instead of better, or if you have a fever, pus or a bad taste in your mouth. If you have trouble breathing or swallowing, go to a hospital emergency department.`,
      },
    ],
    sources: ["ccExtraction", "nhsWisdom", "ccPericoronitis"],
  },
  {
    slug: "teeth-cleaning",
    name: "Teeth Cleaning (Scaling) in Ludhiana",
    metaTitle: `Teeth Cleaning (Scaling) in Ludhiana: ${cleaning}`,
    shortName: "Teeth Cleaning",
    headline: "Cleaning that removes what a toothbrush can't.",
    metaDescription: `Teeth cleaning in Ludhiana: scaling and polishing is ${cleaning} at RedCity Dental Care. What happens, how long it takes, and why it doesn't harm your enamel.`,
    priceLine: `Scaling and polishing ${cleaning} · check-up ${checkup}`,
    intro:
      "Plaque that stays on your teeth hardens into tartar, and no toothbrush can take tartar off. A professional cleaning (scaling and polishing) removes it, which helps to stop bleeding gums, bad breath and gum disease.",
    forYou: {
      heading: "Is it time for a cleaning?",
      points: [
        "Your gums bleed when you brush or floss",
        "You can see or feel hard yellow or brown build-up near the gums",
        "Your breath stays bad even after brushing",
        "Your last cleaning was more than six months ago",
        "You are planning whitening, crowns or implants, and your gums should be healthy first",
      ],
      note: "If a tooth feels loose, or your gums are very sore and swollen, say so when you call. That needs a check-up first.",
    },
    whatToExpect: [
      {
        title: "A check first",
        body: "Your teeth and gums are examined. If your gums need more than a routine cleaning, you are told why, and what it costs, before anything starts.",
      },
      {
        title: "Scaling",
        body: "Plaque and hardened tartar are removed from the teeth and along the gum line. You may hear scraping and feel vibration, but it shouldn't hurt.",
      },
      {
        title: "Polishing",
        body: "The teeth are polished to clear surface stains and leftover plaque. Most cleanings take 30 to 60 minutes.",
      },
    ],
    options: {
      eyebrow: "Types of cleaning",
      heading: "Which cleaning do your gums need?",
      items: [
        { title: "Routine cleaning", body: "Scaling and polishing for healthy teeth and gums, usually every six months." },
        { title: "Heavy build-up", body: "When it has been a long time, the tartar is thicker. It may need a second visit." },
        { title: "Deep cleaning", body: "For gum disease. It cleans below the gum line and around the roots, after the gums are numbed. Quoted in writing after the examination." },
      ],
    },
    comparisonHeading: "Cleaning, whitening or veneers?",
    comparisonTable: {
      columns: ["Compare", "Cleaning", "Whitening", "Veneers"],
      rows: [
        { label: "What it does", values: ["Removes tartar and surface stains", "Lightens the natural colour of the teeth", "Covers the front of the teeth"] },
        { label: "Why people have it", values: ["Healthy gums and fresh breath", "Teeth darkened by age, tea, coffee or smoking", "Shape, gaps, or stains that whitening doesn't fix"] },
        { label: "How long it lasts", values: ["Tartar builds up again, so usually every 6 months", "Not permanent; tea, coffee and tobacco shorten it", "Often 10 to 15 years with good care"] },
        { label: "Cost at RedCity", values: [cleaning, "After examination, in writing", "After examination, in writing"] },
      ],
    },
    faqs: [
      {
        question: "How much does teeth cleaning cost in Ludhiana?",
        answer: `At RedCity Dental Care, scaling and polishing is ${cleaning}. Heavy build-up may need a second visit. A check-up with Dr. Sahu is ${checkup}.`,
      },
      {
        question: "Does scaling damage the enamel or loosen teeth?",
        answer:
          "No. Scaling removes tartar, not enamel, and it doesn't loosen healthy teeth. If you notice gaps or a loose tooth afterwards, the tartar was hiding gum or bone loss that was already there.",
      },
      {
        question: "Does a cleaning hurt?",
        answer:
          "It shouldn't. You may feel pressure and vibration. Teeth can be sensitive and gums a little sore afterwards, which usually passes in a few days. If your teeth are already sensitive, say so before it starts.",
      },
      {
        question: "How often should I have my teeth cleaned?",
        answer:
          "Every six months suits most people. If you have gum disease or tartar builds up quickly, you may need it more often. Dr. Sahu tells you what suits your gums.",
      },
      {
        question: "Will a cleaning make my teeth whiter?",
        answer:
          "It removes tartar and surface stains, so teeth often look brighter. It doesn't change their natural colour. That needs whitening, which is a separate treatment.",
      },
      {
        question: "Is cleaning included in a membership plan?",
        answer:
          "Yes. The Advanced, Pro and Family with Pro plans include a cleaning every six months. The plans and their prices are on the Prices & plans page.",
      },
    ],
    sources: ["ccCleaning", "nhsGum"],
  },
  {
    slug: "veneers",
    name: "Dental Veneers in Ludhiana",
    metaTitle: "Dental Veneers in Ludhiana: Veneer, Bonding or Crown?",
    shortName: "Veneers",
    headline: "Veneers that improve the shape, spacing or colour of your teeth.",
    metaDescription:
      "Dental veneers in Ludhiana with Dr. Arvind Sahu, MDS. What veneers can and can't change, how they compare with bonding and crowns, and how long they last.",
    intro:
      "A veneer is a thin, custom-made shell bonded to the front of a tooth. It can change the shape or colour of a tooth, or close a small gap, when whitening or bonding isn't enough.",
    forYou: {
      heading: "Could veneers suit you?",
      points: [
        "A front tooth is chipped, short or oddly shaped",
        "There are small gaps between your front teeth",
        "Your teeth have stains that whitening hasn't shifted",
        "Your teeth and gums are otherwise healthy",
      ],
      note: "Cavities and gum disease are treated first. If you grind your teeth, tell Dr. Sahu, because grinding can chip or loosen a veneer.",
    },
    whatToExpect: [
      {
        title: "Consultation and planning",
        body: "Dr. Sahu looks at your teeth, gums and bite, asks what you would like to change, and tells you whether veneers or something simpler would do it.",
      },
      {
        title: "Preparation and impressions",
        body: "A thin layer of enamel is usually removed, and impressions are taken so the veneers can be made to fit your teeth.",
      },
      {
        title: "Bonding and fitting",
        body: "At the next visit the fit, shape and shade are checked with you. The veneers are then bonded in place and your bite is adjusted.",
      },
    ],
    comparisonHeading: "Veneer, bonding or crown?",
    comparisonTable: {
      columns: ["Compare", "Porcelain veneer", "Composite bonding", "Crown"],
      rows: [
        { label: "What it covers", values: ["The front of the tooth", "Only the part being repaired", "The whole tooth"] },
        { label: "Used for", values: ["Shape, spacing, and stains that whitening doesn't fix", "Small chips and minor gaps", "A badly damaged or root-canal-treated tooth"] },
        { label: "How much tooth is removed", values: ["A thin layer of enamel", "Little or none", "The tooth is shaped on all sides"] },
        { label: "Usual visits", values: ["Two or more", "Often one", "About three, over 2 to 3 weeks"] },
        { label: "Staining", values: ["Resists stains", "Can pick up stains over the years", "Zirconia resists stains"] },
        { label: "Cost at RedCity", values: ["After examination, in writing", "After examination, in writing", `From ${pfm} (PFM) or ${zirconia} (zirconia) per tooth`] },
      ],
    },
    faqs: [
      {
        question: "How long do veneers last?",
        answer:
          "Often 10 to 15 years with good care, according to the Cleveland Clinic. It depends on the material, your bite and habits such as grinding, biting nails or opening packets with your teeth.",
      },
      {
        question: "How much do veneers cost in Ludhiana?",
        answer: `The cost depends on how many teeth are covered and the material. At RedCity Dental Care a check-up is ${checkup}, and the veneers are then quoted in writing before anything starts.`,
      },
      {
        question: "Are veneers reversible?",
        answer:
          "Usually not. A thin layer of enamel is removed to make room for the veneer, and enamel doesn't grow back, so the tooth will always need a veneer or another cover. Dr. Sahu goes through this with you before you decide.",
      },
      {
        question: "Can veneers fix crooked teeth?",
        answer:
          "They can hide small gaps and slight crookedness. If teeth are clearly out of line, straightening them first is usually better than covering them.",
      },
      {
        question: "Do veneers need special care?",
        answer:
          "Brush twice a day with a soft brush, floss, and come for check-ups. Don't bite straight into very hard food: cut it up and chew with your back teeth.",
      },
      {
        question: "Veneers or a crown: which do I need?",
        answer:
          "A veneer covers only the front and suits a sound tooth that you want to look different. A crown covers the whole tooth and suits one that is weak or badly damaged.",
      },
    ],
    sources: ["ccVeneers", "ccBonding", "ohfVeneers"],
  },
  {
    slug: "crowns",
    name: "Dental Crowns in Ludhiana: Zirconia & PFM",
    metaTitle: `Dental Crowns in Ludhiana: Zirconia & PFM from ${pfm}`,
    shortName: "Crowns",
    headline: "Crowns that protect a weak tooth and look like your own.",
    comparisonHeading: "Zirconia or PFM crown?",
    metaDescription: `Dental crowns (caps) in Ludhiana: PFM from ${pfm} and zirconia from ${zirconia} per tooth. How they compare on strength, looks and cost, and when you need one.`,
    priceLine: `PFM from ${pfm} · zirconia from ${zirconia} per tooth · written estimate first`,
    intro:
      "A crown, or cap, is a custom-made cover for a tooth that is damaged, weak or has had a root canal. It gives the tooth back its strength and shape. The two common materials are zirconia and PFM (porcelain fused to metal), and they differ in looks, strength and cost.",
    forYou: {
      heading: "When does a tooth need a crown?",
      points: [
        "It has had a root canal, especially a back tooth",
        "It is cracked, or broken down too far for a filling",
        "It holds a very large old filling",
        "It will support a bridge, or sits on top of an implant",
      ],
      note: "If a filling would do the job, you'll be told so.",
    },
    comparisonTable: {
      columns: ["Compare", "Zirconia crown", "PFM crown"],
      rows: [
        {
          label: "Made of",
          values: ["Metal-free", "Metal base with porcelain"],
        },
        {
          label: "Strength",
          values: [
            "Very strong, and resists cracking",
            "Strong, with a metal base",
          ],
        },
        {
          label: "Looks",
          values: [
            "Lets light through, much like a real tooth",
            "Tooth-coloured porcelain on the outside",
          ],
        },
        {
          label: "Metal inside",
          values: [
            "None",
            "Yes. Tell Dr. Sahu if you have a metal allergy",
          ],
        },
        {
          label: "Stain resistance",
          values: [
            "Keeps its colour well",
            "Porcelain can stain, and a grey line may show at the gum over time",
          ],
        },
        {
          label: "Usually used for",
          values: ["Front & back teeth", "Mainly back teeth"],
        },
        {
          label: "Starting price",
          values: [`From ${zirconia} per tooth*`, `From ${pfm} per tooth*`],
        },
      ],
      footnote: "*The final cost depends on what the tooth needs.",
    },
    whatToExpect: [],
    timeline: {
      heading: "Three visits, two to three weeks",
      lead: "That is the usual time for one crown on a tooth that is otherwise healthy.",
      steps: [
        { when: "Visit 1", title: "Examination", body: "Dr. Sahu checks whether a crown is the right choice, or whether a filling would do. You get the price of each material in writing." },
        { when: "Visit 2", title: "Shaping and impressions", body: "The tooth is numbed and shaped to make room for the crown. Moulds are taken, and a temporary crown can protect the tooth." },
        { when: "7 to 14 days", title: "Your crown is made", body: "Eat on the other side while a temporary crown is on.", wait: true },
        { when: "Visit 3", title: "Fitting", body: "The fit, the bite and the colour are checked with you, and then the crown is cemented in place." },
      ],
      note: "A tooth that needs a root canal or a build-up first takes longer.",
    },
    faqs: [
      {
        question: "Zirconia or PFM: which crown should I choose?",
        answer:
          "Zirconia has no metal, resists stains and looks more like a real tooth, so it is often chosen for front teeth. PFM costs less and is strong enough for back teeth. Dr. Sahu explains which suits your tooth and your bite.",
      },
      {
        question: "How much does a dental crown cost in Ludhiana?",
        answer: `At RedCity Dental Care, PFM crowns start from ${pfm} and zirconia crowns from ${zirconia} per tooth. If the tooth needs a root canal or a build-up first, that is priced separately. You get the full amount in writing before treatment.`,
      },
      {
        question: "How many visits does a crown take?",
        answer:
          "Usually three: an examination, a visit to shape the tooth and take impressions, and the fitting about 7 to 14 days later.",
      },
      {
        question: "How long does a crown last?",
        answer:
          "It depends on the material, your bite and how well you clean around it. Crowns don't last a lifetime and may need to be replaced, so they are looked at whenever you come for a check-up.",
      },
      {
        question: "Does getting a crown hurt?",
        answer:
          "The tooth is numbed before it is shaped, so it shouldn't hurt. Some sensitivity for a short time afterwards is normal.",
      },
      {
        question: "What's the difference between a crown and a veneer?",
        answer:
          "A crown covers the whole tooth and is used when the tooth is damaged or weak. A veneer covers only the front and is used to change how a sound tooth looks.",
      },
    ],
    sources: ["ccCrowns"],
  },
  {
    slug: "laser-dentistry",
    name: "Laser Gum Treatment in Ludhiana",
    metaTitle: "Laser Gum Treatment in Ludhiana: What It's Used For",
    shortName: "Laser Dentistry",
    headline: "Laser treatment for gums, when it is the right tool.",
    metaDescription:
      "Laser dentistry in Ludhiana: what a dental laser is used for, when ordinary instruments suit better, and what recovery is like. With Dr. Arvind Sahu, MDS.",
    intro:
      "A dental laser uses focused light to treat gums and other soft tissue. It seals small blood vessels as it works, so there is usually little bleeding. It isn't needed for every gum problem, and Dr. Sahu tells you when ordinary instruments would suit you better.",
    forYou: {
      heading: "When a laser may be suggested",
      points: [
        "Your gum line is uneven, or covers too much of your teeth",
        "A tight band of tissue under the tongue or lip needs releasing",
        "Deep gum pockets are being treated, alongside normal scaling",
        "A flap of gum keeps trapping food over a wisdom tooth that has room to come through",
      ],
      note: "A laser is one tool among several. Whether it suits you is decided after an examination.",
    },
    whatToExpect: [
      {
        title: "Examination",
        body: "Dr. Sahu looks at your gums and finds the cause of the problem, then explains whether a laser would help and what else could be done.",
      },
      {
        title: "Treatment",
        body: "The area is numbed when it needs to be, and the laser is used on the gum.",
      },
      {
        title: "Recovery",
        body: "Most people eat a light meal and go back to their usual routine the same day. You are told how to keep the area clean while it heals.",
      },
    ],
    comparisonHeading: "Laser or ordinary instruments?",
    comparisonTable: {
      columns: ["Compare", "Laser", "Ordinary instruments"],
      rows: [
        { label: "Works on", values: ["Gums and other soft tissue", "Gums, teeth and bone"] },
        { label: "Bleeding", values: ["Usually little", "Depends on the treatment"] },
        { label: "Stitches", values: ["Often none", "Sometimes"] },
        { label: "Numbing", values: ["Often less is needed", "Local anaesthetic for most gum treatment"] },
        { label: "Used for", values: ["Reshaping gums, releasing tight tissue, helping to clean deep pockets", "Routine cleaning, fillings, crowns, extractions and most other treatment"] },
      ],
    },
    faqs: [
      {
        question: "Does laser gum treatment hurt?",
        answer:
          "Most people feel little. The area is numbed when it needs to be, and soreness afterwards is usually mild. It depends on what is being treated.",
      },
      {
        question: "Is a laser used for a normal cleaning?",
        answer: `No. A routine cleaning is scaling and polishing, which is ${cleaning}. A laser is sometimes used alongside scaling when gum pockets are deep.`,
      },
      {
        question: "What can a dental laser treat?",
        answer:
          "Mainly gums and other soft tissue: evening out a gum line, releasing a tight band under the tongue or lip, and helping to clean deep gum pockets.",
      },
      {
        question: "Is a dental laser safe?",
        answer:
          "Yes, when it is used for the right treatment by a trained dentist. Everyone in the room should wear eye protection while a laser is on. Tell Dr. Sahu about any medical condition, medicine or pregnancy first.",
      },
      {
        question: "How much does laser gum treatment cost?",
        answer: `It depends on how much of the gum is treated. At RedCity Dental Care a check-up is ${checkup}, and the treatment is then quoted in writing before it starts.`,
      },
    ],
    sources: ["ccLaser", "nhsGum"],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening in Ludhiana",
    metaTitle: "Teeth Whitening in Ludhiana, with a Dentist's Check First",
    shortName: "Teeth Whitening",
    headline: "Teeth whitening, supervised by your dentist.",
    metaDescription:
      "Teeth whitening in Ludhiana, supervised by a dentist. Who it suits, who should wait, how it compares with cleaning and veneers, and how long the shade lasts.",
    intro:
      "Whitening lightens teeth that have darkened with age, tea, coffee or smoking. Your teeth and gums are checked first, your gums are protected, and the shade is chosen to look natural on you.",
    forYou: {
      heading: "Is whitening right for you?",
      points: [
        "Your teeth have darkened with age, tea, coffee or smoking",
        "Your teeth and gums are healthy",
        "You are 18 or older",
        "The teeth you want whiter are your own, not crowns, veneers or dentures",
      ],
      note: "Whitening isn't recommended during pregnancy or breastfeeding. Cavities and gum disease are treated first.",
    },
    whatToExpect: [
      {
        title: "Find the cause",
        body: "Dr. Sahu checks why the teeth have darkened: surface stains, ageing, or something inside the tooth. That decides whether whitening will help.",
      },
      {
        title: "Whitening at the clinic",
        body: "Your gums are protected and a professional whitening gel is applied, usually in a single visit.",
      },
      {
        title: "Looking after the shade",
        body: "You get advice on the food, drinks and habits that make the brighter shade fade sooner.",
      },
    ],
    comparisonHeading: "Whitening, cleaning or veneers?",
    comparisonTable: {
      columns: ["Compare", "Whitening", "Cleaning", "Veneers"],
      rows: [
        { label: "Good for", values: ["Teeth that have darkened overall", "Tartar and surface stains", "Deep stains, chips and gaps"] },
        { label: "Changes the tooth's own colour", values: ["Yes", "No, it removes what is on the surface", "No, it covers the front of the tooth"] },
        { label: "Enamel removed", values: ["None", "None", "A thin layer"] },
        { label: "How long it lasts", values: ["Not permanent; tea, coffee and tobacco shorten it", "Usually repeated every 6 months", "Often 10 to 15 years with good care"] },
        { label: "Cost at RedCity", values: ["After examination, in writing", cleaning, "After examination, in writing"] },
      ],
    },
    faqs: [
      {
        question: "How much does teeth whitening cost in Ludhiana?",
        answer: `It depends on the change of shade you want and how sensitive your teeth are. At RedCity Dental Care a check-up is ${checkup}, and whitening is then quoted in writing. If a cleaning (${cleaning}) would be enough, you'll be told.`,
      },
      {
        question: "Is teeth whitening safe for enamel?",
        answer:
          "When a dentist supervises it, the strength of the gel is controlled and your gums are protected. Strong kits bought online or used in salons can harm teeth and gums.",
      },
      {
        question: "Will whitening make my teeth sensitive?",
        answer:
          "It can, for a short time. Teeth may react to cold or sweet things and gums may feel sore. Tell Dr. Sahu if your teeth are already sensitive, so the plan can be changed.",
      },
      {
        question: "Will it whiten my crown or filling?",
        answer:
          "No. Whitening only works on natural teeth. Crowns, veneers, dentures and fillings keep their colour, so if they are at the front, talk about matching before you start.",
      },
      {
        question: "How long does the result last?",
        answer:
          "It varies with diet and habits. Most people keep their shade for months to a couple of years. Tea, coffee and tobacco shorten it.",
      },
      {
        question: "Why didn't a whitening toothpaste or kit work for me?",
        answer:
          "Some darkening comes from inside the tooth, or from an old filling or crown, and no surface product can change that. Finding the cause first saves you from paying for the wrong treatment.",
      },
    ],
    sources: ["nhsWhitening", "adaWhitening", "adaNaturalWhitening"],
  },
  {
    slug: "dentures-bridges",
    name: "Dentures & Bridges in Ludhiana",
    metaTitle: "Dentures & Bridges in Ludhiana by a Prosthodontist",
    shortName: "Dentures & Bridges",
    headline: "Dentures and bridges that fit comfortably and look natural.",
    metaDescription:
      "Dentures and bridges in Ludhiana with Dr. Arvind Sahu, MDS (Prosthodontics). Complete, partial and implant-held dentures and fixed bridges, compared.",
    intro:
      "Dentures and bridges replace missing teeth without an implant. A bridge is fixed to the teeth beside the gap. A denture replaces several teeth or all of them, and comes out for cleaning. Making both fit and look right is what a prosthodontist trains in.",
    forYou: {
      heading: "Which sounds like you?",
      points: [
        "You have lost one or a few teeth and want something that stays in",
        "Most or all of the teeth in one jaw are missing",
        "Your denture slips, clicks or leaves sore spots",
        "You would rather not have surgery",
      ],
      note: "If a denture is only loose, it may not need replacing. Sometimes it can be relined to fit your gums again, so bring it with you.",
    },
    options: {
      heading: "Four ways to replace teeth",
      items: [
        { title: "Bridge", body: "A false tooth held between crowns on the teeth beside the gap. It is fixed and stays in." },
        { title: "Partial denture", body: "Replaces several teeth in one jaw and clips on to the teeth you still have." },
        { title: "Complete denture", body: "Replaces all the teeth in the upper or lower jaw and rests on the gums." },
        { title: "Denture held by implants", body: "A full denture that clips on to 2 to 4 implants, so it doesn't slip when you eat or talk." },
      ],
    },
    comparisonHeading: "Bridge, partial or complete denture?",
    comparisonTable: {
      columns: ["Compare", "Bridge", "Partial denture", "Complete denture"],
      rows: [
        { label: "Replaces", values: ["One or a few teeth in a row", "Several teeth in one jaw", "All the teeth in a jaw"] },
        { label: "Fixed or removable", values: ["Fixed", "Removable", "Removable"] },
        { label: "What holds it", values: ["The teeth beside the gap, shaped for crowns", "Clasps on your remaining teeth", "Your gums, or implants"] },
        { label: "At night", values: ["Stays in", "Comes out", "Comes out"] },
        { label: "Time to make", values: ["About three visits over 2 to 3 weeks", "A few weeks", "A few weeks"] },
        { label: "Cost at RedCity", values: [`Priced per crown: from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth`, "After examination, in writing", "After examination, in writing"] },
      ],
    },
    whatToExpect: [
      {
        title: "Examination and impressions",
        body: "Dr. Sahu checks your gums, your bite and any remaining teeth, explains the choices, and takes moulds of your mouth.",
      },
      {
        title: "Made for your mouth",
        body: "The denture or bridge is made to match your bite, the shape of your face and the shade of your teeth. A denture may be tried in your mouth before it is finished.",
      },
      {
        title: "Fitting and adjusting",
        body: "The fit is checked and refined. Sore spots in the first few weeks are normal and are eased at follow-up visits.",
      },
    ],
    faqs: [
      {
        question: "How much do dentures cost in Ludhiana?",
        answer: `It depends on whether you need a full or partial denture, and on the material. At RedCity Dental Care a check-up is ${checkup}, and the denture is then quoted in writing before anything starts. Bridges are priced per crown, from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth.`,
      },
      {
        question: "Should I get a denture, a bridge or an implant?",
        answer:
          "It depends on how many teeth are missing, how healthy the teeth beside the gap are, your bone and your budget. Dr. Sahu plans all three, so you hear the case for each.",
      },
      {
        question: "How long do new dentures take?",
        answer:
          "Usually a few weeks from the impressions to the fitting, and then a few more weeks to get used to eating and speaking with them. Start with soft food, cut into small pieces.",
      },
      {
        question: "Can I sleep with my dentures in?",
        answer:
          "It is better not to, unless your dentist advises it. Taking them out at night rests your gums and lowers the risk of infection. Keep them in water so they don't dry out.",
      },
      {
        question: "Will dentures look natural?",
        answer:
          "The shade and shape are matched to your face and to any teeth you still have. An old photo that shows your own teeth helps, and you can ask for changes before the denture is finished.",
      },
      {
        question: "How long do bridges and dentures last?",
        answer:
          "Often many years, if they are kept clean. A bridge depends on the health of the teeth that hold it. A denture can become loose as the gums and bone change shape, so both are looked at during check-ups.",
      },
    ],
    sources: ["nhsDentures", "ohfDentureCare", "ccBridges"],
  },
  {
    slug: "full-mouth-rehabilitation",
    name: "Full Mouth Rehabilitation in Ludhiana",
    metaTitle: "Full Mouth Rehabilitation in Ludhiana",
    shortName: "Full Mouth Rehabilitation",
    headline: "One plan to rebuild your whole mouth, in stages you can follow.",
    metaDescription:
      "Full mouth rehabilitation in Ludhiana by Dr. Arvind Sahu, MDS (Prosthodontics): one staged plan for many worn, broken or missing teeth.",
    intro:
      "Full mouth rehabilitation means restoring most or all of the teeth in both jaws with one coordinated plan, instead of fixing one tooth at a time. It is used when teeth are badly worn, broken, decayed or missing across the mouth, and it usually combines several treatments: crowns, bridges, implants, dentures, root canals and gum care. Planning the bite as a whole is the core of prosthodontics, Dr. Sahu's postgraduate specialty.",
    forYou: {
      heading: "Could this be right for you?",
      points: [
        "Many teeth are worn down, for example from grinding or acid erosion, and your bite feels short",
        "Several teeth are broken, heavily filled or missing in both jaws",
        "Your current dentures or bridges no longer fit or function well",
        "Chewing is uncomfortable, or your jaw muscles ache",
        "You want to understand every option before committing to treatment",
      ],
      note: "Only an examination with X-rays can confirm whether you need a full plan or a few targeted treatments.",
    },
    parts: {
      heading: "How a full mouth plan usually runs",
      items: [
        {
          title: "Examination and records",
          body: "A full check of teeth, gums, jaw joints and bite, with X-rays, photographs and models of your teeth.",
        },
        {
          title: "Treatment plan and estimate",
          body: "A written plan with the stages, options at each stage and the cost, explained before anything starts.",
        },
        {
          title: "Make the mouth healthy",
          body: "Gum treatment, fillings, root canals or extractions come first, so the final work is built on a stable base.",
        },
        {
          title: "Test the new bite",
          body: "Where the bite height or shape is changing, temporary crowns or a trial appliance let you try it before the final work is made.",
        },
        {
          title: "Final restorations",
          body: "Crowns, bridges, implants or dentures are completed in planned sections, usually one jaw or one side at a time.",
        },
        {
          title: "Maintenance",
          body: "Regular reviews and cleaning, and often a night guard, help protect the finished work.",
        },
      ],
    },
    whatToExpect: [],
    faqs: [
      {
        question: "What is full mouth rehabilitation?",
        answer:
          "It is a coordinated plan to restore most or all of the teeth in both jaws, combining treatments such as crowns, bridges, implants, dentures and root canals, with the bite planned as a whole.",
      },
      {
        question: "How long does full mouth rehabilitation take?",
        answer:
          "It depends on the treatments involved. A plan using crowns and bridges on your own teeth often runs over several weeks to a few months. Plans with implants take longer, because implants need time to heal into the bone before the final teeth are fitted. Your written plan gives your own timeline.",
      },
      {
        question: "How many visits will I need?",
        answer:
          "Several, spread across the stages: records and planning, preparation, trial of the new bite, and fitting the final work. The plan sets out how many visits each stage needs, which helps if you are travelling from outside Ludhiana or from abroad.",
      },
      {
        question: "How much does full mouth rehabilitation cost?",
        answer:
          "There is no single price, because each plan combines different treatments. The cost depends on how many teeth need crowns, whether implants are used, and the materials chosen. You receive an itemised written estimate after the examination, before any treatment begins.",
      },
      {
        question: "Is it done in one sitting?",
        answer:
          "No. It is done in planned stages so each step can be checked, and so you can get used to changes in your bite gradually.",
      },
    ],
    sources: ["ccProsthodontics", "ohfErosion", "ccBruxism"],
  },
  {
    slug: "emergency-dental-care",
    name: "Emergency Dentist in Ludhiana",
    metaTitle: `Emergency Dentist in Ludhiana: Call ${business.telephoneShort}`,
    shortName: "Emergency Care",
    headline: "Severe pain or a broken tooth? Call us first.",
    metaDescription: `Toothache, swelling, or a broken or knocked-out tooth in Ludhiana? Call ${business.telephoneShort}, open Sundays too. What to do first, and when to go to hospital.`,
    intro:
      "For severe toothache, swelling, or a broken or knocked-out tooth, call us before you set out. We tell you what to do straight away, and acting quickly can decide whether a tooth is saved.",
    order: ["options", "steps", "compare"],
    options: {
      eyebrow: "Where to go",
      heading: "Hospital, clinic or appointment?",
      items: [
        {
          title: "Go to a hospital emergency department",
          body: "Swelling that makes it hard to breathe, swallow or speak. Swelling around the eye or down the neck. Heavy bleeding, a head injury, or a jaw that may be broken.",
        },
        {
          title: "Call the clinic straight away",
          body: "A knocked-out adult tooth. Swelling or fever with tooth pain. Pain that painkillers don't ease. Bleeding after an extraction that hasn't stopped after 15 minutes of firm pressure.",
        },
        {
          title: "Book within a day or two",
          body: "A chipped tooth that doesn't hurt. A filling or crown that has come out. A broken denture. A milder ache that has lasted more than two days.",
        },
      ],
    },
    whatToExpect: [
      {
        title: "Call ahead",
        body: "Say what happened and when. You are told what to do on the way, and the clinic gets ready for you.",
      },
      {
        title: "Ease the pain first",
        body: "Pain relief and controlling the problem come first. Then the tooth is examined, with an X-ray if it is needed.",
      },
      {
        title: "Fix it, or plan it",
        body: "Some problems are sorted out at that visit. Others are made comfortable first and finished later, once you have seen the plan and the cost.",
      },
    ],
    faqs: [
      {
        question: "What should I do if a tooth gets knocked out?",
        answer:
          "Hold it by the white crown, never the root. If it is dirty, rinse it gently in milk, without scrubbing. If it is an adult tooth, try to put it back in its socket and bite gently on a clean cloth. If you can't, keep it in milk. Reach a dentist within the hour if you can. Never put a baby tooth back in.",
      },
      {
        question: "Is a severe toothache an emergency?",
        answer:
          "Call the same day if the pain keeps you awake, or comes with swelling, fever or a bad taste, because these can mean an infection. If swelling makes it hard to breathe or swallow, go to a hospital emergency department.",
      },
      {
        question: "What if I break a tooth while eating?",
        answer:
          "Keep the pieces in milk, rinse your mouth with warm water, and call the clinic. A chip that doesn't hurt is still worth a look, because a crack can get deeper.",
      },
      {
        question: "My crown fell off. What should I do?",
        answer:
          "Keep it, and bring it with you. Don't fix it back with household glue. Chew on the other side and book a visit in the next day or two, or sooner if the tooth hurts.",
      },
      {
        question: "Is the clinic open for emergencies on Sundays?",
        answer: `Yes, on Sundays from ${hoursOn(0)}, and Monday to Saturday from ${hoursOn(1)}. Call ${business.telephoneShort} first. If it is outside these hours and you have spreading swelling, heavy bleeding or trouble breathing, go to a hospital emergency department.`,
      },
      {
        question: "What will an emergency visit cost?",
        answer: `A check-up is ${checkup}. What the treatment costs depends on what is found, and you are told before it starts.`,
      },
    ],
    sources: ["nhsKnockedOut", "nhsToothache", "nhsAbscess", "nhsBroken"],
  },
  {
    slug: "paediatric-dentistry",
    name: "Children's Dentistry in Ludhiana",
    metaTitle: "Children's Dentistry in Ludhiana: What to Do at Each Age",
    shortName: "Kids' Dentistry",
    headline: "Gentle dentistry that helps children feel at ease.",
    metaDescription: `Children's dentistry in Ludhiana: gentle first visits, check-ups (${checkup}), fillings and sealants. What to do at each age, and how to prepare your child.`,
    priceLine: `Check-up ${checkup} · any treatment is priced before it starts`,
    intro:
      "A child's early visits shape how they feel about dentists later. Ours are gentle and unhurried: check-ups, fillings and sealants at your child's pace, with you part of every decision.",
    whatToExpect: [
      {
        title: "A gentle first visit",
        body: "A look around, a short check-up, and time to get used to the chair and to Dr. Sahu. Small children can sit on your lap.",
      },
      {
        title: "Prevention first",
        body: "Brushing advice, fluoride when it is advised, and sealants on the back teeth help to stop cavities before they start.",
      },
      {
        title: "Treatment when it's needed",
        body: "If your child needs a filling or other treatment, it is explained to you first and done at your child's pace.",
      },
    ],
    comparisonHeading: "Your child's teeth, age by age",
    comparisonTable: {
      eyebrow: "What to do at each age",
      columns: ["Age", "At home", "At the dentist"],
      rows: [
        { label: "First tooth to 3 years", values: ["You brush, twice a day for about 2 minutes, with a smear of fluoride toothpaste.", "First visit within 6 months of the first tooth, or by the first birthday."] },
        { label: "3 to 6 years", values: ["Your child joins in and you supervise. Use a pea-sized amount of fluoride toothpaste. Spit, don't rinse.", "A check-up every 6 months, and fluoride if it is advised."] },
        { label: "6 to 7 years", values: ["The first adult back teeth come through behind the baby teeth. They are easy to miss with the brush.", "Ask whether sealants would help to protect them."] },
        { label: "7 years and over", values: ["Children can brush alone, but keep checking that they do it properly for 2 minutes.", "A check-up every 6 months. More adult back teeth come through between about 11 and 14."] },
      ],
    },
    faqs: [
      {
        question: "When should my child first see a dentist?",
        answer:
          "Within six months of the first tooth, or by the first birthday. Early visits are short and easy, and they catch problems while they are small.",
      },
      {
        question: "How much is a child's dental check-up?",
        answer: `A check-up is ${checkup}. If your child needs a filling or other treatment, you are told the cost before it starts.`,
      },
      {
        question: "How do I prepare my child for the visit?",
        answer:
          "Keep it simple and cheerful: say the dentist is going to count their teeth. Avoid words like \"pain\" or \"injection\", don't use the dentist as a threat, and choose a time of day when your child is usually rested.",
      },
      {
        question: "Are baby teeth worth treating if they fall out anyway?",
        answer:
          "Yes. Baby teeth hold the space for adult teeth and matter for eating and speech. Decay left alone can be painful and can affect the adult tooth growing underneath.",
      },
      {
        question: "What are dental sealants?",
        answer:
          "A thin coating on the grooves of the back teeth, where food and germs collect. It is quick to apply and needs no injection. Sealants are usually done once the adult back teeth start to come through, at about 6 or 7.",
      },
      {
        question: "My child knocked out a baby tooth. Should I put it back?",
        answer:
          "No. Putting a baby tooth back can damage the adult tooth growing underneath. Press gently with a clean cloth if it bleeds, and call the clinic. A knocked-out adult tooth is different: keep it in milk and come straight away.",
      },
    ],
    sources: ["nhsChildren", "nhsKnockedOut"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/**
 * Treatments from the Google Business Profile list without a page of their own,
 * explained in a sentence or two on /services.
 */
export interface MiniService {
  name: string;
  body: string;
}

export const moreServices: MiniService[] = [
  {
    name: "Routine Check-ups",
    body: "An examination finds decay, gum problems and worn fillings while they are small and simple to treat. Every six months suits most people.",
  },
  {
    name: "Oral Surgery",
    body: "Small surgical procedures in the mouth, such as taking out a root or a wisdom tooth that is stuck under the gum.",
  },
  {
    name: "Dental Bonding",
    body: "Tooth-coloured material is shaped on the tooth to repair a small chip, close a small gap or change its shape. It is often done in one visit.",
  },
  {
    name: "Teeth Reshaping",
    body: "A little enamel is smoothed from an uneven or rough edge. The change is small, and it often needs no numbing.",
  },
  {
    name: "Mouth Guards & Night Guards",
    body: "A guard made to fit your teeth protects them during sport, or from the wear and jaw ache that grinding at night can cause.",
  },
  {
    name: "Digital Dental X-rays",
    body: "An X-ray shows what an examination can't: decay between teeth, the roots, and the bone that holds them.",
  },
  {
    name: "Smile Makeover",
    body: "Several treatments, such as whitening, bonding, veneers or crowns, planned together to change how your smile looks.",
  },
];

/** Treatments shown under "Related treatments" on each treatment page. */
export const relatedServices: Record<string, string[]> = {
  "dental-implants": ["dentures-bridges", "crowns", "tooth-extraction"],
  "root-canal-treatment": ["crowns", "tooth-fillings", "tooth-extraction"],
  "tooth-fillings": ["root-canal-treatment", "crowns", "teeth-cleaning"],
  "tooth-extraction": ["dental-implants", "dentures-bridges", "root-canal-treatment"],
  "teeth-cleaning": ["laser-dentistry", "teeth-whitening", "tooth-fillings"],
  veneers: ["teeth-whitening", "crowns", "teeth-cleaning"],
  crowns: ["root-canal-treatment", "tooth-fillings", "dental-implants"],
  "laser-dentistry": ["teeth-cleaning", "tooth-extraction", "veneers"],
  "teeth-whitening": ["teeth-cleaning", "veneers", "crowns"],
  "dentures-bridges": ["dental-implants", "full-mouth-rehabilitation", "tooth-extraction"],
  "full-mouth-rehabilitation": ["dental-implants", "crowns", "dentures-bridges"],
  "emergency-dental-care": ["root-canal-treatment", "tooth-extraction", "tooth-fillings"],
  "paediatric-dentistry": ["tooth-fillings", "teeth-cleaning", "emergency-dental-care"],
};
