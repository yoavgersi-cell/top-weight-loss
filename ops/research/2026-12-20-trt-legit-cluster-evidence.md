# 2026-12-20-trt-legit-cluster-evidence — research
Date: 2026-12-20 · Author: Atlas · Status: ready · Next: Sloane
Brief: ops/briefs/2026-12-20-seo-current-state.md (roadmap item 1: TRT is-X-legit + per-provider cost cluster)

## Question and scope
Build the evidence foundation for a cluster of TRT "is-X-legit" money pages for six telehealth providers, in priority order: 1) Marek Health, 2) Hone Health, 3) Maximus, 4) TMates, 5) PeterMD, 6) Fountain TRT.

Two parts per provider:
- **Part A — provider legitimacy + pricing**: what the repo already has (dated), then a refresh attempt from each provider's own site. Legitimacy = licensing, pharmacy, clinical flow, published prices, certifications — honest caveats included. HARD RULE: no Trustpilot, no BBB-scraping, no fabricated ratings/complaints.
- **Part B — TRT medical spine** (shared across all pages): testosterone cypionate/enanthate FDA approval + the Feb 2025 FDA class-wide label change on CV risk (TRAVERSE / NEJM 2023), Schedule III → telehealth prescribing rules, and the yardstick for what a legitimate online-TRT flow looks like.

---

## HEADLINE FINDINGS (read first)

1. **None of the six target providers has a verified, dated PRICE in the repo.** DudeMeds ($77+/mo) and Medvi-QUAD ($114/mo) have verified prices — but neither is a target. All six targets carry either the `PRICING_TBD` placeholder ("Pricing varies by program… check the provider's site") or a generic "approximate only — confirm at checkout" note. **Every per-provider price must come from an operator screenshot before anything is published as "verified December 2026."**

2. **Five of six provider sites are network-blocked (HTTP 403 at the proxy); the sixth (honehealth.com) resolves but serves a bot-verification wall, so no pricing is extractable.** I could not refresh pricing or licensing from any provider's own site in this environment. The dated repo reads (Aug 19 / Sep 14, 2026) are the last first-hand reads and must be presented as such, not as fresh.

3. **The repo review seeds still contain Trustpilot data** (Maximus 4.4/1,050 + 5 quotes; Male Excel 4.5/6,495; Brightmeds 4.7/1,031; DudeMeds/Medvi quotes). Per house rules (Trustpilot removal notice, Nov 16 2026) **none of this may appear on the new pages** — not ratings, counts, quotes or theme counts. Flagged in Safety notes.

4. **The medical spine is strong and largely re-verifiable today.** I re-confirmed the FDA Feb 28 2025 label change and the Schedule III status from primary sources (FDA.gov, DailyMed) on 2026-12-20. TRAVERSE figures and the DEA telehealth deadline are reused from already-verified repo citations (dea.gov is currently blocked; see Blocked hosts).

**Buildable now:** All six is-X-legit pages are buildable *as legitimacy-framework pages* on the backbone of (a) the dated repo review (how-the-flow-works, general offering) + (b) the shared medical-spine yardstick in Part B. **Not buildable as "verified Dec 2026"** on any price, LegitScript/certification, pharmacy name, Medical Director name, or refund/cancellation term until the operator supplies screenshots (per-provider list at the end).

---

## PART A — PROVIDER LEGITIMACY + PRICING

### Site-probe results (2026-12-20)
| Provider | Host probed | Result |
|---|---|---|
| Marek Health | marekhealth.com | **BLOCKED** — CONNECT tunnel failed, HTTP 403 (not in session's allowed network domains) |
| Hone Health | honehealth.com | Resolves (HTTP 200) but `/pricing/` returns "Please wait while your request is being verified…" bot wall — **no content extractable** |
| Maximus | maximustribe.com | **BLOCKED** — HTTP 403 |
| TMates | tmates.com | **BLOCKED** — HTTP 403 |
| PeterMD | getpetermd.com | **BLOCKED** — HTTP 403 |
| Fountain TRT | fountaintrt.com | **BLOCKED** — HTTP 403 |

Operator must allow these hosts (and the TMates pharmacy host the brief named, tmedsrx) or supply screenshots. I did not route around the blocks.

---

### 1) Marek Health — `is-marek-legit`
**Repo source:** `src/lib/seeds/trt.ts` (provider id `marek`, review slug `marek`), `updatedAt: "2026-08-19"`. A competitor brand carried for comparisons; indexed like the ranked set.

**Verified from repo (dated 2026-08-19, last first-hand read):**
| Fact | Exact text | Confidence |
|---|---|---|
| Positioning | "Hormone optimization and health coaching built around comprehensive lab testing and provider guidance." | verbatim (repo) |
| Offering | Treatment options: "Testosterone therapy (provider-directed)", "Broader hormone optimization", "Health coaching" | verbatim (repo) |
| Flow | "pairs comprehensive lab testing with provider guidance and health coaching… which can include TRT where appropriate" | verbatim (repo) |
| Pricing | `PRICING_TBD` — "Pricing varies by program, labs, and treatment. Check the provider's site for current pricing." | verbatim (repo) — **no number** |
| Affiliate/dest URL | https://marekhealth.com/ (not yet a tracked affiliate link in repo) | verbatim (repo) |

**Not in repo (NEEDS SCREENSHOT):** any price; LegitScript status; licensing/states served; pharmacy; Medical Director name; refund/cancellation.

**Caveat for the page:** secondary sources disagree on Marek's LegitScript status and state coverage (see Competitor read). **Do not assert LegitScript certification or "all 50 states" without an operator-verified screenshot of Marek's own licensing/LegitScript page.**

---

### 2) Hone Health — `is-hone-legit`
**Repo source:** `src/lib/seeds/trt-ported.ts` (id `hone`, slug `hone`), `updatedAt: "2026-09-14"`. Ported from toptrt.io Oct 22 2026; the site's **top-ranked TRT pick**.

**Verified from repo (dated 2026-09-14):**
| Fact | Exact text | Confidence |
|---|---|---|
| Positioning | "At-home hormone testing plus physician-guided testosterone therapy, managed end to end through telehealth" | verbatim (repo) |
| Flow (3 steps, strong yardstick fit) | Step 1 "Test your levels" (hormone labs); Step 2 "Licensed clinician review… decides whether testosterone therapy is appropriate"; Step 3 "Treatment and ongoing monitoring… follow-up bloodwork and dose adjustments" | verbatim (repo) |
| Why top pick | "TRT is only appropriate for men with genuinely low testosterone, and Hone builds the diagnosis into the program rather than skipping to a prescription." | verbatim (repo) |
| Pricing | "Approximate only - confirm at checkout… treat any figure you see as a starting point and confirm the current price on Hone Health's own site." | verbatim (repo) — **no number** |

**Not in repo (NEEDS SCREENSHOT):** any price (monthly/membership/labs split), LegitScript status, pharmacy, states served, Medical Director, refund/cancellation.

**Caveat:** secondary sources give conflicting Hone prices ($99–199/mo; $149/mo flat; $100–150/mo + $200–250 one-time testing) and note Hone splits "testing" from "membership" cost. Treat all as unverified; the page's price must be a single operator-screenshot figure with its condition stated.

---

### 3) Maximus — `is-maximus-legit`
**Repo source:** `src/lib/seeds/trt.ts` (id `maximus`, slug `maximus`), `updatedAt: "2026-08-19"`.

**Verified from repo (dated 2026-08-19):**
| Fact | Exact text | Confidence |
|---|---|---|
| Positioning | "Telehealth testosterone support for men - including oral protocol options - with at-home testing" | verbatim (repo) |
| Differentiator | "Oral protocol options plus traditional TRT"; "Board-certified doctor oversight" | verbatim (repo) |
| Flow | "You start with testing, a provider reviews your results, and an appropriate protocol is prescribed and monitored." | verbatim (repo) |
| Pricing | `PRICING_TBD` | verbatim (repo) — **no number** |
| Affiliate URL | RevOffers tracked link (operator, present in repo) | verbatim (repo) |

**⚠ Trustpilot in repo — DO NOT USE:** `trustpilotRating: "4.4"`, `trustpilotReviewCount: "1,050"`, and 5 named review quotes are stored on this provider. Per house rules these must not appear on the new page in any form.

**Not in repo (NEEDS SCREENSHOT):** price; LegitScript; pharmacy; states; Medical Director; refund/cancellation; confirmation of what the "oral protocol" product is (enclomiphene vs other).

---

### 4) TMates — `is-tmates-legit`
**Repo source:** `src/lib/seeds/trt-ported.ts` (id `tmates`, slug `tmates`), `updatedAt: "2026-09-14"`.

**Verified from repo (dated 2026-09-14):**
| Fact | Exact text | Confidence |
|---|---|---|
| Positioning | "A TRT-focused telehealth membership built around lab testing, clinician visits and ongoing monitoring" | verbatim (repo) |
| Model | "membership-style TRT program… an ongoing monthly fee that bundles clinician oversight, monitoring and, depending on the plan, testing and medication" | verbatim (repo) |
| Flow (3 steps) | Step 1 "Lab testing"; Step 2 "Clinician review… decides whether TRT is appropriate"; Step 3 "Treatment and monitoring… ongoing check-ins and adjustments" | verbatim (repo) |
| Pricing | "Approximate only - confirm at checkout." | verbatim (repo) — **no number** |

**Not in repo (NEEDS SCREENSHOT):** price/membership tiers; LegitScript; pharmacy (brief names tmedsrx — confirm); states; Medical Director; refund/cancellation.

---

### 5) PeterMD — `is-petermd-legit`
**Repo source:** `src/lib/seeds/trt.ts` (id `petermd`, slug `petermd`), `updatedAt: "2026-08-19"`.

**Verified from repo (dated 2026-08-19):**
| Fact | Exact text | Confidence |
|---|---|---|
| Positioning | "One of North America's largest online men's-health clinics - testosterone therapy with flexible plans" | verbatim (repo) |
| Product | "built around injectable testosterone cypionate (typically weekly, self-administered), with labs and clinician oversight included, and flexible monthly or yearly plans" | verbatim (repo) |
| Pricing | `PRICING_TBD` | verbatim (repo) — **no number** |
| Affiliate URL | https://getpetermd.com/ | verbatim (repo) |

**Note:** the "one of North America's largest" and "labs included" claims are the repo's own editorial phrasing, not a sourced provider statement — treat as positioning to re-verify, not as a verified fact. **NEEDS SCREENSHOT:** price/plans; LegitScript; pharmacy; states; Medical Director; refund/cancellation; confirmation labs are included.

---

### 6) Fountain TRT — `is-fountain-legit`
**Repo source:** `src/lib/seeds/trt.ts` (id `fountain`, slug `fountain`), `updatedAt: "2026-08-19"`. Carried as a competitor brand for comparisons.

**Verified from repo (dated 2026-08-19):**
| Fact | Exact text | Confidence |
|---|---|---|
| Positioning | "Online TRT clinic - testing, prescription, and follow-up for men" | verbatim (repo) |
| Flow | "lab work, a provider review, and remote follow-up" | verbatim (repo) |
| Pricing | `PRICING_TBD` | verbatim (repo) — **no number** |
| Affiliate URL | https://fountaintrt.com/ | verbatim (repo) |

**NEEDS SCREENSHOT:** price; LegitScript; pharmacy; states; Medical Director; refund/cancellation; delivery options.

---

## PART B — TRT MEDICAL SPINE (shared across all pages)

### Verified facts
| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Testosterone cypionate is a Schedule III controlled substance | Label "DEA Schedule" field = **CIII**; body: "…controlled substance in the Controlled Substances Act… Schedule III" | DailyMed, Depo-Testosterone (testosterone cypionate), Pharmacia & Upjohn — setid `cfbb53d4-b868-4a28-8436-f9112eb01c39` (https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfbb53d4-b868-4a28-8436-f9112eb01c39) | SPL v28, published **Dec 14, 2026** | **2026-12-20** | verbatim |
| Testosterone cypionate FDA-approved indication (hypogonadism, not aging) | "DEPO-Testosterone Injection is indicated for replacement therapy in the male in conditions associated with symptoms of deficiency or absence of endogenous testosterone. 1. Primary hypogonadism (congenital or acquired)… 2. Hypogonadotropic hypogonadism (congenital or acquired)…" | DailyMed Depo-Testosterone (same setid) | SPL v28, Dec 14, 2026 | 2026-12-20 | verbatim |
| Label now carries the blood-pressure warning (post-2025 class change) | "…blood pressure which can increase cardiovascular (CV) risk over time. Monitor blood pressure periodically in men using testosterone products, especially in men with hypertension. Testosterone products are not recommended for use in patients with uncontrolled hypertension." | DailyMed Depo-Testosterone (same setid) | SPL v28, Dec 14, 2026 | 2026-12-20 | verbatim |
| FDA class-wide label change date | Page opens "[2/28/2025]"; "Content current as of: 02/28/2025"; "Today, FDA informed sponsors of testosterone products about new labeling changes." | FDA, "FDA Issues Class-wide Labeling Changes for Testosterone Products" (https://www.fda.gov/drugs/drug-alerts-and-statements/fda-issues-class-wide-labeling-changes-testosterone-products) | 02/28/2025 | **2026-12-20** | verbatim |
| What the 2025 change did | "removing language from the Boxed Warning related to an increased risk of adverse cardiovascular outcomes"; "adding a new warning about increased blood pressure"; "retaining 'Limitation of Use' language for age-related hypogonadism" | Same FDA page | 02/28/2025 | 2026-12-20 | verbatim |
| TRAVERSE trial design + CV result | "randomized 5,246 men aged 45 to 80 with existing cardiovascular disease or high cardiovascular risk, hypogonadal symptoms and two fasting testosterone levels below 300 ng/dL to testosterone gel or placebo. Major adverse cardiac events occurred in 7.0% on testosterone and 7.3% on placebo, meeting the trial's non-inferiority criterion. Atrial fibrillation (3.5% versus 2.4%), acute kidney injury and pulmonary embolism (0.9% versus 0.5%) were more common in the testosterone group." | Lincoff et al., TRAVERSE, NEJM 2023 (https://www.nejm.org/doi/full/10.1056/NEJMoa2215025) — **reused from repo** `trt-articles/how-low-testosterone-is-diagnosed.ts` + `online-trt-guide.ts` | NEJM 2023 | repo read **2026-10-31**; not re-fetched today (NEJM paywalls the fetcher) | verbatim (repo-verified) |
| TRAVERSE fractures sub-study | "A TRAVERSE sub-study reported more fractures in the testosterone group." | Snyder et al., NEJM 2024 (https://doi.org/10.1056/NEJMoa2308836) — reused from repo `online-trt-guide.ts` | NEJM 2024 | repo read 2026-10-31 | verbatim (repo-verified) |
| FDA's own characterization of TRAVERSE | FDA "determined that the results of TRAVERSE did not demonstrate a new safety signal or trend in adverse cardiovascular outcomes." | FDA Testosterone Information page (https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/testosterone-information) — reused from repo | "current as of June 23, 2026" (per repo) | repo read 2026-10-31 | verbatim (repo-verified) |
| DEA telehealth flexibility deadline | Temporary DEA-HHS rule allowing video prescribing of Schedule III–V drugs (testosterone included) with no prior in-person visit "runs through December 31, 2026"; permanent special-registration rule under White House/OMB review since Aug 25, 2026 | DEA press release (https://www.dea.gov/press-releases/2025/12/31/dea-extends-telemedicine-flexibilities-ensure-continued-access-care) — reused from repo `trt-articles/online-trt-dea-deadline.ts` | DEA rule dated Dec 31, 2025 | repo as of **2026-11-06**; dea.gov **BLOCKED today** (see Blocked hosts) | verbatim (repo-verified) |
| Diagnostic threshold / yardstick | AUA: diagnosis requires symptoms + total testosterone below 300 ng/dL on two early-morning, fasting samples; Endocrine Society restates two early-morning fasting tests, HoST-certified assays, no screening of asymptomatic men | AUA guideline (https://www.auanet.org/guidelines-and-quality/guidelines/testosterone-deficiency-guideline); Endocrine Society statement Jul 16 2026 (https://www.endocrine.org/news-and-advocacy/news-room/2026/statement-on-testosterone-replacement-therapy) — reused from repo | AUA 2018 (validity confirmed 2024); ES Jul 16 2026 | repo read 2026-10-31 | verbatim (repo-verified) |
| What a legit DTC flow is measured against | 2022 secret-shopper study: 6 of 7 (85.7%) DTC testosterone platforms offered testosterone to a scripted patient with normal levels (total T 675 ng/dL); only 1 asked about CV events or fertility | Dubin et al., JAMA Internal Medicine 2022 (https://pubmed.ncbi.nlm.nih.gov/… via repo); Northwestern summary Jan 2023 — reused from repo `how-low-testosterone-is-diagnosed.ts` | 2022 / Jan 2023 | repo read 2026-10-31 | verbatim (repo-verified) |

### The "legit online-TRT provider" yardstick (for every is-X-legit page)
A legitimate online-TRT provider should show all of these; use it as the measuring stick each provider is scored against:
1. **Diagnosis before prescription** — real lab testing (total and free testosterone), confirmatory repeat testing on a second early-morning fasting sample, not a prescription off one reading or a questionnaire.
2. **A licensed US clinician who can decline** — prescribing by a clinician licensed in the patient's state, with the explicit option to say no (the Dubin study is the cautionary contrast).
3. **A US-licensed pharmacy** dispensing an FDA-approved testosterone product (cypionate/enanthate are Schedule III).
4. **Monitoring built in** — follow-up hematocrit (polycythemia risk), estradiol where relevant, PSA by age/risk, blood pressure (per the 2025 label warning), and testosterone rechecks at 3–6 months then annually (Endocrine Society schedule).
5. **Compliance with the telehealth controlled-substance rules** (Schedule III → the DEA Dec 31 2026 deadline).

Hone's repo flow (test → licensed-clinician decision → treatment + monitoring) maps cleanly onto this yardstick; the other five have the flow described more thinly in the repo and should be confirmed against their own sites.

---

## Numbers for tables (with arithmetic shown)
- **TRAVERSE MACE:** 7.0% (testosterone) vs 7.3% (placebo). Absolute difference = 7.3 − 7.0 = **0.3 percentage points** lower on testosterone; met non-inferiority. (Figures verbatim; subtraction derived.)
- **TRAVERSE atrial fibrillation:** 3.5% vs 2.4% → absolute +1.1 pp on testosterone (derived).
- **TRAVERSE PE:** 0.9% vs 0.5% → absolute +0.4 pp; the Endocrine Society frames this as "roughly a 50% relative increase" (0.9/0.5 = 1.8× in the trial's wording "roughly 50%" relative — quote the Society's language, not a recomputed ratio, to avoid overstating).
- **Secret-shopper:** 6 of 7 platforms = 6/7 = **85.7%** (verbatim from repo).
- **Diagnostic threshold:** total testosterone **< 300 ng/dL** on two fasting morning samples (AUA, verbatim).
- **Pricing rows:** **none computable** — no verified price exists in the repo for any of the six targets. Every price cell is blank pending operator screenshots. (Do not carry over DudeMeds' $77 or Medvi's $114 — different providers.)

---

## Competitor read (top results for the target queries)
I ran SERP reads for the two highest-priority queries this pass: "is Marek Health legit" and "is Hone Health legit". The pattern below is representative of the cluster; Maximus/TMates/PeterMD/Fountain SERPs were not individually read this pass (flag for a follow-up pass if needed).

**Query: "is marek health legit" (top results)**
1. **healthrx.com (multiple sub-pages: legitscript-status, when-to-avoid, complaint-trends, safety-track-record, medical-leadership-credentials)** — templated per-brand "legit" pages. *Covers:* LegitScript, complaints, credentials framing. *Gets wrong/weak:* self-contradicts (says "legitimate telehealth clinic, licensed prescribers in most U.S. states" on one page, "not on LegitScript's verified list / not certified as of January 2025" on another); no dated primary citation; reads auto-generated.
2. **Trustpilot (marekhealth.com, many localized pages)** — we **cannot use** (house rules) and shouldn't try to out-rank on their own turf.
3. **mynucleus.com / activegearreview.com** — single-author "my experience" reviews; anecdotal, undated, affiliate-flavored.
4. **weightlossrankings.org** — claims "all 50 states," last-checked July 2026 — **conflicts** with healthrx's "most states."

**Query: "is hone health legit / cost" (top results)**
1. **finvsfin.com, top10.com, telehealthally.com** — affiliate comparison pages; describe a real at-home-test → licensed-physician → Rx flow but give **conflicting prices** ($99–199/mo; $149 flat; $100–150/mo + $200–250 one-time).
2. **peptidedeck / peptidedossier / pure-peptide-clinic / optimizebiomarkers (.pages.dev)** — low-quality affiliate/AI-generated peptide blogs; unreliable, treat figures as unverified.
3. **honehealth.com/edge/testosterone-replacement-therapy-cost** — provider's own content (what we'd screenshot).
4. **Trustpilot** — unusable for us.

**Our edge (the whole cluster):** every competitor is one of — (a) a Trustpilot mirror we can't and shouldn't touch, (b) an auto-generated "legit" template that contradicts itself on LegitScript/state coverage with no dated source, or (c) an affiliate blog with conflicting, unverified prices. **Our differentiator is the one none of them have: a dated first-hand price screenshot + an explicit legitimacy yardstick built from primary regulatory/guideline sources (FDA label, DEA rule, AUA/Endocrine Society), honestly scoring each provider's clinical flow against it, with the gaps named rather than papered over.** That is exactly the is-wellmedr-legit / is-oak-legit formula that earns the citations.

---

## Could not verify (left out)
- **Any current price** for Marek, Hone, Maximus, TMates, PeterMD, Fountain — repo has none; sites blocked/walled. Left blank, not estimated.
- **LegitScript certification status** for all six — secondary sources conflict (esp. Marek). Not asserted. Needs a screenshot of each provider's own LegitScript/verification badge or a LegitScript directory lookup the operator runs.
- **States served / licensing** for all six — conflicting secondary claims; not asserted.
- **Dispensing pharmacy** for all six (incl. whether TMates uses tmedsrx) — not in repo, sites blocked.
- **Medical Director names** for all six — not in repo.
- **Refund / cancellation terms** for all six — not in repo.
- **TRAVERSE numbers were not re-fetched from NEJM today** (paywalls the fetcher); they are reused from the repo's 2026-10-31 verified read. Re-confirm via NEJM or PMC if a reviewer wants a today-dated read.

---

## Safety and wording notes (for Sloane + medical reviewer)
- **Trustpilot:** repo seeds still contain Trustpilot ratings/quotes for Maximus (4.4/1,050 + 5 quotes), Male Excel (4.5/6,495), Brightmeds (4.7/1,031), plus DudeMeds/Medvi quotes. **None may appear on the new pages** in any form (rating, count, quote, theme count, profile link, or the word "Trustpilot"). `TRUSTPILOT_DATA_REMOVED=true` strips structured fields — prose must not reintroduce them.
- **Compounded testosterone:** if any provider's product is compounded (DudeMeds' reviews reference "compounded testosterone"), state it is not FDA-approved. FDA-approved products are the branded/generic cypionate and enanthate on DailyMed.
- **Dose language:** state doses in mg/concentration/volume; "units" alone is a red flag (house rule). Do not imply a universal starting dose.
- **TRAVERSE time point:** always carry the population and window — "5,246 men aged 45–80 with existing CV disease or high CV risk… over a 1- to 4-year period" (Endocrine Society). Do not present TRAVERSE as proof TRT is safe for healthy or young men, or long-term; the trial enrolled a specific high-CV-risk, diagnosed-hypogonadal population and the Endocrine Society says long-term safety "remains unestablished."
- **"Not approved for age-related low testosterone":** the Feb 2025 change **retained** the Limitation of Use for age-related hypogonadism. Keep this on the pages — it is central to what separates a legit provider (treats diagnosed hypogonadism) from a mill (treats aging).
- **Not medical advice:** include the standard disclaimer on every page.
- **Provider fairness:** report the "needs verification" gaps factually; do not editorialize against any provider (several are affiliate partners via RevOffers).

---

## Blocked hosts (operator to allow or supply screenshots)
- **marekhealth.com** — 403 at proxy
- **maximustribe.com** — 403
- **tmates.com** — 403 (and confirm/allow **tmedsrx** pharmacy host named in brief)
- **getpetermd.com** — 403
- **fountaintrt.com** — 403
- **honehealth.com** — resolves (200) but `/pricing/` is behind a bot-verification wall; content not extractable via fetcher → treat as effectively blocked for pricing
- **www.dea.gov** — does not resolve in this session (ENOTFOUND); needed to re-verify the Dec 31 2026 telehealth deadline with a today-dated read. Reused from repo (as of 2026-11-06) meanwhile.

---

## NEEDS OPERATOR SCREENSHOT — per provider (required before "verified December 2026")
For **each** of Marek, Hone, Maximus, TMates, PeterMD, Fountain, supply a dated screenshot (with the visible URL + date) of:
1. **Pricing page** — the plan name(s), the monthly/membership price, what's included (labs? medication? televisit? shipping?), and any promo vs regular price.
2. **LegitScript / certification page** — the provider's own LegitScript-certified badge or verification page (or confirm absence).
3. **Licensing / "how it works" / states page** — states served and that prescribing is by a state-licensed clinician.
4. **Pharmacy page** — the dispensing US-licensed pharmacy (for TMates, confirm tmedsrx).
Optional but valuable: Medical Director name/credentials, and the refund/cancellation terms page.

Priority order for screenshots (by demand): **Marek → Hone → Maximus → TMates → PeterMD → Fountain.**

---

### Hand-off
Status **ready**. Next: **Sloane.**

Strongest finding: the shared TRT medical spine is solid and re-verified today — Schedule III status and the Feb 28 2025 FDA class label change (boxed-warning CV language removed, blood-pressure warning added, age-related Limitation of Use retained) are confirmed verbatim from DailyMed and FDA.gov, and TRAVERSE/DEA/guideline citations are reusable from the repo — so all six is-X-legit pages can be built now on that spine plus the dated repo review backbone. What could not be verified: not one of the six target providers has a current price, LegitScript status, pharmacy, states-served, or Medical Director in the repo, and all six sites are network-blocked (or bot-walled) — so every price and certification claim must wait on the per-provider operator screenshots listed above before anything is published as "verified December 2026."
