import { NextResponse } from "next/server";
import { getConfig } from "@/lib/config-store";
import {
  VERTICALS,
  VERTICAL_IDS,
  DEFAULT_VERTICAL,
  AFFILIATE_PROVIDER_IDS,
  isPublishedVertical,
  type SiteConfig,
} from "@/lib/config";
import { WEIGHT_LOSS_MIGRATED } from "@/lib/site-context";
import { WEIGHT_LOSS_GUIDES } from "@/components/guide-cluster";
import { getReviewer, reviewerDisplayName, reviewerPath } from "@/data/reviewers";
import { hubSitemap } from "@/lib/sitemaps";
import { servesBattle } from "@/lib/battle-slugs";

// llms.txt (llmstxt.org): a curated, human-readable index of the site's most
// useful pages, written for AI answer engines (ChatGPT Search, Perplexity,
// Copilot, Gemini) that look for it. Unlike sitemap.xml this is deliberately
// SHORT and hand-picked - the highest-intent pages per vertical, with one-line
// descriptions - so a model can grasp what we cover and cite the right page.
// Generated from live config so every link and price framing stays real; all
// URLs point at the canonical hub (treatmentshub.com), which is where the
// content now lives post-migration.
//
// Oct 15, 2026: weight-loss selection is now ranking-driven rather than
// "first N in config order" - partner reviews in ranking order, the guide
// cluster (comparison, price index, cheapest, support, shipping, pills), and
// the head-to-heads between partner providers. The About section links the
// canonical /weight-loss/ URLs plus the medical review policy and reviewer.
//
// Dec 16, 2026: served statically. Previously `force-dynamic` regenerated the
// whole file on every request - and each build reads site config and the
// sitemap from Vercel blob storage, so the route took ~2.3s and PageSpeed's
// Agentic Browsing check timed out fetching it. It is now generated at build
// time and revalidated daily (ISR), so the response is a cached static file
// served in milliseconds. The content only changes when config does, and a
// daily refresh is well inside the llmstxt.org freshness expectation.
export const dynamic = "force-static";
export const revalidate = 86400; // regenerate once a day

const HUB = "https://www.treatmentshub.com";
const NAME_BY_VERTICAL = new Map(VERTICALS.map((v) => [v.id, v.name] as const));
const PARTNERS = new Set<string>(AFFILIATE_PROVIDER_IDS);

// One tidy markdown bullet: [Title](absolute url): short description.
function line(title: string, path: string, desc?: string): string {
  const clean = (desc ?? "").replace(/\s+/g, " ").trim();
  const tail = clean ? `: ${clean.length > 110 ? clean.slice(0, 107).trimEnd() + "…" : clean}` : "";
  return `- [${title}](${HUB}${path})${tail}`;
}

function weightLossSection(config: SiteConfig): string {
  const base = `/${DEFAULT_VERTICAL}`;
  const providerName = (id: string) => config.providers?.find((p) => p.id === id)?.name ?? id;
  const order = config.ranking?.providerOrder ?? [];
  const rank = (id: string) => {
    const i = order.indexOf(id);
    return i < 0 ? Number.MAX_SAFE_INTEGER : i;
  };

  const out: string[] = ["## Weight Loss", ""];
  out.push(line(`Best Weight Loss providers (${new Date().getFullYear()})`, base, config.hero?.description));
  out.push("");

  out.push("### Guides and data");
  for (const g of WEIGHT_LOSS_GUIDES) {
    out.push(line(g.title, `${base}/${g.slug}`, g.blurb));
  }
  out.push("");

  // Partner reviews in ranking order - the pages with verified pricing,
  // Reddit excerpts and refund terms.
  out.push("### Provider reviews");
  const reviews = (config.reviews ?? [])
    .filter((r) => PARTNERS.has(r.providerId) && order.includes(r.providerId))
    .sort((a, b) => rank(a.providerId) - rank(b.providerId));
  for (const r of reviews) {
    out.push(line(`${providerName(r.providerId)} review`, `${base}/reviews/${r.slug}`, r.shortSummary));
  }
  out.push("");

  // Head-to-heads between partner providers, ordered by the higher-ranked side.
  out.push("### Head-to-head comparisons");
  const battles = (config.battles ?? [])
    .filter((b) => PARTNERS.has(b.provider1Id) && PARTNERS.has(b.provider2Id))
    .filter((b) => servesBattle(config, DEFAULT_VERTICAL, b))
    .sort(
      (a, b) =>
        Math.min(rank(a.provider1Id), rank(a.provider2Id)) - Math.min(rank(b.provider1Id), rank(b.provider2Id)) ||
        Math.max(rank(a.provider1Id), rank(a.provider2Id)) - Math.max(rank(b.provider1Id), rank(b.provider2Id)),
    )
    .slice(0, 12);
  for (const b of battles) {
    out.push(line(b.matchupLabel ?? b.title.split(":")[0], `${base}/${b.slug}`, b.description));
  }
  out.push("");
  return out.join("\n");
}

function verticalSection(vertical: string, config: SiteConfig): string {
  const base = `/${vertical}`;
  const name = NAME_BY_VERTICAL.get(vertical) ?? vertical;
  const providerName = (id: string) => config.providers?.find((p) => p.id === id)?.name ?? id;

  const out: string[] = [`## ${name}`, ""];
  out.push(line(`Best ${name} providers (${new Date().getFullYear()})`, base, config.hero?.description));

  // Curated landing pages (highest-intent marketing pages), then the
  // comparisons and reviews - capped so the file stays a hand-picked index.
  for (const lp of (config.landingPages ?? []).slice(0, 3)) {
    out.push(line(lp.seoTitle.replace(/\s*\|\s*Treatments Hub\s*$/i, ""), `${base}/${lp.slug}`, lp.seoDescription));
  }
  for (const b of (config.battles ?? []).filter((b) => servesBattle(config, vertical, b)).slice(0, 6)) {
    out.push(line(b.matchupLabel ?? b.title.split(":")[0], `${base}/${b.slug}`, b.description));
  }
  for (const r of (config.reviews ?? []).slice(0, 8)) {
    out.push(line(`${providerName(r.providerId)} review`, `${base}/reviews/${r.slug}`, r.shortSummary));
  }
  out.push("");
  return out.join("\n");
}

export async function GET() {
  const parts: string[] = [
    "# Treatments Hub",
    "",
    "> Independent, side-by-side comparisons of licensed US online treatment providers across weight loss, hair loss, TRT, HRT, online therapy and ED - with operator-verified pricing, real customer-review data, and clear editorial verdicts.",
    "",
    "Treatments Hub compares telehealth providers on source-checked prices and plans. Every price, rating and comparison is verified against the provider or a named public source; where a figure is unavailable we say so rather than estimate. We do not fabricate statistics, reviews, or medical claims, and we do not give medical advice - each page links to the provider for current terms. Medical and scientific statements are checked by a named reviewer (see the medical review policy below); prices, rankings and verdicts are editorial.",
    "",
  ];

  for (const vertical of VERTICAL_IDS) {
    if (!isPublishedVertical(vertical)) continue;
    if (vertical === DEFAULT_VERTICAL && !WEIGHT_LOSS_MIGRATED) continue;
    const config = await getConfig(vertical);
    if ((config.providers ?? []).length === 0) continue;
    parts.push(vertical === DEFAULT_VERTICAL ? weightLossSection(config) : verticalSection(vertical, config));
  }

  // Machine-readable price data: the same verified records as the tracker page.
  parts.push("## Data");
  parts.push("");
  parts.push(line("GLP-1 price tracker", "/weight-loss/glp1-price-changes", "Current compounded semaglutide and tirzepatide prices by provider, with every verified change, dated"));
  parts.push(line("GLP-1 price change feed (RSS)", "/glp1-price-changes.xml", "One item per verified price change, newest first"));
  parts.push(line("Current GLP-1 prices (CSV)", "/glp1-prices.csv", "One row per provider: listed monthly price and condition per medication"));
  parts.push(line("GLP-1 price change log (CSV)", "/glp1-price-changes.csv", "One row per price move: date, previous and new price, percent change, source"));
  parts.push(line("Menopause Access Index", "/hrt/menopause-access-index", "How 6 US menopause telehealth providers compare on business model, published price, coverage across 52 jurisdictions, and insurance, dated"));
  parts.push(line("Menopause Access Index methodology", "/hrt/menopause-access-index/methodology", "How every figure was verified, what each status means, and the full dated change log"));
  parts.push(line("Menopause Access Index state explorer", "/hrt/menopause-access-index/state-explorer", "Which menopause providers are confirmed available in each US jurisdiction"));
  parts.push(line("Menopause Access Index change feed (RSS)", "/menopause-access-index.xml", "One item per verified change to the Index, newest first"));
  parts.push(line("Menopause Access Index (CSV)", "/menopause-access-index.csv", "One row per provider-offer: business model, price basis, coverage count, insurance"));
  parts.push("");

  const reviewer = getReviewer();
  parts.push("## About");
  parts.push("");
  parts.push(line("How we rank", `/${DEFAULT_VERTICAL}/how-we-rank`, "Our comparison methodology, the six weighted factors, and how we stay objective"));
  parts.push(line("About Treatments Hub", `/${DEFAULT_VERTICAL}/about`, "Who we are, how prices are verified, and how our editorial process works"));
  parts.push(line("How we make money", `/${DEFAULT_VERTICAL}/affiliate-disclosure`, "Affiliate commissions: what they can affect and what they never change"));
  parts.push(line("Editorial standards and corrections", `/${DEFAULT_VERTICAL}/editorial-standards`, "How facts are verified and dated, and how errors are corrected"));
  parts.push(line("Medical review policy", "/medical-review-policy", "What our named reviewer checks in health content, and what stays editorial"));
  // The contributor opportunity: this link survives the sitemap filter below
  // only because /contribute is a hubSiteEntries() URL. Contact research@treatmentshub.com.
  parts.push(line("Write for us (expert contributors)", "/contribute", "Open to physicians, dietitians, pharmacists, researchers and patient advocates - contribute expert articles, quoted commentary, or input on our original price/methodology research. No fees, no paid placement. Contact research@treatmentshub.com"));
  if (reviewer) {
    parts.push(line(reviewerDisplayName(reviewer), reviewerPath(reviewer), `${reviewer.jobTitle} - credentials, background and the pages reviewed`));
  }
  parts.push("");

  // The full catalogue of every review and guide (once a "## Optional"
  // section here) is deliberately NOT inlined. The llmstxt.org spec wants a
  // concise, curated index of the highest-value pages, not a dump of the
  // whole site - that is what the sitemaps are for. Point engines that want
  // the complete list at the sitemap index instead.
  parts.push("## Full index");
  parts.push("");
  parts.push(line("Sitemap index", "/sitemap.xml", "Every indexable page on the site, grouped by vertical, for crawlers that want the complete catalogue"));
  parts.push("");

  // Every page link must be a URL the sitemap lists, which is exactly the set
  // that answers 200 (the sitemap already drops aliased, redirected and
  // non-canonical records). Data files (.xml/.csv) are not pages and stay.
  // Nov 15, 2026 audit (F3): 13 links here were 301s to retired slugs.
  // Applied per line: the vertical sections are multi-line strings.
  const listed = new Set((await hubSitemap()).map((e) => new URL(e.url).pathname));
  const answers = (l: string) => {
    const m = l.match(/^- \[[^\]]*\]\(https:\/\/www\.treatmentshub\.com(\/[^)\s]*)\)/);
    return !m || listed.has(m[1]) || /\.[a-z0-9]+$/i.test(m[1]);
  };
  const body = parts.join("\n").split("\n").filter(answers).join("\n");

  return new NextResponse(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      // Cache at the edge - the content only changes when config does.
      "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
