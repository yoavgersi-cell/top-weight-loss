// ───── Sitemaps ─────
// Hub (treatmentshub.com): /sitemap.xml is a sitemap index pointing at
// /sitemap-site.xml and one /sitemap-<vertical>.xml per published vertical,
// so Search Console can report indexing per vertical. The legacy host keeps
// a single urlset at /sitemap.xml. All routes are handlers under src/app and
// read from this module; nothing here depends on the request host.
import type { MetadataRoute } from "next";
import { REVIEWERS, PROFILE_ONLY_REVIEWERS } from "@/data/reviewers";
import { getConfig } from "@/lib/config-store";
import { THREE_WAY_COMPARISONS } from "@/lib/three-way";
import {
  CONTENT_LAST_UPDATED,
  NOINDEX_ARTICLE_SLUGS,
  NOINDEX_WL_REVIEW_SLUGS,
  NOINDEX_WL_BATTLE_SLUGS,
  NOINDEX_BATTLE_SLUGS,
  VERTICAL_IDS,
  DEFAULT_VERTICAL,
  isPublishedVertical,
  type SiteConfig,
} from "@/lib/config";
import { WEIGHT_LOSS_MIGRATED } from "@/lib/site-context";
import { ED_PRICE_DATA_UPDATED } from "@/lib/ed-price-index";
import { COST_INDEX_UPDATED } from "@/lib/ed-cost-index";
import { PRICE_DATA_UPDATED, PRICE_INDEX_VERIFIED } from "@/lib/price-index";
import { MENOPAUSE_INDEX_VERIFIED } from "@/lib/menopause-access-index";
import { latestVerified as blackFridayLatestVerified } from "@/lib/holiday-offers";
import { articles } from "@/data/articles";
import { analysisPath, reviewAnalysisRecords } from "@/lib/review-analysis";
import { SLUG_ALIASES } from "@/lib/slug-aliases";
import { isRedirectedContentPath } from "@/lib/path-redirects";
import { servesBattle } from "@/lib/battle-slugs";

const BASE_URL = "https://www.topweightloss.io";
const HUB_URL = "https://www.treatmentshub.com";

// ───── lastmod policy (Nov 25, 2026) ─────
// A <lastmod> is emitted only when a record carries a real content date, and
// never one that is in the future or newer than the page's visible "Last
// updated". When a page has no date of its own the tag is omitted: the old
// shared fallback (CONTENT_LAST_UPDATED, 2026-09-01) stamped one identical value
// on dozens of URLs, which Google discards as an untrusted signal.
const ISO_DAY = /^\d{4}-\d{2}-\d{2}/;
function realDate(d?: string | null): Date | undefined {
  if (!d || !ISO_DAY.test(d)) return undefined;
  const t = new Date(d);
  if (Number.isNaN(t.getTime()) || t.getTime() > Date.now()) return undefined; // never the future
  return t;
}

// An item's own last-modified date. Falls back to its publishedAt only when
// that is not newer than the date the page itself shows (a page with no
// updatedAt renders latestUpdate() = CONTENT_LAST_UPDATED); otherwise omitted.
const itemLastModified = (updatedAt?: string, publishedAt?: string): Date | undefined =>
  realDate(updatedAt) ?? (publishedAt && publishedAt <= CONTENT_LAST_UPDATED ? realDate(publishedAt) : undefined);

// Newest of several dates (undefined when none is real).
const newestOf = (dates: (Date | string | undefined)[]): Date | undefined => {
  const ts = dates.map((d) => (typeof d === "string" ? realDate(d) : d)).filter((d): d is Date => !!d).map((d) => d.getTime());
  return ts.length ? new Date(Math.max(...ts)) : undefined;
};

// Weight-loss-specific standalone pages (custom-coded, not CMS-driven). Shared
// across hosts: on the hub they live under /weight-loss/... via the proxy.
// `lastModified` mirrors the date each page shows as "Last updated" (the
// constant is named after its source). Pages whose only visible date is the
// shared CONTENT_LAST_UPDATED have none here, so no <lastmod> is emitted.
const WL_STATIC_PATHS: { path: string; priority: number; changeFrequency: "weekly" | "monthly"; lastModified?: string }[] = [
  // The price tracker's lastmod is the date its data last changed, so a
  // verified price change re-submits it through IndexNow the same day.
  { path: "/glp1-price-changes", priority: 0.8, changeFrequency: "weekly", lastModified: PRICE_DATA_UPDATED },
  { path: "/glp1-provider-comparison", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-10-17" },
  // The price-verification methodology page's lastmod is the index-wide
  // verification date it binds and shows ("Prices last verified across every row").
  { path: "/how-we-verify-prices", priority: 0.6, changeFrequency: "monthly", lastModified: PRICE_INDEX_VERIFIED },
  { path: "/weight-loss-pills", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-11-26" },
  { path: "/glp1-pills-vs-injections", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-10-22" },
  { path: "/retatrutide-weight-loss", priority: 0.8, changeFrequency: "weekly" },
  { path: "/ozempic-alternatives", priority: 0.8, changeFrequency: "weekly" },
  { path: "/cheapest-glp1", priority: 0.8, changeFrequency: "weekly", lastModified: PRICE_INDEX_VERIFIED },
  { path: "/switch-from-ozempic", priority: 0.8, changeFrequency: "weekly" },
  { path: "/glp1-weight-loss-statistics", priority: 0.8, changeFrequency: "weekly", lastModified: PRICE_INDEX_VERIFIED },
  { path: "/how-to-choose-a-glp1-provider", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-09-24" },
  { path: "/glp1-bmi-calculator", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-10-27" },
  { path: "/glp1-cost-calculator", priority: 0.8, changeFrequency: "weekly", lastModified: PRICE_DATA_UPDATED },
  { path: "/glp1-dose-schedule", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-10-27" },
  // Archived Dec 5, 2026 (a record of past offers): lower priority, monthly.
  // Restore 0.8 / weekly when the 2027 season opens.
  { path: "/black-friday-glp1-deals", priority: 0.4, changeFrequency: "monthly", lastModified: blackFridayLatestVerified() },
  { path: "/how-we-rank", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.3, changeFrequency: "monthly" },
  { path: "/affiliate-disclosure", priority: 0.3, changeFrequency: "monthly", lastModified: "2026-12-03" },
  { path: "/editorial-standards", priority: 0.3, changeFrequency: "monthly", lastModified: "2026-12-03" },
  // Nov 2026: the quiz and the legal pages (disclaimer, privacy, terms) are
  // out of the sitemap so Google's small crawl budget goes to content pages
  // (Page indexing: ~240 content URLs never crawled). They stay live, linked
  // from every footer, and indexable.
];

// Custom-coded pages owned by a single non-weight-loss vertical (served at
// /<vertical>/<path> by a static folder under [battleSlug]).
const VERTICAL_STATIC_PATHS: Record<string, { path: string; updatedAt: string }[]> = {
  ed: [
    { path: "/ed-cost-index", updatedAt: COST_INDEX_UPDATED },
    { path: "/ed-price-changes", updatedAt: ED_PRICE_DATA_UPDATED },
  ],
  "hair-loss": [{ path: "/women", updatedAt: "2026-10-22" }],
  hrt: [
    { path: "/menopause-access-index", updatedAt: MENOPAUSE_INDEX_VERIFIED ?? "2026-12-24" },
    { path: "/menopause-access-index/state-explorer", updatedAt: MENOPAUSE_INDEX_VERIFIED ?? "2026-12-24" },
    { path: "/menopause-access-index/methodology", updatedAt: MENOPAUSE_INDEX_VERIFIED ?? "2026-12-24" },
  ],
};

// ───── treatmentshub.com - the hub sitemap ─────
// Lists the hub landing plus every vertical that has content, under its
// /<vertical>/ prefix. Weight-loss is withheld until the migration flips it
// self-canonical (until then those pages canonicalize to the live legacy site,
// so advertising them here would just point crawlers at duplicate URLs).
// Site-level entries: the hub landing, the medical review policy and the
// reviewer profiles. Served as /sitemap-site.xml.
export async function hubSiteEntries(): Promise<MetadataRoute.Sitemap> {
  // The hub landing lists the newest content of every vertical, so its lastmod
  // is the newest lastmod across the vertical sitemaps (omitted when none).
  const verticals = await Promise.all(VERTICAL_IDS.map((v) => hubVerticalSitemap(v)));
  const hubNewest = newestLastModified(verticals.flat());
  return [
    { url: HUB_URL, lastModified: hubNewest, changeFrequency: "weekly", priority: 1 },
    // Same date the page shows as "Last updated" (medical-review-policy/page.tsx UPDATED).
    { url: `${HUB_URL}/medical-review-policy`, lastModified: new Date("2026-10-22"), changeFrequency: "monthly", priority: 0.4 },
    // The Expert Contributor Network recruitment page (root-level, self-canonical,
    // indexable). Date is the page's PUBLISHED constant. The /contributors
    // directory and thin /contributors/[slug] profiles are deliberately NOT here
    // while they are noindex/empty - they join the sitemap once they hold real,
    // verified, published contributors.
    { url: `${HUB_URL}/contribute`, lastModified: new Date("2026-12-23"), changeFrequency: "monthly", priority: 0.5 },
    ...[...REVIEWERS, ...PROFILE_ONLY_REVIEWERS].map((r) => ({
      url: `${HUB_URL}/reviewers/${r.slug}`,
      lastModified: realDate(`${r.since}-01`),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}

// Every URL of one vertical under its /<vertical>/ prefix, or [] when the
// vertical is unpublished, unmigrated or empty. Served as
// /sitemap-<vertical>.xml, one file per vertical so Search Console reports
// coverage per vertical (Oct 12, 2026).
export async function hubVerticalSitemap(vertical: string): Promise<MetadataRoute.Sitemap> {
  if (!VERTICAL_IDS.includes(vertical)) return [];
  if (!isPublishedVertical(vertical)) return []; // unpublished skeletons stay out
  if (vertical === DEFAULT_VERTICAL && !WEIGHT_LOSS_MIGRATED) return [];
  const config = await getConfig(vertical);
  if ((config.providers ?? []).length === 0) return []; // nothing to index yet
  return verticalEntries(`${HUB_URL}/${vertical}`, config, vertical === DEFAULT_VERTICAL);
}

// The verticals that currently have a sitemap file - the sitemap index lists
// exactly these.
export async function hubSitemapVerticals(): Promise<string[]> {
  const out: string[] = [];
  for (const v of VERTICAL_IDS) {
    if ((await hubVerticalSitemap(v)).length > 0) out.push(v);
  }
  return out;
}

// The whole hub in one list (IndexNow submitter).
export async function hubSitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [...(await hubSiteEntries())];
  for (const v of VERTICAL_IDS) entries.push(...(await hubVerticalSitemap(v)));
  return entries;
}

// ───── XML serializers ─────
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const iso = (d: MetadataRoute.Sitemap[number]["lastModified"]) =>
  d ? new Date(d).toISOString() : undefined;

export function urlsetXml(entries: MetadataRoute.Sitemap): string {
  const body = entries
    .map((e) => {
      const lm = iso(e.lastModified);
      return (
        "<url>" +
        `<loc>${esc(e.url)}</loc>` +
        (lm ? `<lastmod>${lm}</lastmod>` : "") +
        (e.changeFrequency ? `<changefreq>${e.changeFrequency}</changefreq>` : "") +
        (e.priority !== undefined ? `<priority>${e.priority}</priority>` : "") +
        "</url>"
      );
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function sitemapIndexXml(sitemaps: { loc: string; lastmod?: Date }[]): string {
  const body = sitemaps
    .map((s) => `<sitemap><loc>${esc(s.loc)}</loc>${s.lastmod ? `<lastmod>${s.lastmod.toISOString()}</lastmod>` : ""}</sitemap>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}

export const XML_HEADERS = { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" };

export function newestLastModified(entries: MetadataRoute.Sitemap): Date | undefined {
  const times = entries.map((e) => (e.lastModified ? new Date(e.lastModified).getTime() : 0)).filter((t) => t > 0);
  return times.length ? new Date(Math.max(...times)) : undefined;
}

// Newest content dates of one vertical: reviews, articles, and (for the home) battles too.
function listingDates(config: SiteConfig) {
  const reviewsNewest = newestOf((config.reviews ?? []).map((r) => itemLastModified(r.updatedAt)));
  const articlesNewest = newestOf((config.articles ?? []).map((a) => itemLastModified(a.updatedAt, a.publishedAt)));
  const battlesNewest = newestOf((config.battles ?? []).map((b) => itemLastModified(b.updatedAt, b.publishedAt)));
  return { reviewsNewest, articlesNewest, homeNewest: newestOf([reviewsNewest, articlesNewest, battlesNewest]) };
}

// ISO day the vertical home was last changed (the same value its sitemap <lastmod> carries), for
// the hub page's WebPage schema; undefined when no record carries a real date.
export function verticalHomeModified(config: SiteConfig): string | undefined {
  return listingDates(config).homeNewest?.toISOString().slice(0, 10);
}

// Sitemap entries for one vertical, rooted at `base` (origin + /<vertical>).
function verticalEntries(base: string, config: SiteConfig, isWeightLoss: boolean): MetadataRoute.Sitemap {
  const P = (path: string) => `${base}${path}`;

  // Listing pages (vertical home, /reviews, /articles) change whenever one of
  // the items they list changes, so their lastmod is the newest child date -
  // a real value, not a shared constant.
  const { reviewsNewest, articlesNewest, homeNewest } = listingDates(config);

  const entries: MetadataRoute.Sitemap = [
    { url: base, lastModified: homeNewest, changeFrequency: "weekly", priority: 0.9 },
    { url: P("/reviews"), lastModified: reviewsNewest, changeFrequency: "weekly", priority: 0.9 },
  ];

  // The articles index only earns a sitemap slot once the vertical actually
  // has articles - an empty "No articles" page is thin content.
  if ((config.articles ?? []).length > 0) {
    entries.push({ url: P("/articles"), lastModified: articlesNewest, changeFrequency: "weekly", priority: 0.8 });
  }
  // Custom-coded pages that belong to one non-weight-loss vertical.
  const verticalId = base.split("/").pop() ?? "";
  for (const s of VERTICAL_STATIC_PATHS[verticalId] ?? []) {
    entries.push({ url: P(s.path), lastModified: realDate(s.updatedAt), changeFrequency: "weekly", priority: 0.8 });
  }

  // A CMS record whose URL the proxy 301s away from (retired slug in
  // PATH_REDIRECTS / VERTICAL_PATH_REDIRECTS, or an alias in SLUG_ALIASES) is
  // not a page; listing it made Search Console report "Page with redirect"
  // on 26 live URLs (Nov 15, 2026 audit, F2).
  const serves = (contentPath: string) => !isRedirectedContentPath(verticalId, contentPath);

  // Reviews - provider reviews are indexable by default (operator policy, Aug
  // 2026: impressions on every vertical first). Exception: thin filler reviews
  // on weight-loss are noindex and dropped here so they match review-page robots
  // (Sep 2026 crawl-budget pruning).
  entries.push(
    ...(config.reviews ?? [])
      .filter((r) => !(isWeightLoss && NOINDEX_WL_REVIEW_SLUGS.has(r.slug)))
      .filter((r) => serves(`/reviews/${r.slug}`))
      .map((r) => ({
        url: P(`/reviews/${r.slug}`),
        lastModified: itemLastModified(r.updatedAt),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))
  );

  entries.push(
    ...(config.articles ?? [])
      .filter((a) => !NOINDEX_ARTICLE_SLUGS.includes(a.slug))
      .filter((a) => serves(`/articles/${a.slug}`))
      .map((a) => ({
        url: P(`/articles/${a.slug}`),
        lastModified: itemLastModified(a.updatedAt, a.publishedAt),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))
  );

  // Battles: only the slug that answers 200 for its provider pair (the battle
  // page 308s reverse-pair duplicates and the proxy 301s aliases; see
  // src/lib/battle-slugs.ts).
  entries.push(
    ...(config.battles ?? [])
      .filter((b) => !(isWeightLoss && NOINDEX_WL_BATTLE_SLUGS.has(b.slug)))
      .filter((b) => !NOINDEX_BATTLE_SLUGS.has(b.slug))
      .filter((b) => servesBattle(config, verticalId, b))
      .map((b) => ({
        url: P(`/${b.slug}`),
        lastModified: itemLastModified(b.updatedAt, b.publishedAt),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))
  );

  entries.push(
    ...(config.landingPages ?? [])
      .filter((lp) => !(lp.slug in SLUG_ALIASES) && serves(`/${lp.slug}`))
      .map((lp) => ({
        url: P(`/${lp.slug}`),
        lastModified: realDate(lp.updatedAt),
        changeFrequency: "weekly" as const,
        priority: 0.9,
      }))
  );

  // Curated 3-way comparisons (weight-loss only). Near-zero search demand, so
  // they're noindex and excluded here (Sep 2026 crawl-budget pruning).
  if (isWeightLoss) {
    entries.push(
      ...THREE_WAY_COMPARISONS.filter((t) => !NOINDEX_WL_BATTLE_SLUGS.has(t.slug)).map((t) => ({
        url: P(`/${t.slug}`),
        lastModified: realDate(t.updatedAt), // the page shows t.updatedAt or the shared floor
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))
    );
  }

  if (isWeightLoss) {
    entries.push(
      ...WL_STATIC_PATHS.map((s) => ({
        url: P(s.path),
        lastModified: realDate(s.lastModified),
        changeFrequency: s.changeFrequency,
        priority: s.priority,
      }))
    );
    // Review-analysis pages: one per provider whose stored review set is
    // large enough (src/lib/review-analysis). Rendered from the registry, so
    // the list here is derived from it too.
    entries.push(
      ...reviewAnalysisRecords().map((r) => ({
        url: P(analysisPath(r.providerId).replace(/^\/weight-loss/, "")),
        lastModified: realDate("2026-10-27"), // review-analysis page UPDATED
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))
    );
  }

  // One <url> per location, whatever the records say.
  const seen = new Set<string>();
  return entries.filter((e) => !seen.has(e.url) && !!seen.add(e.url));
}

// ───── topweightloss.io - the legacy sitemap (unchanged, one urlset) ─────
export async function legacySitemap(): Promise<MetadataRoute.Sitemap> {
  const config = await getConfig();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/reviews`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/find-your-match`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/weight-loss-pills`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/glp1-pills-vs-injections`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/retatrutide-weight-loss`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/ozempic-alternatives`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/glp1-weight-loss-statistics`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/how-we-rank`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/disclaimer`,
      changeFrequency: "monthly",
      priority: 0.2,
    },
    { url: `${BASE_URL}/privacy`, lastModified: new Date("2026-10-04"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/terms`, lastModified: new Date("2026-10-04"), changeFrequency: "yearly", priority: 0.2 },
  ];

  const reviewPages: MetadataRoute.Sitemap = (config.reviews ?? [])
    // Reviews are indexed by default (operator policy); thin filler reviews are
    // noindex and dropped here too (Sep 2026 crawl-budget pruning).
    .filter((review) => !NOINDEX_WL_REVIEW_SLUGS.has(review.slug))
    .map((review) => ({
      url: `${BASE_URL}/reviews/${review.slug}`,
      lastModified: itemLastModified(review.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  const articlePages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/articles`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...articles
      // Drop de-indexed (non-monetizing) articles from the sitemap.
      .filter((article) => !NOINDEX_ARTICLE_SLUGS.includes(article.slug))
      .map((article) => ({
        url: `${BASE_URL}/articles/${article.slug}`,
        lastModified: itemLastModified(article.updatedAt, article.publishedAt),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
  ];

  const battlePages: MetadataRoute.Sitemap = (config.battles ?? [])
    .filter((battle) => !NOINDEX_WL_BATTLE_SLUGS.has(battle.slug))
    .filter((battle) => !NOINDEX_BATTLE_SLUGS.has(battle.slug))
    .map((battle) => ({
      url: `${BASE_URL}/${battle.slug}`,
      lastModified: itemLastModified(battle.updatedAt, battle.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  const landingPageEntries: MetadataRoute.Sitemap = (config.landingPages ?? []).map(
    (lp) => ({
      url: `${BASE_URL}/${lp.slug}`,
      lastModified: realDate(lp.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })
  );

  return [...staticPages, ...reviewPages, ...articlePages, ...battlePages, ...landingPageEntries];
}
