// ───── GLP-1 provider transparency scorecard ─────
// Business-practice facts only. Every criterion is an observed, binary fact
// about a provider's public pages or sign-up funnel - never a medical, safety
// or efficacy judgement, and never "is this provider good or bad". Some flagged
// practices (a membership fee, a long-plan headline) are common and legitimate;
// the scorecard states the fact and the reader judges.
//
// Hard rule, enforced as a code invariant below (assertScorecard): a criterion
// may be "yes" or "no" ONLY when `evidence` carries a dated first-hand note for
// it, and the two funnel criteria (pre-checked consent, auto-renew clarity) may
// be "yes"/"no" ONLY when `funnelReviewedOn` is set. Anything we have not
// observed first-hand renders "Not yet assessed" ("na"). No default yes/no when
// evidence is absent.
//
// Every value and quote below is lifted from the Dec 11, 2026 scorecard
// evidence matrix (ops/research/2026-12-11-tracker-scorecard-matrix.md), which
// draws only on dated first-hand reads: the Dec 9, 2026 operator screenshots,
// the Dec 4, 2026 embody and welludr sign-up funnels, the Dec 3, 2026 altRx
// read, and dated provider-gallery captions. Nothing here is inferred.

export type Flag = "yes" | "no" | "na";

export const FLAG_LABEL: Record<Flag, string> = {
  yes: "Yes",
  no: "No",
  na: "Not yet assessed",
};

// Compact cell glyph for the "at a glance" companion table.
export const FLAG_GLYPH: Record<Flag, string> = { yes: "Yes", no: "No", na: "—" };

export const SCORECARD_CRITERIA = [
  { key: "countdown", label: "Countdown / urgency timer", obs: "H",
    tip: "A ticking clock or 'price increases in…' timer pressuring a faster decision." },
  { key: "strikethrough", label: "Struck-through 'reference' price", obs: "H",
    tip: "A higher crossed-out price shown next to the real price as the saving." },
  { key: "headlineVsMonthly", label: "Headline price ≠ month-to-month price", obs: "H",
    tip: "The big advertised price is a long-plan or promo rate; paying month-to-month costs more." },
  { key: "membershipFee", label: "Separate membership / platform fee", obs: "H",
    tip: "A membership or platform fee charged on top of the medication price." },
  { key: "preCheckedConsent", label: "Pre-checked marketing-consent box", obs: "F",
    tip: "A marketing email/SMS consent box ticked for you by default at sign-up." },
  { key: "autoRenewClarity", label: "Auto-renew disclosure clear vs buried", obs: "F",
    tip: "Whether the subscription auto-renews is stated plainly, not hidden in a pre-ticked consent line." },
  { key: "notFdaDisclosure", label: "'Not FDA-approved' disclosure present", obs: "H",
    tip: "The site states compounded medicines are not FDA-approved, near the offer." },
  { key: "refundCancelTerms", label: "Refund / cancel terms stated", obs: "H",
    tip: "Clear cancellation and refund terms stated on the site." },
] as const;

export type CriterionKey = (typeof SCORECARD_CRITERIA)[number]["key"];

// The two criteria that can only be observed by walking the sign-up funnel.
const FUNNEL_CRITERIA: CriterionKey[] = ["preCheckedConsent", "autoRenewClarity"];

export type ScorecardRow = {
  providerId: string;
  /** ISO date the sign-up funnel/checkout was walked first-hand; set only then. */
  funnelReviewedOn?: string;
  /** ISO date the public homepage/pricing pages were last read first-hand. */
  homepageReadOn: string;
  criteria: Record<CriterionKey, Flag>;
  /** Dated first-hand note per flag; required for every "yes"/"no" cell. */
  evidence?: Partial<Record<CriterionKey, { note: string; href?: string }>>;
};

const na8: Record<CriterionKey, Flag> = {
  countdown: "na", strikethrough: "na", headlineVsMonthly: "na", membershipFee: "na",
  preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "na", refundCancelTerms: "na",
};

export const SCORECARD: ScorecardRow[] = [
  {
    providerId: "wellmedr",
    funnelReviewedOn: "2026-12-04",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "no", strikethrough: "no", headlineVsMonthly: "no", membershipFee: "no",
      preCheckedConsent: "no", autoRenewClarity: "yes", notFdaDisclosure: "yes", refundCancelTerms: "no",
    },
    evidence: {
      countdown: { note: "No countdown or timer across welludr's home page (Dec 9 banner \"NEW YEAR. NEW YOU. HOLIDAY SAVINGS!\") or its full sign-up funnel (read Dec 4, 2026)." },
      strikethrough: { note: "No strikethrough or reference price; the $35/$65 compounded prices and the \"Ozempic Starting at $1,399\" brand price are shown flat (read Dec 9, 2026)." },
      headlineVsMonthly: { note: "$35 semaglutide / $65 tirzepatide is the month-to-month rate: \"Monthly Plan Starting At $35 a month\", shipped every 4 weeks (get-started page, read Dec 6, 2026)." },
      membershipFee: { note: "No separate membership or platform fee; a monthly plan, cancel anytime (full funnel, read Dec 4, 2026)." },
      preCheckedConsent: { note: "SMS consent is opt-in, not pre-checked: \"By checking this box, you agree to receive SMS messages from WellMedr… Consent is not condition of purchase.\" (funnel, read Dec 4, 2026)." },
      autoRenewClarity: { note: "Subscription terms stated plainly in the funnel — \"Monthly plan shipped every 4 weeks; cancel or change anytime\" — with consent opt-in rather than bundled into a pre-ticked renewal line (read Dec 4, 2026)." },
      notFdaDisclosure: { note: "Required Safety Notice, verbatim: \"Compounded medications are regulated by state Boards of Pharmacy, but are not evaluated by the FDA for safety or efficacy…\" (read Dec 9, 2026)." },
      refundCancelTerms: { note: "Cancel terms stated (\"cancel or change anytime\"), but a \"90-day 100% money-back / WEIGHT LOSS WARRANTY\" banner conflicts with welludr's own refund policy: \"Lack of a desired result by itself does not qualify an accepted pharmacy order for a refund.\" We state both; we do not call it deceptive (banner read Nov 22, 2026)." },
    },
  },
  {
    providerId: "embody",
    funnelReviewedOn: "2026-12-04",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "yes", strikethrough: "yes", headlineVsMonthly: "yes", membershipFee: "no",
      preCheckedConsent: "yes", autoRenewClarity: "no", notFdaDisclosure: "na", refundCancelTerms: "yes",
    },
    evidence: {
      countdown: { note: "\"YOUR APPROVAL IS VALID FOR 09:52\" (approval screen, Dec 4, 2026); home page \"Price increases in 04 : 08 : 44 : 42\"; exit pop-up \"Your $250 bonus is reserved 02:55\" (read Dec 9, 2026)." },
      strikethrough: { note: "\"Flat rate at $49/month\" beside a struck-through \"$299\"; tirzepatide \"$99/month\" beside \"$349\" — embody's own comparison, not a verified regular price (read Dec 9, 2026)." },
      headlineVsMonthly: { note: "$49 headline is the 12-month entry price; the month-to-month \"Monthly Plan\" is $99 (Dec 9 tiers: $99 monthly / $89 3-mo / $79 6-mo / $49 12-mo)." },
      membershipFee: { note: "\"No Hidden Fees · No Monthly Membership · Cancel Anytime\" on the product cards (read Dec 9, 2026)." },
      preCheckedConsent: { note: "Two PRE-CHECKED boxes in the funnel: a marketing-consent box (\"I agree to receive marketing emails and text messages…\") and a pre-checked auto-renew subscription consent (read Dec 4, 2026)." },
      autoRenewClarity: { note: "Auto-renew is bundled into a pre-checked consent box rather than surfaced separately: \"automatically renews monthly unless I cancel\" (read Dec 4, 2026)." },
      refundCancelTerms: { note: "\"em GUARANTEE: With Embody You Don't Pay a Dime If Your Prescription Isn't Approved… you will receive a full refund\"; \"Cancel Anytime\" (read Dec 4 & Dec 9, 2026)." },
    },
  },
  {
    providerId: "altrx",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "no", strikethrough: "no", headlineVsMonthly: "no", membershipFee: "no",
      preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "yes", refundCancelTerms: "yes",
    },
    evidence: {
      countdown: { note: "No countdown or urgency banner on the home or product pages (read Dec 3, 2026; also none Dec 6 or Dec 9)." },
      strikethrough: { note: "No strikethrough observed (\"No Price Hike\"), read Dec 3/Dec 9, 2026." },
      headlineVsMonthly: { note: "\"from $89\" / \"from $149\", \"Same price at every dose\" — the starting price is the ongoing price (read Dec 6, 2026)." },
      membershipFee: { note: "Markets \"transparent pricing… no membership fees\"; no separate standalone fee amount (its Terms call the subscription a \"membership\" but charge nothing extra). Read Dec 3, 2026." },
      notFdaDisclosure: { note: "Verbatim: \"Compounded medications are prepared by state-licensed 503A compounding pharmacies. These medications are not FDA approved and have not been evaluated by the FDA for safety, efficacy, or quality.\" (read Dec 3, 2026)." },
      refundCancelTerms: { note: "\"You may cancel your Subscription Service at any time… at least 72 hours prior to your next billing date\"; \"ALL PAYMENTS FOR THE SUBSCRIPTION SERVICES ARE FINAL AND NON-REFUNDABLE AT THE TIME OF PURCHASE\" (sole exception: medical disqualification). Refund policy updated Aug 25, 2026." },
    },
  },
  {
    providerId: "eden",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "no", strikethrough: "no", headlineVsMonthly: "no", membershipFee: "no",
      preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "na", refundCancelTerms: "yes",
    },
    evidence: {
      countdown: { note: "\"No pricing gimmicks or surprises\"; no countdown or strikethrough (read Dec 9, 2026)." },
      strikethrough: { note: "Flat table: Month 1/2/3/Every month all $99 (sema) / $129 (tirz); \"The price you start with is the price you keep.\" (read Dec 9, 2026)." },
      headlineVsMonthly: { note: "\"one flat, all-inclusive monthly price at every dose\"; $99/$129 every month (read Dec 9, 2026)." },
      membershipFee: { note: "Pricing pages say no membership fee; \"no annual or long term plans required\" (Eden's Terms still mention a membership program). Read Nov 24 & Dec 9, 2026." },
      refundCancelTerms: { note: "\"month-to-month subscription, cancel in Account Settings at least 48 hours before renewal\"; no long-term contract (read Nov 24, 2026)." },
    },
  },
  {
    providerId: "collective",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "no", strikethrough: "no", headlineVsMonthly: "no", membershipFee: "yes",
      preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "na", refundCancelTerms: "yes",
    },
    evidence: {
      countdown: { note: "No urgency or countdown observed (\"Cancel Easily Anytime\"; a \"Stop Overpaying\" button is not a timer). Read Dec 9, 2026." },
      strikethrough: { note: "No strikethrough observed (read Dec 9, 2026)." },
      headlineVsMonthly: { note: "$59/$69 is the month-to-month price, \"Always the Same Price, Any Dose\", \"No Multi-Month Orders Required\" (the membership is separate). Read Dec 9, 2026." },
      membershipFee: { note: "Verbatim: \"Collective membership required. Includes a 21-day free trial; after that, membership is $199/year, billed annually—not monthly. Cancel anytime.\" (≈ $16.58/mo averaged). Read Dec 9, 2026." },
      refundCancelTerms: { note: "Month-to-month, no multi-month orders, \"Cancel Easily Anytime\"; membership billed annually after the 21-day trial (read Dec 9, 2026)." },
    },
  },
  {
    providerId: "healthrx",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "no", strikethrough: "no", headlineVsMonthly: "yes", membershipFee: "no",
      preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "yes", refundCancelTerms: "na",
    },
    evidence: {
      countdown: { note: "No countdown on the home page (\"Shop GLPs starting at $39.\"). Read Dec 9, 2026." },
      strikethrough: { note: "No strikethrough observed (read Dec 9, 2026)." },
      headlineVsMonthly: { note: "Home page headline \"$39 first month\" (intro, requires a 3/6/12-month agreement) vs the true month-to-month \"$139/month, the same every month\" (sema) / \"$244/month\" (tirz). Read Dec 6 & Dec 9, 2026." },
      membershipFee: { note: "Agreement rates shown with \"10% member savings already applied\" (baked in, not a standalone membership charge). Read Dec 6, 2026." },
      notFdaDisclosure: { note: "Verbatim footer: \"Compounded medications are not FDA-approved. Prescribed only when clinically appropriate after a provider evaluation. Packaging and prescription labels vary by dispensing pharmacy.\" (read Dec 9, 2026)." },
    },
  },
  {
    providerId: "trimrx",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "no", strikethrough: "no", headlineVsMonthly: "na", membershipFee: "no",
      preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "na", refundCancelTerms: "yes",
    },
    evidence: {
      countdown: { note: "No countdown; banner \"Save $140 + Free Shipping — Applied automatically at checkout\" (no timer). Read Dec 9, 2026." },
      strikethrough: { note: "A \"Save $140\" savings claim but no struck-through reference number shown (read Dec 9, 2026)." },
      membershipFee: { note: "\"No Surprise Fees\"; \"Straightforward pricing with no surprise fees.\" Read Dec 9, 2026." },
      refundCancelTerms: { note: "\"Cancel Before Your Next Billing Cycle.\" Read Dec 9, 2026." },
    },
  },
  {
    providerId: "medvi",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "yes", strikethrough: "yes", headlineVsMonthly: "yes", membershipFee: "no",
      preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "yes", refundCancelTerms: "na",
    },
    evidence: {
      countdown: { note: "\"Price increases in 04 : 08 : 34 : 30\" (hero card); banner \"OFFER ENDS DECEMBER 14TH\" (read Dec 9, 2026)." },
      strikethrough: { note: "\"Was $199 Now starting at $99\"; \"$199 $99\" and \"$299 $166\" — Medvi's own comparison figures, struck through, not regular prices we verified (read Dec 9, 2026)." },
      headlineVsMonthly: { note: "Headline \"starting at $99\" (sema) / \"$166\" (tirz) is the promo rate; Medvi's own regular comparison is \"Was $199\" / \"$299\" (read Dec 9, 2026)." },
      membershipFee: { note: "\"No hidden fees\"; \"None - no membership or hidden fees.\" Read Dec 9, 2026." },
      notFdaDisclosure: { note: "Verbatim: \"Compounded drug products are not approved or evaluated for safety, effectiveness, or quality by the FDA. Prescription required.\" (read Dec 9, 2026)." },
    },
  },
  {
    providerId: "sprout",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "no", strikethrough: "no", headlineVsMonthly: "yes", membershipFee: "no",
      preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "yes", refundCancelTerms: "yes",
    },
    evidence: {
      countdown: { note: "No countdown observed on the pricing page (read Dec 9, 2026)." },
      strikethrough: { note: "No strikethrough observed (tier table only). Read Dec 9, 2026." },
      headlineVsMonthly: { note: "Headline \"from $99\" (sema) / \"from $149\" (tirz) is the 12-month plan; the true month-to-month is $149 (sema) / $199 (tirz). Read Dec 9, 2026." },
      membershipFee: { note: "\"No membership fee.\" Read Dec 9, 2026." },
      notFdaDisclosure: { note: "Verbatim: \"Compounded semaglutide and compounded tirzepatide are not FDA-approved and are not the same as Wegovy, Ozempic, Zepbound or Mounjaro. They are not generic versions of any brand-name drug.\" (read Dec 9, 2026)." },
      refundCancelTerms: { note: "\"Plans renew until cancelled\"; the monthly option is \"no commitment.\" Read Dec 9, 2026." },
    },
  },
  {
    providerId: "bmimd",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "no", strikethrough: "no", headlineVsMonthly: "yes", membershipFee: "no",
      preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "na", refundCancelTerms: "yes",
    },
    evidence: {
      countdown: { note: "No countdown observed (read Dec 9, 2026)." },
      strikethrough: { note: "Savings framing (\"SAVE $90 — $357 Every 3 months\") but no struck-through base price (read Dec 9, 2026)." },
      headlineVsMonthly: { note: "Headline \"from $99\" (sema) / \"from $139\" (tirz) is the 12-month \"BEST DEAL\"; the true month-to-month (1-month) is $129 (sema) / $179 (tirz). Read Dec 9, 2026." },
      membershipFee: { note: "\"No Membership · No Hidden [fees] · Cancel anytime · Free Shipping.\" Read Dec 9, 2026." },
      refundCancelTerms: { note: "\"Cancel anytime\"; \"fully refundable if you're not eligible.\" Read Dec 9, 2026." },
    },
  },
  {
    providerId: "directmeds",
    homepageReadOn: "2026-12-09",
    criteria: {
      countdown: "yes", strikethrough: "no", headlineVsMonthly: "yes", membershipFee: "no",
      preCheckedConsent: "na", autoRenewClarity: "na", notFdaDisclosure: "na", refundCancelTerms: "yes",
    },
    evidence: {
      countdown: { note: "\"Deal ends in: 01:13:04:16\"; exit pop-up \"LIMITED-TIME ONLY\" (read Dec 9, 2026)." },
      strikethrough: { note: "Discount anchors (\"HOLIDAY DEAL | UP TO 77% OFF LIMITED TIME\", \"Up to $228 OFF\" / \"Up to $280 OFF\") but no struck-through base number shown (read Dec 9, 2026)." },
      headlineVsMonthly: { note: "Headline \"$69/mo … lock in for life\" is a limited-time promo; no regular/ongoing price shown Dec 9, 2026." },
      membershipFee: { note: "\"no subscriptions, no surprise charges.\" Read Dec 9, 2026." },
      refundCancelTerms: { note: "\"full refund if the doctor does not approve treatment\"; \"no subscriptions.\" Read Dec 9, 2026." },
    },
  },
  // SHED: products only on Dec 9 (no price shown); last real read Nov 3. Too
  // thin to assess any practice first-hand - everything "Not yet assessed".
  { providerId: "shed", homepageReadOn: "2026-12-09", criteria: { ...na8 } },
  // Dec 10, 2026 additions to the index. We have a dated first-hand price read
  // for each, but have NOT assessed their checkout/funnel transparency
  // practices first-hand, so every criterion is "Not yet assessed" until a
  // dated homepage/funnel capture exists.
  { providerId: "arbor", homepageReadOn: "2026-12-10", criteria: { ...na8 } },
  { providerId: "bodybuildinghealth", homepageReadOn: "2026-12-10", criteria: { ...na8 } },
  { providerId: "snag", homepageReadOn: "2026-12-10", criteria: { ...na8 } },
  { providerId: "fridays", homepageReadOn: "2026-12-10", criteria: { ...na8 } },
  { providerId: "found", homepageReadOn: "2026-12-10", criteria: { ...na8 } },
  { providerId: "skinnyrx", homepageReadOn: "2026-12-10", criteria: { ...na8 } },
  // Dec 19, 2026: Pentides is tracked in the price index (operator-verified
  // price read) but its public pages and sign-up funnel have NOT been walked
  // first-hand (its site is network-blocked in this environment), so every
  // criterion is "Not yet assessed" until a dated homepage/funnel capture
  // exists. Listed here so the scorecard covers all index providers rather than
  // silently omitting one; no assessment value is invented.
  { providerId: "pentides", homepageReadOn: "2026-12-19", criteria: { ...na8 } },
];

/**
 * Build-time invariant. A criterion may be "yes"/"no" only when `evidence`
 * carries a dated note for it; the two funnel criteria additionally require
 * `funnelReviewedOn`. Any violation throws so a bad row fails the build rather
 * than silently rendering a flag we never observed. "we only score what we
 * observed" is therefore a code guarantee, not a promise.
 */
export function assertScorecard(rows: ScorecardRow[] = SCORECARD): void {
  for (const row of rows) {
    for (const { key } of SCORECARD_CRITERIA) {
      const flag = row.criteria[key];
      const hasEvidence = Boolean(row.evidence?.[key]?.note);
      if (flag !== "na" && !hasEvidence) {
        throw new Error(`transparency-scorecard: ${row.providerId}.${key} is "${flag}" but has no dated evidence note; must be "na".`);
      }
      if (flag !== "na" && FUNNEL_CRITERIA.includes(key) && !row.funnelReviewedOn) {
        throw new Error(`transparency-scorecard: ${row.providerId}.${key} is a funnel criterion set to "${flag}" without a funnelReviewedOn date; must be "na".`);
      }
    }
  }
}

// Enforce at module load so the build fails on a bad cell.
assertScorecard();

export const scorecardFor = (providerId: string): ScorecardRow | undefined =>
  SCORECARD.find((r) => r.providerId === providerId);

/** Count of criteria actually assessed (not "na") for a provider - the honest "X of N" roll-up. */
export const assessedCount = (row: ScorecardRow): number =>
  SCORECARD_CRITERIA.filter(({ key }) => row.criteria[key] !== "na").length;
