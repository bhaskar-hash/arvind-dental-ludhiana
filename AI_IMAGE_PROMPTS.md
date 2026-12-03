# RedCity Dental — AI image prompts

Generated from `apps/web/src/lib/illustration-prompts.ts` by `node scripts/ai-images.mjs`. Edit prompts there, not here.

**55 of 55 images done.**

## Task for the Antigravity agent

For every image below that is not ticked:

1. Generate the image with Gemini using the prompt exactly as written, at the aspect ratio given.
2. Look at the result before saving. Regenerate if the teeth look wrong (extra, missing, merged or oddly shaped teeth, strange gums), if any text, letters or watermark appear, if hands or faces are distorted, or if it looks like a real photograph of a real patient.
3. Save it as a JPG at the exact path and size given (for example `apps/web/public/ai/articles/teeth-whitening-myths.jpg`, 1600×900). A PNG at the same path is fine too: run `node scripts/ai-images.mjs --optimize` afterwards to crop, resize and convert it.
4. When all are saved, run `node scripts/ai-images.mjs` to update this checklist, then `pnpm --filter @redcity/web build` to check the site still builds.

Each image appears on the website automatically on the next deploy, in the place listed. Until then the site shows its current icon panel, so images can be added one at a time. The "Service catalogue" images are not on the website: they are the artwork for the catalogue cards and PDF described in `CATALOGUE_BRIEF.md`.

## Never generate these with AI

- Before-and-after pictures, or any picture of a treatment result
- A real-looking patient presented as a RedCity case, or a face with a 'perfect smile' claim
- Dr. Sahu, the team, or anyone presented as clinic staff
- The clinic building, reception, treatment rooms or equipment presented as RedCity's
- X-rays, scans or charts presented as a real patient's records
- Certificates, awards, ratings, reviews or testimonial faces
- Another brand's logo or product, or any readable text

These must always be real photos, with the patient's written consent where a patient is shown.

## House style (already included in every prompt)

- **3D render:** Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject.
- **Illustration:** Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory.
- **Every image:** The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic.

## Treatment pages

### [x] Root canal treatment

- **Shows on:** Root canal treatment page, beside the headline
- **Save as:** `apps/web/public/ai/treatments/root-canal-treatment.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a molar cut in half, showing the root canals inside the tooth

```text
A single lower molar tooth shown in a clean vertical cross-section, revealing the enamel, the dentine and the pulp chamber with two root canals running down into the roots. The canals glow softly in deep red, as if being cleaned and sealed. The tooth floats slightly above the background with a soft shadow beneath it. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Veneers

- **Shows on:** Veneers page, beside the headline
- **Save as:** `apps/web/public/ai/treatments/veneers.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a thin porcelain veneer about to be fitted onto a front tooth

```text
One upper front tooth seen at a slight angle, with a thin, slightly translucent porcelain veneer shell hovering just in front of it, about to be bonded onto its front surface. The veneer catches a soft highlight that shows how thin it is. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Crowns

- **Shows on:** Crowns page, beside the headline
- **Save as:** `apps/web/public/ai/treatments/crowns.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a dental crown being placed onto a prepared tooth

```text
A prepared back-tooth stump set in a small section of pink gum, with a smooth, natural-looking white zirconia crown descending onto it from above, aligned to fit exactly. A faint gold outline traces the fit line between crown and tooth. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Laser dentistry

- **Shows on:** Laser dentistry page, beside the headline
- **Save as:** `apps/web/public/ai/treatments/laser-dentistry.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a soft laser beam treating the gum line

```text
A model of a row of lower front teeth in healthy pink gums, with a slim, soft beam of red light touching the gum line at one tooth. The beam comes from outside the frame, so no device or brand is visible. Precise, gentle and calm. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Teeth whitening

- **Shows on:** Teeth whitening page, beside the headline
- **Save as:** `apps/web/public/ai/treatments/teeth-whitening.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a tooth shade guide next to a bright tooth

```text
A fan-shaped dental shade guide with tooth-shaped tabs graded from warm ivory to bright natural white, laid on the surface beside a single healthy, bright tooth model. The brightest tab and the tooth share a soft glow. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Dentures & bridges

- **Shows on:** Dentures & bridges page, beside the headline
- **Save as:** `apps/web/public/ai/treatments/dentures-bridges.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a complete denture set and a small dental bridge

```text
A complete upper and lower denture set with natural-looking teeth on soft pink gum-coloured bases, resting slightly open on the surface. Beside it sits a small three-tooth bridge. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Emergency care

- **Shows on:** Emergency dental care page, beside the headline
- **Save as:** `apps/web/public/ai/treatments/emergency-dental-care.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a chipped tooth beside a glass of milk and gauze

```text
A single front tooth with a small chip broken off its edge, the chipped piece resting beside it, next to a small glass of milk and a neatly folded white gauze pad. A small maroon first-aid cross sits on the surface. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Kids' dentistry

- **Shows on:** Kids' dentistry page, beside the headline
- **Save as:** `apps/web/public/ai/treatments/paediatric-dentistry.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a smiling child in a dental chair holding a toothbrush

```text
A cheerful Indian girl about seven years old sits in a dental chair, smiling and holding a child's toothbrush. A dentist appears only as a gloved hand holding up a small mirror for her to see her teeth. A soft toy tooth sits on the tray. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

## Article covers

### [x] Signs you might need a root canal

- **Shows on:** Article cover: Signs You Might Need a Root Canal
- **Save as:** `apps/web/public/ai/articles/signs-you-might-need-a-root-canal.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a person holding their cheek after sipping hot tea

```text
An Indian adult at a kitchen table pauses mid-sip of a hot cup of chai and holds one cheek, wincing slightly at tooth sensitivity. Morning light comes through a window. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Implants vs. bridges

- **Shows on:** Article cover: Dental Implants vs. Bridges
- **Save as:** `apps/web/public/ai/articles/dental-implants-vs-bridges.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration comparing a dental implant with a dental bridge

```text
Two jaw-section models side by side. On the left, a single dental implant with its crown sits in the bone between two natural teeth. On the right, a three-tooth bridge rests on two shaped neighbouring teeth over a gap. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] What affects implant cost

- **Shows on:** Article cover: What Affects the Cost of Dental Implants?
- **Save as:** `apps/web/public/ai/articles/dental-implant-cost-factors.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a treatment estimate, an implant model and a calculator on a desk

```text
A tidy desk seen from above: a printed treatment estimate shown only as blank lines and boxes, a small dental implant model, a calculator, a pen and a cup of chai. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Veneers vs. crowns

- **Shows on:** Article cover: Veneers vs. Crowns
- **Save as:** `apps/web/public/ai/articles/veneers-vs-crowns.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration comparing a veneer with a crown

```text
Two upper front tooth models side by side: the left one has a thin veneer shell on its front surface only, the right one is fully covered by a crown. A thin gold line separates the two. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Root canal aftercare

- **Shows on:** Article cover: 10 Tips for a Smooth Recovery After a Root Canal
- **Save as:** `apps/web/public/ai/articles/root-canal-aftercare-tips.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a person resting at home with a soft meal after dental treatment

```text
An Indian adult resting comfortably on a sofa at home with a soft meal of khichdi in a bowl, a glass of water and a soft-bristled toothbrush on the side table. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] What is laser dentistry

- **Shows on:** Article cover: What Is Laser Dentistry?
- **Save as:** `apps/web/public/ai/articles/what-is-laser-dentistry.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a gentle laser beam on a model of teeth and gums

```text
A wide, calm composition of a gum-and-teeth model on the right, with a single slim beam of soft red light entering from the left edge and touching the gum line. No device is visible. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Choosing a dentist in Ludhiana

- **Shows on:** Article cover: How to Choose the Right Dentist in Ludhiana
- **Save as:** `apps/web/public/ai/articles/how-to-choose-a-dentist-in-ludhiana.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a family at home deciding on a dentist together

```text
A Punjabi family of three sits together on a sofa at home, looking at a phone and a printed leaflet and talking calmly about choosing a dentist. A window shows a soft city skyline. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Life with implants

- **Shows on:** Article cover: Life With Dental Implants
- **Save as:** `apps/web/public/ai/articles/living-with-dental-implants-long-term.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of an older couple enjoying a meal together

```text
An older Indian couple laughing together at a dining table, the man biting into a crisp apple and the woman tearing a roti, both relaxed and confident. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Whitening myths

- **Shows on:** Article cover: 5 Teeth Whitening Myths
- **Save as:** `apps/web/public/ai/articles/teeth-whitening-myths.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of lemon, baking soda, charcoal and a strawberry beside a shade guide

```text
A neat row of home whitening myths laid out on the surface: half a lemon, a small bowl of baking soda, a pinch of charcoal powder and a strawberry, with a dental shade guide set slightly apart at the end of the row. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Denture care

- **Shows on:** Article cover: How to Care for Your Dentures
- **Save as:** `apps/web/public/ai/articles/denture-care-guide.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a denture soaking in a glass of water beside a denture brush

```text
A denture soaking in a clear glass of water on a clean bathroom shelf, beside a soft denture brush and a small folded towel. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Dental emergency first aid

- **Shows on:** Article cover: Dental Emergency First Aid
- **Save as:** `apps/web/public/ai/articles/dental-emergency-first-aid.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of dental first-aid items: milk, gauze, an ice pack and a phone

```text
A calm first-aid arrangement: a small glass of milk, a folded white gauze pad, an ice pack wrapped in a cloth and a smartphone lying face down, set out neatly on the surface. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Child's first dental visit

- **Shows on:** Article cover: Your Child's First Dental Visit
- **Save as:** `apps/web/public/ai/articles/childs-first-dental-visit.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a parent and child walking to a dental visit together

```text
An Indian mother and her young son walk hand in hand along a bright path towards a friendly door with a simple tooth-shaped sign. The boy holds a plush toy tooth and looks curious, not scared. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Dental implants for NRIs in Ludhiana

- **Shows on:** Article cover: Dental Implants in Ludhiana for NRIs
- **Save as:** `apps/web/public/ai/articles/nri-dental-implants-cost-punjab.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a passport, travel calendar and dental implant model

```text
A calm top-down flat lay on a warm cream surface: an Indian passport with an airline boarding pass peeking out, a desk calendar with highlighted visit schedule markers, a miniature dental implant model, and a bound maroon notebook with a gold pen. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] All-on-4 vs. All-on-6 implants

- **Shows on:** Article cover: All-on-4 vs. All-on-6 Dental Implants
- **Save as:** `apps/web/public/ai/articles/all-on-4-vs-all-on-6-implants.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of full arch dental implants on a model

```text
A soft matte 3D clay-style dental arch model on a warm cream surface, depicting four dental implants with slim gold abutments supporting a smooth natural ivory arch of teeth in healthy pink gums. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Zirconia vs. PFM crowns

- **Shows on:** Article cover: Zirconia vs. PFM Crowns
- **Save as:** `apps/web/public/ai/articles/zirconia-vs-pfm-crowns.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration comparing a PFM crown with a Zirconia crown

```text
A traditional PFM crown on the left with a subtle dark metal edge at its base, alongside a pristine, translucent monolithic Zirconia crown on the right, separated by a delicate gold line on a warm cream surface. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Single-visit root canal

- **Shows on:** Article cover: Single-Visit Root Canal Treatment
- **Save as:** `apps/web/public/ai/articles/single-visit-root-canal.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a root canal cross-section beside a rotary instrument and timer

```text
A vertical cross-section of a lower molar tooth revealing a softly glowing canal system, set in pink gums beside a rotary endodontic instrument with gold accents and a minimalist sandglass timer. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Composite bonding vs. veneers

- **Shows on:** Article cover: Composite Bonding vs. Porcelain Veneers
- **Save as:** `apps/web/public/ai/articles/composite-bonding-vs-porcelain-veneers.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration comparing composite bonding and porcelain veneers

```text
Two upper front tooth models side-by-side on a cream surface: the left displaying layered composite bonding along its repaired incisal edge, and the right showing an ultra-thin porcelain veneer hovering in front ready for bonding. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Does teeth cleaning damage enamel

- **Shows on:** Article cover: Does Teeth Cleaning Make Teeth Loose?
- **Save as:** `apps/web/public/ai/articles/does-teeth-cleaning-damage-enamel.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of an intact tooth with gentle ultrasonic scaling waves

```text
A smooth, intact ivory tooth floating above pristine pink gums, enveloped by subtle ultrasonic soundwave rings and fine water mist droplets on a warm cream background. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Snap-on overdentures

- **Shows on:** Article cover: Can Loose Lower Dentures Be Fixed Permanently?
- **Save as:** `apps/web/public/ai/articles/snap-on-dentures-overdentures.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of snap-on overdentures and locator implant attachments

```text
A lower jaw model with two gold locator implant attachments and a lower overdenture hovering directly above aligned to snap into place, set on a warm cream surface. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Severe toothache at night

- **Shows on:** Article cover: Severe Toothache at Night
- **Save as:** `apps/web/public/ai/articles/severe-toothache-relief-at-night.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of nighttime toothache first aid on a bedside table

```text
A serene nighttime bedside table featuring a glass of warm water, an amber bottle of clove oil with a cotton swab, a cloth-wrapped cold pack, and elevated fluffy pillows against a headboard. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Same-day teeth and immediate loading

- **Shows on:** Article cover: Same-Day Teeth and Immediate Loading
- **Save as:** `apps/web/public/ai/articles/fast-track-same-day-teeth-nri.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of same-day dental travel planning items and scanner

```text
A top-down travel arrangement featuring a travel ticket sleeve, an ergonomic intraoral scanner wand, a 3-step progress card with gold beads, and a polished provisional dental bridge on a textured cream desk. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Dental membership vs. insurance

- **Shows on:** Article cover: Dental Membership Plans vs. Insurance
- **Save as:** `apps/web/public/ai/articles/dental-membership-vs-insurance.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of a dental membership card, fee schedule, and calculator

```text
A dark maroon membership card with a gold tooth emblem, a checkmarked fee schedule, a calculator, reading glasses, and a cup of Indian chai on a warm cream desk. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Dental fluorosis treatment in Punjab

- **Shows on:** Article cover: Dental Fluorosis in Punjab: Treating Mottled Brown Enamel Stains Conservatively
- **Save as:** `apps/web/public/ai/articles/dental-fluorosis-treatment-punjab.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of conservative dental fluorosis treatment on tooth model

```text
A tooth model on a warm cream surface illustrating conservative fluorosis restoration: mottled brownish-yellow enamel striations transitioning into clean polished ivory enamel with gentle microabrasion mist accents. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Full mouth rehabilitation for severe tooth wear

- **Shows on:** Article cover: Full-Mouth Rehabilitation for Severe Tooth Wear: Restoring Collapsed Bite Height
- **Save as:** `apps/web/public/ai/articles/full-mouth-rehabilitation-tooth-wear-bruxism.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of full mouth rehabilitation restoring collapsed bite height

```text
A 3D dental study model showing worn flattened teeth with collapsed bite height restored with precision monolithic zirconia crowns and golden occlusal contact points, set on a warm cream background. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Wisdom tooth pain and night swelling

- **Shows on:** Article cover: Wisdom Tooth Pain and Night Swelling: Triage, Pericoronitis, and When Extraction Is Necessary
- **Save as:** `apps/web/public/ai/articles/wisdom-tooth-impaction-pain-swelling-ludhiana.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of wisdom tooth pain triage with cold compress and salt water

```text
A clean medical anatomical illustration of an impacted lower wisdom tooth beside an elevated headrest pillow, cloth-wrapped cold compress, warm saline cup, and soothing warm lighting. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Pre-wedding smile makeover timeline

- **Shows on:** Article cover: Pre-Wedding Smile Makeover Timeline: Safe Cosmetic Dental Planning in Ludhiana
- **Save as:** `apps/web/public/ai/articles/bridal-pre-wedding-smile-makeover-timeline.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration of pre-wedding smile makeover planning with ceramic veneers and wedding calendar

```text
An elegant aesthetic dental arrangement of ultra-thin ceramic veneers and dental shade guide beside delicate marigold petals, wedding invitation calligraphy, and a minimalist milestone timeline on warm silk fabric. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Guided dental implant surgery vs freehand

- **Shows on:** Article cover: Guided Dental Implant Surgery vs. Freehand Placement
- **Save as:** `apps/web/public/ai/articles/guided-dental-implant-surgery.jpg` — 1024×1024 (1:1)
- **Alt text (already in the site):** Illustration demonstrating guided dental implant surgery with 3D digital planning and surgical guide

```text
A clinical comparison infographic showing 3D digital planning, custom clear surgical template guide, and precise prosthetically driven dental implant placement versus freehand placement. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Dental implants with bone loss

- **Shows on:** Article cover: Can You Get Dental Implants With Bone Loss?
- **Save as:** `apps/web/public/ai/articles/dental-implants-with-bone-loss.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration comparing a thin jawbone ridge with a grafted ridge supporting a dental implant

```text
Two cross-section jawbone models side by side on a warm cream surface: on the left, an upper jaw section showing a thin bone ridge beneath the sinus floor; on the right, a restored bone ridge with a smooth bone graft contour supporting a titanium dental implant post. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

### [x] Clear aligners vs. metal braces

- **Shows on:** Article cover: Clear Aligners vs. Braces for Adults
- **Save as:** `apps/web/public/ai/articles/clear-aligners-vs-braces.jpg` — 1600×900 (16:9)
- **Alt text (already in the site):** Illustration comparing a clear aligner tray with fixed orthodontic brackets on dental arch models

```text
Two lower dental arch models side by side on a warm cream surface: on the left, a transparent removable aligner tray hovering slightly above aligned ivory teeth; on the right, delicate tooth-coloured and muted-gold brackets joined by a fine orthodontic wire along the teeth. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 16:9.
```

## Emergency first aid

### [x] Knocked-out tooth

- **Shows on:** Resources page, first-aid card: Knocked-out tooth
- **Save as:** `apps/web/public/ai/first-aid/knocked-out-tooth.jpg` — 1200×900 (4:3)
- **Alt text (already in the site):** Illustration of a knocked-out tooth held by its crown over a glass of milk

```text
Close-up of two hands carefully holding a knocked-out front tooth by its white crown, never touching the root, about to place it into a small glass of milk. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 4:3.
```

### [x] Severe toothache

- **Shows on:** Resources page, first-aid card: Severe toothache
- **Save as:** `apps/web/public/ai/first-aid/toothache.jpg` — 1200×900 (4:3)
- **Alt text (already in the site):** Illustration of a person holding a cold compress to their cheek

```text
An Indian adult sitting on a sofa, holding a cold compress wrapped in a cloth against the outside of one cheek, with a glass of warm salt water on the table beside them. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 4:3.
```

### [x] Broken or chipped tooth

- **Shows on:** Resources page, first-aid card: Broken or chipped tooth
- **Save as:** `apps/web/public/ai/first-aid/broken-tooth.jpg` — 1200×900 (4:3)
- **Alt text (already in the site):** Illustration of a broken tooth piece saved in a cup of milk

```text
A small broken piece of tooth resting in a little cup of milk on a table, beside a stick of sugar-free chewing gum and a glass of warm water. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 4:3.
```

### [x] Bleeding that won't stop

- **Shows on:** Resources page, first-aid card: Bleeding that won't stop
- **Save as:** `apps/web/public/ai/first-aid/bleeding.jpg` — 1200×900 (4:3)
- **Alt text (already in the site):** Illustration of a person biting on gauze to stop bleeding

```text
An Indian adult sitting upright and calm, gently biting on a folded clean gauze pad, with a simple wall clock behind them to suggest waiting fifteen minutes. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 4:3.
```

## How to take the 3 photos

### [x] Photo 1: front smile

- **Shows on:** 'Send us 3 photos' band, tile 1
- **Save as:** `apps/web/public/ai/photo-guide/front-smile.jpg` — 800×800 (1:1)
- **Alt text (already in the site):** Illustration of a woman photographing her smile with a phone

```text
A young Indian woman stands by a bright window holding a smartphone at arm's length, taking a photo of her natural smile with her teeth together. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Photo 2: upper teeth

- **Shows on:** 'Send us 3 photos' band, tile 2
- **Save as:** `apps/web/public/ai/photo-guide/upper-teeth.jpg` — 800×800 (1:1)
- **Alt text (already in the site):** Illustration of a man photographing his upper teeth with a phone

```text
An Indian man tilts his head back with his mouth open wide, holding a smartphone below his chin and pointing it up to photograph his upper teeth, in good daylight. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Photo 3: lower teeth

- **Shows on:** 'Send us 3 photos' band, tile 3
- **Save as:** `apps/web/public/ai/photo-guide/lower-teeth.jpg` — 800×800 (1:1)
- **Alt text (already in the site):** Illustration of a man photographing his lower teeth with a phone

```text
An Indian man tilts his head down with his mouth open wide, holding a smartphone above and pointing it down to photograph his lower teeth, in good daylight. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

## Home page

### [x] The right diagnosis comes first

- **Shows on:** Home page, 'Why patients choose RedCity', middle card
- **Save as:** `apps/web/public/ai/home/diagnosis-first.jpg` — 1600×1200 (4:3)
- **Alt text (already in the site):** Illustration of a dentist explaining an X-ray to a patient

```text
A calm, honest conversation in a dental surgery: an Indian patient sits upright in the chair, listening, while a dentist shown only from behind points to a dental X-ray on a monitor. The dentist's face is not visible. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 4:3.
```

## Service catalogue (not on the website)

### [x] Dental implants

- **Shows on:** Catalogue card and PDF page: Dental Implants
- **Save as:** `apps/web/public/ai/catalogue/implants.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a dental implant with its crown, set in the jawbone between two natural teeth

```text
A single dental implant shown in a clean cross-section of soft pink gum and pale jawbone, standing between two natural teeth: a titanium screw post in the bone, a short abutment, and a natural ivory crown on top. A thin gold ring marks where the crown meets the abutment. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Full mouth rehabilitation

- **Shows on:** Catalogue card and PDF page: Full Mouth Rehabilitation
- **Save as:** `apps/web/public/ai/catalogue/full-mouth-rehabilitation.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a complete upper and lower set of teeth on a dental model

```text
A complete upper and lower set of natural-looking teeth on a dental model, slightly open so both arches are visible, with even, healthy-looking teeth and gums, shown at a three-quarter angle. A small gold dental mirror rests beside the model. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Smile makeover

- **Shows on:** Catalogue card and PDF page: Smile Makeover
- **Save as:** `apps/web/public/ai/catalogue/smile-makeover.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of an arc of front teeth beside a shade guide and a veneer

```text
A gentle arc of upper front teeth floating above the background, beside a fanned dental shade guide in graded ivory tones and one thin porcelain veneer. A few tiny gold sparkles float near the teeth. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Check-up

- **Shows on:** Catalogue card and PDF page: Check-up with Dr. Sahu
- **Save as:** `apps/web/public/ai/catalogue/checkup.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a healthy tooth with a dental mirror and probe

```text
A healthy lower molar tooth model standing upright, with a round dental mirror and a slim dental probe laid neatly across each other in front of it, their handles in deep red. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Teeth cleaning

- **Shows on:** Catalogue card and PDF page: Teeth Cleaning (Scaling & Polishing)
- **Save as:** `apps/web/public/ai/catalogue/cleaning.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a tooth being professionally cleaned

```text
A bright, healthy molar tooth model with a soft clean shine, a slim curved scaling instrument touching its gum line, and a few tiny water droplets and gold sparkles around it. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Digital X-ray

- **Shows on:** Catalogue card and PDF page: Digital X-ray
- **Save as:** `apps/web/public/ai/catalogue/digital-xray.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a digital dental X-ray sensor beside a tooth

```text
A small rounded-rectangle digital dental X-ray sensor with a short coiled cable, lying beside a healthy molar tooth model. The sensor surface is plain and blank, with no image on it. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Online photo review

- **Shows on:** Catalogue card and PDF page: Online Photo Review
- **Save as:** `apps/web/public/ai/catalogue/photo-review.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a hand holding a phone with a smile photo and a voice message bubble

```text
An Indian woman's hand holds a smartphone; the screen shows a simple illustrated close-up of a smile. Beside the phone floats a rounded speech bubble containing only a sound-wave shape, suggesting a voice message reply. No face is shown. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Membership plans

- **Shows on:** Catalogue cards and PDF page: Basic, Advanced and Pro memberships
- **Save as:** `apps/web/public/ai/catalogue/membership.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a tooth in front of a shield, beside a calendar and a toothbrush

```text
A healthy tooth model standing in front of a soft rounded shield shape in deep red, beside a small desk calendar whose blank grid has two days marked with small gold dots. A toothbrush lies in front. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Family membership

- **Shows on:** Catalogue card and PDF page: Family with Pro
- **Save as:** `apps/web/public/ai/catalogue/membership-family.jpg` — 1200×1200 (1:1)
- **Alt text (already in the site):** Illustration of a family of four brushing their teeth together

```text
A Punjabi family of four, two parents and two young children, brushing their teeth together at a bathroom mirror at home, smiling at each other. Seen from a slight angle so the faces are simple and friendly. Draw it as a warm, modern editorial illustration: clean flat shapes, soft shading and a subtle paper-grain texture, in a limited palette of cream (#FBF6F4), blush pink (#F6ECE9), deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). People are Indian, with natural skin tones, friendly simple faces and everyday clothes. Calm and reassuring, never frightening or gory. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 1:1.
```

### [x] Catalogue cover

- **Shows on:** PDF catalogue, cover page (top half)
- **Save as:** `apps/web/public/ai/catalogue/cover.jpg` — 1600×1200 (4:3)
- **Alt text (already in the site):** Illustration of a dental model, an implant crown and a mirror arranged as a still life

```text
A calm still life on a cream surface: a model of an upper set of teeth, a single implant crown and a dental mirror arranged in a loose group in the lower right, with a soft gold arc behind them. The upper left half of the image is empty cream space for a title. Render it as a soft, matte 3D clay-style illustration: smooth rounded forms, gentle diffused studio light from the upper left, soft contact shadows, on a warm cream background (#FBF6F4). Teeth are natural ivory and gums a soft healthy pink. Use small accents only in deep red (#A61C2E), maroon (#2B0A0F) and muted gold (#D4AF37). Calm, premium and clinical, with generous empty space around the subject. The image contains no words, letters, numbers, logos, watermarks or signatures. Teeth look anatomically believable: the right number, evenly shaped, with natural gums. It is clearly an illustration, not a photograph of a real patient or a real clinic. Aspect ratio 4:3.
```
