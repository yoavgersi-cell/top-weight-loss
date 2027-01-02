# 2027-01-02-bruno-carlos-findcareus-vetting — research
Date: 2027-01-02 · Author: Atlas · Status: ready · For: Sloane
Brief: verification/vetting of non-clinical contributor **Bruno Luiz Carlos** (founder of FindCareUS, software developer — NOT a physician/clinician) + strengthen the 5 supplied references. Verification hosts allowlisted by operator: findcareus.com, www.linkedin.com, www.fsmb.org, www.docinfo.org, telehealth.hrsa.gov, npiregistry.cms.hhs.gov, www.medicare.gov.

All "Read" dates below are **2027-01-02**.

---

## Question and scope
1. Verify Bruno's identity, his company FindCareUS, the legal entity (stated as **BUYFATBURNERS LLC**), his founder/developer claim, and the "Autismo Perto" claim. Mark each VERIFIED / SELF-REPORTED / UNVERIFIABLE; do not upgrade.
2. Confirm each of 5 supplied references is live + authoritative, and find a MORE SPECIFIC official page than the homepage for each. Add authoritative sources for: provider taxonomy classifications, NPPES update frequency, and therapist/non-physician license verification.

He is a **non-clinical** contributor (software/product). Nothing here treats him as a medical authority.

---

## Fetch environment notes (important for confidence)
- **findcareus.com** (+ /about, /privacy, /terms): fetched with `curl` through the agent proxy — HTTP 200, full HTML read. (WebFetch tool could not resolve it; curl via proxy works.)
- **www.linkedin.com/company/findcareus**: HTTP 200 via curl, readable.
- **www.linkedin.com/in/brunotjsc** (Bruno's personal profile): **HTTP 999** (LinkedIn auth/bot gate) — could NOT read. Not fabricated.
- **www.fsmb.org**: behind **Cloudflare**; curl = 403. Readable via headless Chromium (Playwright) but only **intermittently** (challenges.cloudflare.com is blocked by session policy, so the JS challenge sometimes cannot complete → "Just a moment…" 403). Captured pages on successful loads.
- **www.docinfo.org**: behind **Imperva/Incapsula** WAF; curl = 403. Headless browser returned HTTP 200 but an **empty shell** (no extractable body/title). Could not read DocInfo's own page content; confirmed what it is via the FSMB Guide instead.
- **telehealth.hrsa.gov**: **UNREACHABLE from this environment.** Proxy returns `connect_unreachable, HTTP 502` — "the host is allowed for this session, but the egress proxy could not connect to it … changing the allowed domains does not help." Retried after ~30s twice; still failing. **Operator action needed** (see Blocked hosts).
- **www.cms.gov**: reachable (HTTP 200) — used for the authoritative NPI / taxonomy / NPPES-dissemination pages.
- Blocked CMS/NUCC sub-hosts: **nppes.cms.hhs.gov, data.cms.gov, download.cms.gov, nucc.org** all return proxy 403 (not allowed this session). Substituted with reachable www.cms.gov equivalents, noted inline.

---

## Verified facts — Job 1 (Bruno / FindCareUS / entity)

| # | Claim | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|---|
| 1 | FindCareUS is a real US healthcare-provider-discovery platform | "Search and connect with verified doctors, specialists, clinics and hospitals across the United States." / "organize, standardize and connect official U.S. healthcare information in a nationwide discovery platform" | [findcareus.com](https://findcareus.com/) homepage; [/about](https://findcareus.com/about) | © 2027 (home); about page undated | 2027-01-02 | verbatim |
| 2 | Built on NPPES / CMS public data | "FindCareUS is built on authoritative public healthcare datasets published by U.S. government agencies, including records from the Centers for Medicare & Medicaid Services (CMS) and its National Plan and Provider Enumeration System (NPPES)." | [findcareus.com/about](https://findcareus.com/about) | undated | 2027-01-02 | verbatim |
| 3 | Data sources it connects | "public provider registry information, specialty classifications, practice locations, hospital reporting and Medicare service records" — incl. NPPES identity, NUCC taxonomy, CMS Medicare Part B (2024 service year, added 2026), CMS hospital quality + HCAHPS | [findcareus.com/about](https://findcareus.com/about) | undated | 2027-01-02 | verbatim |
| 4 | Coverage = 50 states | "50 — US States — 100% Free search"; "across all 50 states and territories" | [findcareus.com](https://findcareus.com/) homepage | © 2027 | 2027-01-02 | verbatim (platform self-report) |
| 5 | Provider-count stats (platform self-reported; NOT our verified data) | Homepage: "9.6M+ Healthcare Providers", "2M+ Clinics & Groups", "100+ Specialties — NUCC classifications". About: "Approximately 9.4 million provider records." **Discrepancy: 9.6M+ (home) vs ~9.4M (about).** | [findcareus.com](https://findcareus.com/); [/about](https://findcareus.com/about) | © 2027 / undated | 2027-01-02 | verbatim-of-claim (the counts themselves are NOT independently verified) |
| 6 | Update cadence (self-reported) | "supported by monthly data refreshes of NPPES provider records"; "We refresh NPPES provider records monthly" | [findcareus.com/about](https://findcareus.com/about) | undated | 2027-01-02 | verbatim-of-claim (cadence is consistent with CMS — see fact 17) |
| 7 | Legal entity = BUYFATBURNERS LLC (disclosed on-site) | "FindCareUS is operated by BUYFATBURNERS LLC." / "Our company — FindCareUS — A BUYFATBURNERS LLC company." | [findcareus.com/about](https://findcareus.com/about) | undated | 2027-01-02 | verbatim |
| 8 | Entity repeated in legal pages | "FindCareUS is operated by BUYFATBURNERS LLC." (both) | [/privacy](https://findcareus.com/privacy), [/terms](https://findcareus.com/terms) | "Last updated: December 2, 2026" | 2027-01-02 | verbatim |
| 9 | Site also runs a commerce "Health Shop" | Nav "Shop": Cosmetics & Makeup, Skincare, Vitamins & Supplements, OTC Health & First Aid, Health Devices, etc.; LinkedIn: "FindCareUS Health Shop offers … vitamins, supplements, skincare, beauty, fitness…" | [findcareus.com](https://findcareus.com/); [LinkedIn company](https://www.linkedin.com/company/findcareus) | © 2027 | 2027-01-02 | verbatim (relevant to COI — see Safety/wording) |
| 10 | Bruno is associated with FindCareUS | Company page lists **"Bruno L."** as an employee; "View 1 employee" / "Company size 2-10 employees" | [linkedin.com/company/findcareus](https://www.linkedin.com/company/findcareus) | n/a (live) | 2027-01-02 | secondary (LinkedIn self-maintained) |
| 11 | Bruno is **founder** + **software developer** | Claimed in brief; **personal LinkedIn `/in/brunotjsc` is auth-gated (HTTP 999) — could not read.** findcareus.com names no individual founder anywhere (no team/contact bio; only the LLC). | — | — | 2027-01-02 | **SELF-REPORTED** (title not independently confirmed) |
| 12 | Autismo Perto (prior Brazil autism platform) | "Our group also operates Autismo Perto, a Brazilian digital ecosystem focused on helping families discover professionals, services and resources related to autism." | [findcareus.com/about](https://findcareus.com/about) | undated | 2027-01-02 | **SELF-REPORTED** (only source is Bruno's own site; no independent hit for the exact name — see Could not verify) |

### Identity / entity verdicts (do not upgrade)
- **FindCareUS is real and is what it claims** (a US provider-discovery directory layered on public NPPES/CMS data, 50 states): **VERIFIED** (site read + the named underlying datasets are genuine CMS datasets).
- **Bruno ↔ FindCareUS link: VERIFIED** (LinkedIn company page lists "Bruno L." as the sole listed employee of FindCareUS).
- **Bruno = "founder" and "software developer": SELF-REPORTED.** Personal LinkedIn blocked (999); the site names no individual. Treat title as his own claim.
- **BUYFATBURNERS LLC as the operating entity: VERIFIED that the site discloses it** (about + privacy + terms, privacy/terms dated 2026-12-02). **The LLC's actual registration (state, status, agent) is UNVERIFIED** — no public registry hit; Secretary-of-State business registries are not in the allowlist. The name is a weight-loss ("fat burners") brand attached to a healthcare-discovery site that also sells supplements — material for our COI/disclosure framing.
- **Autismo Perto: SELF-REPORTED / effectively UNVERIFIABLE here.** No independent source confirms a platform of that exact name; personal LinkedIn blocked.

---

## Verified facts — Job 2 (the 5 references + extras)

| # | Fact | Exact quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|---|
| 13 | **Ref 1** NPPES NPI Registry is live | HTTP 200; official CMS NPPES "NPI Registry" query site | [npiregistry.cms.hhs.gov](https://npiregistry.cms.hhs.gov/) | live | 2027-01-02 | verbatim (status) |
| 14 | NPI ≠ proof of license/credential (the limitation) | "Having an NPI does not: ■ Ensure a provider is licensed or credentialed; ■ Guarantee payment by a health plan; ■ Enroll a provider in a health plan" | **CMS NPI Fact Sheet (PDF)** [cms.gov/files/document/npi-fact-sheet.pdf](https://www.cms.gov/files/document/npi-fact-sheet.pdf) | "NPI Fact Sheet — December 2024" | 2027-01-02 | verbatim |
| 15 | NPI is an intelligence-free identifier; NPPES stores it | "The National Provider Identifier (NPI) is the 10-digit standard unique health identifier for health care providers." "NPPES … assigns NPI(s) … and is the database that stores and manages all NPIs." | CMS NPI Fact Sheet (above); [CMS Unique Identifiers FAQs](https://www.cms.gov/priorities/key-initiatives/burden-reduction/administrative-simplification/unique-identifiers/faqs) | Dec 2024 / FAQ live | 2027-01-02 | verbatim |
| 16 | NPI Registry refresh cadence | "The NPI Registry is a query-only database which is updated daily"; full replacement **monthly** NPI file + **weekly** incremental NPI files | **CMS Data Dissemination** [cms.gov/…/data-dissemination](https://www.cms.gov/medicare/regulations-guidance/administrative-simplification/data-dissemination) | live | 2027-01-02 | verbatim |
| 17 | **Extra** NPPES update frequency | "CMS will also make available weekly incremental NPI files…" + monthly full replacement file; registry "updated daily" | CMS Data Dissemination (above) | live | 2027-01-02 | verbatim |
| 18 | **Extra** Provider taxonomy classification | "A taxonomy code is a unique 10-character code that designates your classification and specialization." Maintained via "the National Uniform Claim Committee (NUCC) code set list." "The code set is published and released twice a year, in January and July." | **CMS "Find Your Taxonomy Code"** [cms.gov/…/health-care-taxonomy](https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers/health-care-taxonomy) | live | 2027-01-02 | verbatim |
| 19 | Taxonomy ≠ license verification | "a registry classification does not independently verify a professional's license or expertise" (FindCareUS echoing the principle) + CMS taxonomy is a self-selected classification at NPI application | [findcareus.com/about](https://findcareus.com/about); CMS FAQ (taxonomy self-selected) | — | 2027-01-02 | verbatim |
| 20 | **Ref 2** FSMB is live + authoritative | "Federation of State Medical Boards"; "FSMB supports state medical boards as they … regulate the practice of medicine" | [fsmb.org](https://www.fsmb.org/) (Cloudflare; read via headless browser) | live | 2027-01-02 | verbatim |
| 21 | Licensure is STATE-based (supports telehealth patient-location principle) | "In the United States, medicine is a licensed profession regulated by the individual states." "Only those who meet a state's qualifications are granted permission to practice medicine in that state." "acquisition of an MD or DO degree does not automatically confer a license to practice medicine" | **FSMB Guide → About Physician Licensure** [fsmb.org/…/about-physician-licensure](https://www.fsmb.org/guide-to-medical-regulation-in-the-united-states/about-physician-licensure/) | live | 2027-01-02 | verbatim |
| 22 | FSMB covers **physicians only** (MD/DO) | FSMB = "Federation of State **Medical** Boards"; scope is physician licensure & discipline; the Guide's multi-state mechanism is "The Interstate Medical Licensure Compact" (physicians). Non-physician professions are licensed by their own state boards. | [fsmb.org/guide-to-medical-regulation-in-the-united-states](https://www.fsmb.org/guide-to-medical-regulation-in-the-united-states/) | live | 2027-01-02 | verbatim (scope) |
| 23 | **Ref 3** DocInfo is FSMB's physician look-up (physicians-only) | FSMB Guide lists **"DocInfo"** under "INFORMATION FOR CONSUMERS" alongside "How to Check a Physician's Qualifications" and "State Medical Board Physician Profiles" | [fsmb.org/guide-to-medical-regulation-in-the-united-states](https://www.fsmb.org/guide-to-medical-regulation-in-the-united-states/) | live | 2027-01-02 | verbatim (FSMB attribution) |
| 24 | **Ref 5** Medicare Care Compare is live | HTTP 200 (SPA); "about this tool" page also HTTP 200 | [medicare.gov/care-compare](https://www.medicare.gov/care-compare/); [about-this-tool](https://www.medicare.gov/care-compare/resources/about-this-tool) | live | 2027-01-02 | verbatim (status) |
| 25 | What Care Compare covers | "find information about doctors, hospitals, nursing homes, and other services in one place" — categories: doctors & clinicians, hospitals, nursing homes (incl. rehab), home health, hospice, inpatient rehab facilities, long-term care hospitals, dialysis facilities | CMS newsroom: ["CMS Care Compare Empowers Patients…" (Sep 3, 2020)](https://www.cms.gov/newsroom/press-releases/cms-care-compare-empowers-patients-when-making-important-health-care-decisions) | 2020-09-03 | 2027-01-02 | verbatim (CMS official) |

---

## Reference-by-reference result (live status + the more-specific official URL)

1. **NPPES NPI Registry** — `https://npiregistry.cms.hhs.gov/` → **LIVE** (HTTP 200).
   - More-specific official page (what an NPI is + its limitations): **CMS NPI Fact Sheet (Dec 2024) — https://www.cms.gov/files/document/npi-fact-sheet.pdf** ("Having an NPI does not: Ensure a provider is licensed or credentialed; Guarantee payment by a health plan; Enroll a provider in a health plan").
   - Supporting: CMS Unique Identifiers FAQs — https://www.cms.gov/priorities/key-initiatives/burden-reduction/administrative-simplification/unique-identifiers/faqs

2. **FSMB** — `https://www.fsmb.org/` → **LIVE** (Cloudflare-gated; reachable, intermittently, via headless browser).
   - More-specific official page supporting "licensure depends on the state where care is delivered": **FSMB Guide → About Physician Licensure — https://www.fsmb.org/guide-to-medical-regulation-in-the-united-states/about-physician-licensure/** ("medicine is a licensed profession regulated by the individual states… Only those who meet a state's qualifications are granted permission to practice medicine in that state").
   - Non-physician caveat confirmed: FSMB = state **medical** boards (physicians/MD/DO) only; therapists/counselors/psychologists/PT-OT-SLP are licensed by their own state boards, not FSMB.
   - **Gap:** FSMB's dedicated *telehealth/patient-location* policy page could not be captured reliably (Cloudflare challenge; see Blocked hosts). The patient-location principle is inferable from state-based licensure above but the standalone telehealth page is NOT directly quoted — flag for a re-run once HRSA or the FSMB telemedicine page is reachable.

3. **DocInfo** — `https://www.docinfo.org/` → **LIVE** (Imperva/Incapsula-gated; could not extract its own page text here).
   - Confirmed as FSMB's free physician-license look-up via **FSMB Guide** (lists "DocInfo" under consumer tools): https://www.fsmb.org/guide-to-medical-regulation-in-the-united-states/
   - Physicians-only: it draws on state **medical** boards. Non-MDs/therapists must use their own state licensing board.

4. **HHS Telehealth** — `https://telehealth.hrsa.gov/` → **COULD NOT VERIFY.** Egress proxy `connect_unreachable / HTTP 502` (host allowed but egress can't connect). Retried after 30s twice. **No live-status confirmed and no specific page captured.** Needs operator/network fix (see Blocked hosts) — do not assert anything sourced to HRSA until then.

5. **Medicare Care Compare** — `https://www.medicare.gov/care-compare/` → **LIVE** (HTTP 200).
   - More-specific official page: **https://www.medicare.gov/care-compare/resources/about-this-tool** (HTTP 200, live; renders client-side).
   - Coverage (authoritative, CMS newsroom, 2020-09-03): doctors & clinicians, hospitals, nursing homes (incl. rehab), home health, hospice, inpatient rehabilitation facilities, long-term care hospitals, dialysis facilities.

### Extra authoritative sources requested
- **Provider taxonomy classifications (NUCC / CMS):** CMS "Find Your Taxonomy Code" — https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers/health-care-taxonomy ("10-character code that designates your classification and specialization"; NUCC code set; released twice a year, January & July; full set on data.cms.gov). NUCC's own site (nucc.org) is blocked from this environment.
- **NPPES data update frequency:** CMS Data Dissemination — https://www.cms.gov/medicare/regulations-guidance/administrative-simplification/data-dissemination (registry "updated daily"; full replacement **monthly** file + **weekly** incremental files). download.cms.gov/nppes (the actual files) is blocked here.
- **Therapist / non-physician license verification:** there is **no single national registry**; verification is through **the relevant state licensing board** for that profession. The state-based principle is anchored by FSMB's About Physician Licensure page (fact 21) and reinforced by the CMS NPI Fact Sheet (an NPI "does not ensure a provider is licensed or credentialed"). FSMB/DocInfo cover physicians (MD/DO) only — for counselors, psychologists, social workers, PT/OT/SLP, etc., point readers generically to "your state licensing board." (A professional association such as ASHA is a body of record for a field but is NOT the licensing authority.)

---

## Numbers for tables (with arithmetic)
- Platform self-reported counts to attribute to FindCareUS (never present as our data): **9.6M+** providers (homepage) vs **~9.4M** records (about page) — a **0.2M** gap; quote both and attribute, or omit. "2M+" clinics/groups, "100+" specialties, "50" states. No arithmetic we can independently verify — these are the platform's claims.
- CMS-backed figures that ARE verifiable: NPI = **10-digit**, intelligence-free identifier; NPPES full file = **monthly**, incrementals = **weekly**, registry **daily**; taxonomy code = **10-character**, released **2×/year (Jan & Jul)**; Care Compare = **8** provider categories (list in fact 25).

---

## Competitor read
Not applicable — this is a contributor/reference vetting task, not a keyword/article competitor analysis. No target query was given.

---

## Could not verify (leave out or qualify — per house rules)
1. **Bruno's "founder" title and "software developer" role** — personal LinkedIn (`/in/brunotjsc`) is auth-gated (HTTP 999); findcareus.com names no individual. Only the company-page employee listing ("Bruno L.") ties him to FindCareUS. → In any byline/disclosure, write it as **self-described** founder/developer, not an established fact.
2. **"Autismo Perto"** — no independent confirmation of a platform by that exact name; sole source is Bruno's own about page. → Mark self-reported or omit.
3. **BUYFATBURNERS LLC registration** (formation state, status, registered agent) — no public registry hit; SoS business registries not in allowlist. We can only say the **site discloses** this operating entity.
4. **FindCareUS provider/record counts** (9.6M / 9.4M / 2M / 100+) — platform self-reported only; and they disagree with each other. Not our verified data.
5. **HHS Telehealth (telehealth.hrsa.gov)** — unreachable from this environment; live status and any specific telehealth-licensing page **not confirmed**. The clearest "licensure follows the patient's location" statement usually lives here — currently unusable.
6. **FSMB dedicated telehealth/patient-location page** — not captured (Cloudflare challenge intermittent). Patient-location is supported indirectly via state-based licensure, but no direct FSMB telehealth quote was obtained.
7. **DocInfo.org's own page text** — WAF-blocked to automated clients; its FSMB attribution is confirmed via the FSMB Guide, not docinfo.org itself.

---

## Safety and wording notes (for Sloane + medical reviewer)
- **Conflict-of-interest / disclosure:** the operating entity is **BUYFATBURNERS LLC** — a weight-loss–branded company — and FindCareUS runs a **"Health Shop" selling supplements, vitamins, OTC health products and "fat burner"-adjacent wellness items**, plus "sponsored placements and affiliate services." On a weight-loss site this is a direct commercial-interest overlap. Disclose the entity and the commerce model in any contributor bio; keep his non-clinical role explicit.
- **Do NOT present Bruno as a clinician or medical authority.** He is software/product. His references support *how to research/verify a provider*, not clinical claims.
- **NPI wording:** state plainly that an NPI is **just an identifier** — per CMS it "does not ensure a provider is licensed or credentialed," does not guarantee payment, and does not enroll a provider in a plan. Do not imply NPI = license, board certification, or competence.
- **Licensure wording:** licensure is **state-based**; for telehealth, generally tied to where the **patient** is located. Until HRSA/FSMB-telehealth is reachable, source the state-based principle to FSMB About Physician Licensure and keep the telehealth specifics general, or hold the telehealth-patient-location claim for a re-verified source.
- **Scope wording:** FSMB/DocInfo = **physicians (MD/DO) only**. For therapists and other non-physician professionals, direct readers to **their state licensing board**, not FSMB.
- **Attribution:** attribute all FindCareUS counts to FindCareUS as self-reported; never state them as our verified figures (and note the 9.6M vs 9.4M discrepancy).

---

## Blocked hosts (operator action)
- **telehealth.hrsa.gov** — allowlisted but **egress cannot connect** (`connect_unreachable`, HTTP 502). Not fixable by allowlist change per the proxy. Needs a network/egress fix before Ref 4 can be verified.
- **www.fsmb.org** — Cloudflare challenge; `challenges.cloudflare.com` is blocked by session policy, so loads succeed only intermittently via headless browser. Allowing `challenges.cloudflare.com` would make FSMB reliably readable (incl. its telehealth page).
- **www.docinfo.org** — Imperva/Incapsula WAF; returns an empty shell to automated clients. Content could not be read here (FSMB Guide used as the attribution source instead).
- **nppes.cms.hhs.gov, data.cms.gov, download.cms.gov, nucc.org** — proxy 403 (not allowed this session). Reachable substitutes on **www.cms.gov** were used and cited.
