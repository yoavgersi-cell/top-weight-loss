# Deep-article content pipeline — all six categories

Date: 2026-12-28 · Author: Cleo · Status: ready · Next: Atlas (research the Atlas-flagged topics) → Sloane (write) · Felix (QA) · operator (merge)

Request: Build a prioritized deep-article pipeline across ALL categories (weight-loss, HRT/menopause, TRT, ED, hair-loss, online-therapy) so we can run 1–2 deep articles/week with depth + category variety. Ground every topic in data (Bing opportunity, our data moats, competitor gaps). Deliver a ranked running order + a tight top-6 to start.

## Data sources & plan state (read today)
- **Bing Webmaster** via Windsor.ai (`bing_webmaster`, `https://www.treatmentshub.com`), **last 28 days to 2026-12-28**, query + page tables (Bing's top-100 per week; pages table cache ~55 min old). This is the primary demand signal below. Numbers are internal — not for publication verbatim (house rules §4).
- **Keyword Tool** (guest): used for US demand-shape confirmation on 4 categories; returns strings only except cached rows. One cached volume quoted below and labelled.
- **Ahrefs: Free plan, no data** (workspace units 0) — no volume/difficulty/SERP/backlink numbers this session. Not used for figures.
- **Our moats (verified, in-repo):** GLP-1 Price & Trust Index (`src/lib/price-index.ts`), ED Cost Index (`src/lib/ed-cost-index.ts`, updated 2026-10-14), **Menopause Access Index (`src/lib/menopause-access-index.ts`, 21 providers, cash-vs-insurance + state coverage, verified 2026-12-24; tool pages live, no narrative article yet).**

## Category demand snapshot (Bing, last 28 days)
- **Weight-loss** — biggest raw volume but brand-dominated (welludr/wellmedr review pages already capture it: is-wellmedr-legit 2,715 impr/84 clicks; reviews/wellmedr 2,234/48). Open informational gap: `zepbound-vs-wegovy` page **193 impr / 0 clicks (0% CTR)** with a recurring "zepbound vs wegovy cost/comparison" query cluster. Compounded-tirzepatide-price queries rank poorly (pos 32–36).
- **ED** — strong **prevalence-by-age** cluster ("what % of men over 65/70/63/66/68 have ed", "ed prevalence by age", "young men under 40", "worldwide"); erectile-dysfunction-statistics page 68 impr/3 clicks. Plus cost intent ("how much do ed meds cost", "cost of ed"); ed-cost-index tool page buried at 2 impr. "erectile dysfunction by age" = **880 US vol (Keyword Tool, cached)**.
- **TRT** — large definitional cluster: `what-is-trt` **232 impr / 2 clicks (0.86% CTR, ~pos 4)** + "trt meaning / medical / treatment". Secondary clusters: stop/taper ("can you stop trt", "how long on trt before you cannot quit") and TRT+libido.
- **HRT/menopause** — most engaged audience: `estrogen-patch-shortage` **220 impr / 13 clicks (5.9% CTR — our best page)** with a hot, timely cluster ("estrogen shortage 2026", "estradiol patch hard to get", "national menopause medication shortage", "can you cut patches"). Also big HRT+libido cluster and access/insurance intent ("does midi accept insurance", "does winona prescribe estradiol patches cost").
- **Hair-loss** — heavy **pipeline/pending-drug** clusters, multi-language: clascoterone/Breezula (phase-3 results, approval timeline) and Veradermics VDPHL01 (phase-3 Dec 2026, NDA, PDUFA 2027). veradermics-vdphl01 55 impr/2; breezula page 66/1; pipeline page 4/0. Plus oral-vs-topical minoxidil and dutasteride-vs-finasteride.
- **Online-therapy** — cost + insurance intent dominates: `how-much-does-betterhelp-cost` **54 impr / 0 clicks (0% CTR)**; strong betterhelp/talkspace cost cluster incl. "without insurance / per session / out of pocket"; talkspace insurance/copay; AI-chatbot-therapy risk queries.

---

## The pipeline — 12 topics (≈2 per category)

Legend: **MOAT** = built on one of our verified indexes (lead with our data). **DEEP GUIDE** = standard deep piece earning its edge from a verified table/correction/primary source. Effort = rough writing+research lift.

### Weight-loss
**WL-1 · Zepbound vs Wegovy: cost, coverage & real-world results (2027)** — MOAT (GLP-1 Price Index)
- Signal: zepbound-vs-wegovy page 193 impr / **0 clicks** (Bing, 28d) + recurring cost/comparison queries → demand with zero capture; also a CTR failure to fix.
- Intent: commercial comparison. Edge: verified per-month **cash** prices for both brands + compounded alternatives from our index, with cost-per-usable-dose; honest coverage reality. Effort: **medium**. Mostly writeable from our data; Atlas light-verifies current label/coverage wording.

**WL-2 · What compounded tirzepatide actually costs online (verified, 2027)** — MOAT (GLP-1 Price Index)
- Signal: "compounded tirzepatide online pharmacy price" queries ranking at pos 32–36 (Bing) = we're invisible for a commercial query we can answer best.
- Intent: commercial. Edge: dated verified per-mg/per-month compounded prices across providers; the 503A/503B context we already own. Effort: **medium**. Writeable from our data; Atlas re-verifies any aged price row.

### ED
**ED-1 · What ED treatment really costs online (2027)** — MOAT (ED Cost Index)
- Signal: "how much do ed meds cost" / "cost of ed" cluster; ed-cost-index tool page only 2 impr (buried); best-ed-medicine 116 impr/5 clicks shows commercial pull.
- Intent: commercial/informational. Edge: our ED Cost Index — cost by type (generic/brand/compounded/injectable), verified-vs-range, normalized per-month + per-usable-dose. Effort: **low–medium**. Writeable from our data; Atlas light.

**ED-2 · Erectile dysfunction by age: prevalence statistics (2027)** — DEEP GUIDE (expand existing)
- Signal: large by-age prevalence cluster (Bing) + "erectile dysfunction by age" **880 US vol (KT, cached)**; our erectile-dysfunction-statistics page already ranks (68 impr/3 clicks) → expand into the definitive age-banded answer.
- Intent: informational (high AEO value). Edge: age-banded prevalence table tied to primary epidemiology (e.g. MMAS and later cohorts), each figure dated/sourced. Effort: **medium**. **Needs Atlas** (primary epi sources) + physician review.

### TRT
**TRT-1 · What is TRT? Testosterone replacement therapy explained (2027)** — DEEP GUIDE + CTR fix
- Signal: what-is-trt **232 impr / 2 clicks, 0.86% CTR** (Bing, ~pos 4) = big demand, broken capture; "trt meaning / medical / treatment" cluster.
- Intent: informational. Edge: clearest clinician-reviewed definition (what it is, who qualifies, how it's dosed/monitored) + a title that earns the click. Effort: **medium**. **Needs physician review**; Atlas light on guideline sourcing.

**TRT-2 · Can you stop TRT? How long you can stay on it & what taper looks like** — DEEP GUIDE
- Signal: stop/taper/dependency cluster ("can you stop trt", "how long on trt before you cannot quit", "is trt cream easier to taper"); can-you-stop-trt page 9 impr.
- Intent: informational. Edge: honest dependency/HPTA-recovery explainer with primary sources; no scare, no promise. Effort: **medium**. **Needs Atlas + physician review.**

### HRT / menopause
**HRT-1 · Menopause care online: what it costs and who actually takes insurance (Access Index)** — MOAT (Menopause Access Index) ⭐ flagship
- Signal: most-engaged audience (patch-shortage 5.9% CTR) + access/insurance query intent; a dataset **no competitor has** (21 providers, cash-vs-insurance split, state coverage, verified 2026-12-24).
- Intent: commercial/informational. Edge: lead with our verified cash-vs-insurance reality and state coverage; the honest "insurance players publish no quotable price" point is the differentiator. Effort: **low–medium**. Mostly writeable from our data; Atlas light-verifies a sample of rows.

**HRT-2 · Estrogen patch shortage 2027: what's happening and your options** — DEEP GUIDE (expand existing, timely)
- Signal: estrogen-patch-shortage page **220 impr / 13 clicks (5.9% CTR, our best)** + a hot fresh cluster (shortage 2026, "hard to get", "national shortage", "can you cut patches"). Time-sensitive.
- Intent: informational/urgent. Edge: dated FDA drug-shortage-database status + which providers report stock, from our data. Effort: **medium**. **Needs Atlas** (FDA shortage list, dated) + physician review on the "cutting patches" safety line.

### Hair-loss
**HL-1 · New hair-loss treatments pipeline 2027: clascoterone (Breezula), VDPHL01 and the rest** — DEEP GUIDE / living tracker (consolidate existing)
- Signal: large multi-language pipeline clusters — clascoterone/Breezula (phase-3, approval timeline) and Veradermics VDPHL01 (phase-3 Dec 2026, NDA, PDUFA 2027); vdphl01 page 55 impr/2, breezula page 66/1.
- Intent: informational (high AEO/citation value; compounds as we keep it dated). Edge: a dated status table per pipeline drug (ClinicalTrials.gov / FDA / company filings) — our own living tracker competitors don't maintain. Effort: **high**. **Needs Atlas** (primary trial/FDA status) + physician review.

**HL-2 · Oral vs topical minoxidil: what works, cost, and the safety trade-off** — DEEP GUIDE
- Signal: oral-vs-topical cluster ("which works best", "speed of results"), finasteride-and-minoxidil-together 15 impr, dutasteride-vs-finasteride.
- Intent: informational/commercial. Edge: dated efficacy comparison + cost from our hair-loss pricing + the oral-minoxidil cardiovascular caveat stated honestly. Effort: **medium**. **Needs physician review**; Atlas light.

### Online-therapy
**OT-1 · How much does online therapy cost in 2027? (BetterHelp, Talkspace & insurance)** — DEEP GUIDE + price comparison
- Signal: how-much-does-betterhelp-cost **54 impr / 0 clicks (0% CTR)** + strong cost cluster incl. "without insurance / per session / out of pocket" (KT) and international variants.
- Intent: commercial. Edge: verified current subscription prices per platform (dated first-hand reads) + the insurance-vs-cash reality + cost-per-session math. Effort: **medium**. **Needs Atlas** (dated price verification per platform) + reviewer not required (non-clinical cost piece).

**OT-2 · Does BetterHelp / Talkspace take insurance? (2027)** — DEEP GUIDE
- Signal: "talkspace insurance no subscription fee copay only", "does betterhelp take insurance"; does-talkspace-take-insurance 2 impr.
- Intent: commercial/informational. Edge: dated per-platform insurance acceptance + copay reality. Effort: **low–medium**. Could partly fold into OT-1; keep separate only if OT-1 gets too long. **Needs Atlas** (verify acceptance claims, dated).

---

## Ranked running order (balances quick wins vs moats, rotates categories)

Weeks 1–6 are one-per-category (the top-6). Weeks 7–12 are the second-per-category, continuing the rotation so no category repeats back-to-back.

| # | Category | Topic | Type | Why first | Research path |
|---|----------|-------|------|-----------|---------------|
| 1 | HRT | HRT-1 Menopause Access Index article | MOAT | Only-in-market dataset, freshly verified 12/24; most-engaged audience | Writeable now; Atlas light-verify |
| 2 | ED | ED-1 What ED really costs (ED Cost Index) | MOAT | Index already built; commercial cost cluster; buried tool page needs a front door | Writeable now; Atlas light |
| 3 | Weight-loss | WL-1 Zepbound vs Wegovy cost | MOAT | 193 impr / 0 clicks = demand with zero capture; GLP-1 index answers it | Writeable now; Atlas light |
| 4 | Hair-loss | HL-1 Pipeline tracker 2027 | DEEP/tracker | Big multi-language pipeline demand; citable, compounds over time | **Atlas** (trials/FDA) + MD review |
| 5 | Online-therapy | OT-1 Online therapy cost 2027 | DEEP | 54 impr / 0 clicks; clear commercial cost intent | **Atlas** (verify prices) |
| 6 | TRT | TRT-1 What is TRT (CTR fix) | DEEP | 232 impr / 0.86% CTR = biggest fixable capture gap | **Atlas** + MD review |
| 7 | HRT | HRT-2 Estrogen patch shortage 2027 | DEEP | Our best-CTR page + hot timely cluster; promote sooner if shortage escalates | **Atlas** (FDA list) + MD review |
| 8 | ED | ED-2 ED by age prevalence | DEEP | 880 vol + existing rank to expand; strong AEO | **Atlas** (epi) + MD review |
| 9 | Weight-loss | WL-2 Compounded tirzepatide price | MOAT | Invisible (pos 32–36) on a query we can win | Writeable; Atlas re-verify |
| 10 | Hair-loss | HL-2 Oral vs topical minoxidil | DEEP | Steady cluster; safety edge | MD review; Atlas light |
| 11 | Online-therapy | OT-2 Talkspace/BetterHelp insurance | DEEP | Clear intent; may fold into OT-1 | **Atlas** (verify) |
| 12 | TRT | TRT-2 Can you stop TRT / how long | DEEP | Secondary TRT cluster | **Atlas** + MD review |

## Notes & guardrails
- Every Bing figure above is Bing Webmaster via Windsor, last 28 days to 2026-12-28 (top-100/week sample); the one volume figure is Keyword Tool cached. No fabricated numbers; Ahrefs returned no data (Free plan).
- **Value-bar check (seo-briefing §1c):** each topic names a verifiable edge no ranking competitor has. Moat pieces (1, 2, 3, 9) clear it from our indexes today. Atlas-flagged pieces do **not** proceed if Atlas cannot verify the stated edge (dated epi table, dated FDA shortage/pipeline status, dated provider prices).
- **Writeable-from-our-data now:** HRT-1, ED-1, WL-1, WL-2 (moats). **Need Atlas research:** HL-1, OT-1, OT-2, ED-2, HRT-2, TRT-1, TRT-2, HL-2. **Need physician review:** all TRT, HRT, ED (medical), hair-loss (medical) pieces — reviewers per house rules §3.
- Cadence is 1–2/week total; if any Atlas-flagged edge can't be verified that week, ship nothing rather than filler (house rules / seo-briefing §1c).
- Update `ops/briefs/content-calendar.md` when the operator picks each week's one or two.
