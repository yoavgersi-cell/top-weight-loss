// Usage: node ops/qa/reviewer-stamp-group1-2026-12-07/review-log-diff.mjs <base-ref> <head-ref|WORKTREE> [expected-list.txt]
// Resolves REVIEW_LOG (and EXTRA_PAGE_REVIEWERS) from src/data/reviewers.ts at two
// git refs by transpiling and evaluating the module, then prints the key difference.
// With a list file (one path per line) it also checks the removed set equals the list.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(`${process.cwd()}/`);
const ts = require("typescript");
const FILE = "src/data/reviewers.ts";
const [, , base = "origin/main", head = "WORKTREE", listFile] = process.argv;

function load(ref) {
  const src = ref === "WORKTREE" ? fs.readFileSync(FILE, "utf8") : execFileSync("git", ["show", `${ref}:${FILE}`], { encoding: "utf8", maxBuffer: 64 << 20 });
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const m = { exports: {} };
  new Function("module", "exports", "require", js)(m, m.exports, require);
  return m.exports;
}
const a = load(base), b = load(head);
const ka = Object.keys(a.REVIEW_LOG), kb = new Set(Object.keys(b.REVIEW_LOG));
const removed = ka.filter((k) => !kb.has(k)).sort();
const added = [...kb].filter((k) => !(k in a.REVIEW_LOG)).sort();
const changed = ka.filter((k) => kb.has(k) && JSON.stringify(a.REVIEW_LOG[k]) !== JSON.stringify(b.REVIEW_LOG[k])).sort();
const extraSame = JSON.stringify(a.EXTRA_PAGE_REVIEWERS) === JSON.stringify(b.EXTRA_PAGE_REVIEWERS);
console.log(`REVIEW_LOG keys: ${base} = ${ka.length}, ${head} = ${kb.size}`);
console.log(`removed: ${removed.length}, added: ${added.length}, kept with a changed reviewer/date: ${changed.length}`);
console.log(`EXTRA_PAGE_REVIEWERS identical: ${extraSame} (${Object.keys(b.EXTRA_PAGE_REVIEWERS).length} keys)`);
const vert = (list) => {
  const o = {};
  for (const k of list) o[k.split("/")[1] || "/"] = (o[k.split("/")[1] || "/"] || 0) + 1;
  return Object.entries(o).map(([v, n]) => `${v} ${n}`).join(", ");
};
console.log(`per vertical, base: ${vert(ka)}`);
console.log(`per vertical, head: ${vert([...kb])}`);
const latest = (log) => Object.values(log).map((r) => r.reviewedAt).sort().at(-1);
console.log(`most recent review date: base ${latest(a.REVIEW_LOG)}, head ${latest(b.REVIEW_LOG)}`);
for (const k of added) console.log(`+ ${k}`);
for (const k of changed) console.log(`~ ${k} ${JSON.stringify(a.REVIEW_LOG[k])} -> ${JSON.stringify(b.REVIEW_LOG[k])}`);
for (const k of removed) console.log(`- ${k}`);
let ok = added.length === 0 && changed.length === 0 && extraSame;
if (listFile) {
  const want = fs.readFileSync(listFile, "utf8").split("\n").map((s) => s.trim()).filter(Boolean).sort();
  const notRemoved = want.filter((k) => !removed.includes(k));
  const unexpected = removed.filter((k) => !want.includes(k));
  const inExtra = want.filter((k) => k in b.EXTRA_PAGE_REVIEWERS);
  console.log(`expected list: ${want.length} paths; on the list but not removed: ${notRemoved.length}; removed but not on the list: ${unexpected.length}; listed paths with an EXTRA_PAGE_REVIEWERS entry: ${inExtra.length}`);
  for (const k of notRemoved) console.log(`! not removed: ${k}`);
  for (const k of unexpected) console.log(`! unexpected: ${k}`);
  ok = ok && notRemoved.length === 0 && unexpected.length === 0;
}
console.log(ok ? "RESULT: PASS" : "RESULT: FAIL");
process.exit(ok ? 0 : 1);
