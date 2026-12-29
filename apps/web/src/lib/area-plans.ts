import type { PlanTableData } from "@/components/PlanTable";
import { business } from "./business";
import { hoursOn, type SiteLang } from "./hours";
import { formatRupees, implantFromFee, priceGuide, routineFees } from "./pricing";

/**
 * The part of each town page that no other town has: a visit plan for the
 * treatment people most often travel for, and questions that go with it. This
 * is what keeps the town pages from being copies of each other with the name
 * changed, so never paste one town's plan into another.
 *
 * Visit counts and healing times match the treatment pages and articles, and
 * the health pages in lib/article-meta.ts (NHS, Oral Health Foundation,
 * Cleveland Clinic). Prices come from pricing.ts. When a plan changes, change
 * it in all three languages.
 */
export interface AreaPlan {
  /** What this page answers, in one line: search descriptions and the hub cards. */
  summary: string;
  eyebrow: string;
  heading: string;
  /** The answer in two or three sentences, before the table. */
  lead: string;
  table: PlanTableData;
  link: { href: string; label: string };
  faqs: { question: string; answer: string }[];
}

const phone = business.telephoneShort;
const checkup = formatRupees(routineFees.checkup);
const fourCheckups = formatRupees(routineFees.checkup * 4);
const cleaning = formatRupees(routineFees.cleaning);
const implant = formatRupees(implantFromFee);
const crown = (item: string) => formatRupees(priceGuide.find((p) => p.item === item)?.price ?? 0);
const pfm = crown("PFM crown");
const zirconia = crown("Zirconia crown");
/** Opening hours in words, from lib/hours.ts. */
const sunday = (lang: SiteLang) => hoursOn(0, lang);
const weekday = (lang: SiteLang) => hoursOn(1, lang);

/* ---------------------------------------------------------------- English */

const EN: Record<string, AreaPlan> = {
  ludhiana: {
    summary: "Dentist in South Model Gram, Ludhiana, open on Sundays too.",
    eyebrow: "Toothache or a broken tooth",
    heading: "Tooth pain in Ludhiana: what to do today",
    lead: `If you have trouble breathing or swallowing, bleeding that won't stop, or an injury to the face or jaw, go to a hospital emergency department first. For anything below, call ${phone} while the clinic is open and say what happened, so you know what to do on the way.`,
    table: {
      caption: "First steps for common dental problems, and how soon to be seen",
      columns: ["What happened", "Do this first", "How soon to be seen"],
      rows: [
        ["An adult tooth is knocked out", "Hold it by the white crown, never the root. Rinse it for a few seconds in milk, then keep it in milk.", "Within the hour"],
        ["Swelling or fever with tooth pain", "Don't put anything hot on the swelling. Call the clinic.", "The same day"],
        ["Pain that keeps you awake", "Take your usual painkiller as the packet says. Never put an aspirin tablet on the gum.", "The same day or the next morning"],
        ["A broken tooth, or a cap that fell off", "Keep the pieces or the cap and bring them. Rinse with warm water.", "In a day or two, sooner if it hurts"],
        ["Gums that bleed when you brush", "Keep brushing gently, twice a day.", "Book a check-up. It isn't an emergency."],
      ],
      note: "This is general first aid. Treatment is advised only after an examination.",
    },
    link: { href: "/blog/dental-emergency-first-aid", label: "Full first-aid guide" },
    faqs: [
      {
        question: "Is there a dentist open on Sunday in Ludhiana?",
        answer: `RedCity Dental Care in South Model Gram is open on Sundays from ${sunday("en")}, and Monday to Saturday from ${weekday("en")}. Call ${phone} before you set out, especially on a public holiday.`,
      },
      {
        question: "What should I do if a tooth breaks at night?",
        answer:
          "Keep any pieces, rinse with warm water and take your usual painkiller as the packet says. Don't chew on that side, and call when the clinic opens. If your face is swelling, or you have trouble breathing or swallowing, don't wait for the morning: go to a hospital emergency department.",
      },
      {
        question: "Which parts of Ludhiana do patients come from?",
        answer:
          "The clinic is in South Model Gram, next to South Model Town. Patients also come from Model Town, Dugri, Sarabha Nagar, Civil Lines and along Pakhowal Road. The Google Maps link on this page gives the route from where you are.",
      },
    ],
  },

  jagraon: {
    summary: "A root canal and cap from Jagraon: what happens at each visit, and what it costs.",
    eyebrow: "Root canal and cap",
    heading: "A root canal and cap from Jagraon, planned around work",
    lead: "Some root canals are finished in one visit and some need two. A back tooth then usually needs a crown (cap). Plan for four or five visits over about a month, or fewer if the root canal can start on the day of the examination.",
    table: {
      caption: "The visits for a root canal and a crown, and how to fit them around work",
      columns: ["Visit", "What happens", "Fitting it around work"],
      rows: [
        ["1. Examination", "The tooth is checked, with an X-ray if it is needed. Not every toothache needs a root canal.", "When you call, ask whether treatment can start on the same day."],
        ["2. Root canal", "The inside of the tooth is cleaned and sealed under local anaesthesia, in one visit or two.", "Eat before you come. Your mouth stays numb for 2 to 4 hours afterwards."],
        ["3. Crown preparation", "About 10 to 14 days later, the tooth is shaped and impressions are taken.", "Chew on the other side until the crown is on."],
        ["4. Crown fitting", "Usually 7 to 14 days after the impressions, the crown is checked for fit and bite, then cemented.", "Ask for the first or last slot of the day."],
      ],
    },
    link: { href: "/services/root-canal-treatment", label: "When a root canal is needed, and when it isn't" },
    faqs: [
      {
        question: "Can a root canal be finished in one trip from Jagraon?",
        answer:
          "Sometimes. A tooth without spreading infection can often be completed in one visit. If there is an abscess or swelling, medicine is usually left inside the tooth for 7 to 10 days and the treatment is finished at a second visit. The crown is a separate step.",
      },
      {
        question: "Can I go back to work after a root canal?",
        answer:
          "Most people can, the same day or the next. Wait until the numbness has gone before you eat, and expect the tooth to feel tender for a few days. Call the clinic if the pain gets worse after three days or a swelling appears.",
      },
      {
        question: "Can I skip the cap to save a trip?",
        answer: `For a back tooth, usually not. After a root canal the tooth is more brittle and can crack when you chew, and a badly cracked tooth may have to come out. Crowns start from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth.`,
      },
    ],
  },

  "mullanpur-dakha": {
    summary: "Family dental check-ups from Mullanpur Dakha in one trip: who needs what, and how often.",
    eyebrow: "Family check-ups",
    heading: "One trip for the whole family: who needs what",
    lead: `A check-up is ${checkup} each, so four people pay ${fourCheckups}. Book back to back and everyone is seen in one trip from Mullanpur Dakha. Anything more is explained and priced in writing before it is done.`,
    table: {
      caption: "What a dental check-up covers at each age, and how often to come",
      columns: ["Who", "What is checked", "How often"],
      rows: [
        ["Babies and toddlers", "A short, gentle look at the first teeth, and how to brush them.", "First visit within 6 months of the first tooth, or by the first birthday."],
        ["School-age children", "Decay, new adult teeth coming through, and whether sealants would help the back teeth.", "Every 6 months"],
        ["Adults", `Teeth, gums, old fillings and caps. Cleaning is ${cleaning} if tartar has built up.`, "Every 6 months for most people"],
        ["Grandparents", "Dentures, loose or missing teeth, gums, and any sore patches in the mouth.", "Every 6 months, sooner if a denture rubs or slips"],
      ],
    },
    link: { href: "/services/paediatric-dentistry", label: "What happens at a child's visit" },
    faqs: [
      {
        question: "What does a check-up for the whole family cost?",
        answer: `${checkup} per person, so ${fourCheckups} for four people. A cleaning is ${cleaning} per person if it is needed. Fillings and other treatment are priced after the examination, and you get the cost in writing before anything starts.`,
      },
      {
        question: "When should my child see a dentist for the first time?",
        answer:
          "Within six months of the first tooth, or by the first birthday. The first visit is short: a look at the teeth, advice on brushing, and time for your child to get used to the chair.",
      },
      {
        question: "How do I book several people together?",
        answer: `Call ${phone}, say how many people are coming and their ages, and ask for back-to-back slots. The clinic is also open on Sundays from ${sunday("en")}, when school and most offices are closed.`,
      },
    ],
  },

  phillaur: {
    summary: "One missing tooth? Implant, bridge and denture compared for patients from Phillaur.",
    eyebrow: "One missing tooth",
    heading: "Implant, bridge or denture: which means fewer trips from Phillaur?",
    lead: "A bridge usually needs the fewest trips: about three, over two to three weeks. An implant takes several months because the bone has to heal, but it leaves the teeth beside the gap untouched. A partial denture needs no surgery and comes out for cleaning.",
    table: {
      caption: "Implant, bridge and partial denture compared for someone travelling from Phillaur",
      columns: ["Compare", "Implant", "Bridge", "Partial denture"],
      rows: [
        ["Trips to Ludhiana", "At least four, over several months", "About three, over 2 to 3 weeks", "A few short visits, over some weeks"],
        ["Longest wait", "3 to 4 months while the bone heals", "7 to 14 days while it is made", "A few weeks while it is made"],
        ["Teeth beside the gap", "Left as they are", "Shaped to hold the bridge", "Left as they are; clasps may rest on them"],
        ["Fixed or removable", "Fixed", "Fixed", "Removable"],
        ["Starting price", `From ${implant} per implant`, `Priced per crown: from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth`, "After examination, in writing"],
      ],
      note: "These are typical numbers of visits. Your written plan gives your own.",
    },
    link: { href: "/blog/dental-implants-vs-bridges", label: "Implant or bridge: the full comparison" },
    faqs: [
      {
        question: "Can the gap be filled in one trip from Phillaur?",
        answer:
          "Usually not. A bridge is made outside the mouth and takes 7 to 14 days, a partial denture takes a few weeks, and an implant needs 3 to 4 months of healing before its crown. What can be done in one trip is the examination, with a written plan and price for each option.",
      },
      {
        question: "What happens if I leave the gap?",
        answer:
          "It may not hurt at all at first. Over the years the teeth beside the gap can lean into it, the opposite tooth can move down or up, and the jawbone under the gap shrinks, which can make an implant harder later. If you decide to wait, have the gap looked at when you come for check-ups.",
      },
      {
        question: "Can photos show which option suits me?",
        answer:
          "Photos show the gap and the teeth beside it, which is enough to talk about the options before you travel. Your gums, bone and bite have to be examined at the clinic, so the plan and the price come after the check-up.",
      },
    ],
  },

  moga: {
    summary: "A dental implant from Moga, visit by visit: at least four trips, 3 to 4 months of healing.",
    eyebrow: "Implants, visit by visit",
    heading: "A dental implant from Moga: what happens at each visit",
    lead: "Plan for at least four visits over several months. The bone needs about 3 to 4 months to heal around the implant before the crown goes on, so most of the time is spent healing at home in Moga, not travelling.",
    table: {
      caption: "The visits for one dental implant, and how to plan them from Moga",
      columns: ["Stage", "What happens", "Planning it from Moga"],
      rows: [
        ["1. Examination", "Dr. Sahu checks your teeth, gums and bone, with an X-ray if it is needed.", "Ask for the cost and the list of visits in writing before you leave."],
        ["2. Implant placement", "The implant is placed in the jaw under local anaesthesia.", "Keep the next day light, and plan soft food for a few days."],
        ["Healing at home", "The bone joins to the implant, usually over 3 to 4 months. Bone grafting adds time.", "No travel unless a healing check is advised. Message the clinic if something worries you."],
        ["3. Crown impressions", "Impressions are taken so the crown matches your bite and tooth colour.", "Book this once Dr. Sahu confirms the implant has healed."],
        ["4. Crown fitting", "The crown is fitted and your bite is adjusted.", "Usually 7 to 14 days after the impressions."],
        ["Every 6 months", "A check-up of the implant, your gums and your other teeth.", "Needed to keep the implant warranty valid."],
      ],
    },
    link: { href: "/services/dental-implants", label: "How implants work, and what changes the cost" },
    faqs: [
      {
        question: "How many trips from Moga does one implant need?",
        answer:
          "Usually at least four: the examination with a written plan, the implant placement, impressions for the crown, and the crown fitting. The longest gap is the 3 to 4 months of healing between placement and the crown. Your written plan gives your own dates.",
      },
      {
        question: "What if I have a problem between visits?",
        answer: `Call or WhatsApp the clinic on ${phone} first. If swelling is spreading, you have a fever, or bleeding won't stop, don't wait to travel: go to the nearest dentist or hospital in Moga, and tell us afterwards.`,
      },
      {
        question: "Does the implant warranty still count if I live in Moga?",
        answer:
          "Yes. Your implant carries a 5-year, 10-year or lifetime warranty, depending on the implant option. To keep it valid you need a check-up at the clinic every 6 months, so add two visits a year to your plan.",
      },
    ],
  },

  malerkotla: {
    summary: "New or loose dentures? The visits from Malerkotla, step by step.",
    eyebrow: "Dentures, visit by visit",
    heading: "New dentures from Malerkotla: what happens at each visit",
    lead: "New dentures usually take a few weeks, and each step is checked in your mouth before the next. If your old denture is only loose it may not need replacing: sometimes it can be relined, so bring it to the first visit.",
    table: {
      caption: "The visits for new dentures, and what helps at each one",
      columns: ["Visit", "What happens", "What helps"],
      rows: [
        ["1. Examination", "Dr. Sahu checks your gums, any remaining teeth and your old denture, and explains the choices.", "Bring the old denture, past X-rays and a list of your medicines."],
        ["2. Impressions", "Moulds of your mouth are taken, and the way your jaws meet is recorded.", "An old photo that shows your own teeth helps to match their shape."],
        ["3. Trial", "Where this step is needed, you see and try the teeth before the denture is finished.", "Bring someone whose opinion you trust. Changes are easiest now."],
        ["4. Fitting", "The denture is fitted, and you learn to put it in, take it out and clean it.", "Start with soft food, cut into small pieces."],
        ["5. Adjustments", "Sore spots are eased. This is normal in the first few weeks.", "Wear the denture that day, so the sore spot can be seen."],
      ],
    },
    link: { href: "/services/dentures-bridges", label: "Dentures and bridges at RedCity" },
    faqs: [
      {
        question: "My denture is loose. Do I need a new one?",
        answer:
          "Not always. Gums and bone shrink over the years, so a denture that once fitted well can start to slip. It may only need relining, which means reshaping the inside to fit your gums again. If it is worn or broken a new one may be better, and 2 to 4 implants can hold a lower denture in place.",
      },
      {
        question: "How long do new dentures take?",
        answer:
          "Usually a few weeks from the impressions to the fitting, and then a few more weeks to get used to eating and speaking with them.",
      },
      {
        question: "Can an older parent make fewer trips from Malerkotla?",
        answer:
          "Tell the clinic when you call. Sending photos on WhatsApp first, and bringing the old denture, reports and medicine list to the first visit, can save a trip. The steps that have to be checked in the mouth still need a visit each.",
      },
    ],
  },
};

/* --------------------------------------------------------------- Punjabi */

const PA: Record<string, AreaPlan> = {
  ludhiana: {
    summary: "ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ, ਲੁਧਿਆਣਾ ਵਿੱਚ ਦੰਦਾਂ ਦਾ ਕਲੀਨਿਕ, ਐਤਵਾਰ ਨੂੰ ਵੀ ਖੁੱਲ੍ਹਾ।",
    eyebrow: "ਦੰਦ ਦਰਦ ਜਾਂ ਟੁੱਟਿਆ ਦੰਦ",
    heading: "ਲੁਧਿਆਣਾ ਵਿੱਚ ਦੰਦ ਦਰਦ: ਅੱਜ ਕੀ ਕਰੀਏ",
    lead: `ਜੇ ਸਾਹ ਲੈਣ ਜਾਂ ਨਿਗਲਣ ਵਿੱਚ ਔਖ ਹੈ, ਖ਼ੂਨ ਬੰਦ ਨਹੀਂ ਹੋ ਰਿਹਾ, ਜਾਂ ਚਿਹਰੇ ਜਾਂ ਜਬਾੜੇ ਉੱਤੇ ਸੱਟ ਲੱਗੀ ਹੈ, ਤਾਂ ਪਹਿਲਾਂ ਹਸਪਤਾਲ ਦੀ ਐਮਰਜੈਂਸੀ ਜਾਓ। ਹੇਠਾਂ ਦਿੱਤੀ ਕਿਸੇ ਵੀ ਤਕਲੀਫ਼ ਲਈ, ਕਲੀਨਿਕ ਖੁੱਲ੍ਹਾ ਹੋਣ ਸਮੇਂ ${phone} ਉੱਤੇ ਕਾਲ ਕਰੋ ਅਤੇ ਦੱਸੋ ਕਿ ਕੀ ਹੋਇਆ, ਤਾਂ ਜੋ ਤੁਹਾਨੂੰ ਪਤਾ ਹੋਵੇ ਕਿ ਰਸਤੇ ਵਿੱਚ ਕੀ ਕਰਨਾ ਹੈ।`,
    table: {
      caption: "ਦੰਦਾਂ ਦੀਆਂ ਆਮ ਤਕਲੀਫ਼ਾਂ ਲਈ ਪਹਿਲੇ ਕਦਮ, ਅਤੇ ਕਿੰਨੀ ਜਲਦੀ ਡਾਕਟਰ ਨੂੰ ਦਿਖਾਉਣਾ ਹੈ",
      columns: ["ਕੀ ਹੋਇਆ", "ਪਹਿਲਾਂ ਇਹ ਕਰੋ", "ਕਿੰਨੀ ਜਲਦੀ ਦਿਖਾਉਣਾ ਹੈ"],
      rows: [
        ["ਪੱਕਾ ਦੰਦ ਨਿਕਲ ਗਿਆ", "ਦੰਦ ਨੂੰ ਚਿੱਟੇ ਹਿੱਸੇ ਤੋਂ ਫੜੋ, ਜੜ੍ਹ ਤੋਂ ਕਦੇ ਨਹੀਂ। ਕੁਝ ਸਕਿੰਟ ਦੁੱਧ ਨਾਲ ਧੋਵੋ, ਫਿਰ ਦੁੱਧ ਵਿੱਚ ਹੀ ਰੱਖੋ।", "ਇੱਕ ਘੰਟੇ ਦੇ ਅੰਦਰ"],
        ["ਦੰਦ ਦਰਦ ਨਾਲ ਸੋਜ ਜਾਂ ਬੁਖ਼ਾਰ", "ਸੋਜ ਉੱਤੇ ਕੁਝ ਵੀ ਗਰਮ ਨਾ ਲਗਾਓ। ਕਲੀਨਿਕ ਕਾਲ ਕਰੋ।", "ਉਸੇ ਦਿਨ"],
        ["ਦਰਦ ਜੋ ਸੌਣ ਨਾ ਦੇਵੇ", "ਆਪਣੀ ਆਮ ਦਰਦ ਦੀ ਦਵਾਈ ਪੈਕਟ ਉੱਤੇ ਲਿਖੇ ਮੁਤਾਬਕ ਲਓ। ਐਸਪਰੀਨ ਦੀ ਗੋਲੀ ਮਸੂੜੇ ਉੱਤੇ ਕਦੇ ਨਾ ਰੱਖੋ।", "ਉਸੇ ਦਿਨ ਜਾਂ ਅਗਲੀ ਸਵੇਰ"],
        ["ਟੁੱਟਿਆ ਦੰਦ, ਜਾਂ ਨਿਕਲੀ ਹੋਈ ਕੈਪ", "ਟੁਕੜੇ ਜਾਂ ਕੈਪ ਸਾਂਭ ਕੇ ਨਾਲ ਲਿਆਓ। ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਕੁਰਲੀ ਕਰੋ।", "ਇੱਕ-ਦੋ ਦਿਨ ਵਿੱਚ, ਦਰਦ ਹੋਵੇ ਤਾਂ ਪਹਿਲਾਂ"],
        ["ਬੁਰਸ਼ ਕਰਦੇ ਸਮੇਂ ਮਸੂੜਿਆਂ ਤੋਂ ਖ਼ੂਨ", "ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ ਹੌਲੀ-ਹੌਲੀ ਬੁਰਸ਼ ਕਰਦੇ ਰਹੋ।", "ਜਾਂਚ ਦਾ ਸਮਾਂ ਲਓ। ਇਹ ਐਮਰਜੈਂਸੀ ਨਹੀਂ ਹੈ।"],
      ],
      note: "ਇਹ ਆਮ ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਹੈ। ਇਲਾਜ ਦੀ ਸਲਾਹ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਹੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।",
    },
    link: { href: "/blog/dental-emergency-first-aid", label: "ਮੁੱਢਲੀ ਸਹਾਇਤਾ ਦੀ ਪੂਰੀ ਗਾਈਡ (ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ)" },
    faqs: [
      {
        question: "ਕੀ ਲੁਧਿਆਣਾ ਵਿੱਚ ਐਤਵਾਰ ਨੂੰ ਦੰਦਾਂ ਦਾ ਡਾਕਟਰ ਮਿਲਦਾ ਹੈ?",
        answer: `ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ ਵਾਲਾ RedCity Dental Care ਐਤਵਾਰ ${sunday("pa")} ਤੱਕ, ਅਤੇ ਸੋਮਵਾਰ ਤੋਂ ਸ਼ਨੀਵਾਰ ${weekday("pa")} ਤੱਕ ਖੁੱਲ੍ਹਾ ਰਹਿੰਦਾ ਹੈ। ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ${phone} ਉੱਤੇ ਕਾਲ ਕਰੋ, ਖ਼ਾਸ ਕਰਕੇ ਸਰਕਾਰੀ ਛੁੱਟੀ ਵਾਲੇ ਦਿਨ।`,
      },
      {
        question: "ਜੇ ਰਾਤ ਨੂੰ ਦੰਦ ਟੁੱਟ ਜਾਵੇ ਤਾਂ ਕੀ ਕਰੀਏ?",
        answer:
          "ਟੁਕੜੇ ਸਾਂਭ ਲਓ, ਕੋਸੇ ਪਾਣੀ ਨਾਲ ਕੁਰਲੀ ਕਰੋ ਅਤੇ ਆਪਣੀ ਆਮ ਦਰਦ ਦੀ ਦਵਾਈ ਪੈਕਟ ਉੱਤੇ ਲਿਖੇ ਮੁਤਾਬਕ ਲਓ। ਉਸ ਪਾਸੇ ਨਾ ਚਬਾਓ, ਅਤੇ ਕਲੀਨਿਕ ਖੁੱਲ੍ਹਣ ਉੱਤੇ ਕਾਲ ਕਰੋ। ਜੇ ਚਿਹਰਾ ਸੁੱਜ ਰਿਹਾ ਹੈ, ਜਾਂ ਸਾਹ ਲੈਣ ਜਾਂ ਨਿਗਲਣ ਵਿੱਚ ਔਖ ਹੈ, ਤਾਂ ਸਵੇਰ ਦੀ ਉਡੀਕ ਨਾ ਕਰੋ: ਹਸਪਤਾਲ ਦੀ ਐਮਰਜੈਂਸੀ ਜਾਓ।",
      },
      {
        question: "ਲੁਧਿਆਣਾ ਦੇ ਕਿਹੜੇ ਇਲਾਕਿਆਂ ਤੋਂ ਮਰੀਜ਼ ਆਉਂਦੇ ਹਨ?",
        answer:
          "ਕਲੀਨਿਕ ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ ਵਿੱਚ ਹੈ, ਸਾਊਥ ਮਾਡਲ ਟਾਊਨ ਦੇ ਨਾਲ। ਮਰੀਜ਼ ਮਾਡਲ ਟਾਊਨ, ਦੁੱਗਰੀ, ਸਰਾਭਾ ਨਗਰ, ਸਿਵਲ ਲਾਈਨਜ਼ ਅਤੇ ਪੱਖੋਵਾਲ ਰੋਡ ਤੋਂ ਵੀ ਆਉਂਦੇ ਹਨ। ਇਸ ਪੰਨੇ ਉੱਤੇ ਦਿੱਤਾ Google Maps ਲਿੰਕ ਤੁਹਾਡੀ ਥਾਂ ਤੋਂ ਰਸਤਾ ਦਿਖਾਉਂਦਾ ਹੈ।",
      },
    ],
  },

  jagraon: {
    summary: "ਜਗਰਾਉਂ ਤੋਂ ਰੂਟ ਕੈਨਾਲ ਅਤੇ ਕੈਪ: ਹਰ ਮੁਲਾਕਾਤ ਵਿੱਚ ਕੀ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਕਿੰਨਾ ਖ਼ਰਚਾ ਹੈ।",
    eyebrow: "ਰੂਟ ਕੈਨਾਲ ਅਤੇ ਕੈਪ",
    heading: "ਜਗਰਾਉਂ ਤੋਂ ਰੂਟ ਕੈਨਾਲ ਅਤੇ ਕੈਪ, ਕੰਮ ਦੇ ਹਿਸਾਬ ਨਾਲ",
    lead: "ਕਈ ਰੂਟ ਕੈਨਾਲ ਇੱਕੋ ਮੁਲਾਕਾਤ ਵਿੱਚ ਪੂਰੇ ਹੋ ਜਾਂਦੇ ਹਨ ਅਤੇ ਕਈਆਂ ਲਈ ਦੋ ਲੱਗਦੀਆਂ ਹਨ। ਉਸ ਤੋਂ ਬਾਅਦ ਪਿਛਲੇ ਦੰਦ ਉੱਤੇ ਆਮ ਤੌਰ ਉੱਤੇ ਕ੍ਰਾਊਨ (ਕੈਪ) ਲੱਗਦਾ ਹੈ। ਲਗਭਗ ਇੱਕ ਮਹੀਨੇ ਵਿੱਚ ਚਾਰ ਜਾਂ ਪੰਜ ਮੁਲਾਕਾਤਾਂ ਦੀ ਯੋਜਨਾ ਬਣਾਓ; ਜੇ ਜਾਂਚ ਵਾਲੇ ਦਿਨ ਹੀ ਇਲਾਜ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇ ਤਾਂ ਘੱਟ ਲੱਗਣਗੀਆਂ।",
    table: {
      caption: "ਰੂਟ ਕੈਨਾਲ ਅਤੇ ਕ੍ਰਾਊਨ ਲਈ ਮੁਲਾਕਾਤਾਂ, ਅਤੇ ਕੰਮ ਦੇ ਨਾਲ ਕਿਵੇਂ ਮੇਲ ਬਿਠਾਈਏ",
      columns: ["ਮੁਲਾਕਾਤ", "ਕੀ ਹੁੰਦਾ ਹੈ", "ਕੰਮ ਦੇ ਨਾਲ ਮੇਲ"],
      rows: [
        ["1. ਜਾਂਚ", "ਦੰਦ ਦੇਖਿਆ ਜਾਂਦਾ ਹੈ, ਲੋੜ ਹੋਵੇ ਤਾਂ X-ray ਨਾਲ। ਹਰ ਦੰਦ ਦਰਦ ਲਈ ਰੂਟ ਕੈਨਾਲ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ।", "ਕਾਲ ਕਰਦੇ ਸਮੇਂ ਪੁੱਛੋ ਕਿ ਕੀ ਇਲਾਜ ਉਸੇ ਦਿਨ ਸ਼ੁਰੂ ਹੋ ਸਕਦਾ ਹੈ।"],
        ["2. ਰੂਟ ਕੈਨਾਲ", "ਦੰਦ ਸੁੰਨ ਕਰਕੇ ਉਸਦੇ ਅੰਦਰ ਦੀ ਸਫ਼ਾਈ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਸੀਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਇੱਕ ਜਾਂ ਦੋ ਮੁਲਾਕਾਤਾਂ ਵਿੱਚ।", "ਖਾਣਾ ਖਾ ਕੇ ਆਓ। ਬਾਅਦ ਵਿੱਚ ਮੂੰਹ 2 ਤੋਂ 4 ਘੰਟੇ ਸੁੰਨ ਰਹਿੰਦਾ ਹੈ।"],
        ["3. ਕ੍ਰਾਊਨ ਦੀ ਤਿਆਰੀ", "ਲਗਭਗ 10 ਤੋਂ 14 ਦਿਨ ਬਾਅਦ ਦੰਦ ਨੂੰ ਆਕਾਰ ਦੇ ਕੇ ਮਾਪ ਲਿਆ ਜਾਂਦਾ ਹੈ।", "ਕ੍ਰਾਊਨ ਲੱਗਣ ਤੱਕ ਦੂਜੇ ਪਾਸੇ ਨਾਲ ਚਬਾਓ।"],
        ["4. ਕ੍ਰਾਊਨ ਲਗਾਉਣਾ", "ਮਾਪ ਤੋਂ ਆਮ ਤੌਰ ਉੱਤੇ 7 ਤੋਂ 14 ਦਿਨ ਬਾਅਦ ਕ੍ਰਾਊਨ ਦੀ ਫਿਟਿੰਗ ਅਤੇ ਚੱਬ ਦੇਖ ਕੇ ਪੱਕਾ ਲਗਾਇਆ ਜਾਂਦਾ ਹੈ।", "ਦਿਨ ਦੀ ਪਹਿਲੀ ਜਾਂ ਆਖ਼ਰੀ ਮੁਲਾਕਾਤ ਮੰਗੋ।"],
      ],
    },
    link: { href: "/pa/services/root-canal-treatment", label: "ਰੂਟ ਕੈਨਾਲ ਦੀ ਲੋੜ ਕਦੋਂ ਹੈ, ਕਦੋਂ ਨਹੀਂ" },
    faqs: [
      {
        question: "ਕੀ ਜਗਰਾਉਂ ਤੋਂ ਇੱਕੋ ਗੇੜੇ ਵਿੱਚ ਰੂਟ ਕੈਨਾਲ ਪੂਰਾ ਹੋ ਸਕਦਾ ਹੈ?",
        answer:
          "ਕਈ ਵਾਰ। ਜੇ ਇਨਫੈਕਸ਼ਨ ਫੈਲੀ ਨਾ ਹੋਵੇ ਤਾਂ ਦੰਦ ਅਕਸਰ ਇੱਕੋ ਮੁਲਾਕਾਤ ਵਿੱਚ ਪੂਰਾ ਹੋ ਜਾਂਦਾ ਹੈ। ਜੇ ਪੀਕ ਜਾਂ ਸੋਜ ਹੈ, ਤਾਂ ਆਮ ਤੌਰ ਉੱਤੇ ਦੰਦ ਦੇ ਅੰਦਰ 7 ਤੋਂ 10 ਦਿਨ ਦਵਾਈ ਰੱਖੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਇਲਾਜ ਦੂਜੀ ਮੁਲਾਕਾਤ ਵਿੱਚ ਪੂਰਾ ਹੁੰਦਾ ਹੈ। ਕ੍ਰਾਊਨ ਵੱਖਰਾ ਕਦਮ ਹੈ।",
      },
      {
        question: "ਕੀ ਰੂਟ ਕੈਨਾਲ ਤੋਂ ਬਾਅਦ ਕੰਮ ਉੱਤੇ ਜਾ ਸਕਦੇ ਹਾਂ?",
        answer:
          "ਜ਼ਿਆਦਾਤਰ ਲੋਕ ਉਸੇ ਦਿਨ ਜਾਂ ਅਗਲੇ ਦਿਨ ਜਾ ਸਕਦੇ ਹਨ। ਸੁੰਨਪਣ ਜਾਣ ਤੱਕ ਕੁਝ ਨਾ ਖਾਓ, ਅਤੇ ਕੁਝ ਦਿਨ ਦੰਦ ਵਿੱਚ ਹਲਕਾ ਦਰਦ ਰਹਿ ਸਕਦਾ ਹੈ। ਜੇ ਤਿੰਨ ਦਿਨ ਬਾਅਦ ਦਰਦ ਵਧੇ ਜਾਂ ਸੋਜ ਆ ਜਾਵੇ ਤਾਂ ਕਲੀਨਿਕ ਕਾਲ ਕਰੋ।",
      },
      {
        question: "ਕੀ ਇੱਕ ਗੇੜਾ ਬਚਾਉਣ ਲਈ ਕੈਪ ਛੱਡੀ ਜਾ ਸਕਦੀ ਹੈ?",
        answer: `ਪਿਛਲੇ ਦੰਦ ਲਈ ਆਮ ਤੌਰ ਉੱਤੇ ਨਹੀਂ। ਰੂਟ ਕੈਨਾਲ ਤੋਂ ਬਾਅਦ ਦੰਦ ਕਮਜ਼ੋਰ ਹੋ ਜਾਂਦਾ ਹੈ ਅਤੇ ਚਬਾਉਂਦੇ ਸਮੇਂ ਟੁੱਟ ਸਕਦਾ ਹੈ, ਅਤੇ ਜ਼ਿਆਦਾ ਟੁੱਟਿਆ ਦੰਦ ਕਢਵਾਉਣਾ ਪੈ ਸਕਦਾ ਹੈ। ਕ੍ਰਾਊਨ ${pfm} (PFM) ਜਾਂ ${zirconia} (ਜ਼ਿਰਕੋਨੀਆ) ਪ੍ਰਤੀ ਦੰਦ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ।`,
      },
    ],
  },

  "mullanpur-dakha": {
    summary: "ਮੁੱਲਾਂਪੁਰ ਦਾਖਾ ਤੋਂ ਇੱਕੋ ਗੇੜੇ ਵਿੱਚ ਪੂਰੇ ਪਰਿਵਾਰ ਦੇ ਦੰਦਾਂ ਦੀ ਜਾਂਚ: ਕਿਸਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ।",
    eyebrow: "ਪਰਿਵਾਰ ਦੀ ਜਾਂਚ",
    heading: "ਪੂਰੇ ਪਰਿਵਾਰ ਲਈ ਇੱਕ ਗੇੜਾ: ਕਿਸਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ",
    lead: `ਜਾਂਚ ਦੀ ਫ਼ੀਸ ${checkup} ਪ੍ਰਤੀ ਵਿਅਕਤੀ ਹੈ, ਯਾਨੀ ਚਾਰ ਜੀਆਂ ਲਈ ${fourCheckups}। ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ ਸਮਾਂ ਬੁੱਕ ਕਰੋ ਤਾਂ ਮੁੱਲਾਂਪੁਰ ਦਾਖਾ ਤੋਂ ਇੱਕੋ ਗੇੜੇ ਵਿੱਚ ਸਭ ਦੀ ਜਾਂਚ ਹੋ ਜਾਂਦੀ ਹੈ। ਇਸ ਤੋਂ ਵੱਧ ਜੋ ਵੀ ਕਰਨਾ ਹੋਵੇ, ਉਹ ਪਹਿਲਾਂ ਸਮਝਾਇਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਖ਼ਰਚਾ ਲਿਖ ਕੇ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।`,
    table: {
      caption: "ਹਰ ਉਮਰ ਵਿੱਚ ਦੰਦਾਂ ਦੀ ਜਾਂਚ ਵਿੱਚ ਕੀ ਦੇਖਿਆ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਕਿੰਨੀ ਵਾਰ ਆਉਣਾ ਹੈ",
      columns: ["ਕੌਣ", "ਕੀ ਦੇਖਿਆ ਜਾਂਦਾ ਹੈ", "ਕਿੰਨੀ ਵਾਰ"],
      rows: [
        ["ਛੋਟੇ ਬੱਚੇ", "ਪਹਿਲੇ ਦੰਦਾਂ ਉੱਤੇ ਇੱਕ ਨਜ਼ਰ, ਪਿਆਰ ਨਾਲ, ਅਤੇ ਬੁਰਸ਼ ਕਰਨ ਦਾ ਤਰੀਕਾ।", "ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਪਹਿਲਾ ਦੰਦ ਆਉਣ ਤੋਂ 6 ਮਹੀਨੇ ਦੇ ਅੰਦਰ, ਜਾਂ ਪਹਿਲੇ ਜਨਮਦਿਨ ਤੱਕ।"],
        ["ਸਕੂਲ ਜਾਣ ਵਾਲੇ ਬੱਚੇ", "ਕੀੜਾ, ਨਵੇਂ ਆ ਰਹੇ ਪੱਕੇ ਦੰਦ, ਅਤੇ ਕੀ ਪਿਛਲੇ ਦੰਦਾਂ ਉੱਤੇ ਸੀਲੈਂਟ ਫ਼ਾਇਦੇਮੰਦ ਰਹੇਗਾ।", "ਹਰ 6 ਮਹੀਨੇ"],
        ["ਵੱਡੇ", `ਦੰਦ, ਮਸੂੜੇ, ਪੁਰਾਣੀਆਂ ਫਿਲਿੰਗਾਂ ਅਤੇ ਕੈਪਾਂ। ਜੇ ਟਾਰਟਰ ਜੰਮਿਆ ਹੈ ਤਾਂ ਸਫ਼ਾਈ ${cleaning}।`, "ਜ਼ਿਆਦਾਤਰ ਲੋਕਾਂ ਲਈ ਹਰ 6 ਮਹੀਨੇ"],
        ["ਦਾਦਾ-ਦਾਦੀ, ਨਾਨਾ-ਨਾਨੀ", "ਡੈਂਚਰ, ਢਿੱਲੇ ਜਾਂ ਗੁੰਮ ਦੰਦ, ਮਸੂੜੇ, ਅਤੇ ਮੂੰਹ ਵਿੱਚ ਕੋਈ ਜ਼ਖ਼ਮ।", "ਹਰ 6 ਮਹੀਨੇ; ਡੈਂਚਰ ਚੁਭੇ ਜਾਂ ਖਿਸਕੇ ਤਾਂ ਪਹਿਲਾਂ"],
      ],
    },
    link: { href: "/services/paediatric-dentistry", label: "ਬੱਚੇ ਦੀ ਮੁਲਾਕਾਤ ਵਿੱਚ ਕੀ ਹੁੰਦਾ ਹੈ (ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ)" },
    faqs: [
      {
        question: "ਪੂਰੇ ਪਰਿਵਾਰ ਦੀ ਜਾਂਚ ਦਾ ਕਿੰਨਾ ਖ਼ਰਚਾ ਹੈ?",
        answer: `${checkup} ਪ੍ਰਤੀ ਵਿਅਕਤੀ, ਯਾਨੀ ਚਾਰ ਜੀਆਂ ਲਈ ${fourCheckups}। ਲੋੜ ਹੋਵੇ ਤਾਂ ਸਫ਼ਾਈ ${cleaning} ਪ੍ਰਤੀ ਵਿਅਕਤੀ। ਫਿਲਿੰਗ ਅਤੇ ਹੋਰ ਇਲਾਜ ਦਾ ਖ਼ਰਚਾ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਕੁਝ ਵੀ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਮਿਲਦਾ ਹੈ।`,
      },
      {
        question: "ਬੱਚੇ ਨੂੰ ਪਹਿਲੀ ਵਾਰ ਦੰਦਾਂ ਦੇ ਡਾਕਟਰ ਕੋਲ ਕਦੋਂ ਲਿਆਈਏ?",
        answer:
          "ਪਹਿਲਾ ਦੰਦ ਆਉਣ ਤੋਂ ਛੇ ਮਹੀਨੇ ਦੇ ਅੰਦਰ, ਜਾਂ ਪਹਿਲੇ ਜਨਮਦਿਨ ਤੱਕ। ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਛੋਟੀ ਹੁੰਦੀ ਹੈ: ਦੰਦਾਂ ਉੱਤੇ ਇੱਕ ਨਜ਼ਰ, ਬੁਰਸ਼ ਬਾਰੇ ਸਲਾਹ, ਅਤੇ ਬੱਚੇ ਨੂੰ ਕੁਰਸੀ ਨਾਲ ਜਾਣ-ਪਛਾਣ ਦਾ ਸਮਾਂ।",
      },
      {
        question: "ਕਈ ਜੀਆਂ ਦਾ ਸਮਾਂ ਇਕੱਠਾ ਕਿਵੇਂ ਬੁੱਕ ਕਰੀਏ?",
        answer: `${phone} ਉੱਤੇ ਕਾਲ ਕਰੋ, ਦੱਸੋ ਕਿ ਕਿੰਨੇ ਜੀਅ ਆ ਰਹੇ ਹਨ ਅਤੇ ਉਹਨਾਂ ਦੀ ਉਮਰ ਕੀ ਹੈ, ਅਤੇ ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ ਸਮਾਂ ਮੰਗੋ। ਕਲੀਨਿਕ ਐਤਵਾਰ ਨੂੰ ਵੀ ${sunday("pa")} ਤੱਕ ਖੁੱਲ੍ਹਾ ਹੈ, ਜਦੋਂ ਸਕੂਲ ਅਤੇ ਜ਼ਿਆਦਾਤਰ ਦਫ਼ਤਰ ਬੰਦ ਹੁੰਦੇ ਹਨ।`,
      },
    ],
  },

  phillaur: {
    summary: "ਇੱਕ ਦੰਦ ਗੁੰਮ ਹੈ? ਫਿਲੌਰ ਦੇ ਮਰੀਜ਼ਾਂ ਲਈ ਇਮਪਲਾਂਟ, ਬ੍ਰਿਜ ਅਤੇ ਡੈਂਚਰ ਦੀ ਤੁਲਨਾ।",
    eyebrow: "ਇੱਕ ਗੁੰਮ ਦੰਦ",
    heading: "ਇਮਪਲਾਂਟ, ਬ੍ਰਿਜ ਜਾਂ ਡੈਂਚਰ: ਫਿਲੌਰ ਤੋਂ ਘੱਟ ਗੇੜੇ ਕਿਸ ਵਿੱਚ?",
    lead: "ਆਮ ਤੌਰ ਉੱਤੇ ਬ੍ਰਿਜ ਵਿੱਚ ਘੱਟ ਗੇੜੇ ਲੱਗਦੇ ਹਨ: ਦੋ ਤੋਂ ਤਿੰਨ ਹਫ਼ਤਿਆਂ ਵਿੱਚ ਲਗਭਗ ਤਿੰਨ। ਇਮਪਲਾਂਟ ਵਿੱਚ ਕਈ ਮਹੀਨੇ ਲੱਗਦੇ ਹਨ ਕਿਉਂਕਿ ਹੱਡੀ ਨੂੰ ਠੀਕ ਹੋਣ ਦਾ ਸਮਾਂ ਚਾਹੀਦਾ ਹੈ, ਪਰ ਨਾਲ ਦੇ ਦੰਦ ਜਿਉਂ ਦੇ ਤਿਉਂ ਰਹਿੰਦੇ ਹਨ। ਅੱਧੇ ਡੈਂਚਰ ਲਈ ਸਰਜਰੀ ਦੀ ਲੋੜ ਨਹੀਂ, ਅਤੇ ਇਹ ਸਫ਼ਾਈ ਲਈ ਬਾਹਰ ਨਿਕਲਦਾ ਹੈ।",
    table: {
      caption: "ਫਿਲੌਰ ਤੋਂ ਆਉਣ ਵਾਲੇ ਮਰੀਜ਼ ਲਈ ਇਮਪਲਾਂਟ, ਬ੍ਰਿਜ ਅਤੇ ਅੱਧੇ ਡੈਂਚਰ ਦੀ ਤੁਲਨਾ",
      columns: ["ਤੁਲਨਾ", "ਇਮਪਲਾਂਟ", "ਬ੍ਰਿਜ", "ਅੱਧਾ ਡੈਂਚਰ"],
      rows: [
        ["ਲੁਧਿਆਣਾ ਦੇ ਗੇੜੇ", "ਘੱਟੋ-ਘੱਟ ਚਾਰ, ਕਈ ਮਹੀਨਿਆਂ ਵਿੱਚ", "ਲਗਭਗ ਤਿੰਨ, 2 ਤੋਂ 3 ਹਫ਼ਤਿਆਂ ਵਿੱਚ", "ਕੁਝ ਛੋਟੀਆਂ ਮੁਲਾਕਾਤਾਂ, ਕੁਝ ਹਫ਼ਤਿਆਂ ਵਿੱਚ"],
        ["ਸਭ ਤੋਂ ਲੰਮੀ ਉਡੀਕ", "3 ਤੋਂ 4 ਮਹੀਨੇ, ਹੱਡੀ ਠੀਕ ਹੋਣ ਤੱਕ", "7 ਤੋਂ 14 ਦਿਨ, ਬਣਨ ਤੱਕ", "ਕੁਝ ਹਫ਼ਤੇ, ਬਣਨ ਤੱਕ"],
        ["ਖਾਲੀ ਥਾਂ ਦੇ ਨਾਲ ਦੇ ਦੰਦ", "ਜਿਉਂ ਦੇ ਤਿਉਂ", "ਬ੍ਰਿਜ ਲਈ ਆਕਾਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ", "ਜਿਉਂ ਦੇ ਤਿਉਂ; ਕਲਿੱਪ ਉਹਨਾਂ ਉੱਤੇ ਟਿਕ ਸਕਦੇ ਹਨ"],
        ["ਪੱਕਾ ਜਾਂ ਉਤਰਨ ਵਾਲਾ", "ਪੱਕਾ", "ਪੱਕਾ", "ਉਤਰਨ ਵਾਲਾ"],
        ["ਸ਼ੁਰੂਆਤੀ ਖ਼ਰਚਾ", `${implant} ਪ੍ਰਤੀ ਇਮਪਲਾਂਟ ਤੋਂ`, `ਹਰ ਕ੍ਰਾਊਨ ਦੇ ਹਿਸਾਬ ਨਾਲ: ${pfm} (PFM) ਜਾਂ ${zirconia} (ਜ਼ਿਰਕੋਨੀਆ) ਪ੍ਰਤੀ ਦੰਦ ਤੋਂ`, "ਜਾਂਚ ਤੋਂ ਬਾਅਦ, ਲਿਖਤੀ"],
      ],
      note: "ਇਹ ਮੁਲਾਕਾਤਾਂ ਦੀ ਆਮ ਗਿਣਤੀ ਹੈ। ਤੁਹਾਡੀ ਆਪਣੀ ਗਿਣਤੀ ਤੁਹਾਡੀ ਲਿਖਤੀ ਯੋਜਨਾ ਵਿੱਚ ਹੋਵੇਗੀ।",
    },
    link: { href: "/blog/dental-implants-vs-bridges", label: "ਇਮਪਲਾਂਟ ਜਾਂ ਬ੍ਰਿਜ: ਪੂਰੀ ਤੁਲਨਾ (ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ)" },
    faqs: [
      {
        question: "ਕੀ ਫਿਲੌਰ ਤੋਂ ਇੱਕੋ ਗੇੜੇ ਵਿੱਚ ਦੰਦ ਲੱਗ ਸਕਦਾ ਹੈ?",
        answer:
          "ਆਮ ਤੌਰ ਉੱਤੇ ਨਹੀਂ। ਬ੍ਰਿਜ ਮੂੰਹ ਤੋਂ ਬਾਹਰ ਬਣਦਾ ਹੈ ਅਤੇ 7 ਤੋਂ 14 ਦਿਨ ਲੱਗਦੇ ਹਨ, ਅੱਧੇ ਡੈਂਚਰ ਵਿੱਚ ਕੁਝ ਹਫ਼ਤੇ, ਅਤੇ ਇਮਪਲਾਂਟ ਦੇ ਕ੍ਰਾਊਨ ਤੋਂ ਪਹਿਲਾਂ 3 ਤੋਂ 4 ਮਹੀਨੇ ਹੱਡੀ ਠੀਕ ਹੋਣ ਲਈ ਚਾਹੀਦੇ ਹਨ। ਇੱਕ ਗੇੜੇ ਵਿੱਚ ਜਾਂਚ ਹੋ ਸਕਦੀ ਹੈ, ਅਤੇ ਹਰ ਵਿਕਲਪ ਦੀ ਲਿਖਤੀ ਯੋਜਨਾ ਅਤੇ ਖ਼ਰਚਾ ਮਿਲ ਸਕਦਾ ਹੈ।",
      },
      {
        question: "ਜੇ ਖਾਲੀ ਥਾਂ ਇਸੇ ਤਰ੍ਹਾਂ ਛੱਡ ਦੇਈਏ ਤਾਂ ਕੀ ਹੁੰਦਾ ਹੈ?",
        answer:
          "ਸ਼ੁਰੂ ਵਿੱਚ ਹੋ ਸਕਦਾ ਹੈ ਕੋਈ ਤਕਲੀਫ਼ ਨਾ ਹੋਵੇ। ਸਾਲਾਂ ਵਿੱਚ ਨਾਲ ਦੇ ਦੰਦ ਖਾਲੀ ਥਾਂ ਵੱਲ ਝੁਕ ਸਕਦੇ ਹਨ, ਸਾਹਮਣੇ ਵਾਲਾ ਦੰਦ ਹੇਠਾਂ ਜਾਂ ਉੱਪਰ ਖਿਸਕ ਸਕਦਾ ਹੈ, ਅਤੇ ਉਸ ਥਾਂ ਦੀ ਹੱਡੀ ਘਟਦੀ ਜਾਂਦੀ ਹੈ, ਜਿਸ ਨਾਲ ਬਾਅਦ ਵਿੱਚ ਇਮਪਲਾਂਟ ਔਖਾ ਹੋ ਸਕਦਾ ਹੈ। ਜੇ ਤੁਸੀਂ ਉਡੀਕ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਹਰ ਜਾਂਚ ਵੇਲੇ ਉਹ ਥਾਂ ਵੀ ਦਿਖਾਓ।",
      },
      {
        question: "ਕੀ ਫ਼ੋਟੋਆਂ ਤੋਂ ਪਤਾ ਲੱਗ ਸਕਦਾ ਹੈ ਕਿ ਮੇਰੇ ਲਈ ਕਿਹੜਾ ਵਿਕਲਪ ਠੀਕ ਹੈ?",
        answer:
          "ਫ਼ੋਟੋਆਂ ਵਿੱਚ ਖਾਲੀ ਥਾਂ ਅਤੇ ਨਾਲ ਦੇ ਦੰਦ ਦਿਸਦੇ ਹਨ, ਜੋ ਸਫ਼ਰ ਤੋਂ ਪਹਿਲਾਂ ਵਿਕਲਪਾਂ ਬਾਰੇ ਗੱਲ ਕਰਨ ਲਈ ਕਾਫ਼ੀ ਹੈ। ਮਸੂੜੇ, ਹੱਡੀ ਅਤੇ ਚੱਬ ਦੀ ਜਾਂਚ ਕਲੀਨਿਕ ਵਿੱਚ ਹੀ ਹੋ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਯੋਜਨਾ ਅਤੇ ਖ਼ਰਚਾ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ।",
      },
    ],
  },

  moga: {
    summary: "ਮੋਗਾ ਤੋਂ ਡੈਂਟਲ ਇਮਪਲਾਂਟ: ਘੱਟੋ-ਘੱਟ ਚਾਰ ਮੁਲਾਕਾਤਾਂ, 3 ਤੋਂ 4 ਮਹੀਨੇ ਹੱਡੀ ਜੁੜਨ ਦਾ ਸਮਾਂ।",
    eyebrow: "ਇਮਪਲਾਂਟ, ਮੁਲਾਕਾਤ-ਦਰ-ਮੁਲਾਕਾਤ",
    heading: "ਮੋਗਾ ਤੋਂ ਡੈਂਟਲ ਇਮਪਲਾਂਟ: ਹਰ ਮੁਲਾਕਾਤ ਵਿੱਚ ਕੀ ਹੁੰਦਾ ਹੈ",
    lead: "ਕਈ ਮਹੀਨਿਆਂ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਚਾਰ ਮੁਲਾਕਾਤਾਂ ਦੀ ਯੋਜਨਾ ਬਣਾਓ। ਕ੍ਰਾਊਨ ਲੱਗਣ ਤੋਂ ਪਹਿਲਾਂ ਹੱਡੀ ਨੂੰ ਇਮਪਲਾਂਟ ਨਾਲ ਜੁੜਨ ਲਈ ਲਗਭਗ 3 ਤੋਂ 4 ਮਹੀਨੇ ਚਾਹੀਦੇ ਹਨ, ਇਸ ਲਈ ਜ਼ਿਆਦਾਤਰ ਸਮਾਂ ਮੋਗਾ ਵਿੱਚ ਘਰ ਬੈਠੇ ਠੀਕ ਹੋਣ ਦਾ ਹੈ, ਸਫ਼ਰ ਦਾ ਨਹੀਂ।",
    table: {
      caption: "ਇੱਕ ਡੈਂਟਲ ਇਮਪਲਾਂਟ ਲਈ ਮੁਲਾਕਾਤਾਂ, ਅਤੇ ਮੋਗਾ ਤੋਂ ਉਹਨਾਂ ਦੀ ਯੋਜਨਾ",
      columns: ["ਪੜਾਅ", "ਕੀ ਹੁੰਦਾ ਹੈ", "ਮੋਗਾ ਤੋਂ ਯੋਜਨਾ"],
      rows: [
        ["1. ਜਾਂਚ", "ਡਾ. ਸਾਹੂ ਦੰਦ, ਮਸੂੜੇ ਅਤੇ ਹੱਡੀ ਦੇਖਦੇ ਹਨ, ਲੋੜ ਹੋਵੇ ਤਾਂ X-ray ਨਾਲ।", "ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਖ਼ਰਚਾ ਅਤੇ ਮੁਲਾਕਾਤਾਂ ਦੀ ਸੂਚੀ ਲਿਖਤੀ ਮੰਗੋ।"],
        ["2. ਇਮਪਲਾਂਟ ਲਗਾਉਣਾ", "ਥਾਂ ਸੁੰਨ ਕਰਕੇ ਜਬਾੜੇ ਵਿੱਚ ਇਮਪਲਾਂਟ ਲਗਾਇਆ ਜਾਂਦਾ ਹੈ।", "ਅਗਲਾ ਦਿਨ ਹਲਕਾ ਰੱਖੋ, ਅਤੇ ਕੁਝ ਦਿਨ ਨਰਮ ਖਾਣੇ ਦੀ ਤਿਆਰੀ ਰੱਖੋ।"],
        ["ਘਰ ਵਿੱਚ ਠੀਕ ਹੋਣਾ", "ਹੱਡੀ ਇਮਪਲਾਂਟ ਨਾਲ ਜੁੜਦੀ ਹੈ, ਆਮ ਤੌਰ ਉੱਤੇ 3 ਤੋਂ 4 ਮਹੀਨਿਆਂ ਵਿੱਚ। ਹੱਡੀ ਲਗਾਉਣੀ (bone grafting) ਪਵੇ ਤਾਂ ਸਮਾਂ ਵੱਧ ਲੱਗਦਾ ਹੈ।", "ਜਦੋਂ ਤੱਕ ਵਿਚਕਾਰ ਜਾਂਚ ਲਈ ਨਾ ਕਿਹਾ ਜਾਵੇ, ਸਫ਼ਰ ਦੀ ਲੋੜ ਨਹੀਂ। ਕੋਈ ਚਿੰਤਾ ਹੋਵੇ ਤਾਂ ਕਲੀਨਿਕ ਨੂੰ ਮੈਸੇਜ ਕਰੋ।"],
        ["3. ਕ੍ਰਾਊਨ ਦਾ ਮਾਪ", "ਮਾਪ ਲਿਆ ਜਾਂਦਾ ਹੈ ਤਾਂ ਜੋ ਕ੍ਰਾਊਨ ਤੁਹਾਡੀ ਚੱਬ ਅਤੇ ਦੰਦਾਂ ਦੇ ਰੰਗ ਨਾਲ ਮਿਲੇ।", "ਇਹ ਸਮਾਂ ਉਦੋਂ ਲਓ ਜਦੋਂ ਡਾ. ਸਾਹੂ ਦੱਸ ਦੇਣ ਕਿ ਇਮਪਲਾਂਟ ਠੀਕ ਜੁੜ ਗਿਆ ਹੈ।"],
        ["4. ਕ੍ਰਾਊਨ ਲਗਾਉਣਾ", "ਕ੍ਰਾਊਨ ਲਗਾ ਕੇ ਚੱਬ ਠੀਕ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।", "ਮਾਪ ਤੋਂ ਆਮ ਤੌਰ ਉੱਤੇ 7 ਤੋਂ 14 ਦਿਨ ਬਾਅਦ।"],
        ["ਹਰ 6 ਮਹੀਨੇ", "ਇਮਪਲਾਂਟ, ਮਸੂੜਿਆਂ ਅਤੇ ਬਾਕੀ ਦੰਦਾਂ ਦੀ ਜਾਂਚ।", "ਇਮਪਲਾਂਟ ਦੀ ਵਾਰੰਟੀ ਜਾਰੀ ਰੱਖਣ ਲਈ ਜ਼ਰੂਰੀ।"],
      ],
    },
    link: { href: "/pa/services/dental-implants", label: "ਇਮਪਲਾਂਟ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ, ਅਤੇ ਖ਼ਰਚਾ ਕਿਸ ਨਾਲ ਬਦਲਦਾ ਹੈ" },
    faqs: [
      {
        question: "ਇੱਕ ਇਮਪਲਾਂਟ ਲਈ ਮੋਗਾ ਤੋਂ ਕਿੰਨੇ ਗੇੜੇ ਲੱਗਦੇ ਹਨ?",
        answer:
          "ਆਮ ਤੌਰ ਉੱਤੇ ਘੱਟੋ-ਘੱਟ ਚਾਰ: ਲਿਖਤੀ ਯੋਜਨਾ ਸਮੇਤ ਜਾਂਚ, ਇਮਪਲਾਂਟ ਲਗਾਉਣਾ, ਕ੍ਰਾਊਨ ਦਾ ਮਾਪ, ਅਤੇ ਕ੍ਰਾਊਨ ਲਗਾਉਣਾ। ਸਭ ਤੋਂ ਲੰਮਾ ਫ਼ਰਕ ਇਮਪਲਾਂਟ ਅਤੇ ਕ੍ਰਾਊਨ ਦੇ ਵਿਚਕਾਰ 3 ਤੋਂ 4 ਮਹੀਨੇ ਦਾ ਹੈ। ਤੁਹਾਡੀਆਂ ਆਪਣੀਆਂ ਤਾਰੀਖ਼ਾਂ ਤੁਹਾਡੀ ਲਿਖਤੀ ਯੋਜਨਾ ਵਿੱਚ ਹੋਣਗੀਆਂ।",
      },
      {
        question: "ਜੇ ਮੁਲਾਕਾਤਾਂ ਦੇ ਵਿਚਕਾਰ ਕੋਈ ਤਕਲੀਫ਼ ਹੋ ਜਾਵੇ?",
        answer: `ਪਹਿਲਾਂ ਕਲੀਨਿਕ ਨੂੰ ${phone} ਉੱਤੇ ਕਾਲ ਜਾਂ WhatsApp ਕਰੋ। ਜੇ ਸੋਜ ਫੈਲ ਰਹੀ ਹੈ, ਬੁਖ਼ਾਰ ਹੈ, ਜਾਂ ਖ਼ੂਨ ਬੰਦ ਨਹੀਂ ਹੋ ਰਿਹਾ, ਤਾਂ ਸਫ਼ਰ ਦੀ ਉਡੀਕ ਨਾ ਕਰੋ: ਮੋਗਾ ਵਿੱਚ ਨੇੜੇ ਦੇ ਦੰਦਾਂ ਦੇ ਡਾਕਟਰ ਜਾਂ ਹਸਪਤਾਲ ਜਾਓ, ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਸਾਨੂੰ ਦੱਸੋ।`,
      },
      {
        question: "ਜੇ ਮੈਂ ਮੋਗਾ ਰਹਿੰਦਾ ਹਾਂ, ਤਾਂ ਕੀ ਇਮਪਲਾਂਟ ਦੀ ਵਾਰੰਟੀ ਲਾਗੂ ਹੈ?",
        answer:
          "ਹਾਂ। ਚੁਣੇ ਗਏ ਇਮਪਲਾਂਟ ਮੁਤਾਬਕ 5 ਸਾਲ, 10 ਸਾਲ ਜਾਂ ਉਮਰ ਭਰ ਦੀ ਵਾਰੰਟੀ ਹੁੰਦੀ ਹੈ। ਇਸਨੂੰ ਜਾਰੀ ਰੱਖਣ ਲਈ ਹਰ 6 ਮਹੀਨੇ ਕਲੀਨਿਕ ਵਿੱਚ ਜਾਂਚ ਜ਼ਰੂਰੀ ਹੈ, ਇਸ ਲਈ ਸਾਲ ਵਿੱਚ ਦੋ ਗੇੜੇ ਹੋਰ ਜੋੜ ਲਓ।",
      },
    ],
  },

  malerkotla: {
    summary: "ਨਵਾਂ ਜਾਂ ਢਿੱਲਾ ਡੈਂਚਰ? ਮਾਲੇਰਕੋਟਲਾ ਤੋਂ ਮੁਲਾਕਾਤਾਂ, ਕਦਮ-ਦਰ-ਕਦਮ।",
    eyebrow: "ਡੈਂਚਰ, ਮੁਲਾਕਾਤ-ਦਰ-ਮੁਲਾਕਾਤ",
    heading: "ਮਾਲੇਰਕੋਟਲਾ ਤੋਂ ਨਵਾਂ ਡੈਂਚਰ: ਹਰ ਮੁਲਾਕਾਤ ਵਿੱਚ ਕੀ ਹੁੰਦਾ ਹੈ",
    lead: "ਨਵਾਂ ਡੈਂਚਰ ਬਣਨ ਵਿੱਚ ਆਮ ਤੌਰ ਉੱਤੇ ਕੁਝ ਹਫ਼ਤੇ ਲੱਗਦੇ ਹਨ, ਅਤੇ ਹਰ ਕਦਮ ਅਗਲੇ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਡੇ ਮੂੰਹ ਵਿੱਚ ਦੇਖਿਆ ਜਾਂਦਾ ਹੈ। ਜੇ ਪੁਰਾਣਾ ਡੈਂਚਰ ਸਿਰਫ਼ ਢਿੱਲਾ ਹੈ, ਤਾਂ ਹੋ ਸਕਦਾ ਹੈ ਨਵੇਂ ਦੀ ਲੋੜ ਨਾ ਪਵੇ: ਕਈ ਵਾਰ ਉਸੇ ਦੀ ਅੰਦਰਲੀ ਪਰਤ ਠੀਕ (reline) ਹੋ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਵਿੱਚ ਉਸਨੂੰ ਨਾਲ ਲਿਆਓ।",
    table: {
      caption: "ਨਵੇਂ ਡੈਂਚਰ ਲਈ ਮੁਲਾਕਾਤਾਂ, ਅਤੇ ਹਰ ਇੱਕ ਵਿੱਚ ਕੀ ਮਦਦ ਕਰਦਾ ਹੈ",
      columns: ["ਮੁਲਾਕਾਤ", "ਕੀ ਹੁੰਦਾ ਹੈ", "ਕੀ ਮਦਦ ਕਰਦਾ ਹੈ"],
      rows: [
        ["1. ਜਾਂਚ", "ਡਾ. ਸਾਹੂ ਮਸੂੜੇ, ਬਚੇ ਹੋਏ ਦੰਦ ਅਤੇ ਪੁਰਾਣਾ ਡੈਂਚਰ ਦੇਖ ਕੇ ਵਿਕਲਪ ਸਮਝਾਉਂਦੇ ਹਨ।", "ਪੁਰਾਣਾ ਡੈਂਚਰ, ਪਿਛਲੇ X-ray ਅਤੇ ਦਵਾਈਆਂ ਦੀ ਸੂਚੀ ਨਾਲ ਲਿਆਓ।"],
        ["2. ਮਾਪ", "ਮੂੰਹ ਦਾ ਮਾਪ ਲਿਆ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਦੋਵੇਂ ਜਬਾੜੇ ਕਿਵੇਂ ਮਿਲਦੇ ਹਨ ਇਹ ਦਰਜ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।", "ਪੁਰਾਣੀ ਫ਼ੋਟੋ ਜਿਸ ਵਿੱਚ ਤੁਹਾਡੇ ਆਪਣੇ ਦੰਦ ਦਿਸਦੇ ਹੋਣ, ਆਕਾਰ ਮਿਲਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ।"],
        ["3. ਪਾ ਕੇ ਦੇਖਣਾ", "ਜਿੱਥੇ ਇਹ ਕਦਮ ਲੋੜੀਂਦਾ ਹੈ, ਡੈਂਚਰ ਪੂਰਾ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਸੀਂ ਦੰਦ ਪਾ ਕੇ ਦੇਖਦੇ ਹੋ।", "ਕਿਸੇ ਆਪਣੇ ਨੂੰ ਨਾਲ ਲਿਆਓ ਜਿਸਦੀ ਰਾਇ ਉੱਤੇ ਭਰੋਸਾ ਹੋਵੇ। ਬਦਲਾਅ ਇਸ ਵੇਲੇ ਸੌਖਾ ਹੈ।"],
        ["4. ਫਿਟਿੰਗ", "ਡੈਂਚਰ ਫਿੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਤੁਹਾਨੂੰ ਪਾਉਣਾ, ਉਤਾਰਨਾ ਅਤੇ ਸਾਫ਼ ਕਰਨਾ ਸਿਖਾਇਆ ਜਾਂਦਾ ਹੈ।", "ਨਰਮ ਖਾਣੇ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ, ਛੋਟੇ-ਛੋਟੇ ਟੁਕੜੇ ਕਰਕੇ।"],
        ["5. ਸੁਧਾਰ", "ਜਿੱਥੇ ਚੁਭਦਾ ਹੈ ਉੱਥੇ ਠੀਕ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਪਹਿਲੇ ਕੁਝ ਹਫ਼ਤਿਆਂ ਵਿੱਚ ਇਹ ਆਮ ਗੱਲ ਹੈ।", "ਉਸ ਦਿਨ ਡੈਂਚਰ ਪਾ ਕੇ ਆਓ, ਤਾਂ ਜੋ ਚੁਭਣ ਵਾਲੀ ਥਾਂ ਦਿਸ ਸਕੇ।"],
      ],
    },
    link: { href: "/pa/services/dentures-bridges", label: "RedCity ਵਿੱਚ ਡੈਂਚਰ ਅਤੇ ਬ੍ਰਿਜ" },
    faqs: [
      {
        question: "ਮੇਰਾ ਡੈਂਚਰ ਢਿੱਲਾ ਹੈ। ਕੀ ਨਵਾਂ ਬਣਵਾਉਣਾ ਪਵੇਗਾ?",
        answer:
          "ਹਮੇਸ਼ਾ ਨਹੀਂ। ਸਾਲਾਂ ਵਿੱਚ ਮਸੂੜੇ ਅਤੇ ਹੱਡੀ ਘਟਦੇ ਹਨ, ਇਸ ਲਈ ਜੋ ਡੈਂਚਰ ਪਹਿਲਾਂ ਠੀਕ ਬੈਠਦਾ ਸੀ ਉਹ ਖਿਸਕਣ ਲੱਗ ਸਕਦਾ ਹੈ। ਹੋ ਸਕਦਾ ਹੈ ਸਿਰਫ਼ ਰੀਲਾਈਨਿੰਗ ਦੀ ਲੋੜ ਹੋਵੇ, ਯਾਨੀ ਅੰਦਰਲਾ ਹਿੱਸਾ ਮਸੂੜਿਆਂ ਮੁਤਾਬਕ ਦੁਬਾਰਾ ਠੀਕ ਕਰਨਾ। ਜੇ ਡੈਂਚਰ ਘਸਿਆ ਜਾਂ ਟੁੱਟਿਆ ਹੋਇਆ ਹੈ ਤਾਂ ਨਵਾਂ ਠੀਕ ਰਹਿ ਸਕਦਾ ਹੈ, ਅਤੇ ਹੇਠਲੇ ਡੈਂਚਰ ਨੂੰ 2 ਤੋਂ 4 ਇਮਪਲਾਂਟ ਟਿਕਾ ਕੇ ਰੱਖ ਸਕਦੇ ਹਨ।",
      },
      {
        question: "ਨਵਾਂ ਡੈਂਚਰ ਬਣਨ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ?",
        answer:
          "ਮਾਪ ਤੋਂ ਫਿਟਿੰਗ ਤੱਕ ਆਮ ਤੌਰ ਉੱਤੇ ਕੁਝ ਹਫ਼ਤੇ, ਅਤੇ ਫਿਰ ਉਸ ਨਾਲ ਖਾਣ ਅਤੇ ਬੋਲਣ ਦੀ ਆਦਤ ਪੈਣ ਵਿੱਚ ਕੁਝ ਹਫ਼ਤੇ ਹੋਰ।",
      },
      {
        question: "ਕੀ ਬਜ਼ੁਰਗ ਮਾਤਾ-ਪਿਤਾ ਲਈ ਮਾਲੇਰਕੋਟਲਾ ਤੋਂ ਗੇੜੇ ਘੱਟ ਹੋ ਸਕਦੇ ਹਨ?",
        answer:
          "ਕਾਲ ਕਰਦੇ ਸਮੇਂ ਕਲੀਨਿਕ ਨੂੰ ਦੱਸੋ। ਪਹਿਲਾਂ WhatsApp ਉੱਤੇ ਫ਼ੋਟੋਆਂ ਭੇਜਣ ਨਾਲ, ਅਤੇ ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਵਿੱਚ ਪੁਰਾਣਾ ਡੈਂਚਰ, ਰਿਪੋਰਟਾਂ ਅਤੇ ਦਵਾਈਆਂ ਦੀ ਸੂਚੀ ਲਿਆਉਣ ਨਾਲ, ਇੱਕ ਗੇੜਾ ਬਚ ਸਕਦਾ ਹੈ। ਜੋ ਕਦਮ ਮੂੰਹ ਵਿੱਚ ਦੇਖਣੇ ਪੈਂਦੇ ਹਨ, ਉਹਨਾਂ ਲਈ ਆਉਣਾ ਹੀ ਪੈਂਦਾ ਹੈ।",
      },
    ],
  },
};

/* ----------------------------------------------------------------- Hindi */

const HI: Record<string, AreaPlan> = {
  ludhiana: {
    summary: "साउथ मॉडल ग्राम, लुधियाना में दाँतों का क्लिनिक, रविवार को भी खुला।",
    eyebrow: "दाँत दर्द या टूटा दाँत",
    heading: "लुधियाना में दाँत दर्द: आज क्या करें",
    lead: `अगर साँस लेने या निगलने में परेशानी है, ख़ून बंद नहीं हो रहा, या चेहरे या जबड़े पर चोट लगी है, तो पहले अस्पताल की इमरजेंसी जाएँ। नीचे दी गई किसी भी तकलीफ़ के लिए, क्लिनिक खुला होने पर ${phone} पर कॉल करें और बताएँ कि क्या हुआ, ताकि आपको पता हो कि रास्ते में क्या करना है।`,
    table: {
      caption: "दाँतों की आम तकलीफ़ों के लिए पहले कदम, और कितनी जल्दी डॉक्टर को दिखाना है",
      columns: ["क्या हुआ", "पहले यह करें", "कितनी जल्दी दिखाएँ"],
      rows: [
        ["पक्का दाँत निकल गया", "दाँत को सफ़ेद हिस्से से पकड़ें, जड़ से कभी नहीं। कुछ सेकंड दूध से धोएँ, फिर दूध में ही रखें।", "एक घंटे के अंदर"],
        ["दाँत दर्द के साथ सूजन या बुख़ार", "सूजन पर कुछ भी गरम न लगाएँ। क्लिनिक कॉल करें।", "उसी दिन"],
        ["दर्द जो सोने न दे", "अपनी आम दर्द की दवा पैकेट पर लिखे अनुसार लें। एस्पिरिन की गोली मसूड़े पर कभी न रखें।", "उसी दिन या अगली सुबह"],
        ["टूटा दाँत, या निकली हुई कैप", "टुकड़े या कैप सँभालकर साथ लाएँ। गुनगुने पानी से कुल्ला करें।", "एक-दो दिन में, दर्द हो तो पहले"],
        ["ब्रश करते समय मसूड़ों से ख़ून", "दिन में दो बार हल्के हाथ से ब्रश करते रहें।", "जाँच का समय लें। यह इमरजेंसी नहीं है।"],
      ],
      note: "यह सामान्य प्राथमिक उपचार है। इलाज की सलाह जाँच के बाद ही दी जाती है।",
    },
    link: { href: "/blog/dental-emergency-first-aid", label: "प्राथमिक उपचार की पूरी गाइड (अंग्रेज़ी में)" },
    faqs: [
      {
        question: "क्या लुधियाना में रविवार को दाँतों के डॉक्टर मिलते हैं?",
        answer: `साउथ मॉडल ग्राम का RedCity Dental Care रविवार ${sunday("hi")} तक, और सोमवार से शनिवार ${weekday("hi")} तक खुला रहता है। आने से पहले ${phone} पर कॉल करें, ख़ासकर सरकारी छुट्टी के दिन।`,
      },
      {
        question: "रात में दाँत टूट जाए तो क्या करें?",
        answer:
          "टुकड़े सँभाल लें, गुनगुने पानी से कुल्ला करें और अपनी आम दर्द की दवा पैकेट पर लिखे अनुसार लें। उस तरफ़ से न चबाएँ, और क्लिनिक खुलने पर कॉल करें। अगर चेहरा सूज रहा है, या साँस लेने या निगलने में परेशानी है, तो सुबह का इंतज़ार न करें: अस्पताल की इमरजेंसी जाएँ।",
      },
      {
        question: "लुधियाना के किन इलाकों से मरीज़ आते हैं?",
        answer:
          "क्लिनिक साउथ मॉडल ग्राम में है, साउथ मॉडल टाउन के साथ। मरीज़ मॉडल टाउन, दुगरी, सराभा नगर, सिविल लाइन्स और पखोवाल रोड से भी आते हैं। इस पेज पर दिया Google Maps लिंक आपकी जगह से रास्ता दिखाता है।",
      },
    ],
  },

  jagraon: {
    summary: "जगराओं से रूट कैनाल और कैप: हर विज़िट में क्या होता है, और कितना ख़र्च है।",
    eyebrow: "रूट कैनाल और कैप",
    heading: "जगराओं से रूट कैनाल और कैप, काम के हिसाब से",
    lead: "कुछ रूट कैनाल एक ही विज़िट में पूरे हो जाते हैं और कुछ में दो लगती हैं। उसके बाद पीछे के दाँत पर आम तौर पर क्राउन (कैप) लगता है। लगभग एक महीने में चार या पाँच विज़िट की योजना बनाएँ; अगर जाँच वाले दिन ही इलाज शुरू हो जाए तो कम लगेंगी।",
    table: {
      caption: "रूट कैनाल और क्राउन की विज़िट, और काम के साथ कैसे तालमेल बिठाएँ",
      columns: ["विज़िट", "क्या होता है", "काम के साथ तालमेल"],
      rows: [
        ["1. जाँच", "दाँत देखा जाता है, ज़रूरत हो तो X-ray के साथ। हर दाँत दर्द में रूट कैनाल की ज़रूरत नहीं होती।", "कॉल करते समय पूछें कि क्या इलाज उसी दिन शुरू हो सकता है।"],
        ["2. रूट कैनाल", "दाँत को सुन्न करके उसके अंदर की सफ़ाई की जाती है और सील किया जाता है, एक या दो विज़िट में।", "खाना खाकर आएँ। बाद में मुँह 2 से 4 घंटे सुन्न रहता है।"],
        ["3. क्राउन की तैयारी", "लगभग 10 से 14 दिन बाद दाँत को आकार देकर नाप लिया जाता है।", "क्राउन लगने तक दूसरी तरफ़ से चबाएँ।"],
        ["4. क्राउन लगाना", "नाप से आम तौर पर 7 से 14 दिन बाद क्राउन की फ़िटिंग और बाइट देखकर उसे पक्का लगाया जाता है।", "दिन की पहली या आख़िरी अपॉइंटमेंट माँगें।"],
      ],
    },
    link: { href: "/hi/services/root-canal-treatment", label: "रूट कैनाल की ज़रूरत कब है, कब नहीं" },
    faqs: [
      {
        question: "क्या जगराओं से एक ही चक्कर में रूट कैनाल पूरा हो सकता है?",
        answer:
          "कभी-कभी। अगर इन्फेक्शन फैला न हो तो दाँत अक्सर एक ही विज़िट में पूरा हो जाता है। अगर मवाद या सूजन है, तो आम तौर पर दाँत के अंदर 7 से 10 दिन दवा रखी जाती है और इलाज दूसरी विज़िट में पूरा होता है। क्राउन अलग कदम है।",
      },
      {
        question: "क्या रूट कैनाल के बाद काम पर जा सकते हैं?",
        answer:
          "ज़्यादातर लोग उसी दिन या अगले दिन जा सकते हैं। सुन्नपन जाने तक कुछ न खाएँ, और कुछ दिन दाँत में हल्का दर्द रह सकता है। अगर तीन दिन बाद दर्द बढ़े या सूजन आ जाए तो क्लिनिक कॉल करें।",
      },
      {
        question: "क्या एक चक्कर बचाने के लिए कैप छोड़ सकते हैं?",
        answer: `पीछे के दाँत के लिए आम तौर पर नहीं। रूट कैनाल के बाद दाँत कमज़ोर हो जाता है और चबाते समय टूट सकता है, और ज़्यादा टूटा दाँत निकलवाना पड़ सकता है। क्राउन ${pfm} (PFM) या ${zirconia} (ज़िरकोनिया) प्रति दाँत से शुरू होते हैं।`,
      },
    ],
  },

  "mullanpur-dakha": {
    summary: "मुल्लांपुर दाखा से एक ही चक्कर में पूरे परिवार के दाँतों की जाँच: किसे क्या चाहिए।",
    eyebrow: "परिवार की जाँच",
    heading: "पूरे परिवार के लिए एक चक्कर: किसे क्या चाहिए",
    lead: `जाँच की फ़ीस ${checkup} प्रति व्यक्ति है, यानी चार लोगों के लिए ${fourCheckups}। एक के बाद एक समय बुक करें तो मुल्लांपुर दाखा से एक ही चक्कर में सबकी जाँच हो जाती है। इससे ज़्यादा जो भी करना हो, वह पहले समझाया जाता है और ख़र्च लिखकर दिया जाता है।`,
    table: {
      caption: "हर उम्र में दाँतों की जाँच में क्या देखा जाता है, और कितनी बार आना है",
      columns: ["कौन", "क्या देखा जाता है", "कितनी बार"],
      rows: [
        ["छोटे बच्चे", "पहले दाँतों पर एक नज़र, प्यार से, और ब्रश करने का तरीका।", "पहली विज़िट पहला दाँत आने के 6 महीने के अंदर, या पहले जन्मदिन तक।"],
        ["स्कूल जाने वाले बच्चे", "कीड़ा, नए आ रहे पक्के दाँत, और क्या पीछे के दाँतों पर सीलेंट फ़ायदेमंद रहेगा।", "हर 6 महीने"],
        ["बड़े", `दाँत, मसूड़े, पुरानी फ़िलिंग और कैप। अगर टार्टर जमा है तो सफ़ाई ${cleaning}।`, "ज़्यादातर लोगों के लिए हर 6 महीने"],
        ["दादा-दादी, नाना-नानी", "डेन्चर, ढीले या गुम दाँत, मसूड़े, और मुँह में कोई घाव।", "हर 6 महीने; डेन्चर चुभे या खिसके तो पहले"],
      ],
    },
    link: { href: "/services/paediatric-dentistry", label: "बच्चे की विज़िट में क्या होता है (अंग्रेज़ी में)" },
    faqs: [
      {
        question: "पूरे परिवार की जाँच का कितना ख़र्च है?",
        answer: `${checkup} प्रति व्यक्ति, यानी चार लोगों के लिए ${fourCheckups}। ज़रूरत हो तो सफ़ाई ${cleaning} प्रति व्यक्ति। फ़िलिंग और दूसरे इलाज का ख़र्च जाँच के बाद बताया जाता है, और कुछ भी शुरू होने से पहले लिखित में मिलता है।`,
      },
      {
        question: "बच्चे को पहली बार दाँतों के डॉक्टर के पास कब लाएँ?",
        answer:
          "पहला दाँत आने के छह महीने के अंदर, या पहले जन्मदिन तक। पहली विज़िट छोटी होती है: दाँतों पर एक नज़र, ब्रश के बारे में सलाह, और बच्चे को कुर्सी से जान-पहचान का समय।",
      },
      {
        question: "कई लोगों का समय एक साथ कैसे बुक करें?",
        answer: `${phone} पर कॉल करें, बताएँ कि कितने लोग आ रहे हैं और उनकी उम्र क्या है, और एक के बाद एक समय माँगें। क्लिनिक रविवार को भी ${sunday("hi")} तक खुला है, जब स्कूल और ज़्यादातर दफ़्तर बंद होते हैं।`,
      },
    ],
  },

  phillaur: {
    summary: "एक दाँत गुम है? फिल्लौर के मरीज़ों के लिए इम्प्लांट, ब्रिज और डेन्चर की तुलना।",
    eyebrow: "एक गुम दाँत",
    heading: "इम्प्लांट, ब्रिज या डेन्चर: फिल्लौर से कम चक्कर किसमें?",
    lead: "आम तौर पर ब्रिज में कम चक्कर लगते हैं: दो से तीन हफ़्तों में लगभग तीन। इम्प्लांट में कई महीने लगते हैं क्योंकि हड्डी को ठीक होने का समय चाहिए, लेकिन साथ के दाँत जैसे हैं वैसे ही रहते हैं। आंशिक डेन्चर में सर्जरी की ज़रूरत नहीं, और यह सफ़ाई के लिए बाहर निकलता है।",
    table: {
      caption: "फिल्लौर से आने वाले मरीज़ के लिए इम्प्लांट, ब्रिज और आंशिक डेन्चर की तुलना",
      columns: ["तुलना", "इम्प्लांट", "ब्रिज", "आंशिक डेन्चर"],
      rows: [
        ["लुधियाना के चक्कर", "कम से कम चार, कई महीनों में", "लगभग तीन, 2 से 3 हफ़्तों में", "कुछ छोटी विज़िट, कुछ हफ़्तों में"],
        ["सबसे लंबा इंतज़ार", "3 से 4 महीने, हड्डी ठीक होने तक", "7 से 14 दिन, बनने तक", "कुछ हफ़्ते, बनने तक"],
        ["ख़ाली जगह के साथ के दाँत", "जैसे हैं वैसे ही", "ब्रिज के लिए आकार दिया जाता है", "जैसे हैं वैसे ही; क्लिप उन पर टिक सकते हैं"],
        ["पक्का या उतरने वाला", "पक्का", "पक्का", "उतरने वाला"],
        ["शुरुआती ख़र्च", `${implant} प्रति इम्प्लांट से`, `हर क्राउन के हिसाब से: ${pfm} (PFM) या ${zirconia} (ज़िरकोनिया) प्रति दाँत से`, "जाँच के बाद, लिखित में"],
      ],
      note: "यह विज़िट की आम गिनती है। आपकी अपनी गिनती आपकी लिखित योजना में होगी।",
    },
    link: { href: "/blog/dental-implants-vs-bridges", label: "इम्प्लांट या ब्रिज: पूरी तुलना (अंग्रेज़ी में)" },
    faqs: [
      {
        question: "क्या फिल्लौर से एक ही चक्कर में दाँत लग सकता है?",
        answer:
          "आम तौर पर नहीं। ब्रिज मुँह के बाहर बनता है और 7 से 14 दिन लगते हैं, आंशिक डेन्चर में कुछ हफ़्ते, और इम्प्लांट के क्राउन से पहले 3 से 4 महीने हड्डी ठीक होने के लिए चाहिए। एक चक्कर में जाँच हो सकती है, और हर विकल्प की लिखित योजना और ख़र्च मिल सकता है।",
      },
      {
        question: "अगर ख़ाली जगह ऐसे ही छोड़ दें तो क्या होता है?",
        answer:
          "शुरू में हो सकता है कोई तकलीफ़ न हो। सालों में साथ के दाँत ख़ाली जगह की ओर झुक सकते हैं, सामने वाला दाँत नीचे या ऊपर खिसक सकता है, और उस जगह की हड्डी घटती जाती है, जिससे बाद में इम्प्लांट मुश्किल हो सकता है। अगर आप इंतज़ार करना चाहते हैं, तो हर जाँच के समय वह जगह भी दिखाएँ।",
      },
      {
        question: "क्या फ़ोटो से पता चल सकता है कि मेरे लिए कौन-सा विकल्प ठीक है?",
        answer:
          "फ़ोटो में ख़ाली जगह और साथ के दाँत दिखते हैं, जो सफ़र से पहले विकल्पों पर बात करने के लिए काफ़ी है। मसूड़ों, हड्डी और बाइट की जाँच क्लिनिक में ही हो सकती है, इसलिए योजना और ख़र्च जाँच के बाद बताया जाता है।",
      },
    ],
  },

  moga: {
    summary: "मोगा से डेंटल इम्प्लांट: कम से कम चार विज़िट, 3 से 4 महीने हड्डी जुड़ने का समय।",
    eyebrow: "इम्प्लांट, विज़िट-दर-विज़िट",
    heading: "मोगा से डेंटल इम्प्लांट: हर विज़िट में क्या होता है",
    lead: "कई महीनों में कम से कम चार विज़िट की योजना बनाएँ। क्राउन लगने से पहले हड्डी को इम्प्लांट से जुड़ने के लिए लगभग 3 से 4 महीने चाहिए, इसलिए ज़्यादातर समय मोगा में घर पर ठीक होने का है, सफ़र का नहीं।",
    table: {
      caption: "एक डेंटल इम्प्लांट की विज़िट, और मोगा से उनकी योजना",
      columns: ["चरण", "क्या होता है", "मोगा से योजना"],
      rows: [
        ["1. जाँच", "डॉ. साहू दाँत, मसूड़े और हड्डी देखते हैं, ज़रूरत हो तो X-ray के साथ।", "जाने से पहले ख़र्च और विज़िट की सूची लिखित में माँगें।"],
        ["2. इम्प्लांट लगाना", "जगह को सुन्न करके जबड़े में इम्प्लांट लगाया जाता है।", "अगला दिन हल्का रखें, और कुछ दिन नरम खाने की तैयारी रखें।"],
        ["घर पर ठीक होना", "हड्डी इम्प्लांट से जुड़ती है, आम तौर पर 3 से 4 महीनों में। हड्डी लगानी (bone grafting) पड़े तो समय ज़्यादा लगता है।", "जब तक बीच में जाँच के लिए न कहा जाए, सफ़र की ज़रूरत नहीं। कोई चिंता हो तो क्लिनिक को मैसेज करें।"],
        ["3. क्राउन का नाप", "नाप लिया जाता है ताकि क्राउन आपकी बाइट और दाँतों के रंग से मिले।", "यह समय तब लें जब डॉ. साहू बता दें कि इम्प्लांट ठीक से जुड़ गया है।"],
        ["4. क्राउन लगाना", "क्राउन लगाकर बाइट ठीक की जाती है।", "नाप से आम तौर पर 7 से 14 दिन बाद।"],
        ["हर 6 महीने", "इम्प्लांट, मसूड़ों और बाकी दाँतों की जाँच।", "इम्प्लांट की वारंटी जारी रखने के लिए ज़रूरी।"],
      ],
    },
    link: { href: "/hi/services/dental-implants", label: "इम्प्लांट कैसे काम करता है, और ख़र्च किससे बदलता है" },
    faqs: [
      {
        question: "एक इम्प्लांट के लिए मोगा से कितने चक्कर लगते हैं?",
        answer:
          "आम तौर पर कम से कम चार: लिखित योजना के साथ जाँच, इम्प्लांट लगाना, क्राउन का नाप, और क्राउन लगाना। सबसे लंबा अंतर इम्प्लांट और क्राउन के बीच 3 से 4 महीने का है। आपकी अपनी तारीख़ें आपकी लिखित योजना में होंगी।",
      },
      {
        question: "अगर विज़िट के बीच कोई तकलीफ़ हो जाए?",
        answer: `पहले क्लिनिक को ${phone} पर कॉल या WhatsApp करें। अगर सूजन फैल रही है, बुख़ार है, या ख़ून बंद नहीं हो रहा, तो सफ़र का इंतज़ार न करें: मोगा में पास के दाँतों के डॉक्टर या अस्पताल जाएँ, और बाद में हमें बताएँ।`,
      },
      {
        question: "अगर मैं मोगा में रहता हूँ, तो क्या इम्प्लांट की वारंटी लागू है?",
        answer:
          "हाँ। चुने गए इम्प्लांट के अनुसार 5 साल, 10 साल या उम्र भर की वारंटी होती है। इसे जारी रखने के लिए हर 6 महीने क्लिनिक में जाँच ज़रूरी है, इसलिए साल में दो चक्कर और जोड़ लें।",
      },
    ],
  },

  malerkotla: {
    summary: "नया या ढीला डेन्चर? मलेरकोटला से विज़िट, कदम-दर-कदम।",
    eyebrow: "डेन्चर, विज़िट-दर-विज़िट",
    heading: "मलेरकोटला से नया डेन्चर: हर विज़िट में क्या होता है",
    lead: "नया डेन्चर बनने में आम तौर पर कुछ हफ़्ते लगते हैं, और हर कदम अगले से पहले आपके मुँह में देखा जाता है। अगर पुराना डेन्चर सिर्फ़ ढीला है, तो हो सकता है नए की ज़रूरत न पड़े: कई बार उसी की अंदरूनी परत ठीक (reline) हो जाती है, इसलिए पहली विज़िट में उसे साथ लाएँ।",
    table: {
      caption: "नए डेन्चर की विज़िट, और हर एक में क्या मदद करता है",
      columns: ["विज़िट", "क्या होता है", "क्या मदद करता है"],
      rows: [
        ["1. जाँच", "डॉ. साहू मसूड़े, बचे हुए दाँत और पुराना डेन्चर देखकर विकल्प समझाते हैं।", "पुराना डेन्चर, पिछले X-ray और दवाइयों की सूची साथ लाएँ।"],
        ["2. नाप", "मुँह का नाप लिया जाता है, और दोनों जबड़े कैसे मिलते हैं यह दर्ज किया जाता है।", "पुरानी फ़ोटो जिसमें आपके अपने दाँत दिखते हों, आकार मिलाने में मदद करती है।"],
        ["3. पहनकर देखना", "जहाँ यह कदम ज़रूरी है, डेन्चर पूरा होने से पहले आप दाँत पहनकर देखते हैं।", "किसी अपने को साथ लाएँ जिसकी राय पर भरोसा हो। बदलाव इस समय आसान है।"],
        ["4. फ़िटिंग", "डेन्चर फ़िट किया जाता है, और आपको पहनना, उतारना और साफ़ करना सिखाया जाता है।", "नरम खाने से शुरू करें, छोटे-छोटे टुकड़े करके।"],
        ["5. सुधार", "जहाँ चुभता है वहाँ ठीक किया जाता है। पहले कुछ हफ़्तों में यह आम बात है।", "उस दिन डेन्चर पहनकर आएँ, ताकि चुभने वाली जगह दिख सके।"],
      ],
    },
    link: { href: "/hi/services/dentures-bridges", label: "RedCity में डेन्चर और ब्रिज" },
    faqs: [
      {
        question: "मेरा डेन्चर ढीला है। क्या नया बनवाना पड़ेगा?",
        answer:
          "हमेशा नहीं। सालों में मसूड़े और हड्डी घटते हैं, इसलिए जो डेन्चर पहले ठीक बैठता था वह खिसकने लग सकता है। हो सकता है सिर्फ़ रीलाइनिंग की ज़रूरत हो, यानी अंदर का हिस्सा मसूड़ों के अनुसार दोबारा ठीक करना। अगर डेन्चर घिसा या टूटा हुआ है तो नया ठीक रह सकता है, और नीचे के डेन्चर को 2 से 4 इम्प्लांट टिकाकर रख सकते हैं।",
      },
      {
        question: "नया डेन्चर बनने में कितना समय लगता है?",
        answer:
          "नाप से फ़िटिंग तक आम तौर पर कुछ हफ़्ते, और फिर उससे खाने और बोलने की आदत पड़ने में कुछ हफ़्ते और।",
      },
      {
        question: "क्या बुज़ुर्ग माता-पिता के लिए मलेरकोटला से चक्कर कम हो सकते हैं?",
        answer:
          "कॉल करते समय क्लिनिक को बताएँ। पहले WhatsApp पर फ़ोटो भेजने से, और पहली विज़िट में पुराना डेन्चर, रिपोर्ट और दवाइयों की सूची लाने से, एक चक्कर बच सकता है। जो कदम मुँह में देखने पड़ते हैं, उनके लिए आना ही पड़ता है।",
      },
    ],
  },
};

const PLANS: Record<SiteLang, Record<string, AreaPlan>> = { en: EN, pa: PA, hi: HI };

export function areaPlan(lang: SiteLang, slug: string): AreaPlan {
  return PLANS[lang][slug];
}
