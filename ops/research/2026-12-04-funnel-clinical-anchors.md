# funnel-clinical-anchors — research

Date: 2026-12-04 · Author: Atlas · Status: ready · Brief: operator request (welludr + embody funnel walkthroughs)
Hand-off to: Sloane

## Question and scope
One dated evidence file giving the external CLINICAL and REGULATORY anchors needed to fact-check,
honestly and neutrally, the welludr (wellmedr.com) and embody (joinem.co) weight-loss funnels. We are
DESCRIBING what each funnel shows and setting marketing claims beside clinical context — not accusing
any provider or giving legal conclusions. Funnel claim strings come from the operator's first-hand
observation files (dated 2026-12-04); this file supplies only the outside anchors. Funnels were NOT
re-fetched (gated).

Funnel observation sources (first-hand, operator, 2026-12-04):
- /tmp/claude-0/-home-user-top-weight-loss/4a32294e-162f-523e-a384-3c3ef37eaab2/scratchpad/2026-12-04-welludr-funnel-observations.md
- /tmp/claude-0/-home-user-top-weight-loss/4a32294e-162f-523e-a384-3c3ef37eaab2/scratchpad/2026-12-04-embody-funnel-observations.md

## Verified facts

| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| CDC adult BMI categories | "Healthy Weight: 18.5 to less than 25"; "Overweight: 25 to less than 30"; "Obesity: 30 or greater"; "Class 1 Obesity: 30 to less than 35"; "Class 2 Obesity: 35 to less than 40"; "Class 3 Obesity (Severe Obesity): 40 or greater" | [CDC, Adult BMI Categories](https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html) | Mar 19, 2024 | 2026-12-04 | verbatim |
| Semaglutide 2.4 mg mean weight loss (STEP 1) | "The mean change in body weight from baseline to week 68 was −14.9% in the semaglutide group" vs −2.4% placebo; treatment difference −12.4 pp (95% CI −13.4 to −11.5; P<0.001) | [Wilding et al., NEJM 2021, PMID 33567185](https://pubmed.ncbi.nlm.nih.gov/33567185/) (via NCBI BioC) | 2021 (NEJM) | 2026-12-04 | verbatim |
| STEP 1 duration / n / population | 68 weeks; n=1,961; adults with overweight or obesity (BMI ≥30, or ≥27 with ≥1 weight-related condition), without diabetes; randomized 2:1, plus lifestyle intervention | same as above | 2021 | 2026-12-04 | verbatim |
| Tirzepatide mean weight loss (SURMOUNT-1), treatment-regimen estimand | 5 mg −15.0%, 10 mg −19.5%, 15 mg −20.9% vs placebo −3.1%, at week 72 | [Jastreboff et al., NEJM 2022, PMID 35658024](https://pubmed.ncbi.nlm.nih.gov/35658024/) (via NCBI BioC) | 2022 (NEJM) | 2026-12-04 | verbatim |
| SURMOUNT-1 duration / n / population | 72 weeks (incl. 20-week dose escalation); n=2,539; adults with obesity (BMI ≥30, or ≥27 with ≥1 weight-related complication), excluding diabetes; randomized 1:1:1:1 | same as above | 2022 | 2026-12-04 | verbatim |
| Tirzepatide 15 mg on-treatment / efficacy-estimand figure | "up to 22.5% at 72 weeks" (tirzepatide 15 mg) — the estimand counting people who stayed on treatment, the figure often quoted | repo: `src/app/(main)/glp1-weight-loss-statistics/page.tsx:63,357`; `src/data/glp1-weight-loss-results.ts:79` (originally NEJM SURMOUNT-1 + supplement, checked Nov 5, 2026) | 2022 | 2026-12-04 | secondary (repo-reused; NOT re-verified from NEJM supplement this round) |
| CDC safe/typical rate of loss | "People who lose weight at a gradual, steady pace—about 1 to 2 pounds a week" are more likely to keep it off than those who lose faster | [CDC, Steps for Losing Weight](https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html) | Jan 17, 2025 | 2026-12-04 | verbatim |
| NIDDK — health benefit threshold & medication context | "Weight loss of 5% to 10% of your starting body weight may help improve your health"; "Most weight loss takes place within the first 6 months"; after 1 yr, adults on meds + lifestyle "lose 3% to 12% more of their starting body weight" than lifestyle alone | [NIDDK, Prescription Medications to Treat Overweight & Obesity](https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity) | Last reviewed Jun 2024 | 2026-12-04 | verbatim |
| Entity — welludr legal entity | Pages branded "welludr."; domain www.wellmedr.com; Terms name legal entity "wellmedr LLC" at 7901 4th Street North, Suite 300, St. Petersburg, FL 33702; spellings "wellmed"/"wellmedoc"/"welludr.com" also appear; site does not explain the name change | repo: `src/data/articles.ts:2098`, `src/data/glp1-providers-same-company.ts:54` → [welludr Terms](https://www.wellmedr.com/pages/terms-conditions) | read Nov 29, 2026 | 2026-12-04 | secondary (repo-reused, from provider Terms) |
| Entity — welludr = wellmedr = wellmedoc (same operation) | SMS consent names "WellMedr"; fine print + checkout logo read "Wellmedoc"/"wellmedoc."; brand shown is "welludr."; all on domain wellmedr.com | first-hand funnel observation file, 2026-12-04 (welludr obs. lines 52–56) | 2026-12-04 | 2026-12-04 | verbatim (first-hand) |
| Entity — embody legal operator | "from Embody, operated by Modern Metabolic Medicine, Inc." (consent text); Modern Metabolic Medicine, Inc. of Wilmington, Delaware; medical treatment via OpenLoop Health | first-hand funnel obs. 2026-12-04 (embody obs. line 30) + repo `src/data/articles.ts:1777`, `src/data/glp1-providers-same-company.ts:53` → [embody Terms](https://joinem.co/pages/terms-conditions) | consent text 2026-12-04; Terms read Nov 29, 2026 | 2026-12-04 | verbatim (first-hand) + secondary (Terms) |
| Compounded products are not FDA-approved | Compounded drugs are not FDA-approved; FDA does not verify their safety, effectiveness or quality before marketing | [FDA, Human Drug Compounding](https://www.fda.gov/drugs/guidance-compliance-regulatory-information/human-drug-compounding) (repo-reused: `glp1-weight-loss-results.ts:31`) | FDA page | 2026-12-04 | secondary (repo-reused) |

Both funnels recommend COMPOUNDED semaglutide/tirzepatide ("RX Only", compounded vials). The STEP and
SURMOUNT trials studied the BRANDED drugs (Wegovy semaglutide 2.4 mg; Zepbound tirzepatide). There are
no efficacy trials of these providers' compounded formulations themselves — any trial % cited is the
branded-drug evidence, not the compounded product. (house-rules §2.)

## Numbers for tables (arithmetic shown)

Weekly trial-average pace, for comparison (pounds = start × mean % ÷ trial weeks):
- STEP 1 semaglutide, 200 lb start: 200 × 0.149 = 29.8 lb over 68 wk = 29.8 ÷ 68 = **0.44 lb/week**.
- STEP 1 semaglutide, 250 lb start: 250 × 0.149 = 37.25 lb over 68 wk = 37.25 ÷ 68 = **0.55 lb/week**.
- SURMOUNT-1 tirzepatide 15 mg, 200 lb start: 200 × 0.209 = 41.8 lb over 72 wk = 41.8 ÷ 72 = **0.58 lb/week**.
- SURMOUNT-1 tirzepatide 15 mg, 250 lb start: 250 × 0.209 = 52.25 lb over 72 wk = 52.25 ÷ 72 = **0.73 lb/week**.
→ Trial-average pace is roughly **0.4–0.7 lb/week**. (These are averages over the whole trial; early
weeks are slower, so no single week should be read off this.)

welludr — "3.75 to 5 lbs per week", "lose over 22% of body weight", 200 lb start → 125 lb goal (20 weeks):
- Goal loss: 200 − 125 = 75 lb. As % of start: 75 ÷ 200 = **37.5%**.
- Pace × time: 3.75 × 20 = 75 lb; 5 × 20 = 100 lb (projection range 75–100 lb).
- Pace vs CDC 1–2 lb/wk: 3.75 ÷ 2 = 1.9× to 5 ÷ 1 = 5× → **~2–5× the CDC upper/lower bound**.
- Pace vs trial-average weekly pace (0.44–0.58 lb/wk at 200 lb): 3.75 ÷ 0.58 ≈ 6.5; 5 ÷ 0.44 ≈ 11.4 → **~6–11× the trial-average weekly pace**.
- "over 22%" vs trials: highest branded treatment-regimen average is 20.9% (tirzepatide 15 mg); the
  on-treatment estimand is 22.5%. So "over 22%" ≈ the single highest on-treatment figure for the
  strongest drug at the top dose, presented as a program-wide average.
- welludr's own fine print says "Average weight loss in clinical programs: 25–40 lbs." On a 200 lb start
  that is 25 ÷ 200 = 12.5% to 40 ÷ 200 = 20% — i.e. the fine print (12.5–20%) sits inside the trial
  range and is LOWER than both the headline "over 22%" and the 75 lb (37.5%) goal on the same funnel.

embody — "3.75 to 5 lbs per week", "lose 85 lbs" "In 17 weeks", 250 lb start (projection goal 165 lb):
- 85 ÷ 250 = **34%** of starting weight.
- 85 ÷ 17 = **5.0 lb/week** implied.
- 5 lb/wk vs CDC 1–2 lb/wk = 2.5–5× → **~2.5–5× the CDC bound**.
- 85 lb vs trial-pace over the same 17 weeks: semaglutide 0.55 × 17 ≈ 9.3 lb; tirzepatide 0.73 × 17 ≈
  12.4 lb → 85 ÷ ~9–12 ≈ **~7–9× the trial-average loss for that window**.
- 34% vs best branded trial average: 34 ÷ 20.9 ≈ 1.6× (or ÷ 22.5 ≈ 1.5× on-treatment).
- Internal inconsistency to flag (not a clinical fact): goal entered 155 but projection screen says 165
  (250 − 165 = 85; 250 − 155 = 95).

BMI label check (welludr results screen reads "BMI 34.33 normal"):
- Per CDC table, BMI 34.33 is **Obesity (30 or greater)**, specifically **Class 1 Obesity (30 to less
  than 35)**. "Healthy Weight" is 18.5 to less than 25. 34.33 is NOT normal/healthy by CDC — the label
  is wrong. (welludr's stated goal BMI of 21.45 would, by contrast, fall in CDC "Healthy Weight".)

## Competitor read
Out of scope for this file — these are first-hand funnel walkthroughs of our own partners, not a
keyword SERP study. No competitor-SERP pull performed. If Sloane needs the top-5 SERP for the target
query, request a separate keyword pass.

## Could not verify (left out)
- **FTC endorsement-guides / dark-pattern framing (Anchor 5) — UNVERIFIED this round.** www.ftc.gov does
  not resolve from this session's fetcher (confirmed blocked; a prior repo note in
  `src/lib/seeds/online-therapy-articles/online-therapy-psychiatry-guide.ts:21` records the same
  "ftc.gov was not reachable" limitation). I did NOT substitute a weaker secondary source. To write the
  neutral regulatory sentences, the operator should allow www.ftc.gov; the primary documents to quote
  are: the FTC Endorsement Guides (16 CFR Part 255) and the FTC guidance page "FTC's Endorsement Guides:
  What People Are Asking" (for the typical-results / "results not typical" principle), and the FTC staff
  report "Bringing Dark Patterns to Light" (Sept 2022) for fake urgency countdowns and fabricated
  activity counters. Until allowed, keep any FTC framing OUT of the page rather than paraphrase from
  memory.
- **welludr superlatives / counts** ("America's #1 GLP-1 Weight Loss Program", "94% chance of successful
  treatment", "TrustPilot Excellence Award", "100,000 patients" vs "40,000+"): these are funnel claims
  only; no primary source substantiates them. Leave as attributed marketing claims, do not assert.
- **embody reference/anchor prices** (strikethrough $299/$349) and "4.8 Trustpilot": funnel display only;
  not independently verified, and Trustpilot data is barred sitewide (house-rules §4). Do not repeat.
- **Tirzepatide 22.5% on-treatment figure**: reused from repo; NOT re-verified from the NEJM SURMOUNT-1
  supplement in this round. The 20.9% treatment-regimen figure IS verified verbatim and is the safer one
  to lead with.

## Safety and wording notes (for the medical reviewer)
- Always attach the time point and population to any trial %: "−14.9% at 68 weeks, STEP 1, n=1,961,
  adults with obesity/overweight without diabetes"; "−20.9% at 72 weeks, SURMOUNT-1 tirzepatide 15 mg,
  n=2,539". These are trial AVERAGES at the assessment point, never a universal timeline and never a
  promise of when loss starts/stops (house-rules §2).
- The trials are of branded Wegovy/Zepbound. Both funnels sell COMPOUNDED products; say compounded
  medicines are not FDA-approved wherever relevant, and do not transfer branded-trial % to the compounded
  product as if proven for it.
- Do NOT state welludr's "over 22%" or embody's "85 lbs / 34%" or the shared "3.75–5 lb/week" as fact —
  attribute to the funnel and set the CDC (1–2 lb/wk) and trial-pace (0.4–0.7 lb/wk) context beside them.
- "BMI 34.33 normal" (welludr results screen) is factually wrong by CDC; report it as observed and cite
  the CDC category table — neutral, let the reader see the mismatch.
- Keep the 20.9% treatment-regimen figure as the headline tirzepatide number; present 22.5% only as the
  explicitly labelled on-treatment estimand if used at all.
- Fairness (house-rules §4): record each funnel's genuine clinical-intake positives (contraindication
  screens, HIPAA language, "consent not a condition of purchase", clinician review, RX-only) alongside
  the concerns, in proportion. embody additionally discloses its operator, a medication-choice statement
  and a refund guarantee.
- Do NOT reproduce either funnel's testimonial faces / before-after / stock imagery; welludr itself
  disclaims its before/after as illustrative stock ("not actual patients of Wellmedoc").

## Blocked hosts
- **www.ftc.gov** — does not resolve from this session (outside allowed network domains). Needs operator
  allow-listing to verify Anchor 5. Same host was unreachable in a prior repo research round.
- eutils.ncbi.nlm.nih.gov, uroweb.org, drugcentral.org — known-blocked per research-method (not needed
  here; PubMed figures were obtained through the NCBI BioC service, which worked).
