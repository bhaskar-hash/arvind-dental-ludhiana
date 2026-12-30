import type { Lang, LocalizedPath } from "./i18n";

/** The footer on Punjabi and Hindi pages. Same facts and rules as the English one (SiteFooter.tsx). */
interface FooterText {
  about: string;
  treatments: string;
  patients: string;
  /** Pages that exist only in English. */
  english: string;
  towns: string;
  book: string;
  privacy: string;
  policies: string;
  treatmentLinks: { path: LocalizedPath; label: string }[];
  patientLinks: { path: LocalizedPath; label: string }[];
  englishLinks: { href: string; label: string }[];
}

export const FOOTER_TEXT: Record<Lang, FooterText> = {
  pa: {
    about: "ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ, ਲੁਧਿਆਣਾ ਵਿੱਚ ਪ੍ਰੋਸਥੋਡੌਂਟਿਸਟ ਦਾ ਦੰਦਾਂ ਦਾ ਕਲੀਨਿਕ।",
    treatments: "ਇਲਾਜ",
    patients: "ਮਰੀਜ਼ਾਂ ਲਈ",
    english: "ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ",
    towns: "ਆਲੇ-ਦੁਆਲੇ ਦੇ ਸ਼ਹਿਰ",
    book: "ਸਮਾਂ ਬੁੱਕ ਕਰੋ",
    privacy: "ਪ੍ਰਾਈਵੇਸੀ ਪਾਲਿਸੀ",
    policies: "ਕਲੀਨਿਕ ਦੇ ਨਿਯਮ",
    treatmentLinks: [
      { path: "/services", label: "ਸਾਰੇ ਇਲਾਜ" },
      { path: "/services/dental-implants", label: "ਦੰਦਾਂ ਦੇ ਇਮਪਲਾਂਟ" },
      { path: "/services/dentures-bridges", label: "ਡੈਂਚਰ ਅਤੇ ਬ੍ਰਿਜ" },
      { path: "/services/root-canal-treatment", label: "ਰੂਟ ਕੈਨਾਲ ਇਲਾਜ" },
      { path: "/services/full-mouth-rehabilitation", label: "ਪੂਰੇ ਮੂੰਹ ਦਾ ਇਲਾਜ" },
    ],
    patientLinks: [
      { path: "/cost-and-payment", label: "ਫ਼ੀਸਾਂ ਅਤੇ ਪਲਾਨ" },
      { path: "/about", label: "ਡਾ. ਸਾਹੂ ਬਾਰੇ" },
      { path: "/location", label: "ਪਤਾ ਅਤੇ ਸਮਾਂ" },
    ],
    englishLinks: [
      { href: "/quality-and-safety", label: "ਗੁਣਵੱਤਾ ਅਤੇ ਸੁਰੱਖਿਆ" },
      { href: "/resources#emergency", label: "ਦੰਦਾਂ ਦੀ ਮੁੱਢਲੀ ਸਹਾਇਤਾ (first aid)" },
      { href: "/resources", label: "ਸਵਾਲ-ਜਵਾਬ" },
      { href: "/blog", label: "ਲੇਖ" },
    ],
  },
  hi: {
    about: "साउथ मॉडल ग्राम, लुधियाना में प्रोस्थोडॉन्टिस्ट का दाँतों का क्लिनिक।",
    treatments: "इलाज",
    patients: "मरीज़ों के लिए",
    english: "अंग्रेज़ी में",
    towns: "आस-पास के शहर",
    book: "समय बुक करें",
    privacy: "प्राइवेसी पॉलिसी",
    policies: "क्लिनिक के नियम",
    treatmentLinks: [
      { path: "/services", label: "सभी इलाज" },
      { path: "/services/dental-implants", label: "दाँतों के इम्प्लांट" },
      { path: "/services/dentures-bridges", label: "डेन्चर और ब्रिज" },
      { path: "/services/root-canal-treatment", label: "रूट कैनाल इलाज" },
      { path: "/services/full-mouth-rehabilitation", label: "पूरे मुँह का इलाज" },
    ],
    patientLinks: [
      { path: "/cost-and-payment", label: "फ़ीस और प्लान" },
      { path: "/about", label: "डॉ. साहू के बारे में" },
      { path: "/location", label: "पता और समय" },
    ],
    englishLinks: [
      { href: "/quality-and-safety", label: "गुणवत्ता और सुरक्षा" },
      { href: "/resources#emergency", label: "दाँतों की प्राथमिक चिकित्सा (first aid)" },
      { href: "/resources", label: "सवाल-जवाब" },
      { href: "/blog", label: "लेख" },
    ],
  },
};
