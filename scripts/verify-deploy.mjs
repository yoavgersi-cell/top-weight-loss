#!/usr/bin/env node
// Usage: node scripts/verify-deploy.mjs --url /weight-loss --expect "text that must be live" [--not "text that must be gone"] [--url ... --expect ...]
//        node scripts/verify-deploy.mjs --checks checks.json     ([{ "url": "/path", "expect": "text", "not": "text" }, ...])
//   --base https://www.treatmentshub.com   site to poll (default)
//   --timeout 600   seconds to keep polling (default)      --interval 20   seconds between rounds (default)
//   --sha <commit>  with VERCEL_TOKEN set, also print the Vercel deployment state for that commit
//                   (optional VERCEL_TEAM_ID / VERCEL_PROJECT_ID narrow the lookup). Without a token this step is skipped.
// Behind the egress proxy: NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt node scripts/verify-deploy.mjs ...
//
// Polls production after a merge until every URL contains its expected text
// (and none of its must-not-contain text), with a cache-busting query and
// no-cache headers so a stale CDN copy cannot pass. Text is matched against
// the raw HTML and against the visible text (tags stripped, entities
// decoded), so "Don't" matches "Don&#x27;t". Also checks that robots.txt,
// the sitemap index, every sitemap in it and llms.txt answer 200 with a
// body. Read-only (GET). Exit 0 when everything passed, 1 otherwise.
import { readFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";

const args = process.argv.slice(2);
const opt = { base: "https://www.treatmentshub.com", timeout: 600, interval: 20, sha: "", checks: "" };
const checks = [];
for (let i = 0; i < args.length; i++) {
  const [k, v] = [args[i].replace(/^--/, ""), args[i + 1]];
  if (!args[i].startsWith("--") || v === undefined) usage(`bad argument: ${args[i]}`);
  i++;
  if (k === "url") checks.push({ url: v, expect: [], not: [] });
  else if (k === "expect" || k === "not") (checks.at(-1) ?? usage(`--${k} before any --url`))[k].push(v);
  else if (k in opt) opt[k] = typeof opt[k] === "number" ? Number(v) : v;
  else usage(`unknown option --${k}`);
}
if (opt.checks) {
  for (const c of JSON.parse(await readFile(opt.checks, "utf8"))) checks.push({ url: c.url, expect: [c.expect ?? []].flat(), not: [c.not ?? c.mustNotContain ?? []].flat() });
}
function usage(msg) {
  console.error(`${msg}\nUsage: node scripts/verify-deploy.mjs --url <path-or-url> --expect "<text>" [--not "<text>"] [...] [--checks file.json] [--timeout s] [--interval s] [--sha commit]`);
  process.exit(2);
}

const abs = (u) => new URL(u, opt.base).href;
const UA = "Mozilla/5.0 (compatible; deploy-verifier/1.0)";
async function get(url, bust = true) {
  const u = new URL(url);
  if (bust) u.searchParams.set("_verify", `${Date.now()}${Math.floor(Math.random() * 1e4)}`);
  try {
    const r = await fetch(u, { headers: { "User-Agent": UA, "Cache-Control": "no-cache", Pragma: "no-cache" }, signal: AbortSignal.timeout(30_000) });
    return { status: r.status, body: await r.text(), age: r.headers.get("age") ?? "", cache: r.headers.get("x-vercel-cache") ?? "" };
  } catch (e) {
    return { status: 0, body: "", error: e?.cause?.message || e?.message || String(e) };
  }
}
const visible = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ");
const contains = (page, text) => page.body.includes(text) || page.text.includes(text.replace(/\s+/g, " "));
const row = (cells, widths) => cells.map((c, i) => String(c).padEnd(widths[i])).join("  ").trimEnd();

let failed = false;
console.log(`Verifying ${opt.base} (${new Date().toISOString()})`);

// 1. Vercel deployment state for the commit (optional).
if (!process.env.VERCEL_TOKEN) console.log(`\nVercel: skipped (no VERCEL_TOKEN${opt.sha ? "" : ", no --sha"})`);
else if (!opt.sha) console.log("\nVercel: skipped (token present, pass --sha <commit> to look the deployment up)");
else {
  const q = new URLSearchParams({ "meta-githubCommitSha": opt.sha, limit: "5" });
  if (process.env.VERCEL_TEAM_ID) q.set("teamId", process.env.VERCEL_TEAM_ID);
  if (process.env.VERCEL_PROJECT_ID) q.set("projectId", process.env.VERCEL_PROJECT_ID);
  const until = Date.now() + opt.timeout * 1000;
  for (;;) {
    let d = null;
    let note = "";
    try {
      const r = await fetch(`https://api.vercel.com/v6/deployments?${q}`, { headers: { Authorization: `Bearer ${process.env.VERCEL_TOKEN}` }, signal: AbortSignal.timeout(30_000) });
      if (r.ok) d = (await r.json()).deployments?.find((x) => x.target === "production") ?? null;
      else note = `API answered ${r.status}`;
    } catch (e) {
      note = e?.cause?.message || e?.message || String(e);
    }
    const state = d?.state ?? d?.readyState ?? "";
    console.log(`\nVercel: ${d ? `${state} ${d.url}` : note || `no production deployment for ${opt.sha.slice(0, 10)} yet`}`);
    if (state === "READY") break;
    if (state === "ERROR" || state === "CANCELED" || /^API answered 4/.test(note)) {
      failed = true;
      break;
    }
    if (Date.now() + opt.interval * 1000 > until) {
      failed = true;
      console.log("Vercel: not READY before the timeout");
      break;
    }
    await sleep(opt.interval * 1000);
  }
}

// 2. Site files.
console.log("\nSite files");
const files = [];
const site = async (path) => {
  const r = await get(abs(path));
  const ok = r.status === 200 && r.body.trim().length > 0;
  if (!ok) failed = true;
  files.push([ok ? "PASS" : "FAIL", r.status || "conn", `${r.body.length} B`, path + (r.error ? `  (${r.error})` : "")]);
  return r;
};
await site("/robots.txt");
const index = await site("/sitemap.xml");
for (const m of index.body.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>/g)) await site(new URL(m[1]).pathname);
await site("/llms.txt");
for (const f of files) console.log(row(f, [4, 4, 10, 0]));

// 3. Expected text, polled.
if (!checks.length) console.log("\nNo --url/--expect pairs given: site files only.");
else {
  const until = Date.now() + opt.timeout * 1000;
  const state = checks.map(() => ({ ok: false, status: "", detail: "not fetched", tries: 0 }));
  for (let round = 1; ; round++) {
    for (const [i, c] of checks.entries()) {
      if (state[i].ok) continue;
      const r = await get(abs(c.url));
      const page = { body: r.body, text: visible(r.body) };
      const missing = c.expect.filter((t) => !contains(page, t));
      const present = c.not.filter((t) => contains(page, t));
      const detail = r.status === 0 ? `connection: ${r.error}` : r.status !== 200 ? `status ${r.status}` : [missing.length && `missing: ${missing.map((t) => JSON.stringify(t)).join(", ")}`, present.length && `still present: ${present.map((t) => JSON.stringify(t)).join(", ")}`].filter(Boolean).join("; ");
      state[i] = { ok: r.status === 200 && !detail, status: r.status || "conn", detail: detail || `matched${r.cache ? ` (cache ${r.cache})` : ""}`, tries: round };
    }
    const left = state.filter((s) => !s.ok).length;
    if (!left || Date.now() + opt.interval * 1000 > until) break;
    console.log(`round ${round}: ${left} of ${checks.length} not live yet, next try in ${opt.interval}s`);
    await sleep(opt.interval * 1000);
  }
  console.log("\nExpected text");
  console.log(row(["", "HTTP", "tries", "URL / result"], [4, 4, 5, 0]));
  for (const [i, c] of checks.entries()) {
    if (!state[i].ok) failed = true;
    console.log(row([state[i].ok ? "PASS" : "FAIL", state[i].status, state[i].tries, `${c.url}  ${state[i].detail}`], [4, 4, 5, 0]));
  }
}

console.log(`\nRESULT: ${failed ? "FAIL" : "PASS"}`);
process.exit(failed ? 1 : 0);
