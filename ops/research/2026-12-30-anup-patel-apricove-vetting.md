# 2026-12-30-anup-patel-apricove-vetting — research
Date: 2026-12-30 · Author: Atlas · Status: ready · Brief: direct task from Cleo (no `ops/briefs/` file); hand-off to Sloane

## Question and scope
Two jobs, both report-only, to inform a commercial-disclosure decision before any byline/profile for **Anup Patel, MD** (described as a board-certified internal medicine physician, founder of **Apricove**) publishes:
1. **What is Apricove?** Conflict-of-interest assessment — what it does/sells, whether it sells GLP-1 weight loss and/or hair loss (finasteride/minoxidil) or other treatments we cover/rank, and whether it competes with or could appear in our comparison/pricing/review pages. Grade the conflict (none / mild / significant) with reasoning.
2. **How to INDEPENDENTLY verify his credentials** — exact public lookup paths for board certification (ABIM/ABMS Certification Matters), state license, NPI, a verifiable affiliation and a legitimate headshot source. Flag disambiguation against same-named physicians. Do **not** assert any credential as verified unless a primary public source confirms it.

**Verification status: PENDING.** Nothing below establishes this person's credentials as verified. Several primary registries I need were blocked by this session's network policy (see Blocked hosts) and must be allowlisted before I can complete verification.

## Verified facts

> Read-method caveat: Apricove's own site (`apricove.co`) and the trademark/corporate/registry sources below are **policy-blocked for my fetchers** in this session (proxy HTTP 403 / host not allowed). The content was surfaced to me through the web-search tool's own rendering of those pages on 2026-12-30, not through a first-hand fetch I could date and quote from raw HTML. I therefore mark Apricove-site and aggregator facts **secondary** until the hosts are allowlisted and I (or the operator) read the primary page directly. This respects house-rule §1 (dated, linked primary source + read date) rather than overstating confidence.

| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Apricove is a physician-led online telehealth company | "online physician-led care provider for adults" offering "one-time and ongoing care" | apricove.co (home) — https://apricove.co/ | n/a (live marketing page) | 2026-12-30 | secondary (primary host blocked) |
| States served | North Carolina, Florida, Texas, Illinois | https://apricove.co/ | live | 2026-12-30 | secondary |
| Sells weight-loss (GLP-1-class) treatment | "physician-led weight management and prescription treatment when appropriate"; dedicated page "Weight Loss Medication Online in NC" (https://apricove.co/online-weight-loss-treatment-in-north-carolina/); plan "$39 per month"; "does not guarantee a particular amount or rate of weight loss" | apricove.co weight-loss pages | live | 2026-12-30 | secondary |
| Sells hair-loss treatment | "hair loss" listed under men's health and skin/hair services, alongside "Erectile dysfunction ... and other eligible men's-health needs" and "Acne, aging skin, eczema, rosacea, hair loss and other common conditions" | apricove.co services pages | live | 2026-12-30 | secondary |
| Broad condition list (14 numbered services) | weight loss; erectile dysfunction; hair loss; acne; aging/skin conditions; prescription refills; anxiety; contraception; menopause care; TRT; annual labs; cold sore care; high blood pressure; high cholesterol | apricove.co | live | 2026-12-30 | secondary |
| Scope claim | "40+ conditions"; "Free consults"; other visits "start at $29"; "$29 for prescription refills and $39 for other visits"; "you only pay if you're treated" | apricove.co | live | 2026-12-30 | secondary |
| Certification claim (company, not physician) | "completed LegitScript's healthcare certification process" | apricove.co | live | 2026-12-30 | secondary |
| Corporate entity | APRICOVE, PLLC — North Carolina; trademark application "APRICOVE" filed 2026-11-23, status live/pending, not yet assigned to an examiner; classes listed as medical, beauty and agricultural services | trademarkia (APRICOVE, s/n 50232535) — https://www.trademarkia.com/apricove-50232535 ; owner page https://www.trademarkia.com/owners/apricove-pllc | filing 2026-11-23 | 2026-12-30 | secondary |
| Florida corporate record | "APRICOVE LLC" and "APRICOVE, PLLC" under one document number, status "CROSS RF" (cross-reference) | FL Sunbiz — https://search.sunbiz.org/ | live | 2026-12-30 | secondary |
| **Founder identity NOT confirmed** | No source I could reach names "Anup Patel, MD" as Apricove's founder. The apricove.co "/medical-experts/" page (https://apricove.co/medical-experts/) exists but is blocked; search did not surface the founder's name from it. | — | — | 2026-12-30 | could not verify |

### Disambiguation leads (unconfirmed — do NOT treat as the Apricove founder yet)
| Candidate | Why it might match | Why it's only a lead |
|---|---|---|
| **Anupkumar Patel, MD** — internal medicine, ECU Health, Greenville, **North Carolina** | IM specialty + NC matches Apricove, PLLC's NC registration | Surfaced only as a directory snippet (vitals.com — blocked for me); name is "Anupkumar," not stated "Anup"; no stated Apricove link |
| **Anup Patel, MD**, NPI **1770719510**, Florida (Optum listing) | FL is an Apricove state | Optum page gave no specialty/bio detail; no Apricove link; NPI not independently confirmed to this person |

### Disambiguation — the same-named physician to EXCLUDE
| Person | Identifying detail | Verdict |
|---|---|---|
| **Anup Patel, MD** — pediatric **neurologist/epileptologist**, Associate Chief Quality Officer at **Nationwide Children's Hospital**, Professor of Clinical Pediatrics & Neurology at Ohio State; child-neurology fellowship Vanderbilt 2003–2006 | Doximity pub `anup-patel-md-0d477f97` — https://www.doximity.com/pub/anup-patel-md-0d477f97 | This is the "well-known Anup Patel" the brief warned about. **Not** an internal-medicine physician and **not** the Apricove founder. Any credential, bio or headshot pulled for this neurologist would be the wrong person. |

## Numbers for tables (with arithmetic shown)
Not a data-table research task — no trial figures or prices to compute for a page. One cross-check relevant to the decision:
- **Overlap count — Apricove services vs. our coverage:** Apricove sells weight-loss/GLP-1 **and** hair loss (finasteride/minoxidil). Both are exactly the two topics the contributor is proposed to write on (plus "related internal-medicine topics"). Overlap = 2 of 2 proposed topic areas = **100% of his proposed commentary scope sits on products his own company sells.** (Derived from the Apricove condition list above and the task's stated topics.)
- Our weight-loss review/index set already covers 14 named GLP-1 providers (bmimd, wellmedr, altrx, ro, trimrx, medvi, wellorithm, shed, sprout, eden, directmeds, skinnyrx, embody, found — `src/data/reviews/index.ts`). Apricove is a direct market peer and a **potential future entrant** to that set and to the GLP-1 Price & Trust Index.

## Competitor read
Not applicable — this is an internal vetting task, not a page targeting a search query, so there is no SERP competitor set to analyse.

## Conflict-of-interest assessment — **SIGNIFICANT**
Reasoning:
1. **Direct product overlap.** Apricove sells prescription **weight-loss (GLP-1-class)** treatment and **hair-loss** treatment — the exact two categories of the proposed commentary. Editorial commentary by a company founder on the product categories his company sells is a textbook conflict.
2. **Competitor to providers we rank.** Apricove is a physician-led telehealth provider operating in the same weight-loss market as the 14 providers in our review registry and the GLP-1 Price & Trust Index. It is new (NC PLLC; trademark filed 2026-11-23) and small (4 states), but it is a peer and a plausible future index entrant. His bylined/quoted opinion could be read as steering readers on comparison, pricing or review pages where his own company competes.
3. **He is the founder, not an arm's-length clinician** — the strongest form of commercial interest (ownership), not merely employment.

This is **not** "none" and **not** "mild." Per house rules §1 (integrity is the moat; affiliate/commercial relationships never decide findings) and §4 (provider fairness), if this collaboration proceeds it needs, at minimum:
- A clear, prominent **financial-interest disclosure** naming Apricove as his company on every piece he touches.
- **Hard placement limits:** keep his commentary **off** GLP-1 and hair-loss comparison, pricing, ranking and provider-review pages, and off the Price & Trust Index — i.e. anywhere Apricove is or could be a ranked/compared entity. Confine any contribution to general educational/clinical explainer context with disclosure.
- If Apricove is ever added to our provider set or index, his commentary on that vertical should be removed or walled off entirely.
- Contributor ≠ reviewer (per `src/data/contributors.ts`): he must never appear as a medical reviewer or carry a "reviewed for medical accuracy" byline.

## Could not verify (left out — do NOT state as fact)
- **That "Anup Patel, MD" is Apricove's founder.** No reachable source names him as founder; the apricove.co `/medical-experts/` page is blocked.
- **Board certification in internal medicine** (ABIM). Not confirmed — Certification Matters (ABMS) was blocked.
- **State medical license** (which state, status). Not confirmed — state board lookups not performed.
- **NPI entry tied to this person.** NPI 1770719510 (FL) is only a lead from a directory listing; NPPES was blocked.
- **That the NC ECU Health "Anupkumar Patel, MD" is the same person as the Apricove founder.** Unconfirmed.
- Apricove's primary-source service list, pricing and LegitScript status read first-hand from its own site (host blocked; figures above are search-rendered, marked secondary).

## Verification checklist for the operator (exact public sources)
Run these once the hosts are allowlisted (or from an unrestricted machine). Confirm **each** item matches THIS person: an **internal-medicine** physician who is **Apricove's founder** — not the Nationwide Children's pediatric neurologist, and not any other "Anup Patel."
1. **Confirm founder identity first.** Read `https://apricove.co/medical-experts/` (and the home page `https://apricove.co/`): get his exact legal name, stated credentials, NPI if shown, headshot, and the states he is licensed in. Everything else keys off this.
2. **Board certification (ABIM / ABMS):** ABMS Certification Matters — `https://www.certificationmatters.org/find-my-doctor/` (name + state). Cross-check ABIM directly at `https://www.abim.org/verify-physician/` (ABIM Physician Verification). Record exactly what the verifier returns (certified / not certified / not found) — do not assert "board-certified" unless it shows certified in **Internal Medicine** for this individual.
3. **NPI:** NPPES registry — `https://npiregistry.cms.hhs.gov/search` (name/state) or API `https://npiregistry.cms.hhs.gov/api/?version=2.1&first_name=Anup&last_name=Patel`. Also check the specific lead NPI `1770719510` (FL) at `https://npiregistry.cms.hhs.gov/api/?version=2.1&number=1770719510`. Confirm taxonomy = Internal Medicine and location aligns with Apricove.
4. **State medical license:** match to Apricove's states. North Carolina Medical Board — `https://portal.ncmedboard.org/verification/search.aspx` (Apricove, PLLC is NC). If the FL NPI is the match, also Florida DOH — `https://mqa-internet.doh.state.fl.us/MQASearchServices/HealthCareProviders`. Texas Medical Board and Illinois IDFPR if he is the treating physician there. Record license number and status.
5. **Affiliation + headshot:** his own Apricove `/medical-experts/` page or practice page is the legitimate source for both (a contributor's own practice is acceptable per house rules). A LinkedIn profile, if found and matching, can corroborate. Do not reuse any image/bio from the Nationwide Children's neurologist.
6. **Disambiguation gate:** reject any record whose specialty is neurology/pediatrics, or that ties to Nationwide Children's Hospital / Ohio State, as the wrong person.

## Safety and wording notes
- Contributor ≠ medical reviewer. If added, he goes in `src/data/contributors.ts` with `verified: true` **only after** steps 1–6 confirm against primary sources; `affiliation` ("Apricove") only once verified. Never into `src/data/reviewers.ts`.
- Any physician commentary on GLP-1 weight loss must keep house-rule §2 wording: compounded products are not FDA-approved; trial figures are averages at the trial assessment point (STEP 68 weeks, SURMOUNT 72 weeks), never a promised timeline; name product + formulation for approval claims.
- "LegitScript certified" is a claim about the **company**, not the physician's credential; keep the two separate.
- Nothing on the site is medical advice.

## Blocked hosts (must be allowlisted for me to complete verification; none substituted silently)
- `apricove.co` and `apricove.com` — proxy HTTP 403 (policy block); `apricove.co` is the real site. **Primary source for the conflict assessment and founder identity.**
- `npiregistry.cms.hhs.gov` — NPI/NPPES registry (API + UI).
- `www.optum.com` — directory listing for the FL "Anup Patel, MD" lead.
- `www.certificationmatters.org` — ABMS board-certification verifier.
- `www.trademarkia.com` — trademark/owner records.
- `www.vitals.com` — directory listing for the NC "Anupkumar Patel, MD" lead.
- `www.doximity.com` — read via search only; profile is for the EXCLUDED neurologist.
- Not yet tried directly (give me these too, or verify yourself): `www.abim.org`, `portal.ncmedboard.org`, `mqa-internet.doh.state.fl.us`, `search.sunbiz.org`.

---
## Verification outcome (2026-12-31 / 2027-01-01)
- **NPPES (primary source, gov):** NPI 1740691310 = Dr. Anupkumar K Patel, M.D.; primary taxonomy Internal Medicine (207R00000X); active NC license 2019-01978; status A. Identity + licensure + specialty CONFIRMED. Disambiguation resolved (NOT the pediatric neurologist).
- **ABMS board certification:** confirmed by operator via certificationmatters.org (manual check).
- **Apricove affiliation:** corroborated at apricove.co/medical-experts (Board-Certified, Internal Medicine, LSU Shreveport).
- **Physician approval:** Dr. Patel approved the contributor profile, all 3 quotes, and attribution in writing; requested apricove.co link; headshot to follow.
- **Shipped:** PR #789 — /contributors/anup-patel profile (verified:true), 3 verbatim quotes, "With expert commentary by" byline, directory flipped to index. Conflict managed: commentary on clinical-education sections only, prominent Apricove disclosure. Headshot pending (default avatar live).
