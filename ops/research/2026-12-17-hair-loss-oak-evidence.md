# 2026-12-17-hair-loss-oak-evidence — research
Date: 2026-12-17 · Author: Atlas · Status: ready · Next: Sloane
Brief: hair-loss vertical build — (A) is-oak-legit money page evidence; (B) fresh-price attempt for Maximus, Happy Head, PeterMD (Aug-2026 repo prices).

House-rule gates applied: no fabricated prices/quotes/ratings (§1); a price stands only if first-hand-read-and-dated or operator-verified (§1); compounded = "not FDA-approved" (§2); **NO Trustpilot data anywhere** (§4, removal notice 2026-11-16); blocked hosts named, never silently substituted (§1 + research-method §2).

---

## CRITICAL ENVIRONMENT BLOCKER (read first — house rule §1)
**Every provider site needed for this task is network-blocked in this session, so NO provider fact or price could be re-read first-hand today.** I probed each host once (curl over the agent proxy + WebFetch) on 2026-12-17 and got, verbatim from the proxy:

| Host | Result (2026-12-17) | Meaning |
|---|---|---|
| `oaklovesyou.com` | `getaddrinfo ENOTFOUND` (WebFetch); proxy `connect_rejected, HTTP 403 (this session's network settings don't allow this host)` (curl) | blocked |
| `maximustribe.com` | `ENOTFOUND`; proxy `connect_rejected, HTTP 403` | blocked |
| `happyhead.com` | `ENOTFOUND`; proxy `connect_rejected, HTTP 403` | blocked |
| `petermd.com` | `ENOTFOUND`; proxy `connect_rejected, HTTP 502` | blocked |
| `getpetermd.com` (PeterMD alt host) | proxy `connect_rejected, HTTP 403` | blocked |
| `legitscript.com` (Oak cert check) | proxy `connect_rejected, HTTP 403` | blocked |

I did **not** work around any of these (no alternate proxy, no cached-page substitution) — the brief and the proxy README both say surface the block, don't route around it. The proxy note also says "Don't test which hosts work," so each host was probed exactly once.

**Consequence:** Part A — Oak's facts **could not be re-read**; the Dec 6 2026 repo figures stand as the most recent first-hand read and are reproduced below with that provenance. Part B — Maximus / Happy Head / PeterMD prices **could not be re-verified**; the August-2026 repo figures stand and each **needs an operator screenshot** before being treated as current.

The only primary sources reachable this session are **DailyMed** and **FDA Drugs@FDA** (used for the FDA-approval facts) and **WebSearch** (used only to locate sources, never as a source of record).

---

## Question and scope
1. **Part A — Oak legitimacy + pricing confirmation** for a new `is-oak-legit` money page: re-verify LegitScript certification, US-licensed pharmacy + provider-review flow, the refund/charge model, the price list (plans from $59/mo; oral minoxidil 2.5mg & oral finasteride from $56/mo; Hair Solution Rx topical from $86/mo; women's oral compound from $95/mo; minoxidil foam; code HAIRSAVE10 = $10 off first order), and the legal entity ("Oak Longevity Holdings"). Each fact tagged CONFIRMED-fresh or "could not re-read — Dec 6 2026 figure stands."
2. **Part B — fresh price attempt** for Maximus, Happy Head, PeterMD (repo prices are August 2026 = stale). Each: a fresh dated figure OR "could not verify — site blocked; August 2026 figure stands; needs operator screenshot."

---

## PART A — Oak (is-oak-legit)

### A1. Fresh re-read attempt — RESULT
**Could not re-read: oaklovesyou.com is network-blocked this session (proxy 403; DNS ENOTFOUND), probed 2026-12-17.** The Dec 6 2026 figures in `src/lib/seeds/hair-loss.ts` stand as the most recent first-hand read. Source of every Oak claim below: the repo's prior first-hand read of oaklovesyou.com intake/checkout, recorded with `updatedAt: 2026-12-06` in `src/lib/seeds/hair-loss.ts` (provider `oak`, lines ~93-310). Read of the repo file: 2026-12-17.

### A2. Oak claims — status table
| Item | What the repo claims (from Dec 6 2026 read) | Status 2026-12-17 | Verification note |
|---|---|---|---|
| LegitScript certification | "LegitScript certified" (highlights L102; trustBadges L289; pricingSummary L261) | **Could not re-read — Dec 6 2026 claim stands; NO exact badge language captured** | legitscript.com blocked; no verbatim badge/registry quote exists in repo. Needs operator screenshot of the LegitScript seal/registry entry (entity name + cert status + date). Do not quote badge language we have never seen. |
| US-licensed pharmacy | "US-licensed providers and pharmacy" (L102); "medication shipped free from a US pharmacy" (reviewIntro L252); howItWorks step 3: "ships free from a US-licensed pharmacy" (L293) | **Could not re-read — Dec 6 2026 claim stands** | oaklovesyou.com blocked. Pharmacy **name + state license / NABP / NPI not captured** — needs operator (prescription label or Oak pharmacy-disclosure page). |
| US-licensed provider review flow | "A provider licensed in your state reviews your request, usually within hours" (howItWorks step 2, L292) | **Could not re-read — Dec 6 2026 claim stands** | Async-vs-live, which states, provider type not captured. Needs operator. |
| Refund / charge model | "Free provider review and free shipping - only charged if a provider prescribes" (L101); "the review is refunded if you are not approved" (L292); pricingSummary (L261): "you are only charged if a provider prescribes - the review is refunded if you are not approved" | **Could not re-read — Dec 6 2026 claim stands** | Subscription cancellation policy, refund window, auto-renewal terms **not captured**. Needs operator (Oak Terms / cancellation page). |
| Plans entry price | "plans from $59/mo" (L99, L255, L261, L272) | **Could not re-read — Dec 6 2026 figure stands** | |
| Oral minoxidil 2.5mg | "from $56/mo" (L99, L255, L263) | **Could not re-read — Dec 6 2026 figure stands** | off-label for hair loss (see A4) |
| Oral finasteride | "from $56/mo" (L99, L255, L264) | **Could not re-read — Dec 6 2026 figure stands** | FDA-approved, men only (see A4) |
| Hair Solution Rx topical (finasteride + minoxidil + tretinoin, men) | "from $86/mo" (L265, pricingSummary L261, section body L299) | **Could not re-read — Dec 6 2026 figure stands** | compounded, not FDA-approved as a combination |
| Women's oral compound | "from $95/mo" (L266, L261) | **Could not re-read — Dec 6 2026 figure stands** | compounded |
| Minoxidil foam (topical) | listed, no price (L267, treatmentOptions L267) | **Price never captured** | needs operator |
| New-patient code | "HAIRSAVE10 ($10 off first order)" (pricingSummary L261) | **Could not re-read — Dec 6 2026 figure stands** | |
| Legal entity | "Oak Longevity Holdings" (reviewIntro L252) | **Could not re-read — Dec 6 2026 claim stands; exact corporate form unconfirmed** | A WebSearch-surfaced newswire (accessnewswire.com, **secondary, could not fetch — blocked**) uses "Oak Longevity Holdings **Corp.**". Discrepancy unresolved; confirm against Oak Terms of Use / state corporate registry (operator). |

### A3. Oak price list — figures (all carried from Dec 6 2026 read; none re-verified today)
| Plan / treatment | Price (verbatim from repo, Dec 6 2026 read) | Billing | FDA status for Sloane |
|---|---|---|---|
| Plans (entry) | **from $59/month** | monthly | — |
| Oral minoxidil 2.5mg | **from $56/month** | monthly | off-label for hair loss |
| Oral finasteride | **from $56/month** | monthly | FDA-approved (men only) |
| Hair Solution Rx topical spray (finasteride + minoxidil + tretinoin, men) | **from $86/month** | monthly | compounded — not FDA-approved as a combination |
| Women's oral compound | **from $95/month** | monthly | compounded |
| Minoxidil foam (topical) | **price not captured** | — | topical minoxidil is FDA-approved OTC |
- Promo: new-patient code **HAIRSAVE10 = $10 off first order**. Provider review + shipping **free**; charged only if a provider prescribes; **review refunded if not approved**.
- STATUS: repo-verified 2026-12-06; **not re-verified 2026-12-17 (site blocked)**. Freshest of the four sets (11 days old) → lowest refresh priority, but confirm $56 / $59 / $86 / $95 still hold and capture the foam price.

### A4. FDA-approval facts for the is-oak-legit page (PRIMARY, read 2026-12-17 — these ARE fresh)
These are the only facts on the whole task I could source first-hand today, via DailyMed + FDA Drugs@FDA (reachable). They back the FDA-vs-compounded claims the Oak review already makes.

| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Finasteride 1mg (Propecia) FDA-approved for male pattern hair loss, **men only** | "PROPECIA is indicated for the treatment of male pattern hair loss (androgenetic alopecia) in MEN ONLY." / "PROPECIA is not indicated for use in women." | [DailyMed Propecia, setid 6f904709-65aa-44ce-b144-b4c8a0416e36](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6f904709-65aa-44ce-b144-b4c8a0416e36) | Revised 8/2022; DailyMed updated 2024-10-14 | 2026-12-17 | verbatim |
| Finasteride contraindicated in pregnancy; male-fetus risk | "Finasteride use is contraindicated in women when they are or may potentially be pregnant." / "Women should not handle crushed or broken PROPECIA tablets when they are pregnant or may potentially be pregnant." | DailyMed Propecia (as above) | Revised 8/2022 | 2026-12-17 | verbatim |
| Propecia NDA / approval | NDA 020788, PROPECIA finasteride 1 mg tablet oral, Organon; original approval **12/19/1997**; latest labeling suppl 08/01/2022 | [FDA Drugs@FDA NDA 020788](https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=020788) | 1997 / 2022 | 2026-12-17 | verbatim |
| Topical minoxidil is an FDA OTC hair-regrowth product | Active: "Minoxidil USP 2% w/v"; Use: "to regrow hair on the scalp"; "HUMAN OTC DRUG LABEL" | [DailyMed minoxidil 2% topical, setid 42c489ff-7369-4fce-9653-8b250a8e07fc](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=42c489ff-7369-4fce-9653-8b250a8e07fc) | Updated 2026-12-03 | 2026-12-17 | verbatim |
| **Oral** minoxidil = blood-pressure tablet; **no FDA approval for hair loss** (hair-loss use is off-label) | LONITEN (minoxidil) oral tablet 2.5mg/10mg, NDA 018154, Pfizer; original approval **10/18/1979**; marketing status **Discontinued**. No hair-loss indication exists. | [FDA Drugs@FDA NDA 018154](https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=018154) | 1979 (label suppl 2015) | 2026-12-17 | verbatim (brand facts) / derived (off-label inference) |
| Compounded multi-active sprays not FDA-approved as a finished combination | FDA does not approve compounded drugs; DailyMed shows no approved finasteride+minoxidil+tretinoin combination | DailyMed (absence of an approved combo) | 2026-12-17 | 2026-12-17 | derived |

**Wording for Sloane (safe to use on is-oak-legit):** oral finasteride = FDA-approved (men only; pregnancy contraindication); topical minoxidil = FDA-approved OTC; oral minoxidil 2.5mg = off-label for hair loss (approved only for hypertension; brand discontinued); Hair Solution Rx = compounded, not FDA-approved as a combination. These match the claims already in the Oak review (L302-303).

---

## PART B — Fresh price attempt: Maximus, Happy Head, PeterMD

**All three sites blocked this session (probed 2026-12-17; proxy 403 / 502 / DNS ENOTFOUND). No price re-verified. Each August-2026 figure stands as the last first-hand read and NEEDS AN OPERATOR SCREENSHOT.** Figures below are reproduced from `src/lib/seeds/hair-loss.ts` with their Aug-2026 provenance — presented as provisional/stale, not as a fresh read.

### B1. Maximus (maximustribe.com) — COULD NOT VERIFY; Aug 2026 stands; needs operator screenshot
Billed as a 90-day supply; shown as the provider's own per-month equivalents.
| Treatment | Price (verbatim, Aug 2026 read) | Billing |
|---|---|---|
| Oral Minoxidil | **$24.99/mo** | 90-day supply |
| Oral Finasteride | **$34.99/mo** | 90-day supply |
| Oral Dutasteride | **$34.99/mo** | 90-day supply |
| All-in-One Gel (dutasteride, minoxidil, tretinoin, fexofenadine) | **$64.99/mo** | 90-day supply |
- STATUS: repo-verified **Aug 2026** (~4 months old); not re-read 2026-12-17 (site blocked). **HIGH refresh priority. Operator screenshot needed.** All-in-One Gel is compounded → not FDA-approved as a combination.
- Arithmetic (provider's own basis): oral finasteride $34.99/mo × 3 = **$104.97 per 90-day charge**.

### B2. Happy Head (happyhead.com) — COULD NOT VERIFY; Aug 2026 stands; needs operator screenshot
| Product | Price (verbatim, Aug 2026 read) | Billing |
|---|---|---|
| Custom Topical (dutasteride 0.3% / minoxidil 8% / retinoic acid 0.001% / hydrocortisone 1%) | **$49 first order, regularly $89/month** | monthly subscription |
| 3-in-1 Daily SuperCapsule (dutasteride 0.5mg, minoxidil 1.25mg, vitamin D3) | **$49 first order, regularly $89/month** | monthly subscription |
| Dual Action Bundle (topical + oral) | **$98 first order, regularly $178** | monthly subscription |
- STATUS: repo-verified **Aug 2026**; not re-read 2026-12-17 (site blocked). **HIGH refresh priority. Operator screenshot needed.** $49 is a **first-order promo**; ongoing is **$89/mo** — keep that distinction in prose. Custom topical/SuperCapsule are compounded → not FDA-approved as combinations.
- Arithmetic: first order $49 → month 2 onward $89/mo = **+$40 (+81.6%)** ($40 ÷ $49).

### B3. PeterMD (petermd.com) — COULD NOT VERIFY; Aug 2026 stands; needs operator screenshot
| Product | Price (verbatim, Aug 2026 read) | Qty / billing |
|---|---|---|
| Finasteride 1mg | **$60 for 30 tablets (regularly $74)** | per 30 |
| Finasteride 1mg | **$90 for 60 tablets (regularly $110)** | per 60 |
| ReGenX Bundle | **$130 (regularly $160)** | bundle — contents to confirm |
| Follicure RX 3-in-1 spray (minoxidil + finasteride + ketoconazole) | **$70 per 50mL bottle (regularly $80)**; 2 for $140 (regularly $160) | per bottle |
- STATUS: repo-verified **Aug 2026**; not re-read 2026-12-17 (both petermd.com and getpetermd.com blocked). **HIGH refresh priority. Operator screenshot needed.** Follicure RX is compounded → not FDA-approved as a combination.
- Arithmetic: 60-count finasteride = $90 ÷ 2 months (1 tablet/day, 60 ≈ 2 months) = **$45.00/mo**.

---

## Numbers for tables (all arithmetic shown)
- Oak Hair Solution Rx vs oral treatments: $86 − $56 = **+$30/mo** for the compounded topical over an oral option.
- Oak women's compound vs entry plan: $95 − $59 = **+$36/mo**.
- Oak HAIRSAVE10 first order on the $59 entry plan: $59 − $10 = **$49.00** first month.
- Maximus 90-day charge, oral finasteride: $34.99 × 3 = **$104.97**.
- Happy Head promo→standard delta: $89 − $49 = **+$40**; $40 ÷ $49 = **+81.6%**.
- PeterMD finasteride per-month from the 60-count: $90 ÷ 2 = **$45.00/mo**.
- PeterMD 30-count promo saving: $74 − $60 = **$14** off (−18.9%); 60-count: $110 − $90 = **$20** off (−18.2%).
(Every figure that feeds these is Aug-2026 / Dec-6 repo data, NOT a fresh read — see status tags above.)

---

## Competitor read (top 5 for "is Oak legit" / "Oak hair loss review")
SERP positions could not be pulled first-hand (search hosts blocked; only WebSearch titles returned, not live ranks). Qualitative category read, not a verified SERP snapshot — flag if a ranked list is required.
1. **Oak's own site / press (oaklovesyou.com, newswire)** — self-describing; "is it legit" is exactly the gap they can't answer neutrally. Edge: an independent legitimacy check citing primary FDA labels + dated provider facts, stating plainly what we could and could not verify.
2. **Roundup/affiliate "best hair loss" lists (Healthline/Innerbody-style)** — rarely isolate one brand's legitimacy; pricing undated, no FDA-vs-compounded clarity. Edge: per-product FDA-approved/off-label/compounded labelling sourced to DailyMed, plus a read-dated price table.
3. **Reddit/forum "is Oak a scam" threads** — anecdotal, unsourced. Edge: primary labels + the verifiable refund/charge model, with honest "could not verify" notes.
4. **Coupon/promo-code sites** — stale, promo-first, no standard-vs-promo split. Edge: we separate first-order promo (HAIRSAVE10) from ongoing price and state the read date.
5. **Our own `is-happyhead-legit` page (internal benchmark, hair-loss.ts ~L1845+)** — the template to mirror: identity, pharmacy/licensing, FDA-vs-compounded, "what a legit provider looks like." Edge: consistency across the vertical + the only one backed by a same-day FDA label read.

---

## Could not verify (left out — operator action needed)
**Oak (Part A):**
- LegitScript certification — no verbatim badge/registry language ever captured; legitscript.com blocked. **Needs operator screenshot** of the seal/registry entry (entity, status, date). Do not quote badge text we have not seen.
- Dispensing pharmacy name + state license / NABP / NPI — not in repo; site blocked. Needs operator.
- Oak legal entity exact form — "Oak Longevity Holdings" (repo) vs "Oak Longevity Holdings Corp." (secondary newswire, unfetchable). Confirm against Oak Terms / state registry.
- Refund window, subscription cancellation, auto-renewal terms — only "review refunded if not approved" captured. Needs operator (Oak Terms/cancellation page).
- Prescribing-model specifics (async vs live, states, provider type). Needs operator.
- Minoxidil foam price — never captured. Needs operator.
- Complaint themes — **NOT sourced and must not be written.** §4 forbids Trustpilot (an "Oak Longevity" Trustpilot profile surfaced in search — deliberately NOT used/quoted/counted). BBB (bbb.org) blocked. No permitted primary complaint source reachable. No fabricated or paraphrased complaints until the operator supplies a permitted primary source (BBB narrative, FTC/state-AG action, or captured Reddit/Facebook threads).

**Part B prices:**
- Maximus, Happy Head, PeterMD full price sets — Aug 2026, NOT re-confirmed (sites blocked). Operator screenshots needed before any price is treated as current.
- Live SERP competitor positions (if a ranked list is required).

---

## Safety and wording notes (for Sloane + medical reviewer)
- **Compounded = not FDA-approved** (§2): state explicitly for Oak Hair Solution Rx (finasteride+minoxidil+tretinoin) and the women's oral compound, Maximus All-in-One Gel, PeterMD Follicure RX, Happy Head Custom Topical/SuperCapsule. FDA does not approve compounded combinations.
- **Oral minoxidil 2.5mg (Oak) is OFF-LABEL** for hair loss (approved drug Loniten/NDA 018154 is a hypertension tablet, brand discontinued). Frame as off-label, provider-supervised; note possible effects on heart rate / BP / fluid retention.
- **Finasteride:** FDA-approved for men only; **contraindicated in pregnancy**; women who are/may be pregnant must not handle crushed/broken tablets (verbatim label). Keep on any page naming finasteride.
- **No timelines.** Hair-loss results take months and reverse on stopping — keep hedged language; do not promise a start/stop week.
- **"Top pick" framing:** the Oak review calls Oak "our top pick for 2026" — an editorial ranking call (allowed, disclosed methodology). The is-oak-legit page should stay neutral/factual on legitimacy and **not lean on unverified LegitScript / pharmacy claims** until the operator sources them. Say what is confirmed (the Dec 6 self-read and the FDA label facts) and flag what is not.
- **No Trustpilot anywhere** (§4) — including in prose. The Maximus/Happy Head Trustpilot blocks still in `hair-loss.ts` are gated by `TRUSTPILOT_DATA_REMOVED`; do not reintroduce them in text.
- **Dates:** every price on the page is a Dec-6-2026 (Oak) or Aug-2026 (the other three) read, not a Dec-17 read. If the page shows a "verified" date, it must reflect those, not today.

---

## Blocked hosts (name for operator to allow)
Probed once each, 2026-12-17:
- `oaklovesyou.com`, `maximustribe.com`, `happyhead.com`, `petermd.com`, `getpetermd.com` — provider pricing/intake; DNS `ENOTFOUND` + proxy `connect_rejected` (403, 403, 403, 502, 403).
- `legitscript.com` — Oak LegitScript cert check; proxy `connect_rejected` HTTP 403.
- `bbb.org`, `accessnewswire.com` — surfaced in prior pass as blocked (not re-probed this session per "don't test which hosts work").
Reachable this session and used as sources of record: `dailymed.nlm.nih.gov`, `accessdata.fda.gov`. WebSearch reachable (used to locate sources only).

---

## Hand-off
Status **ready** → **Sloane**.
- **Strongest finding (fresh):** the FDA-approval spine for the is-oak-legit page is confirmed today against primary labels (DailyMed/FDA, read 2026-12-17) — oral finasteride FDA-approved (men only, pregnancy contraindication), topical minoxidil FDA-approved OTC, oral minoxidil 2.5mg off-label, Hair Solution Rx compounded/not FDA-approved. Oak's own commercial facts (prices, LegitScript, pharmacy, refund model) could NOT be re-read — oaklovesyou.com is blocked — so the Dec 6 2026 repo read stands as-is, not refreshed.
- **Could not verify:** all Oak commercial/legitimacy claims (LegitScript badge language, pharmacy name/license, legal-entity form, cancellation/refund terms, foam price) and all three Aug-2026 price sets (Maximus, Happy Head, PeterMD) — every provider host is network-blocked; these need operator screenshots.

---

## ADDENDUM — Oak facts VERIFIED from operator screenshots (oaklovesyou.com, read December 17, 2026)

First-hand reads from 5 operator screenshots of the live Oak intake/checkout, Dec 17, 2026.

**Legitimacy (confirmed visually):**
- "LegitScript certified · Licensed US providers" (hero badge) and "4.8 ★ · 150,000+ patients · LegitScript certified" (checkout header).
- Flow: free provider review, "Licensed in your state, usually within minutes. Refunded if not approved." → ships free "From a US pharmacy, tracked" → "From a licensed US pharmacy." CTA: "Secure your plan — $0 if not approved" / "only charged if a doctor approves."
- Payment plans: Klarna or Affirm. "Price never goes up." Care team: call/text/email/portal.
- Men's flagship: Hair Solution Rx = Finasteride + Minoxidil + Tretinoin, "one Rx formula" (For men); a women's Hair Solution Rx variant also shown. Minoxidil foam shown as a product.

**Current "from" prices (per-medication tiles, Dec 17, 2026):**
- Oral Minoxidil 2.5mg — from $59/mo
- Finasteride — from $59/mo
- Oral Compound (Women) — from $98/mo
- Topical Hair Spray (Hair Solution Rx spray) — from $89/mo
- (1-month non-plan rates seen in cart, with Oak's own strikethrough "regular": minoxidil/finasteride $69/mo [reg $140]; women's oral compound $128/mo [reg $239]; topical spray $109/mo [reg $207]. The "from $59/$89/$98" tiles are the cheapest plan tier.)
- Minoxidil foam: shown as a product but NO standalone price captured.

**PRICE CORRECTION vs repo:** repo/seed (read Dec 6) says oral minoxidil & finasteride from $56, Hair Solution Rx $86, women's oral $95. Live Dec 17 = $59 / $89 / $98. The existing Oak review in src/lib/seeds/hair-loss.ts is now STALE and must be updated to the Dec-17 figures + read date.

**NOT captured — do NOT assert on any page:**
- Exact dispensing pharmacy NAME + state license/NABP/NPI (only "a licensed US pharmacy" generically).
- Legal entity exact name ("Oak Longevity Holdings" unconfirmed in these shots).
- Specific refund window / cancellation / auto-renewal terms (only "refunded if not approved").
- HAIRSAVE10 discount code — NOT shown (a generic discount field + a "NAD+ 15% off first payment" promo appeared instead). Do not claim HAIRSAVE10.

Status: READY for Sloane to build is-oak-legit on Dec-17-verified facts + correct the Oak review prices.

### Footer screenshot (oaklovesyou.com, Dec 17, 2026)
- LegitScript Certified badge (3rd on-site confirmation). Also a "ClearMetabolic Top Choice 2026 · GLP-1 Provider" badge — treat as Oak's own marketing claim; do not present as independent award.
- Transparent contact: care@oaklovesyou.com and phone (435) 244-7757. (435 is a Utah area code — a soft signal only; do NOT assert Oak is Utah-based from an area code.)
- Legal/consent pages exist: Privacy, Terms, Telehealth consent, Accessibility (legitimacy signal — real telehealth governance pages).
- Tagline: "Prescription weight loss, ED, hair loss and longevity treatment, prescribed online and delivered to your door." → Oak is a multi-category telehealth brand (weight-loss, ED, hair-loss, longevity).
- Footer section "ASK AI ABOUT OAK LONGEVITY" with AI-assistant badges — Oak itself courts AI-citation surfaces.

CITEABLE for is-oak-legit: LegitScript certified (verified), licensed US providers, licensed US pharmacy (generic), free review refunded if not approved, transparent email+phone contact, published Terms/Telehealth-consent/Privacy pages. STILL do NOT assert: pharmacy name/license, legal entity name, refund-window days, HAIRSAVE10.
