#!/usr/bin/env node
/**
 * Tells Bing, Yandex and other IndexNow search engines about every indexable
 * page on the site. No sign-in needed. Google does NOT use IndexNow; for Google
 * use Search Console (submit the sitemap, then "Request indexing" for key pages).
 *
 * Run after a deploy that adds or changes pages:
 *   node scripts/indexnow.mjs                      # check and submit
 *   node scripts/indexnow.mjs --dry-run            # only check, send nothing
 *   node scripts/indexnow.mjs --skip=/blog/some-article   # leave a page out
 *
 * The key below is public by design: IndexNow proves ownership by finding the
 * same key at https://www.redcitydental.com/<key>.txt (apps/web/public/).
 */
const HOST = "www.redcitydental.com";
const KEY = "3ff113055da034bb5371afa0e0f06857";
const SITE = `https://${HOST}`;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const skip = args.filter((a) => a.startsWith("--skip=")).map((a) => a.slice(7));

async function get(url) {
  const res = await fetch(url, { headers: { "user-agent": "redcity-indexnow-check" }, redirect: "manual" });
  return { status: res.status, headers: res.headers, body: res.status === 200 ? await res.text() : "" };
}

const sitemap = await get(`${SITE}/sitemap.xml`);
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) throw new Error("No URLs found in the sitemap");

const keyFile = await get(`${SITE}/${KEY}.txt`);
if (keyFile.body.trim() !== KEY) throw new Error(`Key file is not live yet at ${SITE}/${KEY}.txt: deploy first`);

const ok = [];
for (const url of urls) {
  const path = new URL(url).pathname;
  if (skip.some((s) => path === s)) { console.log("skip (asked)  ", path); continue; }
  const page = await get(url);
  const noindex = /noindex/i.test(page.headers.get("x-robots-tag") ?? "") || /<meta[^>]+name="robots"[^>]+noindex/i.test(page.body);
  if (page.status !== 200) console.log(`skip (HTTP ${page.status})`, path);
  else if (noindex) console.log("skip (noindex)", path);
  else ok.push(url);
}

console.log(`\n${ok.length} of ${urls.length} sitemap pages are indexable`);
if (dryRun) process.exit(0);

const res = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: ok }),
});
console.log(`IndexNow answered HTTP ${res.status} ${res.statusText}`);
console.log("200 or 202 means accepted (202: key check still pending). 4xx means rejected.");
