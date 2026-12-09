// ───── The verified GLP-1 price index ─────
// One registry, real published prices only - the single source of truth for
// the price-first switcher pages (/cheapest-glp1, /switch-from-ozempic).
// Every figure here is a provider-published price we have verified; never add a row or edit a number from memory or estimation.
// Sorted by semaglutide price ascending - the order IS the editorial answer.

export type PriceCell = {
  /** Headline monthly figure, e.g. "$49" or "from $179". */
  price: string;
  /** The honest condition attached to that figure - promo, plan, cadence. */
  note: string;
} | null; // null = the provider doesn't publish this medication

export type PriceIndexRow = {
  providerId: string;
  /** The one-line edge - why this row exists in the index. */
  edge: string;
  semaglutide: PriceCell;
  tirzepatide: PriceCell;
  /**
   * A single published "plans from" price, used when the provider's page
   * does not tie its starting price to one medication. Set it with both
   * medication cells null; the row then reads "Plans from $X" and stays out
   * of the per-medication price ranges (the figure can't be attributed).
   */
  plan?: { price: string; note: string };
  shipping: string;
  commitment: string;
  /**
   * ISO date of the newest first-hand read of this row's listed prices. Since
   * Dec 6, 2026 every row carries one, including rows last read before
   * PRICE_INDEX_VERIFIED: the tracker prints it as the row's "Price read" date
   * and /glp1-prices.csv as `price_read_on`, so an older read no longer looks
   * like a fresh one. It also feeds PRICE_INDEX_LATEST_READ and the tracker's
   * dated sentences. Never set it without a read on record (operator
   * screenshot, our own capture, or the dated change-log entry that set the
   * price); a row with no supportable date leaves it out and the tracker shows
   * "on or before" PRICE_INDEX_VERIFIED instead. It dates the price, not every
   * later look at the provider's site: shed's Nov 26 read showed an offer and
   * no price, so shed's price keeps Nov 3.
   */
  readOn?: string;
  /**
   * The provider's own promotion banner on the newest read of this row, in the
   * provider's words, with the date it was read; "previous" keeps the banner it
   * replaced and the last date we saw that one. Dated history only: it feeds
   * the tracker's sentence about the lowest price and never says a sale is
   * running today. Set it only from a read on record.
   */
  promoLabel?: { label: string; readOn: string; previous?: { label: string; lastSeen: string } };
  /** Always null since Nov 16, 2026 (review-platform data is no longer shown). */
};

// Rows below: operator check of each provider's own site, November 3, 2026;
// embody re-read November 16, 26 and 29, 2026 (prices unchanged on
// Nov 26 and Nov 29; Nov 26 is in the change log, Nov 29 is a no-move
// re-read with no entry, like eden's and altrx's); collective's $59 semaglutide price and
// terms re-read November 26, 2026 (unchanged; tirzepatide and membership
// keep their Nov 11 read); medvi's $99 / $166 offer read November 26, 2026
// (plan-level row, see the change log); trimrx's starting price read November 26, 2026
// ($149, down from $179 on Nov 22; see the change log); welludr's $35/$65 read November 26, 2026 under its
// "Black Friday sale discount applied" banner (moved from $39/$69 on Nov 20; see the change log) and re-read
// December 4, 2026 (operator screenshot of the home page: same banner, same prices, no end date shown; a no-move
// re-read with no change-log entry); embody re-read December 4, 2026 (operator screenshots of the sign-up funnel:
// "Flat rate at $49/month" and "$99/month", unchanged, no entry); shed's 30% first-month offer noted Nov 26, 2026
// (no price shown); altrx's $89 and $149 starting prices re-read December 3,
// 2026 (unchanged; the Nov 20 Black Friday banner is no longer displayed); healthrx and directmeds re-read
// November 18, 2026; eden re-read November 24, 2026 on eden.health and November 26, 2026
// (prices unchanged at $99 and $129, so no change-log entry; see the change log).
//
// December 6, 2026 (partial pass, evidence in ops/research/2026-12-06-price-pass.md and
// ops/qa/price-pass-2026-12-06/): welludr, embody, altrx, collective, eden and directmeds re-read on their own
// pages, prices unchanged, no change-log entries (welludr's banner now reads "NEW YEAR. NEW YOU. HOLIDAY
// SAVINGS!"; embody's reads "CYBER WEEK SALE PROMO APPLIED"). healthrx re-read (our capture of its pricing page
// plus operator screenshots of its product pages): the $125 / $199 we listed as a no-commitment "monthly plan"
// is the rate on a 3-month agreement; the row now lists the month-to-month price, $139 / $244, and keeps the
// agreement rates in the note (see the change log). sprout, medvi, bmimd and shed could not be read that day and
// trimrx's home page could not be read, so those five rows keep their earlier dates.
//
// Which plan is the headline: the PriceCell comment above defines 'price' only as the "headline monthly figure"
// and leaves the plan to the note, and the rows are not uniform (sprout lists its lowest rate, the 12-month plan,
// as "from $99" with the monthly price in the note; bmimd lists the 3-month plan that was captured). For healthrx
// the headline is the month-to-month price, the plan the row was moved to on Nov 18 (operator instruction, Dec 6,
// 2026). Wording note: the cost calculator treats a row as billed in 12-month blocks when a note or commitment
// contains "12-month" or "12-mo", so the healthrx row writes its agreement lengths as "12 months".
//
// Per-row read dates for the five rows not read on Dec 6 (added Dec 6, 2026; no price changed). Each date is the
// newest read of the listed price that the repo can show:
//   sprout  2026-11-03  change-log entry "Sprout website, November 3, 2026" set from $99 / from $149; row unchanged
//                       since #530; not readable Nov 20 (ops/research/2026-11-20-price-reverify.md) or Dec 6
//                       (ops/research/2026-12-06-price-pass.md).
//   bmimd   2026-11-03  change-log entry "bmiMD website, November 3, 2026" added the row at $149 / $159; unchanged
//                       since #530; blocked Nov 20 and Dec 6 (same two files).
//   shed    2026-11-03  operator check of each provider's site on Nov 3 (#530 listed from $199 / from $299 as
//                       starting prices; no change-log entry because the figures did not move); the Nov 26 read
//                       showed an offer and no price (change log), and the site was not readable Nov 20 or Dec 6.
//   medvi   2026-11-26  operator screenshot, Nov 26, 2026 (plan note and change-log entry); blocked Dec 6.
//   trimrx  2026-11-26  home page hero, operator screenshot, Nov 26, 2026 (plan note and change-log entry). The
//                       home page could not be read Dec 6; /glp1 read "Starting at $179" on Nov 22 and Dec 6
//                       (ops/research/2026-12-06-price-pass.md), which is with the operator and not applied here.
export const PRICE_INDEX: PriceIndexRow[] = [
  {
    providerId: "wellmedr",
    edge: "Lowest price in our index (read Dec 6, 2026, under welludr's \"NEW YEAR. NEW YOU. HOLIDAY SAVINGS!\" banner) - same price at every dose",
    semaglutide: { price: "$35", note: "shown under welludr's \"NEW YEAR. NEW YOU. HOLIDAY SAVINGS!\" banner on Dec 6, 2026 (welludr's get-started page, our read; plan card \"Monthly Plan Starting At $35 a month\", shipped every 4 weeks, cancel or change anytime); no end date shown; the same $35 was shown under its \"Black Friday sale discount applied\" banner on Dec 4, 2026 (welludr's home page, operator screenshot; first read at $35 on Nov 26, 2026), and that banner was not shown on the get-started page read Dec 6; the page labelled it \"Monthly Plan\" when read Nov 20, 2026 at $39 (previously listed as the 12-month plan at $41)" },
    tirzepatide: { price: "$65", note: "shown under welludr's \"NEW YEAR. NEW YOU. HOLIDAY SAVINGS!\" banner on Dec 6, 2026 (welludr's get-started page, our read; plan card \"Monthly Plan Starting At $65 a month\", shipped every 4 weeks, \"Same price regardless of dosage\", cancel or change anytime); no end date shown; the same $65 was shown under its \"Black Friday sale discount applied\" banner on Dec 4, 2026 (welludr's home page, operator screenshot; first read at $65 on Nov 26, 2026), and that banner was not shown on the get-started page read Dec 6; the page labelled it \"Monthly Plan\" when read Nov 20, 2026 at $69 (previously listed as the 12-month plan at $71)" },
    shipping: "Ships in 3-5 business days",
    commitment: "Monthly plan shipped every 4 weeks; cancel or change anytime (plan cards on welludr's get-started page, read Dec 6, 2026; the 12-month plan was no longer shown on the page read Nov 20, 2026)",
    readOn: "2026-12-06",
    promoLabel: { label: "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!", readOn: "2026-12-06", previous: { label: "Black Friday sale discount applied", lastSeen: "2026-12-04" } },
  },
  {
    providerId: "embody",
    edge: "Flat monthly rate; free expedited delivery (no timeline guaranteed)",
    semaglutide: { price: "$49", note: "embody's sign-up funnel labels it \"Flat rate at $49/month\" beside a struck-through $299 (operator screenshots, read Dec 4, 2026; the $299 is embody's own comparison, not a verified regular price); flat monthly rate; a later funnel screen the same day listed plan tiers at $79, $76 and $73 a month, so confirm the plan at checkout; on Dec 6, 2026 embody's home page read \"CYBER WEEK SALE PROMO APPLIED. SAVE $250 EVERY MONTH + FAST, FREE SHIPPING!\" with \"FLAT RATE AT $49/month\" (our read, screenshot on file; the $250 is embody's own comparison with no base stated; no end date shown; the sign-up funnel was not re-read that day); on Nov 26, 2026 the homepage banner read \"Black Friday Sale Discount Applied\" with a countdown showing under five days until a price increase, and a pop-up called it a \"lifetime discount\" and said \"never pay a dollar more\" (embody's words, not verified by us); the price was still $49 on Nov 29, Dec 4 and Dec 6" },
    tirzepatide: { price: "$99", note: "embody's sign-up funnel labels it \"Flat rate at $99/month\" beside a struck-through $349 (operator screenshots, read Dec 4, 2026; the $349 is embody's own comparison, not a verified regular price); flat monthly rate; on Dec 6, 2026 embody's home page read \"CYBER WEEK SALE PROMO APPLIED. SAVE $250 EVERY MONTH + FAST, FREE SHIPPING!\" with \"FLAT RATE AT $99/month\" (our read, screenshot on file; the $250 is embody's own comparison with no base stated; no end date shown; the sign-up funnel was not re-read that day); shown in embody's \"Black Friday Sale Discount Applied\" banner on Nov 26, 2026 and unchanged at $99 on Nov 29, Dec 4 and Dec 6" },
    shipping: "Free expedited delivery, cold-chain; no timeline guaranteed",
    commitment: "Flat monthly rate; embody says you can pause or adjust at any time (embody's site, read Nov 29, 2026)",
    readOn: "2026-12-06",
  },
  {
    providerId: "altrx",
    edge: "Low starting prices, plus a real brand-name shelf",
    semaglutide: { price: "from $89", note: "starting price (\"Start for $89/mo\", altRx's home page, and \"$89/mo\" on its product page, read Dec 6, 2026; unchanged from Dec 3); compounded, not FDA-approved; flat at every dose; the page also says HSA/FSA approved, no price hike, no insurance required and free shipping; no promo banner was displayed Dec 3 or Dec 6 (a \"Black Friday Sale - 15% Off Use Code FRIDAY15\" banner was seen Nov 20, 2026 and is no longer shown)" },
    tirzepatide: { price: "from $149", note: "starting price (\"$149/mo\", altRx's product page, read Dec 6, 2026; unchanged from Dec 3); compounded, not FDA-approved; no promo banner displayed Dec 3 or Dec 6 (the Nov 20, 2026 Black Friday banner is no longer shown)" },
    shipping: "Free shipping, about 4-5 business days (altRx site, read Dec 3, 2026)",
    commitment: "Cancel at least 72 hours before the next billing date; all payments final and non-refundable (altRx refund policy, updated Aug 25, 2026)",
    readOn: "2026-12-06",
  },
  {
    providerId: "healthrx",
    edge: "Overnight cold-chain delivery; one month-to-month price, or a $39 first month on an agreement of 3, 6 or 12 months",
    semaglutide: { price: "$139", note: "month to month with no agreement (\"$139/month, the same every month\"; HealthRx's site, read Dec 6, 2026); with an agreement the first month is $39 and the later months are $125/month on a 3-month agreement, $115/month on 6 months or $105/month on 12 months (the page says the selected plan \"requires a 3-month agreement\"); HealthRx shows the agreement rates with \"10% member savings already applied\" and offers a further 5% off for paying upfront (its wording); its pricing page says \"Prices current as of November 27, 2026\"" },
    tirzepatide: { price: "$244", note: "month to month with no agreement (\"$244/month, the same every month\"; HealthRx's site, read Dec 6, 2026); with an agreement the first month is $39 and the later months are $199/month on a 3-month agreement, $179/month on 6 months or $159/month on 12 months (the page says the selected plan \"requires a 3-month agreement\"); HealthRx shows the agreement rates with \"10% member savings already applied\" and offers a further 5% off for paying upfront (its wording)" },
    shipping: "Overnight cold-chain shipping",
    commitment: "None on the month-to-month price ($139 semaglutide, $244 tirzepatide). The $39 first month and the lower monthly rates require an agreement of 3, 6 or 12 months; $125 / $199 is the 3-month agreement (HealthRx's site, read Dec 6, 2026)",
    readOn: "2026-12-06",
  },
  {
    providerId: "collective",
    edge: "Second-lowest tirzepatide price we track (welludr's Nov 26 sale price is $65), flat at every dose, with a $199/year membership instead of a markup",
    semaglutide: { price: "$59", note: "same price at any dose, no multi-month orders required, cancel easily anytime (Collective's site, read Dec 6, 2026; unchanged from Nov 26); plus $199/year membership, billed annually after a 21-day free trial (Collective's site, read Dec 6, 2026)" },
    tirzepatide: { price: "$69", note: "same price at any dose (Collective's site, read Dec 6, 2026); plus $199/year membership, billed annually after a 21-day free trial" },
    shipping: "2-day express cold shipping included; most orders within 7 days of the medical review",
    commitment: "Month to month, no multi-month orders, cancel anytime; membership billed annually after the trial",
    readOn: "2026-12-06",
  },
  {
    providerId: "eden",
    edge: "One flat price every month and at every dose; Eden says it includes 24/7 real human support",
    semaglutide: { price: "$99", note: "flat every month, same price at every dose (monthly pricing at every dose, Eden's site, page text read Dec 6, 2026, unchanged from Nov 24 and Nov 26); excluding new member discounts or specific plans, standard full-price rate and the Terms allowing price changes per eden.health, read Nov 24, 2026" },
    tirzepatide: { price: "$129", note: "flat every month, same price at every dose (monthly pricing at every dose, Eden's site, page text read Dec 6, 2026, unchanged from Nov 24 and Nov 26); excluding new member discounts or specific plans, standard full-price rate and the Terms allowing price changes per eden.health, read Nov 24, 2026" },
    shipping: "Free expedited shipping; delivery step labelled 2 - 3 business days (Eden's Terms do not guarantee a time); read Nov 24, 2026",
    commitment: "No long-term contract; month-to-month subscription, cancel in Account Settings at least 48 hours before renewal; pricing pages say no membership fee (the Terms still mention a membership program); read Nov 24, 2026. Eden's site also said \"one clear, all-inclusive price, no annual or long term plans required\" on Nov 26 and Dec 6, 2026",
    readOn: "2026-12-06",
  },
  {
    providerId: "sprout",
    edge: "Same price at any dose, with 12-, 6- and 3-month plans below the monthly rate",
    semaglutide: { price: "from $99", note: "12-month plan, $1,188 billed upfront; monthly $149, no commitment" },
    tirzepatide: { price: "from $149", note: "12-month plan, $1,788 billed upfront; monthly $199, no commitment" },
    shipping: "Prescription shipped within 2 days",
    commitment: "No membership fee; monthly option with no commitment; plans renew until cancelled",
    readOn: "2026-11-03",
  },
  {
    providerId: "medvi",
    edge: "All-inclusive care: visits, dietician and coaching in the price",
    semaglutide: null,
    tirzepatide: null,
    plan: { price: "from $99", note: "\"STARTING at GLP-1: $99 | GLP-1 + GIP: $166\" with \"Up to $100 OFF!\" (Medvi's site, operator screenshot, Nov 26, 2026; Medvi says the offer ends December 1); \"Was $199\" is Medvi's own comparison; prescription and telemed visits included, no insurance required, no hidden fees, free shipping; the $166 GLP-1 + GIP figure is kept here, not as a per-drug tirzepatide row" },
    shipping: "Free shipping",
    commitment: "None - no membership or hidden fees; HSA/FSA",
    readOn: "2026-11-26",
  },
  {
    providerId: "directmeds",
    edge: "Needle-free sublingual semaglutide option, no subscriptions, shipped within 1 business day",
    semaglutide: { price: "from $249", note: "sublingual (under-the-tongue) semaglutide; injections from $297/month (medication not named on the page); 6- or 12-month bulk pricing offered but not published (DirectMeds' site, read Dec 6, 2026; unchanged from Nov 18)" },
    tirzepatide: null,
    shipping: "Free shipping, arrives in 1-2 days",
    commitment: "None - \"no subscriptions, no surprise charges\"; full refund if the doctor does not approve treatment",
    readOn: "2026-12-06",
  },
  {
    providerId: "trimrx",
    edge: "Custom dosing with unlimited provider check-ins",
    semaglutide: null,
    tirzepatide: null,
    plan: { price: "from $149", note: "weight loss plans starting at $149 (TrimRx site, read Nov 26, 2026); no per-drug price and no promotion banner shown that day (Nov 22 read $179 with a \"$120 Off\" banner)" },
    shipping: "Free tracked delivery, often next-day",
    commitment: "Month to month - cancel before your next billing cycle",
    readOn: "2026-11-26",
  },
  {
    providerId: "bmimd",
    edge: "Same price at every dose; fully refundable if you're not eligible",
    semaglutide: { price: "$149", note: "3-month plan ($447); limited-time price" },
    tirzepatide: { price: "$159", note: "3-month plan ($477); limited-time price" },
    shipping: "Free shipping on subscription orders",
    commitment: "3-month plan shown; 12-, 6- and 1-month plans also offered",
    readOn: "2026-11-03",
  },
  {
    providerId: "shed",
    edge: "Coaching included and a 5%-in-120-days money-back guarantee",
    semaglutide: { price: "from $199", note: "starting price; SHED's site showed \"Get 30% off your first month's GLP-1 program\" on Nov 26, 2026 (no price shown that day; our price keeps its earlier read date)" },
    tirzepatide: { price: "from $299", note: "starting price; SHED's site showed \"Get 30% off your first month's GLP-1 program\" on Nov 26, 2026 (no price shown that day; our price keeps its earlier read date)" },
    shipping: "Home delivery included",
    commitment: "None - HSA/FSA approved",
    readOn: "2026-11-03",
  },
];

// Date of the last operator verification pass over the index above. Bump it
// whenever a row is re-checked or changed - the statistics page prints it as
// the dataset's "verified as of" date and emits it as schema dateModified.
//
// What this date is and is not (Dec 5, 2026): it was last moved on Nov 18,
// 2026, when the healthrx, directmeds and embody rows were re-read (#649). The
// last check of every provider's site in one pass was Nov 3, 2026 (#530).
// Single-row reads since Nov 18 (Nov 20 to Dec 4) are dated in each row's note
// and did not move it, and it must not be moved to a date on which only some
// rows were read: pages print it as "Prices verified <date>", which a reader
// takes to cover every row. Move it only after a pass over all rows. For the
// newest read of any single row use PRICE_INDEX_LATEST_READ below.
//
// Dec 6, 2026: not moved. Seven of twelve rows were read that day (welludr,
// embody, altrx, healthrx, collective, eden, directmeds); sprout, medvi, bmimd
// and shed could not be read and trimrx's home page is still to be confirmed.
export const PRICE_INDEX_VERIFIED = "2026-11-18";

// Newest first-hand read of any row's prices: the latest `readOn` above, never
// earlier than PRICE_INDEX_VERIFIED (rows may carry an older `readOn`; the
// maximum is what counts here). Derived, so it cannot be set by hand. It
// says that at least one provider was read that day, not that all were; label
// it "latest price read", never "prices verified".
export const PRICE_INDEX_LATEST_READ: string = [PRICE_INDEX_VERIFIED, ...PRICE_INDEX.map((r) => r.readOn ?? "")].sort().at(-1)!;

/** Newest first-hand read of one provider's listed prices, when one is on record (it can be older than the verification pass). */
export const priceReadOn = (providerId: string): string | undefined => PRICE_INDEX.find((r) => r.providerId === providerId)?.readOn;

// ───── Public change log ─────
// One entry per operator-verified change, newest first, describing what our
// listing said before and after. Only add an entry when the underlying row
// actually changed after verification - this log is the citable record behind
// the GLP-1 price tracker page, its RSS feed (/glp1-price-changes.xml) and its
// CSV download (/glp1-price-changes.csv).
//
// `moves` is the machine-readable half of the entry: the before and after
// headline monthly price per medication, copied from the same verified figures
// the `change` sentence states. Leave `moves` out when only a condition moved
// (a promotion extended, plan terms reworded) - the entry then reads as a
// terms change, never as an invented price move. `from: null` = a medication
// newly listed. `source` names where the new figure was read.
//
// Adding a change (the whole workflow): update the row in PRICE_INDEX above,
// add one entry here with its date, `change`, `moves` and `source`, and bump
// PRICE_INDEX_VERIFIED. Every page, the feed and the CSV update from that.
export type PriceMove = {
  drug: "semaglutide" | "tirzepatide";
  /** Previous listed headline monthly price in USD; null when newly listed. */
  from: number | null;
  /** New listed headline monthly price in USD. */
  to: number;
  /** Condition attached to the new figure, as the provider states it. */
  condition?: string;
  /** True when the listing changed basis (plan type or what the page shows), so from and to are not like for like. */
  relisted?: boolean;
};

export type PriceChange = {
  date: string;
  providerId: string;
  change: string;
  moves?: PriceMove[];
  source?: string;
};

export const PRICE_CHANGELOG: PriceChange[] = [
  {
    date: "2026-12-06",
    providerId: "healthrx",
    change:
      "Correction to our listing, not a price move by HealthRx that we can show. Since November 18 we listed $125/month for compounded semaglutide and $199/month for compounded tirzepatide as a monthly plan with no commitment. On HealthRx's site on December 6, 2026 those figures are the rates on a 3-month agreement: $39 for the first month, then $125 or $199 a month, with the page stating that the selected plan \"requires a 3-month agreement\". Agreements of 6 and 12 months are $115 and $105 a month for semaglutide and $179 and $159 for tirzepatide, each after a $39 first month. The month-to-month price, with no agreement and no $39 first month, is $139 for semaglutide and $244 for tirzepatide (\"the same every month\"). Our listing now shows the month-to-month price and keeps the agreement rates in the condition. HealthRx shows the agreement rates with \"10% member savings already applied\", a free membership it values at $240 a year and a further 5% off for paying upfront (its wording); its pricing page states \"Prices current as of November 27, 2026.\" We do not know on what date the plan structure changed. Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 125, to: 139, condition: "month to month, no agreement; $39 first month then $125/month on a 3-month agreement", relisted: true },
      { drug: "tirzepatide", from: 199, to: 244, condition: "month to month, no agreement; $39 first month then $199/month on a 3-month agreement", relisted: true },
    ],
    source: "healthrx.com pricing page (our read) and semaglutide and tirzepatide product pages (operator screenshots), December 6, 2026",
  },
  {
    date: "2026-11-26",
    providerId: "medvi",
    change:
      "Medvi's site (operator screenshot, November 26, 2026) read \"SAVE BIG THIS FALL! Up to $100 OFF! STARTING at GLP-1: $99 | GLP-1 + GIP: $166 - OFFER ENDS DECEMBER 1ST\", with \"Was $199 Now starting at $99\" and a countdown of about four days and nine hours. Our from $99 listing is unchanged. The $166 GLP-1 + GIP figure is the same number we listed for tirzepatide until November 3, when Medvi's page stopped showing it; it is shown again, labelled GLP-1 + GIP. We record it here and in the plan note, and have not added a per-drug tirzepatide row, which would add a tenth provider to the tirzepatide tables and medians. \"Was $199\" is Medvi's own comparison, not a regular price we verified; we list no regular price. Medvi's site says the offer ends December 1 (Medvi's wording, not verified by us). The screenshot also reads \"Prescription & telemed visits included. No insurance required. No hidden fees. Free shipping.\"",
    source: "Medvi website, operator screenshot, November 26, 2026",
  },
  {
    date: "2026-11-26",
    providerId: "trimrx",
    change:
      "Listing now shows TrimRx's \"Weight Loss Plans Starting at $149\" (homepage hero, November 26, 2026), down from the \"starting at $179\" we listed on November 22 with an \"Exclusive Promotion Applied! $120 Off\" banner. The Nov 26 screenshot shows no banner and no per-drug price, so we do not know whether the drop is a new regular start or a promotion, or how long it lasts. The hero also reads \"Online provider visits included. No insurance required.\", \"Straightforward pricing with no surprise fees.\" and \"Cancel Before Your Next Billing Cycle\" (TrimRx's wording). Compounded medicines are not FDA-approved.",
    source: "TrimRx homepage, operator screenshot, November 26, 2026",
  },
  {
    date: "2026-11-26",
    providerId: "wellmedr",
    change:
      "Black Friday sale price moved again: compounded semaglutide now listed at $35/month (previously $39) and tirzepatide at $65/month (previously $69). welludr's page read \"BLACK FRIDAY SALE DISCOUNT APPLIED! $35/mo Semaglutide | $65/mo Tirzepatide\" on November 26, 2026, with no end date shown. The screenshot does not show the plan label, shipping cadence or cancellation terms, so those keep their November 20 read (Monthly Plan, shipped every 4 weeks, same price at every dose, cancel or change anytime). The page also says its GLP-1 medications have been used by 100,000 patients across the U.S. (welludr's own statement). Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 39, to: 35, condition: "Black Friday sale; no end date shown" },
      { drug: "tirzepatide", from: 69, to: 65, condition: "Black Friday sale; no end date shown" },
    ],
    source: "welludr (wellmedr.com) homepage, operator screenshot, November 26, 2026",
  },
  {
    date: "2026-11-26",
    providerId: "shed",
    change:
      "No price move listed. SHED's homepage read \"Get 30% off your first month's GLP-1 program\" on November 26, 2026. The page showed no price, so SHED's from $199 semaglutide and from $299 tirzepatide keep their earlier read date, and we do not know whether they are before or after the offer or how long it lasts (no end date shown). Our earlier listing said 20% off the first month. The offer is SHED's wording, not a regular price.",
    source: "SHED homepage, operator screenshot, November 26, 2026",
  },
  {
    date: "2026-11-26",
    providerId: "embody",
    change:
      "No price move: compounded semaglutide stays at $49/month and tirzepatide at $99/month. The label changed from a pre-Black Friday sale to \"Black Friday Sale Discount Applied\", the homepage now shows a countdown (under five days until a price increase on our read) where the Nov 16 read showed none, and embody's pop-up calls the discount a \"lifetime discount\" and says \"never pay a dollar more\" (embody's words, not verified by us). The \"was $299\" price on the page is embody's own comparison, not a regular price we have verified; our earlier regular prices were $79 and $129.",
    source: "embody homepage and offer pop-up, operator screenshots, November 26, 2026",
  },
  {
    date: "2026-11-22",
    providerId: "trimrx",
    change:
      "Listing now shows TrimRx's published \"starting at $179\" (offer cards on trimrx.com/glp1; its pricing and home page descriptions read \"plans from $179/mo\"), up from the \"plans starting at $149\" we listed on November 3. The page does not tie $179 to one drug or dose, and it does not say whether $179 is before or after the \"Exclusive Promotion Applied! $120 Off\" banner shown that day. We do not know how long the banner lasts. TrimRx still shows no separate per-drug price we could read. Compounded medicines are not FDA-approved.",
    source: "TrimRx website (trimrx.com/glp1, pricing page and home page), November 22, 2026",
  },
  {
    date: "2026-11-20",
    providerId: "wellmedr",
    change:
      "Black Friday sale: compounded semaglutide now listed at $39/month (previously $41) and tirzepatide at $69/month (previously $71). welludr's page shows \"BLACK FRIDAY SALE DISCOUNT APPLIED!\" with no end date. The page now labels these prices \"Monthly Plan\" (shipped every 4 weeks, same price at every dose, cancel or change anytime); our earlier $41 and $71 were listed as the 12-month plan, which this page no longer shows, so the basis may differ. Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 41, to: 39, condition: "Black Friday sale; page labels it Monthly Plan, shipped every 4 weeks" },
      { drug: "tirzepatide", from: 71, to: 69, condition: "Black Friday sale; page labels it Monthly Plan, shipped every 4 weeks, same price at every dose" },
    ],
    source: "welludr (wellmedr.com) get-started page, November 20, 2026",
  },
  {
    date: "2026-11-20",
    providerId: "altrx",
    change:
      "Black Friday sale live: a sitewide banner reads \"Black Friday Sale - 15% Off Use Code FRIDAY15\". The listed base prices are unchanged at $89/month for semaglutide and $149/month for tirzepatide. The page does not say whether those figures are before or after the code, what the 15% applies to, or when the sale ends.",
    source: "altRx website, November 20, 2026",
  },
  {
    date: "2026-11-18",
    providerId: "healthrx",
    change:
      "Listing now follows HealthRx's monthly plan as shown on its pages: $39 for the first month, then $125/month for compounded semaglutide and $199/month for compounded tirzepatide until canceled. The 12-month rates we listed before (from $97 and from $177) are no longer displayed; the pages say longer plans have a lower monthly price without showing the tiers. HealthRx's pricing page states \"Prices current as of October 15, 2026.\"",
    moves: [
      { drug: "semaglutide", from: 97, to: 125, condition: "monthly plan; $39 first month, then $125/month until canceled", relisted: true },
      { drug: "tirzepatide", from: 177, to: 199, condition: "monthly plan; $39 first month, then $199/month until canceled", relisted: true },
    ],
    source: "healthrx.com homepage, semaglutide page and pricing page, November 18, 2026",
  },
  {
    date: "2026-11-18",
    providerId: "directmeds",
    change:
      "Listing now shows DirectMeds' published \"Plans start at $249/month for sublingual Semaglutide, and $297/month for injections,\" with no subscriptions and 6- or 12-month bulk plans offered but not priced on the page. Previously listed as plans from $147 (not tied to one medication), a figure no longer on the page. The injection price is not tied to a named medication, so no tirzepatide price is listed.",
    moves: [{ drug: "semaglutide", from: 147, to: 249, condition: "sublingual semaglutide; injections from $297/month", relisted: true }],
    source: "directmeds.com weight-loss page, November 18, 2026",
  },
  {
    date: "2026-11-11",
    providerId: "collective",
    change:
      "Newly listed. Compounded semaglutide $59/month and tirzepatide $69/month, the same price at every dose, month to month with no multi-month orders. A $199 annual membership (billed yearly, 21-day free trial) covers unlimited doctor messaging, check-ins and 2-day express cold shipping; averaged over a year it adds about $16.58 a month.",
    moves: [
      { drug: "semaglutide", from: null, to: 59, condition: "plus $199/year membership after a 21-day free trial" },
      { drug: "tirzepatide", from: null, to: 69, condition: "plus $199/year membership after a 21-day free trial" },
    ],
    source: "collective.org homepage and FAQ, November 11, 2026",
  },
  {
    date: "2026-11-03",
    providerId: "sprout",
    change:
      "Lowest listed price now on the 12-month plan: compounded semaglutide from $99/month and tirzepatide from $149/month, billed upfront ($1,188 and $1,788 for 52 weeks). Previously listed from $149 and $199, which remain Sprout's monthly, no-commitment prices. 6- and 3-month plans sit in between (semaglutide $110 and $125, tirzepatide $160 and $180); same price at any dose.",
    moves: [
      { drug: "semaglutide", from: 149, to: 99, condition: "12-month plan, $1,188 billed upfront" },
      { drug: "tirzepatide", from: 199, to: 149, condition: "12-month plan, $1,788 billed upfront" },
    ],
    source: "Sprout website, November 3, 2026",
  },
  {
    date: "2026-11-03",
    providerId: "healthrx",
    change:
      "Lowest listed rates now from $97/month for compounded semaglutide (previously $99, listed as a 12-month prepaid plan) and from $177/month for tirzepatide (previously from $179), both on the 12-month plan. The monthly plan is $99 for the first month; 3- and 6-month plans are also offered (semaglutide $125 and $115, tirzepatide $201 and $195).",
    moves: [
      { drug: "semaglutide", from: 99, to: 97, condition: "12-month plan" },
      { drug: "tirzepatide", from: 179, to: 177, condition: "12-month plan" },
    ],
    source: "HealthRx website, November 3, 2026",
  },
  {
    date: "2026-11-03",
    providerId: "eden",
    change:
      "Added to the tracker: compounded semaglutide $99/month and tirzepatide $129/month, the same price every month and at every dose, with no membership and no annual or long-term plan.",
    moves: [
      { drug: "semaglutide", from: null, to: 99, condition: "flat every month, same price at every dose" },
      { drug: "tirzepatide", from: null, to: 129, condition: "flat every month, same price at every dose" },
    ],
    source: "Eden website, checked November 3, 2026",
  },
  {
    date: "2026-11-03",
    providerId: "bmimd",
    change:
      "Added to the tracker at its 3-month plan price, shown as a limited-time price: compounded semaglutide $149/month ($447 for 3 months) and tirzepatide $159/month ($477), the same price at every dose. Prices for the 12-, 6- and 1-month plans were not captured.",
    moves: [
      { drug: "semaglutide", from: null, to: 149, condition: "3-month plan; limited-time price" },
      { drug: "tirzepatide", from: null, to: 159, condition: "3-month plan; limited-time price" },
    ],
    source: "bmiMD website, November 3, 2026",
  },
  {
    date: "2026-11-03",
    providerId: "trimrx",
    change:
      "Listing now shows TrimRx's published \"plans starting at $149\". Its site does not show a separate tirzepatide price, so the $259/month tirzepatide figure from our earlier check is no longer listed.",
    source: "TrimRx website, November 3, 2026",
  },
  {
    date: "2026-11-03",
    providerId: "medvi",
    change:
      "Listing now shows Medvi's published \"start for just $99\", with no membership or hidden fees and dietician visits and coaching included. Its page does not show a separate tirzepatide price, so the $166/month promotional tirzepatide figure from our earlier check is no longer listed.",
    source: "Medvi website, November 3, 2026",
  },
  {
    date: "2026-11-03",
    providerId: "directmeds",
    change:
      "Listing now shows DirectMeds' published \"starting at $147\", the same price at every dose. Its page does not tie the price to one medication, so we no longer list $147 separately for semaglutide and tirzepatide.",
    source: "DirectMeds website, November 3, 2026",
  },
  {
    date: "2026-10-28",
    providerId: "wellmedr",
    change:
      "Pre-Black Friday sale: compounded semaglutide now listed from $41/month (previously $49) and tirzepatide from $71/month (previously $89) on the 12-month plan, the same price at every dose, per welludr's partner pricing notice of October 28; the provider says the rate holds for the immediate future with no end date stated.",
    moves: [
      { drug: "semaglutide", from: 49, to: 41, condition: "12-month plan, same price at every dose" },
      { drug: "tirzepatide", from: 89, to: 71, condition: "12-month plan, same price at every dose" },
    ],
    source: "welludr partner pricing notice, October 28, 2026",
  },
  {
    date: "2026-10-28",
    providerId: "embody",
    change:
      "Pre-Black Friday sale: compounded semaglutide now listed at $49/month (previously $69) and tirzepatide at $99/month (previously $119), a flat monthly rate, per the banner on embody's site. Published regular prices remain $79 and $129; no end date is stated.",
    moves: [
      { drug: "semaglutide", from: 69, to: 49, condition: "flat monthly rate" },
      { drug: "tirzepatide", from: 119, to: 99, condition: "flat monthly rate" },
    ],
    source: "Sale banner on embody's website, October 28, 2026",
  },
  {
    date: "2026-09-21",
    providerId: "altrx",
    change:
      "Promotional $89/month semaglutide and $149/month tirzepatide rates extended: provider now lists the sale as ending September 25 (previously September 20). Prices unchanged.",
    source: "altRx website, September 21, 2026",
  },
  {
    date: "2026-09-15",
    providerId: "trimrx",
    change:
      "Compounded semaglutide now listed at $149/month, the same price at every dose ($140 discount applied). Previously listed as $179 for the first month and $299 regular thereafter. Tirzepatide unchanged at $259/month.",
    moves: [
      { drug: "semaglutide", from: 179, to: 149, condition: "same price at every dose; previously $179 first month, $299 thereafter" },
    ],
    source: "TrimRx website, September 15, 2026",
  },
  {
    date: "2026-09-14",
    providerId: "altrx",
    change:
      "Promotional $89/month semaglutide and $149/month tirzepatide rates confirmed; provider lists the sale as ending September 20. Regular rates remain $199 and $299.",
    source: "altRx website, September 14, 2026",
  },
  {
    date: "2026-09-14",
    providerId: "wellmedr",
    change:
      "Compounded semaglutide now listed at $49/month on the 12-month plan (previously listed $59) and tirzepatide at $89/month (previously $99). Same price at every dose.",
    moves: [
      { drug: "semaglutide", from: 59, to: 49, condition: "12-month plan, same price at every dose" },
      { drug: "tirzepatide", from: 99, to: 89, condition: "12-month plan, same price at every dose" },
    ],
    source: "welludr website, September 14, 2026",
  },
];

// ───── Derived values (no new data - computed from the records above) ─────

/** Numeric monthly price from a cell ("$49", "from $179" → 49, 179). */
export function priceValue(cell: PriceCell | { price: string; note: string } | undefined): number | null {
  const m = cell?.price.match(/\$([\d,]+)/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}

/** Stable anchor for a log entry - the feed and CSV link to it. */
export const changeId = (c: PriceChange) => `${c.date}-${c.providerId}`;

export type ChangeKind = "cut" | "increase" | "mixed" | "new" | "terms" | "listing";

/** What kind of change an entry records, read from its moves. */
export function changeKind(c: PriceChange): ChangeKind {
  const moves = c.moves ?? [];
  if (moves.length === 0) return "terms";
  if (moves.every((m) => m.from === null)) return "new";
  if (moves.some((m) => m.relisted)) return "listing";
  const priced = moves.filter((m): m is PriceMove & { from: number } => m.from !== null);
  const down = priced.some((m) => m.to < m.from);
  const up = priced.some((m) => m.to > m.from);
  if (down && up) return "mixed";
  if (up) return "increase";
  if (down) return "cut";
  return "terms";
}

export const CHANGE_KIND_LABEL: Record<ChangeKind, string> = {
  cut: "Price cut",
  increase: "Price increase",
  mixed: "Price change",
  new: "New listing",
  terms: "Terms change",
  listing: "Listing changed",
};

/** Percent change of a move, rounded; null for a new listing. */
export const movePercent = (m: PriceMove) => (m.from && !m.relisted ? Math.round(((m.to - m.from) / m.from) * 100) : null);

/** The change log, newest first (ties keep their written order). */
export const PRICE_CHANGES_NEWEST: PriceChange[] = [...PRICE_CHANGELOG].sort((a, b) => b.date.localeCompare(a.date));

/** When the price data last changed: the later of the verification pass and the newest log entry. */
export const PRICE_DATA_UPDATED: string = [PRICE_INDEX_VERIFIED, PRICE_CHANGES_NEWEST[0]?.date ?? ""].sort().at(-1)!;

// Brand-name list prices actually published on our providers' brand shelves -
// used for the brand-vs-compounded math. Real figures only.
export const BRAND_SHELF: { drug: string; ingredient: string; price: string; soldAt: string }[] = [
  { drug: "Ozempic", ingredient: "Semaglutide", price: "$1,149-$1,399/mo", soldAt: "altRx $1,149 · welludr $1,399" },
  { drug: "Zepbound", ingredient: "Tirzepatide", price: "$1,249-$1,599/mo", soldAt: "altRx $1,249 · welludr $1,599" },
  { drug: "Wegovy", ingredient: "Semaglutide", price: "$1,579-$1,799/mo", soldAt: "altRx $1,579 · Sprout $1,799" },
];
