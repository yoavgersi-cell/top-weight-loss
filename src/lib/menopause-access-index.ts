// ───── American Menopause Access Index — v0 data-model scaffold (EMPTY) ─────
//
// Foundational data types for the proposed /hrt/menopause-access-index. This is
// infrastructure ONLY: no page, no route, no component, not in the sitemap. The
// arrays below are intentionally empty; every figure will arrive later from an
// operator-verified screenshot, dated and sourced, exactly as the GLP-1 price
// index does (src/lib/price-index.ts). Modelled on that machinery: dated
// per-row reads (verificationDate / lastVerified), a verified-vs-latest split,
// a partner/not-a-partner flag (affiliateStatus), a change-log, and the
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
// not populate or build them in v0.

// ─────────────────────────────────────────────────────────────────────────
// Shared primitives
// ─────────────────────────────────────────────────────────────────────────

/** 2-letter US state / jurisdiction code, e.g. "CA", "NY", "DC". */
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
 */
export type PricingModel = "cash_subscription" | "insurance_variable" | "hybrid";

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
  state: StateCode;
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

export type Pricing = {
  providerId: string;
  pricingModel: PricingModel;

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
   * CRITICAL (constraint §1): an insurance_variable provider has NO single
   * price. When this is true, every Fee above MUST be null and `varianceNote`
   * MUST explain why (cost depends on plan/deductible/network). A fabricated
   * number on an insurance player is a data-integrity violation. Cash-pay rows
   * leave this false and may carry datable Fees.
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
// SEED STATE — the 6 pilot providers as EMPTY, typed placeholders.
//
// businessModel is set from the brief; inclusionStatus is 'pending'; there is
// NO pricing, NO availability and NO insurance data (those arrays are empty).
// lastVerified is null everywhere — no date is backfilled. Atlas will populate
// this frame from dated operator screenshots. Do NOT invent a price, a state
// or an insurance fact here.
// ═════════════════════════════════════════════════════════════════════════

/** Placeholder; no first-hand read yet, so dateAdded uses the scaffold date. */
const SCAFFOLD_DATE: IsoDate = "2026-12-24";

export const MENOPAUSE_PROVIDERS: Provider[] = [
  // Cash-subscription pilots
  {
    id: "winona",
    name: "Winona",
    website: "https://bywinona.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: [],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: null,
  },
  {
    id: "evernow",
    name: "Evernow",
    website: "https://evernow.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: [],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: null,
  },
  {
    id: "alloy",
    name: "Alloy",
    website: "https://myalloy.com",
    businessModel: "cash_subscription",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: [],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: null,
  },
  // Insurance-billing pilots — these MUST never carry a fabricated single price.
  {
    id: "midi",
    name: "Midi Health",
    website: "https://joinmidi.com",
    businessModel: "insurance_billing",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: [],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: null,
  },
  {
    id: "maven",
    name: "Maven Clinic",
    website: "https://mavenclinic.com",
    businessModel: "insurance_billing",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: [],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: null,
  },
  {
    id: "gennev",
    name: "Gennev",
    website: "https://gennev.com",
    businessModel: "insurance_billing",
    inclusionStatus: "pending",
    affiliateStatus: "pending",
    careModalities: [],
    dateAdded: SCAFFOLD_DATE,
    lastVerified: null,
  },
];

// EMPTY per-observation tables — populated later from dated operator reads.
// Every row added here will carry a sourceUrl + verificationDate and link to an
// Evidence record. Default/unknown geographic availability is 'not_verified'.
export const MENOPAUSE_AVAILABILITY: GeographicAvailability[] = [];
export const MENOPAUSE_PRICING: Pricing[] = [];
export const MENOPAUSE_INSURANCE: Insurance[] = [];
export const MENOPAUSE_EVIDENCE: Evidence[] = [];

// Deferred stub tables (brief §22) — empty and not built in v0.
export const MENOPAUSE_APPOINTMENTS: AppointmentAvailability[] = [];
export const MENOPAUSE_SERVICES: HealthcareService[] = [];

// ─────────────────────────────────────────────────────────────────────────
// Change log — mirrors PRICE_CHANGELOG: one dated, sourced entry per verified
// change to the records above. Empty until the first verified observation.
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

export const MENOPAUSE_CHANGELOG: AccessChange[] = [];

/** Stable anchor for a change entry (feed/CSV will link to it when built). */
export const accessChangeId = (c: AccessChange) => `${c.date}-${c.providerId}-${c.kind}`;

// ─────────────────────────────────────────────────────────────────────────
// Verified-vs-latest dating — mirrors PRICE_INDEX_VERIFIED / LATEST_READ.
// ─────────────────────────────────────────────────────────────────────────

/**
 * Date of the last full operator verification pass over the Index. null until
 * the first pass exists — there is no pass to date yet, and we never backfill
 * one. A page would print this as "verified as of" / schema dateModified.
 */
export const MENOPAUSE_INDEX_VERIFIED: IsoDate | null = null;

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
    statesConfirmedAvailable: new Set(confirmedAvail.map((a) => a.state)).size,
    statesConfirmedUnavailable: new Set(confirmedUnavail.map((a) => a.state)).size,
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

/**
 * Guard for the cash-vs-insurance split (constraint §1): true when a Pricing
 * row is internally honest. An insurance_variable row with priceNotPublished
 * must have all Fee fields null; a row that publishes no price must say so.
 * Exposed so a later page/test can assert the invariant instead of trusting it.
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
  const anyNumber = fees.some((f) => f !== null && f.amount !== null);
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
