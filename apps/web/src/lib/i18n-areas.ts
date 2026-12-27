import { areas, type Area } from "./areas";
import { business } from "./business";
import type { Lang } from "./i18n";
import { UI } from "./i18n-content";
import { warrantyCheckupMonths } from "./policies";
import { formatRupees, implantFromFee, priceGuide, routineFees } from "./pricing";

/**
 * Punjabi and Hindi versions of the /areas pages, at /pa/areas, /hi/areas
 * and /<lang>/areas/<town>.
 * Same facts as the English pages (lib/areas.ts); prices, hours and the
 * photo-review sentence come from lib/ so they never drift. When an English
 * town intro or tip changes, change it here too.
 */

const ui = UI.pa;
const phone = business.telephoneShort;
const checkup = formatRupees(routineFees.checkup);
const cleaning = formatRupees(routineFees.cleaning);
const implantFrom = formatRupees(implantFromFee);
const crown = (item: string) => {
  const p = priceGuide.find((r) => r.item === item)?.price;
  return p ? formatRupees(p) : "";
};
const pfm = crown("PFM crown");
const zirconia = crown("Zirconia crown");

/** Town-specific text, translated from lib/areas.ts. */
const TOWN_PA: Record<string, { district: string; intro: string; tip: { title: string; body: string } }> = {
  ludhiana: {
    district: "ਲੁਧਿਆਣਾ ਜ਼ਿਲ੍ਹਾ",
    intro:
      "RedCity ਲੁਧਿਆਣਾ ਦੇ ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ ਵਿੱਚ, ਸਾਊਥ ਮਾਡਲ ਟਾਊਨ ਦੇ ਨੇੜੇ ਹੈ। ਫ਼ੀਸਾਂ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਦਿੱਤੀਆਂ ਹਨ, ਇਲਾਜ ਜਾਂਚ ਅਤੇ ਲਿਖਤੀ ਅੰਦਾਜ਼ੇ ਤੋਂ ਬਾਅਦ ਹੀ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਤੁਹਾਨੂੰ ਦੇਖਣ ਵਾਲੇ ਡਾਕਟਰ ਪ੍ਰੋਸਥੋਡੌਂਟਿਸਟ ਹਨ — ਦੰਦਾਂ ਦੀ ਬਹਾਲੀ ਅਤੇ ਗੁੰਮ ਦੰਦਾਂ ਦੀ ਥਾਂ ਨਵੇਂ ਦੰਦ ਲਗਾਉਣ ਦੀ ਯੋਜਨਾ ਬਣਾਉਣ ਵਾਲੇ ਸਪੈਸ਼ਲਿਸਟ।",
    tip: {
      title: "ਸਿਰਫ਼ ਗਲੀ ਦੇ ਨਾਮ ਦੀ ਬਜਾਏ Google ਪਿੰਨ ਵਰਤੋ",
      body: "ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ ਅਤੇ ਸਾਊਥ ਮਾਡਲ ਟਾਊਨ ਨਾਲ-ਨਾਲ ਹਨ, ਅਤੇ ਨਾਮ ਅਕਸਰ ਰਲ ਜਾਂਦੇ ਹਨ। ਸਹੀ ਦਰਵਾਜ਼ੇ ਲਈ ਇਸ ਪੰਨੇ ਉੱਤੇ ਦਿੱਤਾ Google Maps ਲਿੰਕ ਖੋਲ੍ਹੋ।",
    },
  },
  jagraon: {
    district: "ਲੁਧਿਆਣਾ ਜ਼ਿਲ੍ਹਾ",
    intro:
      "ਜੇ ਤੁਸੀਂ ਜਗਰਾਉਂ ਜਾਂ ਇਸਦੇ ਆਲੇ-ਦੁਆਲੇ ਰਹਿੰਦੇ ਹੋ ਅਤੇ ਤੁਹਾਨੂੰ ਇਮਪਲਾਂਟ, ਕ੍ਰਾਊਨ (ਕੈਪ), ਨਵਾਂ ਡੈਂਚਰ ਜਾਂ ਪੂਰੇ ਮੂੰਹ ਦਾ ਇਲਾਜ ਚਾਹੀਦਾ ਹੈ, ਤਾਂ ਇਹ ਪੰਨਾ ਦੱਸਦਾ ਹੈ ਕਿ ਲੁਧਿਆਣਾ ਦੇ RedCity ਵਿੱਚ ਇਸਦਾ ਕਿੰਨਾ ਖ਼ਰਚਾ ਹੈ ਅਤੇ ਮੁਲਾਕਾਤਾਂ ਦੀ ਯੋਜਨਾ ਕਿਵੇਂ ਬਣਾਈਏ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਸਫ਼ਰ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ੈਸਲਾ ਕਰ ਸਕੋ।",
    tip: {
      title: "ਦਿਨ ਦੀ ਪਹਿਲੀ ਜਾਂ ਆਖ਼ਰੀ ਮੁਲਾਕਾਤ ਮੰਗੋ",
      body: "ਜਗਰਾਉਂ ਤੋਂ ਆ ਰਹੇ ਹੋ ਤਾਂ ਕਾਲ ਕਰਦੇ ਸਮੇਂ ਸਵੇਰ ਜਾਂ ਸ਼ਾਮ ਦਾ ਸਮਾਂ ਮੰਗੋ, ਤਾਂ ਜੋ ਮੁਲਾਕਾਤ ਕੰਮ ਜਾਂ ਬੱਸ ਦੇ ਸਮੇਂ ਨਾਲ ਮੇਲ ਖਾ ਜਾਵੇ।",
    },
  },
  "mullanpur-dakha": {
    district: "ਲੁਧਿਆਣਾ ਜ਼ਿਲ੍ਹਾ",
    intro:
      "ਮੁੱਲਾਂਪੁਰ ਦਾਖਾ ਅਤੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਪਿੰਡਾਂ ਦੇ ਪਰਿਵਾਰਾਂ ਲਈ: ਲੁਧਿਆਣਾ ਦਾ RedCity ਆਪਣੀਆਂ ਫ਼ੀਸਾਂ ਔਨਲਾਈਨ ਦੱਸਦਾ ਹੈ ਅਤੇ ਕਿਸੇ ਵੀ ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਲਿਖਤੀ ਅੰਦਾਜ਼ਾ ਦਿੰਦਾ ਹੈ, ਤਾਂ ਜੋ ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਖ਼ਰਚਾ ਸਾਫ਼ ਹੋਵੇ।",
    tip: {
      title: "ਪਰਿਵਾਰ ਦੀਆਂ ਜਾਂਚਾਂ ਇਕੱਠੀਆਂ ਬੁੱਕ ਕਰੋ",
      body: "ਜੇ ਪਰਿਵਾਰ ਦੇ ਕਈ ਜੀਆਂ ਦੀ ਜਾਂਚ ਹੋਣੀ ਹੈ, ਤਾਂ ਇੱਕ ਤੋਂ ਬਾਅਦ ਇੱਕ ਸਮਾਂ ਬੁੱਕ ਕਰਵਾਓ, ਤਾਂ ਜੋ ਸਭ ਦੀ ਜਾਂਚ ਇੱਕੋ ਗੇੜੇ ਵਿੱਚ ਹੋ ਜਾਵੇ।",
    },
  },
  phillaur: {
    district: "ਜਲੰਧਰ ਜ਼ਿਲ੍ਹਾ",
    intro:
      "ਫਿਲੌਰ ਜਲੰਧਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਹੈ, ਸਤਲੁਜ ਦੇ ਦੂਜੇ ਕੰਢੇ, ਲੁਧਿਆਣਾ ਦੇ ਸਾਹਮਣੇ। ਇਹ ਪੰਨਾ RedCity ਦੀਆਂ ਦੱਸੀਆਂ ਫ਼ੀਸਾਂ, ਇਲਾਜ ਦੀ ਯੋਜਨਾ ਕਿਵੇਂ ਬਣਦੀ ਹੈ, ਅਤੇ ਫਿਲੌਰ ਤੋਂ ਮੁਲਾਕਾਤਾਂ ਦੀ ਯੋਜਨਾ ਬਾਰੇ ਦੱਸਦਾ ਹੈ।",
    tip: {
      title: "ਪਹਿਲੇ ਗੇੜੇ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ੋਟੋਆਂ ਭੇਜੋ",
      body: "WhatsApp ਉੱਤੇ ਫ਼ੋਟੋਆਂ ਭੇਜ ਕੇ ਤੁਸੀਂ ਸਫ਼ਰ ਦਾ ਫ਼ੈਸਲਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਡਾ. ਸਾਹੂ ਦੀ ਗੱਲ ਸੁਣ ਸਕਦੇ ਹੋ, ਤਾਂ ਜੋ ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਪੂਰੀ ਜਾਂਚ ਲਈ ਹੋਵੇ, ਸਿਰਫ਼ ਪਹਿਲੀ ਨਜ਼ਰ ਲਈ ਨਹੀਂ।",
    },
  },
  moga: {
    district: "ਮੋਗਾ ਜ਼ਿਲ੍ਹਾ",
    intro:
      "ਮੋਗਾ ਦੇ ਜੋ ਮਰੀਜ਼ ਇਮਪਲਾਂਟ, ਡੈਂਚਰ ਜਾਂ ਪੂਰੇ ਮੂੰਹ ਦੇ ਇਲਾਜ ਬਾਰੇ ਸੋਚ ਰਹੇ ਹਨ, ਉਹ ਅਕਸਰ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਪੂਰਾ ਖ਼ਰਚਾ ਅਤੇ ਮੁਲਾਕਾਤਾਂ ਦੀ ਗਿਣਤੀ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹਨ। ਇਹ ਪੰਨਾ RedCity ਦੀਆਂ ਦੱਸੀਆਂ ਫ਼ੀਸਾਂ ਅਤੇ ਮੋਗਾ ਤੋਂ ਮੁਲਾਕਾਤਾਂ ਦੀ ਯੋਜਨਾ ਬਣਾਉਣ ਦਾ ਸੌਖਾ ਤਰੀਕਾ ਦੱਸਦਾ ਹੈ।",
    tip: {
      title: "ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਮੁਲਾਕਾਤਾਂ ਦੀ ਯੋਜਨਾ ਬਣਾਓ",
      body: "ਇਮਪਲਾਂਟ ਅਤੇ ਪੂਰੇ ਮੂੰਹ ਦੇ ਇਲਾਜ ਵਿੱਚ ਇੱਕ ਤੋਂ ਵੱਧ ਮੁਲਾਕਾਤਾਂ ਲੱਗਦੀਆਂ ਹਨ, ਵਿਚਕਾਰ ਠੀਕ ਹੋਣ ਦਾ ਸਮਾਂ ਹੁੰਦਾ ਹੈ। ਲਿਖਤੀ ਅੰਦਾਜ਼ੇ ਦੇ ਨਾਲ ਮੁਲਾਕਾਤਾਂ ਦੀ ਪੂਰੀ ਯੋਜਨਾ ਵੀ ਮੰਗੋ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਮੋਗਾ ਤੋਂ ਗੇੜਿਆਂ ਦੀ ਪਹਿਲਾਂ ਹੀ ਯੋਜਨਾ ਬਣਾ ਸਕੋ।",
    },
  },
  malerkotla: {
    district: "ਮਾਲੇਰਕੋਟਲਾ ਜ਼ਿਲ੍ਹਾ",
    intro:
      "ਮਾਲੇਰਕੋਟਲਾ ਦੇ ਉਹਨਾਂ ਮਰੀਜ਼ਾਂ ਲਈ ਜੋ ਗੁੰਮ ਦੰਦਾਂ, ਢਿੱਲੇ ਡੈਂਚਰ ਜਾਂ ਘਸੇ ਹੋਏ ਦੰਦਾਂ ਬਾਰੇ ਸਪੈਸ਼ਲਿਸਟ ਡਾਕਟਰ ਦੀ ਰਾਇ ਚਾਹੁੰਦੇ ਹਨ: ਇਹ ਪੰਨਾ ਲੁਧਿਆਣਾ ਵਿੱਚ RedCity ਦੀਆਂ ਦੱਸੀਆਂ ਫ਼ੀਸਾਂ ਅਤੇ WhatsApp ਫ਼ੋਟੋਆਂ ਤੋਂ ਇਲਾਜ ਤੱਕ ਦੇ ਕਦਮ ਦੱਸਦਾ ਹੈ।",
    tip: {
      title: "ਪੁਰਾਣੀਆਂ ਰਿਪੋਰਟਾਂ ਅਤੇ ਡੈਂਚਰ ਨਾਲ ਲਿਆਓ",
      body: "ਪਿਛਲੇ X-ray, ਦਵਾਈਆਂ ਦੀਆਂ ਪਰਚੀਆਂ, ਅਤੇ ਜੇ ਤੁਸੀਂ ਡੈਂਚਰ ਪਾਉਂਦੇ ਹੋ ਤਾਂ ਉਹ ਵੀ ਨਾਲ ਲਿਆਓ। ਇਸ ਨਾਲ ਡਾ. ਸਾਹੂ ਦੋ ਦੀ ਬਜਾਏ ਇੱਕ ਮੁਲਾਕਾਤ ਵਿੱਚ ਯੋਜਨਾ ਬਣਾ ਸਕਦੇ ਹਨ।",
    },
  },
};

export interface LocalArea {
  area: Area;
  name: string;
  district: string;
  intro: string;
  tip: { title: string; body: string };
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  directions: string;
  pricesHeading: string;
  stepsEyebrow: string;
  steps: { title: string; body: string }[];
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  photoHeading: string;
  whatsappMessage: string;
}

function paArea(slug: string): LocalArea | undefined {
  const area = areas.find((a) => a.slug === slug);
  const t = TOWN_PA[slug];
  if (!area || !t) return undefined;
  const n = area.punjabi;
  const local = !!area.local;
  return {
    area,
    name: n,
    district: t.district,
    intro: t.intro,
    tip: t.tip,
    title: local
      ? `ਲੁਧਿਆਣਾ ਵਿੱਚ ਦੰਦਾਂ ਦਾ ਡਾਕਟਰ, ਫ਼ੀਸਾਂ ਪਹਿਲਾਂ ਦੱਸ ਕੇ · ਇਮਪਲਾਂਟ ${implantFrom} ਤੋਂ`
      : `${n} ਦੇ ਮਰੀਜ਼ਾਂ ਲਈ ਦੰਦਾਂ ਦਾ ਡਾਕਟਰ · ਇਮਪਲਾਂਟ ${implantFrom} ਤੋਂ`,
    description: local
      ? `RedCity Dental Care, ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ, ਲੁਧਿਆਣਾ: ਜਾਂਚ ${checkup}, ਇਮਪਲਾਂਟ ${implantFrom} ਤੋਂ, ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਲਿਖਤੀ ਅੰਦਾਜ਼ਾ, ਡਾ. ਅਰਵਿੰਦ ਸਾਹੂ, MDS (Prosthodontics) ਨਾਲ।`
      : `${n} ਤੋਂ ਦੰਦਾਂ ਦਾ ਇਲਾਜ ਕਰਵਾਉਣਾ ਹੈ? ਲੁਧਿਆਣਾ ਦਾ RedCity ਆਪਣੀਆਂ ਫ਼ੀਸਾਂ ਦੱਸਦਾ ਹੈ (ਜਾਂਚ ${checkup}, ਇਮਪਲਾਂਟ ${implantFrom} ਤੋਂ) ਅਤੇ ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਲਿਖਤੀ ਅੰਦਾਜ਼ਾ ਦਿੰਦਾ ਹੈ।`,
    eyebrow: local ? "ਲੁਧਿਆਣਾ" : `${n} ਦੇ ਮਰੀਜ਼ਾਂ ਲਈ`,
    h1: local ? "ਲੁਧਿਆਣਾ ਵਿੱਚ ਦੰਦਾਂ ਦਾ ਡਾਕਟਰ, ਜੋ ਖ਼ਰਚਾ ਪਹਿਲਾਂ ਦੱਸਦਾ ਹੈ" : `${n} ਦੇ ਮਰੀਜ਼ਾਂ ਲਈ ਦੰਦਾਂ ਦਾ ਇਲਾਜ, ਖ਼ਰਚਾ ਪਹਿਲਾਂ ਦੱਸ ਕੇ`,
    directions: local ? "ਰਸਤਾ ਦੇਖੋ" : `${n} ਤੋਂ ਰਸਤਾ ਦੇਖੋ`,
    pricesHeading: local ? "ਇਲਾਜ ਦਾ ਖ਼ਰਚਾ" : `${n} ਅਤੇ ਲੁਧਿਆਣਾ ਲਈ ਇੱਕੋ ਜਿਹੀਆਂ ਫ਼ੀਸਾਂ`,
    stepsEyebrow: local ? "ਤੁਹਾਡੀ ਪਹਿਲੀ ਮੁਲਾਕਾਤ" : `${n} ਤੋਂ ਮੁਲਾਕਾਤਾਂ ਦੀ ਯੋਜਨਾ`,
    steps: [
      { title: "WhatsApp ਉੱਤੇ 3 ਫ਼ੋਟੋਆਂ ਭੇਜੋ", body: `ਸਾਹਮਣੇ ਤੋਂ ਮੁਸਕਾਨ, ਉੱਪਰਲੇ ਦੰਦ, ਹੇਠਲੇ ਦੰਦ। ${ui.photoText}` },
      { title: local ? "ਸਮਾਂ ਬੁੱਕ ਕਰੋ" : "ਸਫ਼ਰ ਤੋਂ ਪਹਿਲਾਂ ਸਮਾਂ ਬੁੱਕ ਕਰੋ", body: `${phone} ਉੱਤੇ ਕਾਲ ਕਰੋ। ਕਲੀਨਿਕ ਦਾ ਸਮਾਂ: ${ui.hoursValue}।` },
      {
        title: "ਜਾਂਚ ਅਤੇ ਲਿਖਤੀ ਅੰਦਾਜ਼ਾ",
        body: `ਜਾਂਚ ਦੀ ਫ਼ੀਸ ${checkup} ਹੈ। X-ray ਸਿਰਫ਼ ਲੋੜ ਪੈਣ ਉੱਤੇ ਹੀ ਲਿਆ ਜਾਂਦਾ ਹੈ। ਤੁਹਾਨੂੰ ਤੁਹਾਡੇ ਵਿਕਲਪ ਅਤੇ ਉਹਨਾਂ ਦਾ ਖ਼ਰਚਾ ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਮਿਲਦਾ ਹੈ, ਅਤੇ ਤੁਹਾਡੀ ਸਹਿਮਤੀ ਤੋਂ ਬਿਨਾਂ ਕੁਝ ਸ਼ੁਰੂ ਨਹੀਂ ਹੁੰਦਾ।`,
      },
      {
        title: "ਯੋਜਨਾ ਅਨੁਸਾਰ ਮੁਲਾਕਾਤਾਂ ਵਿੱਚ ਇਲਾਜ",
        body: "ਪੁੱਛੋ ਕਿ ਤੁਹਾਡੇ ਇਲਾਜ ਲਈ ਕਿੰਨੀਆਂ ਮੁਲਾਕਾਤਾਂ ਲੱਗਣਗੀਆਂ ਅਤੇ ਉਹਨਾਂ ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੋਵੇਗਾ। ਇਮਪਲਾਂਟ ਅਤੇ ਪੂਰੇ ਮੂੰਹ ਦੇ ਇਲਾਜ ਵਿੱਚ ਕਈ ਮੁਲਾਕਾਤਾਂ ਲੱਗਦੀਆਂ ਹਨ, ਵਿਚਕਾਰ ਠੀਕ ਹੋਣ ਦਾ ਸਮਾਂ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਗੇੜਿਆਂ ਦੀ ਯੋਜਨਾ ਪਹਿਲਾਂ ਬਣਾ ਲਓ।",
      },
    ],
    faqHeading: local ? "ਲੁਧਿਆਣਾ ਦੇ ਮਰੀਜ਼ਾਂ ਦੇ ਸਵਾਲ" : `${n} ਦੇ ਮਰੀਜ਼ਾਂ ਦੇ ਸਵਾਲ`,
    faqs: [
      local
        ? {
            question: "ਲੁਧਿਆਣਾ ਵਿੱਚ RedCity Dental Care ਕਿੱਥੇ ਹੈ?",
            answer: `${ui.whereValue}। ਸਮਾਂ: ${ui.hoursValue}। ਇਸ ਪੰਨੇ ਉੱਤੇ ਦਿੱਤਾ Google Maps ਲਿੰਕ ਤੁਹਾਡੀ ਥਾਂ ਤੋਂ ਰਸਤਾ ਦਿਖਾਉਂਦਾ ਹੈ।`,
          }
        : {
            question: `ਕੀ ${n} ਵਿੱਚ RedCity ਦਾ ਕੋਈ ਕਲੀਨਿਕ ਹੈ?`,
            answer: `ਨਹੀਂ। RedCity ਦਾ ਇੱਕੋ ਕਲੀਨਿਕ ਹੈ: ${ui.whereValue}। ${n} ਤੋਂ ਇਲਾਜ ਲਈ ਲੁਧਿਆਣਾ ਵਾਲੇ ਕਲੀਨਿਕ ਆਉਣਾ ਹੁੰਦਾ ਹੈ; ਇਸ ਪੰਨੇ ਉੱਤੇ ਦਿੱਤਾ Google Maps ਲਿੰਕ ${n} ਤੋਂ ਰਸਤਾ ਦਿਖਾਉਂਦਾ ਹੈ।`,
          },
      {
        question: local ? "ਲੁਧਿਆਣਾ ਵਿੱਚ ਡੈਂਟਲ ਇਮਪਲਾਂਟ ਦਾ ਕਿੰਨਾ ਖ਼ਰਚਾ ਹੈ?" : `${n} ਦੇ ਮਰੀਜ਼ ਲਈ ਡੈਂਟਲ ਇਮਪਲਾਂਟ ਦਾ ਕਿੰਨਾ ਖ਼ਰਚਾ ਹੈ?`,
        answer: `RedCity ਵਿੱਚ ਡੈਂਟਲ ਇਮਪਲਾਂਟ ${implantFrom} ਪ੍ਰਤੀ ਇਮਪਲਾਂਟ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ। ਤੁਸੀਂ ਕਿਤੇ ਵੀ ਰਹਿੰਦੇ ਹੋ, ਫ਼ੀਸ ਇੱਕੋ ਹੈ। ਕੁੱਲ ਖ਼ਰਚਾ ਇਮਪਲਾਂਟਾਂ ਦੀ ਗਿਣਤੀ, ਇਮਪਲਾਂਟ ਦੀ ਕਿਸਮ ਅਤੇ ਹੱਡੀ ਲਗਾਉਣ (bone grafting) ਦੀ ਲੋੜ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ, ਅਤੇ ਜਾਂਚ ਤੋਂ ਬਾਅਦ, ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ, ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਮਿਲਦਾ ਹੈ।`,
      },
      {
        question: "ਜਾਂਚ ਦੀ ਫ਼ੀਸ ਕਿੰਨੀ ਹੈ?",
        answer: `ਡਾ. ਅਰਵਿੰਦ ਸਾਹੂ ਨਾਲ ਜਾਂਚ ਦੀ ਫ਼ੀਸ ${checkup} ਹੈ। ਉਹ ਤੁਹਾਡੇ ਦੰਦ ਦੇਖਦੇ ਹਨ, ਦੱਸਦੇ ਹਨ ਕਿ ਕੀ ਕਰਨ ਦੀ ਲੋੜ ਹੈ (ਜੇ ਕੋਈ ਹੈ), ਅਤੇ ਹਰ ਵਿਕਲਪ ਦਾ ਖ਼ਰਚਾ ਦੱਸਦੇ ਹਨ।`,
      },
      ...(pfm && zirconia
        ? [
            {
              question: "ਕ੍ਰਾਊਨ (ਕੈਪ) ਦਾ ਕਿੰਨਾ ਖ਼ਰਚਾ ਹੈ?",
              answer: `PFM ਕ੍ਰਾਊਨ ${pfm} ਪ੍ਰਤੀ ਦੰਦ ਤੋਂ, ਅਤੇ ਜ਼ਿਰਕੋਨੀਆ ਕ੍ਰਾਊਨ ${zirconia} ਪ੍ਰਤੀ ਦੰਦ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ।`,
            },
          ]
        : []),
      {
        question: local ? "ਕੀ ਬੁੱਕ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਡਾ. ਸਾਹੂ ਮੇਰੇ ਦੰਦ ਦੇਖ ਸਕਦੇ ਹਨ?" : `ਕੀ ${n} ਤੋਂ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਡਾ. ਸਾਹੂ ਮੇਰੇ ਦੰਦ ਦੇਖ ਸਕਦੇ ਹਨ?`,
        answer: `ਹਾਂ। WhatsApp ਉੱਤੇ 3 ਸਾਫ਼ ਫ਼ੋਟੋਆਂ ਭੇਜੋ (ਸਾਹਮਣੇ ਤੋਂ ਮੁਸਕਾਨ, ਉੱਪਰਲੇ ਦੰਦ, ਹੇਠਲੇ ਦੰਦ)। ${ui.photoText} ਇਲਾਜ ਦੀ ਸਲਾਹ ਕਲੀਨਿਕ ਵਿੱਚ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਹੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।`,
      },
      {
        question: "ਜੇ ਮੈਂ ਲੁਧਿਆਣਾ ਤੋਂ ਬਾਹਰ ਰਹਿੰਦਾ ਹਾਂ, ਤਾਂ ਕੀ ਇਮਪਲਾਂਟ ਦੀ ਵਾਰੰਟੀ ਲਾਗੂ ਹੈ?",
        answer: `ਹਾਂ। ਚੁਣੇ ਗਏ ਇਮਪਲਾਂਟ ਮੁਤਾਬਕ 5 ਸਾਲ, 10 ਸਾਲ ਜਾਂ ਉਮਰ ਭਰ ਦੀ ਵਾਰੰਟੀ ਹੁੰਦੀ ਹੈ। ਇਸਨੂੰ ਜਾਰੀ ਰੱਖਣ ਲਈ ਹਰ ${warrantyCheckupMonths} ਮਹੀਨੇ ਕਲੀਨਿਕ ਵਿੱਚ ਜਾਂਚ ਜ਼ਰੂਰੀ ਹੈ, ਇਸ ਲਈ ਉਹਨਾਂ ਗੇੜਿਆਂ ਦੀ ਵੀ ਯੋਜਨਾ ਬਣਾਓ।`,
      },
      { question: "ਕਲੀਨਿਕ ਵਿੱਚ ਕਿਹੜੀਆਂ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਗੱਲ ਹੋ ਸਕਦੀ ਹੈ?", answer: `${ui.languagesValue}।` },
    ],
    photoHeading: local ? ui.photoHeading : `${n} ਵਿੱਚ ਹੋ? ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ੋਟੋਆਂ ਭੇਜੋ।`,
    whatsappMessage: local
      ? ui.photoMessage
      : `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਡਾ. ਸਾਹੂ, ਮੈਂ ${n} ਤੋਂ ਹਾਂ। ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ ਮੇਰੇ ਦੰਦਾਂ ਦੀਆਂ 3 ਫ਼ੋਟੋਆਂ ਦੇਖੋ: ਸਾਹਮਣੇ ਤੋਂ ਮੁਸਕਾਨ, ਉੱਪਰਲੇ ਦੰਦ ਅਤੇ ਹੇਠਲੇ ਦੰਦ।`,
  };
}

/** Shared Punjabi labels for the town pages and the /pa/areas hub. */
const PA_AREAS_UI = {
  home: ui.home,
  areas: "ਇਲਾਕੇ",
  sendPhotos: "ਪਹਿਲਾਂ ਫ਼ੋਟੋਆਂ ਭੇਜੋ",
  clinic: "ਕਲੀਨਿਕ",
  checkupLabel: "ਜਾਂਚ",
  implantsLabel: "ਇਮਪਲਾਂਟ, ਤੋਂ",
  call: `ਕਾਲ ਕਰੋ ${phone}`,
  pricesEyebrow: "ਫ਼ੀਸਾਂ",
  pricesText:
    "ਇਹ ਕਲੀਨਿਕ ਦੀਆਂ ਦੱਸੀਆਂ ਫ਼ੀਸਾਂ ਹਨ। ਜਿੱਥੇ ਖ਼ਰਚਾ ਤੁਹਾਡੇ ਦੰਦਾਂ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ, ਉੱਥੇ ਜਾਂਚ ਤੋਂ ਬਾਅਦ, ਇਲਾਜ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ, ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ।",
  fullPriceList: "ਪੂਰੀ ਫ਼ੀਸ ਸੂਚੀ ਅਤੇ ਭੁਗਤਾਨ",
  stepsHeading: "ਚਾਰ ਕਦਮ, ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਖ਼ਰਚਾ ਸਾਫ਼",
  tip: "ਸੁਝਾਅ:",
  treatmentsEyebrow: "ਇਲਾਜ",
  treatmentsHeading: "ਪ੍ਰੋਸਥੋਡੌਂਟਿਸਟ ਨਾਲ ਇਲਾਜ",
  inEnglish: "(ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ)",
  questions: ui.questions,
  otherTowns: "ਹੋਰ ਸ਼ਹਿਰਾਂ ਦੇ ਪੰਨੇ",
  readInEnglish: ui.readInEnglish,
  registrationLabel: ui.registrationLabel,
  disclaimer: ui.disclaimer,
  photoText: ui.photoText,
  photoButton: ui.photoButton,
  whereValue: ui.whereValue,
  hubTitle: "ਲੁਧਿਆਣਾ, ਜਗਰਾਉਂ, ਮੋਗਾ, ਮਾਲੇਰਕੋਟਲਾ ਅਤੇ ਫਿਲੌਰ ਲਈ ਦੰਦਾਂ ਦਾ ਡਾਕਟਰ",
  hubDescription: `RedCity Dental Care, ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ, ਲੁਧਿਆਣਾ — ਲੁਧਿਆਣਾ, ਮੁੱਲਾਂਪੁਰ ਦਾਖਾ, ਜਗਰਾਉਂ, ਫਿਲੌਰ, ਮੋਗਾ ਅਤੇ ਮਾਲੇਰਕੋਟਲਾ ਦੇ ਮਰੀਜ਼ਾਂ ਲਈ। ਜਾਂਚ ${checkup}, ਇਮਪਲਾਂਟ ${implantFrom} ਤੋਂ।`,
  hubH1: "ਲੁਧਿਆਣਾ ਵਿੱਚ ਇੱਕ ਕਲੀਨਿਕ, ਆਲੇ-ਦੁਆਲੇ ਦੇ ਸ਼ਹਿਰਾਂ ਦੇ ਮਰੀਜ਼ਾਂ ਲਈ",
  hubLead: `RedCity ਦਾ ਇੱਕੋ ਕਲੀਨਿਕ ਹੈ: ${ui.whereValue}। ਹੇਠਾਂ ਹਰ ਪੰਨੇ ਉੱਤੇ ਫ਼ੀਸਾਂ, ਉਸ ਸ਼ਹਿਰ ਤੋਂ Google Maps ਰਸਤਾ, ਅਤੇ ਮੁਲਾਕਾਤਾਂ ਦੀ ਸੌਖੀ ਯੋਜਨਾ ਹੈ।`,
};

/** Fee rows in Punjabi (no X-ray charges: Dr. Sahu, 14 Nov 2026). */
const PA_FEES: { item: string; price: string; note?: string }[] = [
  { item: ui.fees.checkup, price: checkup },
  { item: ui.fees.cleaning, price: cleaning },
  ...(pfm ? [{ item: ui.fees.pfm, price: pfm, note: `${ui.fees.from} · ${ui.fees.perTooth}` }] : []),
  ...(zirconia ? [{ item: ui.fees.zirconia, price: zirconia, note: `${ui.fees.from} · ${ui.fees.perTooth}` }] : []),
  { item: ui.fees.implants, price: implantFrom, note: `${ui.fees.from} · ${ui.fees.perImplant}` },
  { item: ui.fees.others, price: ui.fees.afterExam },
];

/** Treatments to link, with their Punjabi page where one exists. */
const PA_TREATMENTS: { label: string; href: string; line: string; english?: boolean }[] = [
  { label: "ਡੈਂਟਲ ਇਮਪਲਾਂਟ", href: "/pa/services/dental-implants", line: `${implantFrom} ਤੋਂ, ਪ੍ਰਤੀ ਇਮਪਲਾਂਟ` },
  { label: "ਡੈਂਚਰ ਅਤੇ ਬ੍ਰਿਜ", href: "/pa/services/dentures-bridges", line: ui.fees.afterExam },
  { label: "ਪੂਰੇ ਮੂੰਹ ਦਾ ਇਲਾਜ", href: "/pa/services/full-mouth-rehabilitation", line: "ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਵੇਰਵੇ ਸਮੇਤ ਲਿਖਤੀ ਯੋਜਨਾ" },
  { label: "ਰੂਟ ਕੈਨਾਲ ਇਲਾਜ", href: "/pa/services/root-canal-treatment", line: ui.fees.afterExam },
  ...(pfm && zirconia
    ? [{ label: "ਕ੍ਰਾਊਨ (ਕੈਪ)", href: "/services/crowns", line: `PFM ${pfm} ਤੋਂ, ਜ਼ਿਰਕੋਨੀਆ ${zirconia} ਤੋਂ`, english: true }]
    : []),
  { label: "ਗੁਣਵੱਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਜਾਂਚਾਂ", href: "/quality-and-safety", line: "ਕਲੀਨਿਕ ਵਿੱਚ ਕੀ ਉਮੀਦ ਰੱਖੀਏ, ਅਤੇ ਕੀ ਪੁੱਛੀਏ", english: true },
];

/** hreflang for a town page (or the hub when slug is null): English, Punjabi and Hindi. */
export function areaAlternates(slug: string | null) {
  const path = slug ? `/areas/${slug}` : "/areas";
  return {
    "en-IN": `${business.siteUrl}${path}`,
    "pa-IN": `${business.siteUrl}/pa${path}`,
    "hi-IN": `${business.siteUrl}/hi${path}`,
    "x-default": `${business.siteUrl}${path}`,
  };
}

/* ------------------------------------------------------------------ Hindi */

const uiHi = UI.hi;

/** Town-specific text in Hindi, translated from lib/areas.ts. */
const TOWN_HI: Record<string, { district: string; intro: string; tip: { title: string; body: string } }> = {
  ludhiana: {
    district: "लुधियाना ज़िला",
    intro:
      "RedCity लुधियाना के साउथ मॉडल ग्राम में, साउथ मॉडल टाउन के पास है। फ़ीस आने से पहले ही वेबसाइट पर दी गई है, इलाज जाँच और लिखित अनुमान के बाद ही शुरू होता है, और आपको देखने वाले डॉक्टर प्रोस्थोडॉन्टिस्ट हैं — दाँतों की बहाली और गुम दाँतों की जगह नए दाँत लगाने की योजना बनाने वाले स्पेशलिस्ट।",
    tip: {
      title: "सिर्फ़ गली के नाम की बजाय Google पिन इस्तेमाल करें",
      body: "साउथ मॉडल ग्राम और साउथ मॉडल टाउन साथ-साथ हैं, और नाम अक्सर मिल जाते हैं। सही दरवाज़े के लिए इस पेज पर दिया Google Maps लिंक खोलें।",
    },
  },
  jagraon: {
    district: "लुधियाना ज़िला",
    intro:
      "अगर आप जगराओं या उसके आस-पास रहते हैं और आपको इम्प्लांट, क्राउन (कैप), नया डेन्चर या पूरे मुँह का इलाज चाहिए, तो यह पेज बताता है कि लुधियाना के RedCity में इसका कितना ख़र्च है और विज़िट की योजना कैसे बनाएँ, ताकि आप सफ़र से पहले फ़ैसला कर सकें।",
    tip: {
      title: "दिन की पहली या आख़िरी अपॉइंटमेंट माँगें",
      body: "जगराओं से आ रहे हैं तो कॉल करते समय सुबह या शाम का समय माँगें, ताकि अपॉइंटमेंट काम या बस के समय से मेल खा जाए।",
    },
  },
  "mullanpur-dakha": {
    district: "लुधियाना ज़िला",
    intro:
      "मुल्लांपुर दाखा और आस-पास के गाँवों के परिवारों के लिए: लुधियाना का RedCity अपनी फ़ीस ऑनलाइन बताता है और किसी भी इलाज से पहले लिखित अनुमान देता है, ताकि पहली विज़िट से पहले ही ख़र्च साफ़ हो।",
    tip: {
      title: "परिवार की जाँच एक साथ बुक करें",
      body: "अगर परिवार के कई लोगों की जाँच होनी है, तो एक के बाद एक समय बुक कराएँ, ताकि सबकी जाँच एक ही चक्कर में हो जाए।",
    },
  },
  phillaur: {
    district: "जालंधर ज़िला",
    intro:
      "फिल्लौर जालंधर ज़िले में है, सतलुज के दूसरे किनारे, लुधियाना के सामने। यह पेज RedCity की बताई फ़ीस, इलाज की योजना कैसे बनती है, और फिल्लौर से विज़िट की योजना के बारे में बताता है।",
    tip: {
      title: "पहले चक्कर से पहले फ़ोटो भेजें",
      body: "WhatsApp पर फ़ोटो भेजकर आप सफ़र का फ़ैसला करने से पहले डॉ. साहू की बात सुन सकते हैं, ताकि पहली विज़िट पूरी जाँच के लिए हो, सिर्फ़ पहली नज़र के लिए नहीं।",
    },
  },
  moga: {
    district: "मोगा ज़िला",
    intro:
      "मोगा के जो मरीज़ इम्प्लांट, डेन्चर या पूरे मुँह के इलाज के बारे में सोच रहे हैं, वे अक्सर शुरू करने से पहले पूरा ख़र्च और विज़िट की गिनती जानना चाहते हैं। यह पेज RedCity की बताई फ़ीस और मोगा से विज़िट की योजना बनाने का आसान तरीका बताता है।",
    tip: {
      title: "शुरू करने से पहले विज़िट की योजना बनाएँ",
      body: "इम्प्लांट और पूरे मुँह के इलाज में एक से ज़्यादा विज़िट लगती हैं, बीच में ठीक होने का समय होता है। लिखित अनुमान के साथ विज़िट की पूरी योजना भी माँगें, ताकि आप मोगा से चक्करों की पहले से योजना बना सकें।",
    },
  },
  malerkotla: {
    district: "मलेरकोटला ज़िला",
    intro:
      "मलेरकोटला के उन मरीज़ों के लिए जो गुम दाँतों, ढीले डेन्चर या घिसे हुए दाँतों के बारे में स्पेशलिस्ट डॉक्टर की राय चाहते हैं: यह पेज लुधियाना में RedCity की बताई फ़ीस और WhatsApp फ़ोटो से इलाज तक के कदम बताता है।",
    tip: {
      title: "पुरानी रिपोर्ट और डेन्चर साथ लाएँ",
      body: "पिछले X-ray, दवाइयों की पर्चियाँ, और अगर आप डेन्चर पहनते हैं तो वह भी साथ लाएँ। इससे डॉ. साहू दो की बजाय एक विज़िट में योजना बना सकते हैं।",
    },
  },
};

function hiArea(slug: string): LocalArea | undefined {
  const area = areas.find((a) => a.slug === slug);
  const t = TOWN_HI[slug];
  if (!area || !t) return undefined;
  const n = area.hindi;
  const local = !!area.local;
  return {
    area,
    name: n,
    district: t.district,
    intro: t.intro,
    tip: t.tip,
    title: local
      ? `लुधियाना में दाँतों के डॉक्टर, फ़ीस पहले बताकर · इम्प्लांट ${implantFrom} से`
      : `${n} के मरीज़ों के लिए दाँतों के डॉक्टर · इम्प्लांट ${implantFrom} से`,
    description: local
      ? `RedCity Dental Care, साउथ मॉडल ग्राम, लुधियाना: जाँच ${checkup}, इम्प्लांट ${implantFrom} से, इलाज से पहले लिखित अनुमान, डॉ. अरविंद साहू, MDS (Prosthodontics) के साथ।`
      : `${n} से दाँतों का इलाज करवाना है? लुधियाना का RedCity अपनी फ़ीस बताता है (जाँच ${checkup}, इम्प्लांट ${implantFrom} से) और इलाज से पहले लिखित अनुमान देता है।`,
    eyebrow: local ? "लुधियाना" : `${n} के मरीज़ों के लिए`,
    h1: local ? "लुधियाना में दाँतों के डॉक्टर, जो ख़र्च पहले बताते हैं" : `${n} के मरीज़ों के लिए दाँतों का इलाज, ख़र्च पहले बताकर`,
    directions: local ? "रास्ता देखें" : `${n} से रास्ता देखें`,
    pricesHeading: local ? "इलाज का ख़र्च" : `${n} और लुधियाना के लिए एक जैसी फ़ीस`,
    stepsEyebrow: local ? "आपकी पहली विज़िट" : `${n} से विज़िट की योजना`,
    steps: [
      { title: "WhatsApp पर 3 फ़ोटो भेजें", body: `सामने से मुस्कान, ऊपर के दाँत, नीचे के दाँत। ${uiHi.photoText}` },
      { title: local ? "समय बुक करें" : "सफ़र से पहले समय बुक करें", body: `${phone} पर कॉल करें। क्लिनिक का समय: ${uiHi.hoursValue}।` },
      {
        title: "जाँच और लिखित अनुमान",
        body: `जाँच की फ़ीस ${checkup} है। X-ray सिर्फ़ ज़रूरत पड़ने पर ही लिया जाता है। आपको आपके विकल्प और उनका ख़र्च लिखित में मिलता है, और आपकी सहमति के बिना कुछ शुरू नहीं होता।`,
      },
      {
        title: "योजना के अनुसार विज़िट में इलाज",
        body: "पूछें कि आपके इलाज में कितनी विज़िट लगेंगी और उनके बीच कितना अंतर होगा। इम्प्लांट और पूरे मुँह के इलाज में कई विज़िट लगती हैं, बीच में ठीक होने का समय होता है, इसलिए चक्करों की योजना पहले बना लें।",
      },
    ],
    faqHeading: local ? "लुधियाना के मरीज़ों के सवाल" : `${n} के मरीज़ों के सवाल`,
    faqs: [
      local
        ? {
            question: "लुधियाना में RedCity Dental Care कहाँ है?",
            answer: `${uiHi.whereValue}। समय: ${uiHi.hoursValue}। इस पेज पर दिया Google Maps लिंक आपकी जगह से रास्ता दिखाता है।`,
          }
        : {
            question: `क्या ${n} में RedCity का कोई क्लिनिक है?`,
            answer: `नहीं। RedCity का एक ही क्लिनिक है: ${uiHi.whereValue}। ${n} से इलाज के लिए लुधियाना वाले क्लिनिक आना होता है; इस पेज पर दिया Google Maps लिंक ${n} से रास्ता दिखाता है।`,
          },
      {
        question: local ? "लुधियाना में डेंटल इम्प्लांट का कितना ख़र्च है?" : `${n} के मरीज़ के लिए डेंटल इम्प्लांट का कितना ख़र्च है?`,
        answer: `RedCity में डेंटल इम्प्लांट ${implantFrom} प्रति इम्प्लांट से शुरू होते हैं। आप कहीं भी रहते हों, फ़ीस एक ही है। कुल ख़र्च इम्प्लांट की गिनती, इम्प्लांट के प्रकार और हड्डी लगाने (bone grafting) की ज़रूरत पर निर्भर करता है, और जाँच के बाद, इलाज से पहले, लिखित में मिलता है।`,
      },
      {
        question: "जाँच की फ़ीस कितनी है?",
        answer: `डॉ. अरविंद साहू से जाँच की फ़ीस ${checkup} है। वे आपके दाँत देखते हैं, बताते हैं कि क्या करने की ज़रूरत है (अगर कोई है), और हर विकल्प का ख़र्च बताते हैं।`,
      },
      ...(pfm && zirconia
        ? [
            {
              question: "क्राउन (कैप) का कितना ख़र्च है?",
              answer: `PFM क्राउन ${pfm} प्रति दाँत से, और ज़िरकोनिया क्राउन ${zirconia} प्रति दाँत से शुरू होते हैं।`,
            },
          ]
        : []),
      {
        question: local ? "क्या बुक करने से पहले डॉ. साहू मेरे दाँत देख सकते हैं?" : `क्या ${n} से आने से पहले डॉ. साहू मेरे दाँत देख सकते हैं?`,
        answer: `हाँ। WhatsApp पर 3 साफ़ फ़ोटो भेजें (सामने से मुस्कान, ऊपर के दाँत, नीचे के दाँत)। ${uiHi.photoText} इलाज की सलाह क्लिनिक में जाँच के बाद ही दी जाती है।`,
      },
      {
        question: "अगर मैं लुधियाना से बाहर रहता हूँ, तो क्या इम्प्लांट की वारंटी लागू है?",
        answer: `हाँ। चुने गए इम्प्लांट के अनुसार 5 साल, 10 साल या उम्र भर की वारंटी होती है। इसे जारी रखने के लिए हर ${warrantyCheckupMonths} महीने क्लिनिक में जाँच ज़रूरी है, इसलिए उन चक्करों की भी योजना बनाएँ।`,
      },
      { question: "क्लिनिक में किन भाषाओं में बात हो सकती है?", answer: `${uiHi.languagesValue}।` },
    ],
    photoHeading: local ? uiHi.photoHeading : `${n} में हैं? आने से पहले फ़ोटो भेजें।`,
    whatsappMessage: local
      ? uiHi.photoMessage
      : `नमस्ते डॉ. साहू, मैं ${n} से हूँ। आने से पहले कृपया मेरे दाँतों की 3 फ़ोटो देखें: सामने से मुस्कान, ऊपर के दाँत और नीचे के दाँत।`,
  };
}

const HI_AREAS_UI: typeof PA_AREAS_UI = {
  home: uiHi.home,
  areas: "इलाके",
  sendPhotos: "पहले फ़ोटो भेजें",
  clinic: "क्लिनिक",
  checkupLabel: "जाँच",
  implantsLabel: "इम्प्लांट, से",
  call: `कॉल करें ${phone}`,
  pricesEyebrow: "फ़ीस",
  pricesText:
    "ये क्लिनिक की बताई फ़ीस हैं। जहाँ ख़र्च आपके दाँतों पर निर्भर करता है, वहाँ जाँच के बाद, इलाज शुरू होने से पहले, लिखित में बताया जाता है।",
  fullPriceList: "पूरी फ़ीस सूची और भुगतान",
  stepsHeading: "चार कदम, इलाज से पहले ख़र्च साफ़",
  tip: "सुझाव:",
  treatmentsEyebrow: "इलाज",
  treatmentsHeading: "प्रोस्थोडॉन्टिस्ट के साथ इलाज",
  inEnglish: "(अंग्रेज़ी में)",
  questions: uiHi.questions,
  otherTowns: "दूसरे शहरों के पेज",
  readInEnglish: uiHi.readInEnglish,
  registrationLabel: uiHi.registrationLabel,
  disclaimer: uiHi.disclaimer,
  photoText: uiHi.photoText,
  photoButton: uiHi.photoButton,
  whereValue: uiHi.whereValue,
  hubTitle: "लुधियाना, जगराओं, मोगा, मलेरकोटला और फिल्लौर के लिए दाँतों के डॉक्टर",
  hubDescription: `RedCity Dental Care, साउथ मॉडल ग्राम, लुधियाना — लुधियाना, मुल्लांपुर दाखा, जगराओं, फिल्लौर, मोगा और मलेरकोटला के मरीज़ों के लिए। जाँच ${checkup}, इम्प्लांट ${implantFrom} से।`,
  hubH1: "लुधियाना में एक क्लिनिक, आस-पास के शहरों के मरीज़ों के लिए",
  hubLead: `RedCity का एक ही क्लिनिक है: ${uiHi.whereValue}। नीचे हर पेज पर फ़ीस, उस शहर से Google Maps रास्ता, और विज़िट की आसान योजना है।`,
};

/** Fee rows in Hindi (no X-ray charges: Dr. Sahu, 14 Nov 2026). */
const HI_FEES: typeof PA_FEES = [
  { item: uiHi.fees.checkup, price: checkup },
  { item: uiHi.fees.cleaning, price: cleaning },
  ...(pfm ? [{ item: uiHi.fees.pfm, price: pfm, note: `${uiHi.fees.from} · ${uiHi.fees.perTooth}` }] : []),
  ...(zirconia ? [{ item: uiHi.fees.zirconia, price: zirconia, note: `${uiHi.fees.from} · ${uiHi.fees.perTooth}` }] : []),
  { item: uiHi.fees.implants, price: implantFrom, note: `${uiHi.fees.from} · ${uiHi.fees.perImplant}` },
  { item: uiHi.fees.others, price: uiHi.fees.afterExam },
];

const HI_TREATMENTS: typeof PA_TREATMENTS = [
  { label: "डेंटल इम्प्लांट", href: "/hi/services/dental-implants", line: `${implantFrom} से, प्रति इम्प्लांट` },
  { label: "डेन्चर और ब्रिज", href: "/hi/services/dentures-bridges", line: uiHi.fees.afterExam },
  { label: "पूरे मुँह का इलाज", href: "/hi/services/full-mouth-rehabilitation", line: "इलाज से पहले विवरण सहित लिखित योजना" },
  { label: "रूट कैनाल इलाज", href: "/hi/services/root-canal-treatment", line: uiHi.fees.afterExam },
  ...(pfm && zirconia
    ? [{ label: "क्राउन (कैप)", href: "/services/crowns", line: `PFM ${pfm} से, ज़िरकोनिया ${zirconia} से`, english: true }]
    : []),
  { label: "गुणवत्ता और सुरक्षा जाँच", href: "/quality-and-safety", line: "क्लिनिक में क्या उम्मीद रखें, और क्या पूछें", english: true },
];

/* --------------------------------------------------------------- lookups */

export function localArea(lang: Lang, slug: string): LocalArea | undefined {
  return lang === "pa" ? paArea(slug) : hiArea(slug);
}

/** A town's name in a language (Punjabi or Hindi script). */
export function townName(lang: Lang, area: { punjabi: string; hindi: string }) {
  return lang === "pa" ? area.punjabi : area.hindi;
}

export const AREAS_UI: Record<Lang, typeof PA_AREAS_UI> = { pa: PA_AREAS_UI, hi: HI_AREAS_UI };
export const AREA_FEES: Record<Lang, typeof PA_FEES> = { pa: PA_FEES, hi: HI_FEES };
export const AREA_TREATMENTS: Record<Lang, typeof PA_TREATMENTS> = { pa: PA_TREATMENTS, hi: HI_TREATMENTS };
