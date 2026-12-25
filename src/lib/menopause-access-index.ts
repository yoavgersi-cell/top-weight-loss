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

/**
 * Whether a row is a full prescribing provider (counted in the prescribing
 * index and eligible for price ranking) or a benefit-gated COMPARATOR that has
 * no public menopause cash price and MUST never enter a price ranking (Teladoc,
 * Amwell). A comparator still carries honest dated rows, but `isPriceRankable`
 * excludes it so a "cheapest provider" view can never quote an urgent-care or
 * employer-benefit figure as a menopause price.
 */
export type ProviderRowClass = "prescribing" | "comparator";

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
  /**
   * Full prescribing provider vs benefit-gated comparator that must never enter
   * a price ranking (see ProviderRowClass / isPriceRankable).
   */
  rowClass: ProviderRowClass;
  /** Optional row-level caveat (local-only scope, no public price, name collision). */
  rowNote?: string | null;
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
// populating data does NOT include a provider). lastVerified is the read date;
// the 6 pilots were re-read 2026-12-25 in the expansion pass (lastVerified ->
// 2026-12-25), and 12 new prescribing providers + 2 comparators (rowClass) were
// added on 2026-12-25.
// ═════════════════════════════════════════════════════════════════════════

const SCAFFOLD_DATE: IsoDate = "2026-12-24";
/** The single operator read behind every populated row below. */
const READ_DATE: IsoDate = "2026-12-24";
/** No clock time was recorded in the operator file; midnight UTC stands in. */
const READ_AT: IsoTimestamp = "2026-12-24T00:00:00Z";
/**
 * The expansion read: a second dated operator read on 2026-12-25 (public pages
 * only) that added 12 new prescribing providers + 2 comparators and applied the
 * v0 corrections. New and corrected rows carry this date; held conflicts are
 * recorded, not published as verified.
 */
const READ_DATE_V1: IsoDate = "2026-12-25";
const READ_AT_V1: IsoTimestamp = "2026-12-25T00:00:00Z";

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
    // Re-read 2026-12-25 (existing-6-deepened pass).
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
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
    // Re-read 2026-12-25 (existing-6-deepened pass).
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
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
    // Re-read 2026-12-25 (existing-6-deepened pass).
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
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
    // Re-read 2026-12-25 (existing-6-deepened pass).
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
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
    // Re-read 2026-12-25 (existing-6-deepened pass).
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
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
    // Re-read 2026-12-25 (existing-6-deepened pass).
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  // ═══ EXPANSION 2026-12-25 — 12 new prescribing providers ═══
  {
    id: "hers",
    name: "Hers (menopause)",
    website: "https://www.forhers.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth", "async_messaging"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "hone",
    name: "Hone Health (women)",
    website: "https://honehealth.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "joi",
    name: "Joi Women's Wellness",
    website: "https://joiandblokes.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth", "async_messaging"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "pandia",
    name: "Pandia Health",
    website: "https://www.pandiahealth.com",
    businessModel: "hybrid",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth", "async_messaging"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "nurx",
    name: "Nurx (Solstice)",
    website: "https://www.nurx.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["async_messaging", "telehealth"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "wisp",
    name: "Wisp",
    website: "https://www.hellowisp.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["async_messaging", "telehealth", "phone"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "sesame",
    name: "Sesame (Sesame Care)",
    website: "https://sesamecare.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth", "async_messaging"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "plushcare",
    name: "PlushCare",
    website: "https://plushcare.com",
    businessModel: "hybrid",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "elektra",
    name: "Elektra Health",
    website: "https://www.elektrahealth.com",
    businessModel: "hybrid",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "stella",
    name: "Stella (Vira Health)",
    website: "https://us.onstella.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth", "async_messaging"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "interlude",
    name: "Interlude (local vaginal/urinary only)",
    website: "https://getinterlude.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["async_messaging", "telehealth"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    rowNote:
      "LOCAL vaginal/urinary (genitourinary syndrome of menopause) prescribing ONLY — does NOT offer systemic estrogen (own wording: 'we don't offer systemic estrogen'). Must not be compared head-to-head with systemic-HRT providers.",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "elevatemd",
    name: "Elevate MD (Cincinnati)",
    website: "https://www.elevatemd.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["in_person", "telehealth"],
    dateAdded: READ_DATE_V1,
    rowClass: "prescribing",
    rowNote:
      "No public price anywhere on women's/BHRT pages (priceNotPublished). Name-collision: elevatemd.com (Cincinnati) is NOT elevatemdclinic.com (Sarasota) or elevatemycare.com — confirm intended entity before publishing.",
    lastVerified: READ_DATE_V1,
  },
  // ═══ 2 comparators — benefit-gated, NOT price-ranked ═══
  {
    id: "teladoc",
    name: "Teladoc Health",
    website: "https://www.teladochealth.com",
    businessModel: "insurance_billing",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth", "phone"],
    dateAdded: READ_DATE_V1,
    rowClass: "comparator",
    rowNote:
      "Benefit-gated general primary care; no public menopause cash price. Comparator only — never enters price rankings (isPriceRankable === false).",
    lastVerified: READ_DATE_V1,
  },
  {
    id: "amwell",
    name: "Amwell",
    website: "https://patients.amwell.com",
    businessModel: "hybrid",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: ["telehealth"],
    dateAdded: READ_DATE_V1,
    rowClass: "comparator",
    rowNote:
      "General telehealth comparator; women's-health/menopause cash price not found. Comparator only — never enters price rankings (isPriceRankable === false).",
    lastVerified: READ_DATE_V1,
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

/** Winona: 37 states + Puerto Rico (Utah removed per FAQ correction, read 2026-12-25). */
const WINONA_JURISDICTIONS: StateCode[] = [
  "AZ", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID", "IL",
  "IN", "IA", "KY", "ME", "MD", "MA", "MI", "MN", "MO", "MT",
  "NE", "NV", "NH", "NJ", "NY", "NC", "OH", "OK", "OR", "PA",
  "SC", "TN", "TX", "VA", "WA", "WI", "WY", // 37 states (Utah removed per FAQ, 2026-12-25)
  "PR", // + Puerto Rico
];

/** Joi: estrogen/progesterone in 49 states — all except Mississippi. */
const JOI_STATES: StateCode[] = US_50.filter((c) => c !== "MS");

/**
 * Elektra: 15 uniquely named licensed states (its insurance page claims "16"
 * but lists Tennessee twice; Texas appears only in the insurance-by-state list,
 * not the licensed-states sentence — count conflict held in MENOPAUSE_CONFLICTS).
 */
const ELEKTRA_STATES: StateCode[] = [
  "CT", "NY", "FL", "MA", "PA", "NJ", "IL", "AZ",
  "GA", "OH", "IA", "NE", "TN", "MO", "OK",
];

function mkAvail(
  providerId: string,
  states: StateCode[],
  sourceUrl: string | null,
  evidenceNotes: string | null,
  date: IsoDate = READ_DATE,
  serviceType: string = "HRT prescribing (telehealth)",
  restrictions: string | null = null,
): GeographicAvailability[] {
  return states.map((state) => ({
    providerId,
    state,
    availabilityStatus: "confirmed_available" as const,
    serviceType,
    restrictions,
    sourceUrl,
    verificationDate: date,
    evidenceNotes,
  }));
}

export const MENOPAUSE_AVAILABILITY: GeographicAvailability[] = [
  ...mkAvail(
    "winona",
    WINONA_JURISDICTIONS,
    "https://bywinona.com/faq",
    "Operator read 2026-12-25 (FAQ): Winona lists 37 states + Puerto Rico; Utah is NOT listed (correction vs v0's 38).",
    READ_DATE_V1,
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
  // ═══ EXPANSION 2026-12-25 — availability for 12 new prescribing providers + 2 comparators ═══
  {
    providerId: "hers",
    state: null,
    availabilityStatus: "not_verified",
    serviceType: "HRT prescribing (telehealth)",
    restrictions: null,
    sourceUrl: "https://www.forhers.com/lp/mp-start",
    verificationDate: READ_DATE_V1,
    evidenceNotes:
      "Operator read 2026-12-25: LP says 'Not available in all 50 states. Prescription products require provider consultation.' No state list found publicly. Left not_verified (NOT a confirmed negative, §2).",
  },
  {
    providerId: "hone",
    state: null,
    availabilityStatus: "not_verified",
    serviceType: "HRT prescribing (telehealth)",
    restrictions: null,
    sourceUrl: "https://hrtwatchdog.com/reviews/hone-health",
    verificationDate: READ_DATE_V1,
    evidenceNotes:
      "Operator read 2026-12-25: secondary sources conflict — women's program 33 states vs Hone overall 37 states; the women's state list itself was not read. Held not_verified pending a primary list (§2).",
  },
  ...mkAvail(
    "joi",
    JOI_STATES,
    "https://joiandblokes.com/hrt-landing",
    "Operator read 2026-12-25: 'Prescribed in 49 states'; estrogen/progesterone available in all states except Mississippi. Testosterone is a narrower 34-state subset (see Evidence).",
    READ_DATE_V1,
    "HRT prescribing (estrogen/progesterone); testosterone narrower (34 states)",
  ),
  {
    providerId: "pandia",
    state: null,
    availabilityStatus: "not_verified",
    serviceType: "HRT prescribing (telehealth)",
    restrictions: null,
    sourceUrl: "https://www.pandiahealth.com/",
    verificationDate: READ_DATE_V1,
    evidenceNotes:
      "HELD CONFLICT (2026-12-25): Pandia's own pages give 3 prescribing-state counts. Homepage/menopause FAQ list 14 (AZ, CA, CO, FL, IL, MI, MN, NV, NY, OH, OR, PA, TX, WY); other pages add GA (15) and GA+TN (16). Not published as confirmed — held not_verified; see MENOPAUSE_CONFLICTS.",
  },
  {
    providerId: "nurx",
    state: null,
    availabilityStatus: "not_verified",
    serviceType: "HRT prescribing (telehealth, async)",
    restrictions: null,
    sourceUrl: "https://www.nurx.com/menopause-hrt",
    verificationDate: READ_DATE_V1,
    evidenceNotes:
      "Operator read 2026-12-25: no menopause-specific state list on fetched pages; secondary reports 'most states' / ~43 states for general Nurx. Held not_verified (§2).",
  },
  ...mkAvail(
    "wisp",
    US_50_DC,
    "https://www.hellowisp.com/products/menopause-consult",
    "Operator read 2026-12-25: 'Available in all 50 states'. Phone/video visit required (not async) in AR, DE, DC, KS, MS, NM, RI, VT, WV.",
    READ_DATE_V1,
    "HRT prescribing (telehealth/async)",
    "Phone/video required in AR, DE, DC, KS, MS, NM, RI, VT, WV",
  ),
  {
    providerId: "sesame",
    state: null,
    availabilityStatus: "not_verified",
    serviceType: "HRT prescribing (telehealth)",
    restrictions: null,
    sourceUrl: "https://sesamecare.com/service/menopause-treatment",
    verificationDate: READ_DATE_V1,
    evidenceNotes:
      "Operator read 2026-12-25: no menopause-specific state list on fetched page; general Sesame video care widely reported in all 50 states but provider availability varies. Held not_verified (§2).",
  },
  ...mkAvail(
    "plushcare",
    US_50_DC,
    "https://plushcare.com/condition/get-menopause-treatment-online",
    "Operator read 2026-12-25: 'Care in all 50 states + D.C.' (search-indexed PlushCare pages). General primary-care menopause route, not a menopause-specialist program.",
    READ_DATE_V1,
  ),
  ...mkAvail(
    "elektra",
    ELEKTRA_STATES,
    "https://elektrahealth.com/lp/insurance-billing/",
    "Operator read 2026-12-25: insurance page says 'licensed to see patients for clinical care in 16 states' but names only 15 unique (Tennessee listed twice); Texas appears in the insurance-by-state list but not the licensed-states sentence. The 15 uniquely named states are published here; count conflict in MENOPAUSE_CONFLICTS.",
    READ_DATE_V1,
  ),
  ...mkAvail(
    "stella",
    US_50,
    "https://us.onstella.com/begin/",
    "Operator read 2026-12-25: marketing claim 'Clinicians in all 50 states'. Insurance availability by state is behind account creation and is a separate HELD conflict (see Insurance / MENOPAUSE_CONFLICTS).",
    READ_DATE_V1,
  ),
  ...mkAvail(
    "interlude",
    US_50,
    "https://getinterlude.com/faq.html",
    "Operator read 2026-12-25: 'Our board-certified physicians are available in all 50 US states.' LOCAL vaginal/urinary (GSM) prescribing ONLY — Interlude does NOT offer systemic estrogen (own wording: 'we don't offer systemic estrogen').",
    READ_DATE_V1,
    "LOCAL vaginal/urinary (GSM) prescribing ONLY — no systemic estrogen",
    "No systemic estrogen offered (local GSM only)",
  ),
  {
    providerId: "elevatemd",
    state: null,
    availabilityStatus: "not_verified",
    serviceType: "BHRT prescribing (in-person Cincinnati + telemedicine)",
    restrictions: null,
    sourceUrl: "https://www.elevatemd.com/hrt-female--6a9d2",
    verificationDate: READ_DATE_V1,
    evidenceNotes:
      "Operator read 2026-12-25: primary women's/BHRT pages state no telehealth state list (a long list in page metadata is a form dropdown, NOT an availability claim). Secondary (getvial, Dec 2026) says telehealth to every state except AK, CA, HI (47) — unverified on primary. Held not_verified (§2). elevatemd.com (Cincinnati) is NOT elevatemdclinic.com / elevatemycare.com.",
  },
  // ── Comparators (benefit-gated; not price-ranked) ──
  {
    providerId: "teladoc",
    state: null,
    availabilityStatus: "not_verified",
    serviceType: "Benefit-gated Primary Care (comparator) / 24-7 urgent care",
    restrictions: null,
    sourceUrl: "https://www.teladochealth.com/helpcenter/faq",
    verificationDate: READ_DATE_V1,
    evidenceNotes:
      "Operator read 2026-12-25: visits available in US and Canada; provider licensed in patient's state; no state-by-state menopause/Primary-Care list found. Comparator row (no dedicated self-pay menopause program). Held not_verified (§2).",
  },
  {
    providerId: "amwell",
    state: null,
    availabilityStatus: "not_verified",
    serviceType: "General telehealth / women's health (comparator)",
    restrictions: null,
    sourceUrl: "https://patients.amwell.com/conditions/menopause",
    verificationDate: READ_DATE_V1,
    evidenceNotes:
      "Operator read 2026-12-25: secondary sources report nationwide/all 50 states; official women's-health state list not found on pages read. Comparator row. Held not_verified (§2).",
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
      { treatment: "HRT + DHEA", amount: 199, note: "$199/mo" },
    ],
    priceNotPublished: false,
    varianceNote: null,
    sourceUrl: "https://bywinona.com/product",
    // Corrected 2026-12-25: testosterone removed per FAQ ("Winona does not prescribe testosterone"); DHEA offered instead.
    verificationDate: READ_DATE_V1,
  },

  // ── Alloy — cash-pay, priced per treatment (refinement §C) ──
  {
    providerId: "alloy",
    pricingModel: "cash_subscription",
    offerName: null,
    initialConsultFee: {
      amount: 49,
      note: "One-time $49 doctor fee (primary, myalloy.com/hrt, read 2026-12-25). Corrects v0 (previously not shown publicly / left null). 'Plan in as little as 12 hours'; unlimited messaging.",
    },
    followUpFee: null,
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: {
      amount: null,
      note: "Medication priced per treatment — see perTreatmentPrices; ongoing care, unlimited messaging and free delivery included",
    },
    labCost: {
      amount: null,
      note: "No labs (primary help, read 2026-12-25): 'you don't need to get bloodwork or lab tests in order to begin or continue treatment'; Alloy 'do not offer or facilitate lab testing' and clinicians do not order bloodwork. Not required and not offered.",
    },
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
    sourceUrl: "https://www.myalloy.com/hrt",
    // Corrected 2026-12-25: one-time $49 doctor fee set (was null); labs explicitly not required/offered.
    verificationDate: READ_DATE_V1,
  },

  // ── Evernow — hybrid: tiered membership + insurance-billed visits (§1, §D) ──
  {
    providerId: "evernow",
    pricingModel: "hybrid",
    offerName: "Membership + insurance-billed visits",
    initialConsultFee: {
      amount: null,
      note: "Video visits are billed to insurance; the patient's cost is the plan copay, which varies and is not published. A pay-per-visit option is $150/visit — carried on the Evernow 'Pay-per-visit (self-pay)' sibling row below, not folded here.",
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
      "Membership price IS published (tiered $35–$49/mo). The insurance-billed visit cost is the plan copay, which varies by plan/deductible/network and is not published. The pay-per-visit price ($150/visit) IS published (corrected 2026-12-25) and is carried on the 'Pay-per-visit (self-pay)' sibling row, not folded here.",
    sourceUrl: "https://evernow.com",
    verificationDate: READ_DATE,
  },
  // ── Evernow — pay-per-visit self-pay sibling (§A/§B; corrected 2026-12-25) ──
  {
    providerId: "evernow",
    pricingModel: "self_pay",
    offerName: "Pay-per-visit (self-pay)",
    initialConsultFee: {
      amount: 150,
      note: "$150/visit out-of-pocket (primary, read 2026-12-25): '20-minute consult with a menopause-trained clinician'; '90-day access to your personalized care plan and insurance-eligible medications'. Self-pay alternative to the membership + insurance path.",
    },
    followUpFee: null,
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: {
      amount: null,
      note: "Medication billed separately; prescriptions sent to the pharmacy of choice; price not published.",
    },
    labCost: { amount: null, note: "Labs ordered when appropriate; lab billing not found publicly." },
    requiredFees: null,
    promo: null,
    billingFrequency: "per visit",
    commitment: null,
    upfrontPayment: null,
    priceNotPublished: false,
    varianceNote: null,
    sourceUrl: "https://www.evernow.com/learn/evernow-membership-vs-pay-per-visit",
    verificationDate: READ_DATE_V1,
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
    commitment:
      "Self-pay path only. Medicaid/Medi-Cal patients cannot be treated even as self-pay patients (corrected 2026-12-25, primary).",
    upfrontPayment: null,
    priceNotPublished: false,
    varianceNote: null,
    sourceUrl: "https://joinmidi.com",
    verificationDate: READ_DATE_V1,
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
      note: "Self-pay $140 per visit (Maven Hormone Care). Maven does not publish a separate initial vs follow-up split — recorded as a per-visit price. In-network across 475+ plans with a typical copay about $10/visit (copay varies) — see Insurance. HELD PRICE-FRAMING CONFLICT (2026-12-25): page metadata/older secondary still show a '$150' Hormone Care Essentials (two-visit) framing — not merged; see MENOPAUSE_CONFLICTS.",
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
      "Self-pay $140/visit is published (current primary, mavenclinic.com/hormone-care). The in-network price is the plan copay (typically ~$10/visit, varies by plan) and is captured as an insurance fact, not asserted as a single price here. HELD PRICE-FRAMING CONFLICT (2026-12-25): older metadata/secondary show a '$150' Hormone Care Essentials (two-visit) framing — not merged; see MENOPAUSE_CONFLICTS.",
    sourceUrl: "https://www.mavenclinic.com/hormone-care",
    verificationDate: READ_DATE_V1,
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
  // ═══ EXPANSION 2026-12-25 — pricing for the 12 new prescribing providers + 2 comparators ═══
  // Hers — cash; NO primary published price (LP shows none). Secondary blog figures kept in notes → priceNotPublished.
  {
    providerId: "hers",
    pricingModel: "cash_subscription",
    offerName: null,
    initialConsultFee: { amount: null, note: "No separate consult/membership fee found publicly for menopause; intake-first flow, price not shown on the sales LP." },
    followUpFee: null,
    subscriptionFee: { amount: null, note: "One subscription price (includes platform, pharmacy medicine charge, provider fee) per secondary; exact figure not on the LP." },
    medicationInclusion: "yes",
    medicationPrice: { amount: null, note: "Secondary only (Hers blog updated 2025-12-23, via findmyhrt/thehrtindex): 'Oral medications start at $79 a month with a 12-month plan, while patches start at $134 a month with a 12-month plan.' Not shown on the primary sales LP; whether progesterone/vaginal cream are included is unconfirmed." },
    labCost: { amount: null, note: "Menopause lab requirement/cost not found publicly on the LP." },
    requiredFees: null,
    promo: null,
    billingFrequency: "monthly (12-month plan per secondary)",
    commitment: "Auto-renews unless cancelled >=2 days before renewal (secondary); partly used periods generally not refunded.",
    upfrontPayment: null,
    priceNotPublished: true,
    varianceNote: "Highest verification risk in the set: the sales landing page shows NO price (intake-first). The only figures ($79/mo oral, $134/mo patches, each on a 12-month plan) are SECONDARY (Hers blog) and plan-gated, so no single price is published as verified. Numbers kept in notes, not asserted as a quotable fee.",
    sourceUrl: "https://www.forhers.com/lp/mp-start",
    verificationDate: READ_DATE_V1,
  },
  // Hone Health (women) — cash; Premium membership + separate meds + required $65 labs.
  {
    providerId: "hone",
    pricingModel: "cash_subscription",
    offerName: "Premium (Women)",
    initialConsultFee: { amount: null, note: "Initial consult included in Premium; initial lab panel $65 (see labCost). 'Cost to Start Treatment: From $220' (Premium first month + initial panel)." },
    followUpFee: { amount: 0, note: "Follow-up consults/labs included in Premium (secondary: panels ~every 90 days)." },
    subscriptionFee: { amount: 155, note: "Premium (Women) $155/month — the tier that includes hormone therapy. Basic $25/mo does NOT include HRT (optional $100 consult for women on Basic)." },
    medicationInclusion: "no",
    medicationPrice: { amount: null, note: "Medications billed separately after medical review — see perTreatmentPrices. All-in example (secondary): $155 + $58 = $213/mo." },
    labCost: { amount: 65, note: "Required initial lab panel $65 (50+ biomarkers) before/at start; follow-up labs included in Premium." },
    requiredFees: null,
    promo: null,
    billingFrequency: "monthly",
    commitment: "No long-term commitment: 'Cancel anytime.' Membership cancellation effective on submission, no partial-month refunds (secondary); cancelling a prescription is separate from cancelling membership.",
    upfrontPayment: { amount: 220, note: "'Cost to Start Treatment: From $220' (initial $65 panel + first month)." },
    perTreatmentPrices: [
      { treatment: "Estradiol gel", amount: 58, note: "~$58/mo (Hone help / secondary, est. monthly)" },
      { treatment: "Estradiol patch", amount: 58, note: "~$58/mo; 'Currently unavailable due to a national shortage'" },
      { treatment: "Compounded oral progesterone", amount: 49, note: "~$49/mo (compounded)" },
      { treatment: "Progesterone cream", amount: 79, note: "~$79/mo (compounded)" },
      { treatment: "Bi-Est cream", amount: 80, note: "~$80/mo (compounded)" },
      { treatment: "Vaginal estradiol cream (Estrace)", amount: 40, note: "~$40/mo" },
      { treatment: "Vaginal inserts (Vagifem)", amount: 65, note: "~$65/mo" },
      { treatment: "Compounded testosterone injection", amount: 28, note: "from $28/vial (compounded)" },
      { treatment: "Testosterone cream", amount: 60, note: "~$60/mo (compounded)" },
    ],
    membershipTiers: [
      { monthlyAmount: 25, note: "Basic $25/mo — does NOT include hormone therapy" },
      { monthlyAmount: 155, note: "Premium (Women) $155/mo — includes HRT care, live consults, follow-up labs" },
    ],
    priceNotPublished: false,
    varianceNote: "Headline-vs-true-cost: $155/mo Premium EXCLUDES medication and the $65 initial labs; realistic start 'From $220'. Medication prices are est. monthly from Hone help (primary) + secondary (hrtwatchdog, read Dec 24 2026).",
    sourceUrl: "https://help.honehealth.com/hc/en-us/articles/40162170336535-Hone-Health-Medications-Available-for-Women",
    verificationDate: READ_DATE_V1,
  },
  // Joi Women's Wellness — cash care (free intake), per-hormone meds, quarterly billing.
  {
    providerId: "joi",
    pricingModel: "cash_subscription",
    offerName: null,
    initialConsultFee: { amount: 0, note: "'No membership, and nothing to pay to find out.' 'Complete a free medical intake.' (primary, 2026-12-25)" },
    followUpFee: { amount: 0, note: "Ongoing clinician guidance, check-ins and secure messaging included; no separate care fee for estrogen/progesterone; testosterone program has no separate care fee." },
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: { amount: null, note: "Priced per hormone, quarterly billed — see perTreatmentPrices. Estrogen/progesterone/thyroid Rx 'may be sent to your local pharmacy, where you can use your insurance benefits.'" },
    labCost: { amount: null, note: "Estrogen/progesterone: 'Not [required] to get started' (clinician may order if history/state requires; cost then not found publicly). Testosterone: labs required (before + ~6-week follow-up, then ~6-monthly) and INCLUDED in the $99/mo testosterone program (2 labs/yr + 2 visits/yr)." },
    requiredFees: null,
    promo: null,
    billingFrequency: "quarterly (3-month) billing",
    commitment: "'All hormone plans renew automatically every 3 months... no minimum commitment or cancellation fee...'; cancel before next billing date; effect at end of paid 3-month period; partial periods not refunded. NOTE: current page supersedes an older secondary model ($50/mo care billed $150/qtr + $149-$699 lab panel) — verify at checkout.",
    upfrontPayment: null,
    perTreatmentPrices: [
      { treatment: "Estrogen capsules", amount: 49, note: "$49/mo ($147/quarter)" },
      { treatment: "Estrogen cream", amount: 69, note: "$69/mo" },
      { treatment: "Estrogen patch", amount: 129, note: "$129/mo" },
      { treatment: "Progesterone capsules", amount: 34, note: "$34/mo ($102/quarter)" },
      { treatment: "Progesterone ER capsules", amount: 54, note: "$54/mo" },
      { treatment: "Progesterone cream", amount: 69, note: "$69/mo" },
      { treatment: "Vaginal estrogen cream", amount: 49, note: "$49/mo" },
      { treatment: "Vaginal estrogen suppository", amount: 59, note: "$59/mo" },
      { treatment: "Testosterone (injection/cream)", amount: 99, note: "$99/mo ($297/quarter) incl. medication + 2 labs/yr + 2 clinician visits/yr; 34 states only" },
    ],
    priceNotPublished: false,
    varianceNote: "Headline-vs-true-cost: '$49 estrogen' is quarterly-billed ($147/qtr) and progesterone is a separate charge. Testosterone is a different, narrower program (34 states). Model changed vs mid-2026 secondary — flagged for checkout verification, not held as a blocking conflict.",
    sourceUrl: "https://joiandblokes.com/hrt-landing",
    verificationDate: READ_DATE_V1,
  },
  // Pandia Health — cash membership tiers (published) + medication via insurance at pharmacy.
  {
    providerId: "pandia",
    pricingModel: "cash_subscription",
    offerName: "Membership (consult + follow-up)",
    initialConsultFee: { amount: null, note: "Consult + follow-up are bundled into the membership (see membershipTiers), not priced separately. 'Pandia Health does not accept insurance for the telehealth consults.'" },
    followUpFee: null,
    subscriptionFee: { amount: null, note: "Membership priced by cadence — see membershipTiers ($34.99-$69/mo)." },
    medicationInclusion: "no",
    medicationPrice: { amount: null, note: "'Cost of medication not included in membership fee.' 'As low as $0 with insurance. Self-pay prices are affordable.' Specific self-pay menopause med prices not found publicly. No testosterone, no pellets; FDA-approved only." },
    labCost: { amount: null, note: "Not required: 'Pandia does not require lab work or blood tests.' Doctor may recommend; cost then not stated." },
    requiredFees: null,
    promo: null,
    billingFrequency: "monthly / quarterly / annual",
    commitment: "'Cancel at anytime' BUT 'Cancelations must be made 30 days prior to next billing period' and a $150 minimum applies (consent terms: auto-renew, 30 days' written notice, $150 minimum — if cancelled before paying $150 total, charged the difference). Cancellation trap flagged.",
    upfrontPayment: null,
    membershipTiers: [
      { monthlyAmount: 69, note: "$69/month (monthly)" },
      { monthlyAmount: 59, note: "$59/month billed every 3 months ($177/3mo)" },
      { monthlyAmount: 34.99, note: "$34.99/month billed annually ($419.88/year)" },
    ],
    priceNotPublished: false,
    varianceNote: "Membership tiers ARE published ($34.99-$69/mo); the $34.99 figure is the annual-billed plan. Medication is separate and 'as low as $0 with insurance' — not quotable up front. State count and TRICARE acceptance are HELD conflicts (see MENOPAUSE_CONFLICTS) but do not affect these published membership prices.",
    sourceUrl: "https://www.pandiahealth.com/blog/how-much-does-pandia-health-cost/",
    verificationDate: READ_DATE_V1,
  },
  // Nurx (Solstice) — HELD price conflict ($65.99 vs $95; exact price quiz-gated) -> not published as one figure.
  {
    providerId: "nurx",
    pricingModel: "cash_subscription",
    offerName: "Solstice All-in-1 HRT",
    initialConsultFee: { amount: null, note: "No separate consult fee on fetched pages; 'unlimited clinician-led care'/messaging presented as included. A 'free consult' appears only in older secondary — not in 2026-12-25 page text." },
    followUpFee: null,
    subscriptionFee: { amount: null, note: "Monthly price CONFLICTS across live surfaces — see varianceNote. Not published as a single figure." },
    medicationInclusion: "unknown",
    medicationPrice: { amount: null, note: "Presented as included (bioidentical estradiol + micronized progesterone if needed, home delivery), BUT secondary sources report a footnote that prescription costs/labs/OTC are NOT included — unreconciled. Individual med prices not found publicly." },
    labCost: { amount: null, note: "Lab requirement/cost not found publicly on fetched menopause pages; secondary: lab work not included." },
    requiredFees: null,
    promo: { amount: null, note: "'Guaranteed or it's free' / '100% Satisfaction Guarantee' (asterisked)." },
    billingFrequency: "monthly (per claim)",
    commitment: "General Nurx policy: cancel >=48h before next billing date; cannot stop an already-processing/shipped order; sales windows tight. Menopause-specific renewal term not found publicly.",
    upfrontPayment: null,
    priceNotPublished: true,
    varianceNote: "HELD CONFLICT (2026-12-25): 'from $65.99/month' (nurx.com/menopause-hrt) vs 'can now be started for as low as $95/mo' / 'Starting at $95/mo' (new.nurx.com/hrt). Exact personalized price is quiz-gated (90-second quiz -> plan). Medication-inclusion also disputed. No single price published as verified — see MENOPAUSE_CONFLICTS.",
    sourceUrl: "https://www.nurx.com/menopause-hrt",
    verificationDate: READ_DATE_V1,
  },
  // Wisp — cash; $33/mo billed $99 quarterly; meds separate at local pharmacy.
  {
    providerId: "wisp",
    pricingModel: "cash_subscription",
    offerName: "Menopause & Perimenopause Consult",
    initialConsultFee: { amount: null, note: "Consult, follow-ups and monthly Care Team access bundled in the subscription (see membershipTiers). A '$25 consult fee' applies ONLY if every prescription in the order is declined (Wisp FAQ)." },
    followUpFee: { amount: 0, note: "Follow-ups included in the subscription." },
    subscriptionFee: { amount: 33, note: "'Starting at $33 / month', billed $99 every 3 months (quarterly) per FAQ — confirm amount due today at checkout." },
    medicationInclusion: "no",
    medicationPrice: { amount: null, note: "Separate, paid at local pharmacy (pharmacy/insurance/discount-card dependent; GoodRx/discount card mentioned). Prices not found publicly. Options: estradiol patch, topical estradiol gel, oral estradiol/norethindrone acetate, oral micronized progesterone, oral Provera." },
    labCost: { amount: null, note: "No lab testing ordered/performed through the consult (secondary); a normal mammogram within 24 months reportedly required for systemic hormones (secondary) — cost/ordering not found publicly." },
    requiredFees: { amount: 25, note: "$25 consult fee charged only if all prescriptions in the order are declined (no treatment prescribed)." },
    promo: null,
    billingFrequency: "quarterly (every 3 months)",
    commitment: "Quarterly auto-renewal; cancel via email >=48h before next renewal (requests <48h 'will not be honored'); 'All sales and payments... are final... not subject to refund' (with stated exceptions per secondary).",
    upfrontPayment: { amount: 99, note: "$99 billed every 3 months (= $33/mo)." },
    membershipTiers: [
      { monthlyAmount: 33, note: "$33/mo billed $99 quarterly (3-month access)" },
    ],
    priceNotPublished: false,
    varianceNote: "'$33/mo' is a quarterly subscription ($99 every 3 months); medication is a separate pharmacy cost not included. The $33-vs-$99 framing is reconciled (not a held conflict).",
    sourceUrl: "https://www.hellowisp.com/products/menopause-consult",
    verificationDate: READ_DATE_V1,
  },
  // Sesame — HELD price conflict ($69 vs $59/$49; JS-rendered/quiz-gated) -> not published as one figure.
  {
    providerId: "sesame",
    pricingModel: "cash_subscription",
    offerName: "Menopause subscription",
    initialConsultFee: { amount: null, note: "Subscription includes video visits + unlimited messaging; no separate consult price on the fetched page. Follow-up visit price outside subscription not found publicly." },
    followUpFee: null,
    subscriptionFee: { amount: null, note: "Monthly subscription price CONFLICTS by surface/date — see varianceNote. Not published as a single figure." },
    medicationInclusion: "no",
    medicationPrice: { amount: null, note: "'medication costs are not included in the subscription price and will vary based on your insurance status and pharmacy.' Preferred pharmacy; prescription savings card provided. Prices not found publicly." },
    labCost: { amount: null, note: "'Basic lab work is included, if necessary.' Named panel if ordered (CBC, HbA1c, thyroid, lipid, CMP). Patient pays lab directly in NY/NJ/RI (Quest) and ND (any lab) — amount not found publicly." },
    requiredFees: null,
    promo: null,
    billingFrequency: "monthly subscription",
    commitment: "Cancel >=3h before initial visit for full refund; no refund for first month once initial visit occurs; self-cancel anytime before next billing cycle; prior months non-refundable.",
    upfrontPayment: null,
    priceNotPublished: true,
    varianceNote: "HELD CONFLICT (2026-12-25): headline '$69/mo' was search-indexed but did NOT appear in fetched page text (JS-rendered). HRT Watchdog recorded $59/mo (Oct 26-Dec 3 2026) then $69/mo (Dec 7-24 2026); earlier secondary $59/mo standard, $49/mo Costco members, some surfaces $54/$99. No single price published as verified — see MENOPAUSE_CONFLICTS.",
    sourceUrl: "https://sesamecare.com/service/menopause-treatment",
    verificationDate: READ_DATE_V1,
  },
  // PlushCare — cash membership + self-pay visit (published), plus in-network insurance-variable sibling.
  {
    providerId: "plushcare",
    pricingModel: "cash_subscription",
    offerName: "Membership + self-pay visit",
    initialConsultFee: { amount: 129, note: "'Initial visits are $129.' cash (self-pay, when not using in-network insurance)." },
    followUpFee: { amount: null, note: "Cash follow-up visit price not found publicly on fetched pages (secondary: $129/visit — verify)." },
    subscriptionFee: { amount: 19.99, note: "Membership '$19.99/month' (you + up to 5 family members; unlimited Care Team messaging; Rx discount card; lab discounts). First 30 days free (secondary); $149/year annual option (search-indexed)." },
    medicationInclusion: "no",
    medicationPrice: { amount: null, note: "Separate, any local pharmacy. Example (HRT page): pills '$130-$240 per month'; with insurance ~$30 average copay. Dose/product basis unstated. No injection/pellet therapy." },
    labCost: { amount: null, note: "Not included; membership gives lab discounts (secondary: selected Quest tests $15 each with order). Mammogram may be requested before HRT; cost not found publicly." },
    requiredFees: null,
    promo: { amount: null, note: "First 30 days of membership free (secondary)." },
    billingFrequency: "membership monthly or annual; visits per-visit",
    commitment: "Membership auto-renews, 'Cancel anytime' before renewal; monthly fees non-refundable, annual refund within 7 days; late-cancel/no-show $75 (secondary).",
    upfrontPayment: null,
    membershipTiers: [
      { monthlyAmount: 19.99, note: "$19.99/mo membership" },
      { monthlyAmount: null, note: "$149/year annual membership option (search-indexed)" },
    ],
    priceNotPublished: false,
    varianceNote: "General virtual primary care, NOT a menopause-specialist program ('PlushCare doctors cannot treat all cases of menopause'). $129 is the cash visit; in-network copay is handled on the insurance-variable sibling row.",
    sourceUrl: "https://plushcare.com/condition/get-menopause-treatment-online",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "plushcare",
    pricingModel: "insurance_variable",
    offerName: "In-network insurance visit",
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
    varianceNote: "'Most patients with in-network insurance pay $30 or less!' per visit — the amount varies by plan/deductible/network and is not a single quotable price. The $19.99/mo membership and $129 cash visit are separate (cash row). Original Medicare Part B not accepted since 2026-01-01; Medicaid not billed.",
    sourceUrl: "https://plushcare.com/condition/get-menopause-treatment-online",
    verificationDate: READ_DATE_V1,
  },
  // Elektra Health — in-network insurance-variable + out-of-network cash-pay sibling.
  {
    providerId: "elektra",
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
    varianceNote: "'If you're in-network with Elektra, you'll just have to pay the cost of your regular copay or coinsurance' — clinicians are typically specialists, so the specialist copay applies; amount varies by plan. Labs and medications billed separately. No membership fee for the education/community platform. No single up-front price.",
    sourceUrl: "https://elektrahealth.com/lp/insurance-billing/",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "elektra",
    pricingModel: "self_pay",
    offerName: "Out-of-network (cash-pay)",
    initialConsultFee: { amount: 249, note: "'the cash pay price is $249 for your initial visit (30 minutes)' (out-of-network, self-pay)." },
    followUpFee: { amount: 149, note: "'$149 for subsequent 15-minute visits.'" },
    subscriptionFee: { amount: 0, note: "'There is no membership fee for access to Elektra's private education and community platform.'" },
    medicationInclusion: "no",
    medicationPrice: { amount: null, note: "Separate: 'even if Elektra isn't covered by your insurance plan, your labs and medications likely will be.' No bundled medication price." },
    labCost: { amount: null, note: "Labs as needed, billed separately from the visit; specific panel/network/cash price not found publicly." },
    requiredFees: { amount: null, note: "Coaching $99/session if not covered by your plan ($0 if covered)." },
    promo: null,
    billingFrequency: "per visit",
    commitment: "Cancel >=24h in advance; $50 fee for <24h cancel, no-show, or >10 min late (practice policies, last updated 2025-06-25).",
    upfrontPayment: null,
    priceNotPublished: false,
    varianceNote: "FDA-approved only ('not compounded bioidentical hormones'). Ownership in transition: acquired by Flo Health (announced 2026-12-03); Flo Clinic formal launch planned early 2027; Elektra-branded booking/pricing pages still live on the read date.",
    sourceUrl: "https://elektrahealth.com/lp/insurance-billing/",
    verificationDate: READ_DATE_V1,
  },
  // Stella (Vira Health) — self-pay visit prices published ($200/$90); insurance framing HELD (see Insurance).
  {
    providerId: "stella",
    pricingModel: "self_pay",
    offerName: "Self-pay",
    initialConsultFee: { amount: 200, note: "'Initial visit: $200' (without insurance, public, no quiz)." },
    followUpFee: { amount: 90, note: "'Follow-up visits: $90 each' (without insurance)." },
    subscriptionFee: { amount: null, note: "No clinic membership fee stated; Stella app (unlimited coaching, tracking) unlocked after first visit. Included app duration not stated on the begin page (secondary: 12 months — verify)." },
    medicationInclusion: "no",
    medicationPrice: { amount: null, note: "'We send prescriptions to your preferred pharmacy. Your cost depends on your plan and pharmacy...' Not listed. FDA-approved hormonal and non-hormonal treatments positioned." },
    labCost: { amount: null, note: "'Most people don't need lab work to find out.' Lab price / whether Stella orders labs when needed not found publicly." },
    requiredFees: null,
    promo: null,
    billingFrequency: "per visit",
    commitment: "Appointment cancelled within 24h: $25 charge; >=24h: full refund; no-show $25. Subscription services: cancel before the cutoff shown at purchase (cutoff not public).",
    upfrontPayment: null,
    priceNotPublished: false,
    varianceNote: "Self-pay visit prices ($200 initial / $90 follow-up) are public and uncontested. Whether Stella ALSO bills insurance (marketing '~$45 average copay, in-network') is a HELD contradiction vs its Terms (cash-pay only, 14 Aug 2025) — handled in the Insurance table and MENOPAUSE_CONFLICTS, NOT folded into a clean insurance price here.",
    sourceUrl: "https://us.onstella.com/begin/",
    verificationDate: READ_DATE_V1,
  },
  // Interlude — LOCAL vaginal/urinary (GSM) prescribing ONLY; one-time $45 consult + per-product meds. NO systemic estrogen.
  {
    providerId: "interlude",
    pricingModel: "cash_subscription",
    offerName: "Local vaginal/urinary (GSM) — NO systemic estrogen",
    initialConsultFee: { amount: 45, note: "'Your initial treatment requires a one-time $45 online visit fee.' Covers up to 12 months or 6 refills, whichever comes first. (Checkout/account precedes the online assessment.)" },
    followUpFee: { amount: 25, note: "'Prescription renewal after one year or 6 refills: $25.' Follow-up messaging/check-ins included; separate follow-up visit fee not found." },
    subscriptionFee: null,
    medicationInclusion: "no",
    medicationPrice: { amount: null, note: "Priced per product; headline prices are FIRST-shipment, ongoing refills differ — see perTreatmentPrices. Free standard shipping." },
    labCost: { amount: null, note: "No lab requirement or lab price found on FAQ/product pages read." },
    requiredFees: null,
    promo: null,
    billingFrequency: "auto-ship every 2-3 months (by product) or selected frequency",
    commitment: "Automatic shipments CANNOT be turned off (can postpone or cancel entirely via Payments page). Cancellation deadline (secondary: >=2 business days before next shipment) and consult-refund rule ($45 not refunded; dispensed Rx non-returnable) to verify on primary.",
    upfrontPayment: { amount: 84, note: "First checkout = $45 consult + $39 first cream tube = $84 before tax/shipping (worked example from public prices)." },
    perTreatmentPrices: [
      { treatment: "Estradiol vaginal cream 0.01% (FDA-approved generic, 42.5g)", amount: 59, note: "$59/tube standard; FIRST tube $39; refills $39/tube (3), $49/tube (2), $59 (1); every 2 months" },
      { treatment: "Estradiol vaginal inserts 10mcg (FDA-approved generic of Vagifem, 18 inserts, 2-mo supply)", amount: 109, note: "$109 displayed (compare-at $129); refills $89/box (3), $99/box (2), $109 (1); every 2 months" },
      { treatment: "DHEA vaginal cream 2% (compounded, 30g)", amount: 69, note: "$69/tube refill; FIRST $49; every 3 months. Supply-length inconsistency in public copy (2 vs 3 months) — flagged." },
      { treatment: "Soothing Estradiol Cream 0.003% (compounded)", amount: null, note: "Secondary reports $49 first / $69 recurring; primary price page not opened — amount withheld pending primary verification." },
    ],
    priceNotPublished: false,
    varianceNote: "LOCAL vaginal/urinary (GSM) prescribing ONLY — Interlude does NOT offer systemic estrogen ('Systemic estrogen... we don't offer systemic estrogen.'). Mix of FDA-approved generics (estradiol cream/inserts) and compounded (DHEA cream, soothing cream). Headline product prices are first-shipment, not ongoing.",
    sourceUrl: "https://getinterlude.com/faq.html",
    verificationDate: READ_DATE_V1,
  },
  // Elevate MD (Cincinnati) — prescribing BHRT practice, NO public price -> priceNotPublished / not verified.
  {
    providerId: "elevatemd",
    pricingModel: "cash_subscription",
    offerName: "BHRT (women)",
    initialConsultFee: { amount: null, note: "No consult fee published on public women's/BHRT pages; path is schedule-a-call/quiz." },
    followUpFee: null,
    subscriptionFee: null,
    medicationInclusion: "unknown",
    medicationPrice: { amount: null, note: "No medication price published. BHRT via creams, pills or injections ('We do not provide pellet treatments'); compounded vs FDA-approved not stated on primary pages — do NOT assume." },
    labCost: { amount: null, note: "Labs required: 'A blood draw tests 55 different biomarkers and hormones...' Lab price not found ('Our blood work pricing is exclusive for patients of Elevate MD')." },
    requiredFees: null,
    promo: null,
    billingFrequency: null,
    commitment: "Women's terms not found. Same-practice men's page: 'no locked in contracts, you just pay for the 3 months of medications and services that you request' — not a published figure; applicability to women's BHRT not confirmed.",
    upfrontPayment: null,
    priceNotPublished: true,
    varianceNote: "NO public price anywhere on the women's/BHRT pages read (2026-12-25) — the set's clearest price-transparency negative. Secondary (getvial, Dec 1 2026): 'Pricing: Not publicly listed'. Name-collision: elevatemd.com (Cincinnati) is NOT elevatemdclinic.com (Sarasota) or elevatemycare.com — do not import their prices. BHRT marketing claims (reduces cancer/heart-disease/Alzheimer's risk) flagged for medical-reviewer scrutiny.",
    sourceUrl: "https://www.elevatemd.com/hrt-female--6a9d2",
    verificationDate: READ_DATE_V1,
  },
  // Teladoc — COMPARATOR (benefit-gated); NOT price-ranked. No public menopause price.
  {
    providerId: "teladoc",
    pricingModel: "insurance_variable",
    offerName: "Benefit-gated Primary Care (comparator)",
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
    varianceNote: "COMPARATOR, not price-ranked. No dedicated self-pay menopause/HRT program found publicly (2026-12-25); menopause is handled, if at all, via benefit-gated Primary Care (Primary360) when the employer/health plan includes it. Self-pay 24/7 Care is $89/visit but that is URGENT CARE, not menopause/Primary Care — do NOT use $89 as a menopause price. General Medical 'as low as $0 per visit with insurance'. Cost depends on employer/plan design.",
    sourceUrl: "https://www.teladochealth.com/helpcenter/faq",
    verificationDate: READ_DATE_V1,
  },
  // Amwell — COMPARATOR (general telehealth); NOT price-ranked. No public menopause cash price.
  {
    providerId: "amwell",
    pricingModel: "insurance_variable",
    offerName: "General telehealth women's health (comparator)",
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
    varianceNote: "COMPARATOR, not price-ranked. Women's-health/menopause visit price NOT found on official menopause or women's-health pages (2026-12-25). Do NOT assign the urgent-care figure ('$79 or less', Google Play listing) to a menopause visit; secondary therapy/psychiatry figures conflict. No menopause membership found. 'Many major carriers cover Amwell visits' — enter insurance to see price.",
    sourceUrl: "https://patients.amwell.com/conditions/menopause",
    verificationDate: READ_DATE_V1,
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
      "In-network with most major plans; most patients pay their standard copay (varies). Medicare: 'Midi is not covered by Medicare or any Medicare-related insurance plan.' Medicaid (corrected 2026-12-25, primary joinmidi.com/chalenejohnson): 'We cannot treat Medicaid or Medi-Cal patients at this time, even as self-pay patients.'",
    medicare: "no",
    medicaid: "no",
    selfPay: true,
    sourceUrl: "https://joinmidi.com/chalenejohnson",
    verificationDate: READ_DATE_V1,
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
  // ═══ EXPANSION 2026-12-25 — insurance for the new rows ═══
  {
    providerId: "hers",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions: "'Insurance isn't required' (primary LP). Secondary (findmyhrt/thehrtindex reading Hers terms/help, Dec 2026): does not bill commercial insurance/Medicare/Medicaid, not enrolled. HSA/FSA eligibility for menopause is ambiguous (secondary: help center names only weight loss). Superbill not found publicly.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://www.forhers.com/lp/mp-start",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "hone",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions: "'Hone currently doesn't accept insurance' (secondary quoting Hone); no prior auths. Medicare/Medicaid not found publicly (infer cash-only). HSA/FSA accepted (secondary). Superbill not found publicly.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://hrtwatchdog.com/reviews/hone-health",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "joi",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions: "'we do not bill insurance directly'; but estrogen/progesterone/thyroid Rx 'may be sent to your local pharmacy, where you can use your insurance benefits.' Medicare/Medicaid: secondary (July 2026 terms) says not enrolled in either — recheck under new model. HSA/FSA via Flex. Superbill not found publicly.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://joiandblokes.com/hrt-landing",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "pandia",
    insuranceCategory: "commercial",
    namedInsurer: null,
    acceptanceStatus: "accepts",
    coverageConditions: "Insurance for MEDICATION ONLY (partner pharmacy), NOT for telehealth consults. Named (cost article): Aetna, Cigna, UnitedHealthcare, Anthem, LA Care, FamilyPact, OptumRx. Not accepted: Cal Optima, Humana, Kaiser, Sunshine Health, StayWell. TRICARE: HELD CONFLICT — accepted (cost article) vs not accepted (menopause-page FAQ). Medicaid for medication in AZ, CA, CO, MD, MI, OH, PA (page; cost article says '7 states'). Medicare not found publicly. HSA/FSA yes for membership. Superbill not found publicly.",
    medicare: "unknown",
    medicaid: "yes",
    selfPay: true,
    sourceUrl: "https://www.pandiahealth.com/blog/how-much-does-pandia-health-cost/",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "nurx",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions: "HSA/FSA eligible (both pages). No insurance list for Solstice found publicly ('Cost depends on your treatment plan, pharmacy, insurance coverage...'). Nurx generally 'cannot serve patients enrolled in Medicare, Medicaid, Tricare or their affiliated managed care plans' (secondary, checked 2026-12-23) — verify on terms before publishing as absolute. Superbill not found publicly.",
    medicare: "no",
    medicaid: "no",
    selfPay: true,
    sourceUrl: "https://www.nurx.com/menopause-hrt",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "wisp",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions: "'Wisp does not accept insurance for online consults or prescriptions' (FAQ); you can apply insurance to MEDICATION costs at your local pharmacy. 'Wisp is not contracted with Medicaid or Medicare at this time.' HSA/FSA accepted at checkout (receipt for reimbursement). Superbill not found publicly.",
    medicare: "no",
    medicaid: "no",
    selfPay: true,
    sourceUrl: "https://hellowisp.com/learn/faq",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "sesame",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions: "'we do not bill health insurance in order to keep prices affordable.' Terms reportedly require certifying you are NOT a Medicare/Medicaid/TRICARE beneficiary (secondary quoting Sesame terms updated 2026-06-08) — stronger than 'doesn't bill'; verify current terms. HSA/FSA: itemized bill provided (superbill-like); word 'superbill' not on fetched page. Medication/lab cost may be covered by patient's plan.",
    medicare: "no",
    medicaid: "no",
    selfPay: true,
    sourceUrl: "https://sesamecare.com/service/menopause-treatment",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "plushcare",
    insuranceCategory: "commercial",
    namedInsurer: null,
    acceptanceStatus: "accepts",
    coverageConditions: "In-network with many commercial plans (logos Aetna, Humana, Cigna; secondary adds BCBS/Anthem); 'Most patients with in-network insurance pay $30 or less!' Original Medicare Part B NOT accepted since 2026-01-01 (also cannot take cash from Part B patients); some Medicare Advantage accepted. Medicaid not billed/out of network. HSA/FSA eligible for visits/meds/labs (not membership) per secondary — verify. Superbill not found (bills in-network directly).",
    medicare: "unknown",
    medicaid: "no",
    selfPay: true,
    sourceUrl: "https://plushcare.com/condition/get-menopause-treatment-online",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "elektra",
    insuranceCategory: "commercial",
    namedInsurer: null,
    acceptanceStatus: "accepts",
    coverageConditions: "In-network with select commercial plans by state (Aetna, UnitedHealthcare, Cigna, EmblemHealth, Anthem BCBS, Oscar, Oxford, Horizon BCBS, Highmark, ConnectiCare, Fidelis, MetroPlusHealth, Molina, MVP, WellCare, Centivo, PA Health & Wellness, BCBS TX). Medicare: select plans/states (NY, CT, MA, FL, PA, NJ). Medicaid: select (NY, PA, NJ, + Aetna Better Health of IL). Affiliated practices hold 'over 60 commercial, Medicaid, and Medicare contracts' (Flo release). HSA/FSA yes. Superbill yes (out-of-network). No longer in-network with Healthfirst from 2026-09-30.",
    medicare: "yes",
    medicaid: "yes",
    selfPay: true,
    sourceUrl: "https://elektrahealth.com/lp/insurance-billing/",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "stella",
    insuranceCategory: "unknown",
    namedInsurer: null,
    acceptanceStatus: "not_verified",
    coverageConditions: "HELD CONTRADICTION (2026-12-25) — do NOT publish as settled: Marketing (us.onstella.com/begin) says in-network with 'hundreds of insurance plans', ~$45 average copay, HSA/FSA eligible, superbill if out-of-network. Terms of Service (LAST UPDATED 14 August 2025) say 'Vira Health does not accept commercial health insurance plans and is not enrolled with federal or state healthcare programs, such as Medicare and Medicaid' and that use is 'on a cash-pay basis'. A possible entity split (Vira Health, Inc. vs the PLLC medical groups) is NOT stated on the pages read — do not invent it. See MENOPAUSE_CONFLICTS.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://us.onstella.com/terms-and-conditions/",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "interlude",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions: "'We do not accept insurance at this time.' 'We have chosen not to accept insurance and are prioritizing price transparency and affordability instead.' Medicare/Medicaid not separately stated (refusal appears general — do not overstate). HSA/FSA accepted; receipt downloadable for reimbursement. External pharmacy allowed on request.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://getinterlude.com/faq.html",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "elevatemd",
    insuranceCategory: "self_pay_only",
    namedInsurer: null,
    acceptanceStatus: "does_not_accept",
    coverageConditions: "Same-practice men's page: 'Elevate MD does not accept insurance for blood work or hormone optimization therapy.' / 'We do not accept insurance or provide assistance with the use of insurance.' Women's page itself silent (scope-flagged). Medicare/Medicaid not found. HSA/FSA/CareCredit/receipts: secondary only — verify on primary.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://elevatemd.com/trt-for-men/",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "teladoc",
    insuranceCategory: "commercial",
    namedInsurer: null,
    acceptanceStatus: "varies_by_plan",
    coverageConditions: "Comparator. Covered via employer/health plan; General Medical 'as low as $0 per visit with insurance'. Self-pay 24/7 Care $89/visit (urgent care, not menopause). Secondary: 'We don't accept Medicare or Medicaid fee-for-service plans' (Teladoc insurance page as quoted Dec 2026). HSA/FSA/HRA for eligible plans. Menopause eligibility is benefit-specific and not found publicly.",
    medicare: "no",
    medicaid: "no",
    selfPay: true,
    sourceUrl: "https://www.teladochealth.com/helpcenter/faq",
    verificationDate: READ_DATE_V1,
  },
  {
    providerId: "amwell",
    insuranceCategory: "commercial",
    namedInsurer: null,
    acceptanceStatus: "varies_by_plan",
    coverageConditions: "Comparator. 'Many major carriers cover Amwell visits' — enter insurance to see your price. Medicare/Medicaid: CONFLICTING/not verified on official pages (one secondary says still does not accept Medicare/Medicaid; others say pages don't name them) — held unknown, not a flat no. HSA/FSA and superbill reported by secondary (ChoosingTherapy); official confirmation not found.",
    medicare: "unknown",
    medicaid: "unknown",
    selfPay: true,
    sourceUrl: "https://patients.amwell.com/services/womens-health",
    verificationDate: READ_DATE_V1,
  },
];

export const MENOPAUSE_EVIDENCE: Evidence[] = [
  {
    sourceUrl: "https://bywinona.com/product",
    observedAt: READ_AT,
    sourceType: "operator_screenshot",
    extracted:
      "Winona cash-pay: HRT Body Cream $149/mo, Estradiol Cream $119, Estrogen Patch $119, Progesterone $49, DHEA Cream $49, Estriol Vaginal Cream $39, HRT+DHEA $199 (Testosterone Cream $149 line REMOVED 2026-12-25 per FAQ: 'Winona does not prescribe testosterone'); $0 online visit and messaging; unlimited follow-ups; no labs required to start; HSA/FSA eligible. 38 states + Puerto Rico (bywinona.com/online-menopause-specialists). Out-of-network with all insurers incl Medicare/Medicaid; does not bill insurance; superbill not found publicly. Cancel/pause anytime. Async intake; own pharmacies, shipped.",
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
  // ═══ EXPANSION 2026-12-25 — evidence (corrections + new rows) ═══
  {
    sourceUrl: "https://bywinona.com/faq",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "FAQ: 'No, Winona does not prescribe testosterone' (DHEA offered instead). State list names 37 states + Puerto Rico and does NOT list Utah.",
    verificationStatus: "verified",
    assumptions:
      "Correction vs v0: testosterone $149 line removed; WINONA_JURISDICTIONS corrected 38->37 (Utah dropped). Read 2026-12-25.",
  },
  {
    sourceUrl: "https://www.myalloy.com/hrt",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "'One time $49 doctor fee'; 'Plan in as little as 12 hours'; 'Unlimited messaging'. Help: 'you don't need to get bloodwork or lab tests in order to begin or continue treatment'; 'We also do not offer or facilitate lab testing, and our clinicians do not order bloodwork on your behalf.' Help: 'At the moment, we are not prescribing Testosterone.'",
    verificationStatus: "verified",
    assumptions:
      "Correction vs v0: consult fee null->$49; labs explicitly not required and not offered. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://www.evernow.com/learn/evernow-membership-vs-pay-per-visit",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "'Or you can pay $150/visit out-of-pocket.'; '20-minute consult with a menopause-trained clinician'; '90-day access to your personalized care plan and insurance-eligible medications'.",
    verificationStatus: "verified",
    assumptions:
      "Correction vs v0: pay-per-visit $150 added on a self_pay sibling row (was 'not shown publicly'). Read 2026-12-25.",
  },
  {
    sourceUrl: "https://joinmidi.com/chalenejohnson",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "'Midi is not covered by Medicare or any Medicare-related insurance plan.' 'We cannot treat Medicaid or Medi-Cal patients at this time, even as self-pay patients.'",
    verificationStatus: "verified",
    assumptions:
      "Correction vs v0: Medicaid cannot be treated even as self-pay. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://www.mavenclinic.com/hormone-care",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "Live hormone-care page foregrounds per-visit insurance/self-pay ($10 typical copay / $140 self-pay); page metadata/older secondary still show a '$150' Hormone Care Essentials (two visits). 'Maven Hormone Care does not accept Medicaid, Medi-Cal, TRICARE, or original Medicare plans at this time.' 'does accept Medicare Advantage (Part C) plans'. Superbill available on request (out-of-network).",
    verificationStatus: "conflicting",
    assumptions:
      "HELD price-framing conflict: $140 kept as current primary per-visit figure; older $150 Essentials framing recorded in MENOPAUSE_CONFLICTS, not merged. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://www.forhers.com/lp/mp-start",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "LP: 'Feel better in 4-6 weeks* with access to treatment plans to help ease menopause symptoms.' Products: estradiol pill/patch, progesterone pill, estradiol vaginal cream. 'Insurance isn't required...'. 'Not available in all 50 states.' No price on LP. Secondary (Hers blog, 2025-12-23): oral from $79/mo, patches from $134/mo, each on a 12-month plan.",
    verificationStatus: "verified",
    assumptions:
      "Cash; no primary published price (intake-first). Secondary blog figures kept in notes; priceNotPublished=true. State list not found -> not_verified. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://help.honehealth.com/hc/en-us/articles/40162170336535-Hone-Health-Medications-Available-for-Women",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "Premium (Women) $155/month includes live consults + initial consult with $65 labs; 'Cost to Start Treatment: From $220'. Basic $25/mo (no HRT). 'Medications are billed separately after your medical review': estradiol gel/patch $58, compounded oral progesterone $49, progesterone cream $79, Bi-Est ~$80, vaginal Estrace $40, Vagifem $65, compounded testosterone injection from $28/vial, testosterone cream $60. Required initial labs $65 (50+ biomarkers).",
    verificationStatus: "verified",
    assumptions:
      "Cash. Prices from Hone help (primary) + secondary (hrtwatchdog, read Dec 24 2026). Women's state count 33 vs 37 conflict, list not read -> availability not_verified. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://joiandblokes.com/hrt-landing",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "'No membership, and nothing to pay to find out.' 'Complete a free medical intake.' Estrogen capsules $49/mo ($147/qtr), cream $69, patch $129; progesterone capsules $34/mo ($102/qtr), ER $54, cream $69; vaginal estrogen cream $49, suppository $59; testosterone injection/cream $99/mo ($297/qtr) incl med + 2 labs/yr + 2 visits/yr. 'Prescribed in 49 states'; estrogen/progesterone all except Mississippi; testosterone 34 states.",
    verificationStatus: "verified",
    assumptions:
      "Cash care, per-hormone meds quarterly-billed. 49-state estrogen/progesterone coverage published; testosterone narrower (34). Model changed vs mid-2026 secondary — flagged. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://www.pandiahealth.com/blog/how-much-does-pandia-health-cost/",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "Membership: $69/month monthly; $59/month 3-mo ($177); $34.99/month annual ($419.88). 'Cost of medication not included in membership fee.' 'As low as $0 with insurance.' 'Pandia does not require lab work or blood tests.' 'We do not prescribe compounded. We do not prescribe pellets nor testosterone.' Medicaid for medication in AZ/CA/CO/MD/MI/OH/PA. States: pages give 14/15/16. TRICARE accepted (cost article) vs not accepted (menopause FAQ).",
    verificationStatus: "conflicting",
    assumptions:
      "HELD: state count (14/15/16) and TRICARE acceptance conflict across Pandia's own pages -> availability not_verified, conflicts registered. Membership tiers published. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://www.nurx.com/menopause-hrt",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "nurx.com/menopause-hrt: 'from $65.99/month'; 'unlimited clinician-led care, and home delivery. HSA/FSA eligible. Guaranteed or it's free.' new.nurx.com/hrt: 'can now be started for as low as $95/mo'; 'Starting at $95/mo'; 'Take the quiz... Takes 90 seconds'. Secondary reports a footnote that prescription costs/labs/OTC are NOT included (unreconciled). Estradiol + estriol (estriol has no FDA-approved US product).",
    verificationStatus: "conflicting",
    assumptions:
      "HELD: $65.99 vs $95 starting price (quiz-gated); medication-inclusion disputed -> priceNotPublished, not_verified; conflict registered. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://www.hellowisp.com/products/menopause-consult",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "'Starting at $33 / month'; 'Includes consult, follow-ups, and monthly access to our Care Team.'; 'If prescribed, you will pay for medication at your local pharmacy.'; 'FSA & HSA Accepted'; 'Available in all 50 states'. Other surfaces: '$99' with 3-month access; FAQ: 'subscription plans are quarterly'. FAQ: '$25 consult fee' if all prescriptions declined; 'not contracted with Medicaid or Medicare'. Phone/video required in AR, DE, DC, KS, MS, NM, RI, VT, WV.",
    verificationStatus: "verified",
    assumptions:
      "Cash; $33/mo billed $99 quarterly (reconciled, not a held conflict). Meds separate at local pharmacy. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://sesamecare.com/service/menopause-treatment",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "Search-indexed headline '$69/mo' did NOT appear in fetched page text (JS-rendered). HRT Watchdog: $59/mo (Oct 26-Dec 3 2026) then $69/mo (Dec 7-24 2026); earlier $59 standard / $49 Costco / $54 / $99. Fetched text: 'Basic lab work is included, if necessary.'; 'medication costs are not included in the subscription price'; 'No insurance required'. Patient pays lab directly in NY/NJ/RI (Quest) and ND.",
    verificationStatus: "conflicting",
    assumptions:
      "HELD: subscription price conflicts by surface/date and is JS-rendered/quiz-gated -> priceNotPublished, not_verified; conflict registered. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://plushcare.com/condition/get-menopause-treatment-online",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "Membership '$19.99/month' (you + up to 5 family members); 'Initial visits are $129.'; 'Most patients with in-network insurance pay $30 or less!'; insurance logos Aetna/Humana/Cigna; 'Care in all 50 states + D.C.' HRT page: pills '$130-$240 per month', copay $30 average; 'We can send prescriptions to any local pharmacy.'; 'we do not offer injection or pellet hormonal therapy'. Original Medicare Part B not accepted since 2026-01-01 (secondary); some Medicare Advantage; Medicaid not billed.",
    verificationStatus: "verified",
    assumptions:
      "Hybrid: cash membership + cash $129 visit + in-network copay (insurance-variable sibling). General primary care, not menopause-specialist. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://elektrahealth.com/lp/insurance-billing/",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "'the cash pay price is $249 for your initial visit (30 minutes), followed by $149 for subsequent 15-minute visits.' Coaching '$99/session' ($0 if covered). 'no membership fee'. 'we only prescribe safe and effective, FDA-approved treatments, not compounded bioidentical hormones.' 'licensed to see patients for clinical care in 16 states: Connecticut, New York, Florida, Massachusetts, Pennsylvania, New Jersey, Illinois, Arizona, Georgia, Ohio, Iowa, Nebraska, Tennessee, Missouri, Oklahoma, and Tennessee' (TN twice -> 15 unique; TX in insurance list). Medicare NY/CT/MA/FL/PA/NJ; Medicaid NY/PA/NJ + Aetna Better Health IL. Superbill yes. Flo acquisition announced 2026-12-03.",
    verificationStatus: "verified",
    assumptions:
      "Hybrid; in-network copay + out-of-network cash $249/$149, FDA-approved only. 15 uniquely named states published; count conflict (16 vs 15, TX) registered. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://us.onstella.com/begin/",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "'Initial visit: $200'; 'Follow-up visits: $90 each'; with insurance 'average copay for a visit is $45'. 'Clinicians in all 50 states'. 'get same-day prescriptions sent to your pharmacy'. Terms (LAST UPDATED 14 August 2025): 'Vira Health does not accept commercial health insurance plans and is not enrolled with federal or state healthcare programs, such as Medicare and Medicaid'; cash-pay basis. Superbill if out-of-network (marketing).",
    verificationStatus: "conflicting",
    assumptions:
      "Self-pay $200/$90 published and uncontested. HELD: insurance framing (marketing in-network/$45 vs Terms cash-pay only) -> insurance acceptanceStatus not_verified; conflict registered. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://getinterlude.com/faq.html",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "'Systemic estrogen... we don't offer systemic estrogen.' 'Your initial treatment requires a one-time $45 online visit fee.' covers up to 12 months or 6 refills; renewal after 1 year/6 refills $25. Estradiol vaginal cream 0.01% (FDA-approved generic): first $39, standard $59. Estradiol vaginal inserts 10mcg (FDA generic of Vagifem): $109 (compare-at $129). DHEA vaginal cream 2% (compounded, 503A PCAB): first $49, refill $69. 'We do not accept insurance at this time.' 'available in all 50 US states.' Auto-ship cannot be turned off (can postpone/cancel).",
    verificationStatus: "verified",
    assumptions:
      "LOCAL vaginal/urinary (GSM) ONLY, NO systemic estrogen. Mix FDA-approved generics + compounded. Soothing cream price secondary only -> amount withheld. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://www.elevatemd.com/hrt-female--6a9d2",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "Women's/BHRT pages: schedule-a-call/quiz flow; 'telemedicine consultations' offered; 'A blood draw tests 55 different biomarkers and hormones...'; BHRT via 'creams, pills, or injections. We do not provide pellet treatments.' No consult/membership/follow-up/lab/medication price published. Men's page (same practice): 'Elevate MD does not accept insurance for blood work or hormone optimization therapy'; 'no locked in contracts'. Secondary (getvial, Dec 1 2026): 'Pricing: Not publicly listed'.",
    verificationStatus: "verified",
    assumptions:
      "Prescribing BHRT practice, NO public price -> priceNotPublished/not_verified. Labs required (price not found). Name-collision warning (elevatemdclinic.com / elevatemycare.com are different). Read 2026-12-25.",
  },
  {
    sourceUrl: "https://www.teladochealth.com/helpcenter/faq",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "FAQ has NO mention of menopause (0 matches). '24/7 Care: $89 per visit'; 'Without insurance, you won't have access to: Primary Care'; 'General Medical visits can be as low as $0 per visit with insurance.' Employer story (2026-10-09): menopause/HRT via connected primary care, no price. Secondary: 'We don't accept Medicare or Medicaid fee-for-service plans'.",
    verificationStatus: "verified",
    assumptions:
      "COMPARATOR, not price-ranked: no dedicated self-pay menopause program; $89 is urgent care, NOT a menopause price. Benefit-gated Primary Care. Read 2026-12-25.",
  },
  {
    sourceUrl: "https://patients.amwell.com/conditions/menopause",
    observedAt: READ_AT_V1,
    sourceType: "provider_page",
    extracted:
      "Official menopause page live; women's-health page 'Online visits with women's health clinicians'. Women's-health/menopause visit price NOT found on official pages. Google Play listing: '$79 or less for urgent care' (NOT a menopause price). 'Many major carriers cover Amwell visits.' Medicare/Medicaid conflicting/not verified on official pages. HSA/FSA and superbill reported by secondary only.",
    verificationStatus: "verified",
    assumptions:
      "COMPARATOR, not price-ranked: women's-health/menopause cash price not found; do NOT use the $79 urgent-care figure. Read 2026-12-25.",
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
  // ═══ EXPANSION 2026-12-25 — corrections + 6->18 expansion ═══
  {
    date: READ_DATE_V1,
    providerId: "index",
    kind: "provider",
    change:
      "EXPANSION 6->18 prescribing + 2 comparators (Teladoc, Amwell; rowClass='comparator', not price-ranked). Added Hers, Hone (women), Joi, Pandia, Nurx, Wisp, Sesame, PlushCare, Elektra, Stella, Interlude (local GSM only), Elevate MD (no public price). Conflicts held, not published as verified.",
    source: "operator expanded read 2026-12-25",
  },
  {
    date: READ_DATE_V1,
    providerId: "winona",
    kind: "pricing",
    change:
      "Correction: removed Testosterone Cream $149 — FAQ 'Winona does not prescribe testosterone' (DHEA offered instead).",
    source: "https://bywinona.com/faq",
  },
  {
    date: READ_DATE_V1,
    providerId: "winona",
    kind: "availability",
    change:
      "Correction: states 38+PR -> 37+PR; Utah is NOT listed on the FAQ state list.",
    source: "https://bywinona.com/faq",
  },
  {
    date: READ_DATE_V1,
    providerId: "alloy",
    kind: "pricing",
    change:
      "Correction: one-time doctor fee set to $49 (was null); labs explicitly not required and not offered/facilitated.",
    source: "https://www.myalloy.com/hrt",
  },
  {
    date: READ_DATE_V1,
    providerId: "evernow",
    kind: "pricing",
    change:
      "Correction: pay-per-visit $150/visit added on a self_pay sibling row (was 'not shown publicly').",
    source: "https://www.evernow.com/learn/evernow-membership-vs-pay-per-visit",
  },
  {
    date: READ_DATE_V1,
    providerId: "midi",
    kind: "insurance",
    change:
      "Correction: Medicaid/Medi-Cal patients cannot be treated even as self-pay; Midi not covered by Medicare or any Medicare-related plan.",
    source: "https://joinmidi.com/chalenejohnson",
  },
  {
    date: READ_DATE_V1,
    providerId: "maven",
    kind: "pricing",
    change:
      "HELD: price-framing conflict ($10 copay/$140 self-pay per-visit vs older $150 Essentials two-visit). $140 kept as current primary; conflict recorded, not merged.",
    source: "https://www.mavenclinic.com/hormone-care",
  },
  {
    date: READ_DATE_V1,
    providerId: "hers",
    kind: "pricing",
    change:
      "Added: cash; no primary published price (intake-first LP); secondary blog $79 oral/$134 patches (12-mo plan) kept in notes -> priceNotPublished.",
    source: "https://www.forhers.com/lp/mp-start",
  },
  {
    date: READ_DATE_V1,
    providerId: "hone",
    kind: "pricing",
    change:
      "Added: cash; Premium (Women) $155/mo + required $65 labs + per-med prices ($28-$80); Basic $25/mo (no HRT); start from $220.",
    source: "https://help.honehealth.com/hc/en-us/articles/40162170336535-Hone-Health-Medications-Available-for-Women",
  },
  {
    date: READ_DATE_V1,
    providerId: "joi",
    kind: "pricing",
    change:
      "Added: cash, free intake; per-hormone quarterly-billed meds ($34-$129/mo); testosterone $99/mo (34 states); 49-state estrogen/progesterone coverage.",
    source: "https://joiandblokes.com/hrt-landing",
  },
  {
    date: READ_DATE_V1,
    providerId: "pandia",
    kind: "pricing",
    change:
      "Added: hybrid; membership tiers $34.99-$69/mo (published) + meds via insurance. HELD: state count 14/15/16 and TRICARE acceptance.",
    source: "https://www.pandiahealth.com/blog/how-much-does-pandia-health-cost/",
  },
  {
    date: READ_DATE_V1,
    providerId: "nurx",
    kind: "pricing",
    change:
      "Added HELD: $65.99 vs $95 starting price (quiz-gated), medication-inclusion disputed -> priceNotPublished, not_verified.",
    source: "https://www.nurx.com/menopause-hrt",
  },
  {
    date: READ_DATE_V1,
    providerId: "wisp",
    kind: "pricing",
    change:
      "Added: cash; $33/mo billed $99 quarterly (reconciled); meds separate at local pharmacy; $25 fee only if all Rx declined.",
    source: "https://www.hellowisp.com/products/menopause-consult",
  },
  {
    date: READ_DATE_V1,
    providerId: "sesame",
    kind: "pricing",
    change:
      "Added HELD: subscription $69 vs $59/$49 (JS-rendered/quiz-gated) -> priceNotPublished, not_verified.",
    source: "https://sesamecare.com/service/menopause-treatment",
  },
  {
    date: READ_DATE_V1,
    providerId: "plushcare",
    kind: "pricing",
    change:
      "Added: hybrid; membership $19.99/mo + cash visit $129 + in-network copay (~$30, insurance-variable sibling). Original Medicare Part B dropped 2026-01-01.",
    source: "https://plushcare.com/condition/get-menopause-treatment-online",
  },
  {
    date: READ_DATE_V1,
    providerId: "elektra",
    kind: "pricing",
    change:
      "Added: hybrid; in-network copay + out-of-network cash $249/$149; FDA-approved only; select Medicare/Medicaid. State count conflict flagged. Flo acquisition 2026-12-03.",
    source: "https://elektrahealth.com/lp/insurance-billing/",
  },
  {
    date: READ_DATE_V1,
    providerId: "stella",
    kind: "pricing",
    change:
      "Added: self-pay $200/$90 (published). HELD: insurance framing (marketing in-network/$45 vs Terms cash-pay only, 14 Aug 2025) -> insurance not_verified.",
    source: "https://us.onstella.com/begin/",
  },
  {
    date: READ_DATE_V1,
    providerId: "interlude",
    kind: "pricing",
    change:
      "Added: LOCAL vaginal/urinary (GSM) ONLY, NO systemic estrogen; one-time $45 consult + per-product meds (FDA-approved generics + compounded).",
    source: "https://getinterlude.com/faq.html",
  },
  {
    date: READ_DATE_V1,
    providerId: "elevatemd",
    kind: "pricing",
    change:
      "Added: prescribing BHRT practice (Cincinnati), NO public price anywhere -> priceNotPublished/not_verified; 55-biomarker labs required (price not found). Name-collision warning.",
    source: "https://www.elevatemd.com/hrt-female--6a9d2",
  },
  {
    date: READ_DATE_V1,
    providerId: "teladoc",
    kind: "provider",
    change:
      "Added COMPARATOR (not price-ranked): no public menopause price; benefit-gated Primary Care; $89 is urgent care, not menopause.",
    source: "https://www.teladochealth.com/helpcenter/faq",
  },
  {
    date: READ_DATE_V1,
    providerId: "amwell",
    kind: "provider",
    change:
      "Added COMPARATOR (not price-ranked): general telehealth; women's-health/menopause cash price not found.",
    source: "https://patients.amwell.com/conditions/menopause",
  },
];

/** Stable anchor for a change entry (feed/CSV will link to it when built). */
export const accessChangeId = (c: AccessChange) => `${c.date}-${c.providerId}-${c.kind}`;

// ─────────────────────────────────────────────────────────────────────────
// Verified-vs-latest dating — mirrors PRICE_INDEX_VERIFIED / LATEST_READ.
// ─────────────────────────────────────────────────────────────────────────

/**
 * Date of the last FULL operator verification pass over the Index.
 *
 * KEPT at 2026-12-24 (NOT bumped to 2026-12-25): the 2026-12-25 expansion read
 * added 12 prescribing providers + 2 comparators and the v0 corrections, but it
 * is deliberately NOT a clean full pass — four providers are held as unresolved
 * conflicts (Nurx, Sesame, Stella, Pandia), the comparators (Teladoc, Amwell)
 * and Elevate MD carry no verified price, and many fields are not_verified or
 * secondary-sourced pending primary confirmation. Bumping "verified as of" to
 * 2026-12-25 would overstate confidence while conflicts are held. MENOPAUSE_
 * LATEST_READ (derived) still reflects the 2026-12-25 reads. Bump this only once
 * the held conflicts in MENOPAUSE_CONFLICTS are resolved.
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
  /** Total provider rows in the frame (prescribing + comparator). */
  totalProviders: number;
  /** Of totalProviders, full prescribing rows (rowClass === "prescribing"). */
  totalPrescribingProviders: number;
  /** Of totalProviders, benefit-gated comparators (never price-ranked). */
  totalComparators: number;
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
    totalPrescribingProviders: MENOPAUSE_PROVIDERS.filter((p) => p.rowClass === "prescribing").length,
    totalComparators: MENOPAUSE_PROVIDERS.filter((p) => p.rowClass === "comparator").length,
  };
}

/** Provider lookup by id. */
export const menopauseProvider = (id: string): Provider | undefined =>
  MENOPAUSE_PROVIDERS.find((p) => p.id === id);

/** Full prescribing-provider rows (rowClass === "prescribing"). */
export const prescribingProviders = (): Provider[] =>
  MENOPAUSE_PROVIDERS.filter((p) => p.rowClass === "prescribing");

/** Benefit-gated comparator rows (rowClass === "comparator") — never price-ranked. */
export const comparatorProviders = (): Provider[] =>
  MENOPAUSE_PROVIDERS.filter((p) => p.rowClass === "comparator");

/**
 * Whether a provider may enter a PRICE ranking. False for comparators (no public
 * menopause cash price — Teladoc, Amwell) and false for any provider whose every
 * pricing row is priceNotPublished / insurance_variable (no published number to
 * rank: Hers, Elevate MD, and Nurx/Sesame while their conflicts are held). This
 * is the single guard a "cheapest provider" view must call so an urgent-care,
 * employer-benefit, held-conflict or absent figure can never be ranked.
 */
export function isPriceRankable(providerId: string): boolean {
  const provider = menopauseProvider(providerId);
  if (!provider || provider.rowClass === "comparator") return false;
  const rows = MENOPAUSE_PRICING.filter((p) => p.providerId === providerId);
  if (rows.length === 0) return false;
  return rows.some((p) => {
    if (p.priceNotPublished || p.pricingModel === "insurance_variable") return false;
    const feeNumber = [
      p.initialConsultFee,
      p.followUpFee,
      p.subscriptionFee,
      p.medicationPrice,
      p.labCost,
      p.requiredFees,
      p.upfrontPayment,
    ].some((f) => f !== null && f.amount !== null);
    const treatNumber = (p.perTreatmentPrices ?? []).some((t) => t.amount !== null);
    const tierNumber = (p.membershipTiers ?? []).some((m) => m.monthlyAmount !== null);
    return feeNumber || treatNumber || tierNumber;
  });
}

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


// ─────────────────────────────────────────────────────────────────────────
// HELD CONFLICTS — flagged same-provider contradictions that MUST be resolved
// visually before any of these figures is published as verified. The honest
// data rows above already carry the held state (priceNotPublished=true, or
// acceptanceStatus/availabilityStatus="not_verified"); this registry is the
// operator's punch-list of exactly what to reconcile and the competing values.
// ─────────────────────────────────────────────────────────────────────────

export type AccessConflictField = "pricing" | "availability" | "insurance";

export type AccessConflict = {
  providerId: string;
  field: AccessConflictField;
  /** The competing figures/claims, recorded so neither is lost. */
  competingValues: string[];
  /** Why it is held and what must be resolved before publishing as verified. */
  note: string;
  sources: string[];
  readOn: IsoDate;
};

export const MENOPAUSE_CONFLICTS: AccessConflict[] = [
  {
    providerId: "nurx",
    field: "pricing",
    competingValues: [
      "from $65.99/month (nurx.com/menopause-hrt)",
      "as low as $95/mo / 'Starting at $95/mo' (new.nurx.com/hrt)",
    ],
    note: "Two live public surfaces show different starting prices; exact personalized price is quiz-gated (90-sec quiz). Medication-inclusion also disputed (includes list vs reported not-included footnote). Pricing row held priceNotPublished=true. Resolve which surface is current at checkout before publishing a single verified price.",
    sources: ["https://www.nurx.com/menopause-hrt", "https://new.nurx.com/hrt"],
    readOn: READ_DATE_V1,
  },
  {
    providerId: "sesame",
    field: "pricing",
    competingValues: [
      "$69/mo (search-indexed 2026-12-25, not in fetched text)",
      "$59/mo (HRT Watchdog Oct 26-Dec 3 2026)",
      "$49/mo (Costco members)",
      "$54 / $99 (older surfaces)",
    ],
    note: "Subscription price is JS-rendered and varies by surface/date. Pricing row held priceNotPublished=true. Recheck the live rendered price before Index use.",
    sources: ["https://sesamecare.com/service/menopause-treatment"],
    readOn: READ_DATE_V1,
  },
  {
    providerId: "stella",
    field: "insurance",
    competingValues: [
      "Marketing: in-network with 'hundreds of insurance plans', ~$45 average copay, HSA/FSA eligible",
      "Terms (14 Aug 2025): 'does not accept commercial health insurance plans and is not enrolled with... Medicare and Medicaid'; cash-pay basis",
    ],
    note: "Marketing page and Terms directly contradict on whether Stella bills insurance and serves Medicare/Medicaid. Insurance row held acceptanceStatus='not_verified'. Self-pay visit prices ($200/$90) are uncontested and published. A possible entity split is not stated on the pages — resolve before publishing 'takes insurance'.",
    sources: ["https://us.onstella.com/begin/", "https://us.onstella.com/terms-and-conditions/"],
    readOn: READ_DATE_V1,
  },
  {
    providerId: "pandia",
    field: "availability",
    competingValues: [
      "14 prescribing states (homepage/menopause FAQ)",
      "15 (adds GA)",
      "16 (adds GA+TN)",
    ],
    note: "Pandia's own pages give 3 different prescribing-state counts. Availability held as one provider-level not_verified row (no fabricated confirmed states). Resolve to a single list before publishing coverage.",
    sources: ["https://www.pandiahealth.com/", "https://www.pandiahealth.com/Menopause/"],
    readOn: READ_DATE_V1,
  },
  {
    providerId: "pandia",
    field: "insurance",
    competingValues: [
      "TRICARE accepted (cost article)",
      "TRICARE not accepted (menopause-page FAQ)",
    ],
    note: "TRICARE acceptance conflicts across Pandia's own pages. Not published as settled. Resolve before publishing TRICARE status.",
    sources: [
      "https://www.pandiahealth.com/blog/how-much-does-pandia-health-cost/",
      "https://www.pandiahealth.com/Menopause/",
    ],
    readOn: READ_DATE_V1,
  },
  {
    providerId: "maven",
    field: "pricing",
    competingValues: [
      "Per-visit: ~$10 typical copay / $140 self-pay (current live hormone-care page)",
      "$150 Hormone Care Essentials, two visits (page metadata / older secondary)",
    ],
    note: "Price-framing conflict held, not merged. $140/visit kept as the current primary self-pay figure; the older $150 two-visit framing recorded here. Confirm which offer is current at checkout before publishing.",
    sources: ["https://www.mavenclinic.com/hormone-care"],
    readOn: READ_DATE_V1,
  },
  {
    providerId: "elektra",
    field: "availability",
    competingValues: [
      "'licensed... in 16 states' (claimed count)",
      "only 15 unique states named (Tennessee listed twice)",
      "Texas appears in the insurance-by-state list but not the licensed-states sentence",
    ],
    note: "Elektra's own insurance page is internally inconsistent on state count. The 15 uniquely named states are published as confirmed; the 16-vs-15 count and TX ambiguity must be resolved visually before publishing a state count.",
    sources: ["https://elektrahealth.com/lp/insurance-billing/"],
    readOn: READ_DATE_V1,
  },
];

// ─────────────────────────────────────────────────────────────────────────
// EXCLUDED / watchlist — a transparency asset for the methodology page: who we
// looked at and chose NOT to list as a prescribing provider, and why. Lisa
// Health/Midday is a watchlist entry (status unresolved), not a clean exclusion.
// ─────────────────────────────────────────────────────────────────────────

export type ExclusionReasonKind =
  | "no_menopause_hrt_offer"
  | "b2b_not_consumer"
  | "not_a_clinic"
  | "non_prescribing_app"
  | "non_prescribing_supplement"
  | "watchlist_unresolved";

export type ExcludedEntity = {
  name: string;
  website: string | null;
  reasonKind: ExclusionReasonKind;
  reason: string;
  source: string;
  readOn: IsoDate;
};

export const MENOPAUSE_EXCLUDED: ExcludedEntity[] = [
  {
    name: "Ro",
    website: "https://ro.co",
    reasonKind: "no_menopause_hrt_offer",
    reason: "No menopause HRT prescribing found; menopause pages are educational Health Guide articles only. Pricing categories are hair loss, weight management, lashes, skincare — no estrogen/progesterone treatment. Do not import Ro Body weight-loss pricing into menopause fields.",
    source: "https://ro.co/pricing/",
    readOn: READ_DATE_V1,
  },
  {
    name: "SteadyMD",
    website: "https://www.steadymd.com",
    reasonKind: "b2b_not_consumer",
    reason: "B2B telehealth infrastructure / 50-state clinician workforce; acquired by DocGo (announced 2025-10-20). No direct-to-consumer menopause offer. Patients buy care from the partner brand, not SteadyMD.",
    source: "https://www.steadymd.com/press/",
    readOn: READ_DATE_V1,
  },
  {
    name: "Perry (heyperry.com)",
    website: "https://heyperry.com",
    reasonKind: "not_a_clinic",
    reason: "Explicitly not a clinic/telehealth service: 'Perry doesn't take appointments, prescribe, or hold your records.' Community app + provider directory + Perry Academy (professional education). Not kindr.health. Does not prescribe.",
    source: "https://heyperry.com/app",
    readOn: READ_DATE_V1,
  },
  {
    name: "Caria (Curio Digital Therapeutics)",
    website: "https://www.hellocaria.com",
    reasonKind: "non_prescribing_app",
    reason: "Free menopause tracking/programs/community app; no clinician visits or prescribing. Premium is an app subscription (price conflicts by store/region). Explicit disclaimer: not a replacement for professional medical help.",
    source: "https://www.hellocaria.com/caria",
    readOn: READ_DATE_V1,
  },
  {
    name: "Lisa Health / Midday",
    website: "https://www.lisahealth.com",
    reasonKind: "watchlist_unresolved",
    reason: "WATCHLIST (status unresolved): no shutdown/merger found, but current consumer activity is not verified from a current official page. The Midday app (with Mayo Clinic) let users request a Mayo menopause-specialist visit; the app itself 'does not provide medical advice'. Do not list as an active prescribing provider without a fresh official source.",
    source: "https://www.crunchbase.com/organization/lisa-health",
    readOn: READ_DATE_V1,
  },
  {
    name: "Binto (mybinto.com)",
    website: "https://mybinto.com",
    reasonKind: "non_prescribing_supplement",
    reason: "OTC personalized supplement brand + a paid virtual consult that is coaching/guidance, NOT prescribing (supplement protocol + 'guidance on what labs to request from your primary care provider'). No HRT prescribing found.",
    source: "https://mybinto.com/products/binto-health-consult-1",
    readOn: READ_DATE_V1,
  },
  {
    name: "Semaine (semainehealth.com)",
    website: "https://www.semainehealth.com",
    reasonKind: "non_prescribing_supplement",
    reason: "OTC dietary supplement, explicitly hormone-free / not hormone therapy: 'It contains botanical extracts, not estrogen or progesterone medication.' No telehealth/prescribing.",
    source: "https://www.semainehealth.com/products/menopause-essentials",
    readOn: READ_DATE_V1,
  },
  {
    name: "Kindra (ourkindra.com)",
    website: "https://ourkindra.com",
    reasonKind: "non_prescribing_supplement",
    reason: "OTC menopause supplement/topical brand; explicit 'KINDRA DOES NOT PROVIDE MEDICAL OR HEALTH CARE ADVICE.' NOT kindr.health (a different prescribing service — do not merge data). No prescribing.",
    source: "https://ourkindra.com/blogs/journal/the-key-ingredients-in-the-kindra-s-menorelief-supplement",
    readOn: READ_DATE_V1,
  },
  {
    name: "Womaness (womaness.com)",
    website: "https://womaness.com",
    reasonKind: "non_prescribing_supplement",
    reason: "OTC hormone-free menopause supplement/skincare/vaginal moisturizer brand: 'support your body through... menopause, without hormones'. 'Gynecologist-approved' is marketing, not a consult service. No telehealth/prescribing.",
    source: "https://womaness.com/pages/womaness-menopause-supplement-kit",
    readOn: READ_DATE_V1,
  },
];
