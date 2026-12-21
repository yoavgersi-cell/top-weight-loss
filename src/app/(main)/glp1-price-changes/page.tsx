import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ClipboardList, Download, History, LineChart, Rss, Scale, ShieldCheck, Table2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LastUpdated } from "@/components/last-updated";
import { GuideCluster } from "@/components/guide-cluster";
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
// Oct 2026); the page grew from the change log into the tracker on Nov 3, 2026.
// Dec 6, 2026: that rebuild came after the reviewer's Oct 26 and Oct 30 reviews,
// so the page is out of the review log (src/data/reviewers.ts) and shows no
// medical-review stamp; MedicalReviewBar and pageReviewSchema stay wired and
// render nothing until a review of the tracker is logged.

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

const TITLE = "GLP-1 Price Tracker (2026): Semaglutide & Tirzepatide Prices";
const DESCRIPTION =
  "Current compounded semaglutide and tirzepatide prices at US telehealth providers, verified on each provider's site, with a dated log of every change.";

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
    name: "Treatments Hub GLP-1 Price Tracker",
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
      { "@type": "ListItem", position: 2, name: "GLP-1 Price Tracker", item: TRACKER_URL },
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
          <Breadcrumbs items={[{ label: "Home", href: "/weight-loss" }, { label: "GLP-1 Price Tracker" }]} />
          <h1 className="max-w-[860px] text-[27px] font-extrabold leading-[1.15] text-[#191919] sm:text-[36px]">
            GLP-1 Price Tracker: Semaglutide and Tirzepatide Prices by Provider
          </h1>
          <p className="mt-3 max-w-[740px] text-[16px] leading-relaxed text-gray-500">
            What online GLP-1 providers charge right now, how those prices have moved, and the date of every change. Each
            price is read on the provider&rsquo;s own site and shown with the condition attached to it. A change is logged
            only after it is verified.
          </p>
          <LastUpdated date={PRICE_DATA_UPDATED} className="mt-4" />
          <p className={`mt-1.5 text-[12.5px] leading-[1.45] text-gray-500 ${hasLoggedReview ? "sm:hidden" : ""}`}>
            Written by{" "}
            <Link href="/weight-loss/about" className="font-medium text-gray-600 hover:text-[#0C4B75] hover:underline">Treatments Hub Research Team</Link>
          </p>
          <MedicalReviewBar path={TRACKER_PATH} className="mt-4 max-w-[760px]" />
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={FEED_PATH} className={dataLink}><Rss className="h-4 w-4" strokeWidth={2.25} />RSS feed</a>
            <a href={CURRENT_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Current prices (CSV)</a>
            <a href={CHANGES_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Change log (CSV)</a>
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
        </div>
      </div>

      <div className="mx-auto max-w-[1040px] px-4 py-10 text-[16px] leading-[1.75] text-gray-800 sm:px-6">
        {/* ── Short answer ── */}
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
            Listed monthly price for compounded medication. The semaglutide and tirzepatide prices in this table are for compounded versions of those medicines, and compounded medicines are not FDA-approved; a row that shows a single &ldquo;Plans&rdquo; price is a starting price the provider does not tie to one medication. The rows are not sorted by price. Providers are not all read on the same day: each row shows the date its price was last read (&ldquo;Price read&rdquo;). The newest read is {longDate(PRICE_INDEX_LATEST_READ)}{oldestRead && oldestRead !== PRICE_INDEX_LATEST_READ ? <> and the oldest is {longDate(oldestRead)}</> : null}.{olderRows.length > 0 && <> A row marked &ldquo;older read&rdquo; was last read before {longDate(PRICE_INDEX_LATEST_READ)}, and its price may have changed since.</>}{undatedNote}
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
                          <time dateTime={r.readOn} className={`whitespace-nowrap ${isOlderRead(r) ? "font-semibold text-amber-800" : ""}`}>{shortDate(r.readOn)}</time>
                        ) : (
                          <span className="font-semibold text-amber-800">On or before {shortDate(PRICE_INDEX_VERIFIED)}</span>
                        )}
                        {isOlderRead(r) && <span className="mt-1 block w-fit whitespace-nowrap rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">Older read</span>}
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
                      <time dateTime={r.readOn} className={isOlderRead(r) ? "font-semibold text-amber-800" : ""}>{shortDate(r.readOn)}</time>
                    ) : (
                      <span className="font-semibold text-amber-800">on or before {shortDate(PRICE_INDEX_VERIFIED)}</span>
                    )}
                    {isOlderRead(r) && <span className="ml-1.5 rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">Older read</span>}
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
            <li><strong className="text-[#191919]">CSV downloads.</strong> <a href={CURRENT_CSV_PATH} className={ext}>Current prices</a> (one row per provider) and the <a href={CHANGES_CSV_PATH} className={ext}>change log</a> (one row per price move, with previous price, new price and percent change). In the current-prices file, <code className="text-[13.5px]">price_read_on</code> is the date that provider&rsquo;s listed price was last read{undatedRows > 0 ? <> (blank where no exact date is on record)</> : null}. <code className="text-[13.5px]">index_verified_on</code> is a single date for the whole index ({longDate(PRICE_INDEX_VERIFIED)}), repeated on every row and kept for people already using the file; it is not the date that row was read, and rows were last read earlier or later than it.</li>
            <li><strong className="text-[#191919]">Citing it.</strong> If you quote these figures, please link to this page and give the date, for example: &ldquo;Treatments Hub GLP-1 Price Tracker, index last changed {longDate(PRICE_DATA_UPDATED)}.&rdquo; Providers are not all read on the same day ({readScope}), so for one provider&rsquo;s price give the &ldquo;Price read&rdquo; date shown in its row.</li>
          </ul>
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
            <li><strong className="text-[#191919]">What &ldquo;read&rdquo; means.</strong> Each price is read on the provider&rsquo;s own public page, or taken from a pricing notice the provider sent, and dated. A change is logged only after it is verified. Providers are not all read on the same day, and each price carries its own read date; a row marked &ldquo;older read&rdquo; was last read before the newest read on the page.</li>
            <li><strong className="text-[#191919]">Read cadence.</strong> We re-read the index at least monthly, and sooner when we see a provider promotion. One entry is logged per verified change; the index, every page built from it, the feed and the CSV files update in the same step.</li>
            <li><strong className="text-[#191919]">Partner disclosure.</strong> Every row shows whether the provider is a &ldquo;Partner&rdquo; (we may earn a commission if you sign up through our link) or &ldquo;Not a partner&rdquo; (we earn nothing). Partner status does not affect ranking or the price shown, and non-partner rows carry no affiliate link at all.</li>
            <li><strong className="text-[#191919]">Transparency scorecard.</strong> We flag observed business practices only, score a provider only on what we have seen first-hand, and date each provider&rsquo;s last funnel review. These practices are facts, not a quality or safety rating.</li>
            <li><strong className="text-[#191919]">Compounded, not brand-name.</strong> The semaglutide and tirzepatide prices in the current-prices table are for compounded versions of those medicines, not the brand-name products, and compounded medicines are not FDA-approved. Brand-name self-pay list prices are shown above and also on the <Link href="/weight-loss/glp1-weight-loss-statistics" className={ext}>GLP-1 price index and statistics</Link> page.</li>
            <li><strong className="text-[#191919]">What is not here.</strong> Prices we have not verified, rumours, and figures from other comparison sites. If a price on a provider&rsquo;s site differs from ours, email{" "}<a href="mailto:contact@treatmentshub.com" className={ext}>contact@treatmentshub.com</a>{" "}and we will verify and log it.</li>
            <li><strong className="text-[#191919]">Not medical advice.</strong> Price is one factor. A licensed clinician decides whether a medication and dose are right for you.</li>
          </ul>
        </section>

        <GuideCluster currentSlug="glp1-price-changes" />
      </div>
    </div>
  );
}
