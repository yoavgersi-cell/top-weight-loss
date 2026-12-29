# 2026-12-29-menopause-care-cost — research
Date: 2026-12-29 · Author: Atlas · Status: ready · Brief: "Menopause care online: what it costs and who takes insurance" (narrative front door to the Menopause Access Index) · Hand-off to: Sloane

## Question and scope
Build a verified evidence file for a new HRT-vertical article: **"Menopause care online: what it costs and who takes insurance."** The article is the narrative front door to our Menopause Access Index (tool pages are live; no article yet). Lead with OUR operator-verified index data (cash-vs-insurance pricing, who takes insurance vs cash-only, state-coverage spread, held conflicts/exclusions). Frame the clinical and coverage context with primary sources only (Medicare/CMS, FDA labels via DailyMed, The Menopause Society). Evidence file only — do NOT publish or touch the site. No fabricated prices/stats/quotes/dates. No Trustpilot. Article publishes WITHOUT a medical byline, so flag any line needing physician review.

**Provider pricing rule honored:** joinmidi, bywinona, evernow, gennev, myalloy, mavenclinic, elektra, hims/hers are network-blocked here and kff.org does not resolve. All provider pricing below comes from our already-verified index, cited as **"per Treatments Hub Menopause Access Index, verified 2026-12-24"** (`src/lib/menopause-access-index.ts`). No provider price was re-fetched.

---

## Verified facts

### A. Our index — structure and dating (all per `src/lib/menopause-access-index.ts`)

| Fact | Exact figure / value | Source | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Last FULL verification pass | `MENOPAUSE_INDEX_VERIFIED = "2026-12-24"` | our index | 2026-12-24 | 2026-12-29 | verbatim |
| Newest first-hand read (derived) | `MENOPAUSE_LATEST_READ` = 2026-12-25 | our index | 2026-12-25 | 2026-12-29 | derived |
| Provider rows in index | 20 total: 18 prescribing + 2 comparators (Teladoc, Amwell) | our index (`MENOPAUSE_PROVIDERS`) | 2026-12-24/25 | 2026-12-29 | verbatim |
| Why "verified" stays 2026-12-24 | expansion read 2026-12-25 added 12 prescribing + 2 comparators but 4 providers held as unresolved conflicts; not a clean pass | our index (comment on `MENOPAUSE_INDEX_VERIFIED`) | 2026-12-24 | 2026-12-29 | verbatim |
| Comparators never price-ranked | Teladoc, Amwell: `rowClass="comparator"`, `isPriceRankable()===false` | our index | 2026-12-25 | 2026-12-29 | verbatim |

> NOTE for Sloane: the brief says "21 providers." The index actually holds **20 rows (18 prescribing + 2 comparators)**. Use 20 / 18, not 21. The Medicare flagship article already published "18 prescribing providers," so 18 is the consistent denominator across the vertical.

### B. Provider pricing — cash vs insurance (per Treatments Hub Menopause Access Index, verified 2026-12-24; expansion reads 2026-12-25)

Every figure in this section is "per Treatments Hub Menopause Access Index, verified 2026-12-24." Confidence is `verbatim` to our index (our index is itself the operator-verified source of record for provider figures).

**Cash-pay / self-pay providers with PUBLISHED numbers**

| Provider | Business model | Published visit/membership price | Medication basis | Insurance | 
|---|---|---|---|---|
| Winona | cash_subscription | $0 online visit + messaging; unlimited follow-ups $0 | Per treatment $39–$199/mo (Estriol vaginal cream $39 → HRT+DHEA $199) | Self-pay only; does not bill any insurer incl. Medicare/Medicaid; HSA/FSA |
| Alloy | cash_subscription | One-time $49 doctor fee | Per treatment $39.99–$100/mo (Estradiol pill $39.99 → patch $100) | Self-pay only; HSA/FSA; labs not required/offered |
| Hone Health (women) | cash_subscription | Premium (Women) $155/mo; Basic $25/mo (no HRT) | Meds billed separately $28–$80/mo; **required $65 initial labs**; "start from $220" | Self-pay only (secondary); HSA/FSA |
| Joi Women's Wellness | cash_subscription | $0 free intake; ongoing care $0 | Per hormone $34–$129/mo, quarterly-billed; testosterone $99/mo (34 states) | Does not bill insurance; meds "may be sent to your local pharmacy, where you can use your insurance benefits" |
| Wisp | cash_subscription | $33/mo billed $99 quarterly; $25 fee only if ALL Rx declined | Meds separate at local pharmacy (not published) | Does not accept insurance for consults/Rx; not contracted with Medicare/Medicaid; HSA/FSA |
| Interlude (local GSM only) | cash_subscription | One-time $45 online visit fee; renewal $25 | Per product $39–$109 (first-shipment prices differ from refills); **LOCAL vaginal/urinary only — NO systemic estrogen** | Does not accept insurance; HSA/FSA |
| Stella (Vira Health) | self_pay | Initial $200; follow-up $90 each | Meds separate (not published) | **Insurance HELD/not_verified** — marketing says in-network ~$45 copay; Terms (14 Aug 2025) say cash-pay only, no Medicare/Medicaid |
| Evernow | hybrid | Membership $35–$49/mo ($49 monthly / $39 quarterly / $35 annual); **pay-per-visit self-pay $150** | Meds billed separately (not published) | Accepts most major commercial plans (video visits billed to insurance; copay varies) |
| PlushCare | hybrid | Membership $19.99/mo; cash visit $129 initial | Pills "$130–$240 per month"; ~$30 avg copay with insurance | Accepts commercial ("$30 or less"); **some Medicare Advantage; Original Medicare Part B NOT accepted since 2026-01-01**; Medicaid not billed |
| Elektra Health | hybrid | Out-of-network cash $249 initial (30 min) / $149 follow-up (15 min); no membership fee | Meds/labs billed separately | In-network select commercial by state; **select Medicare (NY,CT,MA,FL,PA,NJ) + Medicaid (NY,PA,NJ + Aetna Better Health IL)**; FDA-approved only, "not compounded" |
| Gennev | insurance_variable + self_pay | In-network copay varies; **self-pay doctor $250 initial / $199 follow-up; dietitian $199 / $119** | Meds not included (same-day scripts) | Accepts commercial (Aetna, Anthem, Cigna, Meritain, etc.); Medicare/Medicaid not found |
| Midi Health | insurance_variable + self_pay | In-network copay varies; **self-pay $250 initial / $150 follow-up** | Meds/labs billed separately | In-network most major plans; **Medicare: "not covered by Medicare or any Medicare-related insurance plan"; Medicaid/Medi-Cal cannot be treated even as self-pay** |
| Maven Clinic | insurance_variable + self_pay | Employer/health-plan = **$0 if eligible**; Maven Hormone Care **self-pay $140/visit**, in-network **~$10 typical copay** | Rx to patient pharmacy (not published) | In-network across 475+ plans; **Medicare Advantage accepted; does NOT accept Medicaid, Medi-Cal, TRICARE, or original Medicare** |
| Pandia Health | cash_subscription (hybrid) | Membership $34.99–$69/mo ($69 monthly / $59 quarterly / $34.99 annual) | Meds NOT in membership; "as low as $0 with insurance" | Does NOT accept insurance for consults; **insurance for MEDICATION only**; Medicaid med-only in AZ,CA,CO,MD,MI,OH,PA |

**Providers with NO single published price (priceNotPublished=true in our index — do NOT quote a cash number)**

| Provider | Why no verified price | What exists (held, not published as verified) |
|---|---|---|
| Hers (menopause) | Sales LP shows NO price (intake-first) | SECONDARY only: oral from $79/mo, patches from $134/mo, each on a 12-month plan. "Highest verification risk in the set." |
| Nurx (Solstice) | HELD CONFLICT across live surfaces | "from $65.99/month" (nurx.com/menopause-hrt) vs "as low as $95/mo" (new.nurx.com/hrt); exact price quiz-gated |
| Sesame | HELD CONFLICT (JS-rendered/quiz-gated) | $69/mo (search-indexed, not in page text) vs $59/mo (HRT Watchdog Oct–Dec 2026) vs $49/mo (Costco) vs $54/$99 |
| Elevate MD (Cincinnati) | NO public price anywhere on women's/BHRT pages | "the set's clearest price-transparency negative"; 55-biomarker labs required (price not found); name-collision warning (not elevatemdclinic.com / elevatemycare.com) |
| Teladoc (comparator) | No dedicated self-pay menopause program | $89/visit is URGENT CARE, not a menopause price — do NOT use |
| Amwell (comparator) | Menopause/women's-health cash price not found | "$79 or less" Google Play figure is URGENT CARE — do NOT use |

### C. Coverage / Medicare — primary sources

| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Medicare telehealth from home | "Through December 31, 2027, Medicare covers telehealth services that you can get from anywhere in the U.S." (incl. your home) | [medicare.gov/coverage/telehealth](https://www.medicare.gov/coverage/telehealth) | no page date shown (2026 content) | 2026-12-29 | verbatim |
| Telehealth cost-sharing | "After you meet the Part B deductible, you pay 20% of the Medicare-approved amount for your doctor or other health care provider's services." "For most telehealth services, you'll pay the same amount that you would if you got the services in person." | [medicare.gov/coverage/telehealth](https://www.medicare.gov/coverage/telehealth) | no page date shown | 2026-12-29 | verbatim |
| Part B covers telehealth | "Medicare Part B (Medical Insurance) covers certain telehealth services." | [medicare.gov/coverage/telehealth](https://www.medicare.gov/coverage/telehealth) | no page date shown | 2026-12-29 | verbatim |
| Part D is a choice + formulary | "If you have Original Medicare, you can join a Medicare drug plan to get Medicare drug coverage." "If you join a drug plan, check your plan's drug list (also called a formulary)." | [medicare.gov/coverage/prescription-drugs-outpatient](https://www.medicare.gov/coverage/prescription-drugs-outpatient) | no page date shown (2026 cost figures) | 2026-12-29 | verbatim |
| HRT dispensed through Part D (prevalence) | Among ~10.9M senior Medicare women, estrogen-containing HT use fell from 11.4% (2007) to 5.5% (2020); dispensed/paid via Part D | Baik et al., *Menopause* 2024 — [PMC11465799](https://pmc.ncbi.nlm.nih.gov/articles/PMC11465799) | pub. 2024-03-09 | reused (see note) | secondary-to-us / verbatim-in-source |

> REUSED CITATION: the Baik 2024 link and the medicare.gov/coverage/telehealth link are already verified and in production in our repo — `src/lib/seeds/hrt-articles/medicare-menopause-telehealth-gap.ts` (the Medicare flagship, published 2026-12-28). I confirmed the medicare.gov telehealth quotes first-hand today (2026-12-29). I did NOT re-fetch Baik; reuse its figures from the flagship, which read it 2026-12-28.

### D. Clinical basics — FDA labels via DailyMed + The Menopause Society

| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Estradiol — indications | "Treatment of moderate to severe vasomotor symptoms associated with the menopause." / "Treatment of moderate to severe symptoms of vulvar and vaginal atrophy associated with the menopause." (also hypoestrogenism; prevention of osteoporosis) | DailyMed, Estradiol Tablet (Epic Pharma) — [setid 9333d92f](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9333d92f-2585-4b99-aaea-87c01c95125e) | label updated 2026-12-23 (ver. 14, 2026-12-25) | 2026-12-29 | verbatim |
| Estradiol — boxed warning headings | "ESTROGENS INCREASE THE RISK OF ENDOMETRIAL CANCER"; "CARDIOVASCULAR AND OTHER RISKS"; body text: "increased risks of myocardial infarction, stroke, invasive breast cancer, pulmonary emboli, and deep vein thrombosis"; "increased risk of developing probable dementia in postmenopausal women 65 years of age or older"; "should be prescribed at the lowest effective doses and for the shortest duration" | DailyMed, Estradiol Tablet (Epic Pharma) — [setid 9333d92f](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9333d92f-2585-4b99-aaea-87c01c95125e) | label updated 2026-12-23 | 2026-12-29 | verbatim |
| Progesterone — indications | "Progesterone capsules are indicated for use in the prevention of endometrial hyperplasia in nonhysterectomized postmenopausal women who are receiving conjugated estrogens tablets." / "They are also indicated for use in secondary amenorrhea." | DailyMed, Progesterone Capsule (Aurobindo) — [setid 7d73f08d](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7d73f08d-2de7-44b6-9e44-2d488fe02517) | "Revised: December 2026" (ver. current 2026-12-24) | 2026-12-29 | verbatim |
| Progesterone — estrogen+progestin risk | Warnings cover "Cardiovascular disorders" and "Breast Cancer"; Geriatric Use: "there was an increased risk of developing probable dementia in the estrogen plus progestin ancillary study when compared to placebo." | DailyMed, Progesterone Capsule (Aurobindo) — [setid 7d73f08d](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7d73f08d-2de7-44b6-9e44-2d488fe02517) | "Revised: December 2026" | 2026-12-29 | verbatim |
| Menopause Society — HT efficacy | "Hormone therapy remains the most effective treatment for vasomotor symptoms (VMS) and the genitourinary syndrome of menopause and has been shown to prevent bone loss and fracture." | 2022 Hormone Therapy Position Statement of NAMS (The Menopause Society), *Menopause* 29(7):767–794, PMID 35797481 — [pubmed.ncbi.nlm.nih.gov/35797481](https://pubmed.ncbi.nlm.nih.gov/35797481/) | pub. 2022-07 | 2026-12-29 (via NCBI BioC) | verbatim |
| Menopause Society — who benefits | "For women aged younger than 60 years or who are within 10 years of menopause onset and have no contraindications, the benefit-risk ratio is favorable for treatment of bothersome VMS and prevention of bone loss." | 2022 HT Position Statement, PMID 35797481 — [pubmed.ncbi.nlm.nih.gov/35797481](https://pubmed.ncbi.nlm.nih.gov/35797481/) | pub. 2022-07 | 2026-12-29 | verbatim |
| Menopause Society — less favorable | "For women who initiate hormone therapy more than 10 years from menopause onset or who are aged older than 60 years, the benefit-risk ratio appears less favorable because of the greater absolute risks of coronary heart disease, stroke, venous thromboembolism, and dementia." | 2022 HT Position Statement, PMID 35797481 — [pubmed.ncbi.nlm.nih.gov/35797481](https://pubmed.ncbi.nlm.nih.gov/35797481/) | pub. 2022-07 | 2026-12-29 | verbatim |
| Menopause Society — individualize | "Treatment should be individualized using the best available evidence to maximize benefits and minimize risks, with periodic reevaluation of the benefits and risks of continuing therapy." | 2022 HT Position Statement, PMID 35797481 — [pubmed.ncbi.nlm.nih.gov/35797481](https://pubmed.ncbi.nlm.nih.gov/35797481/) | pub. 2022-07 | 2026-12-29 | verbatim |

---

## Numbers for tables (with arithmetic shown)

All provider counts derived from `src/lib/menopause-access-index.ts` records (verified 2026-12-24; expansion 2026-12-25).

### Denominators
- Total provider rows = 20. Prescribing = 18 (winona, evernow, alloy, midi, maven, gennev, hers, hone, joi, pandia, nurx, wisp, sesame, plushcare, elektra, stella, interlude, elevatemd). Comparators = 2 (teladoc, amwell). **6 pilots + 12 expansion + 2 comparators = 20.**

### Insurance acceptance (prescribing 18, from `MENOPAUSE_INSURANCE.acceptanceStatus`)
- **Accepts insurance = 7**: evernow, midi, maven, gennev, pandia*, plushcare, elektra. (*Pandia accepts insurance for MEDICATION only, not the telehealth consult.)
- **Self-pay only / does not accept = 10**: winona, alloy, hers, hone, joi, nurx, wisp, sesame, interlude, elevatemd.
- **Held / not_verified = 1**: stella (marketing vs Terms contradiction).
- Check: 7 + 10 + 1 = 18. ✓
- Share cash-only among prescribing = 10 / 18 = **55.6%** (10 ÷ 18 = 0.5556).
- Share accepting any insurance = 7 / 18 = **38.9%** (7 ÷ 18 = 0.3889).

### Medicare (prescribing 18 — matches flagship article, cross-checked)
- Accept **Original Medicare = 0 / 18**.
- Bill **any Medicare = 1** (Elektra, select plans ~6 states).
- **Medicare Advantage only, Original Medicare refused = 2** (Maven, PlushCare).
- Say they take **no Medicare = 6** (winona, alloy, midi, nurx, wisp, sesame).
- **No published Medicare policy = 9** (evernow, gennev, hers, hone, joi, pandia, stella, interlude, elevatemd). Check: 1 + 2 + 6 + 9 = 18. ✓

### Medicaid (prescribing 18)
- Bill **any Medicaid = 2**: Elektra (select states) and Pandia (MEDICATION only, 7 states). All others say no or publish nothing.

### State-coverage spread (confirmed_available rows only; not_verified/null-state never counted — constraint §2)
- **Providers with verified availability = 11**: winona, evernow, alloy, midi, gennev, joi, wisp, plushcare, elektra, stella, interlude.
- **Providers with NO confirmed geography (not_verified) = 9**: maven, hers, hone, pandia, nurx, sesame, elevatemd + comparators teladoc, amwell. Check: 11 + 9 = 20. ✓
- Footprint labels (verbatim from index):
  - All 50 states + DC = evernow, alloy, midi, wisp, plushcare (5 providers)
  - All 50 states (no DC stated) = gennev, stella, interlude (3)
  - Winona = **37 states + Puerto Rico** (Utah removed per FAQ 2026-12-25; corrects earlier 38)
  - Joi = **49 states** (all except Mississippi, for estrogen/progesterone; testosterone narrower 34 states)
  - Elektra = **15 uniquely named states** (page claims 16; Tennessee listed twice — HELD count conflict)
- `coverageSummary()` derived aggregates: statesConfirmedAvailable = 52 jurisdictions (50 states + DC + PR — because the all-50+DC providers plus Winona's PR cover every jurisdiction); statesConfirmedUnavailable = 0. Phrase as **"52 jurisdictions (50 states + DC + Puerto Rico)"**, never "52 states" (Felix frontend-contract rule, in index comment).

### Cash-price ranges that CAN be stated (published, price-rankable)
- Lowest published entry points: Winona $0 visit (pay only for treatment, from $39/mo); Joi $0 intake; Alloy $49 one-time doctor fee; Wisp $33/mo (billed $99/quarter); PlushCare membership $19.99/mo; Pandia membership from $34.99/mo (annual).
- Self-pay visit fees (no insurance): Maven Hormone Care $140/visit; Stella $200 initial / $90 follow-up; Midi $250 / $150; Elektra $249 / $149; Gennev doctor $250 / $199; Evernow pay-per-visit $150.
- Typical in-network copay examples (insurance path, varies by plan): Maven ~$10/visit; PlushCare "$30 or less"; Stella marketing ~$45 (HELD).
- Arithmetic note for any "annual cash cost" row Sloane builds: Evernow annual-billed = $35/mo × 12 = **$420/yr** (index states "$420 per year"); quarterly = $39/mo → $117/3mo; Pandia annual = $34.99 × 12 = **$419.88/yr** (index states "$419.88/year"). Wisp $33/mo = **$99 per 3 months** (index states "$99 quarterly"). Show these as provider-stated, not re-derived beyond the check.

---

## Competitor read (top 5 for "menopause care online cost / who takes insurance")

Grounded on a live search 2026-12-29 (query: "menopause care online cost does insurance cover menopause telehealth providers"). These are the strongest organic/informational competitors; all are single-source or marketing pages, none holds a dated cross-provider cost+insurance dataset.

1. **HealthyWomen — "The benefits of using telehealth during menopause"** (healthywomen.org). Covers: general case for telehealth in menopause, convenience, access. Misses: no prices, no per-provider insurance table, no dates. Edge: we give named providers with dated cash vs insurance figures.
2. **Everlywell — "Online menopause treatment"** (everlywell.com/blog). Covers: what online menopause care is, a single brand's offering. Gets wrong/leaves out: self-promotional, no cross-provider comparison, no Medicare/Medicaid specifics. Edge: our 18-provider neutral comparison + methodology page.
3. **LifeMD — "How much does HRT cost"** (lifemd.com/learn). Covers: generic HRT cost ranges ("as little as $20/month … up to several hundred"). Misses: conflates its own pricing, no insurance-acceptance matrix, no state coverage. Edge: we separate cash price, insurance copay, and medication cost per provider and show which bill insurance.
4. **Forhers — "Does insurance cover HRT"** (forhers.com/blog). Covers: high-level "coverage varies by plan"; vendor blog. Misses: it's a provider marketing its own funnel; no competitor prices, no Medicare channel-gap finding. Edge: our data shows Hers itself publishes NO price (intake-first) — a transparency finding they won't report.
5. **Stella / Maven insurance & PR pages** (us.onstella.com/insurance; emarketer/medicaldaily on Maven payers). Covers: individual-provider insurance marketing ("$45 average copay," Maven adding insurers). Gets wrong/leaves out: single-provider spin; Stella's own Terms contradict its in-network marketing (our HELD conflict). Edge: we cross-check marketing against Terms and hold the contradiction instead of repeating the claim.

Also seen: an S3-hosted "cheapest menopause/perimenopause telehealth 2026" scraped list (undated, no methodology), and SWHR's "Menopause Care Guide: Utilizing Coverage" PDF (2025, a nonprofit patient guide — good for coverage framing, secondary). healthrx.com pricing-analysis pages (secondary aggregator).

**The gap / our edge (load-bearing):** No competitor publishes a **dated, cross-provider dataset that puts cash price, insurance acceptance, Medicare/Medicaid status and state coverage side by side with per-claim source URLs and read dates.** Every ranking result is either a single provider marketing itself or an undated listicle. Our Menopause Access Index is the only consolidated, verifiable, re-datable source — the North-Star "we are the source" asset. The article's defensible angle: "55.6% of the providers we track are cash-only, only 7 of 18 bill any insurance, and 0 of 18 take Original Medicare — here is the dated proof."

---

## Could not verify (left out)

- **Exact "from $X" for Hers, Nurx, Sesame, Elevate MD.** Held as `priceNotPublished` in our index (intake-first, quiz-gated, JS-rendered, or no public price). Do NOT state a single cash price for these four; describe them as "price not published" / "varies by surface." (Nurx $65.99 vs $95; Sesame $69 vs $59/$49; Hers $79/$134 secondary-only; Elevate MD none.)
- **Stella's insurance status.** HELD contradiction (marketing in-network ~$45 copay vs Terms 14-Aug-2025 cash-pay only). Report only the uncontested self-pay $200/$90; say insurance is unconfirmed.
- **Pandia state count (14 vs 15 vs 16) and TRICARE acceptance.** HELD conflicts across Pandia's own pages. Do not publish a Pandia state count or TRICARE status.
- **Elektra state count (16 claimed vs 15 uniquely named; TX ambiguity).** Publish "about 15 states," flag the conflict.
- **Maven $140 vs $150 framing.** $140/visit is current primary; older $150 two-visit "Essentials" framing held, not merged.
- **"Most commercial plans cover HRT" as a hard statistic.** No single government/primary source quantifies commercial-plan HRT coverage. Safe to say only: HRT drugs are coverable through commercial and Medicare Part D formularies when prescribed (Part D verbatim above); medication coverage depends on the specific plan formulary. Do not assert a percentage.
- **Exact count of Medicare-age US women wanting menopause care.** Flagship left this as "on the order of a million-plus" from Baik prevalence; keep that framing, do not invent a total.
- **Provider prices beyond the index.** bywinona, joinmidi, evernow, gennev, myalloy, mavenclinic, elektra, hims/hers are network-blocked here; kff.org does not resolve. No re-fetch attempted — index governs (see Blocked hosts).

---

## Safety and wording notes (for the medical reviewer / byline flag)

This article publishes WITHOUT a medical byline (cited facts only). Lines below would need Dr. Dolapihilla / Francheska Capistrano review BEFORE any byline is attached:

1. **Any clinical statement about who HRT is "for" or its risk/benefit.** Must be a direct, attributed quote from the FDA label or The Menopause Society 2022 statement — never our own clinical judgment. Keep "individualized… periodic reevaluation" and the <60 / within-10-years framing as verbatim quotes.
2. **Boxed-warning language.** If the article mentions estrogen risks, quote the label headings (endometrial cancer; cardiovascular; breast cancer; probable dementia in women ≥65) and the "lowest effective dose for the shortest duration" wording — do not paraphrase into advice.
3. **Compounded hormones = not FDA-approved.** Flag wherever relevant (house rules §2). In the index: Hone (compounded progesterone/Bi-Est/testosterone), Interlude (DHEA cream compounded), Nurx (estriol — no FDA-approved US product), Elevate MD ("BHRT," compounded status not stated — do not assume). Elektra explicitly prescribes "FDA-approved… not compounded" — a positive differentiator we can state.
4. **Interlude is LOCAL vaginal/urinary (GSM) only — NO systemic estrogen.** Never compare its $45/$39 pricing head-to-head with systemic-HRT providers as if equivalent care.
5. **Do not promise timing of symptom relief.** Hers LP says "4–6 weeks*" — that is a provider claim with an asterisk; attribute it, don't adopt it.
6. **Medicare telehealth is time-bound.** The "anywhere in the U.S. / your home" flexibility runs **through December 31, 2027** — always state the date; it narrows without further legislation.
7. **"Takes insurance" ≠ "covered for you."** Our index keeps three ideas separate: provider accepts insurance (a), a named insurer is supported (b), a given patient is covered (c — never asserted). Prose must not collapse them into "insurance covers it."
8. **No medical advice disclaimer** required on the page (house rules §2).
9. **No Trustpilot** anywhere (house rules §4). Social proof = our editorial data only.
10. **Do not import same-name practice data.** Elevate MD (Cincinnati, elevatemd.com) is NOT elevatemdclinic.com (Sarasota) or elevatemycare.com; Kindra (ourkindra.com) is NOT kindr.health.

---

## Internal-link candidates (3–4)

1. **/hrt/menopause-access-index** — the Index tool page (the data this article fronts). Primary CTA. (Route live: `src/app/(main)/[battleSlug]/menopause-access-index/page.tsx`.)
2. **/hrt/menopause-access-index/state-explorer** — "which providers operate in your state." Pairs with the state-coverage section.
3. **/hrt/menopause-access-index/methodology** — how we read/dated each provider; records compounded-vs-FDA-approved. Trust anchor.
4. **/hrt/articles/medicare-menopause-telehealth-gap** — the Medicare flagship (published 2026-12-28); the "0 of 18 take Original Medicare" deep-dive. Natural internal link from the Medicare section.
- Secondary options already in the vertical: **/hrt/articles/online-hrt-cost** and **/hrt/articles/how-to-get-hrt-online** (both referenced in the flagship).

---

## Suggested H2 outline

1. **What online menopause care actually costs in 2026** (lead with our number: of 18 providers we track, cash entry points from $0 visit / $33–$155/mo; self-pay visits $90–$250).
2. **Who takes insurance and who is cash-only** (7 of 18 bill any insurance; 10 of 18 are cash-only; Pandia = medication-only; Stella = unconfirmed).
3. **Does Medicare cover menopause telehealth?** (0 of 18 take Original Medicare; Part B covers telehealth from home through Dec 31, 2027; Part D covers the drugs — channel gap, not coverage gap. Link flagship.)
4. **Medicaid and commercial insurance for HRT** (only 2 of 18 bill any Medicaid; HRT drugs coverable via commercial/Part D formularies — plan-specific; no fabricated %).
5. **Cash vs insurance: which is actually cheaper?** (compare a self-pay visit to a copay; medication billed separately almost everywhere; compounded usually not coverable).
6. **Where you can get it: the state-coverage spread** (52 jurisdictions; all-50+DC vs Winona 37+PR vs Joi 49 vs Elektra ~15).
7. **What the FDA label and The Menopause Society say menopause HRT is for** (verbatim quotes; reviewer-flagged lines).
8. **How we verified this (and what we couldn't)** (dated reads, held conflicts, link methodology). 

---

## Blocked hosts (name for the operator; no silent substitution)
- Provider sites (network-blocked here, per brief; not re-fetched): joinmidi.com, bywinona.com, evernow.com, gennev.com, myalloy.com, mavenclinic.com, elektrahealth.com, forhers.com/forhims. Provider pricing taken from our verified index instead.
- **kff.org** — does not resolve in this environment (brief). Would be the ideal primary for commercial-plan coverage context; left out rather than substituted. Operator: please allow if we want a KFF coverage stat.
- No DailyMed, medicare.gov, pubmed/BioC blocks encountered — all fetched cleanly today.

---

### Hand-off
Status: **ready** → **Sloane**.
Strongest finding: of the 18 prescribing menopause telehealth providers in our operator-verified Menopause Access Index, only 7 bill any insurance, 10 are cash-only, and 0 accept Original Medicare — a dated, cross-provider cost-and-insurance dataset no competitor publishes.
Could not verify: single cash prices for Hers, Nurx, Sesame and Elevate MD (held as price-not-published/quiz-gated), Stella's insurance status, and any hard percentage for commercial-plan HRT coverage (no primary source; kff.org unreachable).
