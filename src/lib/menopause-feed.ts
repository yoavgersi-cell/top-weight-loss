import {
  MENOPAUSE_AVAILABILITY,
  MENOPAUSE_CHANGELOG,
  MENOPAUSE_INDEX_VERIFIED,
  MENOPAUSE_INSURANCE,
  accessChangeId,
  coverageLabel,
  menopauseProvider,
  priceBasisLabel,
  type AccessChange,
  type AccessChangeKind,
  type Insurance,
} from "@/lib/menopause-access-index";

// ───── Menopause Access Index: shared feed/CSV builders ─────
// The Index hub, its RSS feed and its CSV download all read from the same
// verified records in src/lib/menopause-access-index.ts through these helpers,
// so a figure can never say one thing on the page and another in the feed.
// Mirrors the GLP-1 price tracker's src/lib/price-feed.ts exactly: shared
// constants, the same CSV serializer, the same cache headers, and the same
// honesty rules (an insurance-variable offer reads "Varies by plan", never $0).

export const HUB = "https://www.treatmentshub.com";
export const INDEX_PATH = "/hrt/menopause-access-index";
export const INDEX_URL = `${HUB}${INDEX_PATH}`;
export const METHODOLOGY_PATH = `${INDEX_PATH}/methodology`;
export const METHODOLOGY_URL = `${HUB}${METHODOLOGY_PATH}`;
export const FEED_PATH = "/menopause-access-index.xml";
export const CSV_PATH = "/menopause-access-index.csv";

/** The index-wide verification date every CSV row cites. */
export const INDEX_VERIFIED: string = MENOPAUSE_INDEX_VERIFIED ?? "2026-12-24";

/** Plain-language label for a change-log entry's kind. */
export const CHANGE_KIND_LABEL: Record<AccessChangeKind, string> = {
  availability: "Availability",
  pricing: "Pricing",
  insurance: "Insurance",
  inclusion: "Inclusion",
  provider: "Provider",
};

/** Business model → display label (same wording as the hub matrix). */
export const businessModelLabel: Record<string, string> = {
  cash_subscription: "Cash subscription",
  insurance_billing: "Insurance billing",
  hybrid: "Hybrid",
};

export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
export const rfc822 = (iso: string) => new Date(`${iso}T12:00:00Z`).toUTCString();

/** The month/year edition label, derived from the verification date. */
export const EDITION = new Date(INDEX_VERIFIED).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

/** Citation baked into the first column of every CSV row. */
export const CITATION = `Treatments Hub Menopause Access Index, ${EDITION}; ${INDEX_URL}`;

/** Change log, newest first (the source array is not date-ordered). */
export const CHANGELOG_NEWEST: AccessChange[] = [...MENOPAUSE_CHANGELOG].sort((a, b) =>
  a.date < b.date ? 1 : a.date > b.date ? -1 : 0,
);

/** Provider id → display name, with a safe fallback to the id. */
export const providerName = (id: string): string => menopauseProvider(id)?.name ?? id;

/** One-line headline for a change-log entry, used as the feed item title. */
export function changeHeadline(c: AccessChange): string {
  return `${providerName(c.providerId)}: ${CHANGE_KIND_LABEL[c.kind].toLowerCase()} update (${longDate(c.date)})`;
}

/** Feed item link: the methodology change-log section, where the log renders. */
export const entryUrl = (c: AccessChange) => `${METHODOLOGY_URL}#change-log-${accessChangeId(c)}`;

/**
 * Short insurance-acceptance label for a provider, from the same Insurance
 * records the hub reads. Keeps the three ideas apart: whether the provider
 * accepts insurance, not whether a given patient is covered.
 */
export function insuranceAcceptanceLabel(ins: Insurance | undefined): string {
  if (!ins) return "Not verified";
  if (ins.acceptanceStatus === "does_not_accept") return "Self-pay only (no insurance)";
  if (ins.acceptanceStatus === "accepts") {
    const cat = ins.insuranceCategory === "commercial" ? "commercial plans" : ins.insuranceCategory;
    return `Accepts insurance (${cat})`;
  }
  if (ins.acceptanceStatus === "varies_by_plan") return "Varies by plan";
  return "Not verified";
}

/**
 * Count of jurisdictions with a dated, confirmed_available row for a provider,
 * or null when geography was not verified (Maven). null is never 0: a provider
 * whose state list was not found publicly is unverified, not absent (§2).
 */
export function confirmedJurisdictionCount(providerId: string): number | null {
  const rows = MENOPAUSE_AVAILABILITY.filter(
    (a) =>
      a.providerId === providerId &&
      a.availabilityStatus === "confirmed_available" &&
      a.state !== null &&
      a.verificationDate !== null,
  );
  if (rows.length === 0) return null;
  return new Set(rows.map((a) => a.state)).size;
}

/** Honest coverage prose, e.g. "50 states + DC" or "Not verified". */
export const coverageText = (providerId: string): string => coverageLabel(providerId);

/** Honest price-basis label for one offer ("Varies by plan", never $0). */
export const priceBasis = priceBasisLabel;

// ───── CSV ─────
// Identical serializer and headers to the GLP-1 tracker (src/lib/price-feed.ts):
// CRLF line endings, RFC-4180 quoting, noindex, and the same edge-cache policy.
const cell = (v: string | number | null | undefined) => {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export const csv = (rows: (string | number | null | undefined)[][]) =>
  rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";

export const CSV_HEADERS = (filename: string) => ({
  "Content-Type": "text/csv; charset=utf-8",
  "Content-Disposition": `inline; filename="${filename}"`,
  // Data files, not pages: keep them out of web results (the Index page is the
  // indexable record) while leaving them fetchable for Dataset search.
  "X-Robots-Tag": "noindex",
  "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
});
