#!/usr/bin/env node
// Usage: node scripts/schema-check.mjs <url-or-html-file> [...]   (one page, for a PR review)
//        import { checkSchema } from "./schema-check.mjs"          (scripts/seo-audit.mjs does this)
//
// Required / recommended field check for the JSON-LD types the site emits.
// Required follows Google's structured-data documentation plus the house QA
// checklist (qa-review section 1.4: Article carries image, both dates and an
// Organization author). Recommended is what Google lists as recommended.
// A missing required field is a FAIL in the audit, a missing recommended
// field a WARN. Read-only: it parses HTML, it never edits anything.
//
// Field syntax: "a.b" is a nested path, "a|b" means either satisfies it.
// `nested` is the (lighter) required list for a node that sits inside another
// node, e.g. an Organization used as an author only needs a name.
export const RULES = {
  Article: {
    required: ["headline", "image", "author.name", "datePublished", "dateModified"],
    recommended: ["publisher.name", "publisher.logo", "mainEntityOfPage", "description", "author.url"],
  },
  FAQPage: { required: ["mainEntity"], recommended: [] },
  Question: { required: ["name", "acceptedAnswer.text"], recommended: [] },
  BreadcrumbList: { required: ["itemListElement"], recommended: [] },
  Organization: { required: ["name", "url"], nested: ["name"], recommended: ["logo", "sameAs"], nestedRecommended: [] },
  ItemList: { required: ["itemListElement"], recommended: ["name", "numberOfItems"] },
  ImageObject: { required: ["contentUrl|url"], recommended: ["width", "height", "caption|name|description"] },
  Product: { required: ["name", "review|aggregateRating|offers"], recommended: ["image", "description", "brand"] },
  Review: { required: ["author.name", "reviewRating.ratingValue", "itemReviewed.name"], nested: ["author.name", "reviewRating.ratingValue"], recommended: ["datePublished", "reviewRating.bestRating"] },
  AggregateRating: { required: ["ratingValue", "ratingCount|reviewCount"], recommended: ["bestRating"] },
  Offer: { required: ["price|priceSpecification", "priceCurrency|priceSpecification"], recommended: ["availability", "url"] },
  Dataset: { required: ["name", "description"], recommended: ["license", "creator", "distribution"] },
  WebSite: { required: ["name", "url"], recommended: [] },
};
// Subtypes checked with their parent's rules.
const ALIAS = { NewsArticle: "Article", BlogPosting: "Article", MedicalWebPage: null, NGO: "Organization", Corporation: "Organization" };

const present = (v) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0);
// Resolve a dotted path; through an array every element must carry the rest.
function has(node, path) {
  if (!present(node)) return false;
  if (!path.length) return true;
  if (Array.isArray(node)) return node.every((n) => has(n, path));
  if (typeof node !== "object") return false;
  return has(node[path[0]], path.slice(1));
}
const satisfied = (node, field) => field.split("|").some((alt) => has(node, alt.split(".")));

function listItems(node, type, out) {
  const items = [node.itemListElement].flat().filter(present);
  if (type === "BreadcrumbList" && items.length < 2) out.push({ type, field: "itemListElement(>=2)", level: "recommended" });
  items.forEach((it, i) => {
    if (typeof it !== "object") return;
    if (!present(it.position)) out.push({ type, field: "itemListElement.position", level: "required" });
    // A breadcrumb needs a name and a target on every item but the last; a
    // list item needs something to point at.
    if (type === "BreadcrumbList") {
      if (!present(it.name) && !present(it.item?.name)) out.push({ type, field: "itemListElement.name", level: "required" });
      if (i < items.length - 1 && !present(it.item)) out.push({ type, field: "itemListElement.item", level: "required" });
    } else if (!present(it.url) && !present(it.item) && !present(it.name)) out.push({ type, field: "itemListElement.url|item|name", level: "required" });
  });
}

// nodes: the parsed JSON-LD blocks of one page. Returns { types: {Type: n},
// findings: [{ type, field, level: "required" | "recommended" }] }.
export function checkSchema(nodes) {
  const types = {};
  const findings = [];
  const walk = (node, nested, depth) => {
    if (!node || typeof node !== "object" || depth > 10) return;
    if (Array.isArray(node)) return node.forEach((n) => walk(n, nested, depth));
    for (const raw of [node["@type"]].flat().filter(Boolean)) {
      const type = raw in ALIAS ? ALIAS[raw] : raw;
      const rule = type && RULES[type];
      if (!rule) continue;
      types[type] = (types[type] || 0) + 1;
      const req = nested && rule.nested ? rule.nested : rule.required;
      const rec = nested && rule.nestedRecommended ? rule.nestedRecommended : rule.recommended;
      for (const f of req) if (!satisfied(node, f)) findings.push({ type, field: f, level: "required" });
      for (const f of rec) if (!satisfied(node, f)) findings.push({ type, field: f, level: "recommended" });
      // Article author must be an Organization (the research team, the usual
      // case) or a Person (a bylined individual contributor author). Google
      // accepts either; anything else is a FAIL.
      if (type === "Article" && [node.author].flat().some((a) => a && a["@type"] !== "Organization" && a["@type"] !== "Person")) findings.push({ type, field: "author.@type=Organization|Person", level: "required" });
      if (type === "BreadcrumbList" || type === "ItemList") listItems(node, type, findings);
    }
    for (const [k, v] of Object.entries(node)) if (k !== "@context" && v && typeof v === "object") walk(v, k !== "@graph", depth + 1);
  };
  walk(nodes, false, 0);
  return { types, findings };
}

export function extractJsonLd(html) {
  const out = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      out.push(JSON.parse(m[1]));
    } catch {
      out.push({ __invalid: true });
    }
  }
  return out;
}

// CLI: one or more URLs or saved HTML files.
if (import.meta.url === `file://${process.argv[1]}`) {
  const { readFile } = await import("node:fs/promises");
  const targets = process.argv.slice(2);
  if (!targets.length) {
    console.error("Usage: node scripts/schema-check.mjs <url-or-html-file> [...]");
    process.exit(2);
  }
  let bad = 0;
  for (const t of targets) {
    const html = /^https?:\/\//.test(t) ? await (await fetch(t, { signal: AbortSignal.timeout(30_000) })).text() : await readFile(t, "utf8");
    const nodes = extractJsonLd(html);
    const { types, findings } = checkSchema(nodes);
    console.log(`\n${t}\n  types: ${Object.entries(types).map(([k, n]) => `${k}x${n}`).join(", ") || "none"}`);
    if (nodes.some((n) => n.__invalid)) console.log("  FAIL invalid JSON-LD block"), bad++;
    const counts = new Map();
    for (const f of findings) counts.set(`${f.level === "required" ? "FAIL" : "WARN"} ${f.type}: missing ${f.field}`, (counts.get(`${f.level === "required" ? "FAIL" : "WARN"} ${f.type}: missing ${f.field}`) || 0) + 1);
    for (const [line, n] of [...counts].sort()) {
      console.log(`  ${line}${n > 1 ? ` (${n} nodes)` : ""}`);
      if (line.startsWith("FAIL")) bad++;
    }
    if (!findings.length) console.log("  all checked fields present");
  }
  process.exit(bad ? 1 : 0);
}
