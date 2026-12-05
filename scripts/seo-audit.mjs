#!/usr/bin/env node
// SEO / GEO health check for treatmentshub.com. Runs against a production
// build served locally, or directly against the live site.
//
//   Local build:   npm run build && node scripts/seo-audit.mjs
//                  (or AUDIT_BASE=http://localhost:4201 when a server is up)
//   Live site:     AUDIT_BASE=https://www.treatmentshub.com node scripts/seo-audit.mjs
//
// With an https AUDIT_BASE every request goes straight to the hostname it is
// meant for (the hub, the legacy host for the migration checks, the bare apex
// for the apex check), so the live run needs no forwarder. Behind an egress
// proxy set NODE_USE_ENV_PROXY=1 (and NODE_EXTRA_CA_CERTS=<bundle> if the
// proxy re-signs TLS); hosts the proxy cannot reach come back as status 0
// FAIL lines (the legacy host from a restricted environment). The live site
// renders the CMS config stored in Blob, which the local build does not read
// (Nov 15, 2026 audit, F6), so the live run is the one that counts after a
// deploy; the local run is the pre-merge gate.
//
// Locally, starts `next start` on AUDIT_PORT (default 4310) unless AUDIT_BASE
// points at a server that is already up. Crawls every URL in the hub sitemaps
// with the production Host header and checks the signals that have actually
// broken on this site before. Prints FAIL / WARN lines and a final RESULT
// line; exits 1 on any FAIL so a scheduler can tell pass from fail. A network
// error on a URL is reported as status 0 (a FAIL line), never a crash.
//
// FAIL (must be fixed):
//   - a sitemap URL that is not a 200, or redirects
//   - canonical not equal to the sitemap URL
//   - a sitemap URL that carries noindex
//   - missing <title>, duplicate <title>, missing/multiple <h1>
//   - invalid JSON-LD, or an Article whose author is typed as a Person
//     named "...Team" (the research team is an Organization)
//   - the legacy brand ("TopWeightLoss") anywhere in a hub page
//   - ">undefined<" / ">NaN<" leaks in rendered HTML
//   - robots.txt without the hub sitemap line; sitemap index missing a
//     vertical; an llms.txt link that is not a 200
//   - legacy-host sample URLs not 301ing in one hop to the hub equivalent
//   - a vertical-prefixed copy of a shared page (/hair-loss/disclaimer)
//     answering 200 instead of 301
//   - a page that links to a non-canonical internal URL that redirects
//     or 404s (excluding intentionally noindexed slugs and images)
// WARN (report only):
//   - title > 70 chars, description missing or > 200 chars
//   - sitemap URLs without a medical review (reviewedBy) - count only
//   - Article schema without datePublished - count only
//   - HTML over 1 MB
//   - a JSON-LD node missing a recommended field (one line per type.field)
//
// Schema fields (scripts/schema-check.mjs): a missing required field on
// Article, FAQPage, BreadcrumbList, Organization, ItemList, ImageObject,
// Product, Review, Offer, Dataset or WebSite is a FAIL, unless that
// type.field is in SCHEMA_BASELINE below (known, reported gaps: WARN until
// fixed). SCHEMA_STRICT=1 ignores the
// baseline. A SCHEMA table with per-type counts is printed before RESULT.
//
// Crawl settings (flag or env):
//   --concurrency=N  AUDIT_CONCURRENCY   parallel page fetches (default 2
//                                        local: one `next start` times out
//                                        under more; 4 over https)
//   --timeout=MS     AUDIT_TIMEOUT_MS    per request (default 60000)
//   --retries=N      AUDIT_RETRIES       extra attempts after a network
//                                        error or timeout (default 2)
// A request that never got an HTTP answer is printed as "FAIL [connection]"
// and counted apart from content failures on the FAILURES line, so a busy or
// dead server is not mistaken for broken pages.
import { spawn } from "node:child_process";
import http from "node:http";
import { setTimeout as sleep } from "node:timers/promises";
import { checkSchema } from "./schema-check.mjs";

const HOST = "www.treatmentshub.com";
const ORIGIN = `https://${HOST}`;
const LEGACY_HOST = "www.topweightloss.io";
const PORT = Number(process.env.AUDIT_PORT || 4310);
const BASE = process.env.AUDIT_BASE || `http://localhost:${PORT}`;
const SECURE = new URL(BASE).protocol === "https:";
const VERTICALS = ["weight-loss", "hair-loss", "trt", "hrt", "online-therapy"];
const SHARED_PAGES = ["disclaimer", "how-we-rank", "find-your-match", "about", "affiliate-disclosure", "editorial-standards", "privacy", "terms"];
// Internal links that are allowed to point outside the sitemap.
const LINK_ALLOW = [/^\/weight-loss\/articles\/noom-/, /^\/verification\//, /\.(webp|png|jpg|svg|pdf)$/i, /^\/_next\//, /^\/api\//];

const flag = (name, env, def) => {
  const arg = process.argv.find((a) => a.startsWith(`--${name}=`));
  const n = Number(arg ? arg.split("=")[1] : process.env[env]);
  return Number.isFinite(n) && n >= 0 && (arg || process.env[env]) ? n : def;
};
const TIMEOUT_MS = flag("timeout", "AUDIT_TIMEOUT_MS", 60_000) || 60_000;
const RETRIES = flag("retries", "AUDIT_RETRIES", 2);
// Known required-field gaps that are not fixed yet: a "Type.field" key listed
// here warns instead of failing. Remove a key once its count reaches zero so
// a regression fails. SCHEMA_STRICT=1 ignores the list.
// Four keys were baselined when the check was added (Dec 5, 2026, 426
// pages). Three were fixed the same day, removed, and now fail:
//   ItemList.itemListElement    5 pages. The product carousel emitted an
//                              empty list when every card was imageless.
//   Offer price / currency      /weight-loss/black-friday-glp1-deals. An
//                              offer with no price gets no Offer node.
// One is still baselined:
//   Article.datePublished      16 provider reviews, down from 57. Dates
//                              come from src/data/review-publish-dates.ts
//                              (a new review needs an entry there). These 16
//                              have a dateModified earlier than their first
//                              publish date on this site (13 ported from the
//                              predecessor sites, 3 hair-loss), so the date
//                              is withheld until the operator decides how
//                              dateModified should read. See that file.
// Add a key only for a gap that has been reported to the operator and cannot
// be fixed in the same change.
const SCHEMA_BASELINE = new Set(process.env.SCHEMA_STRICT === "1" ? [] : ["Article.datePublished"]);

const fails = [];
const connFails = [];
const warns = [];
// A response with status 0 never reached the application: connection refused,
// reset, timeout. Those are kept apart from content failures.
const fail = (m, r) => (r && r.status === 0 ? connFails.push(`${m}${r.error && !m.includes(r.error) ? ` (${r.error})` : ""}`) : fails.push(m));
const warn = (m) => warns.push(m);

// Local: node:http rather than fetch, because undici silently drops a
// caller-set Host header and the proxy routes on Host (hub vs legacy vs
// other). Live: fetch to https://<host><path> - the Host is the real hostname
// so nothing needs overriding, and undici's proxy support (NODE_USE_ENV_PROXY)
// reports a reset tunnel as a rejected promise, where node:https emitted an
// unhandled socket 'error' and killed the run.
function get(path, { host = HOST, ua = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" } = {}) {
  const failed = (e) => ({ status: 0, location: "", body: "", headers: {}, error: e?.cause?.message || e?.message || String(e) });
  const once = SECURE
    ? async () => {
        try {
          const r = await fetch(`https://${host}${path}`, { redirect: "manual", headers: { "User-Agent": ua }, signal: AbortSignal.timeout(TIMEOUT_MS) });
          return { status: r.status, location: r.headers.get("location") || "", body: await r.text(), headers: Object.fromEntries(r.headers) };
        } catch (e) {
          return failed(e);
        }
      }
    : () =>
        new Promise((resolve) => {
          const base = new URL(BASE);
          const req = http.request(
            { hostname: base.hostname, port: base.port || 80, path, method: "GET", headers: { Host: host, "User-Agent": ua } },
            (res) => {
              const chunks = [];
              res.on("data", (c) => chunks.push(c));
              res.on("error", (e) => resolve(failed(e)));
              res.on("end", () =>
                resolve({
                  status: res.statusCode ?? 0,
                  location: res.headers.location || "",
                  body: Buffer.concat(chunks).toString("utf8"),
                  headers: res.headers,
                }),
              );
            },
          );
          req.setTimeout(TIMEOUT_MS, () => req.destroy(new Error(`timeout after ${TIMEOUT_MS} ms`)));
          req.on("error", (e) => resolve(failed(e)));
          req.end();
        });
  // A network error (unreachable host, reset, timeout) is retried RETRIES
  // times with a growing pause, then reported as status 0 - a
  // "FAIL [connection]" line, never a crash of the whole crawl.
  return (async () => {
    let r = await once();
    for (let i = 1; i <= RETRIES && r.status === 0; i++) {
      await sleep(1500 * i);
      r = await once();
    }
    return r;
  })();
}

let server = null;
function stopServer() {
  if (!server?.pid) return;
  try {
    process.kill(-server.pid, "SIGTERM");
  } catch {
    try {
      server.kill();
    } catch {}
  }
}
async function ensureServer() {
  const probe = await get("/robots.txt");
  if (probe.status === 200) return;
  // A live target is never started here.
  if (SECURE) throw new Error(`${BASE}/robots.txt answered ${probe.status}${probe.error ? ` (${probe.error})` : ""}`);
  // Detached so the whole process group (npx -> next -> server) can be
  // stopped at the end; killing only the npx wrapper left the server running.
  server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    stdio: "ignore",
    detached: true,
    env: { ...process.env, PORT: String(PORT) },
  });
  for (let i = 0; i < 60; i++) {
    await sleep(1000);
    try {
      if ((await get("/robots.txt")).status === 200) return;
    } catch {}
  }
  throw new Error(`server did not come up on ${BASE}`);
}

// Lengths are measured on decoded text (&amp; is one character in a SERP).
const decode = (t) =>
  t
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"")
    .replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&rsquo;/g, "\u2019").replace(/&lsquo;/g, "\u2018")
    .replace(/&ldquo;/g, "\u201c").replace(/&rdquo;/g, "\u201d").replace(/&nbsp;/g, " ").replace(/&ndash;/g, "\u2013").replace(/&mdash;/g, "\u2014");
const attr = (tag, name) => decode((tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1] ?? "");
function parse(html) {
  const title = decode((html.match(/<title[^>]*>([^<]*)<\/title>/) || [])[1]?.trim() ?? "");
  const canonical = attr(html.match(/<link[^>]*rel="canonical"[^>]*>/)?.[0] ?? "", "href");
  const robots = attr(html.match(/<meta[^>]*name="robots"[^>]*>/)?.[0] ?? "", "content");
  const description = attr(html.match(/<meta[^>]*name="description"[^>]*>/)?.[0] ?? "", "content");
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const links = [...html.matchAll(/<a\s[^>]*href="([^"#?]*)/g)]
    .map((m) => m[1])
    .map((h) => (h.startsWith(ORIGIN) ? h.slice(ORIGIN.length) || "/" : h))
    .filter((h) => h.startsWith("/") && !h.startsWith("//"));
  const ld = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      ld.push(JSON.parse(m[1]));
    } catch {
      ld.push({ __invalid: true });
    }
  }
  return { title, canonical, robots, description, h1, links, ld };
}

async function main() {
  await ensureServer();
  console.log(`Auditing ${BASE} as ${HOST}`);

  // robots.txt and sitemaps
  const robots = await get("/robots.txt");
  if (robots.status !== 200 || !robots.body.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail("robots.txt: missing or no hub Sitemap line", robots);
  const index = await get("/sitemap.xml");
  const subs = [...index.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, ""));
  for (const v of VERTICALS) if (!subs.includes(`/sitemap-${v}.xml`)) fail(`sitemap index: missing /sitemap-${v}.xml`);
  const urls = new Map(); // path -> sitemap
  for (const s of subs) {
    const r = await get(s);
    if (r.status !== 200) fail(`${s}: status ${r.status}`, r);
    for (const m of r.body.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.set(m[1].replace(ORIGIN, "") || "/", s);
  }
  console.log(`${urls.size} sitemap URLs across ${subs.length} sitemaps`);

  // crawl
  const pages = new Map();
  const paths = [...urls.keys()];
  // Two against a local server: a single `next start` process stalls into
  // timeouts under eight parallel streams. Four over https: a shared egress
  // proxy resets connections above that. --concurrency / AUDIT_CONCURRENCY
  // overrides either way.
  const CONCURRENCY = Math.max(1, flag("concurrency", "AUDIT_CONCURRENCY", SECURE ? 4 : 2));
  console.log(`concurrency ${CONCURRENCY}, timeout ${TIMEOUT_MS} ms, retries ${RETRIES}`);
  let next = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (next < paths.length) {
        const p = paths[next++];
        const r = await get(p);
        pages.set(p, { ...r, ...(r.body ? parse(r.body) : {}) });
      }
    }),
  );

  const titles = new Map();
  let noReview = 0;
  let noPublished = 0;
  const sitemapSet = new Set(paths);
  const linkTargets = new Map(); // non-sitemap internal link -> first source
  const schemaTypes = {}; // type -> { nodes, pages }
  const schemaGaps = new Map(); // "level type.field" -> [paths]
  for (const [p, pg] of pages) {
    if (pg.status !== 200) {
      fail(`${p}: status ${pg.status}${pg.location ? ` -> ${pg.location}` : ""}${pg.error ? ` (${pg.error})` : ""}`, pg);
      continue;
    }
    const want = ORIGIN + (p === "/" ? "" : p);
    if (pg.canonical !== want && pg.canonical !== want + "/") fail(`${p}: canonical "${pg.canonical}"`);
    if (/noindex/i.test(pg.robots)) fail(`${p}: noindex on a sitemap URL`);
    if (!pg.title) fail(`${p}: no <title>`);
    else {
      if (titles.has(pg.title)) fail(`${p}: duplicate <title> with ${titles.get(pg.title)}`);
      titles.set(pg.title, p);
      if (pg.title.length > 70) warn(`${p}: title ${pg.title.length} chars`);
    }
    if (!pg.description) warn(`${p}: no meta description`);
    else if (pg.description.length > 200) warn(`${p}: description ${pg.description.length} chars`);
    if (pg.h1 !== 1) fail(`${p}: ${pg.h1} <h1> elements`);
    if (/topweightloss/i.test(pg.body)) fail(`${p}: legacy brand text present`);
    if (/>undefined<|>NaN</.test(pg.body)) fail(`${p}: undefined/NaN leak`);
    if (pg.body.length > 1_048_576) warn(`${p}: HTML ${Math.round(pg.body.length / 1024)} KB`);
    let reviewed = false;
    for (const node of pg.ld) {
      if (node.__invalid) fail(`${p}: invalid JSON-LD`);
      if (node.reviewedBy || node.mainEntityOfPage?.reviewedBy) reviewed = true;
      if (node["@type"] === "Article") {
        if (node.author?.["@type"] === "Person" && /team/i.test(node.author?.name ?? "")) fail(`${p}: team author typed as Person`);
        if (!node.datePublished) noPublished++;
      }
    }
    if (!reviewed) noReview++;
    const schema = checkSchema(pg.ld);
    for (const [t, n] of Object.entries(schema.types)) {
      const row = (schemaTypes[t] ??= { nodes: 0, pages: 0 });
      row.nodes += n;
      row.pages++;
    }
    for (const key of new Set(schema.findings.map((f) => `${f.level} ${f.type}.${f.field}`))) {
      if (!schemaGaps.has(key)) schemaGaps.set(key, []);
      schemaGaps.get(key).push(p);
    }
    for (const l of new Set(pg.links)) {
      if (sitemapSet.has(l) || LINK_ALLOW.some((re) => re.test(l))) continue;
      if (!linkTargets.has(l)) linkTargets.set(l, p);
    }
  }
  for (const [l, src] of linkTargets) {
    const r = await get(l);
    if (r.status !== 200) fail(`link to ${l} (from ${src}) answers ${r.status}${r.location ? ` -> ${r.location}` : ""}`, r);
  }
  // schema fields: required gaps fail per page unless baselined, recommended
  // gaps and baselined gaps warn once per type.field with a page count.
  const schemaLines = [];
  for (const [key, where] of [...schemaGaps].sort()) {
    const [level, field] = key.split(" ");
    const sample = `${where.length} page${where.length === 1 ? "" : "s"}, e.g. ${where.slice(0, 3).join(" ")}`;
    if (level === "required" && !SCHEMA_BASELINE.has(field)) for (const p of where) fail(`${p}: schema ${field} missing (required)`);
    else warn(`schema ${field} missing (${level}${level === "required" ? ", baselined" : ""}): ${sample}`);
    schemaLines.push(`  ${level.padEnd(11)} ${field.padEnd(44)} ${String(where.length).padStart(4)} pages${level === "required" && SCHEMA_BASELINE.has(field) ? "  (baselined: warn)" : ""}`);
  }
  if (noReview) warn(`${noReview} sitemap URLs carry no medical review (reviewedBy)`);
  if (noPublished) warn(`${noPublished} Article schemas have no datePublished`);

  // legacy host: one-hop 301 to the equivalent hub URL
  for (const [from, to] of [
    ["/", "/weight-loss"],
    ["/reviews/wellmedr", "/weight-loss/reviews/wellmedr"],
    ["/embody-vs-wellmedr", "/weight-loss/embody-vs-wellmedr"],
    ["/articles/is-embody-legit", "/weight-loss/articles/is-embody-legit"],
  ]) {
    const r = await get(from, { host: LEGACY_HOST });
    if (r.status !== 301 || r.location !== ORIGIN + to) fail(`legacy ${from}: ${r.status} ${r.location} (want 301 ${ORIGIN + to})`, r);
  }
  const legacyMap = await get("/sitemap.xml", { host: LEGACY_HOST });
  if (legacyMap.status !== 200 || !legacyMap.body.includes(`https://${LEGACY_HOST}/`)) fail("legacy sitemap not serving the old URLs", legacyMap);
  // apex -> www, one permanent hop. Live, Vercel's domain redirect answers 308
  // before the proxy's 301 can run; both are permanent, both are accepted.
  const apex = await get("/weight-loss", { host: "treatmentshub.com" });
  if (![301, 308].includes(apex.status) || apex.location !== `${ORIGIN}/weight-loss`) fail(`apex: ${apex.status} ${apex.location}`, apex);
  // cross-vertical copies of shared pages must redirect
  for (const v of VERTICALS.filter((v) => v !== "weight-loss")) {
    for (const s of SHARED_PAGES) {
      const r = await get(`/${v}/${s}`);
      // Same-host redirects come back as a path or as the local origin.
      const loc = r.location.replace(/^https?:\/\/[^/]+/, "");
      if (r.status !== 301 || loc !== `/weight-loss/${s}`) fail(`/${v}/${s}: ${r.status} ${r.location}`, r);
    }
  }

  // llms.txt
  const llms = await get("/llms.txt");
  if (llms.status !== 200) fail(`llms.txt: status ${llms.status}`, llms);
  const llmsLinks = [...llms.body.matchAll(/\]\((https:\/\/www\.treatmentshub\.com[^)]*)\)/g)].map((m) => m[1].replace(ORIGIN, ""));
  for (const l of llmsLinks) {
    const r = pages.get(l) ?? (await get(l));
    if (r.status !== 200) fail(`llms.txt link ${l} answers ${r.status}`, r);
  }

  // AI crawlers get the same page
  for (const ua of ["GPTBot/1.2", "OAI-SearchBot/1.0", "PerplexityBot/1.0", "ClaudeBot/1.0", "Claude-SearchBot/1.0", "bingbot/2.0"]) {
    const r = await get("/weight-loss/reviews/wellmedr", { ua: `Mozilla/5.0 (compatible; ${ua})` });
    if (r.status !== 200 || !/<h1[\s>]/.test(r.body)) fail(`${ua}: status ${r.status} or no content`, r);
  }

  // report
  for (const f of connFails) console.log(`FAIL [connection] ${f}`);
  for (const f of fails) console.log(`FAIL ${f}`);
  for (const w of warns) console.log(`WARN ${w}`);
  console.log("\nSCHEMA nodes by type (nodes / pages):");
  console.log(`  ${Object.entries(schemaTypes).sort().map(([t, c]) => `${t} ${c.nodes}/${c.pages}`).join(", ") || "none"}`);
  console.log(schemaLines.length ? `SCHEMA missing fields:\n${schemaLines.join("\n")}` : "SCHEMA missing fields: none");
  const total = fails.length + connFails.length;
  console.log(
    `\nFAILURES: ${connFails.length} connection (no HTTP answer: server down, overloaded or unreachable host), ${fails.length} content (the page answered and is wrong)` +
      (connFails.length ? `\n  connection failures say nothing about the pages: check the server, lower --concurrency or raise --timeout, and re-run` : ""),
  );
  console.log(`RESULT: ${total ? "FAIL" : "PASS"} (${total} fails, ${warns.length} warns, ${pages.size} pages)`);
  stopServer();
  process.exit(total ? 1 : 0);
}

main().catch((e) => {
  console.error("audit crashed:", e);
  stopServer();
  process.exit(2);
});
