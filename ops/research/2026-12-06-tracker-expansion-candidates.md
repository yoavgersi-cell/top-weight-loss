# 2026-12-06-tracker-expansion-candidates — research
Date: 2026-12-06 · Author: Atlas · Status: ready (for Sloane; **zero candidate prices read first-hand, every candidate host is blocked from this sandbox, see "Answer"**) · Request: operator, candidate list of well-known providers to add to the GLP-1 price tracker (`src/lib/price-index.ts`, page `/glp1-price-changes`) before the press release. Research only: no site files edited, nothing committed.

## Answer (read this first)
- **No candidate provider's price could be read first-hand today.** 34 of the 35 candidate hosts in the saved probe log are refused by the session's network proxy (policy 403 on CONNECT). The one host that connects, `www.hims.com`, answers with a Cloudflare bot check (HTTP 403, "Performing security verification"). Nothing was worked around. Log: `ops/qa/tracker-expansion-2026-12-06/reachability-probe.txt`.
- **So every addition needs an operator screenshot** before it can go in the index. The exact URLs are in "Operator screenshots needed".
- The only first-hand reads in this file are two government sources that were reachable (medicare.gov, cms.gov). They do not give a self-pay price; they matter for the "insurance-only programs" pitfall.
- Figures that the search engine's result summaries returned for the candidates are listed in one clearly separated table ("Leads, not verified"). They are a guide to what the operator should expect to see, **not** a source of record, and must not be copied into the tracker.
- I did not use the WebFetch tool to read the hosts the proxy refuses. The brief says the block is not to be bypassed, and that tool returns a model's summary of a page rather than the page, so it would not meet the first-hand or verbatim standard anyway. If the operator considers WebFetch an allowed route, that decision is theirs and the reads would still need screenshots.

## Question and scope
From the brief: the tracker covers mostly our affiliate partners. To be credible to journalists it should also cover the names people know, partner or not. Build a candidate list with prices read first-hand where this sandbox can reach them; for blocked sites record "blocked — needs operator screenshot" with the exact URL; never reuse a third-party-reported price as a first-hand read. Then answer (a) which 6 to 8 additions most improve credibility, ranked; (b) which need operator screenshots; (c) pitfalls of one table and an honest presentation.

Current index on `origin/main` (commit 6acf98c, read 2026-12-06), 12 rows in `PRICE_INDEX`: wellmedr (welludr), embody, altrx, healthrx, collective, eden, sprout, medvi, directmeds, trimrx, bmimd, shed. All are compounded-medication rows or plan-level rows. Brand-name prices appear only in `BRAND_SHELF` (Ozempic $1,149-$1,399, Zepbound $1,249-$1,599, Wegovy $1,579-$1,799, from altRx, welludr and Sprout).

Repo facts that bear on the candidates (read from `origin/main:src/data/products.json` and `src/data/reviews/weight-loss/`):
- **Ro** already has a product record with a partner link and a review file (`ro.ts`) but has no row in the price index.
- **Noom, Found, Calibrate and Sequence (WeightWatchers Clinic)** have product records; Found has a review file. None is in the price index.
- `src/app/(main)/glp1-pills-vs-injections/page.tsx` already carries one dated Ro read in prose: the Wegovy pill at Ro was $149 the first month then $299 plus membership "when we read it in August 2026". That is the repo's own earlier read, not re-read today.

Method: one plain `curl` GET per host through the session proxy; for the single host that connected, one headless Chromium load (1440 px), no forms, no sign-up. Government pages captured with Chromium (text + full-page JPEG) and the PDF with `curl` + `pdftotext`.

## Verified facts
First-hand reads only. Nothing here is a provider's self-pay price.

| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Medicare's GLP-1 program price to the patient | "Your cost for these drugs under this program is $50 per month, no matter your income level." | [Medicare fact sheet, CMS Product No. 12234](https://www.medicare.gov/publications/12234-medicare-glp-1-bridge-glp-1-drugs-for-50-a-month.pdf) | "CMS Product No. 12234 • June 2026" (PDF created 2026-06-05) | 2026-12-06 | verbatim |
| Which products that program covers | "Foundayo® (tablet)", "Wegovy® (injection or tablet)", "Zepbound® (KwikPen® only) The single-dose Zepbound® pen and Zepbound® vials are NOT covered." | same PDF | June 2026 | 2026-12-06 | verbatim |
| Start date | "Starting July 1, 2026, Medicare has a new program called Medicare GLP-1 Bridge to help you pay for certain GLP-1 weight loss medicines." | same PDF | June 2026 | 2026-12-06 | verbatim |
| It is an insurance-gated program, not a cash price | "You have Medicare Part D drug coverage, under either a standalone Medicare Drug Plan or a Medicare health plan that includes drug coverage." (first of "all four of these requirements") | same PDF | June 2026 | 2026-12-06 | verbatim |
| Copay and supply length | "You’ll pay a $50 copayment to the pharmacy for a one-month supply (either 28 or 30 days, depending on drug)." | [medicare.gov, Weight loss drugs](https://www.medicare.gov/coverage/weight-loss-drugs) | no date shown on page | 2026-12-06 | verbatim |
| Program end of authorization | "Your prior authorization is valid (including for refills and dose changes) through December 31, 2027, unless you change GLP-1s." | same page | no date shown | 2026-12-06 | verbatim |
| Program described as temporary | "This temporary program is available nationwide (including all states and U.S. territories) to certain people with Medicare drug coverage (Part D)" | same page | no date shown | 2026-12-06 | verbatim |
| CMS plan-facing FAQ exists and was updated | "Page Last Modified: 08/06/2026 08:22 AM"; FAQ heading "What is the impact of the BALANCE Model not launching in 2027 on the Medicare GLP-1 Bridge?" (answers are collapsed on the page and were not captured) | [cms.gov, Medicare GLP-1 Bridge, Information for Part D Plans](https://www.cms.gov/medicare/coverage/prescription-drug-coverage/medicare-glp-1-bridge/information-part-d-plans) | 2026-08-06 | 2026-12-06 | verbatim (heading and date only) |
| Hims weight-loss page could not be read | Page title "Just a moment..."; body "Performing security verification"; HTTP 403 | https://www.hims.com/weight-loss | n/a | 2026-12-06 | verbatim (block page) |

Evidence files, all under `ops/qa/tracker-expansion-2026-12-06/`:
`reachability-probe.txt`, `hims-blocked-403.jpg` + `.txt`, `medicare-glp1-bridge-12234.pdf` + `.txt`, `medicare-weight-loss-drugs.jpg` + `.txt`, `cms-glp1-bridge-partd.jpg` + `.txt`.

## Numbers for tables (with arithmetic shown)
**None.** No candidate price was read, so there is no row Sloane can build from this file yet. No conversions or totals were computed. When the screenshots arrive, the only arithmetic the new rows should need is the all-in monthly figure for membership-plus-medication providers (medication price + membership fee, both for the same month and the same plan length, shown as a sum in the note, never as a single unlabeled number).

## Candidate table: status of every provider checked
"Blocked (proxy)" = the session's network proxy refused the host with 403 on CONNECT. URLs marked † appeared as result URLs in a web search on 2026-12-06 (so the page exists in the search index) but were **not opened** by me. URLs marked ‡ are a best starting point only (home page or a URL already in the repo); the exact pricing page was not confirmed.

| # | Candidate | What it is (to be confirmed on the page) | Status today | URL the operator should screenshot |
|---|---|---|---|---|
| 1 | LillyDirect, Zepbound self-pay | Manufacturer self-pay, brand-name tirzepatide (a dual GIP/GLP-1 receptor agonist), injection | Blocked (proxy): www.lilly.com, lillydirect.lilly.com, zepbound.lilly.com | https://www.lilly.com/lillydirect/medicines/zepbound † |
| 2 | LillyDirect, Foundayo self-pay | Manufacturer self-pay, brand-name orforglipron, tablet | Blocked (proxy): www.lilly.com, foundayo.lilly.com | https://www.lilly.com/lillydirect/foundayo † |
| 3 | NovoCare Pharmacy, Wegovy self-pay | Manufacturer self-pay, brand-name semaglutide, injection and tablet | Blocked (proxy): www.novocare.com, www.wegovy.com | https://www.novocare.com/pharmacy/wegovy.html † · https://www.novocare.com/obesity/products/wegovy.html † · https://www.novocare.com/pharmacy/wegovy/offer.html † · https://www.novocare.com/content/dam/novonordisk/novocare/redesign/pdf/Wegovy_Price_Guide.pdf † |
| 4 | NovoCare Pharmacy, Ozempic self-pay | Manufacturer self-pay, brand-name semaglutide (approved for type 2 diabetes, not for weight management) | Blocked (proxy): www.novocare.com, www.ozempic.com | https://www.novocare.com/ ‡ (Ozempic self-pay page URL not confirmed) |
| 5 | TrumpRx | Federal listing site | Blocked (proxy): trumprx.gov, www.trumprx.gov, www.whitehouse.gov | https://trumprx.gov/ ‡ (the site's existence is supported by White House release titles in search results; per-drug page URLs not confirmed) |
| 6 | Hims | Telehealth | Connects, then Cloudflare 403 bot check (Chromium and curl). Not worked around | https://www.hims.com/weight-loss † · https://www.hims.com/weight-loss/wegovy-pen † |
| 7 | Hers | Telehealth | Blocked (proxy): www.forhers.com | https://www.forhers.com/weight-loss ‡ · https://www.forhers.com/weight-loss/wegovy-pill † |
| 8 | Ro | Telehealth (already a partner record and review on our site) | Blocked (proxy): ro.co | https://ro.co/weight-loss/ ‡ (only Ro blog URLs came back in search; pricing page URL not confirmed) |
| 9 | Noom Med | Telehealth | Blocked (proxy): www.noom.com | https://www.noom.com/ ‡ (Noom Med pricing page URL not confirmed) |
| 10 | WeightWatchers Clinic | Telehealth | Blocked (proxy): www.weightwatchers.com | https://www.weightwatchers.com/us/clinic ‡ (URL from `products.json`, "sequence" record) |
| 11 | LifeMD | Telehealth | Blocked (proxy): lifemd.com, www.lifemd.com | https://lifemd.com/ ‡ |
| 12 | Henry Meds | Telehealth | Blocked (proxy): henrymeds.com, www.henrymeds.com | https://henrymeds.com/ ‡ |
| 13 | Mochi Health | Telehealth | Blocked (proxy): joinmochi.com | https://joinmochi.com/policies/faqs † (pricing appears in its FAQ per search) · https://joinmochi.com/ ‡ |
| 14 | Found | Telehealth (product record and review on our site) | Blocked (proxy): joinfound.com | https://joinfound.com/weight-loss/zepbound † · https://joinfound.com/ † |
| 15 | Sesame | Marketplace telehealth | Blocked (proxy): sesamecare.com | https://sesamecare.com/service/online-weight-loss-program † |
| 16 | Costco / Sesame | Costco member program run with Sesame | Blocked (proxy): www.costco.com, sesamecare.com | URL not confirmed; start at https://sesamecare.com/ ‡ |
| 17 | Calibrate | Telehealth (product record on our site) | Blocked (proxy): www.joincalibrate.com | https://www.joincalibrate.com/ ‡ (URL from `products.json`) |
| 18 | Ivim Health | Telehealth | Blocked (proxy): www.ivimhealth.com | https://www.ivimhealth.com/weightloss/ † |
| 19 | Fridays | Telehealth | Blocked (proxy): joinfridays.com | https://joinfridays.com/pricing † |
| 20 | Lemonaid | Telehealth | Blocked (proxy): www.lemonaidhealth.com | https://www.lemonaidhealth.com/services/weight-loss † · https://www.lemonaidhealth.com/drug/wegovy † · https://www.lemonaidhealth.com/drug/zepbound-vials † · https://www.lemonaidhealth.com/drug/compounded-semaglutide † |
| 21 | PlushCare | Telehealth (visit-based) | Blocked (proxy): plushcare.com | https://plushcare.com/wegovy-semaglutide-prescription † · https://plushcare.com/zepbound-tirzepatide-prescription † |
| 22 | K Health | Telehealth | Blocked (proxy): www.khealth.com | https://www.khealth.com/ ‡ |
| 23 | Amazon One Medical / Amazon Pharmacy | Telehealth visit + pharmacy | Blocked (proxy): health.amazon.com, pharmacy.amazon.com, www.onemedical.com, www.amazon.com | https://pharmacy.amazon.com/ † · https://health.amazon.com/onemedical/Request-treatment-prescription-Zepbound-Foundayo/dp/B0G21Y5R7M † |
| 24 | GoodRx for Weight Loss | Telehealth subscription + coupon prices | Blocked (proxy): www.goodrx.com, investors.goodrx.com | https://www.goodrx.com/glp-1-discounts † |

Added by me as "clearly major": **Foundayo on LillyDirect** (row 2). Medicare's own fact sheet names Foundayo beside Wegovy and Zepbound as the three covered products (verbatim above), and the site already has Foundayo articles, so a brand-name section without it would look incomplete.

## (a) Ranked additions: the 8 that would most improve credibility
Basis for the ranking: who sets the price (the manufacturer's own self-pay price is the benchmark every other figure is judged against), how well-known the name is, how cleanly the price compares, and whether the site already covers the provider. **No search-volume data was pulled** (no keyword tool was available in this session), so "brand recognition" below is my judgment and should be checked against demand data before it is quoted anywhere.

| Rank | Addition | Why | Price comparability | Price verified today |
|---|---|---|---|---|
| 1 | LillyDirect: Zepbound self-pay (and Foundayo) | The manufacturer's own cash price for the brand-name product. A tracker that lists brand-name Zepbound only at partner shelf prices ($1,249-$1,599 in `BRAND_SHELF`) and omits the manufacturer's price is the first thing a health reporter would question | Good, but dose-tiered and form-specific (vial, KwikPen and single-dose pen are different products; Medicare's fact sheet treats them differently) | None (blocked) |
| 2 | NovoCare Pharmacy: Wegovy injection and Wegovy tablets (Ozempic separately) | Same reason, for semaglutide | Good, but dose-tiered, with introductory offers that carry end dates | None (blocked) |
| 3 | Hims & Hers | Probably the best-known telehealth name in the category; sells both compounded and brand-name per search results | Hard: membership billed separately from medication | None (Cloudflare / blocked) |
| 4 | Ro | Equally well-known, and already a partner with a review on our site; its absence from the index is an inconsistency inside our own site | Hard: membership + medication split; the repo's August 2026 read needs replacing | None (blocked) |
| 5 | TrumpRx | The government listing is the most newsworthy price source of 2026 and reporters will look for it | Medium: appears to be a listing that points to manufacturer programs, so its rows may duplicate ranks 1 and 2; present it as a listing, not a seller, once read | None (blocked) |
| 6 | WeightWatchers Clinic | Household name; product record already on site (as "Sequence") | Hard: membership model, insurance-oriented | None (blocked) |
| 7 | Noom Med | Household name; product record already on site | Hard: program fee + medication | None (blocked) |
| 8 | Amazon (One Medical visit + Amazon Pharmacy) | Household name; a pharmacy price with a separate visit fee | Medium: visit fee is per visit, not monthly | None (blocked) |

Next tier if the operator wants more: GoodRx for Weight Loss, LifeMD, Henry Meds, Mochi Health, Found (already on site), Lemonaid. Lower priority: Calibrate, PlushCare, K Health, Sesame and Costco/Sesame, Ivim, Fridays.

Minimum set for the press release, in my view: ranks 1 and 2 (the two manufacturers) plus two of Hims & Hers, Ro and TrumpRx. Without the manufacturers the tracker's brand-name figures have no anchor.

## (b) Operator screenshots needed
All 24 rows in the candidate table. For the top 8, in order:
1. https://www.lilly.com/lillydirect/medicines/zepbound and https://www.lilly.com/lillydirect/foundayo
2. https://www.novocare.com/pharmacy/wegovy.html, https://www.novocare.com/obesity/products/wegovy.html, https://www.novocare.com/pharmacy/wegovy/offer.html, plus the Ozempic self-pay page reached from https://www.novocare.com/
3. https://www.hims.com/weight-loss, https://www.hims.com/weight-loss/wegovy-pen, https://www.forhers.com/weight-loss, https://www.forhers.com/weight-loss/wegovy-pill
4. https://ro.co/weight-loss/ (and whichever page shows the membership fee and the per-medication prices)
5. https://trumprx.gov/ (the Wegovy, Ozempic, Zepbound and Foundayo entries)
6. https://www.weightwatchers.com/us/clinic
7. https://www.noom.com/ (Noom Med pricing page)
8. https://pharmacy.amazon.com/ (Wegovy, Zepbound, Foundayo product pages) and https://health.amazon.com/onemedical/Request-treatment-prescription-Zepbound-Foundayo/dp/B0G21Y5R7M

What each screenshot must show to be usable as a row: the date, the URL bar, the product name and form (brand-name or compounded; injection, vial, pen or tablet), the price for each dose tier, what the price covers (first fill, refill window, prepay length), any membership or visit fee and its own billing cadence, any promotion banner with its end date, and the footnotes/terms block under the price.

## Leads, not verified (search-result summaries; do not publish, do not enter in the index)
These came from the search tool's own summaries of result pages on 2026-12-06. I did not open the pages. They are written without quotation marks because they are not verbatim reads. Use them only to know what to look for on the screenshots, and expect differences.

| Provider | What the search summary reported | Claimed origin |
|---|---|---|
| LillyDirect, Zepbound | Self-pay $299 (2.5 mg), $399 (5 mg), $449 (7.5 mg to 15 mg) per month, the top tier tied to refilling within 45 days; described as following a December 1, 2025 reduction | lilly.com LillyDirect page; trade press Dec 1, 2025 |
| LillyDirect, Foundayo | Self-pay from $149 to $299 by dose, $349 without a refill inside 45 days at the highest doses; two dose prices described as temporarily reduced through December 31, 2026 | lilly.com LillyDirect page |
| NovoCare, Wegovy tablets | $149 (1.5 mg), $199 (4 mg), $299 (9 mg and 25 mg) per month | novocare.com |
| NovoCare, Wegovy injection | Introductory $199 for the first two fills of the lowest doses through December 31, 2026; then $349 per month (0.25 mg to 2.4 mg) and $399 (7.2 mg) | novocare.com offer page |
| Novo list price | A list-price cut of up to 50% effective January 1, 2027 was reported | Noom blog (vendor blog, weakest source here); also noted as secondary in `ops/research/2026-11-16-weight-loss-trends.md` |
| TrumpRx | At its February 2026 launch: Wegovy tablets from $149, Wegovy injection from $199, Zepbound from $299 | White House releases and news coverage, February 2026 |
| Hims / Hers | Wegovy tablets from $149/mo and Wegovy pen from $199/mo, medication billed monthly with a membership required; membership $39 first month then $149/month | hims.com and forhers.com product pages |
| Ro | Membership $39 first month, then $149 per month on a monthly plan or $74 per month prepaid annually; medication separate, with brand-name prices matching the manufacturer tiers | ro.co blog pages |
| Mochi | Compounded semaglutide injection starting at $60, compounded tirzepatide starting at $90, membership up to $79/mo after a free first month | joinmochi.com FAQ |
| Found | Self-pay Zepbound $299 to $449/mo | joinfound.com |
| Fridays | Semaglutide starting at $149/mo in one listing | joinfridays.com |
| Lemonaid | Membership $49/month with medication billed separately | lemonaidhealth.com |
| GoodRx | $39 per month telemedicine subscription; brand-name cash prices via coupon | investors.goodrx.com release, goodrx.com |
| Amazon | One Medical care from $59 (cash); Zepbound KwikPen from $299 and Wegovy from $199 without insurance at Amazon Pharmacy | amazon pages |
| PlushCare | Initial visit $129 without insurance | plushcare.com |

One pattern in the leads worth the operator's attention before the press release, **if the screenshots confirm it**: several of the well-known telehealth brands appear to resell brand-name medication at the manufacturer's self-pay price and charge a separate membership, and those medication prices appear to be far below the $1,149-$1,799 brand-name figures in our `BRAND_SHELF`. A reporter comparing the two would ask why the tracker's brand-name prices are several times the manufacturer's own. This is a lead, not a finding.

## Competitor read
Not done. This brief is a data-sourcing task, not an article brief, and has no target query; the top-5 results for any query could not be opened from here in any case (google.com, bing.com and duckduckgo.com are refused by the proxy, as are the news and competitor hosts probed).

## Could not verify (left out)
- Every candidate's price, promotion banner, membership fee, dose tiers and plan terms (all 24 rows): hosts blocked.
- Whether TrumpRx currently lists Wegovy, Ozempic, Zepbound or Foundayo, at what prices, and whether it sells or only refers: host blocked.
- Whether Ozempic has a NovoCare self-pay price and its URL.
- Which candidates sell compounded medication today versus brand-name only (this has been changing through 2026): cannot be stated without the pages.
- Which candidates are insurance-only or insurance-first (the brief's examples: Calibrate, WeightWatchers Clinic, PlushCare, K Health): not determined.
- Search demand for each brand name: no keyword data pulled.
- The exact pricing-page URL for Ro, Noom Med, LifeMD, Henry Meds, K Health, Costco/Sesame, TrumpRx drug pages and NovoCare Ozempic (marked ‡).
- Manufacturer press releases as a labelled secondary source: investor.lilly.com, www.novonordisk-us.com, www.novonordisk.com, www.prnewswire.com, www.businesswire.com and www.globenewswire.com are all refused by the proxy, so no release was read and none is cited as a figure.
- The CMS FAQ answers on the BALANCE model (collapsed on the page, not captured).

## (c) Pitfalls of one table, and a recommended presentation
The index's two-cell shape (`semaglutide` / `tirzepatide`, or a single `plan`) was built for compounded rows. The candidates break it in six ways:

1. **Brand-name versus compounded.** They are different products. Compounded medicines are not FDA-approved; ranking a compounded price directly above a manufacturer's brand-name price in one sorted list invites the reading that they are the same thing cheaper. The index comment says "the order IS the editorial answer", which is exactly the problem if brand-name rows are sorted in.
2. **Derived ranges would move.** Article prose quotes ranges computed from the index (for example "$35-$199 a month for compounded semaglutide"). Adding brand-name rows to `PRICE_INDEX` would silently change those ranges or mislabel them. New rows need their own array, or a `kind` field that the range helpers filter on.
3. **Membership + medication split.** Several candidates appear to bill a membership and the medication separately, on different cadences (monthly membership, first-month discount, annual prepay). The honest unit is "medication $X + membership $Y = $Z all-in for that month", with both parts shown. A medication-only headline next to an all-inclusive compounded price is not a like-for-like comparison.
4. **Dose-based pricing.** Manufacturer self-pay prices appear to be tiered by dose, while most compounded rows are flat "at every dose". A "from" price is the starting dose. Show the full tier list (lowest and highest at minimum), and never write that a patient "will" move up a tier on a schedule: doses increase only under prescriber supervision.
5. **Conditional and expiring prices.** Introductory fills, refill-window conditions and offers with end dates. The index already has the right habit (`note`, `promoLabel` with `readOn`); apply the same to these rows and keep the end date in the provider's words.
6. **Insurance-gated programs are not prices.** The Medicare figure is the clearest case and is verified: "$50 per month" applies only to people who "have Medicare Part D drug coverage" and meet the clinical criteria, and it excludes "the single-dose Zepbound® pen and Zepbound® vials". The same goes for commercial copay cards and for telehealth programs that only work through insurance. These belong in a short context note, outside every price column.
7. **Different products behind one brand.** Zepbound vial, KwikPen and single-dose pen; Wegovy injection and Wegovy tablets; Ozempic (approved for type 2 diabetes) versus Wegovy. Name the product and formulation in every row.
8. **Listing sites versus sellers.** TrumpRx and GoodRx may show a price that is fulfilled by someone else. A row for them risks double-counting the manufacturer's price. Label the row as a listing and say who fills it.

Recommended presentation (for Sloane and the operator to decide; no code written):
- **Section 1, "Compounded GLP-1 prices"**: today's 12 rows, unchanged, with the existing not-FDA-approved wording. Any big-name telehealth brand that sells compounded medication gets a row here, with membership shown as a separate figure and an all-in sum in the note.
- **Section 2, "Brand-name, self-pay (FDA-approved products)"**: one row per product and form (Zepbound vial, Zepbound KwikPen, Wegovy injection, Wegovy tablets, Foundayo tablets, Ozempic), manufacturer's own price first, then where else that product is sold and at what medication price plus what fee. Columns: product and form · seller · price by dose (lowest tier / highest tier) · conditions (first fills, refill window, end date) · care or membership fee · date read. The existing `BRAND_SHELF` figures move here and sit beside the manufacturer's price rather than standing alone.
- **Section 3, "Not a cash price"**: Medicare GLP-1 Bridge and any insurance-only program, as text with the source link, no row.
- A `partner: true/false` marker on every row, and one sentence stating that non-partner rows are listed without a link that pays us. That sentence is what makes the expansion credible; it should be true in the code (no `ProviderCta` on non-partner rows).
- Change-log entries for the new rows should use the existing "Added to the tracker" pattern with `from: null`, so the press release cannot be read as claiming we tracked those prices earlier than the first screenshot date.
- Press-release wording: say how many providers were read on which date and how (our capture or operator screenshot). Today's state is 0 of 24 candidates read.

## Safety and wording notes
- Compounded semaglutide and tirzepatide are not FDA-approved; say so in Section 1 and wherever a compounded row sits near a brand-name row.
- Tirzepatide is a dual GIP/GLP-1 receptor agonist. Orforglipron (Foundayo) and semaglutide are GLP-1 receptor agonists. Do not call Zepbound "a GLP-1" without the GIP part in explanatory text.
- Approval claims name the product and formulation: Wegovy injection, Wegovy tablets, Zepbound injection, Foundayo tablets. Ozempic is not approved for weight management; if it gets a row, the row says what it is approved for.
- Dose tiers are prices, not a titration schedule. No sentence should imply when a reader moves to a higher (more expensive) dose.
- Medicare wording: use "$50 copayment ... for a one-month supply" with the eligibility conditions; do not write "Medicare covers Zepbound" without "KwikPen only".
- No Trustpilot data in any new row (house rule 4). Ro's review file still holds Trustpilot-sourced fields; nothing from it should flow into a tracker row.
- Provider fairness: non-partner rows get the same neutral treatment as partner rows. A high membership fee is reported as a figure, without comment.
- Nothing in the tracker is medical advice; the brand-name section makes that easier to mistake, so the disclaimer should sit on it too.

## Blocked hosts (for the operator to allow)
Refused by the network proxy (403 on CONNECT): www.lilly.com, lilly.com, lillydirect.lilly.com, zepbound.lilly.com, foundayo.lilly.com, investor.lilly.com, www.novocare.com, novocare.com, www.wegovy.com, www.ozempic.com, www.novonordisk-us.com, www.novonordisk.com, trumprx.gov, www.trumprx.gov, www.whitehouse.gov, www.hhs.gov, www.forhers.com, news.hims.com, investors.hims.com, ro.co, www.noom.com, www.weightwatchers.com, lifemd.com, www.lifemd.com, henrymeds.com, www.henrymeds.com, joinmochi.com, www.joinmochi.com, joinfound.com, www.joinfound.com, sesamecare.com, www.sesamecare.com, www.joincalibrate.com, joincalibrate.com, www.ivimhealth.com, ivimhealth.com, joinfridays.com, www.joinfridays.com, www.lemonaidhealth.com, lemonaidhealth.com, plushcare.com, www.plushcare.com, www.khealth.com, khealth.com, www.costco.com, health.amazon.com, pharmacy.amazon.com, www.onemedical.com, www.amazon.com, www.goodrx.com, investors.goodrx.com, www.prnewswire.com, www.businesswire.com, www.globenewswire.com, web.archive.org, www.google.com, www.bing.com, duckduckgo.com.

Connects but refuses automated browsers (Cloudflare, HTTP 403): www.hims.com.

Reachable and used: www.medicare.gov, www.cms.gov.

## Hand-off
Status: ready, for Sloane. Nothing in this file is enough to add a row. The next step is the operator's: screenshots of the top-8 URLs in section (b), or the Lilly, NovoCare, TrumpRx, Hims/Hers and Ro hosts allowed in the network policy so the pages can be captured from here.
