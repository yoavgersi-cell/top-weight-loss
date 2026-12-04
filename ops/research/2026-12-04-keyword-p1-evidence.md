# keyword-p1-evidence — research
Date: 2026-12-04 · Author: Atlas · Status: ready · Next: Sloane · Brief: scratchpad/2026-12-03-keyword-brand-ai.md (Cleo's map, P1 items 1, 3, 7, 4, 8, 2)

House rules and research-method loaded first. No Trustpilot data used. Compounded semaglutide and tirzepatide are not FDA-approved; that line carries on every mention. Nothing here is medical advice.

**Two kinds of reads below.** (a) FRESH reads I made 2026-12-04 (UTC), marked "read Dec 4". (b) REUSE of citations already verified in this repo by earlier Atlas passes — the provider terms/refund/FAQ quotes in `src/data/how-to-cancel-telehealth-glp1-subscription.ts` (read Nov 22), `ops/research/2026-11-24-eden-evidence.md` (read Nov 24), `src/data/articles.ts` welludr Q&A (read Nov 29), `ops/research/2026-11-22-eden-trimrx-evidence.md` (read Nov 22) and `ops/research/compounded-semaglutide-going-away.md` (read Nov 18). Reuse is allowed by research-method §4; each reused fact names its source file and original read date. I re-confirmed on Dec 4 that the provider URLs still resolve (see §Blocked/host status), so the quotes are current to within the stated read dates.

---

## 1. Question and scope (from Cleo's map, re-ordered to the operator's priority)
1. CANCEL / REFUND per brand — altRx, TrimRx, embody, Eden, welludr: exact cancel path + refund terms, quoted from each provider's own site, dated. Say explicitly where no refund policy is stated.
3. welludr = wellmedr RENAME — primary source and DATE of the rename.
7. SAME-COMPANY (altRx / embody / TrimRx / Medvi): only assert a corporate link on hard primary evidence; otherwise say it is unproven. Document each site's named operating entity and any shared pharmacy/prescriber.
4. Which big telehealth brands sell compounded GLP-1 TODAY — Hims, Hers, Ro, Noom, WeightWatchers — dated read of each brand's own page + current FDA compounded status.
8. TrimRx fact set — pharmacy/prescriber, compounded tirzepatide y/n, membership/hidden fees, US company y/n, Wegovy pill y/n, from TrimRx's own site.
2. STORAGE / EXPIRY / INJECTION — brand-label storage (Ozempic, Wegovy, Mounjaro, Zepbound) from DailyMed, USP <797>/<795> beyond-use dating for compounded, and label injection-site-reaction wording.

Verification status at a glance:
- **Fully verified:** Item 2 brand-label storage (all 4 labels), item 2 injection-site reactions (all 4 labels), item 8 (all but TrimRx cancel/refund), item 1 for altRx/embody/welludr/Eden, item 7 entity mapping.
- **Partial:** Item 7 (shared OpenLoop network proven for altRx+embody; welludr OpenLoop link NOT on current terms — see note), item 2 compounded beyond-use dating (28-day multi-dose default documented but no verbatim primary quote — USP paywalled, Joint Commission blocked).
- **Unverified / left out:** Item 3 rename DATE (no primary announcement exists), item 1+8 TrimRx cancel/refund terms (JS app / 429), item 4 ALL five big brands' own pages (every host blocked — see §Blocked).

---

## 2. Verified facts

### 2A. CANCEL / REFUND per brand (Item 1)

| # | Brand | Fact | Exact quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|---|---|
| 1 | altRx | Cancel path | "To cancel, contact patient support at care@altrx.com or +1 607-601-6969 and request cancellation, or cancel through your online account/patient portal." | https://altrx.com/refund-cancellation-policy | Last Updated Aug 25, 2026 | Nov 22 (repo: how-to-cancel data file); URL live Dec 4 | verbatim (reuse) |
| 2 | altRx | Cutoff | "Cancellation requests must be received at least 72 hours prior to your next billing date in order to stop the next charge. If your request is received inside that 72-hour window, your Subscription Service will be charged ... that charge is non-refundable ..." | same | Aug 25, 2026 | Nov 22; live Dec 4 | verbatim (reuse) |
| 3 | altRx | Refund | "ALL PAYMENTS FOR THE SUBSCRIPTION SERVICES ARE FINAL AND NON-REFUNDABLE AT THE TIME OF PURCHASE." Medications "non-returnable and non-refundable under all circumstances." Exception: if the provider finds you "not clinically eligible," refund "for any unused portion of the amount paid for the then-current term," less services already used. | https://altrx.com/refund-cancellation-policy ; https://altrx.com/terms-and-conditions | refund Aug 25, 2026; terms May 6, 2026 | Nov 22; live Dec 4 | verbatim (reuse) |
| 4 | embody | Cancel path | "contact patient support at support@joinem.co or +1 (347) 269-4270 and request cancellation, or cancel through your online account/patient portal." Terms add cancel "by replying to any email communications sent from Embody." | https://joinem.co/pages/refund-policy ; https://joinem.co/pages/terms-conditions | refund Aug 25, 2026; terms Apr 24, 2026 | Nov 22; joinem.co live Dec 4 | verbatim (reuse) |
| 5 | embody | Cutoff + refund | "The cancellation and refund text matches altRx's word for word" — same 72-hour cutoff; same "ALL PAYMENTS ... FINAL AND NON-REFUNDABLE"; same not-clinically-eligible partial-refund exception. | same embody docs | same | Nov 22; live Dec 4 | verbatim (reuse) |
| 6 | welludr | Cancel path | "Cancel any time in your account, by emailing [support address on the terms page], or by calling 1-888-397-6905 (8 AM to 8 PM ET)." Refund policy adds a portal message ("Cancel my subscription") and "A voicemail clearly requesting cancellation will be treated as a cancellation request." "No retention conversation or administrative approval is required." | https://www.wellmedr.com/pages/terms-conditions ; https://www.wellmedr.com/pages/refund-and-cancellation-policy | terms "Last updated Oct 16, 2026"; refund policy shows no date | Nov 22 & 29 (repo); terms URL re-read Dec 4 (entity confirmed, §2C) | verbatim (reuse) |
| 7 | welludr | Cutoff (two docs disagree) | Terms: cancel "at least two (2) days before your scheduled renewal date," effective "at the end of your current billing period." Refund policy: "You may cancel automatic renewal at any time," effective "at the timestamp our system receives" the request — no cutoff stated. Neither says it overrides the other. | same two welludr pages | terms Oct 16, 2026; refund policy undated | Nov 22; live Dec 4 | verbatim (reuse) |
| 8 | welludr | Refund | "Documented clinical services already performed and patient-specific medication for which Medication Fulfillment Start occurred are nonrefundable ... Every objectively unearned or unfulfilled portion will be refunded ..." Terms: "Medication is not refundable once shipped." If the initial clinician does not approve: "full initial checkout payment will be refunded automatically within seven business days." "The first membership month is non-refundable." | welludr terms + refund policy | Oct 16, 2026 / undated | Nov 22 & 29 | verbatim (reuse) |
| 9 | welludr | Guarantee conflict | Plan page card "MONEY BACK GUARANTEE" reads "IF YOU DON'T LOSE WEIGHT IN 90 DAYS WE WILL REFUND 100% OF YOUR MONEY !" — but the Terms, Refund Policy and FAQ do not describe that guarantee and no terms attach to the card. | https://www.wellmedr.com/pages/get-started-weight-loss | read Nov 29 (repo articles.ts) | Nov 29 | verbatim (reuse); flag: banner vs written policy mismatch |
| 10 | Eden | Cancel path | "You may cancel your subscription at any time through your Account Settings or by contacting Customer Support." California clause: "by logging into your account settings or contacting [email] at least forty-eight (48) hours in advance." FAQ: "You can pause or cancel from your patient portal. Orders that have already been sent to the pharmacy may not be cancellable ..." | https://www.eden.health/policies/refund-policy ; Eden Terms of Service | Terms "Date of last revision: November 16, 2026" | Nov 24 (repo eden-evidence) | verbatim (reuse) |
| 11 | Eden | Cutoff | Terms s.3: "To avoid charges for your next shipment, cancellations must be processed before your next scheduled billing date. For the Eden Membership Program, cancellations must be submitted at least forty-eight (48) hours before your next renewal date ..." | Eden Terms s.3 | Nov 16, 2026 | Nov 24 | verbatim (reuse) |
| 12 | Eden | Refund | s.4 "No Refunds": "all charges are non-refundable, except as provided at checkout ... with respect to the initial membership fee when no prescription is issued following your intake evaluation. We cannot accept returns of prescription products." s.15: prorated refund if Eden "cannot fulfill a treatment plan due to supply shortages, FDA regulations, or other factors ..."; "Refunds will be processed within 30 days of an approved request." | Eden Terms s.4, s.14, s.15 | Nov 16, 2026 | Nov 24 | verbatim (reuse) |
| 13 | Eden | 15%-in-6-months warranty | Pricing page: "Follow the plan, lose at least 15% in 6 months or get your money back." Terms s.17 conditions include 26 consecutive weekly doses, a weekly post in Eden's private Facebook group, two scale videos, "The final eligibility decision will be made at the sole discretion of Eden," and refund "limited to the amounts you paid for the eligible plan over the first six months." | Eden Terms s.17 + pricing page | Nov 16, 2026 | Nov 24 | verbatim (reuse) |
| 14 | TrimRx | Cancel/refund TERMS | **COULD NOT VERIFY.** The /glp1 page shows only the marketing line "Cancel Before Your Next Billing Cycle" with no steps, deadline or refund wording. The terms/refund pages are a JS app that renders blank through the proxy; trimrx.com/terms-and-conditions returned HTTP 429 on Dec 4. No refund policy text is readable. | https://trimrx.com/glp1 (marketing only); https://trimrx.com/terms-and-conditions (429) | undated / 429 | Dec 4 (fresh); Nov 22 (repo, same result) | **UNVERIFIED** — state TrimRx cancel/refund as "not readable from TrimRx's own terms as of Dec 4, 2026" |

Cross-provider cancel/refund summary table (all reuse, read Nov 22 unless noted): the repo's `how-to-cancel-telehealth-glp1-subscription.ts` holds the full 7-provider table (altRx, embody, welludr + HealthRx, DirectMeds, REX MD, Collective). Cutoffs found: **72 h** (altRx, embody), **2 days / 48 h** (welludr terms, DirectMeds), **12 h** (REX MD); welludr refund policy and HealthRx/Collective month-to-month state no hour count. **No provider promises a refund for medication already received.**

### 2B. welludr = wellmedr RENAME (Item 3)

| # | Fact | Exact quote / finding | Source | Doc date | Read | Confidence |
|---|---|---|---|---|---|---|
| 15 | Legal entity today | "Wellmedr LLC and its affiliates ('Wellmedr,' 'we,' 'us,' or 'our') operate the website at www.wellmedr.com." Contact/arbitration address: "Wellmedr LLC, 7901 4th Street North, Suite 300, St. [Petersburg]". | https://www.wellmedr.com/pages/terms-conditions | "Last updated Oct 16, 2026" | **Dec 4 (fresh)** | verbatim |
| 16 | Brand shown vs domain | Pages are branded "welludr." while the domain is wellmedr.com and the legal entity is Wellmedr LLC. The site does NOT explain a name change anywhere we read (home, plan, FAQ, Terms, Refund Policy, privacy, contact, about). | repo articles.ts (welludr Q&A, read Nov 29); welludr Terms (Dec 4) | — | Nov 29 + Dec 4 | verbatim (reuse + fresh) |
| 17 | Rename announcement / DATE | **COULD NOT VERIFY.** No primary announcement of a wellmedr→welludr rename exists on the site or in external search (WebSearch Dec 4 returned only third-party review pages; none mentions a rename). The site gives no date. | WebSearch Dec 4; welludr own pages | — | Dec 4 | **UNVERIFIED — do not state a rename date** |

**Quotable entity fact (what Sloane CAN say, sourced):** "The brand shown is welludr, the web address is www.wellmedr.com, and the Terms name Wellmedr LLC (7901 4th Street North, Suite 300, St. Petersburg, FL) as the legal entity. The site does not explain the name change, which is why we write 'formerly wellmedr' (welludr Terms and Conditions, read Dec 4, 2026)." Do NOT assert a rename date.

### 2C. SAME-COMPANY — operating entity, prescriber, pharmacy (Item 7)

| # | Brand | Operating entity (own document) | Who prescribes | Who fills | Source | Read |
|---|---|---|---|---|---|---|
| 18 | altRx | "altRx provides the technology platform and administrative services and does not provide medical services." (About page does NOT currently name a legal LLC; footer only "© 2026 altRx.") Legal entity per FDA: **Trinity HealthCare Supply, LLC dba altRx** (warning letter 728236). | "OpenLoop Healthcare Partners, PC and its affiliated professional medical practices" | "state-licensed 503A compounding pharmacies within the altRx pharmacy network, including: RedRock Pharmacy 1240 E 100 S #220, St[.] ..." | https://www.altrx.com/about (Dec 4); FDA letter https://www.fda.gov/.../trinity-healthcare-supply-llc-dba-altrx-728236-06082026 (June 8, 2026) | **Dec 4 (fresh)** + Nov 22 (repo) |
| 19 | embody | "Modern Metabolic Medicine, Inc." ("'we', 'us', 'our' and 'Embody' refer to Modern Metabolic Medicine, Inc."; platform "owned and operated by Modern Metabolic Medicine, Inc.") | "OpenLoop Health, a network of US-licensed doctors ... an OpenLoop Health clinician will meet with an individual after checkout" | "Independent third-party pharmacies" | https://joinem.co/pages/terms-conditions | **Dec 4 (fresh)** |
| 20 | welludr | "Wellmedr LLC and its affiliates ... operate the website at www.wellmedr.com." | Terms name only "independent medical groups ... that employ or contract with licensed physicians" — **OpenLoop is NOT named in the current (Dec 4) Terms.** | welludr refund policy names "Logos Pharmacy, Emerald Compounding Pharmacy and Center City Pharmacy, varying by treatment and location" (repo, Nov 29) | https://www.wellmedr.com/pages/terms-conditions | **Dec 4 (fresh)** |
| 21 | TrimRx | "a technology and administrative services platform" (terms); /glp1: "TrimRx does not practice medicine or prescribe medications"; "does not sell, dispense, or ship any branded medications." | "independent licensed provider" / "licensed medical providers" (repo: terms say "independent, affiliated physician groups" — not re-readable Dec 4, 429) | "a state-licensed sterile compounding pharmacy" (not named on /glp1) | https://trimrx.com/glp1 (Dec 4); https://trimrx.com/terms-and-conditions (repo Nov 22) | Dec 4 (fresh /glp1) |
| 22 | Medvi | **MEDVi, LLC dba MEDVi** (per FDA warning letter 721455, Feb 20, 2026; medvi.io). Medvi's own site unreachable (502/403). | Not confirmed from Medvi's own documents | Not confirmed from Medvi's own documents | FDA letter https://www.fda.gov/.../medvi-llc-dba-medvi-721455-02202026 | Nov 22 (repo) |

**Same-company conclusion (what the evidence supports):**
- Five **different** named operating entities: altRx (tech platform "altRx"; FDA names Trinity HealthCare Supply, LLC), embody (Modern Metabolic Medicine, Inc.), welludr (Wellmedr LLC), TrimRx (unnamed "technology and administrative services platform"), Medvi (MEDVi, LLC). **No shared parent entity and no shared address appears in any of these documents.**
- **Shared prescriber network is proven only for altRx and embody**, which both name **OpenLoop** on their own pages (read Dec 4). 
- **CORRECTION FLAG for Sloane:** the repo's `glp1-providers-same-company.ts` (dated Nov 2) says welludr's privacy policy names OpenLoop, and `src/data/articles.ts` (Nov 29) later says OpenLoop could NOT be found on welludr pages and the claim was removed. On my fresh Dec 4 read, welludr's **Terms** name only "independent medical groups," not OpenLoop. So the live article's claim that "altRx, embody and welludr each name OpenLoop" is **not currently supported for welludr**. Sloane should soften to "altRx and embody both name OpenLoop; welludr names 'independent medical groups' and does not name OpenLoop on the pages we read (Dec 4)."
- **Common ownership of altRx / embody / TrimRx / Medvi is UNPROVEN.** A shared clinician network (OpenLoop) is an ordinary telehealth structure, not evidence of shared ownership. Do not assert they are the same company or "sister brands."

### 2D. Big telehealth brands — compounded GLP-1 TODAY (Item 4)

| # | Brand | Finding | Source | Read | Confidence |
|---|---|---|---|---|---|
| 23 | Hims / Hers / Ro / Noom / WeightWatchers | **COULD NOT VERIFY from each brand's own page.** hims.com returns HTTP 403 (Cloudflare bot block). forhers.com, ro.co, noom.com, weightwatchers.com do not resolve via WebFetch and fail the proxy allowlist (CONNECT 403). No brand's own current offering could be read. | see §Blocked | Dec 4 | **UNVERIFIED — leave out per house-rule 1; request allowlisting** |
| 24 | FDA compounded status (the shortage-resolution context) | "FDA has determined the shortage of semaglutide injection products ... is resolved." [2/21/2025]. "FDA has issued a new decision determining the tirzepatide injection shortage is resolved." [12/19/2024]. "Tirzepatide and semaglutide do not currently appear on the 503B bulks list or on FDA's drug shortage list." (4/1/2026). | https://www.fda.gov/drugs/drug-alerts-and-statements/fda-clarifies-policies-compounders-national-glp-1-supply-begins-stabilize | entries 2/21/2025, 12/19/2024, 4/1/2026 | Nov 18 (repo: compounded-semaglutide-going-away.md) | verbatim (reuse) |
| 25 | FDA shortage database (absence) | Semaglutide injection and tirzepatide: 0 rows in all tabs (not listed). Liraglutide injection: "Currently in Shortage." "Semaglutide Tablet" entry is a Rybelsus "Discontinuation," not a shortage. | https://www.accessdata.fda.gov/scripts/drugshortages/default.cfm | live Nov 18 | Nov 18 (repo) | verbatim (reuse, absence) |

**What this means for the page:** the regulatory backdrop (shortage resolved; neither drug on the shortage list; bulk-compounding exemption closed) is fully sourced and dated. The per-brand "sells compounded today?" column cannot be filled without reading each brand's own live page — currently blocked. The page should not ship until those five hosts are allowlisted and read, or it must be scoped to only the FDA status + the providers we CAN read (altRx, embody, welludr, TrimRx, Eden).

### 2E. TrimRx fact set (Item 8) — all from trimrx.com/glp1, read Dec 4, 2026

| # | Question | Finding | Exact quote | Confidence |
|---|---|---|---|---|
| 26 | Which pharmacy? | Not named. | "a state-licensed sterile compounding pharmacy" | verbatim (pharmacy NOT named) |
| 27 | Which prescriber? | Not named on /glp1; "independent licensed provider." Repo: terms say "independent, affiliated physician groups" (not re-readable Dec 4). | "An independent licensed provider will review your information and decide if treatment fits you." "TrimRx does not practice medicine or prescribe medications." | verbatim |
| 28 | Compounded tirzepatide? | **Yes.** Tirzepatide is the GIP/GLP-1 dual agonist; TrimRx markets "Dual-Action GLP-1 +GIP Injections" and a customer line "Nine months on Tirzepatide." | "Compounded Medication Program: Our primary program provides access to compounded medications ... prepared and shipped by a state-licensed sterile compounding pharmacy." "Dual-Action GLP-1 +GIP Injections Starting at $179." | verbatim |
| 29 | Membership / hidden fees? | Marketing claim of no hidden/surprise fees. No membership-fee figure stated on /glp1. (Plan prices live in a JS app not readable — only "Starting at $179" and a "$120 Off" banner per repo Nov 22.) | "No Insurance Needed. No Hidden Fees"; "No Surprise Fees." | verbatim (marketing line; not the terms) |
| 30 | US company? | **Yes.** US address and US pharmacies. | "State-Licensed U.S. Pharmacies"; address "12636 High Bluff Drive Ste 400, San Diego, California, 92130." | verbatim |
| 31 | Wegovy pill? | **No.** TrimRx does not sell branded medications; its program is compounded. No Wegovy tablet/pill offering on the page. | "TrimRx does not sell, dispense, or ship any branded medications. If you are prescribed a branded medication, you are responsible for filling the prescription at your chosen pharmacy ..." | verbatim |
| 32 | Not-FDA-approved disclosure | Present. | "Compounded medications are not FDA-approved and are not evaluated by the FDA for safety or efficacy." | verbatim |

### 2F. STORAGE / EXPIRY / INJECTION (Item 2)

**Brand-label STORAGE — all DailyMed, read Dec 4, 2026 (verbatim).**

| # | Product / setid | Refrigerated | Room-temperature allowance | Light / freeze | Source |
|---|---|---|---|---|---|
| 33 | **Wegovy** (semaglutide) injection — single-dose pen/syringe. setid ee06186f-2aa3-4990-a760-757579d8f77b, Revised 6/2026 | "Store the WEGOVY prefilled single-dose pen or single-dose syringe in the refrigerator from 2°C to 8°C (36°F to 46°F)." | "If needed, prior to the pen or syringe cap removal, the pen can be kept from 8°C to 30°C (46°F to 86°F) up to 28 days." (Med Guide: "out of the refrigerator for 28 days or longer" → discard) | "Protect WEGOVY injection from light"; keep in original carton | https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b |
| 33b | Wegovy FlexTouch single-patient-use pen; Wegovy tablets | Pen before first use 2–8°C (36–46°F) | Pen after first use: "can be stored for 56 days between 15°C to 30°C (59°F to 86°F)." Tablets: "Store at 20°C to 25°C (68°F to 77°F); excursions permitted to 15°C to 30°C (59°F to 86°F)." | as above | same label |
| 34 | **Ozempic** (semaglutide) injection. setid adec4fd2-6858-4c99-91d4-531f5f2a2d79, Revised 5/2026 | "Prior to first use, the OZEMPIC pen should be stored in a refrigerator between 2°C to 8°C (36°F to 46°F)." | Pen after first use: "the pen can be stored for 56 days at controlled room temperature 15°C to 30°C (59°F to 86°F)." Prefilled syringe: "the syringe can be kept from 8°C to 30°C (46°F to 86°F) up to 28 days." | "Protect OZEMPIC from light"; "Do not freeze OZEMPIC and do not use OZEMPIC if it has been frozen." | https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79 |
| 35 | **Mounjaro** (tirzepatide) injection — single-dose pen/vial. setid d2d7da5d-ad07-4228-955f-cf7e355c8cc0, Revised 11/2026, §16.2 | "Store MOUNJARO single-dose pen and single-dose vial in a refrigerator at 2°C to 8°C (36°F to 46°F)." | "If needed, each single-dose pen or single-dose vial can be stored unrefrigerated at temperatures not to exceed 30°C (86°F) for up to a total of 21 days." "Discard ... after a total of 21 days at room temperature." | "Protect MOUNJARO from heat and light"; "Do not freeze MOUNJARO. Do not use MOUNJARO if frozen." | https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0 |
| 35b | Mounjaro multi-dose vial / KwikPen | Unopened 2–8°C (36–46°F) | Room temp (≤30°C/86°F): discard unopened "after 30 days"; opened: discard after 30 days at room temp, 30 days after first use, or after 4 weekly doses | as above | same label |
| 36 | **Zepbound** (tirzepatide) injection — single-dose pen/vial. setid 487cd7e7-434c-4925-99fa-aa80b1cc776b, Revised 11/2026 | "Store single-dose pen and single-dose vial in the refrigerator between 36°F to 46°F (2°C to 8°C)." | "can be stored at room temperature up to 86°F (30°C) for up to a total of 21 days." "Throw away single-dose pen or single-dose vial after a total of 21 days at room temperature." | "Store ZEPBOUND in the original carton to protect it from light"; "Do not freeze ZEPBOUND." | https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b |
| 36b | Zepbound multi-dose vial / KwikPen | Unopened 2–8°C (36–46°F) | Room temp (≤30°C/86°F): discard "after a total of 30 days at room temperature"; unopened multi-dose vial at room temp: throw away "after 30 days" | as above | same label |

**Key storage contrast for the page:** single-dose semaglutide pens/syringes tolerate **28 days** out of the fridge (Wegovy, Ozempic syringe) / in-use pen **56 days** (Ozempic pen, Wegovy FlexTouch); single-dose tirzepatide (Mounjaro, Zepbound) tolerates only **21 days** at room temperature, multi-dose tirzepatide **30 days**. All four: do not freeze, protect from light.

**INJECTION-SITE REACTIONS — DailyMed, read Dec 4, 2026 (verbatim).**

| # | Product | Exact label wording | Section | Source |
|---|---|---|---|---|
| 37 | Wegovy | "injection site reactions (including injection site pruritus, erythema, inflammation, induration, and irritation)" — 1.4% WEGOVY vs 1% placebo (adult weight-reduction trials). Rash 3% vs 0% in pediatric patients (Hypersensitivity); postmarketing lists "rash, urticaria." Bruising not listed. | §6.1 (Other Adverse Reactions; Hypersensitivity), §6.2 | Wegovy setid above |
| 38 | Zepbound | Table 1 "Injection Site Reactions": 2% placebo, 6% (5 mg), 8% (10 mg), 8% (15 mg). Footnote d: "Includes multiple related adverse event terms, such as injection site bruising, injection site erythema, injection site rash, injection site reaction." More frequent in patients with anti-tirzepatide antibodies (11.3% vs 1% without). | §6.1, Table 1 + footnote d | Zepbound setid above |
| 39 | Ozempic | "injection site reactions (e.g., injection-site discomfort, erythema) were reported in 0.2% of OZEMPIC-treated patients." No injection-site bruising or rash term; rash appears only under §6.2 Postmarketing (hypersensitivity). | §6.1 | Ozempic setid above |
| 40 | Mounjaro | "injection site reactions were reported in 3.2% of MOUNJARO-treated patients compared to 0.4% of placebo-treated patients." Antibody subgroup: 119/2,570 (4.6%). The label does not use "bruising/erythema/rash" for injection-site; §6.2 lists only "alopecia" under skin. | §6.1 | Mounjaro setid above |

**Compounded beyond-use dating (USP <797>/<795>) — PARTIAL, no verbatim primary quote.**

| # | Fact | Status | Source |
|---|---|---|---|
| 41 | 28-day default for an opened/punctured multi-dose vial ("the 28-day rule") | **Documented but NOT quotable from a primary source in this session.** USP General Chapters <797>/<795> are paywalled (usp.org); www.jointcommission.org (which restates the rule) is blocked by the proxy. A WebSearch summary (Dec 4) consistently reports: a multiple-dose vial "may be used for 28 days after the initial puncture unless the manufacturer states otherwise," and the BUD "should never exceed the manufacturer's original expiration date." These are secondary restatements, not the USP text. | WebSearch Dec 4 (secondary); usp.org paywalled; jointcommission.org blocked |
| 42 | Repo's current framing (for reference) | The site's `503a-vs-503b-pharmacy-28-day-rule` page already attributes the 28-day figure to "sterile-compounding standards" generally, not to a verbatim USP quote: "an opened multi-dose vial is generally given a 28-day use period." | src/data/articles.ts (repo) |

---

## 3. Numbers for tables (arithmetic shown)
- **Room-temp tolerance comparison (verbatim figures, no computation):** semaglutide single-dose 28 days; semaglutide in-use pen 56 days; tirzepatide single-dose 21 days; tirzepatide multi-dose 30 days. (Direct label quotes, facts 33–36.)
- **Eden 15% warranty ceiling (derived, from repo):** at flat list price, max 6-month guarantee refund = 6 × $99 = **$594** (semaglutide) or 6 × $129 = **$774** (tirzepatide); the Terms cap it at "the amounts you paid for the eligible plan over the first six months." (Shown for reference only; verify price before publishing.)
- **altRx/embody cutoff:** "at least 72 hours prior to your next billing date" = 3 days (verbatim, no computation needed).
- No new price arithmetic performed; prices must come from `src/lib/price-index.ts` per house-rule 1. TrimRx plan prices remain unreadable (JS app), so no TrimRx 12-month total can be built (confirms the Nov 22 finding).

## 4. Competitor read (target query: "how to cancel / refund altRx · TrimRx · embody · Eden · welludr")
Not re-run this pass — Cleo's §3 AI-citation sample and the Nov 22 cancel-guide evidence already cover the SERP. Key standing point: third-party review/aggregator pages (bestcompany, top10, therxindex, ConsumerAffairs) rank for these brands but do **not** quote the providers' own cutoff/refund clauses with dates. **Our edge is the dated, first-hand clause quotes** in §2A (72h/48h/12h cutoffs, "ALL PAYMENTS ... FINAL AND NON-REFUNDABLE," welludr's two conflicting documents). No competitor shows the welludr terms-vs-refund-policy contradiction or the Eden 26-dose warranty conditions.

## 5. Could not verify (left out — do not guess)
- **welludr→wellmedr rename DATE (item 3):** no primary announcement exists; site is silent. Leave as "formerly wellmedr," no date.
- **TrimRx cancel path + refund terms (items 1, 8):** terms/refund pages are a JS app; trimrx.com/terms-and-conditions = HTTP 429 on Dec 4. Only the marketing line "Cancel Before Your Next Billing Cycle" is readable. State TrimRx has "no readable written cancel/refund terms as of Dec 4, 2026."
- **Item 4 — all five big brands (Hims, Hers, Ro, Noom, WeightWatchers):** every host blocked/unreachable (§Blocked). No current offering verifiable. The page cannot ship its per-brand column until these are allowlisted.
- **USP <797>/<795> verbatim beyond-use text (item 2):** usp.org paywalled, jointcommission.org proxy-blocked. The 28-day multi-dose default is documented only via secondary restatements.
- **TrimRx membership-fee figure / plan prices:** JS app, unreadable (unchanged from Nov 22).
- **Medvi prescriber/pharmacy/own-site terms:** medvi.com 502, medvi.io 403 (unchanged).

## 6. Safety and wording notes (medical-reviewer flags)
- **Compounded = not FDA-approved** on every welludr/altRx/embody/TrimRx/Eden/Medvi and every compounded-GLP-1 mention. TrimRx's own disclaimer (fact 32) can be quoted.
- **Storage:** quote the label verbatim and keep BOTH °F and °C and the day limit; never round "21 days" to "a few weeks." Note the real difference: tirzepatide single-dose = 21 days room temp, semaglutide single-dose = 28 days — do not blur them into one number. "Do not freeze" and "protect from light" apply to all four.
- **Injection-site reactions:** Zepbound's label is the only one of the four that explicitly bundles "bruising" into injection-site terms (fact 38); Ozempic/Mounjaro labels do not use "bruising/rash" for the injection site. Do not attribute "bruising" to the semaglutide labels — it is not there. Always give the population and percentage with the figure.
- **Trial time points:** if Sloane cites efficacy, keep STEP 68 weeks / SURMOUNT 72 weeks and the % — not covered in this file but the rule stands.
- **welludr "90-day money-back" banner (fact 9):** banner and written policy conflict; present as "the plan-page banner says X; the Terms/Refund Policy/FAQ do not describe it," never as a guarantee we endorse.
- **Same-company (item 7):** do NOT call any of altRx/embody/TrimRx/Medvi the same company or "sister brands." Say "separate operating entities; altRx and embody both name the OpenLoop clinician network." Apply the welludr/OpenLoop correction (fact 20).
- **Eden FDA letter / altRx FDA letter:** both are labelling/misbranding notices (502(a)/(bb)), not product-quality findings; word proportionately (house-rule 4). No response/close-out letter was posted as of Nov 22 (absence ≠ proof).

## 7. Blocked / host status (for the operator to allowlist)
- **Big-brand pages (item 4) — all blocked Dec 4:** www.hims.com (HTTP 403 Cloudflare), www.forhers.com (DNS/allowlist fail), ro.co (allowlist fail), www.noom.com (proxy CONNECT 403), www.weightwatchers.com (DNS/allowlist fail). Item 4 cannot be completed until these are allowlisted.
- **Standards bodies (item 2 compounded BUD):** usp.org (paywalled — not an allowlist issue), www.jointcommission.org (proxy CONNECT 403).
- **TrimRx terms:** trimrx.com/terms-and-conditions HTTP 429 + JS app (d34xic2nofw0vx.cloudfront.net bundle) — unreadable, as in the Nov 22 file.
- **Reachable and read fresh Dec 4:** dailymed.nlm.nih.gov, www.wellmedr.com, www.altrx.com, joinem.co, trimrx.com/glp1.
- Working files: /tmp/claude-0/-home-user-top-weight-loss/4a32294e-162f-523e-a384-3c3ef37eaab2/scratchpad/p1/ (welludr_terms, altrx_about, embody_terms, trimrx_glp1 .html/.txt).
