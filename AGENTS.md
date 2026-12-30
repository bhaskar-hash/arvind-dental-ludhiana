# Rules for AI agents editing the RedCity Dental site

Dr. Arvind Sahu's dental registration depends on these rules. Breaking them can lead to a notice, suspension or removal from the register. They come from:

- **The dentists' own code:** Revised Dentists (Code of Ethics) Regulations, 2014, chapter 8 ([official text](https://www.ida.org.in/pdf/4_Code_of_Ethics_2014.pdf)). Clause 8.2.9 allows a factual clinic website that shows treatments and fees. Clauses 8.1.2, 8.1.3, 8.1.8, 8.2 and 8.2.8 are behind several rules below.
- **The National Dental Commission's advisory of 14 Oct 2026** on testimonials, before/after photos, filmed procedures and misleading claims. We have read reports of it, not the document itself.
- **The NMC guidelines of 6 Oct 2026.** They are written for medical doctors. We follow them too, because they are stricter in places.
- **Dr. Sahu.**

## Never add

- Praise words: best, No. 1, top, leading, advanced, world-class, affordable, cheapest, painless, guaranteed, 100%, zero, forever, instant.
- Free, discounts, offers, "limited time" (clause 8.1.3). The membership plans in `pricing.ts` are the ones Dr. Sahu approved on 6 Oct 2026; don't add others or push them harder.
- Reviews, ratings, testimonials, patient stories, before/after photos.
- Anything that asks patients for reviews: no review pages, review QR codes or standees, "rate us" links, and never ready-made review text for patients to post. It breaks the NMC rules and Google's review policies. A review feature was removed on 21 Dec 2026 for this reason.
- Camps, talks or events in schools, colleges or old-age homes (clause 8.1.2). Check-ups at offices and factories are on /dental-camps.
- Photos or videos of patients or procedures.
- A phone number, address or "book with us" in the text of an article (clause 8.1.8). The page around it already has them.
- "Reviewed by Dr. Sahu", or an article with their name as author. That comes only from `apps/web/src/lib/doctor-review.ts`, filled in after Dr. Sahu has read the page. Never add an entry on their behalf.
- Dr. Sahu's photo anywhere except /about and the home page's "A note from Dr. Sahu" section. Never on the ads landing pages (/lp) or in ads.
- Comparisons with other clinics or dentists ("other clinics", "corporate", "cut-price", "weekend courses"), or statistics about them.
- X-ray charges. Dr. Sahu asked on 14 Nov 2026 that they not be mentioned.
- Clinic facts not already in `apps/web/src/lib` (equipment, brands, labs, CAD/CAM, CBCT, procedures, travel times, prices). Ask the website team first.
- "Diagnosis", "triage" or "diagnostic tool" for the WhatsApp photo review. Keep this sentence as it is: "Dr. Sahu will personally review your photos and send you a voice message — this is not an automated diagnosis."
- AI images without the "AI illustration" label. Use the `AiImage` component, which adds it.

## Facts

- Clinic facts live in `apps/web/src/lib/` (`business.ts`, `doctor.ts`, `hours.ts`, `policies.ts`, `pricing.ts`, `services.ts`). Use them; don't retype them.
- Quote prices only from `pricing.ts` (`routineFees`, `crownFromFee`, `implantFromFee`, `plans`), through its constants, never as typed numbers. Dental implants: show only "from ₹18,000 per implant" (`implantFromFee`), always as "from". Never add other implant prices, ranges or packages (an earlier agent invented ₹25,000–45,000).
- Show the doctor's name, qualifications and "Registration No. 20407A" together.
- Keep the four menu items: Treatments, Prices & plans, About, Visit us. Their Punjabi and Hindi names are in `apps/web/src/lib/i18n-nav.ts`.

## Articles and treatment pages

- How to write an article is at the top of `apps/web/src/lib/blog.ts`: a short answer first, plain words, a table where it helps. Health facts come from a source you have opened and read.
- Sources live in `apps/web/src/lib/sources.ts`. Only health authorities, universities, professional bodies and published research.
- Treatments (`services.ts`) can have a `timeline`: each visit and the waiting time between visits. Keep its times the same as the rest of the page, the articles and the Punjabi and Hindi pages.
- `/llms.txt` and `/llms-full.txt` are made from the site's data by `apps/web/src/lib/llms.ts`. Never write them by hand.
- Share images (`apps/web/public/og/`) are made by `scripts/og-cards.mjs` from each page's own heading and prices.
- Fonts are the site's own trimmed copies in `apps/web/src/fonts` (see the README there). Don't switch back to `next/font/google`: it broke builds at random and made every page load about 100 KB more.

## SEO data that lives outside blog.ts

- `apps/web/src/lib/article-meta.ts` holds each article's first-published date, its "Further reading" sources (checked links only) and the /blog topic groups. Add an entry there for every new article.
- After adding or changing pages, run `node scripts/indexnow.mjs` from the repo root.
- Town pages (/areas): towns live in `apps/web/src/lib/areas.ts`. RedCity has ONE clinic, in Ludhiana; never suggest a branch elsewhere. No travel times or distances (use the Google Maps link). Each town keeps its own intro and tip; don't copy one town's text to another (Google treats near-copies as doorway pages). Punjabi and Hindi versions (/pa/areas, /hi/areas) are in `lib/i18n-areas.ts`: when a town's English intro or tip changes, change it there too.
- Safety claims: clinic-specific infection-control steps live in `apps/web/src/lib/safety.ts` and show only when `confirmed: true`, set after Dr. Sahu confirms them. Don't write sterilisation or equipment claims anywhere else.
- Logo: use the `Logo` / `LogoMark` component (vector). The old PNG with the skyline photo is not used on the site.
- Visit plans on the town pages, in all three languages: `apps/web/src/lib/area-plans.ts`.
- Punjabi and Hindi pages, all in `apps/web/src/lib/`: `i18n.ts` (which pages), `i18n-content.ts` (their text), `i18n-treatments.ts` (the list of every treatment), `i18n-nav.ts` (menu and language switch), `i18n-footer.ts`, `i18n-forms.ts` (booking form). When an English page's facts change, change its translations too. Same rules apply in every language: no praise words, offers or X-ray charges.
- To add a page in Punjabi and Hindi: add its path to `LOCALIZED_PATHS`, its text in both languages, and a route under `app/[lang]`. The sitemap, hreflang links and language switch pick it up by themselves.
- On English pages, write "ਪੰਜਾਬੀ" in `font-body`. `font-gurmukhi` there makes every visitor download the Punjabi font for one word.

## Before you push or deploy

- Run `git fetch` and look at what changed on `origin/main`.
- Run `pnpm --filter @redcity/web build` with the dev server stopped.
- Run `node scripts/site-check.mjs`. It reads the build and stops on banned words, X-ray prices, prices that aren't ours, broken links, missing share images and SEO mistakes. Fix the page, not the check.
- If a heading, a price or the logo changed, run `node scripts/og-cards.mjs` (needs the build and Google Chrome) and look at the cards.
- If a page changed in substance, set its date: `PAGE_DATES` in `apps/web/src/lib/seo.ts`, or `article-meta.ts` for articles.
- `NEXT_PUBLIC_SITE_URL` must stay `https://www.redcitydental.com`.
