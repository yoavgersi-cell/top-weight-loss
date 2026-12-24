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
// December 9, 2026 (operator first-hand screenshots, evidence in ops/research/2026-12-09-price-pass.md and
// ops/qa/price-index-2026-12-09/): welludr ($35/$65, same "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!" banner), embody
// ($49/$99, banner now "WINTER SALE DISCOUNT APPLIED!"), altrx ($89/$149), collective ($59/$69 + $199/year),
// eden ($99/$129, flat, no promo), sprout (from $99 / from $149) and trimrx (from $149) were re-read with prices
// unchanged, so no change-log entries (embody's and welludr's banner labels moved and ride on each row's
// promoLabel, not the log). Three rows changed and are in the change log: Medvi now lists compounded semaglutide
// from $99 and tirzepatide from $166 per medication (previously a single plan row), under an offer Medvi says ends
// December 14; DirectMeds now shows a "$69/mo for life" limited-time holiday promo across its GLP-1 and GLP-1 + GIP
// compounds and newly offers tirzepatide (previously a from $249 sublingual semaglutide row, tirzepatide not
// offered); bmiMD's full plan table moved its headline to the 12-month plan, from $99 semaglutide and from $139
// tirzepatide (previously the 3-month plan at $149 / $159). HealthRx's home page showed "$39 first month" on
// Dec 9, but its ongoing month-to-month $139 / $244 were not re-read that day, so that row keeps its Dec 6 read
// and its "older read" marker. SHED's pricing screen was not available on Dec 9 (products only), so that row keeps
// its November 3, 2026 price read and its "older read" marker.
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
//
// December 10, 2026: three providers added from operator first-hand screenshots (readOn 2026-12-10). arbor
// (from $89 semaglutide / from $119 tirzepatide, "HAPPY HOLIDAYS FROM ARBOR" banner, same-day approval);
// bodybuildinghealth (compounded tiers - semaglutide 1-mo $119 / 3-mo $99 / 6-mo $95 / 12-mo $90, tirzepatide
// 1-mo $139 / 3-mo $110 / 6-mo $100 / 12-mo $95, headline is the 12-month tier); snag (Winter Sale promo $69
// semaglutide / $119 tirzepatide, struck-through $299 / $349 are Snag's own comparisons); and skinnyrx (from $123
// semaglutide / from $133 tirzepatide on both tablet and injection pages, "Happy Holidays! All Doses $123/mo
// Forever" banner); and found (from $99 semaglutide / from $169 tirzepatide, medication included, each with an
// insurance-billed or cash rate, "Same price at every dose"; efficacy claims on Found's page are not carried
// here); and fridays (from $99 semaglutide / from $129 tirzepatide, "forever pricing" locked in with an annual
// plan, 75%-off codes, struck-through $229 / $299 annual-plan rates; superiority and side-effect claims on the
// page are not carried here). All six new rows are compounded, not FDA-approved. PRICE_INDEX_VERIFIED is not
// moved (these are new single-row reads, not a full pass).
//
// December 24, 2026 (operator-supplied GLP-1 provider price audit, a public-page read by the operator's
// research agent that the operator forwarded and endorsed, basis analogous to Pentides' operator verification):
// six rows updated. healthrx raised month-to-month to $199/$299 (from $139/$244; its own pricing page lists
// "updated December 23"); bmimd cut its 12-month plan to $89/$109 (from $99/$139); trimrx relisted from the single
// "from $149" plan to per-molecule ladders (sema from $89, tirz from $147 on 12-month prepay; $179/$239
// month-to-month); shed moved from the stale Nov 3 $199/$299 to its product page's $129/$149 per 28-day supply
// (its category page still shows $199/$299 - a conflict noted in the row); medvi's semaglutide
// headline moved to the $199 ongoing price with the $99 first-month promo in the note (tirzepatide held at the
// Dec 9 $166, behind sign-up/conflicting at this read); embody's monthly and multi-month tiers moved down (12-month
// $49/$99 headline unchanged). sprout was re-verified unchanged by the operator's own live check that day (readOn
// moved to Dec 24, no change-log entry). Each change has a change-log entry dated Dec 24. Rows deliberately HELD,
// not changed, for conflicts that could not be resolved: welludr (its $35/$65 promo row is already labelled and
// keeps its Dec 23 operator-screenshot basis); snag (the audit's $49/$69 sale + $99/$149 month-to-month conflicts
// with the operator's Dec 10 screenshot of $69/$119 - operator to reconcile); directmeds (its own pages conflict -
// page title "from $147" vs body semaglutide from $49 / tirzepatide from $99 on the operator's Dec 24 live check,
// vs the audit's $69 headline/$79 billed and tirzepatide $119 - no reliable headline, so the row keeps its Dec 9
// operator-screenshot state pending resolution); and the brand-only and quiz-gated providers. PRICE_INDEX_VERIFIED
// is NOT moved: this updated several rows but was not a first-hand pass over every row, and several rows were held.
export const PRICE_INDEX: PriceIndexRow[] = [
  {
    providerId: "wellmedr",
    edge: "Lowest price in our index (read Dec 23, 2026, under welludr's \"NEW YEAR. NEW YOU. HOLIDAY SAVINGS!\" banner) - same price at every dose",
    semaglutide: { price: "$35", note: "re-read Dec 23, 2026 (operator screenshot of welludr's home page: same \"NEW YEAR. NEW YOU. HOLIDAY SAVINGS!\" banner, \"$35/mo Semaglutide\", unchanged; also unchanged at the Dec 9, 2026 read); shown under the same banner on Dec 6, 2026 (welludr's get-started page, our read; plan card \"Monthly Plan Starting At $35 a month\", shipped every 4 weeks, cancel or change anytime); no end date shown; the same $35 was shown under its \"Black Friday sale discount applied\" banner on Dec 4, 2026 (welludr's home page, operator screenshot; first read at $35 on Nov 26, 2026), and that banner was not shown on the get-started page read Dec 6; the page labelled it \"Monthly Plan\" when read Nov 20, 2026 at $39 (previously listed as the 12-month plan at $41)" },
    tirzepatide: { price: "$65", note: "re-read Dec 23, 2026 (operator screenshot of welludr's home page: same \"NEW YEAR. NEW YOU. HOLIDAY SAVINGS!\" banner, \"$65/mo Tirzepatide\", unchanged; also unchanged at the Dec 9, 2026 read); shown under the same banner on Dec 6, 2026 (welludr's get-started page, our read; plan card \"Monthly Plan Starting At $65 a month\", shipped every 4 weeks, \"Same price regardless of dosage\", cancel or change anytime); no end date shown; the same $65 was shown under its \"Black Friday sale discount applied\" banner on Dec 4, 2026 (welludr's home page, operator screenshot; first read at $65 on Nov 26, 2026), and that banner was not shown on the get-started page read Dec 6; the page labelled it \"Monthly Plan\" when read Nov 20, 2026 at $69 (previously listed as the 12-month plan at $71)" },
    shipping: "Ships in 3-5 business days",
    commitment: "Monthly plan shipped every 4 weeks; cancel or change anytime (plan cards on welludr's get-started page, read Dec 6, 2026; the 12-month plan was no longer shown on the page read Nov 20, 2026)",
    readOn: "2026-12-23",
    promoLabel: { label: "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!", readOn: "2026-12-23", previous: { label: "Black Friday sale discount applied", lastSeen: "2026-12-04" } },
  },
  {
    providerId: "embody",
    edge: "Flat monthly rate; free expedited delivery (no timeline guaranteed)",
    semaglutide: { price: "$49", note: "embody labels it \"Flat rate at $49/month\"; $49 is embody's 12-month/promo entry price, so confirm the plan at checkout - embody's plan tiers read monthly $79, 3-month $69, 6-month $59 and 12-month $49 a month, each against a struck-through $299 that is embody's own comparison, not a verified regular price (so month-to-month is $79, not $49); the monthly and multi-month tiers moved down from monthly $99 / 3-month $89 / 6-month $79 at our Dec 9 read, while the 12-month $49 is unchanged (operator-supplied GLP-1 provider price audit, Dec 24, 2026); flat monthly rate at the chosen plan; the 12-month $49 was in place on Nov 26, Nov 29, Dec 4, Dec 6, Dec 9 and Dec 24" },
    tirzepatide: { price: "$99", note: "embody labels it \"Flat pricing at $99/month\"; $99 is embody's 12-month/promo entry price - embody's plan tiers read monthly $129, 3-month $119, 6-month $109 and 12-month $99 a month (operator-supplied GLP-1 provider price audit, Dec 24, 2026; the 3- and 6-month tiers moved down since our Dec 9 read); the struck-through $349 on the sign-up funnel is embody's own comparison, not a verified regular price; the 12-month $99 was unchanged on Nov 26, Nov 29, Dec 4, Dec 6, Dec 9 and Dec 24" },
    shipping: "Free expedited delivery, cold-chain; no timeline guaranteed",
    commitment: "Flat monthly rate at the chosen plan length; all payments final, cancel at least 72 hours before renewal (operator-supplied GLP-1 provider price audit, Dec 24, 2026)",
    readOn: "2026-12-24",
    promoLabel: { label: "WINTER SALE DISCOUNT APPLIED!", readOn: "2026-12-09", previous: { label: "CYBER WEEK SALE PROMO APPLIED", lastSeen: "2026-12-06" } },
  },
  {
    providerId: "altrx",
    edge: "Low starting prices, plus a real brand-name shelf",
    semaglutide: { price: "from $89", note: "starting price (\"From $89/mo\", altRx's home page, read Dec 9, 2026; unchanged from Dec 3 and Dec 6); compounded, not FDA-approved; flat at every dose; the page also says HSA/FSA approved, no price hike, no insurance required and free shipping; no promo banner was displayed Dec 3, Dec 6 or Dec 9 (a \"Black Friday Sale - 15% Off Use Code FRIDAY15\" banner was seen Nov 20, 2026 and is no longer shown)" },
    tirzepatide: { price: "from $149", note: "starting price (\"$149/mo\", altRx's product page, read Dec 9, 2026; unchanged from Dec 3 and Dec 6); compounded, not FDA-approved; no promo banner displayed Dec 3, Dec 6 or Dec 9 (the Nov 20, 2026 Black Friday banner is no longer shown)" },
    shipping: "Free shipping, about 4-5 business days (altRx site, read Dec 3, 2026)",
    commitment: "Cancel at least 72 hours before the next billing date; all payments final and non-refundable (altRx refund policy, updated Aug 25, 2026)",
    readOn: "2026-12-09",
  },
  {
    providerId: "arbor",
    edge: "Low starting prices with same-day approval",
    semaglutide: { price: "from $89", note: "starting price (\"From $89/mo\" semaglutide, Arbor's GLP-1 program banner, operator screenshot, read Dec 10, 2026); compounded, not FDA-approved; Arbor's banner read \"HAPPY HOLIDAYS FROM ARBOR\" and the page says same-day approval; no fixed end date verified" },
    tirzepatide: { price: "from $119", note: "starting price (\"From $119/mo\" tirzepatide, Arbor's GLP-1 program banner, operator screenshot, read Dec 10, 2026); compounded, not FDA-approved; shown under the same \"HAPPY HOLIDAYS FROM ARBOR\" banner with same-day approval; no fixed end date verified" },
    shipping: "Ships after same-day approval (Arbor's site, read Dec 10, 2026)",
    commitment: "None stated on the starting price (Arbor's site, read Dec 10, 2026)",
    readOn: "2026-12-10",
    promoLabel: { label: "HAPPY HOLIDAYS FROM ARBOR", readOn: "2026-12-10" },
  },
  {
    providerId: "bodybuildinghealth",
    edge: "Deepest multi-month discounts we track - the 12-month tiers are the lowest per-medication rates in the index",
    semaglutide: { price: "from $90", note: "12-month plan $90/month; month-to-month (1-month) $119, 3-month $99, 6-month $95 per month (BodyBuilding Health's compounded semaglutide pricing tiers, operator screenshot, read Dec 10, 2026); compounded, not FDA-approved; the headline is the 12-month plan" },
    tirzepatide: { price: "from $95", note: "12-month plan $95/month; month-to-month (1-month) $139, 3-month $110, 6-month $100 per month (BodyBuilding Health's compounded tirzepatide pricing tiers, operator screenshot, read Dec 10, 2026); compounded, not FDA-approved; the headline is the 12-month plan" },
    shipping: "Shipped on the selected plan (BodyBuilding Health's site, read Dec 10, 2026)",
    commitment: "1-, 3-, 6- and 12-month plans; the headline is the 12-month plan (BodyBuilding Health's site, read Dec 10, 2026)",
    readOn: "2026-12-10",
  },
  {
    providerId: "healthrx",
    edge: "Overnight cold-chain delivery; one month-to-month price, or lower rates on an agreement of 3, 6 or 12 months",
    semaglutide: { price: "$199", note: "month to month with no agreement ($199/month; operator-supplied GLP-1 provider price audit, Dec 24, 2026, which notes HealthRx's own pricing page lists \"updated December 23, 2026\"); up from the $139 month-to-month we listed on the Dec 6, 2026 read; the lower 12-month agreement rate is $169.08/month (audit, Dec 24, 2026); compounded, not FDA-approved" },
    tirzepatide: { price: "$299", note: "month to month with no agreement ($299/month; operator-supplied GLP-1 provider price audit, Dec 24, 2026, which notes HealthRx's own pricing page lists \"updated December 23, 2026\"); up from the $244 month-to-month we listed on the Dec 6, 2026 read; the lower 12-month agreement rate is $254.08/month (audit, Dec 24, 2026); compounded, not FDA-approved" },
    shipping: "Overnight cold-chain shipping",
    commitment: "None on the month-to-month price ($199 semaglutide, $299 tirzepatide). Lower monthly rates require an agreement of 3, 6 or 12 months; the 12-month agreement is $169.08 / $254.08 (operator-supplied GLP-1 provider price audit, Dec 24, 2026)",
    readOn: "2026-12-24",
  },
  {
    providerId: "collective",
    edge: "Second-lowest tirzepatide price we track (welludr's Nov 26 sale price is $65), flat at every dose, with a $199/year membership instead of a markup",
    semaglutide: { price: "$59", note: "same price at any dose, no multi-month orders required, cancel easily anytime (Collective's site, read Dec 9, 2026; unchanged from Nov 26 and Dec 6); plus $199/year membership, billed annually after a 21-day free trial (Collective's site, read Dec 9, 2026)" },
    tirzepatide: { price: "$69", note: "same price at any dose (Collective's site, read Dec 9, 2026; unchanged from Dec 6); plus $199/year membership, billed annually after a 21-day free trial" },
    shipping: "2-day express cold shipping included; most orders within 7 days of the medical review",
    commitment: "Month to month, no multi-month orders, cancel anytime; membership billed annually after the trial",
    readOn: "2026-12-09",
  },
  {
    providerId: "eden",
    edge: "One flat price every month and at every dose; Eden says it includes 24/7 real human support",
    semaglutide: { price: "$99", note: "flat every month, same price at every dose (monthly pricing at every dose, Eden's site, page text read Dec 9, 2026, unchanged from Nov 24, Nov 26 and Dec 6; flat, no promo); excluding new member discounts or specific plans, standard full-price rate and the Terms allowing price changes per eden.health, read Nov 24, 2026" },
    tirzepatide: { price: "$129", note: "flat every month, same price at every dose (monthly pricing at every dose, Eden's site, page text read Dec 9, 2026, unchanged from Nov 24, Nov 26 and Dec 6; flat, no promo); excluding new member discounts or specific plans, standard full-price rate and the Terms allowing price changes per eden.health, read Nov 24, 2026" },
    shipping: "Free expedited shipping; delivery step labelled 2 - 3 business days (Eden's Terms do not guarantee a time); read Nov 24, 2026",
    commitment: "No long-term contract; month-to-month subscription, cancel in Account Settings at least 48 hours before renewal; pricing pages say no membership fee (the Terms still mention a membership program); read Nov 24, 2026. Eden's site also said \"one clear, all-inclusive price, no annual or long term plans required\" on Nov 26, Dec 6 and Dec 9, 2026",
    readOn: "2026-12-09",
  },
  {
    providerId: "sprout",
    edge: "Same price at any dose, with 12-, 6- and 3-month plans below the monthly rate",
    semaglutide: { price: "from $99", note: "12-month plan, $1,188 billed upfront; month-to-month (monthly plan) $149, no commitment; 6-month $110, 3-month $125 per 4 weeks (Sprout's \"Every plan and price\" page, operator screenshot, read Dec 9, 2026; unchanged)" },
    tirzepatide: { price: "from $149", note: "12-month plan, $1,788 billed upfront; month-to-month (monthly plan) $199, no commitment; 6-month $160, 3-month $180 per 4 weeks (Sprout's \"Every plan and price\" page, operator screenshot, read Dec 9, 2026; unchanged)" },
    shipping: "Prescription shipped within 2 days",
    commitment: "No membership fee and no consultation fee; monthly option with no commitment; plans renew until cancelled. Full prices are shown publicly (operator's own live check, Dec 24, 2026)",
    readOn: "2026-12-24",
  },
  {
    providerId: "medvi",
    edge: "All-inclusive care: visits, dietician and coaching in the price",
    semaglutide: { price: "$199", note: "ongoing month-to-month price. Medvi's \"STARTING at $99\" is a first-month promotional rate that doubles to $199 at refill - the $99 applies to the first month only (operator-supplied GLP-1 provider price audit, Dec 24, 2026); through the Dec 9, 2026 read we listed the $99 first-month figure as \"from $99\". Compounded, not FDA-approved; Medvi says prescription and telemed visits are included, no insurance required, free shipping" },
    tirzepatide: { price: "from $166", note: "last verified at \"GLP-1 + GIP (Tirzepatide) STARTING at $166\" (Medvi's site, operator screenshot, Dec 9, 2026); the Dec 24, 2026 audit found Medvi's tirzepatide price behind sign-up with conflicting reports ($166-$299), so it was not re-verified and keeps its Dec 9 read (operator-supplied GLP-1 provider price audit, Dec 24, 2026). Like the semaglutide figure, this is likely a first-month promotional rate - treat as a starting price pending a checkout recheck. Compounded, not FDA-approved" },
    shipping: "Free shipping",
    commitment: "None - no membership or hidden fees; HSA/FSA. The semaglutide headline is the ongoing price ($199); the first month is $99 (operator-supplied GLP-1 provider price audit, Dec 24, 2026)",
    readOn: "2026-12-24",
  },
  {
    providerId: "directmeds",
    edge: "Limited-time holiday promo: $69/mo \"for life\", same price at every dose; fast shipping",
    semaglutide: { price: "$69", note: "limited-time holiday promo displayed as \"Lock in $69/mo for life\", \"GLP-1 for $69/mo\", \"Same price at every dose\" (DirectMeds' site, operator screenshot, read Dec 9, 2026); the semaglutide card read \"In Stock - Up to $228 OFF\" under a \"HOLIDAY DEAL | UP TO 77% OFF LIMITED TIME\" banner; we do not assert the sale has ended or continues (DirectMeds showed a countdown but no fixed end date we verified). This supersedes the \"from $249\" sublingual semaglutide price we listed through Dec 6, 2026, which is no longer shown; DirectMeds does not clearly display a regular (non-promo) price. NOTE: this row is under review - DirectMeds' own pages give conflicting prices (its page title read \"from $147\" while its body read semaglutide from $49 and tirzepatide from $99 on the operator's Dec 24, 2026 live check, and a Dec 24 audit read $69 headline / $79 billed and tirzepatide $119); no reliable headline could be set, so the row keeps its last operator-screenshot (Dec 9) state pending resolution" },
    tirzepatide: { price: "$69", note: "newly offered since our last read - DirectMeds now carries compounded tirzepatide (GLP-1 + GIP), shown under the same limited-time holiday promo (\"$69/mo for life, same price at every dose\"), with the tirzepatide card reading \"In Stock - Up to $280 OFF\" (DirectMeds' site, operator screenshot, read Dec 9, 2026); compounded, not FDA-approved; we do not assert the sale has ended or continues, and DirectMeds does not clearly display a regular (non-promo) tirzepatide price. See the semaglutide note: DirectMeds' pages conflict, so this row is held at its Dec 9 state pending resolution" },
    shipping: "Free shipping, arrives in 1-2 days",
    commitment: "None - \"no subscriptions, no surprise charges\"; full refund if the doctor does not approve treatment",
    readOn: "2026-12-09",
  },
  {
    providerId: "snag",
    edge: "Winter-sale promo locks a low monthly rate on compounded sema and tirz in stock",
    semaglutide: { price: "$69", note: "Winter Sale promo, \"Get your GLP-1 for ONLY $69\" against a struck-through $299 that is Snag's own comparison, not a regular price we verified (Snag's site, operator screenshot, read Dec 10, 2026); banner read \"Up to $230 off in the Winter Sale\" with a countdown but no fixed end date we verified; Snag's \"Sign up now and never pay a dollar more\" and \"In Stock\" wording; compounded, not FDA-approved; we do not assert the sale has ended or continues" },
    tirzepatide: { price: "$119", note: "Winter Sale promo, compounded tirzepatide card read \"In Stock - $349 $119\", the $349 strike-through being Snag's own comparison, not a regular price we verified (Snag's site, operator screenshot, read Dec 10, 2026); shown under the same \"Up to $230 off in the Winter Sale\" banner and countdown with no fixed end date we verified; compounded, not FDA-approved" },
    shipping: "In stock, ready to ship (Snag's site, read Dec 10, 2026)",
    commitment: "Snag says \"never pay a dollar more\" on the sale rate (Snag's site, read Dec 10, 2026)",
    readOn: "2026-12-10",
    promoLabel: { label: "Up to $230 off in the Winter Sale", readOn: "2026-12-10" },
  },
  {
    providerId: "trimrx",
    edge: "Custom dosing with unlimited provider check-ins; per-molecule prepay ladders",
    semaglutide: { price: "from $89", note: "12-month prepay plan ($89/month, $1,068 billed upfront); month-to-month $179/month (operator-supplied GLP-1 provider price audit, Dec 24, 2026); compounded, not FDA-approved. TrimRx now publishes per-molecule price ladders, superseding the single \"Plans Starting at $149\" plan figure we listed through the Dec 9, 2026 read. Refunds cover unused months only, and only within 28 days" },
    tirzepatide: { price: "from $147", note: "12-month prepay plan ($147/month, $1,764 billed upfront); month-to-month $239/month (operator-supplied GLP-1 provider price audit, Dec 24, 2026); compounded, not FDA-approved" },
    shipping: "Free tracked delivery, often next-day",
    commitment: "Month to month, or lower rates on a 12-month prepay plan billed upfront; refunds cover unused months only, within 28 days (operator-supplied GLP-1 provider price audit, Dec 24, 2026)",
    readOn: "2026-12-24",
  },
  {
    providerId: "bmimd",
    edge: "Same price at every dose; fully refundable if you're not eligible",
    semaglutide: { price: "from $89", note: "12-month plan ($89/month, bmiMD's \"BEST DEAL\"); month-to-month (1-month plan) $119; same price at every dose, provider visit included, free shipping (operator-supplied GLP-1 provider price audit, Dec 24, 2026); down from the 12-month $99/month we listed on the Dec 9, 2026 read" },
    tirzepatide: { price: "from $109", note: "12-month plan ($109/month, bmiMD's \"BEST DEAL\"); month-to-month (1-month plan) $139; dual-action GLP-1/GIP, same price at every dose (operator-supplied GLP-1 provider price audit, Dec 24, 2026); down from the 12-month $139/month we listed on the Dec 9, 2026 read" },
    shipping: "Free shipping on subscription orders",
    commitment: "No membership; 12-, 6-, 3- and 1-month plans, cancel anytime; the headline is the 12-month plan. A $100 cancellation fee applies after intake (operator-supplied GLP-1 provider price audit, Dec 24, 2026)",
    readOn: "2026-12-24",
  },
  {
    providerId: "fridays",
    edge: "Low \"forever\" price - but it holds only while a 12-month subscription stays active",
    semaglutide: { price: "from $69", note: "$69/mo is Fridays' \"forever\" starting price on a 12-month subscription (Fridays' offer email, Dec 24, 2026, fine print). The \"forever\" rate holds only while the subscription stays active: cancelling voids it permanently, and a customer-initiated dose or plan change does not preserve it either. This supersedes the \"Starting at $99/mo\" with code FOREVER12 we listed from the Dec 10, 2026 screenshot. Compounded, not FDA-approved; the rate is tied to the 12-month plan" },
    tirzepatide: { price: "from $129", note: "\"Starting at $129/mo\" for compounded tirzepatide (GLP-1 / GIP injection), against a struck-through \"$299/mo with an annual plan\", with \"SAVE 75% use code FOREVER500\" (Fridays' site, operator screenshot, read Dec 10, 2026); compounded, not FDA-approved; the lowest rate is tied to an annual plan. The Dec 24, 2026 offer email resolved only the semaglutide offer, so this figure keeps its Dec 10 basis; like the semaglutide rate, the \"forever\" price holds only while the 12-month subscription stays active" },
    shipping: "Delivered on the membership plan (Fridays' site, read Dec 10, 2026)",
    commitment: "The \"forever\" price requires an active 12-month subscription: cancelling voids it permanently, and a customer-initiated dose or plan change also voids it (Fridays' offer email, Dec 24, 2026, fine print). Membership includes unlimited provider visits and coaching",
    readOn: "2026-12-24",
    promoLabel: { label: "GLP-1 as low as $69/month - Forever pricing (12-month subscription)", readOn: "2026-12-24", previous: { label: "GLP-1 as low as $99/month - Forever pricing", lastSeen: "2026-12-10" } },
  },
  {
    providerId: "found",
    edge: "Membership price includes the medication; same price at every dose, with an insurance-billed or cash rate",
    semaglutide: { price: "from $99", note: "\"From $99/mo, medication included\" for compounded semaglutide; Found's page reads \"$99 when your visits are billed to insurance, or $169 cash. Same price at every dose\" (Found's site, operator screenshot, read Dec 10, 2026); compounded, not FDA-approved; site banner \"Up to $100 off your membership plan\"" },
    tirzepatide: { price: "from $169", note: "\"From $169/mo, medication included\" for compounded tirzepatide; Found's page reads \"$169 when your visits are billed to insurance, or $219 cash. Same price at every dose\" (Found's site, operator screenshot, read Dec 10, 2026); compounded, not FDA-approved" },
    shipping: "Medication included in the membership price (Found's site, read Dec 10, 2026)",
    commitment: "Membership plan; same price at every dose (Found's site, read Dec 10, 2026)",
    readOn: "2026-12-10",
    promoLabel: { label: "Up to $100 off your membership plan", readOn: "2026-12-10" },
  },
  {
    providerId: "skinnyrx",
    edge: "One flat \"all doses\" rate locked for the life of the plan; compounded tablets or injection",
    semaglutide: { price: "from $123", note: "\"From $123/mo\" for compounded semaglutide (both the tablet and injection product pages, SkinnyRx's site, operator screenshot, read Dec 10, 2026), with the site banner \"Happy Holidays! All Doses $123/mo Forever\"; compounded, not FDA-approved; promotional \"forever\" rate - confirm the plan and ongoing price at checkout" },
    tirzepatide: { price: "from $133", note: "\"From $133/mo\" for compounded tirzepatide (both the tablet and injection product pages, SkinnyRx's site, operator screenshot, read Dec 10, 2026), shown under the same \"Happy Holidays! All Doses $123/mo Forever\" banner; compounded, not FDA-approved" },
    shipping: "Free shipping on all orders (SkinnyRx's site, read Dec 10, 2026)",
    commitment: "SkinnyRx says the \"all doses\" rate is locked for the life of the plan (its \"Forever\" wording, read Dec 10, 2026); FSA/HSA eligible",
    readOn: "2026-12-10",
    promoLabel: { label: "Happy Holidays! All Doses $123/mo Forever", readOn: "2026-12-10" },
  },
  {
    providerId: "shed",
    edge: "Coaching included and a 5%-in-120-days money-back guarantee",
    semaglutide: { price: "from $129", note: "SHED's product page lists compounded semaglutide at $129 per 28-day supply (about $119/month on a 2-month plan; billed every 28 days, not per calendar month) (operator-supplied GLP-1 provider price audit, Dec 24, 2026); this supersedes the from $199 starting price we carried from the Nov 3, 2026 read. SHED's own category page still showed $199/$299 at the Dec 24 read - a conflict on SHED's site; the product-page figure is the one shown at purchase. Compounded, not FDA-approved" },
    tirzepatide: { price: "from $149", note: "SHED's product page lists compounded tirzepatide at $149 per 28-day supply (about $139/month on a 2-month plan; billed every 28 days) (operator-supplied GLP-1 provider price audit, Dec 24, 2026); supersedes the from $299 we carried from the Nov 3, 2026 read. SHED's category page still showed $299 at the Dec 24 read (a conflict on SHED's site). Compounded, not FDA-approved" },
    shipping: "Home delivery included",
    commitment: "None - HSA/FSA approved; prices are billed every 28 days, not per calendar month (operator-supplied GLP-1 provider price audit, Dec 24, 2026)",
    readOn: "2026-12-24",
  },
  // December 19, 2026: Pentides added as a plain tracked provider (non-partner, no affiliate link,
  // no CTA), from the operator's first-hand check of Pentides' live site that day. Pentides' site is
  // network-blocked in this environment, so this is the operator's dated verification (our price
  // verifier), not a read by us. Pentides quotes prices "per 4 weeks" (28 days), which is NOT a
  // calendar month; every page appends a "/mo" label to the figure, so each note states the per-4-week
  // basis verbatim so the figure is never silently relabelled. All products are compounded and not
  // FDA-approved. The two headline products are the primary index figures (semaglutide from $199,
  // tirzepatide from $279); the two microdose options ($229 semaglutide, $259 tirzepatide, both per
  // 4 weeks) are carried in the notes. Appended with no preferential placement. New single-row
  // addition, so PRICE_INDEX_VERIFIED is not moved.
  {
    providerId: "pentides",
    edge: "No membership and no auto-renewal; prices are quoted per 4-week supply, not per calendar month",
    semaglutide: {
      price: "from $199",
      note: "Price is per 4-week supply (28 days), not per calendar month - the \"/mo\" label shown with it is the table's own (Pentides' own wording is \"per 4 weeks\"). Compounded semaglutide injection from $199 per 4 weeks; Pentides also lists a microdose semaglutide injection from $229 per 4 weeks. Compounded, not FDA-approved. No membership and no auto-renewal; longer supply options are separate one-time purchases, not auto-renewals; cancel by emailing help@thepentides.com, and if treatment is not approved or you cancel before approval the card authorization is released and nothing is charged. Available in 40 U.S. jurisdictions; Medical Director James O. Hill II, DO. Pentides' site, operator-verified December 19, 2026",
    },
    tirzepatide: {
      price: "from $279",
      note: "Price is per 4-week supply (28 days), not per calendar month - the \"/mo\" label shown with it is the table's own (Pentides' own wording is \"per 4 weeks\"). Compounded tirzepatide injection from $279 per 4 weeks; Pentides also lists a microdose tirzepatide injection from $259 per 4 weeks. Compounded, not FDA-approved. No membership and no auto-renewal; longer supply options are separate one-time purchases, not auto-renewals; cancel by emailing help@thepentides.com, and if treatment is not approved or you cancel before approval the card authorization is released and nothing is charged. Available in 40 U.S. jurisdictions; Medical Director James O. Hill II, DO. Pentides' site, operator-verified December 19, 2026",
    },
    shipping: "Shipping terms not in our verified data (Pentides' site, operator-verified December 19, 2026)",
    commitment: "No membership and no auto-renewal; longer supply options are separate one-time purchases, not auto-renewals. Cancel by emailing help@thepentides.com; if treatment is not approved or you cancel before approval, the card authorization is released and nothing is charged (Pentides' site, operator-verified December 19, 2026)",
    readOn: "2026-12-19",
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
//
// Dec 9, 2026: not moved, deliberately. Ten of twelve rows were re-read that day
// (welludr, embody, altrx, collective, eden, sprout, medvi, directmeds, trimrx,
// bmimd), but it was still not a pass over every row: SHED's price screen was not
// available (its row keeps its Nov 3 read), and HealthRx's ongoing month-to-month
// price was not re-read (only its "$39 first month" home page; its row keeps its
// Dec 6 read). Because "Prices verified <date>" reads to a visitor as covering
// every row, and two rows were not re-verified on Dec 9, the stamp stays at
// Nov 18. PRICE_INDEX_LATEST_READ reflects the Dec 9 reads and the tracker labels
// it "latest price read", not "verified".
//
// Dec 23, 2026: single-row re-read of welludr only (operator screenshots of
// welludr's home page), not a pass. $35/$65 unchanged under the same "NEW YEAR.
// NEW YOU. HOLIDAY SAVINGS!" banner, no end date shown, so no change-log entry;
// the welludr row's readOn moves to Dec 23 and PRICE_INDEX_LATEST_READ follows it.
// The same screenshots show welludr's site now claiming "over 150,000 patients"
// (was 100,000 on the Nov 26/29 reads); that is a provider marketing claim, carried
// with its Dec 23 date on the review page, not a price move. PRICE_INDEX_VERIFIED
// stays Nov 18 (no full pass).
//
// Dec 24, 2026: six rows updated from the operator-supplied GLP-1 provider price audit (healthrx, bmimd, trimrx,
// shed, medvi, embody; see the header comment and the change log), plus sprout re-verified unchanged (readOn to
// Dec 24). Not moved: this was a multi-row update, not a first-hand pass over every row, and several rows (welludr,
// snag, directmeds - its own pages conflict - and the brand-only and quiz-gated providers) were held.
// PRICE_INDEX_LATEST_READ follows the Dec 24 reads.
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
    date: "2026-12-24",
    providerId: "fridays",
    change:
      "Fridays' compounded semaglutide \"forever\" price is now listed at from $69/month (was from $99 with code FOREVER12 on the Dec 10 screenshot). Fridays' offer email confirms $69 is a starting price on a 12-month subscription, and its fine print resolves the earlier ambiguity: the \"forever\" rate holds only while the subscription stays active - cancelling voids it permanently, and a customer-initiated dose or plan change also voids it. Tirzepatide keeps its Dec 10 \"from $129\" (the email resolved only the semaglutide offer). Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 99, to: 69, condition: "\"forever\" starting price on a 12-month subscription; holds only while active - cancellation or a customer-initiated dose/plan change voids it", relisted: true },
    ],
    source: "Fridays offer email, December 24, 2026 (fine print)",
  },
  {
    date: "2026-12-24",
    providerId: "healthrx",
    change:
      "HealthRx raised its month-to-month prices: compounded semaglutide from $139 to $199/month and tirzepatide from $244 to $299/month, with no agreement required. The lower rates still require an agreement (the 12-month agreement is $169.08 semaglutide and $254.08 tirzepatide). HealthRx's own pricing page lists itself as \"updated December 23, 2026\". Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 139, to: 199, condition: "month-to-month, no agreement; 12-month agreement $169.08" },
      { drug: "tirzepatide", from: 244, to: 299, condition: "month-to-month, no agreement; 12-month agreement $254.08" },
    ],
    source: "Operator-supplied GLP-1 provider price audit, December 24, 2026",
  },
  {
    date: "2026-12-24",
    providerId: "bmimd",
    change:
      "bmiMD cut its 12-month plan (its \"BEST DEAL\" headline): compounded semaglutide from $99 to $89/month and tirzepatide from $139 to $109/month. The month-to-month (1-month) plan is $119 for semaglutide and $139 for tirzepatide, same price at every dose. A $100 cancellation fee applies after intake. Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 99, to: 89, condition: "12-month plan; month-to-month $119" },
      { drug: "tirzepatide", from: 139, to: 109, condition: "12-month plan; month-to-month $139" },
    ],
    source: "Operator-supplied GLP-1 provider price audit, December 24, 2026",
  },
  {
    date: "2026-12-24",
    providerId: "trimrx",
    change:
      "TrimRx now publishes per-molecule price ladders instead of a single \"Plans Starting at $149\". Compounded semaglutide is $89/month on a 12-month prepay plan ($1,068 upfront) or $179 month-to-month; tirzepatide is $147/month on a 12-month prepay plan ($1,764 upfront) or $239 month-to-month. The before and after are not like for like (a single plan figure replaced by per-medication ladders). Refunds cover unused months only, within 28 days. Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: null, to: 89, condition: "12-month prepay plan ($1,068 upfront); month-to-month $179; supersedes the single \"from $149\" plan figure", relisted: true },
      { drug: "tirzepatide", from: null, to: 147, condition: "12-month prepay plan ($1,764 upfront); month-to-month $239; newly listed per medication", relisted: true },
    ],
    source: "Operator-supplied GLP-1 provider price audit, December 24, 2026",
  },
  {
    date: "2026-12-24",
    providerId: "shed",
    change:
      "SHED's product page now lists compounded semaglutide at $129 and tirzepatide at $149 per 28-day supply (about $119 / $139 a month on a 2-month plan, billed every 28 days), superseding the from $199 / from $299 starting prices we carried from the November 3, 2026 read. SHED's own category page still showed $199 / $299 at this read - a conflict on SHED's site; the product-page figure is the one shown at purchase. The before and after are not like for like (an older category-page starting price replaced by the current product-page price). Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 199, to: 129, condition: "product page, per 28-day supply (~$119/mo on a 2-month plan); category page still shows $199", relisted: true },
      { drug: "tirzepatide", from: 299, to: 149, condition: "product page, per 28-day supply (~$139/mo on a 2-month plan); category page still shows $299", relisted: true },
    ],
    source: "Operator-supplied GLP-1 provider price audit, December 24, 2026",
  },
  {
    date: "2026-12-24",
    providerId: "medvi",
    change:
      "Medvi's \"STARTING at $99\" semaglutide is a first-month promotional rate that doubles to $199 at refill; our listing now shows the $199 ongoing price as the headline, with the $99 first month in the note (through December 9 we listed it as \"from $99\"). Medvi's tirzepatide price was behind sign-up with conflicting reports ($166-$299) at this read, so it was not re-verified and keeps its December 9 read. The before and after are not like for like (a first-month promo reframed as the ongoing price). Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 99, to: 199, condition: "prior $99 was a first-month promo; $199 is the ongoing price", relisted: true },
    ],
    source: "Operator-supplied GLP-1 provider price audit, December 24, 2026",
  },
  {
    date: "2026-12-24",
    providerId: "embody",
    change:
      "embody's monthly and multi-month tiers moved down while its 12-month entry price is unchanged. Compounded semaglutide tiers now read monthly $79, 3-month $69, 6-month $59, 12-month $49 (from monthly $99 / 3-month $89 / 6-month $79 at our December 9 read); tirzepatide tiers read monthly $129, 3-month $119, 6-month $109, 12-month $99. The $49 / $99 headline (the 12-month entry price) did not move. Compounded medicines are not FDA-approved.",
    source: "Operator-supplied GLP-1 provider price audit, December 24, 2026",
  },
  {
    date: "2026-12-09",
    providerId: "medvi",
    change:
      "Medvi now lists its two compounds as separate per-medication prices: compounded semaglutide (GLP-1) from $99/month and compounded tirzepatide (GLP-1 + GIP) from $166/month. Medvi's site read \"SAVE BIG THIS FALL! Up to $100 OFF! STARTING at GLP-1: $99 | GLP-1 + GIP: $166 - OFFER ENDS DECEMBER 14TH\", with \"Was $199 Now starting at $99\" and \"Was $299\" alongside $166 (Medvi's own comparisons, not regular prices we verified). Through November 26 we listed Medvi as a single \"from $99\" plan row and kept the $166 only in the note, to avoid adding a provider to the tirzepatide tables; the December 9 screenshot labels the two compounds on separate \"Ready to Ship\" cards (Compounded Semaglutide, Compounded Tirzepatide), so we now list both per medication. This is a change in how our listing is organised, not a price move by Medvi; the offer end date moved from December 1 (our Nov 26 read) to December 14 (Medvi's wording; we do not assert the offer has ended or continues). Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "tirzepatide", from: null, to: 166, condition: "GLP-1 + GIP (tirzepatide) starting at $166; now listed as a per-medication price (previously kept only in the plan note); offer Medvi says ends December 14. Compounded semaglutide is unchanged at from $99, now listed per medication rather than as a single plan price" },
    ],
    source: "Medvi website, operator screenshot, December 9, 2026",
  },
  {
    date: "2026-12-09",
    providerId: "directmeds",
    change:
      "DirectMeds' listing changed on both counts. It now displays a limited-time holiday promotion of $69/month, shown as \"Lock in $69/mo for life\", \"GLP-1 for $69/mo\", \"Same price at every dose\", under a \"HOLIDAY DEAL | UP TO 77% OFF LIMITED TIME\" banner, replacing the \"from $249\" sublingual semaglutide price we listed through December 6 (no longer shown). And DirectMeds now offers compounded tirzepatide (GLP-1 + GIP), which it did not before: its tirzepatide card reads \"In Stock - Up to $280 OFF\" and its semaglutide card \"In Stock - Up to $228 OFF\", both under the same promotion. The before and after are not like for like (a different product and a promotional price). DirectMeds showed a countdown but no fixed end date we verified; we do not assert the sale has ended or continues, and no clear regular price is displayed. Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 249, to: 69, condition: "limited-time holiday promo, \"lock in $69/mo for life\", same price at every dose; supersedes the from $249 sublingual listing", relisted: true },
      { drug: "tirzepatide", from: null, to: 69, condition: "newly offered under the same promo; tirzepatide card reads \"up to $280 off\"", relisted: true },
    ],
    source: "directmeds.com homepage and offer pop-up, operator screenshot, December 9, 2026",
  },
  {
    date: "2026-12-09",
    providerId: "bmimd",
    change:
      "bmiMD's full plan table was captured, and the headline moved to the 12-month plan: compounded semaglutide from $99/month and tirzepatide from $139/month (12-month, bmiMD's \"BEST DEAL\"). The month-to-month (1-month) plan is $129 for semaglutide and $179 for tirzepatide, with the 6- and 3-month plans in between ($109 and $119 for semaglutide, $149 and $159 for tirzepatide), same price at every dose. We previously listed bmiMD's 3-month plan as a \"limited-time price\" of $149 / $159; the new figures are a different plan length (the 12-month plan), not a price cut on the same plan. Provider visit included, free shipping, no membership, cancel anytime. Compounded medicines are not FDA-approved.",
    moves: [
      { drug: "semaglutide", from: 149, to: 99, condition: "12-month plan; month-to-month $129", relisted: true },
      { drug: "tirzepatide", from: 159, to: 139, condition: "12-month plan; month-to-month $179", relisted: true },
    ],
    source: "bmiMD website, operator screenshot, December 9, 2026",
  },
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
//
// `price`/`soldAt` are the legacy range strings read by the statistics page,
// the switch-from-ozempic page and the cost calculator - left unchanged here.
// `figures` is the dated, attributed read set used by the price tracker's
// brand-vs-compounded block (added Dec 12, 2026). Each figure is one provider's
// own listed self-pay price with the date it was read, never a manufacturer
// quote and never an efficacy claim. Two figures the Dec 9, 2026 pass did not
// re-verify are deliberately NOT in `figures` so the tracker never shows an
// unverified number as current: altRx Ozempic $1,149 (last read Dec 3, 2026,
// not on altRx's Dec 9 brand shelf) and Sprout Wegovy $1,799 (no dated read on
// record). They remain in the legacy `price`/`soldAt` strings for the other
// pages' queued data round; the operator reconciles those separately.
export type BrandFigure = { provider: string; price: number; readOn: string };
export type BrandShelfRow = { drug: string; ingredient: string; price: string; soldAt: string; figures?: BrandFigure[] };
export const BRAND_SHELF: BrandShelfRow[] = [
  {
    drug: "Ozempic",
    ingredient: "Semaglutide",
    price: "$1,149-$1,399/mo",
    soldAt: "altRx $1,149 · welludr $1,399",
    figures: [
      { provider: "Luvo", price: 1299, readOn: "2026-12-09" },
      { provider: "welludr", price: 1399, readOn: "2026-12-09" },
    ],
  },
  {
    drug: "Zepbound",
    ingredient: "Tirzepatide",
    price: "$1,249-$1,599/mo",
    soldAt: "altRx $1,249 · welludr $1,599",
    figures: [
      { provider: "altRx", price: 1249, readOn: "2026-12-09" },
      { provider: "Luvo", price: 1399, readOn: "2026-12-09" },
      { provider: "welludr", price: 1599, readOn: "2026-12-09" },
    ],
  },
  {
    drug: "Wegovy",
    ingredient: "Semaglutide",
    price: "$1,579-$1,799/mo",
    soldAt: "altRx $1,579 · Sprout $1,799",
    figures: [
      { provider: "altRx", price: 1579, readOn: "2026-12-09" },
    ],
  },
];

// Manufacturer-direct self-pay (LillyDirect for Zepbound, NovoCare for
// Wegovy/Ozempic): not yet verified first-hand. A visible placeholder so the
// brand block is honest about the gap and auto-fills when the operator sends a
// dated screenshot. No invented number, ever.
export const MANUFACTURER_DIRECT = {
  label: "Manufacturer direct (LillyDirect / NovoCare)",
  pending: true as const,
  note: "Pending — manufacturer-direct self-pay price not yet verified",
};
