// ───── American Menopause Access Index — v0 data model (POPULATED) ─────
//
// Foundational data types for the proposed /hrt/menopause-access-index. This is
// infrastructure ONLY: no page, no route, no component, not in the sitemap
// (brief §24 — data model only). The pilot rows below are populated from a
// single operator-verified read of each provider's public pages on 2026-12-24
// (no signup, no quiz), exactly as the GLP-1 price index does
// (src/lib/price-index.ts). Modelled on that machinery: dated per-row reads
// (verificationDate / lastVerified), a verified-vs-latest split, a
// partner/not-a-partner flag (affiliateStatus), a change-log, and the
// discipline that every figure carries a date + source and uses null where the
// provider has not published it.
//
// ── INTEGRITY CONSTRAINTS (these live in the code, not just the brief) ──
//
// 1. CASH-PAY vs INSURANCE-VARIABLE SPLIT — represent "no single price" honestly.
//    A cash-subscription provider publishes a datable number, so its price
//    fields may carry one (with a date + source). An insurance-billing provider
//    has NO single price a patient can be quoted up front: its price fields MUST
//    be null and it MUST set `priceNotPublished: true` with a `varianceNote`
//    explaining why (cost depends on plan, deductible, network). Forcing a
//    number onto an insurance player — a fabricated "from $X" — is wrong and is
//    a data-integrity violation. Both pricing shapes are first-class here.
//
// 2. "not_verified" ≠ "unavailable". The DEFAULT/unknown state for any
//    geographic, insurance or pricing observation is 'not_verified'. It means we
//    have not checked, NOT that the service is unavailable. Never render, count
//    or reason about 'not_verified' as a confirmed negative. Only
//    'confirmed_unavailable', set from a dated source, is a real negative.
//
// 3. Every important observation (availability, pricing, insurance) carries a
//    sourceUrl + verificationDate, and links to an Evidence record. No figure,
//    state or coverage fact is ever entered from memory or inference.
//
// Deferred per MVP (brief §22): AppointmentAvailability and HealthcareService
// are typed stubs only — the shape exists so later work has a home, but we do
// not populate or build them in v0. The operator file confirms NO provider
// publishes live appointment slots (only availability claims, or async intake),
// so appointment availability stays claim-level / not-verified.
//
// ── SCHEMA REFINEMENTS the real pilot data forced (minimal; invariants kept) ──
//   A. PricingModel gained "self_pay": an insurance-billing provider's published
//      out-of-pocket fee (Midi, Gennev, Maven Hormone Care) is a real number, so
//      it lives on its OWN Pricing row with a distinct `offerName`, never folded
//      onto the insurance_variable row as if it were the typical price.
//   B. Pricing.offerName lets ONE provider hold two (or more) distinct named
//      offers without flattening them into one misleading price (Maven's
//      employer plan vs Maven Hormone Care; the insurance vs self-pay split).
//   C. Pricing.perTreatmentPrices: a typed per-treatment/product price list for
//      providers that price per medication, not one monthly figure (Winona,
//      Alloy) — mirrors the GLP-1 index's per-drug PriceCells.
//   D. Pricing.membershipTiers: honest representation of a tiered membership
//      priced by billing cadence (Evernow $35–$49/mo).
//   E. GeographicAvailability.state is nullable so a provider whose state list
//      was NOT found publicly (Maven) can carry one explicit provider-level
//      not_verified row instead of fabricating 50 state rows.
//   pricingIsHonest() was extended so the new number-bearing fields
//   (perTreatmentPrices, membershipTiers) also cannot appear on an
//   insurance_variable / priceNotPublished row.

// ─────────────────────────────────────────────────────────────────────────
// Shared primitives
// ─────────────────────────────────────────────────────────────────────────

/** 2-letter US state / jurisdiction code, e.g. "CA", "NY", "DC", "PR". */
export type StateCode = string;

/** ISO 8601 date (YYYY-MM-DD) of a first-hand, dated read. */
export type IsoDate = string;

/** ISO 8601 timestamp (YYYY-MM-DDTHH:mm:ssZ) of an observation. */
export type IsoTimestamp = string;

/**
 * The default/unknown state for anything we have not checked. MUST be treated
 * as "we have not verified", NEVER as a confirmed negative (constraint §2).
 */
export type AvailabilityStatus =
  | "confirmed_available"
  | "confirmed_unavailable"
  | "conditional"
  | "not_verified";

/** How the provider gets paid — drives which Pricing shape is honest. */
export type BusinessModel = "cash_subscription" | "insurance_billing" | "hybrid";

/**
 * Pricing model mirrors BusinessModel but is attached to a Pricing row, because
 * a hybrid provider can expose a cash line AND an insurance-variable line.
 *
 * "self_pay" (added when the real pilot data arrived): the published out-of-
 * pocket fee an insurance-billing provider lists for patients who do NOT bill
 * insurance (Midi $250/$150, Gennev $250/$199, Maven Hormone Care $140/visit).
 * It is a real, datable number, so it is modelled on its OWN Pricing row — a
 * second row for that provider with a distinct `offerName` — and is NEVER
 * folded onto the provider's insurance_variable row as if it were the typical
 * price (that would re-introduce the §1 "fabricated single price" problem).
 */
export type PricingModel =
  | "cash_subscription"
  | "insurance_variable"
  | "hybrid"
  | "self_pay";

/** Where a provider sits in the Index. Pilot rows start 'pending'. */
export type InclusionStatus = "pending" | "included" | "excluded" | "under_review";

/**
 * Commercial relationship, kept strictly separate from inclusion (constraint:
 * affiliate status never decides who is in the Index — house rules §I). Mirrors
 * the GLP-1 index's "partner / not a partner" flag.
 */
export type AffiliateStatus = "partner" | "not_a_partner" | "pending";

/** A tri-state for facts that can be true, false, or genuinely unknown. */
export type Tri = "yes" | "no" | "unknown";

/** How a provider delivers care. Open-ended; typed as a union of known modes. */
export type CareModality =
  | "telehealth"
  | "in_person"
  | "hybrid"
  | "async_messaging"
  | "phone";

/**
 * A verified, dated reference. Every important observation points at one of
 * these via `sourceUrl`; the Evidence record holds the raw read and its status.
 */
export type EvidenceRef = {
  /** Canonical URL of the page the figure was read from. */
  sourceUrl: string;
  /** When we read it (dated, first-hand — operator screenshot or our capture). */
  verificationDate: IsoDate;
};

// ─────────────────────────────────────────────────────────────────────────
// Provider
// ─────────────────────────────────────────────────────────────────────────

export type Provider = {
  id: string;
  name: string;
  website: string;
  businessModel: BusinessModel;
  inclusionStatus: InclusionStatus;
  affiliateStatus: AffiliateStatus;
  careModalities: CareModality[];
  /** ISO date the provider row was first added to the scaffold. */
  dateAdded: IsoDate;
  /**
   * ISO date of the newest first-hand verification of THIS provider's core
   * facts. null until a dated read exists (no backfilled dates — mirrors the
   * GLP-1 index's readOn discipline). Default/unknown is null, never "today".
   */
  lastVerified: IsoDate | null;
};

// ─────────────────────────────────────────────────────────────────────────
// GeographicAvailability — one row per (provider, state) we have checked
// ─────────────────────────────────────────────────────────────────────────

export type GeographicAvailability = {
  providerId: string;
  /**
   * The jurisdiction the status refers to. null ONLY when a provider's state
   * list was not found publicly and we carry one provider-level not_verified
   * row rather than fabricate per-state rows (refinement §E). A null state is
   * never 'confirmed_available' and is never counted as coverage (§2).
   */
  state: StateCode | null;
  /** DEFAULT MUST be 'not_verified' — never inferred as unavailable (§2). */
  availabilityStatus: AvailabilityStatus;
  /** What service the status refers to, e.g. "HRT prescribing", "lab-only". */
  serviceType: string;
  /** Any stated conditions, e.g. "sync visit required", "no controlled meds". */
  restrictions: string | null;
  /** Page the status was read from. null only while a row is a known gap. */
  sourceUrl: string | null;
  /** ISO date of that read. null until verified (no backfill). */
  verificationDate: IsoDate | null;
  /** Free-text, dated notes on what the source actually said. */
  evidenceNotes: string | null;
};

// ─────────────────────────────────────────────────────────────────────────
// Pricing — cash-pay (datable) and insurance-variable (no single price) are
// BOTH first-class and honest (constraint §1)
// ─────────────────────────────────────────────────────────────────────────

/**
 * A single published fee. `amount` is the number only when the provider
 * publishes it; null = not published. `note` carries the condition (cadence,
 * plan, promo) in the provider's own terms, like the GLP-1 index's PriceCell.
 */
export type Fee = {
  /** USD figure, or null when the provider does not publish it. */
  amount: number | null;
  /** The honest condition attached to the figure, or why it is null. */
  note: string;
} | null;

/**
 * A per-treatment/product cash price (refinement §C). For providers that price
 * each medication/product separately rather than at one monthly figure
 * (Winona, Alloy). Mirrors the GLP-1 index's per-drug PriceCell carrying a
 * figure + the honest condition. `amount` is null when not published.
 */
export type TreatmentPrice = {
  /** Treatment/product name as the provider lists it, e.g. "Estradiol Patch". */
  treatment: string;
  /** USD figure as published, or null when not published. */
  amount: number | null;
  /** The honest condition (cadence, form, what's included). */
  note: string;
};

/**
 * One cadence tier of a tiered membership (refinement §D). For a membership
 * whose effective monthly price depends on billing cadence (Evernow). Keeps
 * every tier visible instead of collapsing to one number.
 */
export type MembershipTier = {
  /** Effective monthly USD figure for this cadence, or null if not published. */
  monthlyAmount: number | null;
  /** Billing cadence and any total, in the provider's terms. */
  note: string;
};

export type Pricing = {
  providerId: string;
  pricingModel: PricingModel;

  /**
   * Distinct named offer when one provider exposes more than one offering
   * (refinement §B), e.g. Maven's "Employer / health-plan Maven" vs "Maven
   * Hormone Care", or an insurance row vs its "Self-pay" sibling. null for a
   * single-offer provider.
   */
  offerName?: string | null;

  initialConsultFee: Fee;
  followUpFee: Fee;
  subscriptionFee: Fee;

  /** Whether the medication is included in the fees above. */
  medicationInclusion: Tri;
  medicationPrice: Fee;
  labCost: Fee;

  /** Named required fees beyond the above (shipping, enrolment, etc.). */
  requiredFees: Fee;
  /** Promotion in the provider's words, with the read baked into its note. */
  promo: Fee;

  billingFrequency: string | null;
  commitment: string | null;
  upfrontPayment: Fee;

  /**
   * Per-treatment/product cash prices (refinement §C). Undefined/empty when the
   * provider does not price per treatment. MUST stay empty on an
   * insurance_variable row (enforced by pricingIsHonest).
   */
  perTreatmentPrices?: TreatmentPrice[];

  /**
   * Tiered membership prices (refinement §D). Undefined/empty when the provider
   * has no tiered membership. MUST stay empty on an insurance_variable row
   * (enforced by pricingIsHonest).
   */
  membershipTiers?: MembershipTier[];

  /**
   * CRITICAL (constraint §1): an insurance_variable provider has NO single
   * price. When this is true, every Fee above MUST be null and `varianceNote`
   * MUST explain why (cost depends on plan/deductible/network). A fabricated
   * number on an insurance player is a data-integrity violation. Cash-pay and
   * self-pay rows leave this false and may carry datable Fees.
   */
  priceNotPublished: boolean;
  /** Required when priceNotPublished is true: the honest "it varies" reason. */
  varianceNote: string | null;

  sourceUrl: string | null;
  verificationDate: IsoDate | null;
};

// ─────────────────────────────────────────────────────────────────────────
// Insurance — keep three distinct ideas apart (do not conflate):
//   (a) the provider ACCEPTS insurance at all (acceptanceStatus)
//   (b) a SPECIFIC network/insurer is supported (namedInsurer + category)
//   (c) a given PATIENT is covered (never asserted here — that is per-patient)
// ─────────────────────────────────────────────────────────────────────────

export type InsuranceCategory =
  | "commercial"
  | "medicare"
  | "medicaid"
  | "marketplace"
  | "self_pay_only"
  | "unknown";

/** Whether the provider accepts insurance — the (a) question, not (c). */
export type AcceptanceStatus =
  | "accepts"
  | "does_not_accept"
  | "varies_by_plan"
  | "not_verified";

export type Insurance = {
  providerId: string;
  /** Optional: insurance facts can be national or state-scoped. */
  state?: StateCode;
  insuranceCategory: InsuranceCategory;
  /** A specific insurer/network when one is named — the (b) question. */
  namedInsurer: string | null;
  /** Whether the provider accepts insurance — the (a) question. */
  acceptanceStatus: AcceptanceStatus;
  coverageConditions: string | null;
  medicare: Tri;
  medicaid: Tri;
  selfPay: boolean;
  sourceUrl: string | null;
  verificationDate: IsoDate | null;
};

// ─────────────────────────────────────────────────────────────────────────
// Evidence — the dated raw read behind every important observation
// ─────────────────────────────────────────────────────────────────────────

export type SourceType =
  | "provider_page"
  | "operator_screenshot"
  | "our_capture"
  | "primary_document"
  | "support_reply";

export type VerificationStatus = "verified" | "pending" | "assumed" | "conflicting";

export type Evidence = {
  sourceUrl: string;
  /** Timestamp of the observation (more precise than a date). */
  observedAt: IsoTimestamp;
  sourceType: SourceType;
  /** What was extracted, as read — the quote/figure in the source's terms. */
  extracted: string;
  verificationStatus: VerificationStatus;
  /** Any assumptions made to interpret the read; empty string when none. */
  assumptions: string;
};

// ─────────────────────────────────────────────────────────────────────────
// Deferred stubs (brief §22) — type-only, not built in v0
// ─────────────────────────────────────────────────────────────────────────

/** DEFERRED: appointment lead-time / next-available. Shape only; not populated. */
export type AppointmentAvailability = {
  providerId: string;
  state?: StateCode;
  /** Next-available lead time in days, or null when unknown/not built. */
  leadTimeDays: number | null;
  sourceUrl: string | null;
  verificationDate: IsoDate | null;
};

/** DEFERRED: schema.org HealthcareService projection. Shape only; not populated. */
export type HealthcareService = {
  providerId: string;
  serviceName: string;
  serviceType: string;
  areaServed: StateCode[];
  sourceUrl: string | null;
};

// ═════════════════════════════════════════════════════════════════════════
// SEED STATE — the 6 pilot providers.
//
// businessModel is set from the operator read (Evernow is 'hybrid', not cash);
// inclusionStatus stays 'pending' (operator still reviews who is in the Index —
// populating data does NOT include a provider). lastVerified is the 2026-12-24
// read date now that a dated read exists.
// ═════════════════════════════════════════════════════════════════════════

const SCAFFOLD_DATE: IsoDate = "2026-12-24";
/** The single operator read behind every populated row below. */
const READ_DATE: IsoDate = "2026-12-24";
/** No clock time was recorded in the operator file; midnight UTC stands in. */
const READ_AT: IsoTimestamp = "2026-12-24T00:00:00Z";

export const MENOPAUSE_PROVIDERS: Provider[] = [
  // Cash-subscription pilots
  {
    id: "winona",
    name: "Winona",
    website: "https://bywinona.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth", "async_messaging"],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: READ_DATE,
  },
  {
    id: "evernow",
    name: "Evernow",
    website: "https://evernow.com",
    // Refinement §1: Evernow frames as insurance-billed video visits + a paid
    // tiered membership, not pure cash-pay.
    businessModel: "hybrid",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth"],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: READ_DATE,
  },
  {
    id: "alloy",
    name: "Alloy",
    website: "https://myalloy.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth", "async_messaging"],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: READ_DATE,
  },
  // Insurance-billing pilots — these MUST never carry a fabricated single price.
  {
    id: "midi",
    name: "Midi Health",
    website: "https://joinmidi.com",
    businessModel: "insurance_billing",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth"],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: READ_DATE,
  },
  {
    id: "maven",
    name: "Maven Clinic",
    website: "https://mavenclinic.com",
    businessModel: "insurance_billing",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth"],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: READ_DATE,
  },
  {
    id: "gennev",
    name: "Gennev",
    website: "https://gennev.com",
    businessModel: "insurance_billing",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth"],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: READ_DATE,
  },
];

// ─────────────────────────────────────────────────────────────────────────
// State lists (verbatim from the operator read) and a row builder.
// ─────────────────────────────────────────────────────────────────────────

/** All 50 states, used where a provider lists "all 50". */
const US_50: StateCode[] = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
];

/** "All 50 + DC" providers (Evernow, Alloy, Midi). */
const US_50_DC: StateCode[] = [...US_50, "DC"];

/** Winona: 38 states + Puerto Rico, verbatim from bywinona.com. */
const WINONA_JURISDICTIONS: StateCode[] = [
  "AZ", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID", "IL",
  "IN", "IA", "KY", "ME", "MD", "MA", "MI", "MN", "MO", "MT",
  "NE", "NV", "NH", "NJ", "NY", "NC", "OH", "OK", "OR", "PA",
  "SC", "TN", "TX", "UT", "VA", "WA", "WI", "WY", // 38 states
  "PR", // + Puerto Rico
];

function mkAvail(
  providerId: string,
  states: StateCode[],
  sourceUrl: string | null,
  evidenceNotes: string | null,
): GeographicAvailability[] {
  return states.map((state) => ({
    providerId,
    state,
    availabilityStatus: "confirmed_available" as const,
    serviceType: "HRT prescribing (telehealth)",
    restrictions: null,
    sourceUrl,
    verificationDate: READ_DATE,
    evidenceNotes,
  }));
}

export const MENOPAUSE_AVAILABILITY: GeographicAvailability[] = [
  ...mkAvail(
    "winona",
    WINONA_JURISDICTIONS,
    "https://bywinona.com/online-menopause-specialists",
    "Operator read 2026-12-24: Winona lists 38 states + Puerto Rico.",
  ),
  ...mkAvail(
    "evernow",
    US_50_DC,
    "https://evernow.com",
    "Operator read 2026-12-24: Evernow lists all 50 states + DC. sourceUrl is the site root (no specific page URL in the file).",
  ),
  ...mkAvail(
    "alloy",
    US_50_DC,
    "https://myalloy.com",
    "Operator read 2026-12-24: Alloy lists all 50 states + DC. sourceUrl is the site root (no specific page URL in the file).",
  ),
  ...mkAvail(
    "midi",
    US_50_DC,
    "https://www.joinmidi.com/locations",
    "Operator read 2026-12-24: Midi lists all 50 states + DC (joinmidi.com/locations).",
  ),
  ...mkAvail(
    "gennev",
    US_50,
    "https://gennev.com",
    "Operator read 2026-12-24: Gennev lists all 50 states, all zip codes (no DC stated in the file). sourceUrl is the site root.",
  ),
  // Maven: state-by-state availability NOT found publicly (refinement §E).
  // One provider-level not_verified row instead of fabricating 50 state rows.
  {
    providerId: "maven",
    state: null,
    availabilityStatus: "not_verified",
    serviceType: "HRT prescribing (telehealth)",
    restrictions: null,
    sourceUrl: "https://mavenclinic.com",
    verificationDate: READ_DATE,
    evidenceNotes:
      "Operator read 2026-12-24: Maven's state-by-state availability was not found publicly. Left not_verified — this is NOT a confirmed negative (§2). sourceUrl is the site root.",
  },
];

export const MENOPAUSE_PRICING: Pricing[] = [
  // ── Winona — cash-pay, priced per treatment (refinement §C) ──
  {
    providerId: "winona",
    pricingModel: "cash_subscription",
    offerName: null,
    initialConsultFee: {
      amount: 0,
      note: "$0 online visit and messaging (Winona lists no visit fee; the treatment is the only charge)",
    },
    followUpFee: { amount: 0, note: "$0 — unlimited follow-ups included" },
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: {
      amount: null,
      note: "Medication is priced per treatment — see perTreatmentPrices ($39–$149/mo)",
    },
    labCost: { amount: null, note: "No labs required to start (Winona)" },
    requiredFees: null,
    promo: null,
    billingFrequency: "monthly",
    commitment: "Cancel or pause anytime; no hidden fees; no commitment; HSA/FSA eligible",
    upfrontPayment: null,
    perTreatmentPrices: [
      { treatment: "HRT Body Cream", amount: 149, note: "$149/mo" },
      { treatment: "Estradiol Cream", amount: 119, note: "$119/mo" },
      { treatment: "Estrogen Patch", amount: 119, note: "$119/mo" },
      { treatment: "Progesterone", amount: 49, note: "$49/mo" },
      { treatment: "DHEA Cream", amount: 49, note: "$49/mo" },
      { treatment: "Estriol Vaginal Cream", amount: 39, note: "$39/mo" },
      { treatment: "Testosterone Cream", amount: 149, note: "$149/mo" },
      { treatment: "HRT + DHEA", amount: 199, note: "$199/mo" },
    ],
    priceNotPublished: false,
    varianceNote: null,
    sourceUrl: "https://bywinona.com/product",
    verificationDate: READ_DATE,
  },

  // ── Alloy — cash-pay, priced per treatment (refinement §C) ──
  {
    providerId: "alloy",
    pricingModel: "cash_subscription",
    offerName: null,
    initialConsultFee: {
      amount: null,
      note: "Separate consult fee not shown publicly (Alloy). NB: the brief mentioned a '$0 visit fee' for both cash-pay pilots, but the operator file says Alloy's consult fee is not shown — file governs, so left null.",
    },
    followUpFee: null,
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: {
      amount: null,
      note: "Medication priced per treatment — see perTreatmentPrices; ongoing care, unlimited messaging and free delivery included",
    },
    labCost: { amount: null, note: "Lab policy not found publicly (Alloy)" },
    requiredFees: null,
    promo: null,
    billingFrequency: "monthly",
    commitment:
      "Cancel or pause anytime; no long-term commitment; subscriptions renew automatically; HSA/FSA accepted",
    upfrontPayment: null,
    perTreatmentPrices: [
      { treatment: "Estradiol Pill", amount: 39.99, note: "$39.99/mo" },
      { treatment: "Estradiol Patch", amount: 100, note: "$100/mo (listed as 'Patch')" },
      { treatment: "Vaginal Cream", amount: 49.99, note: "$49.99/mo" },
      { treatment: "Progesterone", amount: 49.99, note: "$49.99/mo" },
      { treatment: "Gel", amount: 89.99, note: "$89.99/mo" },
      { treatment: "Vaginal Tablet", amount: 74.99, note: "$74.99/mo" },
    ],
    priceNotPublished: false,
    varianceNote: null,
    sourceUrl: "https://myalloy.com",
    verificationDate: READ_DATE,
  },

  // ── Evernow — hybrid: tiered membership + insurance-billed visits (§1, §D) ──
  {
    providerId: "evernow",
    pricingModel: "hybrid",
    offerName: "Membership + insurance-billed visits",
    initialConsultFee: {
      amount: null,
      note: "Video visits are billed to insurance; the patient's cost is the plan copay, which varies and is not published. A pay-per-visit option exists but its price is not shown publicly.",
    },
    followUpFee: null,
    subscriptionFee: {
      amount: null,
      note: "Membership $35–$49/mo depending on billing cadence — see membershipTiers; first month free; 30-day money-back",
    },
    medicationInclusion: "no",
    medicationPrice: {
      amount: null,
      note: "Medication billed separately; prescriptions sent to the pharmacy of choice; price not published",
    },
    labCost: {
      amount: null,
      note: "Labs ordered when appropriate; lab billing not found publicly",
    },
    requiredFees: null,
    promo: { amount: null, note: "First month free; 30-day money-back guarantee (Evernow)" },
    billingFrequency: "membership billed monthly, quarterly or annually",
    commitment: "Cancel anytime; auto-renews unless cancelled",
    upfrontPayment: null,
    membershipTiers: [
      { monthlyAmount: 49, note: "$49/mo billed monthly" },
      { monthlyAmount: 39, note: "$39/mo billed quarterly ($117 per 3 months)" },
      { monthlyAmount: 35, note: "$35/mo billed annually ($420 per year)" },
    ],
    priceNotPublished: false,
    varianceNote:
      "Membership price IS published (tiered $35–$49/mo). The insurance-billed visit cost is the plan copay, which varies by plan/deductible/network and is not published; the pay-per-visit price is also not shown publicly.",
    sourceUrl: "https://evernow.com",
    verificationDate: READ_DATE,
  },

  // ── Midi — insurance-variable (no single price) + self-pay sibling (§1, §A/§B) ──
  {
    providerId: "midi",
    pricingModel: "insurance_variable",
    offerName: "Insurance (in-network)",
    initialConsultFee: null,
    followUpFee: null,
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: null,
    labCost: null,
    requiredFees: null,
    promo: null,
    billingFrequency: null,
    commitment: null,
    upfrontPayment: null,
    priceNotPublished: true,
    varianceNote:
      "In-network with most major plans; most patients pay their standard copay, which varies by plan/deductible/network. Medication and labs are billed separately and are not included in the visit price. No single up-front price a patient can be quoted. (Cancellation terms not found publicly.)",
    sourceUrl: "https://joinmidi.com",
    verificationDate: READ_DATE,
  },
  {
    providerId: "midi",
    pricingModel: "self_pay",
    offerName: "Self-pay",
    initialConsultFee: {
      amount: 250,
      note: "Self-pay initial visit $250 (Midi) — applies only when NOT billing insurance; not the typical in-network price",
    },
    followUpFee: {
      amount: 150,
      note: "Self-pay follow-up visit $150 (Midi) — self-pay path only",
    },
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: {
      amount: null,
      note: "Medication and labs billed separately; not included in the visit price",
    },
    labCost: null,
    requiredFees: null,
    promo: null,
    billingFrequency: "per visit",
    commitment: null,
    upfrontPayment: null,
    priceNotPublished: false,
    varianceNote: null,
    sourceUrl: "https://joinmidi.com",
    verificationDate: READ_DATE,
  },

  // ── Maven — DUAL OFFER, not merged (§B): employer plan + Maven Hormone Care ──
  {
    providerId: "maven",
    pricingModel: "insurance_variable",
    offerName: "Employer / health-plan Maven",
    initialConsultFee: null,
    followUpFee: null,
    subscriptionFee: null,
    medicationInclusion: "unknown",
    medicationPrice: null,
    labCost: null,
    requiredFees: null,
    promo: null,
    billingFrequency: null,
    commitment: null,
    upfrontPayment: null,
    priceNotPublished: true,
    varianceNote:
      "Offered at no cost to the member when eligible through an employer or health plan; there is no public individual price. Eligibility and cost depend on the sponsoring employer/plan — no single up-front price we can quote.",
    sourceUrl: "https://mavenclinic.com",
    verificationDate: READ_DATE,
  },
  {
    providerId: "maven",
    pricingModel: "self_pay",
    offerName: "Maven Hormone Care",
    initialConsultFee: {
      amount: 140,
      note: "Self-pay $140 per visit (Maven Hormone Care). Maven does not publish a separate initial vs follow-up split — recorded as a per-visit price. In-network across 475+ plans with a typical copay about $10/visit (copay varies) — see Insurance.",
    },
    followUpFee: null,
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: {
      amount: null,
      note: "Prescriptions sent to the patient's pharmacy; medication price not published",
    },
    labCost: { amount: null, note: "Lab billing not found publicly (Maven)" },
    requiredFees: null,
    promo: null,
    billingFrequency: "per visit",
    commitment: null,
    upfrontPayment: null,
    priceNotPublished: false,
    varianceNote:
      "Self-pay $140/visit is published. The in-network price is the plan copay (typically ~$10/visit, varies by plan) and is captured as an insurance fact, not asserted as a single price here.",
    sourceUrl: "https://mavenclinic.com",
    verificationDate: READ_DATE,
  },

  // ── Gennev — insurance-variable + two self-pay siblings (doctor, dietitian) ──
  {
    providerId: "gennev",
    pricingModel: "insurance_variable",
    offerName: "Insurance (in-network)",
    initialConsultFee: null,
    followUpFee: null,
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: null,
    labCost: null,
    requiredFees: null,
    promo: null,
    billingFrequency: null,
    commitment: null,
    upfrontPayment: null,
    priceNotPublished: true,
    varianceNote:
      "Standard copay and deductible apply for initial and follow-up visits; the amount varies by plan/deductible/network. Medication is not included; prescriptions sent same-day to the patient's pharmacy. No single up-front price.",
    sourceUrl: "https://gennev.com",
    verificationDate: READ_DATE,
  },
  {
    providerId: "gennev",
    pricingModel: "self_pay",
    offerName: "Self-pay (doctor)",
    initialConsultFee: {
      amount: 250,
      note: "Self-pay doctor initial visit $250 (Gennev) — self-pay path only, not the typical in-network price",
    },
    followUpFee: {
      amount: 199,
      note: "Self-pay doctor follow-up $199 (Gennev)",
    },
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: null,
    labCost: null,
    requiredFees: null,
    promo: null,
    billingFrequency: "per visit",
    commitment: null,
    upfrontPayment: null,
    priceNotPublished: false,
    varianceNote: null,
    sourceUrl: "https://gennev.com",
    verificationDate: READ_DATE,
  },
  {
    providerId: "gennev",
    pricingModel: "self_pay",
    offerName: "Self-pay (dietitian/RDN)",
    initialConsultFee: {
      amount: 199,
      note: "Self-pay dietitian (RDN) initial visit $199 (Gennev)",
    },
    followUpFee: {
      amount: 119,
      note: "Self-pay dietitian (RDN) follow-up $119 (Gennev)",
    },
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: null,
    labCost: null,
    requiredFees: null,
    promo: null,
    billingFrequency: "per visit",
    commitment: null,
    upfrontPayment: null,
    priceNotPublished: false,
    varianceNote: null,
    sourceUrl: "https://gennev.com",
    verificationDate: READ_DATE,
  },
];

export const MENOPAUSE_INSURANCE: Insurance[] = [
  {
    providerId: "winona",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions:
      "Out-of-network with all insurers including Medicare/Medicaid; does not bill insurance. HSA/FSA documentation provided. Superbill not found publicly.",
    medicare: "no",
    medicaid: "no",
    selfPay: true,
    sourceUrl: "https://bywinona.com/online-menopause-specialists",
    verificationDate: READ_DATE,
  },
  {
    providerId: "evernow",
    insuranceCategory: "commercial",
    namedInsurer: null,
    acceptanceStatus: "accepts",
    coverageConditions:
      "Accepts most major plans (Aetna, Anthem, BCBS, Cigna, Oscar, UnitedHealthcare, plus regional plans). Medicare/Medicaid coverage varies by state/plan. Membership may be HSA/FSA eligible.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://evernow.com",
    verificationDate: READ_DATE,
  },
  {
    providerId: "alloy",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions:
      "Does not accept insurance; HSA/FSA accepted. Superbill not found publicly.",
    medicare: "no",
    medicaid: "no",
    selfPay: true,
    sourceUrl: "https://myalloy.com",
    verificationDate: READ_DATE,
  },
  {
    providerId: "midi",
    insuranceCategory: "commercial",
    namedInsurer: null,
    acceptanceStatus: "accepts",
    coverageConditions:
      "In-network with most major plans; most patients pay their standard copay (varies). Medicare out-of-network. Medicaid not accepted.",
    medicare: "no",
    medicaid: "no",
    selfPay: true,
    sourceUrl: "https://joinmidi.com",
    verificationDate: READ_DATE,
  },
  {
    providerId: "maven",
    insuranceCategory: "commercial",
    namedInsurer: null,
    acceptanceStatus: "accepts",
    coverageConditions:
      "Maven Hormone Care is in-network across 475+ plans with a typical copay about $10/visit (copay varies); self-pay $140/visit. Employer/health-plan Maven is $0 to eligible members. Medicare/Medicaid not found publicly.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://mavenclinic.com",
    verificationDate: READ_DATE,
  },
  {
    providerId: "gennev",
    insuranceCategory: "commercial",
    namedInsurer: null,
    acceptanceStatus: "accepts",
    coverageConditions:
      "Standard copay and deductible for initial and follow-up visits. In-network carriers include Aetna, Anthem, Cigna, Meritain and others; GHI/EmblemHealth via out-of-network benefits. Medicare/Medicaid not found publicly.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://gennev.com",
    verificationDate: READ_DATE,
  },
];

export const MENOPAUSE_EVIDENCE: Evidence[] = [
  {
    sourceUrl: "https://bywinona.com/product",
    observedAt: READ_AT,
    sourceType: "operator_screenshot",
    extracted:
      "Winona cash-pay: HRT Body Cream $149/mo, Estradiol Cream $119, Estrogen Patch $119, Progesterone $49, DHEA Cream $49, Estriol Vaginal Cream $39, Testosterone Cream $149, HRT+DHEA $199; $0 online visit and messaging; unlimited follow-ups; no labs required to start; HSA/FSA eligible. 38 states + Puerto Rico (bywinona.com/online-menopause-specialists). Out-of-network with all insurers incl Medicare/Medicaid; does not bill insurance; superbill not found publicly. Cancel/pause anytime. Async intake; own pharmacies, shipped.",
    verificationStatus: "verified",
    assumptions:
      "Prices read from the product page; state list from the online-menopause-specialists page. careModalities (telehealth + async_messaging) inferred from 'online visit and messaging' and 'async intake'. Read date 2026-12-24, no clock time recorded.",
  },
  {
    sourceUrl: "https://evernow.com",
    observedAt: READ_AT,
    sourceType: "operator_screenshot",
    extracted:
      "Evernow: video visits covered by insurance; membership $49/mo, $39/mo billed quarterly ($117/3mo), $35/mo billed annually ($420/yr); first month free; 30-day money-back; pay-per-visit option exists, price not shown publicly. Medication separate, prescriptions to pharmacy of choice; labs when appropriate, billing not found publicly. All 50 + DC. Most major plans (Aetna, Anthem, BCBS, Cigna, Oscar, UHC, regional); Medicare/Medicaid varies; membership may be HSA/FSA eligible. Cancel anytime, auto-renews.",
    verificationStatus: "verified",
    assumptions:
      "Operator file recorded no specific Evernow page URL; sourceUrl set to the site root. Modelled as hybrid per the brief. Read date 2026-12-24, no clock time recorded.",
  },
  {
    sourceUrl: "https://myalloy.com",
    observedAt: READ_AT,
    sourceType: "operator_screenshot",
    extracted:
      "Alloy cash-pay: Estradiol Pill $39.99/mo, Patch $100, Vaginal Cream $49.99, Progesterone $49.99, Gel $89.99, Vaginal Tablet $74.99; free delivery, ongoing care included, unlimited messaging; separate consult fee not shown publicly; lab policy not found publicly. All 50 + DC. Does not accept insurance; HSA/FSA accepted; superbill not found publicly. Cancel/pause anytime, subscriptions renew automatically.",
    verificationStatus: "verified",
    assumptions:
      "Operator file recorded no specific Alloy page URL; sourceUrl set to the site root. The brief mentioned a '$0 visit fee for both [Winona and Alloy]', but the operator file says Alloy's consult fee is 'not shown publicly', so Alloy's initial consult fee is left null (file governs). Read date 2026-12-24, no clock time recorded.",
  },
  {
    sourceUrl: "https://www.joinmidi.com/locations",
    observedAt: READ_AT,
    sourceType: "operator_screenshot",
    extracted:
      "Midi insurance: in-network with most major plans, most patients pay standard copay (varies); self-pay initial $250, follow-up $150; Medicare out-of-network; Medicaid not accepted; medication and labs separate. All 50 + DC (joinmidi.com/locations). Appointments within a week (claim, no live slots). External pharmacy wording and cancellation terms not found publicly.",
    verificationStatus: "verified",
    assumptions:
      "State list from the /locations page; pricing/insurance facts are not tied to a specific page URL in the file, so sourceUrl is kept at /locations. Read date 2026-12-24, no clock time recorded.",
  },
  {
    sourceUrl: "https://mavenclinic.com",
    observedAt: READ_AT,
    sourceType: "operator_screenshot",
    extracted:
      "Maven, two offers (do not merge): (1) Employer/health-plan Maven — no cost if eligible, no public individual price; (2) Maven Hormone Care — in-network across 475+ plans, typical copay ~$10/visit, self-pay $140/visit, prescriptions sent to your pharmacy. Medicare/Medicaid, state availability, lab billing and cancellation terms not found publicly. Book in minutes/within days (claim, no live slots). Board-certified menopause specialists/OB-GYNs.",
    verificationStatus: "verified",
    assumptions:
      "Operator file recorded no specific Maven page URL; sourceUrl set to the site root. State availability not found publicly -> left not_verified. $140 recorded as per-visit (no initial/follow-up split published). Read date 2026-12-24, no clock time recorded.",
  },
  {
    sourceUrl: "https://gennev.com",
    observedAt: READ_AT,
    sourceType: "operator_screenshot",
    extracted:
      "Gennev insurance: standard copay and deductible for initial and follow-up; self-pay doctor $250 initial / $199 follow-up; dietitian $199 / $119. In-network carriers incl Aetna, Anthem, Cigna in-network, Meritain, others; GHI/EmblemHealth out-of-network benefits. Medicare/Medicaid not found publicly; medication not included (same-day scripts to your pharmacy); lab billing not found publicly. All 50 states, all zip codes. Appointment in <1 week (claim, no live slots). Board-certified menopause-trained doctors + RDNs. Account required before booking.",
    verificationStatus: "verified",
    assumptions:
      "Operator file recorded no specific Gennev page URL; sourceUrl set to the site root. File says 'all 50' with no mention of DC, so DC is not included. Read date 2026-12-24, no clock time recorded.",
  },
];

// Deferred stub tables (brief §22) — empty and not built in v0.
export const MENOPAUSE_APPOINTMENTS: AppointmentAvailability[] = [];
export const MENOPAUSE_SERVICES: HealthcareService[] = [];

// ─────────────────────────────────────────────────────────────────────────
// Change log — mirrors PRICE_CHANGELOG: one dated, sourced entry per verified
// change to the records above. First entries record the v0 population.
// ─────────────────────────────────────────────────────────────────────────

export type AccessChangeKind =
  | "availability"
  | "pricing"
  | "insurance"
  | "inclusion"
  | "provider";

export type AccessChange = {
  date: IsoDate;
  providerId: string;
  kind: AccessChangeKind;
  /** What our record said before and after, in plain terms. */
  change: string;
  /** Where the new fact was read. */
  source: string;
};

export const MENOPAUSE_CHANGELOG: AccessChange[] = [
  {
    date: READ_DATE,
    providerId: "evernow",
    kind: "provider",
    change:
      "businessModel changed from cash_subscription to hybrid: Evernow frames as insurance-billed video visits + a tiered paid membership ($35–$49/mo), not pure cash-pay.",
    source: "https://evernow.com",
  },
  {
    date: READ_DATE,
    providerId: "winona",
    kind: "pricing",
    change:
      "v0 population: $0 visit; per-treatment cash prices $39–$149/mo (8 products); no labs required to start.",
    source: "https://bywinona.com/product",
  },
  {
    date: READ_DATE,
    providerId: "alloy",
    kind: "pricing",
    change:
      "v0 population: per-treatment cash prices $39.99–$100/mo (6 products); consult fee not shown publicly.",
    source: "https://myalloy.com",
  },
  {
    date: READ_DATE,
    providerId: "midi",
    kind: "pricing",
    change:
      "v0 population: insurance-variable (no single price) + self-pay sibling $250 initial / $150 follow-up; Medicaid not accepted; Medicare out-of-network.",
    source: "https://joinmidi.com",
  },
  {
    date: READ_DATE,
    providerId: "maven",
    kind: "pricing",
    change:
      "v0 population: dual offer modelled separately — Employer/health-plan ($0 if eligible, no public price) and Maven Hormone Care (self-pay $140/visit, in-network ~$10 copay). State availability not found publicly.",
    source: "https://mavenclinic.com",
  },
  {
    date: READ_DATE,
    providerId: "gennev",
    kind: "pricing",
    change:
      "v0 population: insurance-variable + self-pay doctor $250/$199 and dietitian $199/$119; all 50 states.",
    source: "https://gennev.com",
  },
];

/** Stable anchor for a change entry (feed/CSV will link to it when built). */
export const accessChangeId = (c: AccessChange) => `${c.date}-${c.providerId}-${c.kind}`;

// ─────────────────────────────────────────────────────────────────────────
// Verified-vs-latest dating — mirrors PRICE_INDEX_VERIFIED / LATEST_READ.
// ─────────────────────────────────────────────────────────────────────────

/**
 * Date of the last full operator verification pass over the Index. Set to
 * 2026-12-24: all 6 pilot providers were read on that date in one pass. A page
 * would print this as "verified as of" / schema dateModified.
 */
export const MENOPAUSE_INDEX_VERIFIED: IsoDate | null = "2026-12-24";

/**
 * Newest first-hand read of ANY provider or observation — the maximum dated
 * read across providers and the per-observation tables. Derived, so it cannot
 * be set by hand; null while nothing has been read. Label it "latest read",
 * never "verified" (one read, not a whole pass — same rule as the GLP-1 index).
 */
export const MENOPAUSE_LATEST_READ: IsoDate | null = (() => {
  const dates: IsoDate[] = [
    ...MENOPAUSE_PROVIDERS.map((p) => p.lastVerified),
    ...MENOPAUSE_AVAILABILITY.map((a) => a.verificationDate),
    ...MENOPAUSE_PRICING.map((p) => p.verificationDate),
    ...MENOPAUSE_INSURANCE.map((i) => i.verificationDate),
  ].filter((d): d is IsoDate => d !== null);
  return dates.length ? dates.sort().at(-1)! : null;
})();

// ─────────────────────────────────────────────────────────────────────────
// Derived helpers (no new data — computed from the records above)
// ─────────────────────────────────────────────────────────────────────────

/**
 * Verified-coverage counts for the Index. "Verified" means a dated,
 * confirmed observation — 'not_verified' rows and null dates are NOT counted
 * as coverage, and 'confirmed_unavailable' counts as verified-but-negative, not
 * as available (constraint §2). All zero while the scaffold is empty.
 */
export type CoverageSummary = {
  /** Providers with at least one dated availability row that is confirmed. */
  providersWithVerifiedAvailability: number;
  /** Distinct states with at least one 'confirmed_available' row. */
  statesConfirmedAvailable: number;
  /** Distinct states with at least one 'confirmed_unavailable' row. */
  statesConfirmedUnavailable: number;
  /** Providers with at least one dated pricing row. */
  providersWithVerifiedPricing: number;
  /** Providers with at least one dated insurance row. */
  providersWithVerifiedInsurance: number;
  /** Total pilot providers in the frame. */
  totalProviders: number;
};

export function coverageSummary(): CoverageSummary {
  const confirmedAvail = MENOPAUSE_AVAILABILITY.filter(
    (a) => a.availabilityStatus === "confirmed_available" && a.verificationDate !== null,
  );
  const confirmedUnavail = MENOPAUSE_AVAILABILITY.filter(
    (a) => a.availabilityStatus === "confirmed_unavailable" && a.verificationDate !== null,
  );
  const providersWithConfirmedAvail = new Set(
    MENOPAUSE_AVAILABILITY.filter(
      (a) =>
        (a.availabilityStatus === "confirmed_available" ||
          a.availabilityStatus === "confirmed_unavailable" ||
          a.availabilityStatus === "conditional") &&
        a.verificationDate !== null,
    ).map((a) => a.providerId),
  );
  return {
    providersWithVerifiedAvailability: providersWithConfirmedAvail.size,
    statesConfirmedAvailable: new Set(
      confirmedAvail.map((a) => a.state).filter((s): s is StateCode => s !== null),
    ).size,
    statesConfirmedUnavailable: new Set(
      confirmedUnavail.map((a) => a.state).filter((s): s is StateCode => s !== null),
    ).size,
    providersWithVerifiedPricing: new Set(
      MENOPAUSE_PRICING.filter((p) => p.verificationDate !== null).map((p) => p.providerId),
    ).size,
    providersWithVerifiedInsurance: new Set(
      MENOPAUSE_INSURANCE.filter((i) => i.verificationDate !== null).map((i) => i.providerId),
    ).size,
    totalProviders: MENOPAUSE_PROVIDERS.length,
  };
}

/** Provider lookup by id. */
export const menopauseProvider = (id: string): Provider | undefined =>
  MENOPAUSE_PROVIDERS.find((p) => p.id === id);

// ─────────────────────────────────────────────────────────────────────────
// Jurisdictions (50 states + DC + PR = 52) and the state→provider mapping.
//
// Felix frontend-contract rule: this is "52 jurisdictions", never "52 states".
// The list below is plain geographic reference data (codes + display names),
// not a provider fact — the same kind of reference as US_50 above. Coverage is
// derived ONLY from confirmed_available rows in MENOPAUSE_AVAILABILITY; a
// not_verified or null-state row (Maven) is never counted as coverage (§2).
// ─────────────────────────────────────────────────────────────────────────

export type JurisdictionKind = "state" | "district" | "territory";

export type Jurisdiction = {
  code: StateCode;
  name: string;
  kind: JurisdictionKind;
};

/** The 52 jurisdictions the Index reasons about: 50 states + DC + Puerto Rico. */
export const US_JURISDICTIONS: Jurisdiction[] = [
  { code: "AL", name: "Alabama", kind: "state" },
  { code: "AK", name: "Alaska", kind: "state" },
  { code: "AZ", name: "Arizona", kind: "state" },
  { code: "AR", name: "Arkansas", kind: "state" },
  { code: "CA", name: "California", kind: "state" },
  { code: "CO", name: "Colorado", kind: "state" },
  { code: "CT", name: "Connecticut", kind: "state" },
  { code: "DE", name: "Delaware", kind: "state" },
  { code: "FL", name: "Florida", kind: "state" },
  { code: "GA", name: "Georgia", kind: "state" },
  { code: "HI", name: "Hawaii", kind: "state" },
  { code: "ID", name: "Idaho", kind: "state" },
  { code: "IL", name: "Illinois", kind: "state" },
  { code: "IN", name: "Indiana", kind: "state" },
  { code: "IA", name: "Iowa", kind: "state" },
  { code: "KS", name: "Kansas", kind: "state" },
  { code: "KY", name: "Kentucky", kind: "state" },
  { code: "LA", name: "Louisiana", kind: "state" },
  { code: "ME", name: "Maine", kind: "state" },
  { code: "MD", name: "Maryland", kind: "state" },
  { code: "MA", name: "Massachusetts", kind: "state" },
  { code: "MI", name: "Michigan", kind: "state" },
  { code: "MN", name: "Minnesota", kind: "state" },
  { code: "MS", name: "Mississippi", kind: "state" },
  { code: "MO", name: "Missouri", kind: "state" },
  { code: "MT", name: "Montana", kind: "state" },
  { code: "NE", name: "Nebraska", kind: "state" },
  { code: "NV", name: "Nevada", kind: "state" },
  { code: "NH", name: "New Hampshire", kind: "state" },
  { code: "NJ", name: "New Jersey", kind: "state" },
  { code: "NM", name: "New Mexico", kind: "state" },
  { code: "NY", name: "New York", kind: "state" },
  { code: "NC", name: "North Carolina", kind: "state" },
  { code: "ND", name: "North Dakota", kind: "state" },
  { code: "OH", name: "Ohio", kind: "state" },
  { code: "OK", name: "Oklahoma", kind: "state" },
  { code: "OR", name: "Oregon", kind: "state" },
  { code: "PA", name: "Pennsylvania", kind: "state" },
  { code: "RI", name: "Rhode Island", kind: "state" },
  { code: "SC", name: "South Carolina", kind: "state" },
  { code: "SD", name: "South Dakota", kind: "state" },
  { code: "TN", name: "Tennessee", kind: "state" },
  { code: "TX", name: "Texas", kind: "state" },
  { code: "UT", name: "Utah", kind: "state" },
  { code: "VT", name: "Vermont", kind: "state" },
  { code: "VA", name: "Virginia", kind: "state" },
  { code: "WA", name: "Washington", kind: "state" },
  { code: "WV", name: "West Virginia", kind: "state" },
  { code: "WI", name: "Wisconsin", kind: "state" },
  { code: "WY", name: "Wyoming", kind: "state" },
  { code: "DC", name: "District of Columbia", kind: "district" },
  { code: "PR", name: "Puerto Rico", kind: "territory" },
];

/** Total jurisdictions reasoned about (52). Never phrased as "states". */
export const JURISDICTION_COUNT = US_JURISDICTIONS.length;

/** Display name for a jurisdiction code, or the raw code if unknown. */
export const jurisdictionName = (code: StateCode): string =>
  US_JURISDICTIONS.find((j) => j.code === code)?.name ?? code;

export type StateProviderCoverage = {
  code: StateCode;
  name: string;
  kind: JurisdictionKind;
  /** Provider ids with a dated confirmed_available row in this jurisdiction. */
  providerIds: string[];
};

/**
 * The full jurisdiction → confirmed-providers mapping, one entry per
 * jurisdiction (so every one is crawlable even with zero coverage). Only
 * confirmed_available rows with a verification date count; not_verified and
 * null-state rows (Maven) are excluded by construction (§2).
 */
export function providersByState(): StateProviderCoverage[] {
  const confirmed = MENOPAUSE_AVAILABILITY.filter(
    (a) =>
      a.availabilityStatus === "confirmed_available" &&
      a.verificationDate !== null &&
      a.state !== null,
  );
  return US_JURISDICTIONS.map((j) => ({
    code: j.code,
    name: j.name,
    kind: j.kind,
    providerIds: confirmed
      .filter((a) => a.state === j.code)
      .map((a) => a.providerId)
      // stable, de-duplicated order following the provider list
      .filter((id, i, arr) => arr.indexOf(id) === i)
      .sort(
        (x, y) =>
          MENOPAUSE_PROVIDERS.findIndex((p) => p.id === x) -
          MENOPAUSE_PROVIDERS.findIndex((p) => p.id === y),
      ),
  }));
}

/**
 * Providers whose state-by-state availability we could NOT verify from a public
 * page, so they carry one provider-level not_verified row instead of per-state
 * rows (Maven). These are NOT absent from the market — we simply have not
 * confirmed where they operate (§2). Surfaced so a page can show them honestly
 * rather than silently dropping them from the State Explorer.
 */
export function providersWithUnverifiedGeography(): string[] {
  return MENOPAUSE_AVAILABILITY.filter(
    (a) => a.state === null && a.availabilityStatus === "not_verified",
  ).map((a) => a.providerId);
}

/**
 * How a provider's confirmed footprint reads in prose, e.g. "50 states + DC",
 * "38 states + Puerto Rico", "50 states", or "Not verified" when geography was
 * not found publicly. Derived from confirmed_available rows only.
 */
export function coverageLabel(providerId: string): string {
  const rows = MENOPAUSE_AVAILABILITY.filter(
    (a) =>
      a.providerId === providerId &&
      a.availabilityStatus === "confirmed_available" &&
      a.state !== null,
  );
  if (rows.length === 0) return "Not verified";
  const codes = new Set(rows.map((a) => a.state as StateCode));
  const stateCount = [...codes].filter(
    (c) => US_JURISDICTIONS.find((j) => j.code === c)?.kind === "state",
  ).length;
  const extras = US_JURISDICTIONS.filter(
    (j) => j.kind !== "state" && codes.has(j.code),
  ).map((j) => (j.code === "DC" ? "DC" : j.name));
  const base = `${stateCount} states`;
  return extras.length ? `${base} + ${extras.join(" + ")}` : base;
}

/**
 * A short, honest price-basis label for one Pricing offer, for the comparison
 * matrix. Felix rule: a priceNotPublished / insurance_variable row renders as
 * "Varies by plan" — NEVER blank and NEVER $0. Cash and self-pay offers render
 * their published figures. Every string here traces to a Fee/tier already in
 * the model.
 */
export function priceBasisLabel(p: Pricing): string {
  const usd = (n: number) =>
    `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  if (p.priceNotPublished || p.pricingModel === "insurance_variable") {
    return "Varies by plan";
  }
  // Per-treatment cash menu (Winona, Alloy): show the published range.
  const treatAmts = (p.perTreatmentPrices ?? [])
    .map((t) => t.amount)
    .filter((n): n is number => n !== null);
  if (treatAmts.length) {
    const lo = Math.min(...treatAmts);
    const hi = Math.max(...treatAmts);
    return `${usd(lo)}–${usd(hi)}/mo per treatment`;
  }
  // Tiered membership (Evernow): show the published tier range.
  const tierAmts = (p.membershipTiers ?? [])
    .map((t) => t.monthlyAmount)
    .filter((n): n is number => n !== null);
  if (tierAmts.length) {
    const lo = Math.min(...tierAmts);
    const hi = Math.max(...tierAmts);
    return `${usd(lo)}–${usd(hi)}/mo membership`;
  }
  // Self-pay visit fees (Midi, Maven Hormone Care, Gennev): initial / follow-up.
  const init = p.initialConsultFee?.amount ?? null;
  const follow = p.followUpFee?.amount ?? null;
  if (init !== null && follow !== null) return `${usd(init)} initial / ${usd(follow)} follow-up`;
  if (init !== null) return `${usd(init)}/visit`;
  const sub = p.subscriptionFee?.amount ?? null;
  if (sub !== null) return `${usd(sub)}/mo`;
  // No published number of any kind: say so, never blank.
  return "Varies by plan";
}

/**
 * Guard for the cash-vs-insurance split (constraint §1): true when a Pricing
 * row is internally honest. An insurance_variable row with priceNotPublished
 * must have all Fee fields null AND no per-treatment / membership number; a row
 * that publishes no price must say so. Exposed so a later page/test can assert
 * the invariant instead of trusting it.
 */
export function pricingIsHonest(p: Pricing): boolean {
  const fees: Fee[] = [
    p.initialConsultFee,
    p.followUpFee,
    p.subscriptionFee,
    p.medicationPrice,
    p.labCost,
    p.requiredFees,
    p.upfrontPayment,
  ];
  const feeNumber = fees.some((f) => f !== null && f.amount !== null);
  const treatmentNumber = (p.perTreatmentPrices ?? []).some((t) => t.amount !== null);
  const membershipNumber = (p.membershipTiers ?? []).some((m) => m.monthlyAmount !== null);
  const anyNumber = feeNumber || treatmentNumber || membershipNumber;
  if (p.pricingModel === "insurance_variable") {
    // No single price may be asserted for an insurance-variable provider.
    return !anyNumber && p.priceNotPublished && p.varianceNote !== null;
  }
  if (p.priceNotPublished) {
    // Any row that declares no published price must not also carry a number.
    return !anyNumber && p.varianceNote !== null;
  }
  return true;
}
