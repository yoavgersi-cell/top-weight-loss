import { PRICE_DATA_UPDATED, PRICE_INDEX_VERIFIED, type PriceCell } from "@/lib/price-index";
import { CSV_HEADERS, HUB, TRACKER_PATH, csv, currentRows } from "@/lib/price-feed";

// Citation baked into every row (first column) so the attribution and the
// edition travel with the data wherever it is copied.
const EDITION = new Date(PRICE_DATA_UPDATED).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const CITATION = `Treatments Hub GLP-1 Price & Trust Index, ${EDITION}; ${HUB}${TRACKER_PATH}`;

// CSV of the current verified GLP-1 price index: one row per provider, the
// headline monthly price per medication with its condition, plus the date of
// the provider's latest logged change. Same records as the tracker page.
//
// Dates (Dec 6, 2026): `price_read_on` is the row's own date, the newest
// first-hand read of that provider's listed price (PRICE_INDEX readOn); it is
// empty when no dated read is on record, which means on or before
// `index_verified_on`. `index_verified_on` is kept for existing users of the
// file: it is one index-wide date repeated on every row (the last time the
// index's verification stamp was moved) and never meant that the row was read
// that day. `price_read_on` is appended as the last column so the position of
// the existing columns does not change. The tracker's "Use this data" section
// documents both.
//
// Dec 22, 2026: `partner_status` appended as the final column ("partner" / "not a
// partner"), read from the same config source the Index table uses, so the
// download carries the "Provider affiliate-partner status" the Dataset schema
// declares. Appended last so existing column positions are unchanged.

export const revalidate = 3600;

// "from $179" keeps its "starting price" meaning once reduced to a number.
const condition = (c: PriceCell) =>
  !c ? "not offered" : `${/^from\b/i.test(c.price) && !/starting/i.test(c.note) ? "starting price; " : ""}${c.note}`;

// A row priced per 4-week supply (28 days), not per calendar month, must not
// put its figure in a per_month column where a numeric-only pull mis-reads it.
// `price_basis` names the basis, and for a per-4-week row the per_month numeric
// cells are left blank (the figure stays in the condition text, which states
// the per-4-week basis). This matches how the page keeps such a row out of the
// monthly median.
const isPerFourWeek = (c: PriceCell) => !!c && /price is per 4-week supply/i.test(c.note);

export async function GET() {
  const rows: (string | number | null)[][] = [
    [
      "source", "provider", "provider_id", "price_basis",
      "semaglutide_usd_per_month", "semaglutide_condition",
      "tirzepatide_usd_per_month", "tirzepatide_condition",
      "plans_from_usd_per_month", "plans_from_condition",
      "commitment", "shipping", "index_verified_on", "last_logged_change", "review_url", "price_read_on", "partner_status",
    ],
  ];
  for (const r of await currentRows()) {
    const fourWeek = isPerFourWeek(r.semaglutide) || isPerFourWeek(r.tirzepatide);
    rows.push([
      CITATION, r.name, r.providerId, fourWeek ? "per_4_week_supply" : "per_calendar_month",
      fourWeek ? null : r.semaValue, r.planValue !== null ? "see plans_from" : condition(r.semaglutide),
      fourWeek ? null : r.tirzValue, r.planValue !== null ? "see plans_from" : condition(r.tirzepatide),
      r.planValue, r.planValue !== null ? r.plan!.note : "",
      r.commitment, r.shipping, PRICE_INDEX_VERIFIED, r.lastChange, `${HUB}/weight-loss/reviews/${r.providerId}`, r.readOn ?? "",
      r.partner ? "partner" : "not a partner",
    ]);
  }
  return new Response(csv(rows), { headers: CSV_HEADERS("treatmentshub-glp1-prices.csv") });
}
