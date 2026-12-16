# Reddit question mining — GLP-1 / weight-loss article & FAQ ideas
Date: 2026-12-16 · Author: Atlas · Status: ready · Hand-off: Sloane · Brief: operator request 2026-12-16 (Reddit high-intent question mining, research/brief only)

## Question and scope
Mine the active GLP-1 / weight-loss Reddit communities (r/Semaglutide, r/tirzepatide, r/Mounjaro, r/Zepbound, r/WegovyWeightLoss, r/liraglutide, r/compoundedsemaglutide, r/compoundedtirzepatide, r/tirzepatidecompound, r/GLP1, provider-name searches) for recurring, high-intent questions a dated, sourced, honest article could own. For each: the recurring question theme, whether treatmentshub already covers it (checked against `src/data` + `src/app`), and the content edge. Flag buyer-intent (monetized-provider) vs informational/AEO. Research/brief only — never publish.

## METHOD AND A HARD LIMIT (read first)
- **Direct reddit.com fetch is not available from this environment**, as the brief anticipated. The fallback was WebSearch "surfacing Reddit threads."
- **WebSearch did NOT reliably surface individual Reddit threads or permalinks in this run.** Across ~9 Reddit-targeted queries (including `site:reddit.com` filters and thread-title-style phrasing) the returned links were almost entirely competitor blogs, pharmacy sites, news, and affiliate comparison sites — not reddit.com permalinks. The one Reddit-adjacent hit was a Reddit-mining tool (gummysearch.com) and a vendor "Reddit roundup" (glp3planner.com), not threads.
- **Consequence, under house-rule 1 (no fabricated Reddit content, quotes, usernames):** this file contains **NO verbatim Reddit quotes, usernames, permalinks, upvote/comment counts, or "N users asked" figures.** Those cannot be honestly produced from this environment right now. Where I describe "what people ask," it is a **paraphrased theme**, corroborated by (a) the prior in-repo mining file `ops/research/2026-11-22-reddit-questions.md` (which used an operator-approved proxy with annotated reddit.com permalinks — reuse those permalinks from there), and (b) the competitor SERP density for each question (strong secondary signal of demand).
- **If the operator wants verbatim threads/permalinks for 2026-12, the reddit.com proxy route used on 2026-11-22 must be re-enabled.** Name it to the operator; do not substitute a weaker source silently.
- Demand signal used here = **secondary** (SERP density + prior mining file), never presented as Reddit-wide frequency. Coverage judged from slugs/headings in `src/data` and `src/app` (greps logged below).

## Verified facts (demand signal + coverage + primary-source edge)
Confidence: `secondary` = demand/competitor signal from SERP or prior file; `repo` = coverage fact grepped from this codebase; `primary-available` = a primary source (FDA label on DailyMed) exists and is fetchable to anchor the article, but was NOT fetched in this run.

| Fact | Detail | Source | Read | Confidence |
|---|---|---|---|---|
| WebSearch returns no reddit.com permalinks here | 9 Reddit-targeted queries → competitor/pharmacy/news links only | this run's WebSearch calls | 2026-12-16 | repo/observed |
| Prior mining file has annotated reddit.com permalinks to reuse | WL section lists e.g. r/tirzepatidecompound/1wd0oa2 (overpaying), r/compoundedtirzepatide/1wch9hz (switching/keep dose), r/Mounjaro/1u5pcgc (first-dose "is this normal"), r/Zepbound/1q4jaib (Zepbound cost) | `ops/research/2026-11-22-reddit-questions.md` §2 | 2026-12-16 | secondary |
| "Sulfur/sulphur burps" has 0 dedicated files in repo | belching ("eructation") appears only inside label adverse-reaction tables (7% vs <1%) in `semaglutide-side-effects-guide.ts` | repo grep | 2026-12-16 | repo |
| Contraception/birth control is passing-mention only | 6 files mention it; headings exist ("What do the labels say about pregnancy and birth control?") but no dedicated article/slug | repo grep | 2026-12-16 | repo |
| Tirzepatide units→mg not covered; semaglutide is | only `compounded-semaglutide-units-to-mg` (semaglutide) + `do-glp1-pens-need-refrigeration` mention both | repo grep | 2026-12-16 | repo |
| Tirzepatide (Mounjaro/Zepbound) label carries an oral-contraceptive warning; semaglutide labels do not | FDA label advises a non-oral or barrier backup method for 4 weeks after starting and 4 weeks after each dose escalation (tirzepatide); Ozempic/Wegovy labels carry no such warning | surfaced via news/pharmacy SERP (secondary) → **confirm on DailyMed before writing** | 2026-12-16 | primary-available |
| Mochi, Henry Meds, Hims/Hers weight have ~no repo coverage | Mochi 1 passing mention; Henry Meds 0; Hims/Hers weight 0 | repo grep | 2026-12-16 | repo |
| Compounded = not FDA-approved; shortage resolved; 503A copies barred except documented individual clinical change | FDA GLP-1 compounding policy pages | FDA drug-alerts page (already cited in `compounded-semaglutide-going-away`) | 2026-12-16 | primary-available (reuse repo citation) |
| SURMOUNT-MAINTENANCE (tirzepatide maintenance dosing) results expected late 2026 | referenced across microdosing SERP; **confirm on ClinicalTrials.gov before any claim** | SERP (secondary) | 2026-12-16 | secondary |

## Numbers for tables
No new numeric facts are asserted in this file. The only arithmetic any resulting article needs (tirzepatide units↔mg) is the standard insulin-syringe relationship, to be shown from the vial's labeled concentration:
- U-100 syringe: 100 units = 1.0 mL. So mg of drug = (units ÷ 100) × concentration(mg/mL).
- Worked example to verify from a real compounded label before publishing: at 10 mg/mL, 50 units = 0.50 mL = 5 mg. (10 × 0.50 = 5.) Do NOT publish a concentration figure from memory — pull it from the actual Zepbound/Mounjaro label (DailyMed) for approved strengths, and state that compounded concentrations vary and must be read off the patient's own vial. House rule: mg + concentration + volume, never "units" alone.

## Competitor read (who owns these Reddit questions today)
The SERP for every Reddit-style query in this run was dominated by the same set; this IS the field we'd be competing with:
- **GoodRx** — ranks for nearly every clinical/"is this normal"/plateau/side-effect/units query. Thorough, pharmacist-reviewed, but generic and not provider-price-specific; rarely gives a dated first-hand price.
- **Ro.co blog** — ranks for timeline, plateau, maintenance, microdosing. Strong but it is a provider selling the product (promotional framing).
- **Noom blog** — plateau, timeline, side effects. Content-marketing, no primary-source rigor.
- **TrimRx / formblends / tirzepatide.us.com / glp1clinics.org** — compounding-vendor blogs that blanket "units to mg," "switching providers," "Eden/Mochi vs" comparisons. They are sellers of compounded GLP-1; their dose-equivalence and "legit" claims are promotional, and they under-state "compounded = not FDA-approved." **This is our biggest edge: a neutral, dated, primary-sourced answer beats a vendor's self-interested one.**
- **SingleCare / Drugs.com / Medical News Today / Superdrug / forhers / boltpharmacy** — own "sulfur burps," side-effect management, Zepbound timeline. Superdrug/forhers/bolt are UK pharmacy pages (Mounjaro framing) — a US-label, US-provider-price page is a geo + specificity edge.
- Our edge across all of them: (1) a **dated first-hand provider price** from our verified index, (2) a **primary FDA-label figure with its population and time point**, (3) **neutral** (we are not the dispensing pharmacy), (4) honest compounded-not-FDA-approved wording, (5) our own number/table.

## Ranked article / FAQ ideas (8–12)
Rank = demand signal × gap × primary-source edge × intent. "Buyer" = ties to a monetized provider cluster (welludr, altRx, Luvo, embody, medvi, trimrx, eden, shed, sprout, directmeds, healthrx, ro — these have cost/alternatives/legit CTA clusters in `src/data`). "AEO" = informational/answer-engine play.

| # | Working title | Reddit question theme (paraphrased) | Coverage status | Edge | Intent |
|---|---|---|---|---|---|
| 1 | Does tirzepatide (Mounjaro/Zepbound) affect birth control? And does semaglutide? | "Do I need backup contraception on Mounjaro? For how long after a dose increase?" | **GAP** — passing mentions only, no dedicated slug | Clean primary split: tirzepatide label carries the oral-contraceptive warning + 4-week backup after start and each escalation; semaglutide labels do not. Quote both labels with the exact window. High AEO, no neutral page owns it. Confirm on DailyMed. | AEO (strong) |
| 2 | Compounded tirzepatide: units → mg (read it off YOUR vial) | "How many units do I draw from a 10 mg vial? Are my instructions right?" | **GAP** — only semaglutide units→mg exists | Worked mg=(units÷100)×mg/mL math, concentration pulled from the real label; SAFETY-reviewed; beats vendor "units" shortcuts. Mirrors our existing semaglutide winner. | Buyer (compounded providers) + AEO |
| 3 | Switching compounded GLP-1 providers without losing your dose | "Jumping provider to provider — how do I keep my mg? What do I ask for?" | **PARTIAL** — `switch-from-ozempic` is brand↔brand; `how-to-choose-a-glp1-provider` exists; no compounded provider-switch piece | How-to: last Rx label/strength, confirm API/base vs salt in writing, concentration check; neutral vs vendor blogs; links to our provider clusters. | Buyer (strong) |
| 4 | "Is this normal?" — first-dose side effects by the label, Zepbound/Mounjaro | "First shot and nausea/fatigue/burps — normal? Or no side effects at all, is it working?" | **PARTIAL** — `semaglutide-side-effects-guide` has sema+tirz label-rate tables; no first-dose framed / tirzepatide-led piece | Use the label adverse-reaction % WITH trial + time point; answer the "no side effects = not working?" myth. We already hold the label data in-repo. | AEO |
| 5 | Sulfur burps on tirzepatide/semaglutide: what the label says and what to ask | "Rotten-egg burps — is this the drug? what helps?" | **GAP** — 0 dedicated files (belching only inside a table) | "Eructation" label rate + honest management framing; US-label, neutral, vs UK pharmacy pages that currently own it. Pure AEO volume. | AEO |
| 6 | Mochi Health review / Mochi vs our ranked providers | "Is Mochi legit? Mochi vs Eden vs Ro — cheapest?" | **GAP** — Mochi 1 passing mention; we have is-X-legit for most rivals but not Mochi | Fill the one big missing brand in our legit/compare cluster; dated price from provider page; feeds comparison CTAs. | Buyer (strong) |
| 7 | "Am I overpaying?" — what compounded tirzepatide actually costs this month | "Is $X/month normal for compounded tirz?" | **PARTIAL** — `cheapest-glp1`, `best-tirzepatide-online`, `what-100-to-200-a-month-gets-you-glp1` exist | Refresh with our dated price index (welludr $71→, etc.) as a dated FAQ/H2, not a new thin page; our own number is the edge. | Buyer (strong) |
| 8 | Low-dose "microdosing" / maintenance after goal: what's actually known | "Can I drop to a low maintenance dose once I hit goal?" | **COVERED** — `pillar-glp1-microdosing`, `glp1-microdosing-complete-guide` | Refresh only: add SURMOUNT-MAINTENANCE status (confirm on ClinicalTrials.gov) + honest evidence-gap framing; the vendor "Reddit roundups" ranking here are weak. | AEO |
| 9 | Compounded vial handling: cloudy, floaters, storage, what a dose should look like | "My vial is cloudy / has floaters / arrived warm — is it ruined?" | **PARTIAL** — storage covered in `do-glp1-pens-need-refrigeration`; cloudy = 1 mention | Add FAQ/H2 anchored to storage + "when to stop and call the pharmacy" (thin Reddit evidence historically — keep as FAQ, not standalone). SAFETY-reviewed. | AEO + buyer-adjacent |
| 10 | Can I get a prescription without the monthly membership fee? | "Why a membership on top of the meds? Can I pay for just the Rx?" | **PARTIAL** — `before-you-prepay-glp1`, `ro-cost` touch it | New H2 on `before-you-prepay-glp1`: which models bundle vs charge a separate fee, from dated provider pages; cost-transparency framing. | Buyer |
| 11 | Stopping GLP-1: what the regain data shows (refresh/FAQ) | "If I stop, how fast do I regain? Do I have to stay on forever?" | **COVERED** — `pillar-glp1-stopping-weight-regain`, `stopping-glp1-medication-what-happens` | Skip new page; ensure STEP/SURMOUNT off-treatment regain figures carry their time points; strong internal-link target. | AEO |
| 12 | After the compounding wind-down: what are my legal options now? | "Compounded is going away — how do I still get it / what next?" | **COVERED** — `compounded-semaglutide-going-away`, `503a-vs-503b-pharmacy-28-day-rule` | Skip new page; re-verify FDA policy dates are current as of the read and that 503A individual-exception wording is exact. | AEO + buyer |

### Net new pages worth briefing (gaps): #1, #2, #3, #5, #6. Refresh/FAQ only: #4, #7, #8, #9, #10, #11, #12.

## Could not verify (left out)
- **Any verbatim Reddit quote, username, permalink, score, or comment/thread count for 2026-12.** WebSearch did not surface reddit.com threads; nothing fabricated. Reuse the annotated permalinks in `ops/research/2026-11-22-reddit-questions.md` if a thread citation is needed, noting they are from November.
- **Reddit-wide frequency / "most-asked"** rankings — not measurable here; the ranking above is a judgement from SERP density + the prior file, labelled secondary.
- **Exact FDA-label wording** for the tirzepatide contraceptive window, the eructation %, Zepbound vial concentrations, and SURMOUNT-MAINTENANCE timing — surfaced only via secondary SERP summaries this run; each must be fetched from DailyMed / ClinicalTrials.gov and quoted with its figure + time point before any article uses it.
- **Current prices for Mochi / Henry Meds** — conflicting figures across affiliate SERP; must be read and dated off the provider's own page.

## Safety and wording notes (for Sloane)
- **Compounded = not FDA-approved** must appear on #2, #3, #6, #7, #9, #10, #12 wherever compounded products are named.
- **#1 (contraception):** name the product/formulation precisely — the warning is on tirzepatide (Mounjaro, Zepbound), not on semaglutide (Ozempic, Wegovy). Do not generalize "GLP-1s affect birth control." Quote the exact backup window from the label.
- **#2 (units→mg):** state mg + concentration + volume; never "units" alone. Doses change only under a prescriber. Show the arithmetic.
- **#4/#5 (side effects):** every label rate carries its trial + time point and population; "no side effects" is not evidence the drug isn't working — frame carefully, not as medical advice.
- **#8/#11 (maintenance/stopping):** STEP/SURMOUNT figures are averages at the trial assessment point (STEP 68 wk, SURMOUNT 72 wk), never a promised personal timeline; do not promise a week loss begins/stops.
- No efficacy/safety claims; cost/transparency framing only; nothing attributed to a named person; nothing is medical advice.

## Blocked / unavailable sources (name for the operator)
- **reddit.com** — not fetchable directly, AND WebSearch did not surface reddit.com permalinks this run. To get dated 2026-12 threads/quotes, re-enable the operator-approved reddit.com search proxy used on 2026-11-22. Until then, Reddit evidence here is paraphrased themes + reused November permalinks only.
- DailyMed / ClinicalTrials.gov not fetched this run (research-scope was Reddit mining); flagged above as `primary-available` for Sloane/Atlas to pull before drafting #1, #2, #4, #5, #8.
