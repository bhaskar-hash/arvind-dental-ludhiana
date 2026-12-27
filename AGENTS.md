# Rules for AI agents editing the RedCity Dental site

Dr. Arvind Sahu's dental registration depends on these rules. They come from the NMC Ethical Advertising Guidelines (6 Oct 2026), the Dental Council rules and Dr. Sahu himself. Breaking them can lead to a warning or suspension of his registration.

## Never add

- Praise words: best, No. 1, top, leading, advanced, world-class, affordable, cheapest, painless, guaranteed, 100%, zero, forever, instant.
- Free, discounts, offers, "limited time".
- Reviews, ratings, testimonials, patient stories, before/after photos.
- Anything that asks patients for reviews: no review pages, review QR codes or standees, "rate us" links, and never ready-made review text for patients to post. It breaks the NMC rules and Google's review policies. A review feature was removed on 21 Dec 2026 for this reason.
- Dr. Sahu's photo anywhere except /about and the home page's "A note from Dr. Sahu" section. Never on the ads landing pages (/lp) or in ads.
- Comparisons with other clinics or dentists ("other clinics", "corporate", "cut-price", "weekend courses"), or statistics about them.
- X-ray charges. Dr. Sahu asked on 14 Nov 2026 that they not be mentioned.
- Clinic facts not already in `apps/web/src/lib` (equipment, brands, labs, CAD/CAM, CBCT, procedures, travel times, prices). Ask the website team first.
- "Diagnosis", "triage" or "diagnostic tool" for the WhatsApp photo review. Keep this sentence as it is: "Dr. Sahu will personally review your photos and send you a voice message — this is not an automated diagnosis."
- AI images without the "AI illustration" label. Use the `AiImage` component, which adds it.

## Facts

- Clinic facts live in `apps/web/src/lib/` (`business.ts`, `doctor.ts`, `pricing.ts`, `services.ts`). Use them; don't retype them.
- Quote prices only from `pricing.ts`. Dental implants: show only "from ₹18,000 per implant" (`implantFromFee`), always as "from". Never add other implant prices, ranges or packages (an earlier agent invented ₹25,000–45,000).
- Show the doctor's name, qualifications and "Registration No. 20407A" together.
- Keep the four menu items: Treatments, Prices & plans, About, Visit us.

## SEO data that lives outside blog.ts

- `apps/web/src/lib/article-meta.ts` holds each article's first-published date, its "Further reading" sources (checked links only) and the /blog topic groups. Add an entry there for every new article.
- After adding or changing pages, run `node scripts/indexnow.mjs` from the repo root.
- Town pages (/areas): towns live in `apps/web/src/lib/areas.ts`. RedCity has ONE clinic, in Ludhiana; never suggest a branch elsewhere. No travel times or distances (use the Google Maps link). Each town keeps its own intro and tip; don't copy one town's text to another (Google treats near-copies as doorway pages). Punjabi and Hindi versions (/pa/areas, /hi/areas) are in `lib/i18n-areas.ts`: when a town's English intro or tip changes, change it there too.
- Safety claims: clinic-specific infection-control steps live in `apps/web/src/lib/safety.ts` and show only when `confirmed: true`, set after Dr. Sahu confirms them. Don't write sterilisation or equipment claims anywhere else.
- Logo: use the `Logo` / `LogoMark` component (vector). The old PNG with the skyline photo is not used on the site.
- Punjabi and Hindi pages: `apps/web/src/lib/i18n.ts` (which pages) and `lib/i18n-content.ts` (text). When an English page's facts change, change its translations too. Same rules apply in every language: no praise words, offers or X-ray charges.

## Before you push or deploy

- Run `git fetch` and look at what changed on `origin/main`.
- Run `pnpm --filter @redcity/web build`.
- `NEXT_PUBLIC_SITE_URL` must stay `https://www.redcitydental.com`.
