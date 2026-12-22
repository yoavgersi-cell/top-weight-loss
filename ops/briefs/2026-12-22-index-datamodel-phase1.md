# GLP-1 Price & Trust Index — Phase-1 data model

- **Date:** 2026-12-22
- **Author:** Felix (QA / technical SEO)
- **Status:** draft (design only — no code changed in this task)
- **Request:** Design the Phase-1 data model behind the data-product rebuild so that per-plan-duration costs, 4-week-vs-calendar-month billing, membership fees, and commitment status are cleanly representable, with a migration plan, an operator read-list, and a phased build note.
- **Source files read:** `src/lib/price-index.ts`, `src/lib/price-feed.ts`, `src/components/glp1-index-table.tsx`, `src/lib/transparency-scorecard.ts`, `src/app/(main)/glp1-price-changes/page.tsx`, `src/app/glp1-prices.csv/route.ts`.

> **Blocker on part 4:** `ops/briefs/2026-12-22-index-coverage-expansion.md` (the source of the "top-10 providers" to add) **does not exist in the repo** as of this writing. I will not invent ten provider names or tiers. Part 4 covers the **19 providers currently in `PRICE_INDEX`** in full (real tiers from the verified data) and leaves a labelled, field-complete template block for the top-10 once that brief lands. See §4.

---

## 1. Current-state analysis — what exists today and why the calc breaks

### 1.1 The shape of the record today
Each provider is one `PriceIndexRow` in `src/lib/price-index.ts`. The entire price payload per medication is a `PriceCell`:

```ts
export type PriceCell = {
  price: string;   // headline monthly figure as text, e.g. "$49" or "from $179"
  note: string;    // prose: promo, plan, cadence, strike-throughs, read dates
} | null;           // null = provider doesn't publish this medication
```

A `PriceIndexRow` carries: `providerId`, `edge`, `semaglutide: PriceCell`, `tirzepatide: PriceCell`, an optional single `plan: { price, note }` (for providers like TrimRx that don't tie a price to one molecule), `shipping` (string), `commitment` (string), `readOn` (one ISO date for the whole row), and an optional `promoLabel`. There is **one** price string and **one** prose `note` per molecule, **one** `readOn` for the row, and **one** free-text `commitment`.

That is the whole model: a headline number as text, plus a paragraph. Everything else — plan tiers, billing basis, membership, commitment, promo-vs-regular, upfront payment — lives **inside the prose `note`** and is recovered later by regex in `glp1-price-changes/page.tsx`.

### 1.2 How the derived numbers are produced today (the regex compute layer)
`src/app/(main)/glp1-price-changes/page.tsx` builds the ranked true-cost table (`indexTableRows`) entirely by parsing strings:

- **Headline number:** `priceValue()` in `price-index.ts` runs `cell.price.match(/\$([\d,]+)/)` — it takes the **first** dollar figure in the headline string. For embody that is `$49` (the 12-month tier), not the $99 month-to-month.
- **Base monthly:** `base = r.semaValue ?? r.planValue` — i.e. the semaglutide headline number, or the plan price. There is no notion of "which plan duration is this number".
- **Totals:** `total3 = base*3 + addon*0.25`, `total6 = base*6 + addon*0.5`, `total12 = base*12 + addon`. A single monthly number is multiplied across every term.
- **Short-term guard (a workaround, not a fix):** `annualLockedAboveMonthly(note, base)` greps the note for `month-to-month[^$]*\$(number)` and, if that number is higher than the headline, **dashes out** `total3`/`total6` so the page doesn't multiply a 12-month rate across a 3-month term. This is the only thing standing between the reader and a fabricated short-term total, and it depends on the note containing the exact phrase "month-to-month $NNN".
- **4-week basis:** `perFourWeek(r)` greps `/price is per 4-week supply/i` in the note. If an editor words it any other way, a 28-day price silently becomes a "month".
- **Membership add-on:** `addonAnnualOf(r)` greps `/plus \$([\d,]+)\/year membership/i`. Only Collective's wording matches; a differently-phrased fee is invisible to the math.
- **Billing label:** a cascade of greps (`every 4 weeks` → "shipped every 4 weeks"; `12-month|billed upfront|annual plan|forever pric` → "tied to a longer or annual plan"; else "Per calendar month").
- **Filters:** `noCommitment` is a 12-alternative regex over the concatenated commitment + notes + edge (`month to month|no commitment|cancel anytime|…|flat month`). `takesInsurance` greps `/billed to insurance/`. `hasOral` greps `/tablet|sublingual|oral|pill/`. `verifiedThisEdition` compares the single row `readOn` against `EDITION_SINCE = "2026-12-09"`.

### 1.3 Root cause of each calc problem

| Problem | Why it happens today |
|---|---|
| **Per-plan-duration rates can't be represented** (embody $99/1mo, $89/3mo, $79/6mo, $49/12mo) | There is exactly one `price` field per molecule. The other three tiers are prose inside `note`. The compute layer only ever reads one number (`priceValue`, first `$` match). The 1/3/6/12-mo tiers are **unqueryable, unsortable, and unusable in the totals** — they exist only as sentences a human reads. |
| **4-week supply treated as a calendar month** | Basis is not a field. `perFourWeek` depends on the exact prose "price is per 4-week supply". Pentides is caught only because its note was hand-written to contain that phrase. Welludr ships "every 4 weeks" but is deliberately labelled "per calendar month" — the distinction between *billing cadence* and *supply length* is not modelled, it's a judgement call baked into a regex branch. |
| **Membership prorated vs actual billing** | `addonAnnualOf` greps one exact phrase and the page then does `addon/12` to prorate into "true monthly". But there is no field for **when** the fee is billed. Collective's $199 is billed **annually, upfront, after a 21-day trial** — the reader paying for 3 months actually pays $59×3 **plus the full $199**, not $59×3 + $199×0.25. The `addon*0.25`/`addon*0.5` proration in `total3`/`total6` **understates real cash paid** for anyone who doesn't complete the year. |
| **Promo vs regular not a field** | "$49 against a struck-through $299" lives in prose. `changeKind`/`relisted` capture it for the *change log*, but the index row itself has no `isPromo` / `regularPrice` field. The page re-derives "promotional rate; see conditions" with a grep (`black friday|holiday|winter|cyber|sale|promo|…`). Strike-through "reference" prices (embody $299, Medvi $199/$299, Snag $349) are provider comparisons we explicitly **do not** verify, yet they are indistinguishable in structure from a real figure. |
| **Commitment not a field** | `commitment` is one free-text string mixing contract length, cancellation terms, and refund policy. The Phase-0b "No commitment" filter is a 12-branch regex over that prose. "None on the month-to-month price … the lower rates require an agreement of 3, 6 or 12 months" (HealthRx) cannot be expressed as "this tier = no commitment, that tier = 3-month lock" — it's one string that the regex reads as *both* "no commitment" and "agreement". |
| **Molecule selection doesn't fully drive price/sort** | The molecule filter (`glp1-index-table.tsx`) only **shows/hides** rows (`molecule==="sema" && r.sema===null`). It never changes the numbers: `base`, `effectiveMonthly`, `total3/6/12`, and the sort key `sema` are **always computed from semaglutide** (`base = r.semaValue ?? r.planValue`). Select "Tirzepatide" and you still sort and total on semaglutide figures. Price is not a function of the selected molecule. |

**One-line root cause:** the model stores *a headline string and a paragraph per molecule*, and every structured fact the product needs — tier, basis, fee cadence, commitment, promo status, molecule-specific price — is recovered by regex from that paragraph. The data product cannot be built on prose parsing.

---

## 2. Proposed schema — one structured source of truth

### 2.1 Principle
Replace "one price + a note" with **one row per observation at the grain of provider × molecule × plan-duration**, each a fully structured record. Prose stays, but only as a human-readable `sourceQuote`/`conditionNote` **alongside** the structured fields, never as the thing the math parses. Compute reads fields, never regex.

### 2.2 Core types (proposed; names are the real ones to use)

```ts
// The atomic verified fact: one price, for one molecule, on one plan duration,
// from one provider, read on one date.
export type PriceObservation = {
  providerId: string;
  molecule: "semaglutide" | "tirzepatide";
  form: "injection" | "tablet" | "sublingual";   // drives the oral/tablet filter
  compounded: boolean;                            // true => "not FDA-approved" line

  // --- plan duration & billing basis ---
  planMonths: 1 | 3 | 6 | 12;                     // the tier this price belongs to
  billingModel: "calendar-month" | "4-week-supply" | "annual-lock";
  //  calendar-month : billed monthly, 30/31-day supply
  //  4-week-supply  : each ship is 28 days, NOT a month (Pentides)
  //  annual-lock    : the rate is contingent on a 12-mo/annual commitment

  // --- the money (all integers, USD, no text) ---
  recurringUsd: number;        // the ongoing per-period price at this tier
  introUsd: number | null;     // first-period price if different (HealthRx $39 first month)
  introPeriods: number | null; // how many periods introUsd applies (usually 1)
  upfrontUsd: number | null;   // lump sum charged at signup (Sprout 12-mo $1,188)

  // --- promo classification ---
  priceType: "regular" | "promotional";
  regularUsd: number | null;   // a provider-STATED regular price we have NOT verified
  regularIsProviderClaim: boolean; // true => it's a strike-through comparison, not ours
  promoLabel: string | null;   // provider's own banner wording, verbatim
  promoEndsStated: string | null; // ISO date the PROVIDER states; we never assert it

  // --- commitment (per tier, not per provider) ---
  commitment: "none" | "3-month" | "6-month" | "12-month" | "annual";
  autoRenews: boolean | null;

  // --- provenance (per observation, never overwritten) ---
  readOn: string;              // ISO date this exact figure was read
  sourceUrl: string | null;    // the page the figure was read on
  sourceType: "our-read" | "operator-screenshot" | "provider-notice";
  verification: "verified" | "unverified" | "not-yet-assessed";
  sourceQuote: string;         // the provider's words, verbatim (human-readable only)
};

// Membership / platform fees are their own records: they attach to the
// provider, not to one tier, and have their own billing cadence.
export type AddOnFee = {
  providerId: string;
  kind: "membership" | "platform" | "other";
  amountUsd: number;
  cadence: "annual" | "monthly" | "one-time";
  billedUpfront: boolean;      // Collective $199/yr billed upfront, after a trial
  freeTrialDays: number | null;// Collective: 21
  required: boolean;           // required to get the medication price?
  readOn: string;
  sourceQuote: string;
  verification: "verified" | "unverified" | "not-yet-assessed";
};
```

A provider's current offering is then **the set of its latest-dated verified `PriceObservation`s** plus its `AddOnFee`s — not a single row. The `commitment`, `shipping`, `edge` prose that is genuinely provider-level (not tier-level) stays on a thin `ProviderMeta` record.

### 2.3 The two derived numbers it must support — computed, never parsed

Given a selected `molecule`, a selected `planMonths` tier (or "lowest available"), and a selected horizon `H` months:

**(a) Normalized monthly cost** — a like-for-like figure, so a 4-week price is never compared as a month:
```
supplyDays       = billingModel === "4-week-supply" ? 28 : 30.4   // avg calendar month
periodsPerMonth  = 30.4 / supplyDays                              // 4-week ⇒ 1.086 periods/mo
feeMonthly       = required ? (cadence==="annual" ? amountUsd/12 : amountUsd) : 0
normalizedMonthly = recurringUsd * periodsPerMonth + feeMonthly
```
A 4-week price is scaled UP to a true calendar month (you buy ~1.086 supplies per month), so Pentides' $199/4wk reads as ~$216/mo for comparison — it is never silently equated to a month. If `recurringUsd` is a promo/annual-lock tier, the normalized figure is flagged `basis: "annual-lock"` so the UI can caveat it.

**(b) Actual cash paid over horizon H** — real money, per the tier's own billing, never "annual rate × short term":
```
// walk the billing periods that fall in H months, applying intro then recurring
periods          = ceil(H / (supplyDays/30.4))
paid             = 0
for i in 0..periods-1:
    paid += (i < introPeriods) ? introUsd : recurringUsd
paid += upfrontUsd ?? 0                        // lump sum charged once at signup
// fees: charge the ACTUAL billing, not a proration
if required:
    if cadence==="annual":
        feeCharges = billedUpfront ? ceil(H/12) : floor(H/12)   // you pay the whole year
        paid += amountUsd * feeCharges
    if cadence==="monthly": paid += amountUsd * H
```
Key correctness properties this enforces, which today's `base*N + addon*fraction` violates:
- **Never multiply an annual-lock rate across a short term.** An `annual-lock` tier is only offered for a 12-month total; for `H < 12` the compute selects the month-to-month tier (`commitment: "none"`) instead, or returns `null` with reason `"not available at this horizon"`. The reader never sees embody's $49 × 3.
- **Never treat 4 weeks as a month.** `periods` is derived from `supplyDays`, so a 3-month horizon buys ~3.26 supplies of a 28-day product, not 3.
- **Membership billed as billed.** Collective at H=3: `$59×3 + $199` (the full annual fee charged upfront), not `$59×3 + $199×0.25`. This is the figure a 3-month buyer actually pays.

### 2.4 How it feeds every filter

| Filter | Field it reads (no regex) |
|---|---|
| Molecule (sema / tirz) | `PriceObservation.molecule` — and the selected molecule drives `recurringUsd`, totals and sort, fixing the "molecule doesn't drive price" bug |
| Product type (oral / tablet / injection) | `PriceObservation.form` |
| Plan duration (1 / 3 / 6 / 12-mo) | `PriceObservation.planMonths` |
| Commitment ("No commitment") | `PriceObservation.commitment === "none"` — exact, per tier (unblocks Phase 0b, see §5) |
| Billing model | `PriceObservation.billingModel` |
| Verification status | `PriceObservation.verification` (`verified` / `unverified` / `not-yet-assessed`) |
| Promo vs regular | `PriceObservation.priceType`; strike-throughs stay quarantined via `regularIsProviderClaim` |

---

## 3. Migration plan — move without losing verified data or history

### 3.1 Non-negotiables to keep green
- **The change log is history that can't be reconstructed** (`PRICE_CHANGELOG`, newest-first, with `moves[]`). It stays **exactly as is**. The new schema is the *current-state* store; the change log remains the *event* store. Do not fold one into the other.
- **Append, never overwrite an observation.** Today a price change edits the single `PriceCell` in place and adds a changelog entry. In the new model, a price change **appends a new `PriceObservation`** (new `readOn`); the prior observation is retained. "Current" = latest-dated verified observation per (provider, molecule, planMonths). This gives us a true per-observation price history we do not have today, which is itself a North-Star data asset (§house-rules: history that can't be reconstructed later).
- **Canonical URL and anchors unchanged.** `/weight-loss/glp1-price-changes` (TRACKER_PATH) and the `#${date}-${providerId}` anchors (`changeId`) are driven by the change log, which is untouched — so they stay valid.

### 3.2 Backfill (one-time, operator-verified, no invented numbers)
1. Each existing `PriceIndexRow` becomes one or more `PriceObservation`s. Where the prose already states tiers (embody, Sprout, bmiMD, BodyBuilding Health, HealthRx), create one observation **per stated tier** — these figures are already verified and dated, so no new reads are needed for them.
2. Rows with a single flat price (Eden $99/$129, Collective $59/$69, welludr $35/$65) become a single `planMonths: 1`, `commitment: "none"` observation; Collective additionally gets an `AddOnFee` record ($199, annual, upfront, 21-day trial).
3. Rows with only a `plan` price (TrimRx) become a `ProviderMeta.planFromUsd` with `molecule: null` — kept out of per-molecule medians exactly as `planValue` is today.
4. `readOn` carries straight over to each observation; the per-row "on/before `PRICE_INDEX_VERIFIED`" fallback is preserved for rows with no dated read (Shed).
5. Strike-through comparisons (embody $299, Medvi $199/$299, Snag $349/$299, Fridays $229/$299) go into `regularUsd` with `regularIsProviderClaim: true` — captured, clearly flagged as unverified provider claims, never promoted to a real figure.

### 3.3 What breaks and how to keep it green

| Consumer | Breakage | Fix |
|---|---|---|
| `/glp1-prices.csv` (`route.ts`) | Columns `semaglutide_usd_per_month`, `price_basis`, `price_read_on` etc. are built from `currentRows()` / `PriceCell`. | Keep the **exact same column order and headers**. Derive each column from the latest verified observation (headline = lowest-`planMonths` or the chosen headline tier). Append new columns only (`plan_months`, `commitment`, `billing_model`, `verification`) **at the end**, exactly as `price_read_on` and `partner_status` were appended — existing column positions never move. |
| `/glp1-price-changes.csv` + `/glp1-price-changes.xml` | Read from `PRICE_CHANGELOG` via `price-feed.ts`. | **No change** — change log is untouched. RSS `#anchor` and item titles (`changeHeadline`) keep working. |
| Dataset / schema.org on the tracker page | Declares fields incl. partner status, read dates. | Keep the same declared fields; the richer per-tier data is additive. Re-run `scripts/seo-audit.mjs` + `deep-seo-audit.mjs` and confirm the `SCHEMA` counts don't regress. |
| `price-feed.ts` helpers (`priceValue`, `currentRows`, `priceRange`) | `priceValue` parses `"$49"`; `currentRows` maps one row → one record. | Replace with field reads: `currentRows()` returns provider → {latest observation per molecule/tier, add-ons}. Keep the **function names and return-shape keys** (`semaValue`, `tirzValue`, `planValue`, `readOn`, `lastChange`, `partner`) so the CSV route and page compile unchanged; fill them from fields. |
| `transparency-scorecard.ts` | Independent (business-practice flags, its own `assertScorecard` invariant). | **No change needed**, but the `membershipFee` / `headlineVsMonthly` flags can later be cross-checked against `AddOnFee.required` and the tier spread for a build-time consistency assert. Out of Phase-1 scope. |
| The regex compute block in `page.tsx` (`addonAnnualOf`, `perFourWeek`, `annualLockedAboveMonthly`, `trustFor`, `noCommitment` regex) | Entire block is prose-parsing and becomes dead. | Delete in Phase 1 and replace with the field-based compute (§2.3). This is the bulk of the Phase-1 code work (§5). |

Gate before merge, per `shipping`/`qa-review`: `npx tsc --noEmit`, `npm run build`, screenshots at 1440/390, `seo-audit.mjs` PASS, `deep-seo-audit.mjs` counts compared to the prior report in `ops/qa/`.

---

## 4. Operator read-list — exactly what to screenshot & date, per provider

**How to use this.** For each provider, capture the numbered items. One screenshot can cover several if they're on one page. For every figure note: the **plan duration** it belongs to, whether it's **per calendar month or per 4-week supply**, whether it's a **promo** (and the provider's banner wording + any stated end date), any **strike-through** number (mark it "provider claim"), the **first-month/intro** price if different, any **upfront** lump sum, the **commitment** for that tier, and the **date + URL**. Capture **all four tiers (1/3/6/12-mo) even when only one is the headline** — the missing tiers are the whole point of Phase 1.

**Field template to fill per tier (the compute needs exactly these):**
`planMonths · billingModel(calendar-month/4-week/annual-lock) · recurringUsd · introUsd · upfrontUsd · priceType(regular/promo) · regularUsd(+provider-claim?) · commitment · autoRenews · readOn · sourceUrl`

### Group A — providers where tiers are ALREADY captured (verify/refresh only)
These five already have per-plan data in the verified index; the operator only needs to re-confirm the tiers on one dated capture and fill any blank fields (intro, upfront, auto-renew).

1. **embody** — tiers already on record: **1-mo $99 · 3-mo $89 · 6-mo $79 · 12-mo $49** (semaglutide); tirzepatide flat $99. Capture: the plan-selector screen showing all four tiers; the struck-through **$299 / $349** (mark provider-claim); current banner wording ("WINTER SALE DISCOUNT APPLIED!"); confirm the **pre-checked auto-renew** box (scorecard already flags it). Needed fields still blank: `introUsd`, `upfrontUsd`, per-tier `commitment`.
2. **Sprout** — on record: sema **monthly $149 (no commitment) · 3-mo $125/4wk · 6-mo $110/4wk · 12-mo from $99, $1,188 billed upfront**; tirz **$199 / $180 / $160 / from $149 ($1,788 upfront)**. Capture confirmation that 3/6-mo are **per 4 weeks** (billingModel) and the **upfront** totals. These are the cleanest worked example of `upfrontUsd` + mixed `billingModel`.
3. **bmiMD** — on record: sema **1-mo $129 · 3-mo $119 · 6-mo $109 · 12-mo $99 (BEST DEAL)**; tirz **$179 / $159 / $149 / $139**. Capture the plan table; confirm "same price at every dose"; fill `commitment` per tier (12-mo = annual-lock?).
4. **BodyBuilding Health** — on record: sema **1-mo $119 · 3-mo $99 · 6-mo $95 · 12-mo $90**; tirz **$139 / $110 / $100 / $95**. Capture the tier table; confirm billing basis per tier.
5. **HealthRx** — on record: month-to-month **$139 sema / $244 tirz (no agreement)**; agreement rates **$39 first month then** $125/$115/$105 (sema) and $199/$179/$159 (tirz) on **3/6/12-mo agreements**, "10% member savings already applied", **5% off for paying upfront**. This is the worked example of `introUsd` ($39), per-tier `commitment` (none vs 3/6/12-month), and a discount-for-upfront. Capture the pricing page + both product pages with the agreement selector visible.

### Group B — providers with ONE price today; need the full tier ladder
For each: screenshot the plan/duration selector and capture **all tiers**, the billing basis, promo banner + strike-through, intro/upfront, and per-tier commitment.

6. **welludr (wellmedr)** — today flat $35 sema / $65 tirz, "Monthly Plan, shipped every 4 weeks". Capture: is there a 3/6/12-mo ladder behind the "Monthly Plan" card? Confirm **shipped every 4 weeks** = calendar-month billing or 4-week-supply (decide the field). Banner "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!" + any end date.
7. **altRx** — today flat "from $89 / from $149", "same price at every dose". Capture whether "from" hides a longer-plan tier; refund terms (72-hour cancel, non-refundable) belong on `ProviderMeta`, not a tier.
8. **arbor** — today "from $89 / from $119", same-day approval. Capture tier ladder behind "from"; banner "HAPPY HOLIDAYS FROM ARBOR".
9. **Collective** — today $59 / $69 flat + **$199/yr membership (billed annually, 21-day trial)**. Capture the membership screen explicitly: amount, cadence, **billed upfront**, trial length, whether **required**. This is the `AddOnFee` worked example — the current `addon*0.25` proration is wrong and this capture fixes it.
10. **Eden** — today $99 / $129 flat, "price you start with is the price you keep", no membership. Confirm genuinely one tier (no 1/3/6/12 ladder) → single `planMonths: 1, commitment: "none"` observation.
11. **Medvi** — today "from $99 / from $166" promo, banner "Up to $100 OFF", strike-through **$199 / $299** (provider-claim), stated end **Dec 14**. Capture any plan ladder; `promoEndsStated`.
12. **DirectMeds** — today **$69/mo "for life"** promo, countdown, no regular price shown. Capture: is "$69 for life" a 12-month/annual lock (`billingModel: annual-lock`, `commitment`) or truly month-to-month? This determines whether it can be totalled at 3/6 mo.
13. **Snag** — today $69 / $119 "Winter Sale", strike-through **$299 / $349** (provider-claim), "never pay a dollar more". Capture plan ladder + whether the sale rate is tier-locked.
14. **TrimRx** — today **plan-only "from $149"**, no per-molecule price. Capture whether TrimRx ever exposes a per-molecule or per-duration price; if not, it stays a `ProviderMeta.planFromUsd` with no observations.
15. **Fridays** — today "from $99 / from $129", **"forever pricing" locked with an annual plan**, strike-through **$229 / $299**, 75%-off codes. Worked example of `annual-lock` + `priceType: promotional` + `regularIsProviderClaim`. Capture the annual-plan requirement and the ongoing price after the promo code.
16. **Found** — today "from $99 (insurance-billed) / $169 cash" sema; "$169 / $219" tirz, medication included. Capture the **two prices per molecule** (insurance vs cash) — this needs either two observations or an `insuranceBilled: boolean` dimension; flag for schema decision. Drives the `takesInsurance` filter off a field, not a grep.
17. **SkinnyRx** — today "from $123 / from $133", "All Doses $123/mo Forever", tablet **and** injection pages. Capture both `form` values (tablet vs injection) and whether "forever" = annual-lock.
18. **SHED** — today "from $199 / from $299", last real price read **Nov 3**; Nov 26/Dec 9 showed an offer and no price. Capture a **current price screen** when available — this is the stalest row and should be re-read first.
19. **Pentides** — today "from $199 / $279" **per 4-week supply (28 days)**; microdose $229 / $259 per 4 weeks; no membership, no auto-renewal; longer supplies are separate one-time purchases. Worked example of `billingModel: "4-week-supply"` and `upfrontUsd` one-time purchases. Site is network-blocked here, so this remains operator-verified. Capture the microdose tiers as their own observations.

### Group C — the top-10 expansion providers (BLOCKED — brief missing)
`ops/briefs/2026-12-22-index-coverage-expansion.md` is **not in the repo**, so the ten new providers can't be named here without fabrication. For each, once the brief lands, the operator captures the **same field template** as Group B:
`per molecule → per tier (1/3/6/12-mo): planMonths · billingModel · recurringUsd · introUsd · upfrontUsd · priceType · regularUsd(+claim?) · promoLabel · promoEndsStated · commitment · autoRenews · readOn · sourceUrl`, **plus** any membership/platform fee as an `AddOnFee` (amount · cadence · billedUpfront · freeTrialDays · required), **plus** `form` (injection/tablet/sublingual) and `verification`.

---

## 5. Phased build note

**Phase 1 is a data + compute refactor, not new pages.** Once the structured data in §2 exists (backfilled per §3.2):

1. **New data module** `src/lib/price-index.ts` (or a sibling `price-observations.ts`) holding `PriceObservation[]`, `AddOnFee[]`, `ProviderMeta[]`, plus the untouched `PRICE_CHANGELOG`. Add a build-time invariant in the spirit of `assertScorecard()`: every `verified`/`unverified` observation must carry a `readOn` and `sourceUrl`; no promo tier without a `promoLabel`; no `regularUsd` without `regularIsProviderClaim` set — so a bad record fails the build, never renders.
2. **Compute layer** (`price-feed.ts`): implement `normalizedMonthly()` and `cashPaidOver(H)` from §2.3 reading fields only. Delete the regex functions in `page.tsx` (`addonAnnualOf`, `perFourWeek`, `annualLockedAboveMonthly`, the `noCommitment`/`takesInsurance`/`hasOral` regexes, the `shortCaveat` grep). Keep `currentRows()`'s return keys so the CSV route and page compile.
3. **Table wiring** (`glp1-index-table.tsx`): make the molecule filter **drive** the numbers — `base`, `effectiveMonthly`, `total3/6/12`, and the sort key must recompute from the selected molecule's observations (fixes the molecule-doesn't-drive-price bug). Add plan-duration, billing-model and verification-status controls. The 3/6-mo columns come from `cashPaidOver(3)`/`cashPaidOver(6)` and return "not available at this horizon" for annual-lock tiers instead of a dashed cell derived by a note grep.
4. **Phase-0b "No commitment" filter — confirmed unblocked.** Today the filter is a 12-branch regex (`noCommitment`) over concatenated prose; HealthRx reads as both "no commitment" and "agreement" because it's one string. With `PriceObservation.commitment === "none"` per tier, the filter is an exact field test and HealthRx correctly shows its month-to-month tier as no-commitment while its agreement tiers are 3/6/12-month. **Phase 0b was waiting on exactly this field.**
5. **Molecule-drives-price fix — confirmed addressed** by step 3: selecting Tirzepatide sorts and totals on tirzepatide observations, not semaglutide.

No content meaning, prices, rankings, or design decisions are made here — those remain the operator's. This brief is a data-model design and a capture checklist only.

---

*Felix — QA / technical SEO. Design doc; no code changed. Gate any implementing PR through `shipping` (tsc, build, 1440/390 screenshots, `seo-audit.mjs` PASS, `deep-seo-audit.mjs` counts vs the last `ops/qa/` report).*
