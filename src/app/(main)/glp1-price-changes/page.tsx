import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, BadgeCheck, ClipboardList, Database, Download, History, LineChart, ListOrdered, Newspaper, Quote, Rss, Scale, ShieldCheck, Table2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LastUpdated } from "@/components/last-updated";
import { GuideCluster } from "@/components/guide-cluster";
import { Glp1IndexTable } from "@/components/glp1-index-table";
import { imgDims } from "@/lib/image-dims";
import { MedicalReviewBar } from "@/components/medical-review-bar";
import { TrustDisclosure } from "@/components/medical-sources";
import { MarketTrendChart, PriceSparkline, buildCheapestSeries } from "@/components/price-trend-chart";
import { ProviderCta } from "@/components/provider-cta";
import { getPageReview, pageReviewSchema } from "@/data/reviewers";
import { getConfig } from "@/lib/config-store";
import {
  BRAND_SHELF,
  CHANGE_KIND_LABEL,
  MANUFACTURER_DIRECT,
  PRICE_CHANGELOG,
  PRICE_CHANGES_NEWEST,
  PRICE_DATA_UPDATED,
  PRICE_INDEX,
  PRICE_INDEX_LATEST_READ,
  PRICE_INDEX_VERIFIED,
  priceReadOn,
  changeId,
  changeKind,
  type ChangeKind,
  type PriceMove,
} from "@/lib/price-index";
import {
  CHANGES_CSV_PATH,
  CURRENT_CSV_PATH,
  DRUG_LABEL,
  FEED_PATH,
  HUB,
  METHODOLOGY,
  TRACKER_PATH,
  TRACKER_URL,
  currentRows,
  longDate,
  moveLabel,
  priceRange,
  usd,
} from "@/lib/price-feed";
import {
  FLAG_GLYPH,
  FLAG_LABEL,
  SCORECARD_CRITERIA,
  assessedCount,
  scorecardFor,
  type Flag,
} from "@/lib/transparency-scorecard";

export const revalidate = 60;

// ───── GLP-1 price tracker ─────
// The public, dated record of online GLP-1 prices: the current verified index,
// each provider's price history, and every logged change, newest first - plus
// the same records as an RSS feed and two CSV downloads. Everything on the page
// is derived from src/lib/price-index.ts; no figure is typed into this file, so
// the copy cannot drift from the data. A change exists only when a verified row
// actually changed - this is a record, not a render timestamp or a prediction.
//
// The URL stays /glp1-price-changes (linked sitewide and in the sitemap since
// Oct 2026); the page grew from the change log into the tracker on Nov 3, 2026,
// and was reframed as the monthly GLP-1 Price & Trust Index on Dec 21, 2026.
// MedicalReviewBar and pageReviewSchema render from src/data/reviewers.ts; a
// review of this page is logged (Dec 14, 2026), so the review stamp shows.

const PUBLISHED = "2026-10-06";
const earliest = PRICE_CHANGES_NEWEST[PRICE_CHANGES_NEWEST.length - 1]?.date ?? PRICE_INDEX_VERIFIED;
const monthLabel = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const shortDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

// Press-release syndication placements for this tracker's launch release,
// distributed via GlobeNewswire (Dec 2026) and carried on each outlet's
// press-release feed. NOT editorial coverage, so the wording is "appeared on",
// never "featured in" / "as seen in". Plain muted text links, no logos; links
// are nofollow (not endorsements). URLs are operator-provided and live; do not
// alter or add to this list. Same copy/pattern as the About page press card.
const PRESS_PLACEMENTS = [
  { name: "Yahoo Finance", href: "https://finance.yahoo.com/healthcare/articles/treatments-hub-launches-glp-1-114000305.html" },
  { name: "AP News", href: "https://apnews.com/press-release/globenewswire-mobile/press-release-84bc61b44b089c529310316aadd563f4" },
  { name: "FOX 8", href: "https://www.fox8.com/business/press-releases/globenewswire/9898030/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers" },
  { name: "Business Insider", href: "https://markets.businessinsider.com/news-release/2026/12/17/3423343/0/en/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers-hn34gb" },
  { name: "Benzinga", href: "https://www.benzinga.com/pressreleases/26/12/g64238631/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers" },
];

const TITLE = "GLP-1 Price & Trust Index 2026: Verified Monthly Cost";
const DESCRIPTION =
  "Verified compounded semaglutide and tirzepatide prices across US telehealth providers, ranked by true monthly cost, with trust fields and a dated change log.";

// "How we verify prices" CTA destination. The dedicated page
// (/weight-loss/how-we-verify-prices) shipped in PR #750, so these CTAs now
// point at the live canonical URL. The on-page Methodology section (id="method")
// stays for in-page references.
const HOW_WE_VERIFY_PATH = "/weight-loss/how-we-verify-prices";
// Media/press contact is the partnerships inbox, never a personal address.
const MEDIA_CONTACT = "partner@pointlaine.com";
// Exact, operator-approved on-record quote. Do not reword.
const SPOKESPERSON_QUOTE =
  "Most GLP-1 'price indexes' are run by the companies selling the drugs. Ours isn't \u2014 we read every price from the provider's own site and date it, so anyone can see the real range and when we last checked.";

// A row counts as "verified this edition" when its price was read on or after
// this date (the Dec 9, 2026 verification pass that opened this edition).
// Reads before it (a stale row) are shown as such and are kept OUT of the
// median and the "cheapest" pick. We never move a read date without a real
// re-read, so some rows are honestly older than others.
const EDITION_SINCE = "2026-12-09";

// Monochrome press-release logo strip, same honest pattern and the same five
// operator-approved logos as the homepage press bar (src/components/hub-home.tsx):
// grayscale wordmarks, nofollow links to each live placement, outlet-named alt,
// "distributed via GlobeNewswire, appeared on" wording. NOT editorial coverage,
// no awards/NewsArticle schema. URLs are operator-provided; do not alter.
// `h` is an optional per-logo height override (px). Benzinga's wordmark is
// ~7x wide (849x120) vs the others (~3x), so at equal pixel-height it optically
// dominated the strip; dropping its height balances the five logos without
// distorting any aspect ratio. Mirrors the homepage press bar (hub-home.tsx).
const PRESS_LOGOS: { src: string; alt: string; href: string; h?: number }[] = [
  { src: "/press-logos/yahoo-finance.png", alt: "Yahoo Finance", href: "https://finance.yahoo.com/healthcare/articles/treatments-hub-launches-glp-1-114000305.html" },
  { src: "/press-logos/ap-news.png", alt: "AP News (Associated Press)", href: "https://apnews.com/press-release/globenewswire-mobile/press-release-84bc61b44b089c529310316aadd563f4" },
  { src: "/press-logos/fox.png", alt: "FOX", href: "https://www.fox8.com/business/press-releases/globenewswire/9898030/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers" },
  { src: "/press-logos/business-insider.png", alt: "Business Insider", href: "https://markets.businessinsider.com/news-release/2026/12/17/3423343/0/en/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers-hn34gb" },
  { src: "/press-logos/benzinga.png", alt: "Benzinga", href: "https://www.benzinga.com/pressreleases/26/12/g64238631/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers", h: 17 },
];

// Past monthly editions. The canonical page updates in place; each dated
// edition report (a separate, future process) is appended here and renders as a
// small archive. Empty on the first edition - the hook exists so future posts
// link from here without another rebuild.
const PAST_EDITIONS: { label: string; href: string }[] = [];

const pct = (from: number, to: number) => Math.round(((to - from) / from) * 100);

// First sentence of `text` that matches `re`, or null. Surfaces the provider's
// OWN verified words for a trust field; it never composes a new claim, so an
// unmatched field stays empty ("Not in our verified data") rather than guessed.
function matchSentence(text: string, re: RegExp): string | null {
  const parts = (text || "").split(/(?<=[.;])\s+/);
  const hit = parts.find((s) => re.test(s));
  return hit ? hit.replace(/\s+/g, " ").trim().replace(/[;,]\s*$/, "") : null;
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: TRACKER_URL,
  },
  openGraph: { images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: TRACKER_URL, type: "article" },
  // Metadata merges shallowly, so without this the page inherited the root
  // layout's sitewide twitter:title and twitter:description. `card` is repeated
  // because this object replaces the root one whole.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const KIND_STYLE: Record<ChangeKind, string> = {
  cut: "bg-emerald-50 text-emerald-700",
  increase: "bg-amber-50 text-amber-700",
  mixed: "bg-sky-50 text-sky-700",
  new: "bg-sky-50 text-sky-700",
  terms: "bg-gray-100 text-gray-600",
  listing: "bg-gray-100 text-gray-600",
};

function MoveChip({ m }: { m: PriceMove }) {
  const down = m.from !== null && !m.relisted && m.to < m.from;
  const up = m.from !== null && !m.relisted && m.to > m.from;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 text-[13px] text-gray-700 [font-variant-numeric:tabular-nums]">
      {(down || up) && <Icon className={`h-3.5 w-3.5 ${down ? "text-emerald-600" : "text-amber-600"}`} strokeWidth={2.5} />}
      {moveLabel(m)}
    </span>
  );
}

// Part 1: neutral affiliate-relationship badge, driven by the explicit
// `partner` flag on the provider record (never inferred from the link here).
function PartnerBadge({ partner }: { partner: boolean }) {
  return partner ? (
    <span
      className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-amber-700"
      title="We may earn a commission if you sign up through our link. This does not affect ranking or the price you pay."
      aria-label="We may earn a commission if you sign up through our link. This does not affect ranking or the price you pay."
    >
      Partner
    </span>
  ) : (
    <span
      className="inline-flex w-fit items-center rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-gray-600"
      title="We have no affiliate relationship with this provider and earn nothing if you use it. Listed for completeness."
      aria-label="We have no affiliate relationship with this provider and earn nothing if you use it. Listed for completeness."
    >
      Not a partner
    </span>
  );
}

// Neutral grayscale on purpose: these are facts, not a verdict. A filled dark
// pill = practice present ("Yes"), a light pill = absent ("No"), muted = not yet
// assessed. No red/green/amber, so the table never reads as good/bad - which
// would also be inverted for criteria 7-8, where "Yes" is the reassuring answer.
const FLAG_PILL: Record<Flag, string> = {
  yes: "bg-slate-700 text-white",
  no: "bg-slate-100 text-slate-600",
  na: "bg-gray-50 text-gray-300",
};

// Part 3: one criterion flag as a neutral fact (never a verdict). A "yes"/"no"
// carries its dated evidence note in the tooltip; "na" says it was not observed.
function FlagRow({ flagKey, state, note }: { flagKey: (typeof SCORECARD_CRITERIA)[number]; state: Flag; note?: string }) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5">
      <div className="min-w-0">
        <span className="text-[13px] font-semibold text-[#191919]" title={flagKey.tip}>{flagKey.label}</span>
        <span className="ml-1.5 text-[11px] font-medium text-gray-400">[{flagKey.obs === "H" ? "homepage" : "funnel"}]</span>
        {note && <p className="mt-0.5 text-[12px] leading-snug text-gray-500">{note}</p>}
        {!note && state === "na" && <p className="mt-0.5 text-[12px] leading-snug text-gray-400">Not yet assessed first-hand.</p>}
      </div>
      <span className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold ${FLAG_PILL[state]}`}>{FLAG_LABEL[state]}</span>
    </div>
  );
}

// Keep the receipts without a wall of text in the cell. The price stays the
// prominent element; the full dated provenance note sits behind a one-line
// <details>, its text unchanged (quote-fidelity). Collapsed shows one clamped
// line; expanded shows the complete note. Used in both the desktop table and
// the mobile cards.
function NoteDisclosure({ note, className }: { note: string; className?: string }) {
  return (
    <details className={`group/note mt-0.5 ${className ?? ""}`}>
      <summary className="flex cursor-pointer list-none items-start gap-1 [&::-webkit-details-marker]:hidden">
        <span className="line-clamp-1 flex-1 text-[12px] leading-snug text-gray-500 group-open/note:line-clamp-none">{note}</span>
        <span className="mt-px shrink-0 whitespace-nowrap text-[10px] font-semibold text-[#0C4B75]">
          <span className="group-open/note:hidden">more&nbsp;▾</span>
          <span className="hidden group-open/note:inline">less&nbsp;▴</span>
        </span>
      </summary>
    </details>
  );
}

// One honest, derived bar chart (reused from the price-report build): the brand
// self-pay figure against two compounded reference prices, scaled to the brand
// bar. The three numbers are passed in from the live index; the aria-label names
// every figure (house rule: strong alt on any image, SVG included).
function PriceBars({
  brand,
  brandLabel,
  flat,
  flatLabel,
  low,
  lowLabel,
  alt,
}: {
  brand: number;
  brandLabel: string;
  flat: number;
  flatLabel: string;
  low: number;
  lowLabel: string;
  alt: string;
}) {
  const bars = [
    { label: brandLabel, value: brand, color: "#0C4B75" },
    { label: flatLabel, value: flat, color: "#0f766e" },
    { label: lowLabel, value: low, color: "#059669" },
  ];
  const max = Math.max(...bars.map((b) => b.value));
  const W = 720;
  const labelW = 168;
  const barW = W - labelW - 108;
  const rowH = 48;
  const H = bars.length * rowH + 10;
  return (
    <figure className="my-0">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={alt} className="h-auto w-full max-w-[720px]">
        {bars.map((b, i) => {
          const y = i * rowH + 8;
          const w = Math.max(2, (b.value / max) * barW);
          return (
            <g key={b.label}>
              <text x={labelW - 12} y={y + 20} textAnchor="end" fontSize="13" fontWeight="700" fill="#191919">{b.label}</text>
              <rect x={labelW} y={y + 4} width={w} height={26} rx={4} fill={b.color} />
              <text x={labelW + w + 8} y={y + 22} fontSize="13" fontWeight="800" fill="#191919">{usd(b.value)}/mo</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-1 text-[12.5px] leading-snug text-gray-500">{alt}</figcaption>
    </figure>
  );
}

export default async function PriceTrackerPage() {
  const config = await getConfig("weight-loss");
  const byId = new Map(config.providers.map((p) => [p.id, p]));
  const name = (id: string) => byId.get(id)?.name ?? id;
  const rows = await currentRows();

  // ── Part 1 invariant (build-time guard) ──
  // A partner row MUST carry a real tracked affiliate link; a non-partner row
  // emits no affiliate link at all (enforced structurally in the CTA cell
  // below, which only renders a ProviderCta when isPartner is true). Treat any
  // value other than `partner === true` as a non-partner, so a missing flag can
  // never leak an affiliate link.
  const isPartner = (id: string) => byId.get(id)?.partner === true;
  for (const r of rows) {
    const p = byId.get(r.providerId);
    if (p && p.partner === true && (!p.affiliateUrl || p.affiliateUrl === "#")) {
      throw new Error(`GLP-1 tracker: provider "${r.providerId}" is partner=true but has no tracked affiliate link (${p.affiliateUrl ?? "undefined"}).`);
    }
  }
  const partnerCount = rows.filter((r) => isPartner(r.providerId)).length;
  const nonPartnerCount = rows.length - partnerCount;

  // ── Derived summary figures (all from the index and the log) ──
  const sema = priceRange(rows.map((r) => r.semaValue));
  const tirz = priceRange(rows.map((r) => r.tirzValue));
  const semaCount = rows.filter((r) => r.semaValue !== null).length;
  const tirzCount = rows.filter((r) => r.tirzValue !== null).length;
  const planRows = rows.filter((r) => r.planValue !== null);
  const planNote = planRows.length
    ? `${planRows.map((r) => r.name).join(", ").replace(/, ([^,]*)$/, " and $1")} publish a single starting price (${planRows.map((r) => `${r.name} ${r.plan!.price}`).join(", ")}) rather than a price per medication.`
    : "";
  const cheapestSema = rows.filter((r) => r.semaValue !== null).sort((a, b) => a.semaValue! - b.semaValue!)[0];
  const cheapestTirz = rows.filter((r) => r.tirzValue !== null).sort((a, b) => a.tirzValue! - b.tirzValue!)[0];
  const entries = PRICE_CHANGES_NEWEST;
  const kinds = entries.map(changeKind);
  const count = (k: ChangeKind) => kinds.filter((x) => x === k).length;
  const providersChanged = new Set(entries.map((e) => e.providerId)).size;
  const KIND_NOUN: Record<ChangeKind, [string, string]> = {
    cut: ["price cut", "price cuts"],
    increase: ["price increase", "price increases"],
    mixed: ["mixed price change", "mixed price changes"],
    new: ["new listing", "new listings"],
    terms: ["change to terms", "changes to terms"],
    listing: ["listing change", "listing changes"],
  };
  const kindParts = (Object.keys(KIND_NOUN) as ChangeKind[])
    .filter((k) => count(k) > 0)
    .map((k) => `${count(k)} ${KIND_NOUN[k][count(k) === 1 ? 0 : 1]}`);
  const kindSummary = kindParts.length > 1 ? `${kindParts.slice(0, -1).join(", ")} and ${kindParts.at(-1)}` : kindParts[0] ?? "none yet";

  // ── Price history: per provider and medication, oldest → newest ──
  type Point = { price: number; date: string | null };
  const history = new Map<string, Map<PriceMove["drug"], Point[]>>();
  for (const e of [...entries].reverse()) {
    for (const m of e.moves ?? []) {
      const byDrug = history.get(e.providerId) ?? new Map<PriceMove["drug"], Point[]>();
      const series = byDrug.get(m.drug) ?? [];
      if (series.length === 0 && m.from !== null) series.push({ price: m.from, date: null });
      series.push({ price: m.to, date: e.date });
      byDrug.set(m.drug, series);
      history.set(e.providerId, byDrug);
    }
  }
  const historyProviders = [...history.keys()];
  const semaNow = new Map(rows.filter((r) => r.semaValue !== null).map((r) => [r.providerId, r.semaValue as number]));
  const trend = buildCheapestSeries(PRICE_CHANGELOG, semaNow, PRICE_DATA_UPDATED);
  // The newest logged cut that set today's lowest semaglutide price under a
  // provider's own Black Friday label. The sentence is dated at both ends (the
  // day the cut was logged, the newest read of that row) and gives the label to
  // the provider; it never says the sale is running today or that it ended.
  // When the row records a newer banner (promoLabel), the sentence says when the
  // Black Friday label was last seen and quotes the banner read on the newer date.
  const saleCut = entries.find((e) => /black friday/i.test(e.change) && e.moves?.some((m) => m.drug === "semaglutide" && m.from !== null && m.to < m.from && m.to === sema?.min));
  const saleRead = saleCut ? priceReadOn(saleCut.providerId) : undefined;
  const saleLabel = saleCut ? PRICE_INDEX.find((r) => r.providerId === saleCut.providerId)?.promoLabel : undefined;
  const saleRelabelled = saleLabel?.previous && !/black friday/i.test(saleLabel.label) ? saleLabel : undefined;
  const saleNote = saleCut
    ? `the lowest price moved to ${usd(sema!.min)} on ${longDate(saleCut.date)}, when ${name(saleCut.providerId)} labelled it a Black Friday sale${
        saleRelabelled
          ? `; that label was last seen on ${longDate(saleRelabelled.previous!.lastSeen)}, and on ${longDate(saleRelabelled.readOn)} ${name(saleCut.providerId)}'s site showed the same price under a "${saleRelabelled.label}" banner, with no end date shown`
          : saleRead && saleRead > saleCut.date ? `, and it was still shown under that label when we read ${name(saleCut.providerId)}'s site on ${longDate(saleRead)}, with no end date shown` : ", with no end date shown"
      }`
    : undefined;

  // Dated wording (Dec 6, 2026): PRICE_DATA_UPDATED is the day the index last changed, not a day on which
  // every provider was read. Prose says so, with how many providers were read on the newest read date;
  // dateModified, the sitemap and the feed keep using PRICE_DATA_UPDATED.
  //
  // Dec 6, 2026: every row now shows its own "Price read" date (PRICE_INDEX readOn), and three rows were last
  // read on Nov 3, before PRICE_INDEX_VERIFIED. The sentences therefore say when the other rows were read
  // instead of "on or before" the verification date, which was true of a Nov 3 read but read as Nov 18. All
  // counts and dates below are derived from the rows; a row with no dated read falls back to "on or before".
  const isOlderRead = (r: { readOn?: string }) => r.readOn !== PRICE_INDEX_LATEST_READ;
  const readOnLatest = rows.filter((r) => !isOlderRead(r)).length;
  const olderRows = rows.filter(isOlderRead);
  const olderDates = olderRows.flatMap((r) => (r.readOn ? [r.readOn] : [])).sort();
  const undatedRows = olderRows.length - olderDates.length;
  const oldestRead = rows.flatMap((r) => (r.readOn ? [r.readOn] : [])).sort()[0];
  const undatedNote = undatedRows > 0 ? ` A row with no exact date was last checked on or before ${longDate(PRICE_INDEX_VERIFIED)}.` : "";
  const olderScope =
    olderRows.length === 0
      ? ""
      : undatedRows > 0
        ? `the other ${olderRows.length} were last read earlier (on or before ${longDate(PRICE_INDEX_VERIFIED)} where a row shows no exact date)`
        : olderDates[0] === olderDates.at(-1)
          ? `the other ${olderRows.length} ${olderRows.length === 1 ? "was" : "were"} last read on ${longDate(olderDates[0])}`
          : `the other ${olderRows.length} were last read between ${longDate(olderDates[0])} and ${longDate(olderDates.at(-1)!)}`;
  const readScope = readOnLatest > 0
    ? `${readOnLatest} of ${rows.length} providers were read ${PRICE_INDEX_LATEST_READ === PRICE_DATA_UPDATED ? "that day" : `on ${longDate(PRICE_INDEX_LATEST_READ)}`}${olderScope ? `, and ${olderScope}` : ""}`
    : "providers are read on different days";
  // The page shows a "Written by" credit of its own: the review bar carries one only on desktop and only when
  // a review is logged. With a logged review the bar's desktop credit is used and this one is phone-only.
  const hasLoggedReview = getPageReview(TRACKER_PATH) !== null;

  // ── Part 2: brand-name self-pay vs compounded (derived, never hardcoded) ──
  const brandFigures = BRAND_SHELF.flatMap((b) => b.figures ?? []);
  const brandMin = brandFigures.length ? Math.min(...brandFigures.map((f) => f.price)) : null;
  const brandMax = brandFigures.length ? Math.max(...brandFigures.map((f) => f.price)) : null;
  // Cheapest compounded price in the live index, across either molecule.
  const compLow = sema && tirz ? Math.min(sema.min, tirz.min) : null;
  const multLow = brandMin !== null && compLow ? Math.round(brandMin / compLow) : null;
  const multHigh = brandMax !== null && compLow ? Math.round(brandMax / compLow) : null;
  // Per-molecule compounded range: semaglutide brands use the sema range; the
  // tirzepatide brand uses the tirz range.
  const compRangeFor = (ingredient: string) => (ingredient.toLowerCase().includes("tirzepatide") ? tirz : sema);

  // ──────────────────────────────────────────────────────────────────────────
  // Price & Trust Index layers (all derived at build time from the index)
  // ──────────────────────────────────────────────────────────────────────────

  // Verified-this-edition gate. The median and the "cheapest" pick use ONLY
  // rows read on or after EDITION_SINCE, so a stale row can never set a headline
  // figure. We never backfill a read date, so some rows fall outside it.
  const verifiedThisEdition = (r: { readOn?: string }) => !!r.readOn && r.readOn >= EDITION_SINCE;

  // Semaglutide is the index's primary sort key and nearly every provider lists
  // it, so the median/cheapest comparison is built on compounded semaglutide.
  // Exclude Pentides (priced per 4-week supply, not per calendar month) so the
  // monthly figures stay like-for-like.
  const perFourWeek = (r: { semaglutide: { note: string } | null; tirzepatide: { note: string } | null }) =>
    /price is per 4-week supply/i.test(`${r.semaglutide?.note ?? ""} ${r.tirzepatide?.note ?? ""}`);
  const semaMonthlyRows = rows.filter((r) => r.semaValue !== null && !perFourWeek(r));
  const cleanSemaRows = semaMonthlyRows.filter(verifiedThisEdition);
  const cleanSorted = [...cleanSemaRows].sort((a, b) => a.semaValue! - b.semaValue!);
  const cleanValues = cleanSorted.map((r) => r.semaValue!);
  const median =
    cleanValues.length === 0
      ? null
      : cleanValues.length % 2
        ? cleanValues[(cleanValues.length - 1) / 2]
        : Math.round((cleanValues[cleanValues.length / 2 - 1] + cleanValues[cleanValues.length / 2]) / 2);
  const cheapestClean = cleanSorted[0]; // cheapest verified-this-edition semaglutide
  const edenRow = rows.find((r) => r.providerId === "eden"); // flat, non-promo reference

  // Brand-name semaglutide self-pay, dated-verified figures only. This is the
  // hard-ruled range: $1,299-$1,579 (Ozempic + Wegovy self-pay, read Dec 9).
  const brandSemaFigs = BRAND_SHELF.filter((b) => b.ingredient.toLowerCase().includes("semaglutide")).flatMap((b) => b.figures ?? []);
  const brandSemaMin = brandSemaFigs.length ? Math.min(...brandSemaFigs.map((f) => f.price)) : null;
  const brandSemaMax = brandSemaFigs.length ? Math.max(...brandSemaFigs.map((f) => f.price)) : null;
  const brandReadOn = brandSemaFigs[0]?.readOn ?? PRICE_INDEX_VERIFIED;
  const headlineMultiple = brandSemaMax !== null && cheapestClean ? Math.round(brandSemaMax / cheapestClean.semaValue!) : null;
  const annualGap = brandSemaMax !== null && cheapestClean ? (brandSemaMax - cheapestClean.semaValue!) * 12 : null;
  const annualBrandWegovy = brandSemaMax !== null ? brandSemaMax * 12 : null;
  const annualCheapest = cheapestClean ? cheapestClean.semaValue! * 12 : null;

  // Required paid add-on folded into the true cost (e.g. Collective's
  // "plus $199/year membership"). Precise, auditable regex so a FREE membership
  // mentioned elsewhere (HealthRx values its free membership at $240/yr) can
  // never be read as a cost.
  const addonAnnualOf = (r: { semaglutide: { note: string } | null; commitment: string }) => {
    const m = `${r.semaglutide?.note ?? ""} ${r.commitment}`.match(/plus \$([\d,]+)\/year membership/i);
    return m ? Number(m[1].replace(/,/g, "")) : 0;
  };
  const collectiveRow = rows.find((r) => r.providerId === "collective");
  const collectiveAddon = collectiveRow ? addonAnnualOf(collectiveRow) : 0;
  const collectiveEffective = collectiveRow && collectiveRow.semaValue !== null ? collectiveRow.semaValue + collectiveAddon / 12 : null;

  // Per-provider FDA warning-letter records (verified against the FDA's own
  // pages, Dec 2026). The generic "Compounded, not FDA-approved" disclaimer
  // still shows on every row; this adds the specific on-record letter in the
  // trust expander for the two providers that have one (welludr is a partner,
  // altRx is not), so both render identically regardless of partner status.
  // Keyed by providerId. Any provider not listed has no letter and shows only
  // the generic line.
  const FDA_RECORDS: Record<string, { letterNo: string; date: string; url: string }> = {
    wellmedr: {
      letterNo: "736523",
      date: "Nov 24, 2026",
      url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/wellmedr-llc-dba-wellmedr-736523-11242026",
    },
    altrx: {
      letterNo: "728236",
      date: "Jun 8, 2026",
      url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/trinity-healthcare-supply-llc-dba-altrx-728236-06082026",
    },
  };

  // Trust fields, surfaced from each row's own verified text. A field with no
  // match is left empty ("Not in our verified data") and NEVER guessed.
  const NOT_VERIFIED = "Not in our verified data";
  const trustFor = (r: (typeof rows)[number]) => {
    const notes = `${r.semaglutide?.note ?? ""} ${r.tirzepatide?.note ?? ""} ${r.plan?.note ?? ""}`;
    const hay = `${r.commitment} ${notes} ${r.edge}`;
    const addon = addonAnnualOf(r);
    const membership = addon > 0
      ? `$${addon.toLocaleString("en-US")}/year membership (billed annually)`
      : /no membership fee|no membership|no annual|no long[- ]term|no subscriptions/i.test(hay)
        ? "No membership fee stated"
        : NOT_VERIFIED;
    const cancellation = matchSentence(r.commitment, /cancel|non-?refundable|billing cycle|auto-?renew/i)
      ?? matchSentence(hay, /cancel/i) ?? NOT_VERIFIED;
    const refund = matchSentence(hay, /refund|non-?refundable|money[- ]back/i) ?? NOT_VERIFIED;
    // Pharmacy is not carried on the index rows (it lives on each provider's
    // review page), so it is an honest gap here for every provider.
    const pharmacy = NOT_VERIFIED;
    const fourWeek = perFourWeek(r);
    const billing = fourWeek
      ? "Per 4-week supply (28 days), not per calendar month"
      : r.semaValue !== null || r.tirzValue !== null
        ? /every 4 weeks/i.test(hay)
          ? "Per calendar month (shipped every 4 weeks)"
          : /12-month|billed upfront|billed annually|annual plan|forever pric/i.test(hay)
            ? "Per month; the headline rate is tied to a longer or annual plan"
            : "Per calendar month"
        : "Single plan price, not tied to one medication";
    return { membership, cancellation, refund, pharmacy, fda: "Compounded, not FDA-approved", billing, fourWeek };
  };

  // Rows for the ranked true-cost + trust table. Monthly-basis rows only
  // (Pentides' per-4-week row and any plan-only row carry null totals so a
  // reader never compares a 28-day price as if it were a month).
  const shortCaveat = (note: string, isFrom: boolean) =>
    /black friday|holiday|winter|cyber|sale|promo|new year|happy holidays|limited-time|up to \$/i.test(note)
      ? "Promotional rate; see conditions"
      : /forever pric|all doses|locked/i.test(note)
        ? "\u201CForever\u201D rate tied to a plan"
        : /12-month|billed upfront|annual plan/i.test(note)
          ? "Longer/annual-plan rate"
          : isFrom
            ? "Starting price; confirm plan at checkout"
            : "Flat listed rate";
  // A headline rate tied to a 12-month/annual or promo plan where the SAME note
  // states a higher month-to-month price (e.g. embody $49 vs $99, Sprout, bmiMD,
  // BodyBuilding Health). Multiplying that low annual rate across a 3- or 6-month
  // term would invent a total the buyer could not actually get at that length, so
  // those cells are dashed ("—") and only the 12-month total is kept. Keyed off
  // the data itself: the note explicitly quotes a "month-to-month" price above the
  // headline. Rows whose headline IS the true month-to-month rate (welludr,
  // DirectMeds, Eden, Collective, HealthRx, etc.) carry no such higher figure and
  // keep their 3/6-month totals.
  const annualLockedAboveMonthly = (note: string, base: number | null): boolean => {
    if (base === null) return false;
    const m = note.match(/month-to-month[^$]*\$([\d,]+)/i);
    return m ? Number(m[1].replace(/,/g, "")) > base : false;
  };
  const indexTableRows = rows.map((r) => {
    const t = trustFor(r);
    const base = r.semaValue ?? r.planValue; // plan-only rows (TrimRx) use the plan price
    const addon = addonAnnualOf(r);
    const monthlyBasis = base !== null && !t.fourWeek;
    const effectiveMonthly = monthlyBasis ? base! + addon / 12 : null;
    const headNote = r.semaglutide?.note ?? r.plan?.note ?? r.tirzepatide?.note ?? "";
    // Dash short-term totals when the headline is an annual/promo rate that the
    // note says costs more month-to-month (see annualLockedAboveMonthly above).
    const shortTermTotals = monthlyBasis && !annualLockedAboveMonthly(headNote, base);
    // Tirzepatide-molecule variant of the same true-cost math, so selecting the
    // Tirzepatide filter drives the price shown, the 3/6/12-month totals, the
    // true monthly and the default sort from the row's TIRZEPATIDE fields - not
    // semaglutide (which the base above uses). Built only from r.tirzValue and
    // the tirzepatide note; a row with no tirzepatide price carries null tirz
    // totals and drops out of the tirzepatide ranking (the table filters
    // r.tirz === null out when Tirzepatide is selected). The membership add-on
    // is a row-level fee (e.g. Collective's $199/year), so it folds into both
    // molecules' true cost. No invented price: tirzBase is the verified figure.
    const tirzBase = r.tirzValue;
    const tirzMonthlyBasis = tirzBase !== null && !t.fourWeek;
    const tirzNote = r.tirzepatide?.note ?? "";
    const tirzShortTerm = tirzMonthlyBasis && !annualLockedAboveMonthly(tirzNote, tirzBase);
    const hay = `${r.commitment} ${r.semaglutide?.note ?? ""} ${r.tirzepatide?.note ?? ""} ${r.plan?.note ?? ""} ${r.edge}`;
    return {
      providerId: r.providerId,
      name: r.name,
      reviewHref: `/weight-loss/reviews/${r.providerId}`,
      sema: r.semaValue,
      tirz: r.tirzValue,
      semaHeadline: r.semaglutide?.price ?? r.plan?.price ?? null,
      tirzHeadline: r.tirzepatide?.price ?? null,
      caveat: shortCaveat(headNote, /^from\b/i.test(r.semaglutide?.price ?? r.plan?.price ?? "")),
      tirzCaveat: shortCaveat(tirzNote, /^from\b/i.test(r.tirzepatide?.price ?? "")),
      addonAnnual: addon,
      baseMonthly: monthlyBasis ? base : null,
      effectiveMonthly,
      total3: shortTermTotals ? Math.round(base! * 3 + addon * 0.25) : null,
      total6: shortTermTotals ? Math.round(base! * 6 + addon * 0.5) : null,
      total12: monthlyBasis ? Math.round(base! * 12 + addon) : null,
      tirzEffectiveMonthly: tirzMonthlyBasis ? tirzBase! + addon / 12 : null,
      tirzTotal3: tirzShortTerm ? Math.round(tirzBase! * 3 + addon * 0.25) : null,
      tirzTotal6: tirzShortTerm ? Math.round(tirzBase! * 6 + addon * 0.5) : null,
      tirzTotal12: tirzMonthlyBasis ? Math.round(tirzBase! * 12 + addon) : null,
      billing: t.billing,
      perFourWeek: t.fourWeek,
      membership: t.membership,
      cancellation: t.cancellation,
      refund: t.refund,
      pharmacy: t.pharmacy,
      fda: t.fda,
      fdaRecord: FDA_RECORDS[r.providerId] ?? null,
      readOn: r.readOn ?? null,
      readLabel: r.readOn ? `Read ${shortDate(r.readOn)}` : `On/before ${shortDate(PRICE_INDEX_VERIFIED)}`,
      verifiedThisEdition: verifiedThisEdition(r),
      noCommitment: /month to month|month-to-month|no commitment|cancel anytime|cancel or change anytime|no subscriptions|no auto-?renewal|no long[- ]term|1-month plan|monthly plan|flat month/i.test(hay),
      takesInsurance: /billed to insurance/i.test(hay),
      hasOral: /tablet|sublingual|oral|pill/i.test(hay),
    };
  });

  // Scorecard coverage roll-up (stated in words so the count can't be misread).
  // Every index provider is now listed in the scorecard; some have no practice
  // assessed first-hand yet (Pentides, the Dec-10 additions, SHED) and read
  // "Not yet assessed" across the row.
  const scorecardRows = rows.filter((r) => scorecardFor(r.providerId));
  const scorecardAssessedCount = scorecardRows.filter((r) => assessedCount(scorecardFor(r.providerId)!) > 0).length;
  const scorecardUnassessedCount = scorecardRows.length - scorecardAssessedCount;

  // "What changed this edition": the newest dated group in the change log.
  const editionDate = PRICE_CHANGES_NEWEST[0]?.date ?? PRICE_DATA_UPDATED;
  const editionEntries = PRICE_CHANGES_NEWEST.filter((e) => e.date === editionDate);
  const editionList = editionEntries
    .map((e) => `${name(e.providerId)} (${CHANGE_KIND_LABEL[changeKind(e)].toLowerCase()})`)
    .join(", ")
    .replace(/, ([^,]*)$/, " and $1");

  // Trap of the month: a real, specific gotcha pulled from the data. Collective
  // pairs a low $59 headline with a required $199/year membership, so the real
  // monthly cost is higher - the clearest example of a hidden add-on this edition.
  const trap = collectiveRow && collectiveEffective !== null
    ? {
        provider: collectiveRow.name,
        href: `/weight-loss/reviews/${collectiveRow.providerId}`,
        headline: collectiveRow.semaglutide!.price,
        addon: collectiveAddon,
        effective: collectiveEffective,
      }
    : null;

  const indexSentence =
    cheapestClean && median !== null && brandSemaMin !== null && brandSemaMax !== null && edenRow
      ? `As of ${longDate(PRICE_DATA_UPDATED)}, the median listed price for compounded semaglutide across the ${cleanSemaRows.length} US telehealth providers verified this edition is ${usd(median)} a month; the lowest is ${cheapestClean.name} at ${cheapestClean.semaglutide!.price} a month (a promotional rate, read ${longDate(cheapestClean.readOn!)}) and the lowest flat year-round rate is ${edenRow.name} at ${edenRow.semaglutide!.price} a month, while the same molecule sold as brand-name Wegovy or Ozempic runs ${usd(brandSemaMin)}\u2013${usd(brandSemaMax)} a month self-pay (read ${longDate(brandReadOn)})\u2014about ${headlineMultiple}x more, a gap of roughly ${usd(annualGap!)} a year. These are self-pay cash prices, not insurance copays or manufacturer-direct, and compounded medicines are not FDA-approved.`
      : "";

  const shortAnswer =
    sema && tirz && cheapestSema && cheapestTirz
      ? `Our index was last changed on ${longDate(PRICE_DATA_UPDATED)}; ${readScope}. Each row in the table shows the date its price was last read. Listed compounded semaglutide prices run from ${usd(sema.min)} to ${usd(sema.max)} a month across the ${semaCount} providers that publish one, and compounded tirzepatide from ${usd(tirz.min)} to ${usd(tirz.max)} a month across ${tirzCount}. The lowest semaglutide price is ${cheapestSema.name} at ${cheapestSema.semaglutide!.price} a month, and the lowest tirzepatide price is ${cheapestTirz.name} at ${cheapestTirz.tirzepatide!.price} a month. ${planNote} Every price is read on the provider's own site, and the condition attached to it is shown next to it.`
      : "";

  const faqs: { question: string; answer: string }[] = [
    ...(sema && cheapestSema
      ? [{
          question: "How much does compounded semaglutide cost online?",
          answer: `Across the ${semaCount} US telehealth providers in our index that publish a semaglutide price, listed compounded semaglutide runs from ${usd(sema.min)} to ${usd(sema.max)} a month. Our index was last changed on ${longDate(PRICE_DATA_UPDATED)}; ${readScope}. The lowest listing is ${cheapestSema.name} at ${cheapestSema.semaglutide!.price} a month; its condition: ${cheapestSema.semaglutide!.note}. Low headline prices are often tied to a promotion or a plan length, so check the condition next to each price.`,
        }]
      : []),
    ...(tirz && cheapestTirz
      ? [{
          question: "How much does compounded tirzepatide cost online?",
          answer: `Listed compounded tirzepatide runs from ${usd(tirz.min)} to ${usd(tirz.max)} a month across the ${tirzCount} providers we track that publish a tirzepatide price. Our index was last changed on ${longDate(PRICE_DATA_UPDATED)}; ${readScope}. The lowest listing is ${cheapestTirz.name} at ${cheapestTirz.tirzepatide!.price} a month; its condition: ${cheapestTirz.tirzepatide!.note}.`,
        }]
      : []),
    {
      question: "How often do online GLP-1 prices change?",
      answer: `We have logged ${entries.length} verified changes across ${providersChanged} providers since ${longDate(earliest)}: ${kindSummary}. A change is logged when a listed price moves or when its terms change, such as a promotion's end date.`,
    },
    {
      question: "How are these prices verified?",
      answer: `Each figure is read on the provider's own website or taken from a pricing notice the provider sent us, and the condition attached to it (a promotion, a plan length, a prepaid term) is recorded with it. A change is logged only after it is verified. Providers are not all read on the same day: each row shows the date its price was last read, the newest read of any provider was ${longDate(PRICE_INDEX_LATEST_READ)}${oldestRead ? `, and the oldest read still in the table is ${longDate(oldestRead)}` : ""}.${undatedNote}`,
    },
    {
      question: "Can I download or subscribe to this price data?",
      answer: `Yes. The change log is available as an RSS feed at ${HUB}${FEED_PATH} and as a CSV at ${HUB}${CHANGES_CSV_PATH}; the current prices are a CSV at ${HUB}${CURRENT_CSV_PATH}. They contain the same records shown on this page.`,
    },
  ];

  // ── Structured data ──
  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${TRACKER_URL}#dataset`,
    name: "Treatments Hub GLP-1 Price & Trust Index",
    description: `Listed monthly prices for compounded semaglutide and compounded tirzepatide at ${rows.length} US telehealth providers, each with its pricing condition, and a dated log of every verified change with the before and after price. Prices are read on each provider's own website; a change is logged only after it is verified.`,
    url: TRACKER_URL,
    datePublished: PUBLISHED,
    dateModified: PRICE_DATA_UPDATED,
    temporalCoverage: `${earliest}/${PRICE_DATA_UPDATED}`,
    spatialCoverage: "United States",
    creator: { "@type": "Organization", name: "Treatments Hub", url: HUB },
    publisher: { "@type": "Organization", name: "Treatments Hub", url: HUB, logo: { "@type": "ImageObject", url: "https://www.treatmentshub.com/treatmentshub.png" } },
    isAccessibleForFree: true,
    // Search Console (Nov 13, 2026): Dataset needs a license URL, and
    // spatialCoverage must be Text or Place, not Country.
    license: "https://creativecommons.org/licenses/by/4.0/",
    measurementTechnique: "Manual verification of each provider's published price on its own website, with the condition attached to the price",
    variableMeasured: [
      "Compounded semaglutide listed monthly price (USD)",
      "Compounded tirzepatide listed monthly price (USD)",
      "Pricing condition (promotion, plan length, prepaid term)",
      "Price change date, previous price and new price",
      "Provider affiliate-partner status",
      "Observed checkout/funnel transparency practices",
    ],
    keywords: ["GLP-1 price tracker", "semaglutide price", "tirzepatide price", "compounded GLP-1 cost", "telehealth weight loss prices"],
    distribution: [
      { "@type": "DataDownload", name: "GLP-1 price change log (CSV)", encodingFormat: "text/csv", contentUrl: `${HUB}${CHANGES_CSV_PATH}` },
      { "@type": "DataDownload", name: "Current GLP-1 prices by provider (CSV)", encodingFormat: "text/csv", contentUrl: `${HUB}${CURRENT_CSV_PATH}` },
      { "@type": "DataDownload", name: "GLP-1 price change feed (RSS)", encodingFormat: "application/rss+xml", contentUrl: `${HUB}${FEED_PATH}` },
    ],
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: ["https://www.treatmentshub.com/og-default.png"],
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: PRICE_DATA_UPDATED,
    ...pageReviewSchema(TRACKER_PATH),
    author: { "@type": "Organization", name: "Treatments Hub Research Team", url: `${HUB}/weight-loss/about` },
    publisher: { "@type": "Organization", name: "Treatments Hub", url: HUB, logo: { "@type": "ImageObject", url: "https://www.treatmentshub.com/treatmentshub.png" } },
    mainEntityOfPage: { "@type": "WebPage", "@id": TRACKER_URL },
    about: { "@id": `${TRACKER_URL}#dataset` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${HUB}/weight-loss` },
      { "@type": "ListItem", position: 2, name: "GLP-1 Price & Trust Index", item: TRACKER_URL },
    ],
  };

  const ext = "font-semibold text-[#0C4B75] hover:underline";
  const dataLink =
    "inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0C4B75] hover:border-[#0C4B75]/40 hover:bg-[#EEF3F8]";

  return (
    <div className="min-h-screen bg-gray-50">
      {[datasetSchema, articleSchema, faqSchema, breadcrumbSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* ── Hero ── */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1040px] px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs items={[{ label: "Home", href: "/weight-loss" }, { label: "GLP-1 Price & Trust Index" }]} />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3F8] px-3 py-1 text-[12px] font-bold uppercase tracking-wide text-[#0C4B75]">
            <Database className="h-3.5 w-3.5" strokeWidth={2.5} /> Monthly Price &amp; Trust Index &middot; {monthLabel(PRICE_DATA_UPDATED)} edition
          </span>
          <h1 className="mt-3 max-w-[880px] text-[27px] font-extrabold leading-[1.12] text-[#191919] sm:text-[38px]">
            The GLP-1 Price &amp; Trust Index: from {cheapestClean?.semaglutide!.price ?? usd(sema!.min)} compounded to {brandSemaMax !== null ? usd(brandSemaMax) : usd(brandMax!)} a month for brand-name
          </h1>
          <p className="mt-3 max-w-[760px] text-[16px] leading-relaxed text-gray-500">
            An independent, dated index of what US telehealth providers charge for compounded GLP-1s, ranked by true cost,
            with the trust terms that sit behind each price. Every figure is read on the provider&rsquo;s own site and
            stamped with the date. These are self-pay cash prices, not insurance copays or manufacturer-direct. Compounded
            medicines are not FDA-approved.
          </p>
          <LastUpdated date={PRICE_DATA_UPDATED} className="mt-4" />
          <p className={`mt-1.5 text-[12.5px] leading-[1.45] text-gray-500 ${hasLoggedReview ? "sm:hidden" : ""}`}>
            Written by{" "}
            <Link href="/weight-loss/about" className="font-medium text-gray-600 hover:text-[#0C4B75] hover:underline">Treatments Hub Research Team</Link>
          </p>
          <MedicalReviewBar path={TRACKER_PATH} className="mt-4 max-w-[760px]" />
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={CURRENT_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Download the data (CSV)</a>
            <a href={CHANGES_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Change log (CSV)</a>
            <a href={FEED_PATH} className={dataLink}><Rss className="h-4 w-4" strokeWidth={2.25} />RSS feed</a>
            <Link href={HOW_WE_VERIFY_PATH} className={dataLink}><ShieldCheck className="h-4 w-4" strokeWidth={2.25} />How we verify prices</Link>
          </div>
          {/* data-chat-teaser-avoid: on phones the chat helper holds its teaser bubble back while this
              disclosure is where the bubble would sit (see chat-helper.tsx). The right padding on phones
              keeps the text out of the column the round chat launcher floats in, at any scroll position. */}
          <div data-chat-teaser-avoid className="pr-16 sm:pr-0">
            <TrustDisclosure disclaimerHref="/weight-loss/disclaimer" />
          </div>
          {/* Contextual press-release line: this tracker's launch release was
              syndicated via GlobeNewswire. Honest "appeared on" wording, plain
              nofollow text links, no outlet logos, no schema. */}
          <p className="mt-4 max-w-[760px] pr-16 sm:pr-0 text-[12.5px] leading-relaxed text-gray-400">
            This tracker was distributed via GlobeNewswire in December 2026 and appeared on the press-release feeds of{" "}
            {PRESS_PLACEMENTS.map((p, i) => (
              <span key={p.name}>
                <a href={p.href} target="_blank" rel="nofollow noopener noreferrer" className="text-gray-500 hover:underline">
                  {p.name}
                </a>
                {i < PRESS_PLACEMENTS.length - 1 && <span aria-hidden className="text-gray-300">{" \u00B7 "}</span>}
              </span>
            ))}
            . These are syndicated press-release placements, not editorial coverage or endorsements.
          </p>
          {/* Monochrome press-logo credibility strip - same honest pattern as the
              homepage press bar (grayscale wordmarks, nofollow links to each live
              placement, "appeared on" wording). Not editorial coverage; no schema. */}
          <div className="mt-6 border-t border-gray-100 pt-6">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-gray-400">Distributed via GlobeNewswire &middot; appeared on</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-4">
              {PRESS_LOGOS.map((p) => (
                <a key={p.src} href={p.href} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center opacity-55 grayscale transition-opacity duration-200 hover:opacity-100">
                  <Image src={p.src} {...imgDims(p.src)} alt={p.alt} className={`w-auto object-contain ${p.h ? "" : "h-[26px]"}`} style={p.h ? { height: `${p.h}px` } : undefined} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1040px] px-4 py-10 text-[16px] leading-[1.75] text-gray-800 sm:px-6">
        {/* ── Citable headline stat (the unmissable top-of-page answer) ── */}
        {indexSentence && (
          <section className="qa mb-10" aria-labelledby="index-headline">
            <div className="rounded-2xl border border-[#0C4B75]/20 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0C4B75]">The short answer</p>
              {/* Concise headline line (not the whole quotable sentence; that lives
                  in the For-media block). Built from the same min/max variables. */}
              <h2 id="index-headline" className="mt-2 text-[17px] font-bold leading-snug text-[#191919] sm:text-[18px]">
                From {cheapestClean.semaglutide!.price} compounded to {usd(brandSemaMax!)} a month for brand-name
              </h2>
              {/* Three scannable bullets, each bound to the derived variables. */}
              <ul className="mt-4 space-y-2 text-[14px] leading-relaxed text-gray-500">
                <li className="flex gap-2">
                  <span aria-hidden className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-[#0C4B75]/50" />
                  <span>
                    Median compounded semaglutide <strong className="text-[#0C4B75]">{usd(median!)}/mo</strong> &mdash;{" "}
                    {cleanSemaRows.length} providers verified this edition ({longDate(PRICE_DATA_UPDATED)})
                  </span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-[#0C4B75]/50" />
                  <span>
                    Cheapest <strong className="text-[#0C4B75]">{cheapestClean.name} {cheapestClean.semaglutide!.price}/mo</strong>{" "}
                    (promo, read {longDate(cheapestClean.readOn!)}) &middot; lowest flat year-round{" "}
                    <strong className="text-[#0C4B75]">{edenRow!.name} {edenRow!.semaglutide!.price}/mo</strong>
                  </span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-[#0C4B75]/50" />
                  <span>
                    Brand Wegovy/Ozempic self-pay <strong className="text-[#0C4B75]">{usd(brandSemaMin!)}&ndash;{usd(brandSemaMax!)}/mo</strong>{" "}
                    &mdash; ~{headlineMultiple}&times; more (~{usd(annualGap!)}/yr)
                  </span>
                </li>
              </ul>
              {/* Stat strip: the four extractable numbers, each derived above. */}
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-100 pt-6 sm:grid-cols-4">
                {[
                  median !== null ? { k: usd(median), v: "Median compounded semaglutide, per month" } : null,
                  cheapestClean ? { k: cheapestClean.semaglutide!.price, v: `Cheapest, true cost (${cheapestClean.name}, promo)` } : null,
                  brandSemaMin !== null && brandSemaMax !== null ? { k: `${usd(brandSemaMin)}\u2013${usd(brandSemaMax)}`, v: "Brand Wegovy / Ozempic self-pay, per month" } : null,
                  headlineMultiple !== null ? { k: `~${headlineMultiple}x`, v: `Brand vs compounded gap (~${usd(annualGap!)}/yr)` } : null,
                ].filter((x): x is { k: string; v: string } => x !== null).map((s) => (
                  <div key={s.v}>
                    <dt className="text-[20px] font-bold leading-none text-[#0C4B75] [font-variant-numeric:tabular-nums] sm:text-[22px]">{s.k}</dt>
                    <dd className="mt-1.5 text-[12.5px] leading-snug text-gray-500">{s.v}</dd>
                  </div>
                ))}
              </dl>
              {/* Disclaimer moved to a small footnote (was folded into the hero sentence). */}
              <p className="mt-4 text-[12px] leading-relaxed text-gray-400">
                Self-pay cash prices, not insurance copays or manufacturer-direct. Compounded medicines are not FDA-approved.
              </p>
            </div>
          </section>
        )}

        {/* ── Derived bar chart: same molecule, three prices ── */}
        {brandSemaMax !== null && cheapestClean && edenRow && (
          <section className="mb-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm" aria-labelledby="chart">
            <h2 id="chart" className="mb-1 text-[18px] font-bold text-[#191919]">The same molecule, three prices a month</h2>
            <p className="mb-2 text-[13px] text-gray-500">Compounded semaglutide against brand-name Wegovy self-pay, all read December 2026.</p>
            <PriceBars
              brand={brandSemaMax}
              brandLabel="Brand Wegovy"
              flat={edenRow.semaValue ?? 99}
              flatLabel={`${edenRow.name} flat`}
              low={cheapestClean.semaValue!}
              lowLabel={`${cheapestClean.name} promo`}
              alt={`Monthly self-pay cost of semaglutide: brand Wegovy ${usd(brandSemaMax)}, ${edenRow.name} flat compounded ${usd(edenRow.semaValue ?? 99)}, and ${cheapestClean.name} promotional compounded ${usd(cheapestClean.semaValue!)}, all read December 2026.`}
            />
          </section>
        )}

        {/* ── Trap of the month ── */}
        {trap && (
          <section className="mb-12 rounded-2xl border border-amber-200 bg-amber-50/50 p-6" aria-labelledby="trap">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-amber-700">Trap of the month</p>
            <h2 id="trap" className="mt-1 text-[18px] font-bold text-[#191919]">A low headline price can hide a yearly fee</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-gray-700">
              <Link href={trap.href} className={ext}>{trap.provider}</Link> lists compounded semaglutide at{" "}
              <strong className="text-[#191919]">{trap.headline}/month</strong>, one of the lowest headline prices in the index. But it
              also requires a <strong className="text-[#191919]">{usd(trap.addon)}/year membership</strong>, billed annually. Spread across
              12 months that adds about {usd(Math.round((trap.addon / 12) * 100) / 100)} a month, so the true monthly cost is closer to{" "}
              <strong className="text-amber-800">{usd(Math.round(trap.effective))}</strong>. The table below folds required add-ons like this
              into every provider&rsquo;s &ldquo;true monthly&rdquo; figure, so you compare like with like.
            </p>
          </section>
        )}

        {/* ── Ranked true-cost + trust table ── */}
        <section className="mb-12" aria-labelledby="true-cost">
          <div className="mb-2 flex items-center gap-2">
            <ListOrdered className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="true-cost" className="text-[22px] font-bold text-[#191919]">Ranked by true monthly cost, with the trust terms</h2>
          </div>
          <p className="mb-4 max-w-[820px] text-[14px] leading-relaxed text-gray-600">
            Default order is the true 12-month cost: the listed rate plus any required add-on (such as a yearly membership),
            lowest first. Filter by molecule or terms, or re-sort. Each row links to that provider&rsquo;s full review, and
            expands to show the trust terms we could verify (cancellation, refund, pharmacy, membership fee, billing cycle,
            FDA status). Rows read before this edition are marked and are kept out of the median and the &ldquo;cheapest&rdquo; pick.
          </p>
          {/* Reconciles the sitewide FTC banner ("may affect the order and placement of
              listings") with this Index's rule. The banner covers the site's editorially
              ordered listings; this table is ordered by verified true cost only. */}
          <p className="mb-4 rounded-xl border border-[#0C4B75]/20 bg-[#EEF3F8] px-4 py-3 text-[13.5px] leading-relaxed text-gray-700">
            <strong className="text-[#191919]">A note on the disclosure above.</strong> The sitewide notice covers our
            editorially ordered listings. This Index is ordered strictly by verified true cost, and a provider&rsquo;s partner
            status or commission never changes that order.
          </p>
          <Glp1IndexTable rows={indexTableRows} />
        </section>

        {/* ── What changed this edition (quotable) ── */}
        <section className="mb-12" aria-labelledby="edition-changes">
          <div className="mb-2 flex items-center gap-2">
            <History className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="edition-changes" className="text-[22px] font-bold text-[#191919]">What changed this edition</h2>
          </div>
          {editionEntries.length > 0 ? (
            <>
              <p className="mb-4 text-[14px] leading-relaxed text-gray-600">
                Logged {longDate(editionDate)}: {editionList}. We log a change only after we verify it, with the figure before
                and after; we do not claim a general trend or that prices are falling. The full dated log is further down.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                  <caption className="sr-only">Providers whose listing changed in this edition, with the before and after and what changed</caption>
                  <thead className="bg-gray-50/80 text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">
                    <tr>
                      <th scope="col" className="px-4 py-3">Provider</th>
                      <th scope="col" className="px-4 py-3">Was</th>
                      <th scope="col" className="px-4 py-3">Now</th>
                      <th scope="col" className="px-4 py-3">What changed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editionEntries.map((e) => {
                      const kind = changeKind(e);
                      const mv = e.moves ?? [];
                      const was = mv.length ? mv.map((m) => (m.from === null ? `${DRUG_LABEL[m.drug]}: not listed` : `${DRUG_LABEL[m.drug]} ${usd(m.from)}`)).join("; ") : "Terms only";
                      const now = mv.length ? mv.map((m) => `${DRUG_LABEL[m.drug]} ${usd(m.to)}`).join("; ") : "See note";
                      const what = kind === "listing" ? "Listing changed (not like-for-like)" : kind === "new" ? "Newly listed" : kind === "terms" ? "Terms / membership change" : CHANGE_KIND_LABEL[kind];
                      return (
                        <tr key={changeId(e)} className="border-t border-gray-100 align-top">
                          <th scope="row" className="px-4 py-3 font-normal">
                            <Link href={`#${changeId(e)}`} className="font-bold text-[#191919] hover:text-[#0C4B75]">{name(e.providerId)}</Link>
                          </th>
                          <td className="px-4 py-3 text-[13px] leading-snug text-gray-600 [font-variant-numeric:tabular-nums]">{was}</td>
                          <td className="px-4 py-3 text-[13px] font-semibold leading-snug text-[#191919] [font-variant-numeric:tabular-nums]">{now}</td>
                          <td className="px-4 py-3 text-[13px] leading-snug text-gray-600">{what}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="rounded-2xl border border-gray-200 bg-white p-6 text-[14px] leading-relaxed text-gray-600">
              No verified price moved in this edition. The story this month is stability and the traps that stay the same:
              low headline rates tied to annual plans, yearly membership fees, and per-4-week (not per-month) billing. See the
              trap above and each row&rsquo;s conditions.
            </p>
          )}
        </section>

        {/* ── Independence / trust rule ── */}
        <section className="mb-12 rounded-2xl border border-gray-200 bg-white p-6" aria-labelledby="independence">
          <div className="mb-2 flex items-center gap-2">
            <BadgeCheck className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="independence" className="text-[20px] font-bold text-[#191919]">How this index stays independent</h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-gray-600">
            <li><strong className="text-[#191919]">Order is by cost and trust only.</strong> A commercial partnership or affiliate commission never moves a provider up or down this table, and a non-partner row carries no affiliate link at all.</li>
            <li><strong className="text-[#191919]">We do not hide a bad fact for a paying provider.</strong> An FDA letter, a BBB matter or a strict refund rule is reported for partners and non-partners alike (for example, altRx is <strong className="text-[#191919]">not</strong> a partner of ours, yet we state its FDA warning letter and &ldquo;all payments final&rdquo; policy plainly).</li>
            <li><strong className="text-[#191919]">We don&rsquo;t sell the drugs.</strong> Treatments Hub is a comparison publisher, not a pharmacy or prescriber, so we have no reason to favour a high or a low number.</li>
          </ul>
        </section>

        {/* ── Premium inline price-drop alert (no popup, posts to /api/newsletter) ── */}
        <section className="mb-12 overflow-hidden rounded-2xl border border-[#0C4B75]/25 bg-gradient-to-br from-[#0C4B75] to-[#093a5b] p-6 text-white shadow-sm sm:p-8" aria-labelledby="alert-heading">
          <div className="sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="max-w-[520px]">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide">
                <Rss className="h-3.5 w-3.5" strokeWidth={2.5} /> Price-drop alerts
              </p>
              <p id="alert-heading" className="mt-3 text-[20px] font-extrabold leading-tight sm:text-[23px]">
                Get an alert when GLP-1 prices drop &mdash; we track it so you don&rsquo;t have to.
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-white/80">
                One short email when a verified price changes in this index. No spam, no popups. Unsubscribe any time.
              </p>
            </div>
            <form action="/api/newsletter" method="post" className="mt-5 flex w-full max-w-[380px] flex-col gap-2 sm:mt-0">
              <label htmlFor="index-alert-email" className="sr-only">Email address</label>
              <input id="index-alert-email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder="you@example.com" className="min-h-[46px] w-full rounded-lg border border-white/30 bg-white px-3 text-[16px] text-[#191919] focus:outline-none focus:ring-2 focus:ring-white/60" />
              <input type="hidden" name="source" value="glp1-index-price-alert" />
              <button type="submit" className="min-h-[46px] rounded-lg bg-white px-5 text-[15px] font-bold text-[#0C4B75] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white/60">Notify me of price drops</button>
              <p className="text-[11.5px] leading-snug text-white/70">We use your email only for these alerts and never sell it. Alerts are information, not medical advice or an endorsement.</p>
            </form>
          </div>
        </section>

        {/* ── Short answer (deeper, existing) ── */}
        {shortAnswer && (
          <div className="mb-10 flex items-start gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" strokeWidth={2} />
            <div className="text-[16px] leading-[1.75] sm:text-[15px] text-gray-600">
              <h2 className="mb-2 text-[18px] font-bold text-[#191919]">How much do online GLP-1s cost right now?</h2>
              <p>{shortAnswer}</p>
            </div>
          </div>
        )}

        {/* ── Part 2: Brand-name vs compounded ── */}
        {brandMin !== null && brandMax !== null && compLow !== null && (
          <section className="mb-12" aria-labelledby="brand-vs-compounded">
            <div className="mb-2 flex items-center gap-2">
              <Scale className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
              <h2 id="brand-vs-compounded" className="text-[22px] font-bold text-[#191919]">Brand-name vs compounded</h2>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-[16px] leading-relaxed text-gray-700 sm:text-[15px]">
                Brand-name self-pay runs <strong className="text-[#191919]">{usd(brandMin)}–{usd(brandMax)}/mo</strong> at the
                telehealth providers we read, while the cheapest compounded option in our index is{" "}
                <strong className="text-emerald-700">{usd(compLow)}/mo</strong> — roughly{" "}
                <strong className="text-[#191919]">{multLow}× to {multHigh}× less</strong>.
              </p>
              {/* The hero range ({usd(brandSemaMin)}–{usd(brandSemaMax)}) is semaglutide brands only;
                  this one spans every brand GLP-1 we read, so the two are not a contradiction. */}
              <p className="mt-2 text-[13px] leading-relaxed text-gray-500">
                This {usd(brandMin)}–{usd(brandMax)} range spans all brand-name GLP-1s we read, including tirzepatide
                (Zepbound), so it is wider than the {usd(brandSemaMin!)}–{usd(brandSemaMax!)} semaglutide-only range (Wegovy
                and Ozempic) shown at the top of the page.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
                  <caption className="sr-only">Brand-name self-pay list prices against the compounded range, by molecule</caption>
                  <thead className="text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400">
                    <tr className="border-b border-gray-200">
                      <th scope="col" className="py-2 pr-4">Brand (ingredient)</th>
                      <th scope="col" className="py-2 pr-4">Brand self-pay, read on the date shown</th>
                      <th scope="col" className="py-2">Compounded in our index</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BRAND_SHELF.map((b) => {
                      const figs = [...(b.figures ?? [])].sort((a, c) => a.price - c.price);
                      const cr = compRangeFor(b.ingredient);
                      return (
                        <tr key={b.drug} className="border-b border-gray-100 align-top last:border-0">
                          <td className="py-3 pr-4">
                            <span className="font-bold text-[#191919]">{b.drug}</span>
                            <span className="ml-1 text-[12.5px] text-gray-500">({b.ingredient})</span>
                          </td>
                          <td className="py-3 pr-4 text-[13px] leading-snug text-gray-600 [font-variant-numeric:tabular-nums]">
                            {figs.length
                              ? figs.map((f, i) => (
                                  <span key={f.provider}>
                                    {i > 0 && " – "}
                                    <strong className="text-[#191919]">{usd(f.price)}</strong> ({f.provider}, read {longDate(f.readOn)})
                                  </span>
                                ))
                              : "—"}
                          </td>
                          <td className="py-3 text-[13px] leading-snug text-emerald-700 [font-variant-numeric:tabular-nums]">
                            {cr ? <>{usd(cr.min)}–{usd(cr.max)}/mo</> : "—"}
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="border-t border-gray-100 align-top">
                      <td className="py-3 pr-4 font-bold text-[#191919]">{MANUFACTURER_DIRECT.label}</td>
                      <td className="py-3 pr-4 text-[13px] italic leading-snug text-gray-400" colSpan={2}>{MANUFACTURER_DIRECT.note}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[12.5px] leading-snug text-gray-500">
                These are the self-pay list prices telehealth providers show for the brand products; they are each
                provider&rsquo;s listed price, read on the date shown, not a manufacturer quote. Compounded medicines are not
                FDA-approved. We do not repeat providers&rsquo; efficacy claims. The compounded figures are the live range from
                the table below. Brand-name list prices are also shown on our{" "}
                <Link href="/weight-loss/glp1-weight-loss-statistics" className={ext}>price index and statistics</Link> page.
              </p>
            </div>
          </section>
        )}

        {/* ── Current prices ── */}
        <section className="mb-12" aria-labelledby="current-prices">
          <div className="mb-2 flex items-center gap-2">
            <Table2 className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="current-prices" className="text-[22px] font-bold text-[#191919]">Current GLP-1 prices by provider</h2>
          </div>
          <p className="mb-5 text-[14px] text-gray-500">
            {/* Compounded statement (Dec 6, 2026). True of every row today: no row lists a brand-name product
                (brand list prices live on the statistics page), every per-medication price is a compounded
                product (DirectMeds' sublingual semaglutide included: its weight-loss page says the prescription
                "is compounded at a certified U.S. pharmacy" and that compounded medications are not FDA-approved,
                read Dec 6, 2026), and the "Plans" rows (Medvi, TrimRx) are starting prices the provider does not
                tie to one medication. Reword this sentence before adding a brand-name row to PRICE_INDEX. */}
            Listed monthly price for compounded medication. The semaglutide and tirzepatide prices in this table are for compounded versions of those medicines, and compounded medicines are not FDA-approved; a row that shows a single &ldquo;Plans&rdquo; price is a starting price the provider does not tie to one medication. This table follows the index order and lists every row in full; for a cost ranking with 3/6/12-month totals and the trust terms, see the ranked true-cost table near the top. Providers are not all read on the same day: each row shows the date its price was last read (&ldquo;Price read&rdquo;). The newest read is {longDate(PRICE_INDEX_LATEST_READ)}{oldestRead && oldestRead !== PRICE_INDEX_LATEST_READ ? <> and the oldest is {longDate(oldestRead)}</> : null}.{rows.some((r) => !verifiedThisEdition(r)) && <> A row marked &ldquo;older read&rdquo; was read before this edition ({longDate(EDITION_SINCE)}) and its price may have changed since.</>}{undatedNote}
          </p>
          <div className="relative hidden overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm md:block">
            <table className="w-full min-w-[760px] border-collapse text-left text-[14px]">
              <caption className="sr-only">Current compounded semaglutide and tirzepatide prices by provider</caption>
              <thead className="bg-gray-50/80 text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Provider</th>
                  <th scope="col" className="px-4 py-3">Our relationship</th>
                  <th scope="col" className="px-4 py-3">Semaglutide</th>
                  <th scope="col" className="px-4 py-3">Tirzepatide</th>
                  <th scope="col" className="px-4 py-3">Commitment</th>
                  <th scope="col" className="whitespace-nowrap px-4 py-3">Price read</th>
                  <th scope="col" className="px-4 py-3">Last change</th>
                  <th scope="col" className="px-4 py-3"><span className="sr-only">Link</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const p = byId.get(r.providerId)!;
                  const last = entries.find((e) => e.providerId === r.providerId);
                  return (
                    <tr key={r.providerId} className="border-t border-gray-100 align-top">
                      <th scope="row" className="px-4 py-4 font-normal">
                        <Link href={`/weight-loss/reviews/${p.id}`} className="text-[15px] font-bold text-[#191919] hover:text-[#0C4B75]">{p.name}</Link>
                        <p className="mt-0.5 max-w-[220px] text-[12.5px] leading-snug text-gray-500">{r.edge}</p>
                      </th>
                      <td className="px-4 py-4"><PartnerBadge partner={isPartner(r.providerId)} /></td>
                      {r.planValue !== null ? (
                        <td colSpan={2} className="px-4 py-4">
                          <span className="text-[12px] font-semibold text-gray-500">Plans </span>
                          <span className="text-[18px] font-extrabold text-[#191919] [font-variant-numeric:tabular-nums]">{r.plan!.price}</span>
                          <span className="ml-0.5 text-[12px] font-semibold text-gray-400">/mo</span>
                          <NoteDisclosure note={`${r.plan!.note}; no separate price per medication published`} className="max-w-[420px]" />
                        </td>
                      ) : [r.semaglutide, r.tirzepatide].map((c, i) => (
                        <td key={i} className="px-4 py-4">
                          {c ? (
                            <>
                              <span className="text-[18px] font-extrabold text-[#191919] [font-variant-numeric:tabular-nums]">{c.price}</span>
                              <span className="ml-0.5 text-[12px] font-semibold text-gray-400">/mo</span>
                              <NoteDisclosure note={c.note} className="max-w-[230px]" />
                            </>
                          ) : (
                            <span className="text-[13px] text-gray-400">Not offered</span>
                          )}
                        </td>
                      ))}
                      <td className="max-w-[200px] px-4 py-4"><NoteDisclosure note={r.commitment} /></td>
                      <td className="px-4 py-4 text-[13px] leading-snug text-gray-600">
                        {r.readOn ? (
                          <time dateTime={r.readOn} className={`whitespace-nowrap ${!verifiedThisEdition(r) ? "font-semibold text-amber-800" : ""}`}>{shortDate(r.readOn)}</time>
                        ) : (
                          <span className="font-semibold text-amber-800">On or before {shortDate(PRICE_INDEX_VERIFIED)}</span>
                        )}
                        {!verifiedThisEdition(r) && <span className="mt-1 block w-fit whitespace-nowrap rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">Older read</span>}
                      </td>
                      <td className="px-4 py-4 text-[13px] text-gray-600">
                        {last ? <a href={`#${changeId(last)}`} className="hover:text-[#0C4B75] hover:underline">{shortDate(last.date)}</a> : <span className="text-gray-400">None logged</span>}
                      </td>
                      <td className="px-4 py-4">
                        {isPartner(r.providerId) ? (
                          <ProviderCta href={p.affiliateUrl} providerName={p.name} providerSlug={p.id} pageType="listing" sourceFlow="main_comparison" placement="table" className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[#0C4B75] hover:underline">
                            Check price <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </ProviderCta>
                        ) : (
                          <span className="whitespace-nowrap text-[13px] text-gray-400">No affiliate link</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* Mobile: one self-labelled card per provider */}
          <ul className="space-y-3 md:hidden">
            {rows.map((r) => {
              const p = byId.get(r.providerId)!;
              const last = entries.find((e) => e.providerId === r.providerId);
              return (
                <li key={r.providerId} className="rounded-xl border border-gray-200 bg-white p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <Link href={`/weight-loss/reviews/${p.id}`} className="text-[16px] font-bold text-[#191919]">{p.name}</Link>
                    {isPartner(r.providerId) ? (
                      <ProviderCta href={p.affiliateUrl} providerName={p.name} providerSlug={p.id} pageType="listing" sourceFlow="main_comparison" placement="table" className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#0C4B75]">
                        Check price <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </ProviderCta>
                    ) : (
                      <span className="shrink-0 text-[13px] text-gray-400">No affiliate link</span>
                    )}
                  </div>
                  <div className="mt-1"><PartnerBadge partner={isPartner(r.providerId)} /></div>
                  <p className="mt-1 text-[12.5px] leading-snug text-gray-500">{r.edge}</p>
                  <dl className="mt-3 grid grid-cols-2 gap-3">
                    {(r.planValue !== null ? ([["Plans", r.plan!]] as const) : ([["Semaglutide", r.semaglutide], ["Tirzepatide", r.tirzepatide]] as const)).map(([label, c]) => (
                      <div key={label}>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">{label}</dt>
                        <dd>
                          {c ? (
                            <>
                              <span className="text-[18px] font-extrabold text-[#191919] [font-variant-numeric:tabular-nums]">{c.price}</span>
                              <span className="ml-0.5 text-[12px] font-semibold text-gray-400">/mo</span>
                              <NoteDisclosure note={c.note} />
                            </>
                          ) : (
                            <span className="text-[13px] text-gray-400">Not offered</span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 border-t border-gray-100 pt-2 text-[12.5px] leading-snug text-gray-600">
                    <span className="font-semibold text-gray-700">Price read</span>{" "}
                    {r.readOn ? (
                      <time dateTime={r.readOn} className={!verifiedThisEdition(r) ? "font-semibold text-amber-800" : ""}>{shortDate(r.readOn)}</time>
                    ) : (
                      <span className="font-semibold text-amber-800">on or before {shortDate(PRICE_INDEX_VERIFIED)}</span>
                    )}
                    {!verifiedThisEdition(r) && <span className="ml-1.5 rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">Older read</span>}
                  </p>
                  <NoteDisclosure note={r.commitment} className="border-t border-gray-100 pt-2" />
                  {last && (
                    <p className="mt-1 text-[12.5px] leading-snug text-gray-600">
                      Last change <a href={`#${changeId(last)}`} className="font-semibold text-[#0C4B75]">{shortDate(last.date)}</a>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-4 rounded-xl border border-gray-200 bg-gray-50/60 p-4 text-[13px] leading-relaxed text-gray-600">
            <strong className="text-[#191919]">How providers are listed:</strong> we include US telehealth providers that
            publish a compounded GLP-1 price we can read and date on their own site, partner or not. Rows marked
            &ldquo;Partner&rdquo; may earn us a commission if you sign up through our link; rows marked &ldquo;Not a
            partner&rdquo; earn us nothing. Neither affects a provider&rsquo;s place in this table or the price shown — the
            prices are read from each provider&rsquo;s own site and ordered as the index records them. Of the {rows.length}{" "}
            providers listed, {partnerCount} are partners and {nonPartnerCount} are not.
          </p>
          <p className="mt-3 text-[13px] text-gray-500">
            Choosing on more than price? See the <Link href="/weight-loss/cheapest-glp1" className={ext}>cheapest GLP-1 comparison</Link>.
          </p>
          <p className="mt-3">
            <Link
              href="/weight-loss/glp1-cost-calculator"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0C4B75]/30 bg-[#EEF3F8] px-4 py-2 text-[14px] font-semibold text-[#0C4B75] hover:border-[#0C4B75]/60"
            >
              Total any of these prices over a year <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          </p>
        </section>

        {/* ── Part 3: Transparency scorecard ── */}
        <section className="mb-12" aria-labelledby="transparency">
          <div className="mb-2 flex items-center gap-2">
            <ClipboardList className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="transparency" className="text-[22px] font-bold text-[#191919]">Transparency scorecard</h2>
          </div>
          <p className="mb-2 text-[14px] leading-relaxed text-gray-600">
            These are observed business practices, not a quality or safety rating. Some are common and legitimate; we show
            them so you can compare on the same terms. We flag a practice only where we have observed it first-hand (a dated
            screenshot or our own capture); anything we have not walked through ourselves reads &ldquo;Not yet
            assessed.&rdquo; The two funnel checks (pre-checked consent, auto-renew clarity) need a sign-up walk-through, so
            they stay &ldquo;Not yet assessed&rdquo; for every provider except the ones whose funnel we have captured.
          </p>
          <p className="mb-2 text-[14px] leading-relaxed text-gray-600">
            The scorecard lists all {rows.length} providers in the index. Of these, {scorecardAssessedCount} have at least one
            practice assessed first-hand; the remaining {scorecardUnassessedCount}, including Pentides, are not yet assessed and
            read &ldquo;Not yet assessed&rdquo; across the row.
          </p>
          <ol className="mb-5 grid gap-x-6 gap-y-1 text-[12.5px] text-gray-500 sm:grid-cols-2">
            {SCORECARD_CRITERIA.map((c, i) => (
              <li key={c.key}><span className="font-semibold text-gray-700">{i + 1}.</span> {c.label} <span className="text-gray-400">[{c.obs === "H" ? "homepage" : "funnel"}]</span></li>
            ))}
          </ol>
          {/* At a glance: the self-labelled, dated grid (providers × 8 practices). */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">
              <caption className="sr-only">Observed transparency practices by provider; Yes, No or not yet assessed (—)</caption>
              <thead className="bg-gray-50/80 text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Provider · last reviewed</th>
                  {SCORECARD_CRITERIA.map((c, i) => (
                    <th key={c.key} scope="col" className="px-2 py-3 text-center" title={`${c.label} — ${c.tip}`}>{i + 1}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const sc = scorecardFor(r.providerId);
                  if (!sc) return null;
                  const reviewed = sc.funnelReviewedOn
                    ? `funnel ${shortDate(sc.funnelReviewedOn)}`
                    : `homepage ${shortDate(sc.homepageReadOn)}`;
                  return (
                    <tr key={r.providerId} className="border-t border-gray-100">
                      <th scope="row" className="px-4 py-3 font-normal">
                        <Link href={`/weight-loss/reviews/${r.providerId}`} className="font-bold text-[#191919] hover:text-[#0C4B75]">{r.name}</Link>
                        <span className="mt-0.5 block whitespace-nowrap text-[11px] text-gray-400">{reviewed}</span>
                      </th>
                      {SCORECARD_CRITERIA.map((c) => {
                        const state = sc.criteria[c.key];
                        const note = sc.evidence?.[c.key]?.note;
                        return (
                          <td key={c.key} className="px-2 py-3 text-center">
                            <span className={`inline-block min-w-[2.2rem] rounded-full px-2 py-0.5 text-[11px] font-bold ${FLAG_PILL[state]}`} title={note ?? "Not yet assessed first-hand."}>{FLAG_GLYPH[state]}</span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[12px] text-gray-400">Yes / No = observed first-hand on the date shown; — = not yet assessed first-hand. Business practices only, not a medical or efficacy judgement.</p>
          {/* Per-provider detail: the flags with their dated evidence. */}
          <div className="mt-5 space-y-2">
            {rows.map((r) => {
              const sc = scorecardFor(r.providerId);
              if (!sc) return null;
              const assessed = assessedCount(sc);
              return (
                <details key={r.providerId} className="group rounded-xl border border-gray-200 bg-white">
                  <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-[14px] font-bold text-[#191919] [&::-webkit-details-marker]:hidden">
                    <span>{r.name}</span>
                    <span className="text-[12px] font-medium text-gray-500">{assessed} of {SCORECARD_CRITERIA.length} practices assessed · Transparency ▸</span>
                  </summary>
                  <div className="border-t border-gray-100 px-4 py-3">
                    <p className="mb-2 text-[12px] text-gray-500">
                      {sc.funnelReviewedOn ? <>Funnel last reviewed {longDate(sc.funnelReviewedOn)} · </> : null}
                      Homepage last read {longDate(sc.homepageReadOn)}
                    </p>
                    <div className="divide-y divide-gray-100">
                      {SCORECARD_CRITERIA.map((c) => (
                        <FlagRow key={c.key} flagKey={c} state={sc.criteria[c.key]} note={sc.evidence?.[c.key]?.note} />
                      ))}
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </section>

        {/* ── Price history ── */}
        {historyProviders.length > 0 && (
          <section className="mb-12" aria-labelledby="price-history">
            <div className="mb-2 flex items-center gap-2">
              <LineChart className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
              <h2 id="price-history" className="text-[22px] font-bold text-[#191919]">Price history by provider</h2>
            </div>
            <p className="mb-5 text-[14px] text-gray-500">Each listed monthly price we have recorded, oldest to newest, for providers whose price has moved since {monthLabel(earliest)}.</p>
            {trend && <MarketTrendChart series={trend} providerCountNow={semaNow.size} saleNote={saleNote} />}
            <div className="grid gap-4 sm:grid-cols-2">
              {historyProviders.map((id) => (
                <div key={id} className="rounded-xl border border-gray-200 bg-white p-5">
                  <h3 className="text-[16px] font-bold text-[#191919]">
                    <Link href={`/weight-loss/reviews/${id}`} className="hover:text-[#0C4B75] hover:underline">{name(id)}</Link>
                  </h3>
                  <dl className="mt-3 space-y-3">
                    {[...history.get(id)!.entries()].map(([drug, series]) => (
                      <div key={drug}>
                        <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-gray-400">{DRUG_LABEL[drug]}</dt>
                        <dd className="mt-1">
                          <PriceSparkline points={series} startIso={earliest} endIso={PRICE_DATA_UPDATED} title={`${name(id)} ${DRUG_LABEL[drug]}`} id={`sp-${id}-${drug}`} />
                        </dd>
                        <dd className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[14px] text-gray-700 [font-variant-numeric:tabular-nums]">
                          {series.map((pt, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5">
                              {i > 0 && <span className="text-gray-300">→</span>}
                              <span>
                                <strong className="text-[#191919]">{usd(pt.price)}</strong>
                                <span className="ml-1 text-[12px] text-gray-500">{pt.date ? shortDate(pt.date) : "before"}</span>
                              </span>
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Change log ── */}
        <section className="mb-12" aria-labelledby="change-log">
          <div className="mb-5 flex items-center gap-2">
            <History className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="change-log" className="text-[22px] font-bold text-[#191919]">Every logged change, newest first</h2>
          </div>
          <ol className="relative space-y-4 border-l-2 border-gray-200 pl-6">
            {entries.map((e) => {
              const p = byId.get(e.providerId);
              const kind = changeKind(e);
              return (
                <li key={changeId(e)} id={changeId(e)} className="relative scroll-mt-24 rounded-xl border border-gray-200 bg-white p-5">
                  <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-white bg-[#0C4B75]" />
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[15px] font-bold text-[#191919]">
                        {p ? <Link href={`/weight-loss/reviews/${p.id}`} className="hover:text-[#0C4B75] hover:underline">{p.name}</Link> : e.providerId}
                      </h3>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${KIND_STYLE[kind]}`}>{CHANGE_KIND_LABEL[kind]}</span>
                    </div>
                    <time dateTime={e.date} className="text-[13px] font-semibold text-gray-500">{longDate(e.date)}</time>
                  </div>
                  {e.moves && e.moves.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {e.moves.map((m) => <MoveChip key={m.drug} m={m} />)}
                    </div>
                  )}
                  <p className="mt-3 text-[16px] leading-relaxed sm:text-[14.5px] text-gray-700">{e.change}</p>
                  {e.source && <p className="mt-2 text-[12.5px] text-gray-500">Source: {e.source}</p>}
                </li>
              );
            })}
          </ol>
        </section>

        {/* ── Use the data ── */}
        <section className="mb-12 rounded-2xl border border-gray-200 bg-white p-6" aria-labelledby="use-data">
          <h2 id="use-data" className="mb-3 text-[20px] font-bold text-[#191919]">Use this data</h2>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-gray-600">
            <li><strong className="text-[#191919]">RSS feed.</strong> Subscribe at <a href={FEED_PATH} className={`${ext} break-all`}>{HUB}{FEED_PATH}</a> to get each verified change as it is logged.</li>
            <li><strong className="text-[#191919]">CSV downloads.</strong> <a href={CURRENT_CSV_PATH} className={ext}>Current prices</a> (one row per provider) and the <a href={CHANGES_CSV_PATH} className={ext}>change log</a> (one row per price move, with previous price, new price and percent change). In the current-prices file, <code className="text-[13.5px]">price_read_on</code> is the date that provider&rsquo;s listed price was last read{undatedRows > 0 ? <> (blank where no exact date is on record)</> : null}. <code className="text-[13.5px]">index_verified_on</code> is a single date for the whole index ({longDate(PRICE_INDEX_VERIFIED)}), repeated on every row and kept for people already using the file; it is not the date that row was read, and rows were last read earlier or later than it. <code className="text-[13.5px]">partner_status</code> is &ldquo;partner&rdquo; or &ldquo;not a partner,&rdquo; the same affiliate-relationship flag shown in the table; it never affects a row&rsquo;s price or rank.</li>
            <li><strong className="text-[#191919]">Citing it.</strong> If you quote these figures, please link to this page and give the date, for example: &ldquo;Treatments Hub GLP-1 Price &amp; Trust Index, {monthLabel(PRICE_DATA_UPDATED)}.&rdquo; The same citation line is baked into the first column of the CSV, so the attribution travels with the data. Providers are not all read on the same day ({readScope}), so for one provider&rsquo;s price give the &ldquo;Price read&rdquo; date shown in its row.</li>
          </ul>
        </section>

        {/* ── For media / press ── */}
        <section className="mb-12 rounded-2xl border border-[#0C4B75]/20 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="for-media">
          <div className="mb-3 flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="for-media" className="text-[20px] font-bold text-[#191919]">For media and researchers</h2>
          </div>
          <p className="max-w-[780px] text-[15px] leading-relaxed text-gray-600">
            Reporters and analysts are welcome to cite this index. The one-line headline finding, free to quote with a link:
          </p>
          {indexSentence && (
            <p className="mt-3 rounded-xl border border-gray-200 bg-gray-50/70 p-4 text-[15px] font-semibold leading-relaxed text-[#191919]">
              &ldquo;{indexSentence}&rdquo;
            </p>
          )}
          <figure className="mt-4 border-l-4 border-[#0C4B75]/30 pl-4">
            <blockquote className="flex gap-2 text-[15px] leading-relaxed text-gray-700">
              <Quote className="mt-1 h-5 w-5 shrink-0 text-[#0C4B75]/50" strokeWidth={2} />
              <span>&ldquo;{SPOKESPERSON_QUOTE}&rdquo;</span>
            </blockquote>
            <figcaption className="mt-1.5 pl-7 text-[13px] text-gray-500">&mdash; a spokesperson for Treatments Hub</figcaption>
          </figure>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-gray-400">Grab the data</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a href={CURRENT_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Download the data (CSV)</a>
                <a href={CHANGES_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Change log (CSV)</a>
                <a href={FEED_PATH} className={dataLink}><Rss className="h-4 w-4" strokeWidth={2.25} />RSS feed</a>
              </div>
              <p className="mt-2 text-[12.5px] leading-snug text-gray-500">
                Every CSV row carries the citation line &ldquo;Treatments Hub GLP-1 Price &amp; Trust Index, {monthLabel(PRICE_DATA_UPDATED)}&rdquo; and a read date, so the source and date travel with the figure. The underlying chart above is plain SVG you can screenshot and credit.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-gray-400">Media contact</p>
              <p className="mt-2 text-[15px] text-gray-700">
                <a href={`mailto:${MEDIA_CONTACT}`} className={ext}>{MEDIA_CONTACT}</a>
              </p>
              <p className="mt-2 text-[12.5px] leading-snug text-gray-500">
                We can walk through the methodology, confirm a figure&rsquo;s read date, or provide the raw index. See also{" "}
                <Link href={HOW_WE_VERIFY_PATH} className={ext}>how we verify prices</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="mb-12" aria-labelledby="faq">
          <h2 id="faq" className="mb-4 text-[22px] font-bold text-[#191919]">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <div key={f.question} className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="text-[16px] font-bold text-[#191919]">{f.question}</h3>
                <p className="mt-2 text-[16px] leading-relaxed sm:text-[14.5px] text-gray-600 [overflow-wrap:anywhere]">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Method (versioned) ── */}
        <section className="mb-12 rounded-2xl border border-gray-200 bg-white p-6" aria-labelledby="method">
          <h2 id="method" className="mb-1 text-[20px] font-bold text-[#191919]">Methodology</h2>
          <p className="mb-3 text-[12.5px] font-semibold text-gray-500">
            Methodology v{METHODOLOGY.version} · published {longDate(METHODOLOGY.published)} · last revised {longDate(METHODOLOGY.lastRevised)} · next review {longDate(METHODOLOGY.nextReview)}
          </p>
          <p className="mb-3 text-[14px] leading-relaxed text-gray-600">
            The full version, including why we verify independently and how a provider can submit pricing, is on{" "}
            <Link href="/weight-loss/how-we-verify-prices" className={ext}>how we verify prices</Link>.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-gray-600">
            <li><strong className="text-[#191919]">What we track.</strong> {rows.length} US telehealth providers currently listed, each with the headline monthly rate for compounded medication and the condition attached to it (a 12-month plan, a promotion, a flat month-to-month figure).</li>
            <li><strong className="text-[#191919]">What &ldquo;read&rdquo; means.</strong> Each price is read on the provider&rsquo;s own public page, or taken from a pricing notice the provider sent, and dated. A change is logged only after it is verified. Providers are not all read on the same day, and each price carries its own read date; a row marked &ldquo;older read&rdquo; was read before this edition ({longDate(EDITION_SINCE)}) and is kept out of the median and the &ldquo;cheapest&rdquo; pick.</li>
            <li><strong className="text-[#191919]">Read cadence.</strong> We re-read the index at least monthly, and sooner when we see a provider promotion. One entry is logged per verified change; the index, every page built from it, the feed and the CSV files update in the same step.</li>
            <li><strong className="text-[#191919]">Partner disclosure.</strong> Every row shows whether the provider is a &ldquo;Partner&rdquo; (we may earn a commission if you sign up through our link) or &ldquo;Not a partner&rdquo; (we earn nothing). Partner status does not affect ranking or the price shown, and non-partner rows carry no affiliate link at all.</li>
            <li><strong className="text-[#191919]">Transparency scorecard.</strong> We flag observed business practices only, score a provider only on what we have seen first-hand, and date each provider&rsquo;s last funnel review. These practices are facts, not a quality or safety rating.</li>
            <li><strong className="text-[#191919]">Compounded, not brand-name.</strong> The semaglutide and tirzepatide prices in the current-prices table are for compounded versions of those medicines, not the brand-name products, and compounded medicines are not FDA-approved. Brand-name self-pay list prices are shown above and also on the <Link href="/weight-loss/glp1-weight-loss-statistics" className={ext}>GLP-1 price index and statistics</Link> page.</li>
            <li><strong className="text-[#191919]">What is not here.</strong> Prices we have not verified, rumours, and figures from other comparison sites. If a price on a provider&rsquo;s site differs from ours, email{" "}<a href="mailto:contact@treatmentshub.com" className={ext}>contact@treatmentshub.com</a>{" "}and we will verify and log it.</li>
            <li><strong className="text-[#191919]">Not medical advice.</strong> Price is one factor. A licensed clinician decides whether a medication and dose are right for you.</li>
          </ul>
          <p className="mt-4 text-[14px] leading-relaxed text-gray-600">
            Every figure above traces to the public{" "}
            <a href={CURRENT_CSV_PATH} className={ext}>prices CSV</a> and{" "}
            <a href={CHANGES_CSV_PATH} className={ext}>change-log CSV</a>, so any figure&rsquo;s date and source can be checked line by line.
          </p>
        </section>

        {/* ── Past editions (archive hook) ── */}
        <section className="mb-12" aria-labelledby="editions">
          <h2 id="editions" className="mb-2 text-[20px] font-bold text-[#191919]">Monthly editions</h2>
          {PAST_EDITIONS.length > 0 ? (
            <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-[1.7] text-gray-600">
              {PAST_EDITIONS.map((e) => (
                <li key={e.href}><Link href={e.href} className={ext}>{e.label}</Link></li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-gray-200 bg-white p-4 text-[14px] leading-relaxed text-gray-600">
              This is the first edition. The index lives at this one canonical URL and updates in place; each month&rsquo;s
              dated edition report will be linked here as it publishes, so you can always find the current figures at the top
              and the history below.
            </p>
          )}
        </section>

        <GuideCluster currentSlug="glp1-price-changes" />
      </div>
    </div>
  );
}
