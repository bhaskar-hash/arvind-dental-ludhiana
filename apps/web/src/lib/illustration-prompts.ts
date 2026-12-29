/**
 * Every AI image slot on the site: where it shows, the file it must be saved
 * as, its size, and the Gemini prompt that makes it. This is the single
 * source of truth for the website (lib/illustrations.ts), the Antigravity
 * task file (AI_IMAGE_PROMPTS.md, via `node scripts/ai-images.mjs`) and the
 * prompt guide page. The "catalogue" group is artwork for the service
 * catalogue cards and PDF (see CATALOGUE_BRIEF.md); its full-mouth picture is
 * also on the home page.
 *
 * AI images are ONLY for illustrations and explainers. Never for patients,
 * treatment results, before/afters, Dr. Sahu, the team or the clinic itself
 * — those must always be real photos (see GUARDRAILS).
 */

export type ImageStyle = "render" | "illustration";

export interface ImageSlot {
  id: string;
  group: "treatments" | "articles" | "first-aid" | "photo-guide" | "home" | "catalogue";
  /** Short name shown in the guide. */
  title: string;
  /** Where it appears on the site. */
  where: string;
  /** Path under apps/web/public, without extension. Save as .jpg (and .webp if you can). */
  file: string;
  width: number;
  height: number;
  /** Gemini aspect-ratio setting. */
  aspect: "1:1" | "4:3" | "16:9";
  style: ImageStyle;
  /** What the image shows, in plain words. The style and rules are added automatically. */
  scene: string;
  /** Alt text the website uses. */
  alt: string;
}

export const STYLE: Record<ImageStyle, string> = {
  render:
    "Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject.",
  illustration:
    "Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory.",
};

export const RULES =
  "The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic.";

/** Things never to generate with AI for this site. */
export const GUARDRAILS = [
  "Before-and-after pictures, or any picture of a treatment result",
  "A real-looking patient presented as a RedCity case, or a face with a 'perfect smile' claim",
  "Dr. Sahu, the team, or anyone presented as clinic staff",
  "The clinic building, reception, treatment rooms or equipment presented as RedCity's",
  "X-rays, scans or charts presented as a real patient's records",
  "Certificates, awards, ratings, reviews or testimonial faces",
  "Another brand's logo or product, or any readable text",
];

export const slots: ImageSlot[] = [
  // ── Treatment page heroes (replace the icon tile beside each headline) ──
  {
    id: "rct",
    group: "treatments",
    title: "Root canal treatment",
    where: "Root canal treatment page, beside the headline",
    file: "ai/treatments/root-canal-treatment",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A single lower molar tooth shown in a clean vertical cross-section, revealing the enamel, the dentine and the pulp chamber with two root canals running down into the roots. The canals glow softly in deep red, as if being cleaned and sealed. The tooth floats slightly above the background with a soft shadow beneath it.",
    alt: "Illustration of a molar cut in half, showing the root canals inside the tooth",
  },
  {
    id: "veneers",
    group: "treatments",
    title: "Veneers",
    where: "Veneers page, beside the headline",
    file: "ai/treatments/veneers",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "One upper front tooth seen at a slight angle, with a thin, slightly translucent porcelain veneer shell hovering just in front of it, about to be bonded onto its front surface. The veneer catches a soft highlight that shows how thin it is.",
    alt: "Illustration of a thin porcelain veneer about to be fitted onto a front tooth",
  },
  {
    id: "crowns",
    group: "treatments",
    title: "Crowns",
    where: "Crowns page, beside the headline",
    file: "ai/treatments/crowns",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A prepared back-tooth stump set in a small section of pink gum, with a smooth, natural-looking white zirconia crown descending onto it from above, aligned to fit exactly. A faint gold outline traces the fit line between crown and tooth.",
    alt: "Illustration of a dental crown being placed onto a prepared tooth",
  },
  {
    id: "laser",
    group: "treatments",
    title: "Laser dentistry",
    where: "Laser dentistry page, beside the headline",
    file: "ai/treatments/laser-dentistry",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A model of a row of lower front teeth in healthy pink gums, with a slim, soft beam of red light touching the gum line at one tooth. The beam comes from outside the frame, so no device or brand is visible. Precise, gentle and calm.",
    alt: "Illustration of a soft laser beam treating the gum line",
  },
  {
    id: "whitening",
    group: "treatments",
    title: "Teeth whitening",
    where: "Teeth whitening page, beside the headline",
    file: "ai/treatments/teeth-whitening",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A fan-shaped dental shade guide with tooth-shaped tabs graded from warm ivory to bright natural white, laid on the surface beside a single healthy, bright tooth model. The brightest tab and the tooth share a soft glow.",
    alt: "Illustration of a tooth shade guide next to a bright tooth",
  },
  {
    id: "dentures",
    group: "treatments",
    title: "Dentures & bridges",
    where: "Dentures & bridges page, beside the headline",
    file: "ai/treatments/dentures-bridges",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A complete upper and lower denture set with natural-looking teeth on soft pink gum-coloured bases, resting slightly open on the surface. Beside it sits a small three-tooth bridge.",
    alt: "Illustration of a complete denture set and a small dental bridge",
  },
  {
    id: "emergency",
    group: "treatments",
    title: "Emergency care",
    where: "Emergency dental care page, beside the headline",
    file: "ai/treatments/emergency-dental-care",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A single front tooth with a small chip broken off its edge, the chipped piece resting beside it, next to a small glass of milk and a neatly folded white gauze pad. A small maroon first-aid cross sits on the surface.",
    alt: "Illustration of a chipped tooth beside a glass of milk and gauze",
  },
  {
    id: "kids",
    group: "treatments",
    title: "Kids' dentistry",
    where: "Kids' dentistry page, beside the headline",
    file: "ai/treatments/paediatric-dentistry",
    width: 1200, height: 1200, aspect: "1:1", style: "illustration",
    scene:
      "A cheerful Indian girl about seven years old sits in a dental chair, smiling and holding a child's toothbrush. A dentist appears only as a gloved hand holding up a small mirror for her to see her teeth. A soft toy tooth sits on the tray.",
    alt: "Illustration of a smiling child in a dental chair holding a toothbrush",
  },

  // ── Article covers (blog cards, Resources page and the top of each article) ──
  {
    id: "article-root-canal-signs",
    group: "articles",
    title: "Signs you might need a root canal",
    where: "Article cover: Signs You Might Need a Root Canal",
    file: "ai/articles/signs-you-might-need-a-root-canal",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "An Indian adult at a kitchen table pauses mid-sip of a hot cup of chai and holds one cheek, wincing slightly at tooth sensitivity. Morning light comes through a window.",
    alt: "Illustration of a person holding their cheek after sipping hot tea",
  },
  {
    id: "article-implants-vs-bridges",
    group: "articles",
    title: "Implants vs. bridges",
    where: "Article cover: Dental Implants vs. Bridges",
    file: "ai/articles/dental-implants-vs-bridges",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "Two jaw-section models side by side. On the left, a single dental implant with its crown sits in the bone between two natural teeth. On the right, a three-tooth bridge rests on two shaped neighbouring teeth over a gap.",
    alt: "Illustration comparing a dental implant with a dental bridge",
  },
  {
    id: "article-implant-cost",
    group: "articles",
    title: "What affects implant cost",
    where: "Article cover: What Affects the Cost of Dental Implants?",
    file: "ai/articles/dental-implant-cost-factors",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "A tidy desk seen from above: a printed treatment estimate shown only as blank lines and boxes, a small dental implant model, a calculator, a pen and a cup of chai.",
    alt: "Illustration of a treatment estimate, an implant model and a calculator on a desk",
  },
  {
    id: "article-veneers-vs-crowns",
    group: "articles",
    title: "Veneers vs. crowns",
    where: "Article cover: Veneers vs. Crowns",
    file: "ai/articles/veneers-vs-crowns",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "Two upper front tooth models side by side: the left one has a thin veneer shell on its front surface only, the right one is fully covered by a crown. A thin gold line separates the two.",
    alt: "Illustration comparing a veneer with a crown",
  },
  {
    id: "article-rct-aftercare",
    group: "articles",
    title: "Root canal aftercare",
    where: "Article cover: 10 Tips for a Smooth Recovery After a Root Canal",
    file: "ai/articles/root-canal-aftercare-tips",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "An Indian adult resting comfortably on a sofa at home with a soft meal of khichdi in a bowl, a glass of water and a soft-bristled toothbrush on the side table.",
    alt: "Illustration of a person resting at home with a soft meal after dental treatment",
  },
  {
    id: "article-laser",
    group: "articles",
    title: "What is laser dentistry",
    where: "Article cover: What Is Laser Dentistry?",
    file: "ai/articles/what-is-laser-dentistry",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A wide, calm composition of a gum-and-teeth model on the right, with a single slim beam of soft red light entering from the left edge and touching the gum line. No device is visible.",
    alt: "Illustration of a gentle laser beam on a model of teeth and gums",
  },
  {
    id: "article-choose-dentist",
    group: "articles",
    title: "Choosing a dentist in Ludhiana",
    where: "Article cover: How to Choose the Right Dentist in Ludhiana",
    file: "ai/articles/how-to-choose-a-dentist-in-ludhiana",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "A Punjabi family of three sits together on a sofa at home, looking at a phone and a printed leaflet and talking calmly about choosing a dentist. A window shows a soft city skyline.",
    alt: "Illustration of a family at home deciding on a dentist together",
  },
  {
    id: "article-implants-long-term",
    group: "articles",
    title: "Life with implants",
    where: "Article cover: Life With Dental Implants",
    file: "ai/articles/living-with-dental-implants-long-term",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "An older Indian couple laughing together at a dining table, the man biting into a crisp apple and the woman tearing a roti, both relaxed and confident.",
    alt: "Illustration of an older couple enjoying a meal together",
  },
  {
    id: "article-whitening-myths",
    group: "articles",
    title: "Whitening myths",
    where: "Article cover: 5 Teeth Whitening Myths",
    file: "ai/articles/teeth-whitening-myths",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A neat row of home whitening myths laid out on the surface: half a lemon, a small bowl of baking soda, a pinch of charcoal powder and a strawberry, with a dental shade guide set slightly apart at the end of the row.",
    alt: "Illustration of lemon, baking soda, charcoal and a strawberry beside a shade guide",
  },
  {
    id: "article-denture-care",
    group: "articles",
    title: "Denture care",
    where: "Article cover: How to Care for Your Dentures",
    file: "ai/articles/denture-care-guide",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A denture soaking in a clear glass of water on a clean bathroom shelf, beside a soft denture brush and a small folded towel.",
    alt: "Illustration of a denture soaking in a glass of water beside a denture brush",
  },
  {
    id: "article-first-aid",
    group: "articles",
    title: "Dental emergency first aid",
    where: "Article cover: Dental Emergency First Aid",
    file: "ai/articles/dental-emergency-first-aid",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A calm first-aid arrangement: a small glass of milk, a folded white gauze pad, an ice pack wrapped in a cloth and a smartphone lying face down, set out neatly on the surface.",
    alt: "Illustration of dental first-aid items: milk, gauze, an ice pack and a phone",
  },
  {
    id: "article-childs-first-visit",
    group: "articles",
    title: "Child's first dental visit",
    where: "Article cover: Your Child's First Dental Visit",
    file: "ai/articles/childs-first-dental-visit",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "An Indian mother and her young son walk hand in hand along a bright path towards a friendly door with a simple tooth-shaped sign. The boy holds a plush toy tooth and looks curious, not scared.",
    alt: "Illustration of a parent and child walking to a dental visit together",
  },
  {
    id: "article-nri-implants",
    group: "articles",
    title: "Dental implants for NRIs in Ludhiana",
    where: "Article cover: Dental Implants in Ludhiana for NRIs",
    file: "ai/articles/nri-dental-implants-cost-punjab",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "A calm top-down flat lay on a warm cream surface: an Indian passport with an airline boarding pass peeking out, a desk calendar with highlighted visit schedule markers, a miniature dental implant model, and a bound maroon notebook with a gold pen.",
    alt: "Illustration of a passport, travel calendar and dental implant model",
  },
  {
    id: "article-all-on-4-vs-all-on-6",
    group: "articles",
    title: "All-on-4 vs. All-on-6 implants",
    where: "Article cover: All-on-4 vs. All-on-6 Dental Implants",
    file: "ai/articles/all-on-4-vs-all-on-6-implants",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A soft matte 3D clay-style dental arch model on a warm cream surface, depicting four dental implants with slim gold abutments supporting a smooth natural ivory arch of teeth in healthy pink gums.",
    alt: "Illustration of full arch dental implants on a model",
  },
  {
    id: "article-zirconia-vs-pfm",
    group: "articles",
    title: "Zirconia vs. PFM crowns",
    where: "Article cover: Zirconia vs. PFM Crowns",
    file: "ai/articles/zirconia-vs-pfm-crowns",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A traditional PFM crown on the left with a subtle dark metal edge at its base, alongside a pristine, translucent monolithic Zirconia crown on the right, separated by a delicate gold line on a warm cream surface.",
    alt: "Illustration comparing a PFM crown with a Zirconia crown",
  },
  {
    id: "article-single-visit-rct",
    group: "articles",
    title: "Single-visit root canal",
    where: "Article cover: Single-Visit Root Canal Treatment",
    file: "ai/articles/single-visit-root-canal",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A vertical cross-section of a lower molar tooth revealing a softly glowing canal system, set in pink gums beside a rotary endodontic instrument with gold accents and a minimalist sandglass timer.",
    alt: "Illustration of a root canal cross-section beside a rotary instrument and timer",
  },
  {
    id: "article-composite-vs-veneers",
    group: "articles",
    title: "Composite bonding vs. veneers",
    where: "Article cover: Composite Bonding vs. Porcelain Veneers",
    file: "ai/articles/composite-bonding-vs-porcelain-veneers",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "Two upper front tooth models side-by-side on a cream surface: the left displaying layered composite bonding along its repaired incisal edge, and the right showing an ultra-thin porcelain veneer hovering in front ready for bonding.",
    alt: "Illustration comparing composite bonding and porcelain veneers",
  },
  {
    id: "article-cleaning-enamel-myth",
    group: "articles",
    title: "Does teeth cleaning damage enamel",
    where: "Article cover: Does Teeth Cleaning Make Teeth Loose?",
    file: "ai/articles/does-teeth-cleaning-damage-enamel",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A smooth, intact ivory tooth floating above pristine pink gums, enveloped by subtle ultrasonic soundwave rings and fine water mist droplets on a warm cream background.",
    alt: "Illustration of an intact tooth with gentle ultrasonic scaling waves",
  },
  {
    id: "article-snap-on-overdentures",
    group: "articles",
    title: "Snap-on overdentures",
    where: "Article cover: Can Loose Lower Dentures Be Fixed Permanently?",
    file: "ai/articles/snap-on-dentures-overdentures",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A lower jaw model with two gold locator implant attachments and a lower overdenture hovering directly above aligned to snap into place, set on a warm cream surface.",
    alt: "Illustration of snap-on overdentures and locator implant attachments",
  },
  {
    id: "article-toothache-night-relief",
    group: "articles",
    title: "Severe toothache at night",
    where: "Article cover: Severe Toothache at Night",
    file: "ai/articles/severe-toothache-relief-at-night",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "A serene nighttime bedside table featuring a glass of warm water, an amber bottle of clove oil with a cotton swab, a cloth-wrapped cold pack, and elevated fluffy pillows against a headboard.",
    alt: "Illustration of nighttime toothache first aid on a bedside table",
  },
  {
    id: "article-same-day-teeth-nri",
    group: "articles",
    title: "Same-day teeth and immediate loading",
    where: "Article cover: Same-Day Teeth and Immediate Loading",
    file: "ai/articles/fast-track-same-day-teeth-nri",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "A top-down travel arrangement featuring a travel ticket sleeve, an ergonomic intraoral scanner wand, a 3-step progress card with gold beads, and a polished provisional dental bridge on a textured cream desk.",
    alt: "Illustration of same-day dental travel planning items and scanner",
  },
  {
    id: "article-membership-vs-insurance",
    group: "articles",
    title: "Dental membership vs. insurance",
    where: "Article cover: Dental Membership Plans vs. Insurance",
    file: "ai/articles/dental-membership-vs-insurance",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "A dark maroon membership card with a gold tooth emblem, a checkmarked fee schedule, a calculator, reading glasses, and a cup of Indian chai on a warm cream desk.",
    alt: "Illustration of a dental membership card, fee schedule, and calculator",
  },
  {
    id: "article-dental-fluorosis-punjab",
    group: "articles",
    title: "Dental fluorosis treatment in Punjab",
    where: "Article cover: Dental Fluorosis in Punjab: Treating Mottled Brown Enamel Stains Conservatively",
    file: "ai/articles/dental-fluorosis-treatment-punjab",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "A tooth model on a warm cream surface illustrating conservative fluorosis restoration: mottled brownish-yellow enamel striations transitioning into clean polished ivory enamel with gentle microabrasion mist accents.",
    alt: "Illustration of conservative dental fluorosis treatment on tooth model",
  },
  {
    id: "article-full-mouth-rehab-bruxism",
    group: "articles",
    title: "Full mouth rehabilitation for severe tooth wear",
    where: "Article cover: Full-Mouth Rehabilitation for Severe Tooth Wear: Restoring Collapsed Bite Height",
    file: "ai/articles/full-mouth-rehabilitation-tooth-wear-bruxism",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A 3D dental study model showing worn flattened teeth with collapsed bite height restored with precision monolithic zirconia crowns and golden occlusal contact points, set on a warm cream background.",
    alt: "Illustration of full mouth rehabilitation restoring collapsed bite height",
  },
  {
    id: "article-wisdom-tooth-impaction",
    group: "articles",
    title: "Wisdom tooth pain and night swelling",
    where: "Article cover: Wisdom Tooth Pain and Swelling: When Is Extraction Needed?",
    file: "ai/articles/wisdom-tooth-impaction-pain-swelling-ludhiana",
    width: 1600, height: 900, aspect: "16:9", style: "illustration",
    scene:
      "A clean medical anatomical illustration of an impacted lower wisdom tooth beside an elevated headrest pillow, cloth-wrapped cold compress, warm saline cup, and soothing warm lighting.",
    alt: "Illustration of a cold compress and a glass of salt water for wisdom tooth pain",
  },
  {
    id: "article-bridal-smile-makeover",
    group: "articles",
    title: "Pre-wedding smile makeover timeline",
    where: "Article cover: Pre-Wedding Smile Makeover Timeline: Safe Cosmetic Dental Planning in Ludhiana",
    file: "ai/articles/bridal-pre-wedding-smile-makeover-timeline",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "An elegant aesthetic dental arrangement of ultra-thin ceramic veneers and dental shade guide beside delicate marigold petals, wedding invitation calligraphy, and a minimalist milestone timeline on warm silk fabric.",
    alt: "Illustration of pre-wedding smile makeover planning with ceramic veneers and wedding calendar",
  },
  {
    id: "article-guided-dental-implants",
    group: "articles",
    title: "Guided dental implant surgery vs freehand",
    where: "Article cover: Guided or Freehand Implant Surgery",
    file: "ai/articles/guided-dental-implant-surgery",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    // Drawn in code on 30 Dec 2026. The earlier picture marked freehand surgery
    // with a red cross, which the research in the article doesn't support.
    scene:
      "Two panels: a line drawn by hand above a drill placed by eye between two teeth, and a line drawn along a ruler above a drill guided by a clear template with a metal sleeve. No text, ticks or crosses.",
    alt: "A line drawn by hand beside an implant drill placed by eye, and a line drawn along a ruler beside a drill steered by a clear template",
  },
  {
    id: "article-implants-bone-loss",
    group: "articles",
    title: "Dental implants with bone loss",
    where: "Article cover: Can You Get Dental Implants With Bone Loss?",
    file: "ai/articles/dental-implants-with-bone-loss",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "Two cross-section jawbone models side by side on a warm cream surface: on the left, an upper jaw section showing a thin bone ridge beneath the sinus floor; on the right, a restored bone ridge with a smooth bone graft contour supporting a titanium dental implant post.",
    alt: "Illustration comparing a thin jawbone ridge with a grafted ridge supporting a dental implant",
  },
  {
    id: "article-aligners-vs-braces",
    group: "articles",
    title: "Clear aligners vs. metal braces",
    where: "Article cover: Clear Aligners vs. Braces for Adults",
    file: "ai/articles/clear-aligners-vs-braces",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "Two lower dental arch models side by side on a warm cream surface: on the left, a transparent removable aligner tray hovering slightly above aligned ivory teeth; on the right, delicate tooth-coloured and muted-gold brackets joined by a fine orthodontic wire along the teeth.",
    alt: "Illustration comparing a clear aligner tray with fixed orthodontic brackets on dental arch models",
  },
  {
    id: "article-sensitive-teeth",
    group: "articles",
    title: "Sensitive teeth",
    where: "Article cover: Sensitive Teeth: Causes, Home Care and When to See a Dentist",
    file: "ai/articles/sensitive-teeth-causes-and-relief",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "A large cross-section model of a molar on a warm cream surface, showing the white enamel, the yellowish dentine with fine tubules, and the pink pulp inside; beside it a glass of iced water and a small cup of hot tea with gentle steam, and a soft-bristled toothbrush.",
    alt: "Illustration of a tooth cross-section showing enamel, dentine and pulp, beside iced water and hot tea",
  },
  {
    id: "article-bleeding-gums",
    group: "articles",
    title: "Bleeding gums",
    where: "Article cover: Bleeding Gums When You Brush",
    file: "ai/articles/bleeding-gums-causes-and-treatment",
    width: 1600, height: 900, aspect: "16:9", style: "render",
    scene:
      "Two close-up views of front teeth and gums on a warm cream surface: on the left, puffy deep-red gums along the gum line with a soft plaque film on the teeth; on the right, firm coral-pink healthy gums hugging clean ivory teeth; a soft toothbrush and an interdental brush lie in front.",
    alt: "Illustration comparing red, swollen gums with plaque and healthy pink gums, with a toothbrush and an interdental brush",
  },

  // ── Emergency first aid (Resources page cards) ──
  {
    id: "aid-knocked-out",
    group: "first-aid",
    title: "Knocked-out tooth",
    where: "Resources page, first-aid card: Knocked-out tooth",
    file: "ai/first-aid/knocked-out-tooth",
    width: 1200, height: 900, aspect: "4:3", style: "illustration",
    scene:
      "Close-up of two hands carefully holding a knocked-out front tooth by its white crown, never touching the root, about to place it into a small glass of milk.",
    alt: "Illustration of a knocked-out tooth held by its crown over a glass of milk",
  },
  {
    id: "aid-toothache",
    group: "first-aid",
    title: "Severe toothache",
    where: "Resources page, first-aid card: Severe toothache",
    file: "ai/first-aid/toothache",
    width: 1200, height: 900, aspect: "4:3", style: "illustration",
    scene:
      "An Indian adult sitting on a sofa, holding a cold compress wrapped in a cloth against the outside of one cheek, with a glass of warm salt water on the table beside them.",
    alt: "Illustration of a person holding a cold compress to their cheek",
  },
  {
    id: "aid-broken",
    group: "first-aid",
    title: "Broken or chipped tooth",
    where: "Resources page, first-aid card: Broken or chipped tooth",
    file: "ai/first-aid/broken-tooth",
    width: 1200, height: 900, aspect: "4:3", style: "illustration",
    scene:
      "A small broken piece of tooth resting in a little cup of milk on a table, beside a stick of sugar-free chewing gum and a glass of warm water.",
    alt: "Illustration of a broken tooth piece saved in a cup of milk",
  },
  {
    id: "aid-bleeding",
    group: "first-aid",
    title: "Bleeding that won't stop",
    where: "Resources page, first-aid card: Bleeding that won't stop",
    file: "ai/first-aid/bleeding",
    width: 1200, height: 900, aspect: "4:3", style: "illustration",
    scene:
      "An Indian adult sitting upright and calm, gently biting on a folded clean gauze pad, with a simple wall clock behind them to suggest waiting fifteen minutes.",
    alt: "Illustration of a person biting on gauze to stop bleeding",
  },

  // ── How to take the 3 photos (the "Send us 3 photos" band on many pages) ──
  {
    id: "photo-front",
    group: "photo-guide",
    title: "Photo 1: front smile",
    where: "'Send us 3 photos' band, tile 1",
    file: "ai/photo-guide/front-smile",
    width: 800, height: 800, aspect: "1:1", style: "illustration",
    scene:
      "A young Indian woman stands by a bright window holding a smartphone at arm's length, taking a photo of her natural smile with her teeth together.",
    alt: "Illustration of a woman photographing her smile with a phone",
  },
  {
    id: "photo-upper",
    group: "photo-guide",
    title: "Photo 2: upper teeth",
    where: "'Send us 3 photos' band, tile 2",
    file: "ai/photo-guide/upper-teeth",
    width: 800, height: 800, aspect: "1:1", style: "illustration",
    scene:
      "An Indian man tilts his head back with his mouth open wide, holding a smartphone below his chin and pointing it up to photograph his upper teeth, in good daylight.",
    alt: "Illustration of a man photographing his upper teeth with a phone",
  },
  {
    id: "photo-lower",
    group: "photo-guide",
    title: "Photo 3: lower teeth",
    where: "'Send us 3 photos' band, tile 3",
    file: "ai/photo-guide/lower-teeth",
    width: 800, height: 800, aspect: "1:1", style: "illustration",
    scene:
      "An Indian man tilts his head down with his mouth open wide, holding a smartphone above and pointing it down to photograph his lower teeth, in good daylight.",
    alt: "Illustration of a man photographing his lower teeth with a phone",
  },

  // ── Home page ──
  {
    id: "home-diagnosis",
    group: "home",
    title: "The right diagnosis comes first",
    where: "Home page, 'Why patients choose RedCity', middle card",
    file: "ai/home/diagnosis-first",
    width: 1600, height: 1200, aspect: "4:3", style: "illustration",
    scene:
      "A calm, honest conversation in a dental surgery: an Indian patient sits upright in the chair, listening, while a dentist shown only from behind points to a dental X-ray on a monitor. The dentist's face is not visible.",
    alt: "Illustration of a dentist explaining an X-ray to a patient",
  },
  {
    id: "home-implant",
    group: "home",
    title: "The parts of an implant",
    where: "Home page, Dental implants card",
    file: "ai/home/implant-parts",
    // The catalogue picture (cat-implants) with more background at the sides,
    // so that a wide card shows the whole implant.
    width: 1600, height: 1200, aspect: "4:3", style: "render",
    scene:
      "The three parts of a dental implant floating one above the other: a natural ivory crown, a short connector and a threaded post, on a plain warm cream background.",
    alt: "The three parts of a dental implant: the crown, the connector and the threaded post",
  },

  // ── Service catalogue artwork (catalogue cards and PDF; full mouth also on the home page) ──
  // The 8 treatment heroes above are reused for their own catalogue cards.
  {
    id: "cat-implants",
    group: "catalogue",
    title: "Dental implants",
    where: "Catalogue card and PDF page: Dental Implants",
    file: "ai/catalogue/implants",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A single dental implant shown in a clean cross-section of soft pink gum and pale jawbone, standing between two natural teeth: a titanium screw post in the bone, a short abutment, and a natural ivory crown on top. A thin gold ring marks where the crown meets the abutment.",
    alt: "The three parts of a dental implant: the crown, the connector and the threaded post",
  },
  {
    id: "cat-full-mouth",
    group: "catalogue",
    title: "Full mouth rehabilitation",
    where: "Home page treatment card; catalogue card and PDF page: Full Mouth Rehabilitation",
    file: "ai/catalogue/full-mouth-rehabilitation",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A complete upper and lower set of natural-looking teeth on a dental model, slightly open so both arches are visible, with even, healthy-looking teeth and gums, shown at a three-quarter angle. A small gold dental mirror rests beside the model.",
    alt: "Illustration of a complete upper and lower set of teeth on a dental model",
  },
  {
    id: "cat-smile-makeover",
    group: "catalogue",
    title: "Smile makeover",
    where: "Catalogue card and PDF page: Smile Makeover",
    file: "ai/catalogue/smile-makeover",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A gentle arc of upper front teeth floating above the background, beside a fanned dental shade guide in graded ivory tones and one thin porcelain veneer. A few tiny gold sparkles float near the teeth.",
    alt: "Illustration of an arc of front teeth beside a shade guide and a veneer",
  },
  {
    id: "cat-checkup",
    group: "catalogue",
    title: "Check-up",
    where: "Catalogue card and PDF page: Check-up with Dr. Sahu",
    file: "ai/catalogue/checkup",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A healthy lower molar tooth model standing upright, with a round dental mirror and a slim dental probe laid neatly across each other in front of it, their handles in deep red.",
    alt: "Illustration of a healthy tooth with a dental mirror and probe",
  },
  {
    id: "cat-cleaning",
    group: "catalogue",
    title: "Teeth cleaning",
    where: "Catalogue card and PDF page: Teeth Cleaning (Scaling & Polishing)",
    file: "ai/catalogue/cleaning",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A bright, healthy molar tooth model with a soft clean shine, a slim curved scaling instrument touching its gum line, and a few tiny water droplets and gold sparkles around it.",
    alt: "Illustration of a tooth being professionally cleaned",
  },
  {
    id: "cat-xray",
    group: "catalogue",
    title: "Digital X-ray",
    where: "Catalogue card and PDF page: Digital X-ray",
    file: "ai/catalogue/digital-xray",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A small rounded-rectangle digital dental X-ray sensor with a short coiled cable, lying beside a healthy molar tooth model. The sensor surface is plain and blank, with no image on it.",
    alt: "Illustration of a digital dental X-ray sensor beside a tooth",
  },
  {
    id: "cat-photo-review",
    group: "catalogue",
    title: "Online photo review",
    where: "Catalogue card and PDF page: Online Photo Review",
    file: "ai/catalogue/photo-review",
    width: 1200, height: 1200, aspect: "1:1", style: "illustration",
    scene:
      "An Indian woman's hand holds a smartphone; the screen shows a simple illustrated close-up of a smile. Beside the phone floats a rounded speech bubble containing only a sound-wave shape, suggesting a voice message reply. No face is shown.",
    alt: "Illustration of a hand holding a phone with a smile photo and a voice message bubble",
  },
  {
    id: "cat-membership",
    group: "catalogue",
    title: "Membership plans",
    where: "Catalogue cards and PDF page: Basic, Advanced and Pro memberships",
    file: "ai/catalogue/membership",
    width: 1200, height: 1200, aspect: "1:1", style: "render",
    scene:
      "A healthy tooth model standing in front of a soft rounded shield shape in deep red, beside a small desk calendar whose blank grid has two days marked with small gold dots. A toothbrush lies in front.",
    alt: "Illustration of a tooth in front of a shield, beside a calendar and a toothbrush",
  },
  {
    id: "cat-membership-family",
    group: "catalogue",
    title: "Family membership",
    where: "Catalogue card and PDF page: Family with Pro",
    file: "ai/catalogue/membership-family",
    width: 1200, height: 1200, aspect: "1:1", style: "illustration",
    scene:
      "A Punjabi family of four, two parents and two young children, brushing their teeth together at a bathroom mirror at home, smiling at each other. Seen from a slight angle so the faces are simple and friendly.",
    alt: "Illustration of a family of four brushing their teeth together",
  },
  {
    id: "cat-cover",
    group: "catalogue",
    title: "Catalogue cover",
    where: "PDF catalogue, cover page (top half)",
    file: "ai/catalogue/cover",
    width: 1600, height: 1200, aspect: "4:3", style: "render",
    scene:
      "A calm still life on a cream surface: a model of an upper set of teeth, a single implant crown and a dental mirror arranged in a loose group in the lower right, with a soft gold arc behind them. The upper left half of the image is empty cream space for a title.",
    alt: "Illustration of a dental model, an implant crown and a mirror arranged as a still life",
  },
];

export const GROUP_TITLES: Record<ImageSlot["group"], string> = {
  treatments: "Treatment pages",
  articles: "Article covers",
  "first-aid": "Emergency first aid",
  "photo-guide": "How to take the 3 photos",
  home: "Home page",
  catalogue: "Service catalogue (not on the website)",
};

/** The full prompt to paste into Gemini for a slot. */
export function fullPrompt(slot: ImageSlot): string {
  return `${slot.scene} ${STYLE[slot.style]} ${RULES} Aspect ratio ${slot.aspect}.`;
}
