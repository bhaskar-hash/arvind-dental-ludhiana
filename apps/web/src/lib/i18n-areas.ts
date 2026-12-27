import { areas, type Area } from "./areas";
import { business } from "./business";
import { UI } from "./i18n-content";
import { warrantyCheckupMonths } from "./policies";
import { formatRupees, implantFromFee, priceGuide, routineFees } from "./pricing";

/**
 * Punjabi versions of the /areas pages, at /pa/areas and /pa/areas/<town>.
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
const TOWN: Record<string, { district: string; intro: string; tip: { title: string; body: string } }> = {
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

export interface PaArea {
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

export function paArea(slug: string): PaArea | undefined {
  const area = areas.find((a) => a.slug === slug);
  const t = TOWN[slug];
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
export const PA_AREAS_UI = {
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
export const PA_FEES: { item: string; price: string; note?: string }[] = [
  { item: ui.fees.checkup, price: checkup },
  { item: ui.fees.cleaning, price: cleaning },
  ...(pfm ? [{ item: ui.fees.pfm, price: pfm, note: `${ui.fees.from} · ${ui.fees.perTooth}` }] : []),
  ...(zirconia ? [{ item: ui.fees.zirconia, price: zirconia, note: `${ui.fees.from} · ${ui.fees.perTooth}` }] : []),
  { item: ui.fees.implants, price: implantFrom, note: `${ui.fees.from} · ${ui.fees.perImplant}` },
  { item: ui.fees.others, price: ui.fees.afterExam },
];

/** Treatments to link, with their Punjabi page where one exists. */
export const PA_TREATMENTS: { label: string; href: string; line: string; english?: boolean }[] = [
  { label: "ਡੈਂਟਲ ਇਮਪਲਾਂਟ", href: "/pa/services/dental-implants", line: `${implantFrom} ਤੋਂ, ਪ੍ਰਤੀ ਇਮਪਲਾਂਟ` },
  { label: "ਡੈਂਚਰ ਅਤੇ ਬ੍ਰਿਜ", href: "/pa/services/dentures-bridges", line: ui.fees.afterExam },
  { label: "ਪੂਰੇ ਮੂੰਹ ਦਾ ਇਲਾਜ", href: "/pa/services/full-mouth-rehabilitation", line: "ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਵੇਰਵੇ ਸਮੇਤ ਲਿਖਤੀ ਯੋਜਨਾ" },
  { label: "ਰੂਟ ਕੈਨਾਲ ਇਲਾਜ", href: "/pa/services/root-canal-treatment", line: ui.fees.afterExam },
  ...(pfm && zirconia
    ? [{ label: "ਕ੍ਰਾਊਨ (ਕੈਪ)", href: "/services/crowns", line: `PFM ${pfm} ਤੋਂ, ਜ਼ਿਰਕੋਨੀਆ ${zirconia} ਤੋਂ`, english: true }]
    : []),
  { label: "ਗੁਣਵੱਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਜਾਂਚਾਂ", href: "/quality-and-safety", line: "ਕਲੀਨਿਕ ਵਿੱਚ ਕੀ ਉਮੀਦ ਰੱਖੀਏ, ਅਤੇ ਕੀ ਪੁੱਛੀਏ", english: true },
];

/** hreflang for a town page (or the hub when slug is null): English and Punjabi only. */
export function areaAlternates(slug: string | null) {
  const path = slug ? `/areas/${slug}` : "/areas";
  return {
    "en-IN": `${business.siteUrl}${path}`,
    "pa-IN": `${business.siteUrl}/pa${path}`,
    "x-default": `${business.siteUrl}${path}`,
  };
}
