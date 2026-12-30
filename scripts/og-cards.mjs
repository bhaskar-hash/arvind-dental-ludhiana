#!/usr/bin/env node
/**
 * Makes the share cards: the picture WhatsApp, Facebook and others show when
 * someone sends a link. One per page, 1200×630, in apps/web/public/og/.
 *
 *   pnpm --filter @redcity/web build
 *   node scripts/og-cards.mjs              # every card
 *   node scripts/og-cards.mjs moga prices  # only cards whose name contains a word
 *
 * The heading comes from each built page and the prices from lib/pricing.ts,
 * so run it again after a heading, price or logo changes, then commit the
 * pictures. It needs Google Chrome and macOS (sips). Nothing is sent anywhere.
 *
 * Rules it keeps: no portrait of Dr. Sahu, no praise words, AI pictures carry
 * the "AI illustration" label, implants only as "from".
 */
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const WEB = join(ROOT, "apps/web");
const PUBLIC = join(WEB, "public");
const NEXT = join(WEB, ".next");
const PAGES = join(NEXT, "server/app");
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const only = process.argv.slice(2);

if (!existsSync(join(PAGES, "index.html"))) {
  console.error("No build found. Run: pnpm --filter @redcity/web build");
  process.exit(2);
}

/* ---------- facts, from the same files as the website ---------- */

const lib = (name) => readFileSync(join(WEB, "src/lib", `${name}.ts`), "utf8");
const take = (text, pattern, what) => {
  const m = text.match(pattern);
  if (!m) throw new Error(`Couldn't read ${what} from lib/. Has the file changed?`);
  return m[1];
};
const rupees = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const pricing = lib("pricing");
const business = lib("business");
const doctor = lib("doctor");
const price = {
  checkup: rupees(take(pricing, /checkup: (\d+)/, "the check-up fee")),
  cleaning: rupees(take(pricing, /cleaning: (\d+)/, "the cleaning fee")),
  zirconia: rupees(take(pricing, /zirconia: (\d+)/, "the zirconia price")),
  pfm: rupees(take(pricing, /pfm: (\d+)/, "the PFM price")),
  implant: rupees(take(pricing, /implantFromFee = (\d+)/, "the implant price")),
};
const hours = [...take(business, /openingHours: \[([^\]]+)\]/, "the opening hours").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const phone = take(business, /telephoneShort: "([^"]+)"/, "the phone number");
const doctorLine = `${take(doctor, /name: "([^"]+)"/, "the doctor's name")}, ${take(doctor, /credentials: "([^"]+)"/, "the qualifications")}`;
const registration = take(doctor, /registration: "([^"]+)"/, "the registration number");

const WORDS = {
  en: {
    label: "RedCity Dental Care, Ludhiana",
    checkup: `Check-up ${price.checkup}`,
    cleaning: `Cleaning ${price.cleaning}`,
    implant: `Implants from ${price.implant}`,
    estimate: "Written estimate first",
    list: [
      ["Check-up", price.checkup],
      ["Cleaning", price.cleaning],
      ["PFM crown, per tooth", `from ${price.pfm}`],
      ["Zirconia crown, per tooth", `from ${price.zirconia}`],
      ["Dental implant, each", `from ${price.implant}`],
    ],
    place: "South Model Gram, Ludhiana",
  },
  pa: {
    label: "RedCity Dental Care, ਲੁਧਿਆਣਾ",
    checkup: `ਜਾਂਚ ${price.checkup}`,
    cleaning: `ਸਫ਼ਾਈ ${price.cleaning}`,
    implant: `ਇਮਪਲਾਂਟ ${price.implant} ਤੋਂ`,
    estimate: "ਪਹਿਲਾਂ ਲਿਖਤੀ ਅੰਦਾਜ਼ਾ",
    list: [
      ["ਜਾਂਚ", price.checkup],
      ["ਸਫ਼ਾਈ", price.cleaning],
      ["PFM ਕ੍ਰਾਊਨ, ਪ੍ਰਤੀ ਦੰਦ", `${price.pfm} ਤੋਂ`],
      ["ਜ਼ਿਰਕੋਨੀਆ ਕ੍ਰਾਊਨ, ਪ੍ਰਤੀ ਦੰਦ", `${price.zirconia} ਤੋਂ`],
      ["ਇਮਪਲਾਂਟ, ਪ੍ਰਤੀ ਇਮਪਲਾਂਟ", `${price.implant} ਤੋਂ`],
    ],
    place: "ਸਾਊਥ ਮਾਡਲ ਗ੍ਰਾਮ, ਲੁਧਿਆਣਾ",
  },
  hi: {
    label: "RedCity Dental Care, लुधियाना",
    checkup: `जाँच ${price.checkup}`,
    cleaning: `सफ़ाई ${price.cleaning}`,
    implant: `इम्प्लांट ${price.implant} से`,
    estimate: "पहले लिखित अनुमान",
    list: [
      ["जाँच", price.checkup],
      ["सफ़ाई", price.cleaning],
      ["PFM क्राउन, प्रति दाँत", `${price.pfm} से`],
      ["ज़िरकोनिया क्राउन, प्रति दाँत", `${price.zirconia} से`],
      ["इम्प्लांट, प्रति इम्प्लांट", `${price.implant} से`],
    ],
    place: "साउथ मॉडल ग्राम, लुधियाना",
  },
};

/* ---------- pages ---------- */

const walk = (dir, ext) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p, ext) : p.endsWith(ext) ? [p] : [];
  });
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const cards = new Map();
for (const file of walk(PAGES, ".html")) {
  const html = readFileSync(file, "utf8");
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1] ?? "";
  const home = relative(PAGES, file) === "index.html";
  const id = home ? "default" : image.match(/\/og\/([\w-]+)\.jpg$/)?.[1];
  if (!id) continue;
  if (cards.has(id)) throw new Error(`Two pages share the card "${id}"`);
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
  const parts = h1.split(/<span class="sr-only">[^<]*<\/span>/).map(strip);
  const lang = /^(pa|hi)-/.exec(id)?.[1] ?? "en";
  cards.set(id, {
    id,
    lang,
    label: parts.length > 1 ? parts[0] : home ? "Dentist in Ludhiana" : WORDS[lang].label,
    headline: parts[parts.length - 1],
    drawing: html.match(/<svg viewBox="0 0 360 360"[\s\S]*?<\/svg>/)?.[0],
  });
}

// One or two facts, large enough to read in a phone's small preview.
function facts({ id, lang }) {
  const w = WORDS[lang];
  const topic = id.replace(/^(pa|hi)-/, "");
  if (topic === "service-dental-implants") return [w.implant];
  if (topic === "service-crowns") return [`PFM from ${price.pfm}`, `Zirconia from ${price.zirconia}`];
  if (topic === "service-teeth-cleaning") return [w.cleaning, w.checkup];
  if (topic.startsWith("service-")) return [w.checkup, w.estimate];
  if (topic === "prices") return [w.estimate];
  if (id === "location") return hours;
  return [w.checkup, w.implant];
}

const url = (path) => pathToFileURL(join(PUBLIC, path)).href;
const AI_LABEL = `<span class="ai">AI illustration</span>`;

function picture({ id, lang, drawing }) {
  const topic = id.replace(/^(pa|hi)-/, "");
  if (topic === "prices")
    return `<div class="list" lang="${lang}">${WORDS[lang].list.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join("")}</div>`;
  if (topic === "services")
    return `<div class="grid">${["root-canal-treatment", "crowns", "dentures-bridges", "teeth-whitening"].map((s) => `<img src="${url(`ai/treatments/${s}.jpg`)}">`).join("")}</div>${AI_LABEL}`;
  const slug = topic.startsWith("service-") ? topic.slice(8) : null;
  const ai =
    slug === "dental-implants"
      ? "ai/home/implant-parts.jpg"
      : slug && existsSync(join(PUBLIC, `ai/treatments/${slug}.jpg`))
        ? `ai/treatments/${slug}.jpg`
        : topic === "quality"
          ? "ai/home/diagnosis-first.jpg"
          : null;
  if (ai) return `<img src="${url(ai)}">${AI_LABEL}`;
  if (slug && drawing) return `<div class="drawing">${drawing}</div>`;
  if (slug === "full-mouth-rehabilitation") return `<img src="${url("ai/catalogue/full-mouth-rehabilitation.jpg")}">${AI_LABEL}`;
  if (slug) throw new Error(`No picture for the card "${id}"`);
  return `<img src="${url("clinic-exterior.jpg")}" style="object-position:62% 70%">`;
}

/* ---------- drawing the cards ---------- */

// The website's own fonts, from the build.
const css = walk(join(NEXT, "static/css"), ".css")
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");
const fontFaces = (css.match(/@font-face\s*\{[^}]*\}/g) ?? [])
  .join("\n")
  .replace(/url\((["']?)\/_next\//g, (_, q) => `url(${q}${pathToFileURL(NEXT).href}/`);
const family = (name) => take(css, new RegExp(`--font-${name}:\\s*([^;}]+)`), `the ${name} font`);
const mark = readFileSync(join(PUBLIC, "redcity-logo-mark.svg"), "utf8").replace(/<\?xml[^>]*>/, "");

const page = (card) => `<!doctype html><html lang="${card.lang}"><meta charset="utf-8"><style>
${fontFaces}
:root{--head:${family("rupee")},${family("headline")};--body:${family("body")};--gur:${family("gurmukhi")}}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;display:flex;background:#2B0A0F;color:#fff;font-family:var(--body),var(--gur),"Kohinoor Devanagari","Noto Sans Devanagari",sans-serif}
.text{width:716px;padding:52px 52px 46px 60px;display:flex;flex-direction:column}
.logo{display:flex;align-items:center;gap:16px}
.logo svg{width:66px;height:66px}
.logo b{display:block;font:800 40px/1 var(--head);letter-spacing:-.02em}
.logo b i{font-style:normal;color:#F2707E}
.logo small{display:block;margin-top:8px;font-size:14px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:#CDBCB9}
.label{margin-top:32px;font-size:27px;font-weight:600;line-height:1.3;color:#EBCF7C}
.fit{flex:1;min-height:0;display:flex;align-items:flex-start;padding-top:12px}
h1{font-family:var(--head),var(--gur),"Kohinoor Devanagari",sans-serif;font-weight:800;letter-spacing:-.02em;line-height:1.1;text-wrap:balance}
:is([lang=pa],[lang=hi]) h1{letter-spacing:0;line-height:1.34;font-weight:700}
.facts{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:28px}
.facts span{border-radius:12px;background:#fff;color:#1F1718;padding:10px 16px;font-size:28px;font-weight:700;line-height:1.25;white-space:nowrap}
.foot{margin-right:-40px;font-size:17.5px;line-height:1.5;color:#E3D1CE;white-space:nowrap}
.foot b{color:#fff;font-weight:600}
.pic{position:relative;flex:1;background:#FBF6F4}
.pic>img{width:100%;height:100%;object-fit:cover;display:block}
.ai{position:absolute;left:18px;bottom:18px;border-radius:99px;background:rgba(0,0,0,.6);padding:6px 14px;font-size:19px;font-weight:600}
.grid{display:grid;grid-template:1fr 1fr/1fr 1fr;gap:4px;height:100%}
.grid img{width:100%;height:100%;min-height:0;object-fit:cover}
.drawing{height:100%;display:flex;align-items:center;justify-content:center;padding:34px}
.drawing svg{width:100%;height:auto}
.list{height:100%;display:flex;flex-direction:column;justify-content:center;padding:0 40px;color:#1F1718}
.list div{padding:19px 0;border-top:2px solid #EADFDC;font-size:23px;line-height:1.35;color:#5E5456}
.list div:first-child{border-top:0}
.list b{display:block;margin-top:2px;font-family:var(--head),var(--gur),sans-serif;font-size:35px;font-weight:800;line-height:1.25;color:#A61C2E}
</style><body>
<div class="text">
  <div class="logo">${mark}<span><b><i>Red</i>City</b><small>Dental Care &amp; Implant Centre</small></span></div>
  <p class="label">${card.label}</p>
  <div class="fit"><h1>${card.headline}</h1></div>
  <div class="facts">${facts(card).map((f) => `<span>${f}</span>`).join("")}</div>
  <p class="foot"><b>${doctorLine}</b><br>${registration} · ${WORDS[card.lang].place} · ${phone}</p>
</div>
<div class="pic">${picture(card)}</div>
<script>
  // The largest heading that fits the space.
  document.fonts.ready.then(() => {
    const h = document.querySelector("h1"), box = document.querySelector(".fit");
    for (let s = 62; s > 30; s--) { h.style.fontSize = s + "px"; if (h.offsetHeight <= box.clientHeight - 40 && h.scrollWidth <= box.clientWidth) break; }
  });
</script></body></html>`;

const work = mkdtempSync(join(tmpdir(), "og-"));
mkdirSync(join(PUBLIC, "og"), { recursive: true });

async function make(card) {
  const html = join(work, `${card.id}.html`);
  const png = join(work, `${card.id}.png`);
  const jpg = card.id === "default" ? join(PUBLIC, "og-default.jpg") : join(PUBLIC, "og", `${card.id}.jpg`);
  writeFileSync(html, page(card));
  await run(CHROME, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    "--force-device-scale-factor=1",
    "--virtual-time-budget=5000",
    `--user-data-dir=${join(work, `profile-${card.id}`)}`,
    "--window-size=1200,630",
    `--screenshot=${png}`,
    pathToFileURL(html).href,
  ]);
  await run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "72", png, "--out", jpg]);
  return `${relative(ROOT, jpg)}  ${Math.round(statSync(jpg).size / 1024)} KB`;
}

try {
  const list = [...cards.values()].filter((c) => !only.length || only.some((w) => c.id.includes(w)));
  const queue = [...list];
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let c = queue.shift(); c; c = queue.shift()) console.log(await make(c));
    }),
  );
  // Cards no page uses any more.
  for (const f of readdirSync(join(PUBLIC, "og"))) if (!cards.has(f.replace(/\.jpg$/, ""))) console.log(`Not used by any page: public/og/${f}`);
  console.log(`\n${list.length} cards made.`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
