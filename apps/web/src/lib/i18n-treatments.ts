import { business } from "./business";
import type { Lang } from "./i18n";

/**
 * Every treatment in Punjabi and Hindi, for /pa/services and /hi/services.
 * Same groups and facts as the English /services page (lib/services.ts), one
 * short line each. `path` is the English page: treatments that have their own
 * Punjabi and Hindi page link to it, and the rest link to the English page and
 * say so.
 */

type Text = { title: string; body: string };

interface Treatment {
  path: string;
  /** ServiceIcon name. */
  icon: string;
  pa: Text;
  hi: Text;
}

interface TreatmentGroup {
  id: string;
  heading: Record<Lang, string>;
  items: Treatment[];
}

const phone = business.telephoneShort;

export const TREATMENT_GROUPS: TreatmentGroup[] = [
  {
    id: "replace-missing-teeth",
    heading: { pa: "ਗੁੰਮ ਦੰਦਾਂ ਦੀ ਥਾਂ", hi: "खोए हुए दाँतों की जगह" },
    items: [
      {
        path: "/services/dental-implants",
        icon: "dental-implants",
        pa: { title: "ਦੰਦਾਂ ਦੇ ਇਮਪਲਾਂਟ", body: "ਗੁੰਮ ਦੰਦ ਦੀ ਜੜ੍ਹ ਦੀ ਥਾਂ ਟਾਈਟੇਨੀਅਮ ਦਾ ਪੋਸਟ ਲੱਗਦਾ ਹੈ, ਅਤੇ ਉਸ ਉੱਤੇ ਤੁਹਾਡੇ ਨਾਪ ਦਾ ਕ੍ਰਾਊਨ।" },
        hi: { title: "दाँतों के इम्प्लांट", body: "खोए हुए दाँत की जड़ की जगह टाइटेनियम का पोस्ट लगता है, और उस पर आपके नाप का क्राउन।" },
      },
      {
        path: "/services/dentures-bridges",
        icon: "dentures-bridges",
        pa: { title: "ਡੈਂਚਰ ਅਤੇ ਬ੍ਰਿਜ", body: "ਬਿਨਾਂ ਇਮਪਲਾਂਟ ਗੁੰਮ ਦੰਦਾਂ ਦੀ ਥਾਂ। ਬ੍ਰਿਜ ਨਾਲ ਦੇ ਦੰਦਾਂ ਨਾਲ ਪੱਕਾ ਲੱਗਦਾ ਹੈ; ਡੈਂਚਰ ਸਫ਼ਾਈ ਲਈ ਕੱਢਿਆ ਜਾ ਸਕਦਾ ਹੈ।" },
        hi: { title: "डेन्चर और ब्रिज", body: "बिना इम्प्लांट खोए हुए दाँतों की जगह। ब्रिज बगल के दाँतों से पक्का जुड़ता है; डेन्चर सफ़ाई के लिए निकाला जा सकता है।" },
      },
      {
        path: "/services/full-mouth-rehabilitation",
        icon: "full-mouth-rehabilitation",
        pa: { title: "ਪੂਰੇ ਮੂੰਹ ਦਾ ਇਲਾਜ", body: "ਜਦੋਂ ਬਹੁਤ ਸਾਰੇ ਦੰਦ ਘਿਸੇ, ਟੁੱਟੇ ਜਾਂ ਗੁੰਮ ਹੋਣ, ਤਾਂ ਦੋਵੇਂ ਜਬਾੜਿਆਂ ਦਾ ਇਲਾਜ ਇੱਕੋ ਯੋਜਨਾ ਨਾਲ।" },
        hi: { title: "पूरे मुँह का इलाज", body: "जब बहुत से दाँत घिसे, टूटे या खोए हुए हों, तो दोनों जबड़ों का इलाज एक ही योजना से।" },
      },
      {
        path: "/services/crowns",
        icon: "crowns",
        pa: { title: "ਕ੍ਰਾਊਨ (ਕੈਪ)", body: "ਟੁੱਟੇ, ਕਮਜ਼ੋਰ ਜਾਂ ਰੂਟ ਕੈਨਾਲ ਹੋਏ ਦੰਦ ਉੱਤੇ ਤੁਹਾਡੇ ਨਾਪ ਦੀ ਕੈਪ, ਜੋ ਉਸਨੂੰ ਮਜ਼ਬੂਤੀ ਅਤੇ ਸ਼ਕਲ ਵਾਪਸ ਦਿੰਦੀ ਹੈ।" },
        hi: { title: "क्राउन (कैप)", body: "टूटे, कमज़ोर या रूट कैनाल हुए दाँत पर आपके नाप की कैप, जो उसे मज़बूती और आकार वापस देती है।" },
      },
    ],
  },
  {
    id: "treat-and-protect",
    heading: { pa: "ਇਲਾਜ ਅਤੇ ਬਚਾਅ", hi: "इलाज और बचाव" },
    items: [
      {
        path: "/services/root-canal-treatment",
        icon: "root-canal-treatment",
        pa: { title: "ਰੂਟ ਕੈਨਾਲ ਇਲਾਜ", body: "ਦੰਦ ਦੇ ਅੰਦਰ ਦੀ ਖ਼ਰਾਬ ਨਸ ਕੱਢ ਕੇ ਥਾਂ ਸਾਫ਼ ਅਤੇ ਬੰਦ ਕੀਤੀ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਜੋ ਤੁਹਾਡਾ ਆਪਣਾ ਦੰਦ ਬਚਿਆ ਰਹੇ।" },
        hi: { title: "रूट कैनाल इलाज", body: "दाँत के अंदर की ख़राब नस निकालकर जगह साफ़ और बंद की जाती है, ताकि आपका अपना दाँत बचा रहे।" },
      },
      {
        path: "/services/tooth-fillings",
        icon: "tooth-fillings",
        pa: { title: "ਫ਼ਿਲਿੰਗ (ਦੰਦ ਭਰਨਾ)", body: "ਕੀੜਾ ਲੱਗੇ ਦੰਦ ਦਾ ਖ਼ਰਾਬ ਹਿੱਸਾ ਸਾਫ਼ ਕਰਕੇ ਥਾਂ ਦੰਦ ਦੇ ਰੰਗ ਦੀ ਸਮੱਗਰੀ ਨਾਲ ਭਰੀ ਜਾਂਦੀ ਹੈ।" },
        hi: { title: "फ़िलिंग (दाँत भरना)", body: "कीड़ा लगे दाँत का ख़राब हिस्सा साफ़ करके जगह दाँत के रंग की सामग्री से भरी जाती है।" },
      },
      {
        path: "/services/teeth-cleaning",
        icon: "teeth-cleaning",
        pa: { title: "ਦੰਦਾਂ ਦੀ ਸਫ਼ਾਈ (ਸਕੇਲਿੰਗ)", body: "ਦੰਦਾਂ ਉੱਤੇ ਜੰਮੀ ਪੱਥਰੀ (ਟਾਰਟਰ) ਬੁਰਸ਼ ਨਾਲ ਨਹੀਂ ਉਤਰਦੀ। ਸਕੇਲਿੰਗ ਅਤੇ ਪਾਲਿਸ਼ ਨਾਲ ਉਹ ਸਾਫ਼ ਹੁੰਦੀ ਹੈ।" },
        hi: { title: "दाँतों की सफ़ाई (स्केलिंग)", body: "दाँतों पर जमी पथरी (टार्टर) ब्रश से नहीं उतरती। स्केलिंग और पॉलिश से वह साफ़ होती है।" },
      },
      {
        path: "/services/tooth-extraction",
        icon: "tooth-extraction",
        pa: { title: "ਦੰਦ ਕਢਵਾਉਣਾ ਅਤੇ ਅਕਲ ਦਾੜ੍ਹ", body: "ਜਦੋਂ ਦੰਦ ਬਚਾਇਆ ਨਾ ਜਾ ਸਕੇ, ਜਾਂ ਅਕਲ ਦਾੜ੍ਹ ਵਾਰ-ਵਾਰ ਤਕਲੀਫ਼ ਦੇਵੇ। ਪਹਿਲਾਂ ਥਾਂ ਸੁੰਨ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।" },
        hi: { title: "दाँत निकलवाना और अक्ल दाढ़", body: "जब दाँत बचाया न जा सके, या अक्ल दाढ़ बार-बार तकलीफ़ दे। पहले जगह सुन्न की जाती है।" },
      },
      {
        path: "/services#routine-check-ups",
        icon: "routine-check-ups",
        pa: { title: "ਨਿਯਮਤ ਜਾਂਚ", body: "ਕੀੜਾ, ਮਸੂੜਿਆਂ ਦੀ ਸਮੱਸਿਆ ਜਾਂ ਘਿਸੀ ਹੋਈ ਫ਼ਿਲਿੰਗ ਸ਼ੁਰੂ ਵਿੱਚ ਹੀ ਫੜੀ ਜਾਂਦੀ ਹੈ, ਜਦੋਂ ਇਲਾਜ ਛੋਟਾ ਹੁੰਦਾ ਹੈ। ਬਹੁਤੇ ਲੋਕਾਂ ਲਈ ਹਰ 6 ਮਹੀਨੇ ਠੀਕ ਹੈ।" },
        hi: { title: "नियमित जाँच", body: "कीड़ा, मसूड़ों की समस्या या घिसी हुई फ़िलिंग शुरू में ही पकड़ी जाती है, जब इलाज छोटा होता है। ज़्यादातर लोगों के लिए हर 6 महीने ठीक है।" },
      },
      {
        path: "/services/laser-dentistry",
        icon: "laser-dentistry",
        pa: { title: "ਮਸੂੜਿਆਂ ਦਾ ਲੇਜ਼ਰ ਇਲਾਜ", body: "ਮਸੂੜਿਆਂ ਦੀਆਂ ਕੁਝ ਸਮੱਸਿਆਵਾਂ ਲਈ। ਹਰ ਵਾਰ ਲੇਜ਼ਰ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ; ਡਾ. ਸਾਹੂ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਦੱਸਦੇ ਹਨ।" },
        hi: { title: "मसूड़ों का लेज़र इलाज", body: "मसूड़ों की कुछ समस्याओं के लिए। हर बार लेज़र की ज़रूरत नहीं होती; डॉ. साहू जाँच के बाद बताते हैं।" },
      },
      {
        path: "/services/paediatric-dentistry",
        icon: "paediatric-dentistry",
        pa: { title: "ਬੱਚਿਆਂ ਦੇ ਦੰਦ", body: "ਬੱਚੇ ਦੀ ਰਫ਼ਤਾਰ ਨਾਲ ਜਾਂਚ, ਫ਼ਿਲਿੰਗ ਅਤੇ ਸੀਲੈਂਟ। ਮਾਪੇ ਹਰ ਫ਼ੈਸਲੇ ਵਿੱਚ ਨਾਲ ਹੁੰਦੇ ਹਨ।" },
        hi: { title: "बच्चों के दाँत", body: "बच्चे की रफ़्तार से जाँच, फ़िलिंग और सीलेंट। माता-पिता हर फ़ैसले में साथ होते हैं।" },
      },
      {
        path: "/services/emergency-dental-care",
        icon: "emergency-dental-care",
        pa: { title: "ਦੰਦਾਂ ਦੀ ਐਮਰਜੈਂਸੀ", body: `ਤੇਜ਼ ਦਰਦ, ਸੋਜ, ਜਾਂ ਟੁੱਟਿਆ ਜਾਂ ਨਿਕਲ ਗਿਆ ਦੰਦ: ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ${phone} ਉੱਤੇ ਕਾਲ ਕਰੋ।` },
        hi: { title: "दाँतों की इमरजेंसी", body: `तेज़ दर्द, सूजन, या टूटा या निकला हुआ दाँत: आने से पहले ${phone} पर कॉल करें।` },
      },
      {
        path: "/services#mouth-guards-night-guards",
        icon: "mouth-guards-night-guards",
        pa: { title: "ਮਾਊਥ ਗਾਰਡ ਅਤੇ ਨਾਈਟ ਗਾਰਡ", body: "ਤੁਹਾਡੇ ਦੰਦਾਂ ਦੇ ਨਾਪ ਦਾ ਗਾਰਡ, ਖੇਡਣ ਵੇਲੇ ਜਾਂ ਰਾਤ ਨੂੰ ਦੰਦ ਪੀਸਣ ਵੇਲੇ ਦੰਦਾਂ ਦੇ ਬਚਾਅ ਲਈ।" },
        hi: { title: "माउथ गार्ड और नाइट गार्ड", body: "आपके दाँतों के नाप का गार्ड, खेलते समय या रात में दाँत पीसते समय दाँतों के बचाव के लिए।" },
      },
    ],
  },
  {
    id: "improve-your-smile",
    heading: { pa: "ਦੰਦਾਂ ਦਾ ਰੰਗ ਅਤੇ ਸ਼ਕਲ", hi: "दाँतों का रंग और आकार" },
    items: [
      {
        path: "/services/teeth-whitening",
        icon: "teeth-whitening",
        pa: { title: "ਦੰਦ ਚਿੱਟੇ ਕਰਨਾ (ਵਾਈਟਨਿੰਗ)", body: "ਉਮਰ, ਚਾਹ-ਕੌਫ਼ੀ ਜਾਂ ਸਿਗਰਟ ਨਾਲ ਗੂੜ੍ਹੇ ਹੋਏ ਦੰਦਾਂ ਦਾ ਰੰਗ ਹਲਕਾ ਕਰਨਾ। ਪਹਿਲਾਂ ਦੰਦ ਅਤੇ ਮਸੂੜੇ ਜਾਂਚੇ ਜਾਂਦੇ ਹਨ।" },
        hi: { title: "दाँत सफ़ेद करना (व्हाइटनिंग)", body: "उम्र, चाय-कॉफ़ी या सिगरेट से गहरे हुए दाँतों का रंग हल्का करना। पहले दाँत और मसूड़े जाँचे जाते हैं।" },
      },
      {
        path: "/services/veneers",
        icon: "veneers",
        pa: { title: "ਵਿਨੀਅਰ", body: "ਦੰਦ ਦੇ ਸਾਹਮਣੇ ਵਾਲੇ ਪਾਸੇ ਲੱਗਣ ਵਾਲੀ ਪਤਲੀ ਪਰਤ, ਜੋ ਸ਼ਕਲ ਜਾਂ ਰੰਗ ਬਦਲ ਸਕਦੀ ਹੈ ਜਾਂ ਛੋਟੀ ਵਿੱਥ ਬੰਦ ਕਰ ਸਕਦੀ ਹੈ।" },
        hi: { title: "विनियर", body: "दाँत के सामने वाले हिस्से पर लगने वाली पतली परत, जो आकार या रंग बदल सकती है या छोटी ख़ाली जगह बंद कर सकती है।" },
      },
      {
        path: "/services#improve-your-smile",
        icon: "smile-makeover",
        pa: { title: "ਬੌਂਡਿੰਗ ਅਤੇ ਸਮਾਈਲ ਡਿਜ਼ਾਈਨ", body: "ਦੰਦ ਦੇ ਰੰਗ ਦੀ ਸਮੱਗਰੀ ਨਾਲ ਛੋਟੀ ਟੁੱਟ ਜਾਂ ਵਿੱਥ ਠੀਕ ਕਰਨਾ, ਜਾਂ ਕਈ ਇਲਾਜਾਂ ਦੀ ਇਕੱਠੀ ਯੋਜਨਾ।" },
        hi: { title: "बॉन्डिंग और स्माइल डिज़ाइन", body: "दाँत के रंग की सामग्री से छोटी टूट या ख़ाली जगह ठीक करना, या कई इलाजों की एक साथ योजना।" },
      },
    ],
  },
];
