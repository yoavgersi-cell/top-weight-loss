#!/usr/bin/env node
// Usage: node scripts/check-ai-crawlers.mjs [--base https://www.treatmentshub.com] [--paths /a,/b,...]
// Behind the egress proxy: NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt node scripts/check-ai-crawlers.mjs
//
// Read-only access check for GPTBot, ClaudeBot, PerplexityBot,
// Google-Extended, bingbot and Googlebot. Two questions per crawler:
//   1. robots.txt: does the live file allow or disallow each path for that
//      crawler (its own group if one exists, otherwise "*"; longest matching
//      rule wins, Allow wins a tie, as in RFC 9309)?
//   2. Delivery: fetched with that crawler's user agent, what status does
//      each key page and /llms.txt return (a 403 or 429 here is a firewall
//      or bot rule, which robots.txt would not show)?
// Google-Extended is a robots.txt token only (Google fetches with the
// Googlebot agents), so its fetch column repeats the Googlebot request under
// that token and only the robots column is meaningful for it.
// Requests are sent with the crawler's user-agent string from our own
// address: this shows user-agent rules, not rules keyed to the crawler's IP
// ranges. GET only, one request at a time. Exit 1 if robots.txt is
// unreachable, a crawler is disallowed on a key page, or a fetch is not 200.
import { setTimeout as sleep } from "node:timers/promises";

const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : def;
};
const BASE = arg("base", "https://www.treatmentshub.com");
const PATHS = arg("paths", "/,/weight-loss,/weight-loss/reviews/wellmedr,/weight-loss/articles/is-embody-legit,/hair-loss,/llms.txt").split(",");
const BOTS = [
  ["GPTBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot"],
  ["ClaudeBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)"],
  ["PerplexityBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)"],
  ["Google-Extended", "Mozilla/5.0 (compatible; Google-Extended; +http://www.google.com/bot.html)"],
  ["bingbot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/116.0.1938.76 Safari/537.36"],
  ["Googlebot", "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"],
];

async function get(path, ua) {
  for (let attempt = 0; ; attempt++) {
    try {
      const r = await fetch(new URL(path, BASE), { redirect: "manual", headers: { "User-Agent": ua }, signal: AbortSignal.timeout(30_000) });
      return { status: r.status, body: await r.text() };
    } catch (e) {
      if (attempt === 1) return { status: 0, body: "", error: e?.cause?.message || e?.message || String(e) };
      await sleep(1500);
    }
  }
}

// robots.txt -> [{ agents: [lowercase tokens], rules: [{ allow, path }] }]
export function parseRobots(text) {
  const groups = [];
  let cur = null;
  let lastWasAgent = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const [key, value] = [m[1].toLowerCase(), m[2].trim()];
    if (key === "user-agent") {
      if (!lastWasAgent) groups.push((cur = { agents: [], rules: [] }));
      cur.agents.push(value.toLowerCase());
      lastWasAgent = true;
    } else if ((key === "allow" || key === "disallow") && cur) {
      if (value) cur.rules.push({ allow: key === "allow", path: value });
      lastWasAgent = false;
    } else if (key !== "sitemap") lastWasAgent = false;
  }
  return groups;
}
const toRe = (p) => new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
// -> { allowed, group: "gptbot" | "*" | "(none)", rule: "Disallow: /x" | "" }
export function verdict(groups, bot, path) {
  const token = bot.toLowerCase();
  const own = groups.filter((g) => g.agents.includes(token));
  const use = own.length ? own : groups.filter((g) => g.agents.includes("*"));
  const group = own.length ? token : use.length ? "*" : "(none)";
  let best = null;
  for (const r of use.flatMap((g) => g.rules)) {
    if (!toRe(r.path).test(path)) continue;
    if (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow)) best = r;
  }
  return { allowed: best ? best.allow : true, group, rule: best ? `${best.allow ? "Allow" : "Disallow"}: ${best.path}` : "" };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(`AI-crawler access check: ${BASE} (${new Date().toISOString()})`);
  const robots = await get("/robots.txt", BOTS.at(-1)[1]);
  if (robots.status !== 200) {
    console.log(`robots.txt: ${robots.status || "connection failure"} ${robots.error ?? ""}\nRESULT: FAIL (robots.txt not readable)`);
    process.exit(1);
  }
  const groups = parseRobots(robots.body);
  console.log(`robots.txt: 200, groups for: ${groups.map((g) => g.agents.join("+")).join(", ") || "none"}`);
  const signal = robots.body.match(/^Content-Signal:.*$/im)?.[0];
  if (signal) console.log(`  ${signal}`);

  let bad = 0;
  const w = [16, 6, 20, 6];
  const cells = (c) => c.map((x, i) => String(x).padEnd(w[i] ?? 0)).join("  ").trimEnd();
  console.log(`\n${cells(["crawler", "robots", "rule (group)", "fetch", "path"])}`);
  const summary = [];
  for (const [bot, ua] of BOTS) {
    let allowed = 0;
    let ok = 0;
    for (const path of PATHS) {
      const v = verdict(groups, bot, path);
      const r = await get(path, ua);
      if (v.allowed) allowed++;
      if (r.status === 200) ok++;
      if (!v.allowed || r.status !== 200) bad++;
      console.log(cells([bot, v.allowed ? "allow" : "DENY", `${v.rule || "no rule"} (${v.group})`, r.status || "conn", path + (r.error ? `  (${r.error})` : "")]));
      await sleep(300);
    }
    summary.push(`${bot.padEnd(16)}  robots allow ${allowed}/${PATHS.length}  fetch 200 ${ok}/${PATHS.length}`);
  }
  console.log(`\nSummary\n${summary.join("\n")}`);
  console.log(`\nRESULT: ${bad ? `FAIL (${bad} path checks denied or not 200)` : "PASS (every crawler allowed and served 200 on every path)"}`);
  process.exit(bad ? 1 : 0);
}
