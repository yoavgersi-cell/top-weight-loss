# GLP-1 Price & Trust Index — coverage-expansion target list

Date: 2026-12-22 · Author: Cleo · Status: ready · Next: operator (dated screenshots) → Atlas/Sloane to list verified rows
Request: Build a prioritized add-list to deepen the number of providers TRACKED in the GLP-1 Price & Trust Index (`/weight-loss/glp1-price-changes`), including providers we have no affiliate deal with. Independent coverage is the trust moat and the reason journalists/researchers cite us. We are at 19 rows; the operator's competitor benchmark ("GLP Chart") tracks ~42-45. Research/prep only — NO page or data changes, no invented prices.

## Decision (read this first)
Add breadth honestly, and lead with what we can stand up fastest. **Start with Ro** — it is the single highest-value gap: we already publish a full page suite for it (review, legit, cost, alternatives, multiple comparisons) and it is a major national telehealth seller, yet it has **no row in the index**. Then add the non-partner "compare set" users actually research — Henry Meds, Mochi, Ivim, Zealthy — because tracking providers we earn nothing from is exactly what makes the Index citable. Every add still needs one dated first-hand read from the operator before it goes live; nothing here is a price we can list today.

## Data-source status (per house rules — label every figure)
- **Ahrefs: Free plan, no data.** `subscription-info-limits-and-usage` returns `units_limit_workspace: 0`. No keyword volume, difficulty, SERP or competitor data available this session. Not used for prioritization.
- **Windsor analytics (GA4 "TopWeightLoss", Google Search Console, Bing Webmaster): blocked this session.** All three are connected, but Windsor reads are paused — the Windsor account is on the Free plan with 15 properties connected and reads resume only after disconnecting properties or upgrading. I did **not** change the operator's account selection without consent. So outbound-click-by-provider (GA4 `link_domain`/`outbound`) and provider-name query demand (GSC) — the ideal "does it send us clicks / appear in our data" signals — are **unavailable this session**. Where I would have used them, the priority column says so.
- **Keyword Tool (guest): used, available.** Quota at check: 45/120 daily used, well under the 80% stop. Used for demand/phrasing confirmation only (keyword strings; guest returns no cached volume for these brand terms, so no volume is claimed).
- **Repo (authoritative for what we already hold):** `src/lib/price-index.ts` (19 tracked rows), `AFFILIATE_PROVIDER_IDS` in `src/lib/config.ts` (partner flag), `src/data/reviews/weight-loss/*`, article slugs in `src/data/articles.ts` and `src/lib/seeds/*`.
- **WebSearch:** used at a high level only to confirm the competitor-tracker landscape and the major-seller roster. Not scraped.

## What we already track (19 rows — do not re-list)
welludr/wellmedr, embody, altrx, arbor, bodybuildinghealth, healthrx, collective, eden, sprout, medvi, directmeds, snag, trimrx, bmimd, fridays, found, skinnyrx, shed, pentides.

Note on the partner mix we already carry: the Index is already honest about non-partners — e.g. **pentides** was added Dec 19 as a plain tracked, non-partner, no-CTA row. That precedent is the model for every non-partner add below.

## The "GLP Chart" ~42-45 benchmark (high level, not scraped)
There is no single public tracker clearly branded "GLP Chart"; the operator's ~42-45 roster matches the cohort that comparable public trackers list (Weight Loss Rankings, which claims 360+ providers; FormBlends' weekly compounded index; GLPcompare; GLP-1 Buyer Guide; GLP1Clinics). Cross-referencing that cohort against our 19, the **notable names we are missing** are the ones below. The gap is not obscure pharmacies — it is the big, searched, consumer-facing telehealth brands (Ro, Hims, Henry Meds, Mochi, Ivim, Zealthy, Noom, WeightWatchers/Sequence, LifeMD, Calibrate, Form Health). Closing those closes most of the 19→~42 gap with names a reader expects to see.

---

## Tiered add-list

### Tier 1 — we already have a TreatmentsHub page (partial data exists) + a priority signal. Fastest, highest value.

| # | Provider | In index? | TreatmentsHub page(s) we already have | Partner? (affiliate config) | Priority signal | Verified data we already hold vs missing |
|---|----------|-----------|----------------------------------------|------------------------------|-----------------|-------------------------------------------|
| 1 | **Ro** (ro.co) | No | `is-ro-legit`, `ro-cost`, `best-ro-alternatives`, `ro-vs-happy-head`, `ro-vs-maximus`, `embody-vs-ro-weight-loss`, review record `RO_REVIEWS` (`ro.co`, verifiedOn 2026-10-25) | **Partner** (`ro` in `AFFILIATE_PROVIDER_IDS`) | Major national telehealth GLP-1 brand; appears in our own comparison set and in Keyword Tool as "ro vs hims weight loss"; analytics (outbound clicks) unavailable this session | **Hold:** editorial pages + customer-review record; a customer-quoted **$39 consult fee** (review text, Sep 2026) — context only, NOT a price row. **Missing:** a verified dated compounded semaglutide/tirzepatide monthly price row (Ro is not in `PRICE_INDEX`). Needs a fresh dated read. |
| 2 | **Noom** (NoomMed) | No | `noom-weight-loss-review`, `noom-subscription-cost`, `best-noom-alternatives` | Non-partner (not in `AFFILIATE_PROVIDER_IDS`) | Mass-market brand name; strong branded demand; now offers GLP-1 meds alongside coaching. Non-partner = pure trust-moat add | **Hold:** editorial pages on the coaching subscription. **Missing:** everything on the GLP-1 medication offer — compounded vs brand, monthly price, membership vs med cost split. Capture required; confirm whether Noom sells compounded or routes to brand/partner pharmacy. |
| 3 | **Wellorithm** | No | review record `WELLORITHM_REVIEWS` | **Partner** (`wellorithm`, operator tracking link Oct 9 2026) | We actively link it (a commercial/outbound signal) but external search demand is unproven; treat as a partner-parity add so the Index covers a provider we already send clicks to | **Hold:** review record only. **Missing:** verified dated sema/tirz price row + all terms. Capture required. |

### Tier 2 — major providers users actively compare (and/or on the competitor roster), no page yet.

| # | Provider | In index? | Page? | Partner? | Priority signal | What's missing |
|---|----------|-----------|-------|----------|-----------------|----------------|
| 4 | **Hims** (Hims & Hers, weight loss) | No | No weight-loss page (hims pages exist in TRT/ED) | **Partner** (`hims` in config, cross-vertical) | Keyword Tool: "is hims weight loss legit", "how much does hims weight loss cost", "hims weight loss cost per month", "ro vs hims weight loss" — strong, on-pattern demand | Full row. **Flag:** verify current compounded status first — public reporting (Apr 2026) says Hims was exiting/curtailing compounded GLP-1; it may now be oral/brand-only. Capture what it actually sells today. |
| 5 | **Henry Meds** | No | No | Non-partner | Keyword Tool: "is henry meds legit", "henry meds pricing", "henry meds tirzepatide", "alternatives to henry meds", "are henry meds fda approved" — textbook legit/cost/alternatives demand | Full row. Known large compounded seller. |
| 6 | **Mochi Health** | No | No | Non-partner | Keyword Tool: "is mochi health legit", "mochi health cost", "mochi health alternative", "amble vs mochi health" — active compare demand | Full row. |
| 7 | **Ivim Health** | No | No | Non-partner | Keyword Tool: "is ivim health legit", "ivim health cost", "ivim health tirzepatide cost", "ivim health prices" | Full row. |
| 8 | **Zealthy** | No | No | Non-partner | Known large compounded telehealth seller; recurring name on competitor rosters/compare lists | Full row. |
| 9 | **Luvo** | No | No dedicated page | **Partner** (`luvo`, tracking link Oct 25 2026) | We already hold dated **brand-shelf** figures for Luvo (Ozempic $1,299 / Zepbound $1,399, readOn 2026-12-09 in `BRAND_SHELF`) — partial dated data exists | **Hold:** brand resale prices (branded cohort). **Missing:** compounded sema/tirz monthly row + terms. Capture required. |
| 10 | **Remedy Meds** | No | No | Non-partner | Recurring compounded-seller name on compare roundups | Full row. |
| 11 | **LifeMD** (incl. RexMD men's) | No | `directmeds-vs-rexmd` mentions RexMD (ED context) | Non-partner | Public company, national GLP-1 program; some brand familiarity in repo | Full row; confirm the LifeMD GLP-1 program's current price and whether compounded or insurance-billed brand. |

### Tier 3 — coverage-gap fill (breadth to approach the ~42-45 benchmark; add after Tier 1-2).

| # | Provider | In index? | Page? | Partner? | Priority signal | Note |
|---|----------|-----------|-------|----------|-----------------|------|
| 12 | **WeightWatchers (Sequence)** | No | No | Non-partner | Mass brand; GLP-1 program via Sequence acquisition | Confirm compounded vs brand-access model |
| 13 | **Calibrate** | No | No | Non-partner | Well-known metabolic program | Premium coaching + Rx model |
| 14 | **Form Health** | No | No | Non-partner | Known obesity-medicine telehealth | Physician-led, higher price tier |
| 15 | **Fella Health** | No | No | Non-partner | Men's-niche GLP-1 brand, ad-heavy | |
| 16 | **Amble** | No | No | Non-partner | Appears directly in Keyword Tool ("amble vs mochi health") | Direct compare demand |
| 17 | **Willow (Willow Health/Curb)** | No | No | Non-partner | Compounded telehealth name on rosters | Verify current brand/name |
| 18 | **Strut Health** | No | No | Non-partner | Compounding telehealth | |
| 19 | **EllieMD** | No | No | Non-partner | Low-cost compounded seller on compare lists | |
| 20 | **medgm** | No | No | **Partner** (`medgm`, tracking link Oct 25 2026) | Partner we link but don't track — partner-parity gap | Capture required |
| 21 | **Push Health** | No | No | Non-partner | Marketplace-style compounded access, frequently searched | Verify model (direct-to-pharmacist) |

**Total compounded candidates: 21** (Tier 1: 3, Tier 2: 8, Tier 3: 10). Plus 3 branded-cohort channels below.

---

## Branded / manufacturer-direct cohort — track SEPARATELY, not in the compounded ranked table
These are branded (FDA-approved) channels with no affiliate program and a different price basis (self-pay list prices, not compounded monthly plans). They belong in the brand-vs-compounded block, not the compounded ranked table. Two already exist as a visible placeholder in `MANUFACTURER_DIRECT` (`pending: true`) and auto-fill when the operator sends a dated screenshot.

| Channel | Current repo state | What to capture |
|---------|--------------------|-----------------|
| **NovoCare** (Novo Nordisk direct — Wegovy, Ozempic self-pay) | `MANUFACTURER_DIRECT` placeholder, pending; not verified first-hand | Dated self-pay monthly price for Wegovy (and Ozempic if shown), plan/eligibility conditions, FDA-approved status |
| **LillyDirect** (Eli Lilly — Zepbound self-pay vials) | Same placeholder, pending | Dated Zepbound single-dose-vial self-pay price by dose, pharmacy/fulfilment, conditions |
| **Wegovy oral pill** (oral semaglutide 25 mg) | We have `wegovy-pill-price-online` + `foundayo-vs-wegovy-pill` editorial pages | Dated online self-pay price + the exact approved product/formulation wording (per house-rules §2) |

Also already captured as brand **resale** (distinct from manufacturer-direct) in `BRAND_SHELF`: welludr, altRx, Sprout, Luvo. Keep those as the brand cohort; the three above are the manufacturer-direct additions.

---

## Start here — top 10 to add first (ranked)
1. **Ro** — Tier 1. Full page suite already live + major brand + partner. Biggest single credibility gap.
2. **Henry Meds** — Tier 2. Largest non-partner demand ("is henry meds legit / pricing / tirzepatide"); pure trust-moat add.
3. **Mochi Health** — Tier 2. Strong compare demand, non-partner.
4. **Ivim Health** — Tier 2. Strong legit/cost/tirzepatide demand, non-partner.
5. **Hims (weight loss)** — Tier 2. Heavy demand + partner; capture-first to confirm it still sells compounded.
6. **Zealthy** — Tier 2. Major non-partner compounded seller users compare.
7. **Noom** — Tier 1. Page suite exists + mass brand; non-partner.
8. **Luvo** — Tier 2. Partner, and we already hold dated brand-shelf figures — low effort to complete.
9. **Wellorithm** — Tier 1. Partner we link + review page; partner-parity.
10. **Remedy Meds** — Tier 2. Rounds out the big non-partner compounded set.

This mix moves us from 19 to ~29 tracked, and deliberately weights **non-partners** (Henry Meds, Mochi, Ivim, Zealthy, Noom, Remedy Meds = 6 of 10) — the independence that earns citations.

---

## Operator screenshot checklist — exactly what to capture per provider to list a verified row
Capture from the provider's **own live site**, each screenshot **dated** (the read date is the row's `readOn`, ISO). Compounded medicines are **not FDA-approved** — that line is mandatory on every compounded row (house-rules §2). Do not send an estimate or a remembered figure; if a field is not shown, leave it blank and note "not shown".

**Canonical row-ready field set (every compounded candidate — Tiers 1-3):**
- [ ] **Compounded semaglutide $/mo** — the headline monthly figure, exactly as shown (e.g. "$149/mo", "from $99").
- [ ] **Compounded tirzepatide $/mo** — same.
- [ ] **Plan / multi-month conditions** — is the headline a 1/3/6/12-month plan? billed monthly or upfront? "forever"/annual-lock? same price at every dose? (state the basis, e.g. "per 4 weeks" vs calendar month — see pentides precedent).
- [ ] **Membership / add-on fees** — any annual membership, consult/visit fee, or platform fee on top of the med price (e.g. Collective's $199/yr model).
- [ ] **Pharmacy** — 503A vs 503B, or named pharmacy, **if the site states it** (don't infer).
- [ ] **Cancellation** — e.g. "cancel anytime", notice window, agreement required.
- [ ] **Refund policy** — e.g. refund if not approved, non-refundable after shipping.
- [ ] **FDA status** — compounded = not FDA-approved (always state).
- [ ] **Shipping** — timeframe / cost / cold-chain, as stated.
- [ ] **Promo banner** — the sale wording verbatim + the date read, if a promo is live (feeds `promoLabel`); note strike-through "regular" prices are the provider's own comparison, not a verified regular price.
- [ ] **Read date (ISO)** — the date of the screenshot.
- [ ] **One-line edge** — the honest reason this row exists (Cleo/Sloane will tighten).

**Per-provider deltas / what we already hold:**
- **Ro:** capture the compounded sema/tirz monthly price specifically (separate the **$39 consult/membership fee** from the medication cost — our own review quotes show customers are confused by exactly this, so the row must make it explicit). We hold editorial pages only; no price field is reusable.
- **Noom:** capture the **medication** price and whether Noom sells compounded or routes to a brand/partner pharmacy; separate coaching-subscription cost from med cost. Nothing price-grade reusable yet.
- **Luvo:** we already hold dated **brand** figures (Ozempic $1,299 / Zepbound $1,399, 2026-12-09). Only the **compounded** sema/tirz row + terms are missing.
- **Hims:** capture-first — confirm whether compounded sema/tirz is still sold, or only oral/brand; if compounded is gone, list it in the branded cohort instead.
- **Wellorithm, medgm:** partners we link but have no price for — full field set from scratch.
- **Henry Meds, Mochi, Ivim, Zealthy, Remedy Meds, LifeMD, and all Tier 3:** full field set from scratch.
- **NovoCare / LillyDirect / Wegovy pill (branded cohort):** self-pay list price by dose, product/formulation wording exact, conditions/eligibility, FDA-approved brand (these are NOT compounded and NOT the ranked table).

## Hand-off
- **Operator:** gather the dated screenshots per the checklist, starting with the top-10. Each provider needs one dated first-hand read before it can be listed.
- **Then → Atlas** (if any price/claim needs primary-source verification, e.g. Hims' current compounded status, Noom's med model) **or Sloane** (to add verified rows to `src/lib/price-index.ts` once the operator's dated reads are in hand). No row goes live without a read on record.

Sources (competitor-landscape confirmation, high level only): [Weight Loss Rankings price tracker](https://www.weightlossrankings.org/price-tracker), [FormBlends compounded GLP-1 price index](https://formblends.com/report/data/compounded-glp1-price-index), [GLPcompare](https://mcpservers.org/servers/glpcompare-co-partners), [GLP-1 Buyer Guide](https://mcpservers.org/servers/glp1buyerguide-com-buyerguide), [GLP1Clinics provider directory](https://www.glp1clinics.org/providers).
