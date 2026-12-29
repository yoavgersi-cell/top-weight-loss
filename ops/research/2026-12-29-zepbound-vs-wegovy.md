# zepbound-vs-wegovy — research
Date: 2026-12-29 · Author: Atlas · Status: ready · Hand-off: Sloane
Brief: "Zepbound vs Wegovy: cost and coverage" (operator brief, 2026-12-29). Existing page = 193 Bing impressions / 0 clicks (0% CTR).

---

## Question and scope
Build a verified evidence file for a weight-loss article **"Zepbound vs Wegovy: cost and coverage"**. Lead with OUR proprietary data (the GLP-1 Price Index). Add FDA-label indications/dosing/boxed warning, head-to-head trial efficacy (SURMOUNT / STEP / SURMOUNT-5), manufacturer list prices, and the Medicare / commercial-coverage posture — every external fact from a dated, linked primary source. Evidence file only; no site edits, no publishing.

**Naming discipline that must survive into the article (house rules §2):**
- **Zepbound = brand tirzepatide (Eli Lilly).** **Wegovy = brand semaglutide (Novo Nordisk).** Both FDA-approved.
- **Compounded** tirzepatide / semaglutide in our Price Index are **NOT Zepbound or Wegovy and are not FDA-approved.** Never let a compounded cash price read as a Zepbound/Wegovy price. Our index's cheap figures are compounded; the brand self-pay figures are a separate (four-figure) tier.

---

## Verified facts

### A. Our data — GLP-1 Price Index (`src/lib/price-index.ts`)
Index verification pass: `PRICE_INDEX_VERIFIED = 2026-11-18`; latest single-row read Dec 24, 2026. Each figure below is "per Treatments Hub GLP-1 Price Index, verified <readOn>". **All per-provider molecule prices in our index are COMPOUNDED (not FDA-approved); the Brand shelf (A3) is the branded tier.**

#### A1. Compounded SEMAGLUTIDE (brand equivalent = Wegovy), headline monthly cash price
| Provider | Price | Basis / note | readOn | Confidence |
|---|---|---|---|---|
| welludr (wellmedr) | **$35** | "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!" promo, same price at every dose | 2026-12-23 | verbatim |
| embody | $49 | 12-month/promo entry rate; month-to-month $79 | 2026-12-24 | verbatim |
| collective | $59 | + $199/yr membership after 21-day trial | 2026-12-09 | verbatim |
| snag | $69 | Winter Sale promo | 2026-12-10 | verbatim |
| fridays | from $69 | "forever" rate on active 12-mo subscription | 2026-12-24 | verbatim |
| directmeds | $69 | holiday promo; **row under review (conflicting pages)** | 2026-12-09 | verbatim |
| altrx | from $89 | starting price, flat at every dose | 2026-12-09 | verbatim |
| arbor | from $89 | same-day approval | 2026-12-10 | verbatim |
| bmimd | from $89 | 12-mo plan; month-to-month $119 | 2026-12-24 | verbatim |
| trimrx | from $89 | 12-mo prepay ($1,068 upfront); month-to-month $179 | 2026-12-24 | verbatim |
| bodybuildinghealth | from $90 | 12-mo tier; 1-mo $119 | 2026-12-10 | verbatim |
| eden | $99 | flat every month & every dose, no promo | 2026-12-09 | verbatim |
| sprout | from $99 | 12-mo ($1,188 upfront); month-to-month $149 | 2026-12-24 | verbatim |
| found | from $99 | $99 if visits billed to insurance, $169 cash; med included | 2026-12-10 | verbatim |
| skinnyrx | from $123 | "all doses $123/mo forever" | 2026-12-10 | verbatim |
| shed | from $129 | per 28-day supply (~$119/mo on 2-mo plan); category page still $199 | 2026-12-24 | verbatim |
| medvi | $199 | ongoing price ($99 first-month promo) | 2026-12-24 | verbatim |
| healthrx | $199 | month-to-month; 12-mo agreement $169.08 | 2026-12-24 | verbatim |
| pentides | from $199 | **per 4-week (28-day) supply, not calendar month** | 2026-12-19 | verbatim |

#### A2. Compounded TIRZEPATIDE (brand equivalent = Zepbound), headline monthly cash price
| Provider | Price | Basis / note | readOn | Confidence |
|---|---|---|---|---|
| welludr (wellmedr) | **$65** | same promo, same price at every dose | 2026-12-23 | verbatim |
| collective | $69 | + $199/yr membership | 2026-12-09 | verbatim |
| directmeds | $69 | holiday promo; **row under review** | 2026-12-09 | verbatim |
| bodybuildinghealth | from $95 | 12-mo tier; 1-mo $139 | 2026-12-10 | verbatim |
| embody | $99 | 12-mo/promo entry; month-to-month $129 | 2026-12-24 | verbatim |
| bmimd | from $109 | 12-mo plan; month-to-month $139 | 2026-12-24 | verbatim |
| arbor | from $119 | same-day approval | 2026-12-10 | verbatim |
| snag | $119 | Winter Sale promo | 2026-12-10 | verbatim |
| eden | $129 | flat every month & every dose | 2026-12-09 | verbatim |
| fridays | from $129 | annual-plan "forever" rate | 2026-12-10 | verbatim |
| skinnyrx | from $133 | "all doses forever" | 2026-12-10 | verbatim |
| trimrx | from $147 | 12-mo prepay ($1,764 upfront); month-to-month $239 | 2026-12-24 | verbatim |
| altrx | from $149 | starting price | 2026-12-09 | verbatim |
| sprout | from $149 | 12-mo ($1,788 upfront); month-to-month $199 | 2026-12-24 | verbatim |
| shed | from $149 | per 28-day supply (~$139/mo on 2-mo plan); category page still $299 | 2026-12-24 | verbatim |
| medvi | from $166 | behind sign-up, conflicting ($166–$299); held at Dec 9 read | 2026-12-09 | verbatim |
| found | from $169 | $169 insurance-billed / $219 cash; med included | 2026-12-10 | verbatim |
| pentides | from $279 | **per 4-week (28-day) supply, not calendar month** | 2026-12-19 | verbatim |
| healthrx | $299 | month-to-month; 12-mo agreement $254.08 | 2026-12-24 | verbatim |

#### A3. Brand self-pay "shelf" (`BRAND_SHELF`, `figures` set, readOn 2026-12-09) — provider-published self-pay prices for the FDA-approved brand products
| Brand (molecule) | Verified provider figures | Range used | Confidence |
|---|---|---|---|
| **Zepbound** (tirzepatide) | altRx $1,249 · Luvo $1,399 · welludr $1,599 | $1,249–$1,599/mo | verbatim |
| **Wegovy** (semaglutide) | altRx $1,579 (only figure in verified `figures` set) | $1,579/mo | verbatim |
| Ozempic (semaglutide, for context) | Luvo $1,299 · welludr $1,399 | $1,299–$1,399/mo | verbatim |

Note: the repo's legacy `soldAt` string lists Wegovy "altRx $1,579 · Sprout $1,799", but **Sprout $1,799 is deliberately excluded** from the verified `figures` set (no dated read on record — code comment, `price-index.ts` lines ~824-827). Use **$1,579 only** as the verified Wegovy brand self-pay number. `MANUFACTURER_DIRECT` (LillyDirect / NovoCare self-pay) is flagged **`pending: true`** in the repo — not yet verified first-hand.

### B. FDA labels (DailyMed) — read 2026-12-29
| Fact | Exact figure / quote | Source | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Zepbound boxed warning | "WARNING: RISK OF THYROID C-CELL TUMORS" — "In rats, tirzepatide causes dose-dependent and treatment-duration-dependent thyroid C-cell tumors… at clinically relevant exposures." Contraindicated with personal/family history of MTC or MEN 2. | [DailyMed Zepbound](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b) | Revised 12/2026 (updated Dec 17, 2026) | 2026-12-29 | verbatim |
| Zepbound indications | (1) reduce excess body weight & maintain weight reduction long term in adults with obesity, or overweight + ≥1 weight-related comorbidity; (2) **moderate to severe obstructive sleep apnea (OSA) in adults with obesity** — both "in combination with a reduced-calorie diet and increased physical activity." | DailyMed Zepbound | Revised 12/2026 | 2026-12-29 | verbatim |
| Zepbound dosing ladder | Start 2.5 mg SC once weekly → after ≥4 wk, 5 mg weekly → increase in 2.5 mg increments, ≥4 wk per dose. **Max 15 mg once weekly.** For OSA the recommended dosages are 10 mg, 12.5 mg, 15 mg. | DailyMed Zepbound | Revised 12/2026 | 2026-12-29 | verbatim |
| Zepbound contraindications | Personal/family history of MTC or MEN 2; known serious hypersensitivity to tirzepatide or excipients. | DailyMed Zepbound | Revised 12/2026 | 2026-12-29 | verbatim |
| Wegovy boxed warning | "WARNING: RISK OF THYROID C-CELL TUMORS" — semaglutide causes "dose-dependent and treatment-duration-dependent thyroid C-cell tumors" in rodents; "Whether [it] occurs in humans is unknown." Contraindicated with personal/family history of MTC or MEN 2. | [DailyMed Wegovy](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b) | Revised 12/2026 (updated Dec 24, 2026) | 2026-12-29 | verbatim |
| Wegovy **injection** indications | (1) reduce major adverse CV events in adults with established CV disease + obesity or overweight; (2) reduce excess body weight & maintain long term in adults AND pediatric patients ≥12 with obesity (and adults with overweight + ≥1 comorbidity); (3) **noncirrhotic MASH with moderate-to-advanced liver fibrosis (F2–F3) in adults — accelerated approval.** | DailyMed Wegovy | Revised 12/2026 | 2026-12-29 | verbatim |
| Wegovy **tablet** indications | CV risk reduction and weight reduction in **adults only**; **no MASH indication, no pediatric.** | DailyMed Wegovy | Revised 12/2026 | 2026-12-29 | verbatim |
| Wegovy injection dosing ladder | 0.25 mg (wk 1–4) → 0.5 (5–8) → 1 (9–12) → 1.7 (13–16) → **2.4 mg maintenance (wk 17+)**. For weight reduction may raise to **max 7.2 mg** after ≥4 wk on 2.4 mg if clinically indicated. | DailyMed Wegovy | Revised 12/2026 | 2026-12-29 | verbatim |
| Wegovy tablet dosing ladder | 1.5 mg (days 1–30) → 4 (31–60) → 9 (61–90) → **25 mg maintenance (day 91+)**, once daily. | DailyMed Wegovy | Revised 12/2026 | 2026-12-29 | verbatim |
| Zepbound OSA approval (confirmatory) | "Zepbound (tirzepatide)" approved for "the treatment of moderate to severe obstructive sleep apnea (OSA)… in adults with obesity." | [FDA press release](https://www.fda.gov/news-events/press-announcements/fda-approves-first-medication-obstructive-sleep-apnea) | Dec 20, 2024 | 2026-12-29 | verbatim |

### C. Head-to-head efficacy (trial figures) — reused from repo, originally NEJM/PubMed
Reused from `src/data/glp1-weight-loss-results.ts` and `glp1-weight-loss-medications-guide.ts` (repo-verified Nov 5, 2026). Figures stated with population + time point per house rules §2.
| Trial | Drug / dose | Population | Time point | Result | Source | Confidence |
|---|---|---|---|---|---|---|
| **SURMOUNT-1** (NEJM 2022) | Tirzepatide 5 / 10 / 15 mg weekly | 2,539 adults, obesity/overweight, no diabetes | 72 weeks | **15.0%, 19.5%, 20.9%** vs 3.1% placebo (treatment-regimen estimand) | [PubMed 35658024](https://pubmed.ncbi.nlm.nih.gov/35658024/) | verbatim (reused) |
| **STEP 1** (NEJM 2021) | Semaglutide 2.4 mg weekly | 1,961 adults, obesity/overweight, no diabetes | 68 weeks | **14.9%** vs 2.4% placebo | [PubMed 33567185](https://pubmed.ncbi.nlm.nih.gov/33567185/) | verbatim (reused) |
| **SURMOUNT-5** (NEJM 2025) — only direct head-to-head | Tirzepatide vs semaglutide, highest tolerated dose, open label | 751 adults, obesity, no diabetes | 72 weeks | **20.2% (tirzepatide) vs 13.7% (semaglutide)** | [NEJM 10.1056/NEJMoa2416394](https://www.nejm.org/doi/full/10.1056/NEJMoa2416394) | verbatim (reused) |
| STEP 2 (Lancet 2021) | Semaglutide 2.4 mg | 1,210 adults, type 2 diabetes | 68 weeks | 9.6% vs 3.4% placebo | [PubMed 33667417](https://pubmed.ncbi.nlm.nih.gov/33667417/) | verbatim (reused) |
| SURMOUNT-2 (Lancet 2023) | Tirzepatide 10 / 15 mg | 938 adults, type 2 diabetes | 72 weeks | 12.8%, 14.7% vs 3.2% placebo | [PubMed 37385275](https://pubmed.ncbi.nlm.nih.gov/37385275/) | verbatim (reused) |

Caveat to carry into prose: SURMOUNT-5 was **open-label and funded by tirzepatide's maker (Lilly)** — strong but not definitive. SURMOUNT-1 figures are the treatment-regimen estimand (counts everyone randomized); the "completers" figure often quoted is up to 22.5% at 15 mg.

### D. Coverage / Medicare — primary sources (read 2026-12-29)
| Fact | Exact quote / figure | Source | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Medicare GLP-1 Bridge exists | "Starting July 1, 2026, Medicare will begin a short-term demonstration, called the Medicare GLP-1 Bridge"; runs July 1, 2026 – Dec 31, 2027; operates "outside of the Medicare Part D benefit's coverage and payment flow." | [CMS GLP-1 Bridge](https://www.cms.gov/medicare/coverage/prescription-drug-coverage/medicare-glp-1-bridge) | Last modified 07/13/2026 | 2026-12-29 | verbatim |
| Bridge copay | "Eligible beneficiaries will have a $50 copay"; Part D deductible does not apply; no part counts toward TrOOP; no low-income subsidy. | CMS GLP-1 Bridge | 07/13/2026 | 2026-12-29 | verbatim |
| Bridge cost framing (press) | "$50 per month beginning July 1, 2026" / "$50 for a monthly supply." | [CMS press release](https://www.cms.gov/newsroom/press-releases/coming-soon-cms-provide-50-monthly-access-glp-1-medications-medicare-beneficiaries) | May 6, 2026 | 2026-12-29 | verbatim |
| **Why the Bridge is needed (the exclusion, inferred from the primary doc)** | The Bridge is set up as a demonstration *outside* Part D precisely because Part D does not pay for GLP-1s used for weight loss — CMS relies on demonstration authority (SSA §402(a)(1)(A) as applied by §1860D-42(b)), not on normal Part D coverage. | CMS GLP-1 Bridge | 07/13/2026 | 2026-12-29 | derived (see "Could not verify" for the exact statute text) |

---

## Numbers for tables (arithmetic shown)

**Compounded cash-price ranges (our index, ongoing/headline figures; promo & per-28-day flagged):**
- Compounded **semaglutide**: **$35 → $199/mo** (low = welludr $35 promo; high = healthrx/medvi $199; pentides $199 is per-28-day).
- Compounded **tirzepatide**: **$65 → $299/mo** (low = welludr $65 promo; high = healthrx $299; pentides $279 per-28-day).

**Brand vs compounded multiples (verified brand self-pay ÷ lowest/representative compounded):**
- Wegovy brand $1,579 ÷ welludr compounded sema $35 = **45.1×** (1,579 / 35 = 45.11).
- Wegovy brand $1,579 ÷ eden flat compounded sema $99 = **15.9×** (1,579 / 99 = 15.95).
- Zepbound brand low $1,249 ÷ welludr compounded tirz $65 = **19.2×** (1,249 / 65 = 19.22).
- Zepbound brand high $1,599 ÷ welludr compounded tirz $65 = **24.6×** (1,599 / 65 = 24.60).
- Zepbound brand low $1,249 ÷ eden compounded tirz $129 = **9.7×** (1,249 / 129 = 9.68).

**Membership-adjusted (collective, so the note is honest):** $199/yr ÷ 12 = **$16.58/mo**; so collective effective ≈ sema $59 + $16.58 = **$75.58/mo**, tirz $69 + $16.58 = **$85.58/mo**.

**Annual at a flat rate (eden, for a clean brand-vs-compounded year):**
- Eden sema $99 × 12 = **$1,188/yr**; Wegovy brand $1,579 × 12 = **$18,948/yr** → difference **$17,760/yr**.
- Eden tirz $129 × 12 = **$1,548/yr**; Zepbound brand $1,249 × 12 = **$14,988/yr** → difference **$13,440/yr**.

(All brand figures are provider self-pay shelf prices read 2026-12-09, not manufacturer list or LillyDirect/NovoCare self-pay — see "Could not verify".)

---

## Competitor read (top 5 for "zepbound vs wegovy cost")
1. **SingleCare — "Zepbound vs. Wegovy cost"** (singlecare.com/blog/zepbound-vs-wegovy-cost). Covers: cash prices, SingleCare coupon prices, savings cards, PA. Gets wrong/weak: numbers drift between its own pages (Wegovy "$1,807" vs "$1,840"; Zepbound 28-day "$907"); coupon-card focused, no dated first-hand provider reads; no compounded tier. **Our edge:** dated, provider-published compounded prices across 19 providers + a verified brand shelf, with read dates on every figure.
2. **Noom — "Wegovy vs Zepbound cost with and without insurance"** (noom.com/blog). Covers: list price, NovoCare/LillyDirect self-pay, insurance. Weak: vendor blog promoting Noom's own program; prices undated and inconsistent ("2027" titles on 2025/2026 data); no primary citations. **Our edge:** primary FDA-label + CMS sources, and our own price dataset instead of a sales funnel.
3. **GoodRx — "Zepbound vs. Wegovy"** (goodrx.com/conditions/weight-loss). Covers: GoodRx discount prices, efficacy summary, side effects. Weak: price = GoodRx's own coupon network only; no compounded telehealth market; efficacy stated loosely. **Our edge:** head-to-head SURMOUNT-5 with exact % + time point + the open-label/funding caveat, plus the compounded market GoodRx ignores.
4. **Ro — "Zepbound vs. Wegovy"** (ro.co/weight-loss). Covers: clinical difference, mechanism, cost. Weak: telehealth provider promoting its own service; coverage section thin; no multi-provider price comparison. **Our edge:** provider-neutral index of 19 providers with affiliate-independent methodology.
5. **WeightWatchers / Healthline / AOL blogs** (weightwatchers.com, healthline.com). Covers: general comparison, efficacy, "which is better." Weak: editorial/affiliate, no dated price table, no compounded tier, no proprietary data. **Our edge:** we ARE the dataset — dated, reproducible, cited; plus the Medicare Bridge (most competitor pages miss the July 2026 demonstration and the Part-D-exclusion framing).

**Overall gap:** every top result quotes a single "cash price" number and a savings-card figure, none shows (a) a dated multi-provider compounded market, (b) the Part D statutory position behind the new GLP-1 Bridge, or (c) exact head-to-head trial numbers with their caveats. Lead with OUR price table + the brand multiple, keep the compounded/brand line scrupulously clear, and own the coverage section.

---

## Could not verify (left out)
- **Manufacturer LIST prices** (Zepbound ~$1,086/mo pen; Wegovy ~$1,349/mo). Only found via secondary search summaries; the primary manufacturer pages are network-blocked (lilly.com, novocare.com). **Leave the specific list-price numbers out, or label clearly as "manufacturer-reported, not independently verified here," until a host is allowed.** Use the verified brand self-pay shelf (A3) for concrete brand figures.
- **LillyDirect / NovoCare self-pay prices** (reported: Zepbound vials $299/$399/$449; Wegovy injection $349, intro $199; Wegovy pill $149–$299). Secondary only — primary pages blocked. Repo `MANUFACTURER_DIRECT` is `pending: true`; do not publish these numbers as verified.
- **Exact Medicare statutory-exclusion text** (SSA §1860D-2(e)(2) / §1927(d)(2)(A), "agents when used for anorexia, weight loss, or weight gain"). The statute hosts (ssa.gov, govinfo.gov) and the KFF explainer (kff.org) are blocked. The CMS GLP-1 Bridge page confirms the policy *effect* (GLP-1 weight-loss use runs outside Part D via a demonstration) but does not quote the exclusion. State the effect, not a fabricated statute quote, until a host is allowed.
- **SURMOUNT-OSA trial %** (the clinical basis for the OSA indication) — not in the repo; not pulled this pass. The OSA *indication* itself is label-verified (B).

---

## Safety and wording notes (publishes WITHOUT a medical byline — flag clinical lines)
- **Compounded ≠ brand, every time.** Any compounded tirzepatide/semaglutide price must carry "compounded, not FDA-approved" and must not be presented as a Zepbound/Wegovy price. This is the single biggest accuracy risk on this page.
- **Trial figures need population + time point and must not become a timeline.** "20.2% vs 13.7% at 72 weeks, SURMOUNT-5, open-label, n=751." "14.9% at 68 weeks, STEP 1." Never "you will lose X%" or "by week N."
- **SURMOUNT-5 caveat is mandatory:** open-label, Lilly-funded; strong but not definitive. Would need physician sign-off if a byline is added.
- **Dosing ladders are label facts, not advice.** If the article states mg ladders (Zepbound max 15 mg; Wegovy injection 2.4 mg maint, max 7.2 mg; tablet 25 mg), add "doses increase only under prescriber supervision." A clinician must confirm any line that reads as dosing guidance before a byline.
- **Boxed warning** (thyroid C-cell / MTC / MEN 2) and contraindications should appear for both drugs; these are verbatim-label and safe to state without a byline, but flag for review if reworded.
- **Pentides and SHED prices are per 28-day supply, not calendar month** — relabel if used; `directmeds` and `medvi`-tirz rows are under review/conflicting, so caveat or omit.
- **No list-price number asserted as fact** (see Could not verify). **No Trustpilot** anywhere (house rules §4).

## Internal-link candidates
1. `/weight-loss/glp1-weight-loss-statistics` — the GLP-1 Price Index & statistics (brand-vs-compounded table lives here).
2. `/cheapest-glp1` — price-first switcher, direct intent match for the cost angle.
3. `/glp1-cost-calculator` — lets the reader compute their own annual cost from the index.
4. Provider reviews for the cheapest/flat options named in the price table: `/weight-loss/reviews/wellmedr`, `/weight-loss/reviews/collective`, `/weight-loss/reviews/eden`. (Secondary: `/glp1-price-changes` for the dated change log, and `/weight-loss/articles/compounded-semaglutide-vs-brand-name` for the compounded/brand distinction.)

## Suggested H2 outline (targets "zepbound vs wegovy cost" intent)
1. **Zepbound vs Wegovy: the short answer on cost** (brand self-pay $1,249–$1,599 vs $1,579; both four figures without coverage; compounded telehealth is a separate, far cheaper, not-FDA-approved tier).
2. **What each drug is, and what it's approved for** (tirzepatide vs semaglutide; Zepbound = weight + OSA; Wegovy = weight + CV risk + MASH; pediatric/tablet differences).
3. **Do they work differently? The head-to-head data** (SURMOUNT-5 20.2% vs 13.7% at 72 wk, with the open-label/funding caveat; STEP 1 / SURMOUNT-1 context).
4. **Brand cost without insurance** (verified self-pay shelf; manufacturer list/self-pay flagged as reported-not-verified).
5. **The cheaper route people actually use: compounded tirzepatide and semaglutide** (our dated price index; $35–$199 sema, $65–$299 tirz; "not FDA-approved"; per-28-day & promo caveats).
6. **Insurance and coverage: will my plan pay?** (commercial PA posture; employers trimming 2027 coverage — link `/weight-loss/...glp1-coverage-2027`).
7. **Medicare and the $50 GLP-1 Bridge** (Part D does not cover weight-loss use; the July 2026–Dec 2027 demonstration; covered for other indications like CV/OSA/diabetes).
8. **Which costs less for you — a decision table** (brand vs compounded vs coverage scenarios; link cost calculator).
9. **Safety both share** (boxed warning, contraindications).

## Blocked hosts (name for operator to allow)
- `lilly.com` (LillyDirect — Zepbound self-pay & list price) — ENOTFOUND
- `www.novocare.com` (NovoCare — Wegovy self-pay & price guide PDF) — ENOTFOUND
- `www.ssa.gov` (Social Security Act §1860D-2 statutory text) — ENOTFOUND
- `www.govinfo.gov` (US Code 42 USC 1395w-102) — ENOTFOUND
- `www.kff.org` (KFF Medicare/Balance-Model explainer) — ENOTFOUND

Fetchable and used this pass: `dailymed.nlm.nih.gov`, `fda.gov`, `cms.gov`.
