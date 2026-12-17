Date · Author: Cleo · Status: in-review · Next: Felix (build/QA) · PR: https://github.com/yoavgersi-cell/top-weight-loss/pull/739 (Sloane, cost calculator v2, do not merge)
Request: Spec the flagship "GLP-1 Cost Calculator" — the interactive tool version of the price tracker, built on the verified price index. Spec/brief only, no build.

---

## 0. Read this first — the feature already exists (operator decision needed)

A GLP-1 Cost Calculator is **already live**, shipped Oct 27, 2026:
- Page: `src/app/(main)/glp1-cost-calculator/page.tsx` → live at `https://www.treatmentshub.com/weight-loss/glp1-cost-calculator`
- Component: `src/components/tools/cost-calculator.tsx` (client component, `"use client"`)
- Data: built server-side straight from `PRICE_INDEX` + `BRAND_SHELF` in `src/lib/price-index.ts`; no separate data layer.
- Already has: molecule toggle (semaglutide/tirzepatide), a 1–24 month slider, a sorted all-provider total table, a "same period at the regular price" column, a brand-name cash comparison table, a "short answer", 4 FAQs, and `WebApplication` (FinanceApplication) + `Article` + `FAQPage` + `BreadcrumbList` schema. Prices carry the verified-date stamp and link to the index.

So this is **not a greenfield build**. The honest framing: v1 shipped as a *comparison table*; what the operator is describing (a guided, answer-first tool that returns one best-match answer and routes to a provider) is a **v2 upgrade** of that page. This spec is scoped as that upgrade.

Two things to flag before Felix touches code:
1. The brief referenced in the task, `ops/briefs/2026-12-11-tracker-flagship-spec.md`, **does not exist in the repo** (nearest tracker/price briefs are the Dec 15–16 set). I scoped this from the live code and `price-index.ts` instead. If that file lives elsewhere, point me to it and I'll reconcile.
2. The one real gap that makes this "a serious feature" commercially is **monetization**: the current calculator carries **zero `ProviderCta`** — provider names link only to review pages. The tracker (`/weight-loss/glp1-price-changes`) already has the honest partner-routing model we want; v2 adopts it.

**Operator call:** confirm we upgrade the existing page in place (recommended — keeps the ranking URL, published date, and accrued authority) rather than publishing a new URL.

---

## Target: query, intent, the real question behind it

**Primary queries** (all US; the slug and H1 already own "glp1 cost calculator"):
- `glp1 cost calculator` — the branded-category term; an interactive tool is the format that wins it.
- `how much does semaglutide cost per month` / `...per month` / `...without insurance` / `...with insurance` — the demand core.
- `how much does tirzepatide cost per month` (same shape).
- `weight loss medication cost without insurance` / `weight loss medication cost per month` — commercial head term; `weight loss medication cost` shows volume 590, CPC $11.54, top-of-page bid $2.32–$18.50 (Keyword Tool, cached, Dec 17 2026) — high commercial intent.
- `ozempic vs compounded cost` / brand-vs-compounded gap.

**Intent:** transactional-adjacent research. The searcher has decided they want the medication and is now pricing it — the highest-commercial-intent moment on the site. The real question is almost always **"what will this actually cost me over a year, and who is cheapest right now?"** — which is exactly the answer a year-one total + cheapest-verified-provider card gives, and exactly what the current table makes the reader compute themselves.

**Question/AEO phrasings mined (Keyword Tool, Dec 17 2026, US):**
- Google questions on "how much does semaglutide cost": *per month · per week · per shot · with insurance · without insurance · with prescription · to make · "at cost" · "how much should semaglutide cost per month" · "will semaglutide cost go down".*
- Google prepositions on "weight loss medication cost": *without insurance · with insurance · out of pocket · per month · on medicare · by price.*
- Google Trends rising (semaglutide cost): provider-name queries dominate (*embody semaglutide, embody, medvi, trimrx*) plus *wegovy pill cost without insurance* — rising demand is provider-name + "without insurance", which this tool answers by name.

These become H2s/FAQ entries (see Structure). No volume is claimed beyond the one cached figure above.

## Why now: data / event
- The verified price index is the site's single defensible asset; the operator wants the Price feature promoted; an interactive calculator is the link- and AI-citation magnet the roadmap called for (vs WebMD's generic tools).
- The commercial head term carries a double-digit CPC and "without insurance" is the dominant rising modifier — we rank the category URL already but convert nothing (no CTA).
- The index is richer than when v1 shipped (19 provider rows, dated reads through Dec 10, a brand-vs-compounded block added Dec 12), so the "cheapest for your choice" and "brand gap" answers are now well-supported by data.

## What ranks today / what the tool must beat
Competitors (WebMD, Ro, Henry Meds, GoodRx, manufacturer pages) publish either a single static "typical cost" paragraph or a coupon lookup — none expose a dated, multi-provider verified compounded-vs-brand total with a year-one figure. Our edge is the one thing none of them has: **per-provider published prices, each with the date we read them, multiplied into a year-one total, with the honest partner/non-partner distinction.** v1 already has the data; v2 makes it answer-first and routes it.

## Our edge (the one thing)
A dated, verifiable year-one cost answer per medication and plan type, naming the cheapest verified provider and the brand-vs-compounded gap in dollars — from prices we read on the provider's own site, stamped with the date. Everything is traceable to `price-index.ts`; nothing is averaged or modelled.

---

## 1. Function — inputs → outputs (v2)

Keep the existing table (it is the AEO/citation asset). **Add an answer-first "result card" above it**, and two inputs.

**Inputs**
- **Medication**: semaglutide / tirzepatide (exists).
- **Plan type**: Compounded / Brand-name (new toggle). Compounded reads `PRICE_INDEX`; Brand reads `BRAND_SHELF` (Ozempic/Zepbound = the drug, Wegovy = semaglutide brand).
- **Commitment** (optional, new, compounded only): "Month-to-month" vs "Lowest available plan (incl. 3/6/12-month)". Default = lowest available, clearly labelled. Drives which published figure in the row's note is used; the engine already detects 12-month billing (`price-index.ts` lines 99–100, calculator lines 58–60) — extend it to read the month-to-month figure from the note where one is published, and fall back to "only this plan is published" when it is not. No new numbers.
- **Months** slider 1–24 stays, feeding the table; the result card is fixed at 12 (year-one).

**Outputs (new result card, above the table)**
- **Estimated monthly cost** for the current choice (the cheapest verified row's headline figure).
- **Year-one total** (headline number): monthly × 12, with 12-month/prepaid rows billed as the provider bills them (reuse existing logic).
- **Cheapest verified provider** for that medication + plan type, named, with its condition and "price read [date]".
- **Brand-vs-compounded gap** in dollars/year: cheapest compounded year-one vs cheapest brand cash year-one (plain subtraction on the two index figures — the page already computes a `yearGap`; generalise it).
- **"Prices verified [PRICE_INDEX_VERIFIED]" stamp + "latest price read [PRICE_INDEX_LATEST_READ]"**, each linking to the tracker `/weight-loss/glp1-price-changes` and the index.

All figures come from `PRICE_INDEX` / `BRAND_SHELF`. No new or fabricated numbers. Where only a "from" price exists, the card says "from" and marks it. Promotions keep the existing regular-price second column so a promo total never masquerades as permanent.

## 2. SEO / AEO

- **URL/slug:** keep `/weight-loss/glp1-cost-calculator` (do not mint a new URL).
- **Title (≤60):** `GLP-1 Cost Calculator 2026: Monthly & Year-One Price` (56 chars). Keep the year (price-dependent page). Current title is fine; this tightens it toward "per month / year-one".
- **Meta description (≤160):** `Pick semaglutide or tirzepatide, compounded or brand, and see the verified monthly cost, year-one total, and cheapest provider — prices dated, no insurance needed.` (159 chars.)
- **Why a calculator earns links + Copilot citations:** an interactive, dated, multi-provider total is a primary-source artifact other writers cite rather than rebuild; the per-provider "price read [date]" lines are quotable units; the year-one and brand-gap numbers are the kind of single-figure answer AI assistants lift. The tool already sits in `llms.txt`-adjacent territory via the index — keep it crawlable (server-rendered rows; the client component only re-totals existing DOM data).
- **Schema:** keep `WebApplication` (FinanceApplication) — it is the correct, more specific child of `SoftwareApplication`; do not switch. Keep `FAQPage` and `BreadcrumbList`. Add the new question phrasings to the FAQ (below). Do not add fake `aggregateRating`.
- **Client-side on our stack:** no change to the data layer — the server page builds rows from `PRICE_INDEX`/`BRAND_SHELF` (as it does now) and passes them to the client component, which only does arithmetic and routing. Read `node_modules/next/dist/docs/` before touching any Next API (house rule 5; this is a modified Next 16).

## 3. Monetization (adopt the tracker's honest partner model — this is the real v2 win)

The calculator currently links provider names to review pages only. v2 routes to providers the way `/weight-loss/glp1-price-changes` does:
- **Partner routing is structural, never inferred from the link.** Render a `ProviderCta` (`rel="sponsored nofollow noopener noreferrer"`) **only** when `provider.partner === true` and a real tracked `affiliateUrl` exists. Reuse the tracker's guard that throws if `partner===true` but the link is missing/`#`, and the `PartnerBadge` ("Verified partner" / "Not a partner"). Non-partners get the badge and **no** affiliate link (review link or plain name instead).
- **Never hide a cheaper non-partner.** Among the current index, the cheapest verified rows are often partners (welludr $35 sema / $65 tirz = partner), but the 2nd-cheapest and several others are **not** (embody $49, altRx from $89, medvi from $99, trimrx, shed). So the result card must: (a) name the **cheapest verified provider** regardless of partner status, with its price and read-date; and (b) when that cheapest is a non-partner, additionally surface the **cheapest partner** as "the cheapest provider we have an affiliate link with," clearly distinguished, with its `ProviderCta`. The reader always sees the true cheapest first. This matches house rule 4 and the tracker's own disclosure.
- **Table gets a CTA column** mirroring the tracker (partner → `ProviderCta`, else "No affiliate link"). Price and rank never depend on partner status (state this in the page's disclosure line, as the tracker does).
- **GA4:** `ProviderCta` with `pageType="listing"`, `sourceFlow="cost_calculator"`, `placement="result_card"` (card) / `"table"` (table), `position` = rank. The existing click-tracker picks these up via data attributes.

## 4. Placement / internal linking

Lives where it is: `/weight-loss/glp1-cost-calculator`. Confirmed already linked from the `GuideCluster` (slug present) and referenced on the tracker, black-friday, bmi-calculator and dose-schedule pages.

**Add inbound links (the "feature the price" ask):**
- **Weight-loss homepage / hub hero:** a "Calculate your year-one cost" entry alongside the tracker — this is the operator's promote-Price ask; the homepage does not currently feature it.
- **`/weight-loss/cheapest-glp1`:** add a prominent link into the calculator (currently none — confirmed gap). Natural pairing: ranking page → "total it over a year."
- **Tracker `/weight-loss/glp1-price-changes`:** ensure a visible "Total any of these prices over a year →" link to the calculator (tracker already mentions it; make it a clear CTA).
- **Cost pages:** `weight-loss-medication-cost-guide`, `cheapest-weight-loss-medication`, and the insurance guide should link in.

**Links out (keep existing):** index/statistics, tracker + change log, cheapest-glp1, cost guide, BMI/eligibility check, dose schedule, Black Friday record, insurance guide.

## 5. Honesty / house rules (gate)

- Verified, dated prices only, from `PRICE_INDEX` / `BRAND_SHELF`; never from memory or estimate. Show "Prices verified [date]" and "latest price read [date]"; never present `PRICE_INDEX_LATEST_READ` as "verified" (only `PRICE_INDEX_VERIFIED` is a full-pass date).
- Compounded medicines are **not FDA-approved** — stated wherever named (the index notes carry this; the card and table must too).
- **No efficacy/weight-loss claims** anywhere in the tool; it is a price tool only.
- "Not medical advice" — keep `MedicalDisclaimer`.
- Promotions: show the regular-price column; never imply a promo rate is permanent; "confirm current price at checkout."
- Brand side is **partial** — `BRAND_SHELF` deliberately omits two unverified figures and manufacturer-direct is `pending` (`price-index.ts` lines 695–742). The card must label brand as "cash price, verified where shown; insurance, savings offers and Medicare change this" and not imply full coverage.
- No Trustpilot data; author = Treatments Hub Research Team (Organization); reviewers only if a real review is logged.

## 6. Phase 2 — Price Alerts (deliberate follow-on, NOT v1)

"Email me when a price changes" is attractive (the change log already produces the events) but **out of v1 scope** because it needs real infrastructure and a commitment to actually send:
- Email capture (form + consent + storage), an ESP/sending integration, and a job that watches `PRICE_CHANGELOG`/`PRICE_INDEX_VERIFIED` and sends on change.
- Compliance: double opt-in, unsubscribe, CAN-SPAM sender identity, and a privacy/data path for captured emails. House rules forbid publishing operator exports; email handling needs its own decision.
- **Do not stub a form we cannot honour** — a capture box that never sends breaks trust. Queue Price Alerts as a separate spec once the operator commits to the email stack and who owns sending.

---

## v1 (v2-upgrade) build steps for Felix/Sloane

1. **Sloane:** draft the result-card copy, the plan-type/commitment labels, updated title/meta, and the new FAQ answers (reuse index wording; compounded-not-FDA; no efficacy).
2. **Felix:** add plan-type (compounded/brand) + optional commitment inputs to `cost-calculator.tsx`; compute the result card (cheapest verified provider, monthly, year-one at 12 months, brand-vs-compounded gap) from the rows already passed in.
3. **Felix:** add `ProviderCta` to the result card and a CTA column to the table, partner-gated with the tracker's structural guard + `PartnerBadge`; wire the non-partner-cheapest → also-show-cheapest-partner logic; GA4 `sourceFlow="cost_calculator"`.
4. **Felix:** server page passes `partner`/`affiliateUrl` into the `CostRow` type (currently only name + reviewHref) from `getConfig("weight-loss")`.
5. **Internal links:** add inbound links from the weight-loss homepage/hub, `cheapest-glp1`, the tracker CTA, and the cost/insurance pages.
6. **Schema/FAQ:** extend `FAQPage` with the per-month / without-insurance / brand-gap questions; keep `WebApplication`.
7. Ship per house-rules §6 (branch, `tsc --noEmit`, `npm run build`, local server, curl + Playwright at 1440/390, `seo-audit.mjs` PASS, then `deep-seo-audit.mjs` for this structural change).

## Operator decisions needed
1. **Upgrade in place** vs new URL — recommend upgrade in place (keeps authority).
2. Where is `2026-12-11-tracker-flagship-spec.md`? Not in the repo; I scoped from live code.
3. Confirm the **non-partner-cheapest** handling: show true cheapest (no CTA if non-partner) + separately surface cheapest partner. Recommended; matches tracker + house rule 4.
4. Brand side framed as **partial cash price** (manufacturer-direct pending) — confirm acceptable, or hold brand until more figures are verified.
5. **Price Alerts (Phase 2):** confirm it is queued as a separate spec and name who owns the email/sending stack + compliance.
