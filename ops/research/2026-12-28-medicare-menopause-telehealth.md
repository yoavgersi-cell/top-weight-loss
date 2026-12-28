# 2026-12-28-medicare-menopause-telehealth — research
Date: 2026-12-28 · Author: Atlas · Status: ready · Next: Sloane
Brief: operator task (flagship investigative article — "the Medicare gap in menopause telehealth"). No `ops/briefs/` file exists for this task; the operator message is the brief of record.

## Question and scope
Build a verified evidence file for the thesis: the booming direct-to-consumer (DTC) menopause/HRT telehealth category is overwhelmingly cash-pay / out-of-network, so women on Medicare (and often Medicaid) largely cannot use **these specific services** with their coverage — they pay cash or are turned away.

**Accuracy guardrail (load-bearing).** The story is that the DTC telehealth **services** do not accept/bill Medicare — NOT that "Medicare doesn't cover menopause/HRT." Original (traditional) Medicare generally covers physician visits (Part B) and many HRT drugs (Part D) through a regular clinician/pharmacy. The gap is the **convenient telehealth layer**, which is cash-pay and shuts Medicare patients out of that channel. Do not overstate.

The spine is our own proprietary, dated dataset in `src/lib/menopause-access-index.ts` (operator reads 2026-12-24 and 2026-12-25). Internal-link targets (all live routes):
- Hub: `/[battleSlug]/menopause-access-index`
- State Explorer: `/[battleSlug]/menopause-access-index/state-explorer`
- Methodology: `/[battleSlug]/menopause-access-index/methodology`

---

## Verified facts

### A. OUR DATA — the moat (every figure traces to `src/lib/menopause-access-index.ts`)

| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Index frame | 18 prescribing providers + 2 benefit-gated comparators (Teladoc, Amwell; `rowClass:"comparator"`, never price-ranked). Counts below are the **18 prescribing** providers only. | `menopause-access-index.ts` `MENOPAUSE_PROVIDERS` / `coverageSummary()` | 2026-12-25 | 2026-12-28 | verbatim (our data) |
| **Original Medicare accepted** | **0 of 18** accept Original (traditional, fee-for-service) Medicare on a standard national basis. The single `medicare:"yes"` row (Elektra) is "select plans/states" and is not disambiguated as Original vs Advantage. | derived from `MENOPAUSE_INSURANCE` `medicare` field + `coverageConditions` | 2026-12-25 | 2026-12-28 | derived (arithmetic below) |
| Any Medicare acceptance at all | **1 of 18** — Elektra only, and only "select plans" in ~6 states (NY, CT, MA, FL, PA, NJ). | `MENOPAUSE_INSURANCE` elektra, `medicare:"yes"` | 2026-12-25 | 2026-12-28 | verbatim (our data) |
| Medicare Advantage ONLY (Original explicitly rejected) | **2 of 18** — Maven and PlushCare. Maven: "does not accept Medicaid, Medi-Cal, TRICARE, or original Medicare plans… does accept Medicare Advantage (Part C) plans." PlushCare: "Original Medicare Part B not accepted since 2026-01-01… some Medicare Advantage accepted." | `MENOPAUSE_EVIDENCE` maven (mavenclinic.com/hormone-care); `MENOPAUSE_INSURANCE`/`MENOPAUSE_PRICING` plushcare | 2026-12-25 | 2026-12-28 | verbatim (our data) |
| Explicitly do NOT accept Medicare at all | **6 of 18** `medicare:"no"` — Winona, Alloy, Midi, Nurx, Wisp, Sesame. | `MENOPAUSE_INSURANCE` | 2026-12-25 | 2026-12-28 | verbatim (our data) |
| Medicare status not publicly findable | **9 of 18** `medicare:"unknown"` — Evernow, Gennev, Hers, Hone, Joi, Pandia, Stella, Interlude, Elevate MD. (Most are cash-pay / self-pay-only; held `unknown` under index constraint §2 — "not_verified ≠ a confirmed negative.") | `MENOPAUSE_INSURANCE` | 2026-12-25 | 2026-12-28 | verbatim (our data) |
| Midi — hardest line | "Midi is not covered by Medicare or any Medicare-related insurance plan." "We cannot treat Medicaid or Medi-Cal patients at this time, **even as self-pay patients**." | joinmidi.com/chalenejohnson | read 2026-12-25 | 2026-12-28 | verbatim (provider page) |
| Maven — MA only | "Maven Hormone Care does not accept Medicaid, Medi-Cal, TRICARE, or original Medicare plans at this time." "does accept Medicare Advantage (Part C) plans." | mavenclinic.com/hormone-care | read 2026-12-25 | 2026-12-28 | verbatim (provider page) |
| PlushCare — dropped Original Medicare | "Original Medicare Part B NOT accepted since 2026-01-01 (also cannot take cash from Part B patients); some Medicare Advantage accepted." Medicaid not billed/out of network. | plushcare.com/condition/get-menopause-treatment-online | read 2026-12-25 | 2026-12-28 | verbatim (our data; Part-B-cash point secondary) |
| Elektra — the lone partial yes | In-network "select commercial plans by state"; Medicare "select plans/states (NY, CT, MA, FL, PA, NJ)"; Medicaid "select (NY, PA, NJ, + Aetna Better Health of IL)." Out-of-network cash: $249 initial / $149 follow-up. Acquired by Flo Health (announced 2026-12-03). | elektrahealth.com/lp/insurance-billing/ | read 2026-12-25 | 2026-12-28 | verbatim (our data) |
| Winona — flat refusal | "Out-of-network with all insurers including Medicare/Medicaid; does not bill insurance." | bywinona.com/online-menopause-specialists | read 2026-12-24 | 2026-12-28 | verbatim (our data) |
| Wisp | "Wisp is not contracted with Medicaid or Medicare at this time." | hellowisp.com/learn/faq | read 2026-12-25 | 2026-12-28 | verbatim (provider page) |
| Sesame | "we do not bill health insurance in order to keep prices affordable." Terms reportedly require certifying you are NOT a Medicare/Medicaid/TRICARE beneficiary (secondary, Sesame terms updated 2026-06-08 — verify before quoting as absolute). | sesamecare.com/service/menopause-treatment | read 2026-12-25 | 2026-12-28 | verbatim (does-not-bill) / secondary (certify clause) |
| Nurx | Self-pay only; "cannot serve patients enrolled in Medicare, Medicaid, Tricare or their affiliated managed care plans" (secondary, checked 2026-12-23; verify on terms before stating as absolute). | nurx.com/menopause-hrt | read 2026-12-25 | 2026-12-28 | secondary |
| **Medicaid accepted** | **2 of 18** `medicaid:"yes"` — Elektra (select: NY, PA, NJ + Aetna Better Health of IL) and Pandia (**medication only**, partner pharmacy, 7 states: AZ, CA, CO, MD, MI, OH, PA — NOT the telehealth consult: "Pandia Health does not accept insurance for the telehealth consults"). | `MENOPAUSE_INSURANCE` | 2026-12-25 | 2026-12-28 | verbatim (our data) |
| Medicaid refused | **7 of 18** `medicaid:"no"` — Winona, Alloy, Midi, Nurx, Wisp, Sesame, PlushCare. (Plus Maven evidence note says Medicaid/Medi-Cal not accepted, though its Insurance-row field is `unknown` — see §"Could not verify".) | `MENOPAUSE_INSURANCE` | 2026-12-25 | 2026-12-28 | verbatim (our data) |
| Business model | Of the 18, the dominant shapes are cash-subscription / self-pay-only. Only Elektra, Maven, Gennev, Midi, Evernow, PlushCare, Pandia bill any third-party insurance at all; and for several that billing excludes Medicare. | `MENOPAUSE_PROVIDERS` `businessModel` + `MENOPAUSE_INSURANCE` | 2026-12-25 | 2026-12-28 | derived (our data) |
| Held conflicts (do not publish as settled) | 4 providers carry unresolved conflicts relevant here: Stella (marketing "in-network, ~$45 copay" vs Terms 14-Aug-2025 "does not accept commercial health insurance… not enrolled with… Medicare and Medicaid; cash-pay basis"); Pandia (TRICARE accept vs not; state count 14/15/16); Nurx & Sesame (price conflicts). | `MENOPAUSE_CONFLICTS` | 2026-12-25 | 2026-12-28 | verbatim (our data) |

### B. MEDICARE POLICY CONTEXT — what Medicare DOES cover (makes the DTC gap the real story)

| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Part B covers telehealth — but provider must accept it | "Part B covers certain telehealth services." "Through December 31, 2027, Medicare covers telehealth services" "you can get from anywhere in the U.S., including your home." After the Part B deductible you pay 20% of the Medicare-approved amount. **Key:** the rendering provider must accept Medicare — a cash-only telehealth service simply is not in that lane. | [medicare.gov/coverage/telehealth](https://www.medicare.gov/coverage/telehealth) | no date shown on page | 2026-12-28 | verbatim (primary) |
| Telehealth flexibility timeline | Several Medicare telehealth flexibilities expired Sept 30, 2025 (shutdown lapse); the Consolidated Appropriations Act, 2026 (signed Feb 3, 2026) extended them **through Dec 31, 2027**; without further legislation they expire again after Dec 2027. | WebSearch synthesis of CMS/AMA/KFF (KFF explainer updated 2026-03-19) | 2026 | 2026-12-28 | secondary (KFF/AMA; medicare.gov confirms the Dec 31 2027 date) |
| Medicare covers menopause physician visits + HRT drugs | "Office visits for menopause are covered under Medicare Part B with original Medicare. Hormone therapy medications are typically covered by Medicare Part D prescription plans." (Original Medicare enrollees must add a separate Part D plan.) | [goodrx.com/insurance/medicare/does-medicare-cover-menopause-treatment](https://www.goodrx.com/insurance/medicare/does-medicare-cover-menopause-treatment) | 2026 | 2026-12-28 | **secondary** (use only to frame; the authoritative proof that Part D pays for HRT is the Baik study below) |
| PROOF Medicare Part D pays for HRT | CMS gave researchers "all available records of Medicare Parts A… B… C, and D"; among ~10.9 million senior Medicare women, 2007–2020, the proportion taking any estrogen-containing HT "dropped by half, from 11.4% to 5.5%." This is HRT dispensed and paid through Medicare Part D — direct evidence Medicare **does** cover HRT drugs for 65+ women. | Baik et al., *Menopause* 2024;31(5):363–371 — [PMC11465799](https://pmc.ncbi.nlm.nih.gov/articles/PMC11465799) / [PMID 38595196](https://pubmed.ncbi.nlm.nih.gov/38595196/) | 2024 (pub. 2024-03-09) | 2026-12-28 | verbatim (primary journal) |
| Medicare Advantage differs | MA plans "have some flexibility to offer additional benefits, including telehealth benefits, not routinely covered by traditional Medicare." (Explains why Maven/PlushCare take MA but not Original Medicare.) | KFF explainer via WebSearch; medicare.gov notes MA "may offer broader telehealth benefits" | 2026 | 2026-12-28 | secondary / verbatim(medicare.gov) |

### C. DEMOGRAPHICS — a real Medicare-age population wants menopause care

| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| HRT use extends well into Medicare age | 5.5% of senior (65+) Medicare women were still using estrogen-containing HT in 2020 (down from 11.4% in 2007), across ~10.9M women. 2020's 5.5% of a ~30M+ 65+ US-women population is on the order of a million-plus women — HRT use is not a fringe at 65+. | Baik et al., *Menopause* 2024 — [PMC11465799](https://pmc.ncbi.nlm.nih.gov/articles/PMC11465799) | 2024 | 2026-12-28 | verbatim (primary); population multiply = derived, left as "order of" (see Could-not-verify) |
| Women continue HT into their 70s | 2024 Toronto clinic sample (Menopause Society meeting): 110 women, mean age 71, still using HT, mean duration 18 years; main reasons vasomotor symptoms (55%), quality of life (29%). | Menopause Society 2024 presentation, via [eurekalert.org/news-releases/1115250](https://www.eurekalert.org/news-releases/1115250) | 2024 | 2026-12-28 | secondary (meeting coverage) |
| No universal age cutoff for HT | The Menopause Society's position: there is no universal age limit for discontinuing HT; women over 65 can continue with appropriate counseling and risk assessment. (The 2022 NAMS statement cautions the benefit–risk ratio is less favorable starting >10 yr post-menopause or after age 60 — a risk caveat, not a hard limit.) | 2022 NAMS Hormone Therapy Position Statement — [PMID 35797481](https://pubmed.ncbi.nlm.nih.gov/35797481/) | 2022 | 2026-12-28 | secondary wording (could not open the "no age limit" sentence verbatim — see Could-not-verify) |
| Average age of menopause | Pooled international median age of natural menopause ≈ 51 years; US figures commonly cited ~51–52; a 2024 IMS white paper gives a global meta-analytic mean of 48.8 years. Menopause onset is a decade-plus before Medicare eligibility, so symptoms and HT routinely overlap age 65. | WebSearch synthesis (IMS white paper [tandfonline 10.1080/13697137.2024.2394950](https://www.tandfonline.com/doi/10.1080/13697137.2024.2394950)) | 2024 | 2026-12-28 | secondary (no single primary opened verbatim) |

---

## Numbers for tables (with arithmetic shown)

**Denominator = 18 prescribing providers** (Teladoc + Amwell excluded as comparators per `rowClass`/`isPriceRankable`).

**Medicare (Original) acceptance:**
- Accept Original Medicare (standard basis): **0 / 18** = 0%.
- Accept ANY Medicare (Elektra, select plans/~6 states only): **1 / 18** ≈ 5.6%.
- Medicare Advantage ONLY, Original explicitly rejected: **2 / 18** (Maven, PlushCare) ≈ 11.1%.
- Explicit "no Medicare at all": **6 / 18** (Winona, Alloy, Midi, Nurx, Wisp, Sesame) ≈ 33.3%.
- Medicare status not publicly findable: **9 / 18** (Evernow, Gennev, Hers, Hone, Joi, Pandia, Stella, Interlude, Elevate MD) = 50%.
- Check: 1 + 2 + 6 + 9 = 18 ✓ (the "2 MA-only" sit inside the `medicare:"unknown"` field but are pulled out via `coverageConditions`; the 9 "not findable" excludes those 2 — i.e. 11 rows carry `medicare:"unknown"`, of which 2 are MA-only-with-Original-rejected and 9 are genuinely not findable). 1(yes) + 6(no) + 11(unknown) = 18 ✓ by raw field.

**Medicaid acceptance:**
- Accept Medicaid: **2 / 18** (Elektra select states; Pandia medication-only in 7 states, NOT the consult) ≈ 11.1%.
- Explicit "no Medicaid": **7 / 18** (Winona, Alloy, Midi, Nurx, Wisp, Sesame, PlushCare) ≈ 38.9%.
- Not findable: **9 / 18** = 50%.
- Check: 2 + 7 + 9 = 18 ✓.

**Suggested headline numbers for the article (all from the two checks above):**
- "0 of 18" accept Original Medicare on a standard basis.
- "Just 1 of 18" bills any Medicare at all, and only select plans in about 6 states.
- "Only 2 of 18" bill any Medicaid (one of those, Pandia, only for the medicine, not the visit).
- "Half (9 of 18) don't publish a findable Medicare policy" — honest, and itself a transparency finding.

**Baik prevalence (verbatim):** 11.4% → 5.5% of senior Medicare women on estrogen-containing HT, 2007→2020, "dropped by half." Do not round or drop the years.

---

## Competitor read (top 5 for "does Medicare cover menopause telehealth / HRT")

1. **GoodRx — "Does Medicare Cover Menopause Treatment?"** (goodrx.com). Covers: Part B visits + Part D drugs are covered; notes Midi self-pay caveat and Elektra cash first visit. Misses: no cross-provider data; no count; single-provider anecdotes, not a dataset. Edge: we quantify the whole category (0/18, 1/18) with dated per-provider sources.
2. **SWHR Menopause Care Guide – Utilizing Coverage (Sep 2025 PDF)** (swhr.org). Covers: how to use existing insurance benefits for menopause; advocacy framing. Misses: does not audit DTC telehealth brands' Medicare acceptance; no provider-level table. Edge: our named-provider acceptance matrix.
3. **Penn LDI — "Menopause care is growing but access remains unequal"** (ldi.upenn.edu). Covers: inequality angle; Medicaid enrollees ~47% more likely to go without menopause symptom treatment vs privately insured. Misses: focuses on insurance type/outcomes, not whether the DTC telehealth services bill Medicare. Edge: we connect the inequality thesis to a concrete, named cash-pay channel.
4. **LifeMD / HealthyWomen / Tamsen Fadal "7 telehealth options"** (lifemd.com, healthywomen.org, tamsenfadal.com). Covers: menopause telehealth is convenient; lists services. Misses: promotional listicles — silent on Medicare acceptance; some are the very cash-pay services in question. Edge: we report what they omit (who you can't use with Medicare).
5. **She Media "State-by-state guide to menopause insurance"** (ceros.com). Covers: state insurance mandates for menopause benefits. Misses: mandate-level, not provider-level; nothing on Medicare + DTC telehealth. Edge: our State Explorer + provider acceptance is a different, finer cut.

**Information gap = confirmed.** No existing article reports Medicare-acceptance **across** named menopause telehealth providers as a dated dataset. That is our angle's strength and the reason to cite us. Internal links: hub, State Explorer, methodology (all live, see scope).

---

## Could not verify (left out — do not guess)
- **Exact count of Medicare-age US women wanting menopause care.** The Baik 5.5% is verbatim; a clean "X million 65+ women on HRT" multiply needs a dated 65+ female-population denominator we did not pin to a primary source — left as "order of a million-plus," not a hard number.
- **NAMS "no universal age limit" exact sentence.** The claim is well-supported in Menopause Society coverage, but the BioC abstract of PMID 35797481 did not contain the verbatim "no age limit" wording, and the full statement PDF was not opened. Treat as secondary wording; do not put it in quotation marks as NAMS's exact words without opening the statement.
- **Verbatim US average menopause age from a single primary.** Cited as ~51–52 (pooled/median) from secondary synthesis; no single primary opened verbatim this pass.
- **Original-vs-Advantage split for Elektra's "select Medicare."** Our data says "select Medicare plans/states"; it does not say whether that includes Original Medicare fee-for-service or only MA. So "0 of 18 accept Original Medicare" is the safe statement; "1 of 18 accepts any Medicare" is the generous one. Do not claim Elektra takes Original Medicare.
- **Maven Medicaid field mismatch.** `MENOPAUSE_INSURANCE` maven row = `medicaid:"unknown"`, but the mavenclinic.com/hormone-care evidence note says Medicaid/Medi-Cal is NOT accepted. Primary wins; flagged so Sloane uses "does not accept Medicaid" for Maven and the writer doesn't trip on the stale field.
- **Nurx / Sesame Medicare absolutes** rest partly on secondary readings of terms pages (dated 2026-12-23 / terms 2026-06-08). Frame as "says it does not bill / cannot serve," not an independently reconfirmed absolute.
- **Stella** is a held contradiction (marketing "takes insurance" vs Terms "cash-pay only, not enrolled with Medicare/Medicaid"). Count Stella as `unknown`, never as "accepts" or "refuses."

---

## Safety and wording notes (for Sloane + medical reviewer)
- **Frame precisely, every time.** "These DTC telehealth services are cash-pay / don't bill Medicare" — NOT "Medicare doesn't cover menopause/HRT." Original Medicare covers Part B visits and Part D HRT drugs through a participating clinician/pharmacy (Baik proves Part D pays for HRT). The gap is the convenient telehealth channel.
- **"Doesn't bill Medicare" ≠ "the drug isn't covered elsewhere."** A Medicare patient can often still get the same HRT via a Medicare-accepting clinician + Part D pharmacy; what they lose is the DTC service's speed/convenience (and any cash they'd spend out of pocket).
- **Counts:** lead with "0 of 18 accept Original Medicare"; "1 of 18 (Elektra) bills any Medicare, select plans/~6 states." Do not inflate Elektra to "accepts Medicare" without the "select" qualifier.
- **Held conflicts** (Stella, Pandia TRICARE/state count, Nurx, Sesame) must be rendered as unresolved, not as settled facts (index constraint).
- **not_verified ≠ "doesn't offer it."** The 9 "unknown" Medicare rows mean we did not find a policy, not that the service is confirmed to refuse Medicare (index constraint §2). Most are cash-pay, so refusal is likely, but write it as "does not publish a Medicare policy / is cash-pay," not "confirmed refuses."
- **Compounded wording:** several providers prescribe compounded hormones (Hone, Interlude's DHEA cream, Elevate MD BHRT marketing). If the article names products, note compounded ≠ FDA-approved (house rules §2). Elektra and Pandia are explicitly FDA-approved-only; Winona/Alloy do not prescribe testosterone.
- **Interlude is GSM-local only** (no systemic estrogen) — don't lump it with systemic-HRT providers in any "they won't take Medicare" sentence without that caveat.
- **Telehealth-flexibility date** is a moving target: "through Dec 31, 2027" is current; frame as time-bound, not permanent.
- **Trustpilot:** no Trustpilot data anywhere (house rules §4) — none used here.

## Blocked hosts
- **www.kff.org** — `getaddrinfo ENOTFOUND` (not resolvable in this session). KFF's telehealth explainer is a strong secondary for the flexibility timeline; please allow it in the session network settings if the writer wants to cite KFF directly. I did NOT silently substitute — the medicare.gov primary confirms the "through Dec 31, 2027 / from your home" facts, and the timeline detail is carried as secondary (AMA/CMS synthesis) pending KFF access.
