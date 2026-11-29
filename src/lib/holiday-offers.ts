// ───── Black Friday & Cyber Monday offers ─────
// The registry behind /weight-loss/black-friday-glp1-deals. House rules:
//  - An offer is added only when the operator has verified it on the
//    provider's own site or in its own communication, on the date recorded
//    in verifiedOn. Nothing is typed in from memory, press or a competitor's
//    page, and there are no placeholder offers: an empty list renders an
//    honest "nothing published yet" state.
//  - The regular price an offer is judged against is the verified price index
//    (PRICE_INDEX), never a figure written here, so "what you save" is always
//    verified price minus verified offer.
//  - Dates are the provider's stated window where it states one; otherwise
//    the window fields stay empty and the page says the end date is not
//    published.
// The season block is reused year to year: change the dates and the label.

export type HolidayVertical = "weight-loss" | "hair-loss" | "trt" | "hrt" | "ed" | "online-therapy";

export interface HolidayOffer {
  vertical: HolidayVertical;
  providerId: string;
  /** The offer in the provider's own terms, e.g. "$30 off the first month of semaglutide". */
  headline: string;
  /** What the offer applies to and the conditions attached, in plain words. */
  detail: string;
  /** Promo code, when the provider publishes one. */
  code?: string;
  /** Offer price per month in USD, when the offer is a stated monthly price (lets the page compute the gap against the index). */
  offerMonthly?: { semaglutide?: number; tirzepatide?: number };
  /** First day the provider states the offer is live (YYYY-MM-DD). */
  startsOn?: string;
  /** Last day the provider states the offer is live (YYYY-MM-DD). */
  endsOn?: string;
  /** Date the operator verified the offer on the provider's own site (YYYY-MM-DD). */
  verifiedOn: string;
  /** Where it was verified: the provider's page or communication, in words. */
  source: string;
}

export const HOLIDAY_SEASON = {
  label: "Black Friday & Cyber Monday 2026",
  year: 2026,
  blackFriday: "2026-11-27",
  cyberMonday: "2026-11-30",
  /** The page's own last-updated date: the newest verifiedOn below, or this when the list is empty. */
  pageUpdated: "2026-11-26",
};

/** Operator-verified offers only, newest verification first. */
export const HOLIDAY_OFFERS: HolidayOffer[] = [
  {
    vertical: "weight-loss",
    providerId: "wellmedr",
    headline: "Black Friday sale: $35/month semaglutide, $65/month tirzepatide",
    detail:
      "welludr's homepage banner read \"BLACK FRIDAY SALE DISCOUNT APPLIED! $35/mo Semaglutide | $65/mo Tirzepatide\" on November 26, 2026, with no end date shown and no code. These are the prices in our index, so the offer is the everyday listed rate rather than a further discount. The screenshot does not show the plan label, shipping cadence or cancellation terms. On November 20 the same banner read $39 and $69.",
    offerMonthly: { semaglutide: 35, tirzepatide: 65 },
    verifiedOn: "2026-11-26",
    source: "welludr homepage, operator screenshot",
  },
  {
    vertical: "weight-loss",
    providerId: "medvi",
    headline: "Up to $100 off: starting at $99 (GLP-1) and $166 (GLP-1 + GIP)",
    detail:
      "Medvi's site read \"SAVE BIG THIS FALL! Up to $100 OFF! STARTING at GLP-1: $99 | GLP-1 + GIP: $166 - OFFER ENDS DECEMBER 1ST\" on November 26, 2026, with \"Was $199 Now starting at $99\" and a countdown of about four days and nine hours. Medvi's site says the offer ends December 1 (Medvi's wording, not verified by us). \"Was $199\" is Medvi's own comparison, not a regular price we verified. Prescription and telemed visits are included, no insurance is required, there are no hidden fees and shipping is free, per Medvi. No code is shown.",
    offerMonthly: { semaglutide: 99, tirzepatide: 166 },
    endsOn: "2026-12-01",
    verifiedOn: "2026-11-26",
    source: "Medvi site, operator screenshot (text read; the image was not saved)",
  },
  {
    vertical: "weight-loss",
    providerId: "trimrx",
    headline: "Plans starting at $149 (not labelled a Black Friday offer)",
    detail:
      "TrimRx's homepage read \"Weight Loss Plans Starting at $149\" on November 26, 2026. The page does not call it a Black Friday or Cyber Monday offer, shows no code, no end date and no promotion banner, and shows no per-drug price. It is listed here as the current starting price, not as a holiday discount. On November 22 the site read plans from $179 with a \"$120 Off\" banner.",
    verifiedOn: "2026-11-26",
    source: "TrimRx homepage, operator screenshot",
  },
  {
    vertical: "weight-loss",
    providerId: "embody",
    headline: "Black Friday sale: $49/month semaglutide, $99/month tirzepatide",
    detail:
      "embody's homepage banner read \"Black Friday Sale Discount Applied!\" with compounded semaglutide at $49/month and tirzepatide at $99/month on November 26, 2026, a flat monthly rate, free expedited delivery (no timeline guaranteed). The same prices were listed under a pre-Black Friday banner on October 28, when our index recorded $69 and $119 before the sale. On November 26 a countdown on the page showed under five days until a price increase, and a pop-up called the discount a \"lifetime discount\" and said \"never pay a dollar more\"; those are embody's words, not ours, and we have not verified what they cover. The \"was $299\" shown on the page is embody's own comparison, not a regular price we have verified (our earlier regular prices were $79 and $129). No code is shown, and the countdown is the only timing given: no end date is stated.",
    offerMonthly: { semaglutide: 49, tirzepatide: 99 },
    verifiedOn: "2026-11-26",
    source: "embody homepage and offer pop-up, operator screenshots",
  },
  {
    vertical: "weight-loss",
    providerId: "shed",
    headline: "30% off your first month's GLP-1 program",
    detail:
      "SHED's homepage banner read \"Get 30% off your first month's GLP-1 program\" on November 26, 2026. The page does not call it a Black Friday or Cyber Monday offer, shows no price and no code, and states no end date. It applies to the first month only, so it is not a saving on month two onward. Our earlier listing said 20% off the first month.",
    verifiedOn: "2026-11-26",
    source: "SHED homepage, operator screenshot",
  },
  {
    vertical: "weight-loss",
    providerId: "altrx",
    headline: "Black Friday sale: 15% off with code FRIDAY15",
    detail:
      "altRx's site banner read \"Black Friday Sale - 15% Off Use Code FRIDAY15\" on November 20, 2026. The page does not say whether its listed base prices ($89/month semaglutide, $149/month tirzepatide) are before or after the code, what the 15% applies to, or when the sale ends. We did not re-read the banner on November 26, 2026: that day's screenshot shows only the homepage hero, with \"Start for $89/mo\". No end date is stated.",
    code: "FRIDAY15",
    verifiedOn: "2026-11-20",
    source: "altRx website banner, operator screenshot",
  },
  {
    vertical: "weight-loss",
    providerId: "wellmedr",
    headline: "Pre-Black Friday sale: $41/month semaglutide, $71/month tirzepatide",
    detail:
      "welludr lowered its pre-Black Friday sale on October 28 to compounded semaglutide from $41/month and tirzepatide from $71/month, down from the $49 and $89 its banner showed earlier the same day, per its partner pricing notice; the rates sit on the 12-month plan at the same price at every dose, the provider says they hold for the immediate future, and no code or end date is stated.",
    offerMonthly: { semaglutide: 41, tirzepatide: 71 },
    verifiedOn: "2026-10-28",
    source: "welludr partner pricing notice of October 28, 2026 and the homepage banner, operator screenshots",
  },
];

/**
 * Providers the operator checked for a holiday offer and found none, with
 * the date and what the site showed instead. "Checked, nothing published"
 * is information the reader can use; "not checked yet" is the default.
 */
export interface HolidayCheck {
  vertical: HolidayVertical;
  providerId: string;
  checkedOn: string;
  /** What the provider's site showed on that date, in words. */
  found: string;
}

export const HOLIDAY_CHECKS: HolidayCheck[] = [
  {
    vertical: "weight-loss",
    providerId: "eden",
    checkedOn: "2026-11-26",
    found: "the part of the homepage captured shows \"Monthly pricing at every dose\" at $99 semaglutide and $129 tirzepatide, with no Black Friday or Cyber Monday offer shown",
  },
  {
    vertical: "weight-loss",
    providerId: "collective",
    checkedOn: "2026-11-26",
    found: "the part of the homepage captured (cropped on the right) shows \"Get GLP-1s at $59/month\", with no Black Friday or Cyber Monday offer shown",
  },
  {
    vertical: "weight-loss",
    providerId: "altrx",
    checkedOn: "2026-10-28",
    found: "homepage shows the everyday plan from $89/month with the price locked at every dose; no Black Friday or Cyber Monday offer",
  },
];

export function latestCheck(providerId: string, vertical: HolidayVertical = "weight-loss"): HolidayCheck | undefined {
  return HOLIDAY_CHECKS.filter((c) => c.vertical === vertical && c.providerId === providerId).sort((a, b) => b.checkedOn.localeCompare(a.checkedOn))[0];
}

export function offersFor(vertical: HolidayVertical): HolidayOffer[] {
  return HOLIDAY_OFFERS.filter((o) => o.vertical === vertical);
}

export function latestVerified(): string {
  const dates = [...HOLIDAY_OFFERS.map((o) => o.verifiedOn), ...HOLIDAY_CHECKS.map((c) => c.checkedOn), HOLIDAY_SEASON.pageUpdated].sort();
  return dates[dates.length - 1];
}

export type OfferStatus = "upcoming" | "live" | "ended" | "unstated";

/** Status on a given day (YYYY-MM-DD), from the provider's stated window only. */
export function offerStatus(o: HolidayOffer, today: string): OfferStatus {
  if (!o.startsOn && !o.endsOn) return "unstated";
  if (o.startsOn && today < o.startsOn) return "upcoming";
  if (o.endsOn && today > o.endsOn) return "ended";
  return "live";
}
