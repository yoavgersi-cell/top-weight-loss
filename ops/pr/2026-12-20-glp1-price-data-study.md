# GLP-1 Price Index — original-data study for digital PR

Date: 2026-12-20 · Author: Atlas · Status: ready · Hand-off to: Sloane
Brief: "Build our first original-data data study from the GLP-1 price index" (operator, 2026-12-20)
Data source of record: `src/lib/price-index.ts` (PRICE_INDEX, PRICE_CHANGELOG, BRAND_SHELF, PRICE_INDEX_VERIFIED), `src/lib/config.ts` (AFFILIATE_PROVIDER_IDS), `src/lib/price-feed.ts` (tracker/feed/CSV builders).

**Every figure below traces to a verified, dated row in our own index. No estimates. Compounded medicines are not FDA-approved, stated wherever relevant. These are telehealth self-pay (cash) prices — NOT insurance copays and NOT manufacturer-direct (LillyDirect/NovoCare), which we have not yet verified.**

---

## 1. Question and scope

Can our verified GLP-1 price index produce a newsworthy, original-data story for journalists (earned links) — with a defensible headline finding, multiple distinct pitch angles, and a methodology that stands up? Scope: only numbers that trace to our dated, first-hand-read index. No fabrication, no memory figures.

**Dataset scope (the credibility hook):**
- **19 providers tracked** in PRICE_INDEX (18 publish a per-medication price; TrimRx publishes only a "plans from $149" figure with no per-drug price, so it is excluded from per-medication ranges).
- **28 dated change-log entries** spanning **September 14, 2026 → December 9, 2026**, each describing what our listing said before and after and where it was read. This feeds a public RSS feed (`/glp1-price-changes.xml`) and two CSV downloads (`/glp1-price-changes.csv`, `/glp1-prices.csv`).
- **Verification method:** every price is the provider's *own published self-pay price*, read first-hand from the provider's own site (our read or an operator screenshot) and stamped with a `readOn` date. Last full-index operator verification pass: **November 18, 2026** (`PRICE_INDEX_VERIFIED`). Most rows re-read **December 9–10, 2026**; newest single-row read **December 19, 2026** (Pentides).

---

## 2. Verified facts table

All prices are monthly (per calendar month) unless noted. "from $X" = provider's published starting price.

| Fact | Exact figure / quote | Source (our index row) | Read date | Confidence |
|---|---|---|---|---|
| Cheapest verified compounded semaglutide | **$35/mo** ("$35/mo Semaglutide", welludr "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!" banner) | PRICE_INDEX `wellmedr` | 2026-12-09 | verbatim |
| Cheapest verified compounded tirzepatide | **$65/mo** ("$65/mo Tirzepatide", same welludr sale banner) | PRICE_INDEX `wellmedr` | 2026-12-09 | verbatim |
| Cheapest *flat, non-promo* semaglutide | **$99/mo** (Eden, "flat every month, same price at every dose", no promo) | PRICE_INDEX `eden` | 2026-12-09 | verbatim |
| Most expensive compounded semaglutide (calendar month) | **from $199/mo** (SHED) | PRICE_INDEX `shed` | 2026-11-03 | verbatim |
| Most expensive compounded tirzepatide (calendar month) | **from $299/mo** (SHED) | PRICE_INDEX `shed` | 2026-11-03 | verbatim |
| Brand Ozempic self-pay (dated-verified) | **$1,299** (Luvo) / **$1,399** (welludr) | BRAND_SHELF `Ozempic.figures` | 2026-12-09 | verbatim |
| Brand Wegovy self-pay (dated-verified) | **$1,579** (altRx) | BRAND_SHELF `Wegovy.figures` | 2026-12-09 | verbatim |
| Brand Zepbound self-pay (dated-verified) | **$1,249** (altRx) / **$1,399** (Luvo) / **$1,599** (welludr) | BRAND_SHELF `Zepbound.figures` | 2026-12-09 | verbatim |
| Brand published range (legacy strings, not all re-verified Dec 9) | Ozempic $1,149–$1,399; Wegovy $1,579–$1,799; Zepbound $1,249–$1,599 | BRAND_SHELF `price` | varies | verbatim (see note) |
| Collective annual membership | **$199/year**, billed annually after a 21-day free trial (on top of $59/$69) | PRICE_INDEX `collective` | 2026-12-09 | verbatim |
| Manufacturer-direct self-pay | **Not yet verified** — flagged pending in `MANUFACTURER_DIRECT` | `price-index.ts` | — | n/a |

**Note on the brand range:** the file deliberately excludes two legacy figures (altRx Ozempic **$1,149** and Sprout Wegovy **$1,799**) from the dated `figures` set because they were NOT re-verified on the Dec 9 pass. For defensible, dated claims use the `figures` set (all read **2026-12-09**): brand GLP-1 self-pay **$1,249–$1,599/month verified**. The wider published range **$1,149–$1,799** is real but includes two figures carrying older/undated reads — cite it only with that caveat.

---

## 3. Numbers for tables (arithmetic shown)

### 3a. THE HEADLINE GAP — brand vs cheapest compounded, same molecule

Same-molecule comparison is the cleanest and most defensible (semaglutide-to-semaglutide, tirzepatide-to-tirzepatide), so lead with it.

**Semaglutide (same active ingredient as Ozempic / Wegovy):**
- Cheapest verified compounded: **$35/mo** (welludr, holiday sale, read Dec 9, 2026). Cheapest flat non-promo: **$99/mo** (Eden, read Dec 9).
- Brand semaglutide self-pay, dated-verified Dec 9: Ozempic **$1,299–$1,399**, Wegovy **$1,579**.
- Multiple vs Wegovy $1,579: $1,579 ÷ $35 = **45.1× cheaper**; vs $99 flat: $1,579 ÷ $99 = **15.9×**.
- Multiple vs Ozempic $1,299: $1,299 ÷ $35 = **37.1×**; vs $99 flat: **13.1×**.
- Annualized gap vs Wegovy: ($1,579 − $35) × 12 = $1,544 × 12 = **$18,528/year**; vs $99 flat: ($1,579 − $99) × 12 = $1,480 × 12 = **$17,760/year**.
- Annual cost compounded: $35 × 12 = **$420/yr** (sale) · $99 × 12 = **$1,188/yr** (flat). Annual brand (Wegovy): $1,579 × 12 = **$18,948/yr**.

**Tirzepatide (same active ingredient as Zepbound):**
- Cheapest verified compounded: **$65/mo** (welludr, read Dec 9, 2026).
- Brand Zepbound self-pay, dated-verified Dec 9: **$1,249–$1,599**.
- Multiple: $1,249 ÷ $65 = **19.2×**; $1,599 ÷ $65 = **24.6×**.
- Annualized gap: ($1,249 − $65) × 12 = $1,184 × 12 = **$14,208/year** (low) to ($1,599 − $65) × 12 = $1,534 × 12 = **$18,408/year** (high).

**Headline-safe statement:** "The same active ingredient as Ozempic and Wegovy, semaglutide, is sold by verified telehealth providers from as little as $35/month (a holiday sale price, no end date given) and from $99/month at flat year-round rates — versus $1,299–$1,579/month for brand-name self-pay verified the same day (Dec 9, 2026). That is up to ~45× cheaper, a gap of roughly $18,000 a year. Compounded versions are not FDA-approved."

### 3b. THE PROVIDER SPREAD — same molecule, cheapest → most expensive

**Semaglutide** — across **18 providers** that publish a per-medication price:
- Range: **$35 (welludr) → $199 (SHED)**.
- Spread: $199 ÷ $35 = **5.69×**; ($199 − $35) ÷ $35 = 164 ÷ 35 = **+469%**.
- Statement: "The same compounded semaglutide ranges from $35 to $199 a month across the 18 telehealth providers we price — the dearest is nearly 5.7× the cheapest."

**Tirzepatide** — across **18 providers**:
- Range: **$65 (welludr) → $299 (SHED)**.
- Spread: $299 ÷ $65 = **4.6×**; ($299 − $65) ÷ $65 = 234 ÷ 65 = **+360%**.

Median (18 values each): semaglutide median = **$99** (9th/10th values both $99); tirzepatide median = **$131** ((129 + 133) ÷ 2). Shop-around delta on semaglutide: a shopper at the median $99 who moves to the cheapest flat rate saves nothing, but one paying SHED's $199 vs the $99 median overpays ~2×.

### 3c. CHEAPEST VERIFIED PROVIDERS (named, with read dates)

Semaglutide, cheapest first:
1. **welludr — $35** (read Dec 9, 2026; "Holiday Savings" sale, no end date shown)
2. **embody — $49** (read Dec 9, 2026; flat/promo entry price — month-to-month is $99)
3. **collective — $59** (read Dec 9, 2026; plus $199/yr membership → see 3d)
4. **DirectMeds — $69** and **Snag — $69** (read Dec 9 and Dec 10, 2026; both limited-time holiday/winter promos, no verified end date)

Tirzepatide, cheapest first:
1. **welludr — $65** (read Dec 9, 2026)
2. **collective — $69** and **DirectMeds — $69** (read Dec 9, 2026)
3. **bodybuildinghealth — $95** (read Dec 10, 2026; 12-month tier)
4. **embody — $99** (read Dec 9, 2026)

### 3d. Collective membership math (shown so the "cheap" figure stays honest)
$199/year ÷ 12 = **$16.58/month**. Effective semaglutide = $59 + $16.58 = **$75.58/mo**; tirzepatide = $69 + $16.58 = **$85.58/mo** (matches the Nov 11 change-log note).

### 3e. SEMAGLUTIDE vs TIRZEPATIDE (within the same provider, so basis is identical)
| Provider | Semaglutide | Tirzepatide | Tirz premium |
|---|---|---|---|
| welludr | $35 | $65 | +$30 (+86%) |
| embody | $49 | $99 | +$50 (+102%) |
| collective | $59 | $69 | +$10 (+17%) |
| DirectMeds | $69 | $69 | +$0 (0%) |
| Eden | $99 | $129 | +$30 (+30%) |
| bodybuildinghealth | $90 | $95 | +$6 (+6.7%) |

Medians: semaglutide **$99** vs tirzepatide **$131** → tirzepatide runs about **32% higher** at the median ((131 − 99) ÷ 99 = 32.3%). Tirzepatide is the dual GIP/GLP-1 molecule (Zepbound); it is consistently priced above semaglutide, but by a provider-specific amount from $0 to $50/month.

### 3f. PRICE MOVEMENT — what the log can and can't show
The change log is a genuine dated longitudinal record (28 entries, Sep 14 → Dec 9, 2026). Clean per-provider moves we can cite:
- **welludr semaglutide: $59 → $35** between Sep 14 and Nov 26, 2026 (entries: $59→$49 Sep 14; $49→$41 Oct 28; $41→$39 Nov 20; $39→$35 Nov 26). Tirzepatide **$99 → $65** over the same window.
- **Sprout 12-month semaglutide: $149 → $99** (Nov 3, 2026).
- **TrimRx starting price: $179 → $149** (Nov 22 → Nov 26, 2026).

**Honest verdict: partially supported — do NOT yet pitch a clean "prices are falling X%" trend.** Most of the recent downward movement is holiday/Black Friday *promotional* (welludr, embody, DirectMeds, Snag, Medvi, Fridays, SkinnyRx all read Dec 2026 under explicit sale banners), and several change-log entries are flagged `relisted` (a change of plan basis or product, not a like-for-like price cut — e.g. HealthRx $125→$139 was a correction to month-to-month, DirectMeds $249→$69 was a different product under a promo). The defensible trend story is **"we publish a dated public log of every verified price change since September"** — i.e. the *existence of a tracked, citable record* — not a secular price-decline claim. Revisit once two post-promo passes exist.

---

## 4. Competitor read (existing GLP-1-pricing coverage / data)

Target space: "compounded semaglutide vs Ozempic/Wegovy cost", "GLP-1 price index", "cheapest GLP-1". Top results and what they do:

1. **SingleCare blog (singlecare.com)** — covers brand list prices (Wegovy ~$1,349/28-day pen, Ozempic ~$968) and savings-card copays. *Misses:* no live compounded-provider price set, no provider-by-provider comparison, not dated per figure. *Our edge:* 18 named providers with per-provider dated reads.
2. **weightlossrankings.org price index / tracker** — a direct competitor index (claims to track 537 providers; cheapest sema $49, median $175). *Misses/risk:* numbers are self-asserted, methodology thin, scale claim unverifiable. *Our edge:* every figure is a first-hand dated read with a public CSV/RSS audit trail, not an aggregate claim.
3. **healthrx.com/research/compounded-glp1-price-index** — "ORIGINAL DATA" index, but **HealthRX is itself a seller and one of the priced providers** (disclosed). Same conflict for **trimrx.com/blog** and **trytrimi.com** price indexes. *Our edge:* we are an independent comparison publisher, not a pharmacy selling the drug — the single biggest trust differentiator.
4. **telehealthally.com Q2-2026 pricing report** — gives bands (sema cash $129–$199; tirz $299–$449) but quarterly and range-only, no named cheapest provider, no change log. *Our edge:* current (Dec 2026) named cheapest providers + movement log.
5. **Trade/local press (detroitnews.com Mochi/Arbor pieces, wboc.com Ozari release)** — single-provider price-cut stories, often sponsored/press-release in tone. *Our edge:* independent cross-provider spread (the "same drug, 5.7× price difference" shop-around story none of them tell).

**The edge, in one line:** every other "GLP-1 price index" with real numbers is either a seller pricing its own product or an undated aggregate. Ours is independent, every figure first-hand-read and date-stamped, with a public change log + CSV — the only one a journalist can audit line by line.

---

## 5. Could not verify (left out, not guessed)
- **Manufacturer-direct self-pay** (LillyDirect for Zepbound, NovoCare for Wegovy/Ozempic): not verified first-hand; flagged `pending` in the data. The widely-cited ~$499/month NovoCare figure is NOT in our index — do not state it as ours.
- **Insurance copays** (e.g. $25 savings-card copays): outside our dataset; our study is explicitly self-pay cash prices only.
- **Two brand figures** (altRx Ozempic $1,149; Sprout Wegovy $1,799): in legacy strings but not in the dated `figures` set — do not present as Dec-9-verified.
- **A clean non-promotional price trend:** see 3f — most recent moves are promo/relisting, so left out.
- **Pentides prices** ($199 sema / $279 tirz): quoted **per 4 weeks, not per calendar month**, and operator-verified (site network-blocked to us). Kept out of the headline/spread as a calendar-month figure to avoid a silent relabel.

---

## 6. Safety and wording notes (for Sloane and the medical reviewer)
- **Compounded = not FDA-approved.** State it every time compounded prices appear. Never imply compounded and brand are clinically equivalent — the study is about *price*, not efficacy. Do not add weight-loss percentages or trial figures to this asset.
- **Tirzepatide** is a dual GIP/GLP-1 receptor agonist; brand is **Zepbound** (injection). Semaglutide brands are **Ozempic** and **Wegovy**. Name the molecule↔brand pairing exactly; never say "Ozempic" for tirzepatide.
- **Promo prices must carry their condition:** $35, $49, $69 etc. are holiday/winter-sale or entry-tier prices with no verified end date, or require an annual/12-month plan. Pair every "as low as" with "flat year-round rate from $99" so the asset is not accused of cherry-picking.
- **Self-pay only:** always say these are telehealth cash prices, not insurance and not manufacturer-direct.
- **No Trustpilot** data anywhere (house rule). **Do not** name journalists or invent contacts (brief + house rules).
- **Dates everywhere:** every stat the pitch quotes must carry its read date (mostly Dec 9–10, 2026). Dataset "verified as of" = Nov 18, 2026 (full pass); latest read Dec 19, 2026.

---

## 7. PACKAGED DATA-STUDY WRITE-UP (for outreach)

**Headline finding:** *The same active ingredient as Ozempic and Wegovy costs up to ~45× less through compounding telehealth — a gap of roughly $18,000 a year — and the price for the identical compounded drug swings 5.7× from one provider to the next.*

**Key stats (each with its dated source):**
1. Compounded semaglutide from **$35/mo** (welludr holiday sale, read Dec 9, 2026) and from **$99/mo** flat year-round (Eden, read Dec 9, 2026) vs brand Wegovy **$1,579/mo** self-pay (altRx, read Dec 9, 2026) — up to **45× cheaper**.
2. Annualized, that is **$420–$1,188/year** compounded vs **$18,948/year** brand Wegovy — a gap of **$17,760–$18,528/year** (arithmetic in §3a).
3. The *same* compounded semaglutide ranges **$35 → $199/mo across 18 providers** (**+469%**, read Dec 9, 2026 – Nov 3, 2026); tirzepatide **$65 → $299** (**+360%**).
4. Tirzepatide (Zepbound's molecule) runs about **32% above** semaglutide at the median (**$131 vs $99**, 18 providers each).
5. Cheapest verified today: welludr **$35** semaglutide / **$65** tirzepatide; Collective **$59/$69** (+$199/yr membership = +$16.58/mo); DirectMeds and Snag **$69** (all read Dec 9–10, 2026).
6. A **public, dated change log** of **28 verified price changes since Sep 14, 2026**, downloadable as CSV with an RSS feed — an auditable record, not a one-off snapshot.

**Methodology paragraph:** Treatments Hub maintains an independent GLP-1 price index of 19 US telehealth providers (18 with per-medication prices). Every figure is the provider's *own published self-pay price*, read first-hand from the provider's website (our capture or an operator screenshot) and stamped with the date it was read; brand-name self-pay prices are read the same way from providers' brand shelves. The index carried its last full verification pass on November 18, 2026, with most rows re-read December 9–10, 2026. Every change is logged with a date, a before/after, and the source, and published as a CSV and RSS feed. The numbers are telehealth cash (self-pay) prices — not insurance copays and not manufacturer-direct programs, which are not included. Compounded medications are not FDA-approved. Unlike seller-run "price indexes," Treatments Hub does not sell or prescribe these medications.

**Why it matters (one line):** With tens of thousands of Americans paying cash for GLP-1 weight-loss drugs, the identical active ingredient can cost $420 or $19,000 a year depending only on where you buy it — and no independent, auditable record of those prices existed until now.

---

## 8. PITCH ANGLES (5 distinct stories from one dataset)

1. **Consumer-cost / brand-vs-compounded gap:** "The same drug as Ozempic for up to 45× less: compounded semaglutide from $35–$99/month vs $1,579 brand self-pay — an $18,000-a-year gap." (Lead angle.)
2. **Shop-around / provider spread:** "The identical compounded semaglutide costs $35 at one telehealth provider and $199 at another — a 469% markup for the same molecule, with no quality difference disclosed." (Service/watchdog angle.)
3. **Cheapest-providers service journalism:** "We price-checked 18 GLP-1 telehealth providers this month — here's who's actually cheapest right now, and the fees the headline price hides (memberships, annual plans, sale-only rates)."
4. **Trend / tracker angle:** "We now log every GLP-1 price change with a date — 28 moves since September. The newest wave is holiday-sale pricing, not a lasting cut. Here's how to tell the difference." (Honest; avoids a false 'prices falling' claim.)
5. **Buyer-beware / methodology angle:** "Most 'GLP-1 price indexes' online are run by companies selling the drug. We built an independent, auditable one — download the dataset and check every figure's date and source yourself." (Trust/transparency angle; pairs with the CSV/RSS.)

---

## 9. REPORTER PITCH-EMAIL TEMPLATE

**Subject:** Data: the same drug as Ozempic, from $35 to $1,579/month — we priced 18 GLP-1 providers

Hi [reporter],

I run research for Treatments Hub, an independent GLP-1 comparison site (we don't sell or prescribe the medications). We've just finished an original price study of 19 US telehealth providers, each figure read first-hand from the provider's own site and date-stamped — most this month.

Two findings stood out: compounded semaglutide (the same active ingredient as Ozempic and Wegovy, though compounded versions are not FDA-approved) is available from $35–$99/month vs $1,299–$1,579/month for brand-name self-pay verified the same day — up to about 45× cheaper, roughly $18,000 a year — and the price for the *identical* compounded drug swings from $35 to $199 across providers, a 469% spread.

These are telehealth cash prices, not insurance or manufacturer-direct, and I'm happy to send the full dataset (downloadable CSV, every figure dated and sourced) and walk you through the methodology or any caveat on the record.

Would a quick call this week be useful?

[Name] · Treatments Hub Research · partner@pointlaine.com

---

## 10. Target reporter TYPES (kinds, not names — no invented contacts)
- **Consumer-finance / personal-economics reporters** (cost-of-living, "how to save" desks): the $18,000/year gap and the shop-around spread are their bread and butter.
- **Health / medical reporters covering the GLP-1 / obesity-drug beat:** want the compounded-vs-brand and FDA-status nuance handled correctly; our dated methodology and honest caveats suit them.
- **Telehealth / digital-health business reporters:** the provider spread and the price-change log read as a market-dynamics story (price war, promo cycles).
- **Watchdog / consumer-protection reporters:** the "seller-run indexes vs an independent one" and "sale price vs real ongoing price" angles.

---

## Hand-off
Status: **ready** → **Sloane**.
Strongest finding: the same active ingredient as Ozempic/Wegovy is available from $35–$99/month compounded vs $1,299–$1,579 brand self-pay verified Dec 9, 2026 — up to ~45× cheaper, ~$18,000/year, with the identical compounded drug spanning $35–$199 (+469%) across 18 providers. Not yet verifiable: a clean non-promotional price *trend* (recent movement is holiday-sale and plan-relisting, per §3f), plus manufacturer-direct and insurance prices (outside the dataset).
