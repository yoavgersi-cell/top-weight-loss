import { MENOPAUSE_PRICING, MENOPAUSE_INSURANCE } from "@/lib/menopause-access-index";
import {
  CITATION,
  CSV_HEADERS,
  INDEX_VERIFIED,
  businessModelLabel,
  confirmedJurisdictionCount,
  coverageText,
  csv,
  insuranceAcceptanceLabel,
  priceBasis,
  providerName,
} from "@/lib/menopause-feed";
import { menopauseProvider } from "@/lib/menopause-access-index";

// CSV of the Menopause Access Index: one row per provider-offer, so a provider
// that holds more than one offer (an employer plan and a self-pay plan, or an
// insurance line and its self-pay sibling) is never flattened into a single
// misleading row. Same records as the hub matrix and the RSS feed.
//
// Honesty rule (same as the pages): an insurance-variable / price-not-published
// offer reads "Varies by plan" in the price_basis column, NEVER $0 and never a
// fabricated "from $X". A dated confirmed-availability count is a number; a
// provider whose state list was not found publicly (Maven) carries a blank
// count and "Not verified" coverage, never 0. Every row cites the index-wide
// verification date (MENOPAUSE_INDEX_VERIFIED).

export const revalidate = 3600;

export async function GET() {
  const rows: (string | number | null)[][] = [
    [
      "source",
      "provider",
      "provider_id",
      "offer_name",
      "business_model",
      "pricing_model",
      "price_basis",
      "price_not_published",
      "variance_note",
      "jurisdictions_confirmed",
      "coverage",
      "insurance_acceptance",
      "insurance_conditions",
      "source_url",
      "verification_date",
      "index_verified_on",
    ],
  ];

  for (const p of MENOPAUSE_PRICING) {
    const provider = menopauseProvider(p.providerId);
    const ins = MENOPAUSE_INSURANCE.find((i) => i.providerId === p.providerId);
    const isVaries = p.priceNotPublished || p.pricingModel === "insurance_variable";
    const count = confirmedJurisdictionCount(p.providerId);
    rows.push([
      CITATION,
      providerName(p.providerId),
      p.providerId,
      p.offerName ?? "Standard plan",
      businessModelLabel[provider?.businessModel ?? ""] ?? "Not verified",
      p.pricingModel,
      // "Varies by plan" for insurance-variable / price-not-published; never $0.
      priceBasis(p),
      p.priceNotPublished ? "true" : "false",
      isVaries ? p.varianceNote : "",
      count ?? "",
      coverageText(p.providerId),
      insuranceAcceptanceLabel(ins),
      ins?.coverageConditions ?? "",
      p.sourceUrl ?? "",
      p.verificationDate ?? "",
      INDEX_VERIFIED,
    ]);
  }

  return new Response(csv(rows), { headers: CSV_HEADERS("treatmentshub-menopause-access-index.csv") });
}
