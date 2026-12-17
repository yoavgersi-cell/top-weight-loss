# 2026-12-17-hair-loss-pass — research
Date: 2026-12-17 · Author: Atlas · Status: ready · Next: Sloane
Brief: ops/briefs/2026-12-17-other-verticals-opportunity-map.md (hair-loss section)

## Question and scope
Groundwork to extend the playbook to HAIR LOSS. Two deliverables:
1. **Price verification** for a future `src/lib/hair-loss-price-index.ts` — current, dated prices for each MONETIZED hair-loss provider (finasteride, minoxidil, dutasteride, combos, topicals).
2. **Oak legitimacy research** for an `is-oak-legit` page — who Oak is, pharmacy + licensing, FDA-approved vs compounded, prescribing model, refund/cancellation, real complaint themes.

House-rule gates applied: no fabricated prices/quotes (§1); a price enters the index only if first-hand-read-and-dated or operator-verified (§1); compounded = "not FDA-approved" (§2); NO Trustpilot data anywhere (§4, Trustpilot removal notice 2026-11-16); blocked hosts named, not silently substituted.

---

## CRITICAL ENVIRONMENT BLOCKER (read first — house rule §1)
**Every hair-loss provider pricing site is network-blocked in this session, so NO price could be re-verified first-hand today.** DNS fails (`ENOTFOUND`) for:
- `oaklovesyou.com` (Oak)
- `maximustribe.com` (Maximus)
- `happyhead.com` (Happy Head)
- `petermd.com` (PeterMD)
- `legitscript.com`, `bbb.org`, `accessnewswire.com` (Oak legitimacy sources)
- `hims.com` resolves but returns **HTTP 403** (bot-block) — not readable either.

Reachable and used: **DailyMed** and **FDA Drugs@FDA (accessdata.fda.gov)** — these gave the FDA-approval facts below. **WebSearch** works (used only to locate sources, not as a source of record).

**Consequence for the price index:** the figures in section 3 are carried forward from the repo's *prior* first-hand reads (already dated in `src/lib/seeds/hair-loss.ts`). They satisfy §1 as previously-verified-and-dated, but I could NOT re-confirm them today. Three of four sets are ~4 months old (Aug 2026) and should be refreshed by **operator screenshot** before the index ships. Oak is fresh (read 2026-12-06). Each row below is tagged with its status.

---

## Monetized provider set (confirmed from repo)
Source read 2026-12-17: `src/lib/seeds/hair-loss.ts` + `src/lib/config.ts`.
- **Monetized (RevOffers affiliate URL on the provider record → `ProviderCta` earns):**
  - **oak** — `track.revoffers.com/aff_c?offer_id=1724&aff_id=12904`
  - **maximus** — `offer_id=1347&aff_id=13399`
  - **happyhead** — `offer_id=1389&aff_id=12904`
  - **petermd** — `offer_id=1344&aff_id=12904`
- **Homepage-only / NOT monetized (kept for "X vs" only):** hims (`hims.com/hair-loss`), keeps (`keeps.com`), ro (`ro.co`). Leave their legit pages until monetized (matches brief).

**Repo gap to flag for Sloane:** `oak` is monetized via its `affiliateUrl` but is **NOT** in `AFFILIATE_PROVIDER_IDS` (config.ts ~L410-446), which gates the product carousel/catalog and `llms.txt` PARTNERS. maximus, happyhead, petermd ARE in that list. So Oak's CTA link pays, but Oak is excluded from the product-carousel/affiliate-landing surfaces. If the price index or hub block should surface Oak as a partner, add `"oak"` to `AFFILIATE_PROVIDER_IDS`.

---

## Oak — identity (confirmed in repo + secondary)
Source: `src/lib/seeds/hair-loss.ts` Oak review (`updatedAt: 2026-12-06`, first-hand read of oaklovesyou.com intake/checkout, recorded by prior pass).
- **Name/slug:** `oak` / "Oak". Repo states legal entity **"Oak Longevity Holdings"**. A WebSearch-surfaced newswire (accessnewswire.com, **secondary / press-release style, could NOT fetch to verify**) refers to **"Oak Longevity Holdings Corp."** and claims Oak is "a telehealth technology platform — not a healthcare provider … does not diagnose, prescribe, or treat. It connects you to clinical services." Treat as **secondary/unverified**; confirm against Oak's own Terms of Use (operator).
- Oak is a multi-vertical telehealth brand (also weight-loss/GLP-1). Hair-loss line per repo first-hand read: oral minoxidil 2.5mg, oral finasteride, "Hair Solution Rx" compounded spray (finasteride + minoxidil + tretinoin, men), a women's oral compound, minoxidil foam.

---

## Verified facts (FDA-approval status — primary, read 2026-12-17)
| Fact | Exact figure / quote | Source (link) | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Finasteride 1mg (Propecia) is FDA-approved for male pattern hair loss, **men only** | "PROPECIA is indicated for the treatment of male pattern hair loss (androgenetic alopecia) in MEN ONLY." / "PROPECIA is not indicated for use in women." | [DailyMed Propecia label, setid 6f904709-65aa-44ce-b144-b4c8a0416e36](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6f904709-65aa-44ce-b144-b4c8a0416e36) | Revised 8/2022; DailyMed updated 2024-10-14 | 2026-12-17 | verbatim |
| Finasteride contraindicated in pregnancy; male-fetus risk | "Finasteride use is contraindicated in women when they are or may potentially be pregnant." / "finasteride may cause abnormalities of the external genitalia of a male fetus…" / "Women should not handle crushed or broken PROPECIA tablets when they are pregnant or may potentially be pregnant." | DailyMed Propecia label (as above) | Revised 8/2022 | 2026-12-17 | verbatim |
| Propecia NDA approved 1997; RLD | NDA 020788, PROPECIA finasteride 1 mg tablet oral, Organon; original approval **12/19/1997**; latest labeling suppl 08/01/2022 | [FDA Drugs@FDA NDA 020788](https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=020788) | 1997 / 2022 | 2026-12-17 | verbatim |
| Topical minoxidil is an FDA OTC product for hair regrowth | Active ingredient "Minoxidil USP 2% w/v"; Use: "to regrow hair on the scalp"; Category "HUMAN OTC DRUG LABEL" (2% for women; 5% for men sold the same way) | [DailyMed minoxidil 2% topical, setid 42c489ff-7369-4fce-9653-8b250a8e07fc](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=42c489ff-7369-4fce-9653-8b250a8e07fc) | Updated 2026-12-03 | 2026-12-17 | verbatim |
| **Oral** minoxidil is a blood-pressure tablet — **no FDA approval for hair loss** (hair-loss use is off-label) | LONITEN (minoxidil) oral tablet 2.5mg/10mg, NDA 018154, Pfizer; original approval **10/18/1979**; marketing status **Discontinued**. No hair-loss indication exists for oral minoxidil. | [FDA Drugs@FDA NDA 018154](https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=018154) | 1979 (label suppl 2015) | 2026-12-17 | verbatim (brand facts) / derived (off-label inference) |
| Compounded multi-active topicals/sprays are not FDA-approved as a finished combination | House rule §2 wording: a 503A-compounded finasteride+minoxidil+tretinoin (Oak), dutasteride+minoxidil+tretinoin+fexofenadine (Maximus), or minoxidil+finasteride+ketoconazole (PeterMD) combination is **not FDA-approved**. FDA does not approve compounded drugs. | DailyMed shows no approved combination product for these actives (derived from absence) | 2026-12-17 | 2026-12-17 | derived |

**Wording for Sloane (is-oak-legit + index safety line):** Oral finasteride = FDA-approved (men only; pregnancy contraindication). Topical minoxidil = FDA-approved OTC. Oral minoxidil 2.5mg = **off-label** for hair loss (approved only for hypertension). Hair Solution Rx spray = **compounded, not FDA-approved as a combination**. These are the exact claims the repo already makes in the Oak review — now backed by dated primary labels above.

---

## Numbers for tables (hair-loss price index)
All figures below are **carried forward from the repo's prior first-hand reads** (`src/lib/seeds/hair-loss.ts`). Provider sites were blocked today → none re-verified this session. Status tag on each block.

### Oak — read 2026-12-06 (oaklovesyou.com intake/checkout); FRESH, re-verify advisable
| Plan / treatment | Price (verbatim) | Billing | Notes |
|---|---|---|---|
| Plans (entry) | **from $59/month** | monthly | "plans start at $59/month" |
| Oral minoxidil 2.5mg | **from $56/month** | monthly | off-label for hair loss |
| Oral finasteride | **from $56/month** | monthly | FDA-approved, men |
| Hair Solution Rx topical spray (finasteride + minoxidil + tretinoin, men) | **from $86/month** | monthly | compounded, not FDA-approved as combo |
| Women's oral compound | **from $95/month** | monthly | compounded |
| Minoxidil foam (topical) | price not captured | — | needs operator |
- Promo: new-patient code **HAIRSAVE10 = $10 off first order**. Provider review and shipping **free**; charged only if a provider prescribes; **review refunded if not approved**. LegitScript certified (claim — see "could not verify").
- STATUS: **repo-verified 2026-12-06; not re-verified today (site blocked).** Freshest of the four — lowest refresh priority, but confirm the $56/$59/$86/$95 figures still hold + capture foam price.

### Maximus — read Aug 2026 (maximustribe.com published pricing); STALE ~4 mo, re-verify
Billed as a **90-day supply**, shown here as per-month equivalents (as the provider presents them):
| Treatment | Price (verbatim) | Billing |
|---|---|---|
| Oral Minoxidil | **$24.99/mo** | 90-day supply |
| Oral Finasteride | **$34.99/mo** | 90-day supply |
| Oral Dutasteride | **$34.99/mo** | 90-day supply |
| Minoxidil+ Gel | **$44.99/mo** | 90-day supply |
| Dutasteride+ Gel | **$54.99/mo** | 90-day supply |
| Oral Minoxidil + Oral Dutasteride combo | **$59.99/mo** | 90-day supply |
| All-in-One Gel (dutasteride, minoxidil, tretinoin, fexofenadine) | **$64.99/mo** | 90-day supply |
- STATUS: **repo-verified Aug 2026; not re-verified today (site blocked).** HIGH refresh priority (4 months old). Needs operator screenshot.

### Happy Head — read Aug 2026 (happyhead.com published pricing); STALE ~4 mo, re-verify
| Product | Price (verbatim) | Billing |
|---|---|---|
| Custom Topical (dutasteride 0.3% / minoxidil 8% / retinoic acid 0.001% / hydrocortisone 1%) | **$49 first order, regularly $89/month** | monthly subscription |
| 3-in-1 Daily SuperCapsule (dutasteride 0.5mg, minoxidil 1.25mg, vitamin D3) | **$49 first order, regularly $89/month** | monthly subscription |
| Dual Action Bundle (topical + oral) | **$98 first order, regularly $178** | monthly subscription |
- Subscribing saves **20%**; advertises a **6-month growth guarantee** (terms on site — confirm). Topical minoxidil up to **8%** (vs 5% typical OTC).
- STATUS: **repo-verified Aug 2026; not re-verified today (site blocked).** HIGH refresh priority. Note the $49 is a **first-order promo**; standard/ongoing is **$89/mo**.

### PeterMD — read Aug 2026 (petermd.com published pricing); STALE ~4 mo, re-verify
| Product | Price (verbatim) | Qty / billing |
|---|---|---|
| Finasteride 1mg | **$60 for 30 tablets (regularly $74)** | one-time / per 30 |
| Finasteride 1mg | **$90 for 60 tablets (regularly $110)** — about $45/month | per 60 (derived: $90 ÷ 2 months = $45/mo) |
| ReGenX Bundle | **$130 (regularly $160)** | bundle — confirm contents |
| Follicure RX 3-in-1 spray (minoxidil + finasteride + ketoconazole) | **$70 per 50mL bottle (regularly $80)**; **2 for $140 (regularly $160)** | per bottle |
- STATUS: **repo-verified Aug 2026; not re-verified today (site blocked).** HIGH refresh priority. "Regular" rates shown are the standing prices; the lower figures are current promos. The only topical in the set with **ketoconazole**.

### Arithmetic shown
- PeterMD 60-count finasteride monthly: **$90 ÷ 2 months (one tablet/day, 60 tablets ≈ 2 months) = $45.00/mo.** (Repo's "~$45/month" confirmed.)
- Maximus per-month figures are the provider's own stated $/mo on a 90-day (3-month) billing cycle; e.g. oral finasteride $34.99/mo × 3 = **$104.97 per 90-day charge** (provider presents as $34.99/mo).
- Happy Head promo→standard delta: first order $49 → month 2 onward **$89/mo** = **+$40 (+81.6%)** after month 1 ($40 ÷ $49).

---

## Competitor read (top 5 for "hair loss price index" / "best online hair loss treatment cost")
NOTE: SERP ranking could not be pulled first-hand (search hosts blocked; only WebSearch titles returned, not live SERP positions). This is a qualitative read of the category pattern, not a verified SERP snapshot — flag to operator if a ranked competitor list is required.
1. **Hims/Hers & Keeps own pages** — strong brand/price pages but self-serving (only their own prices); no cross-provider comparison. Edge: we compare 4 providers with dated, published prices side by side.
2. **Healthline / GoodRx-style roundups** — broad "best of" lists, rarely with a dated per-provider price table; prices often generic or absent. Edge: a dated, checkable per-plan price index (the exact dated-table asset Copilot cites; hub already ~757 citations).
3. **Innerbody / Medical News Today reviews** — long reviews, but pricing buried and undated, no compounded-vs-FDA clarity. Edge: explicit FDA-approved vs off-label vs compounded labelling per product, sourced to DailyMed/FDA.
4. **RealSelf / forum threads** — anecdotal cost ranges, no primary sourcing. Edge: primary labels + provider-published prices with read dates.
5. **Provider-affiliate "coupon" sites** — promo-code focused, stale, no standard-vs-promo distinction. Edge: we separate first-month promo from ongoing price (Happy Head $49→$89; PeterMD promo vs regular; Oak HAIRSAVE10) — the transparency framing the brief wants.

---

## Could not verify (left out — operator action needed)
**Prices (operator screenshot/verification needed before index ships):**
- Maximus, Happy Head, PeterMD full price sets — carried from Aug 2026, **not re-confirmed** (sites blocked). Treat as provisional; refresh by screenshot.
- Oak minoxidil **foam** price — never captured.
- Hims / Keeps / Ro prices — not monetized and never verified; leave as "See site" (do not add to index).

**Oak legitimacy items (could not source this session):**
- **LegitScript certification** — repo asserts "LegitScript certified" (Dec 6 read) but legitscript.com is blocked; I could NOT independently confirm a current registry entry. Needs operator screenshot of the LegitScript seal/registry listing (entity name + cert status + date).
- **Dispensing pharmacy name + state license / NABP/NPI** — not in repo, Oak site blocked. Needs operator (read off a prescription label or Oak's pharmacy disclosure page).
- **Oak legal entity exact form** ("Oak Longevity Holdings" repo vs "Oak Longevity Holdings Corp." secondary newswire) — confirm against Oak Terms of Use / state corporate registry.
- **Refund & cancellation terms** — only "review refunded if not approved" + HAIRSAVE10 captured. Subscription cancellation policy, refund window, auto-renewal terms NOT captured. Needs operator (Oak Terms / cancellation page).
- **Complaint themes** — **NOT sourced.** House rule §4 forbids Trustpilot (a Trustpilot "Oak Longevity" profile surfaced in search — deliberately NOT used, quoted, or counted). BBB blocked. No primary complaint source reachable. Do NOT write complaint themes until the operator supplies a permitted primary source (BBB narrative, FTC/state AG action, or captured Reddit/Facebook threads). **No fabricated or paraphrased complaints.**
- **Prescribing model specifics** (async vs live visit, which states, provider type) — repo says "US-licensed provider review"; details unconfirmed. Needs operator.

---

## Safety and wording notes (for Sloane + medical reviewer)
- **Compounded = not FDA-approved** (§2): say this explicitly for Oak Hair Solution Rx (finasteride+minoxidil+tretinoin), Maximus All-in-One Gel (dutasteride+minoxidil+tretinoin+fexofenadine), PeterMD Follicure RX (minoxidil+finasteride+ketoconazole), Happy Head Custom Topical/SuperCapsule. FDA does not approve compounded combinations.
- **Oral minoxidil 2.5mg (Oak) is OFF-LABEL** for hair loss — approved drug (Loniten/NDA 018154) is a hypertension tablet, now discontinued as a brand. Frame as off-label, provider-supervised; note possible effects on heart rate/BP/fluid retention.
- **Finasteride wording:** FDA-approved for men only; **contraindicated in pregnancy**; women who are/may be pregnant must not handle crushed/broken tablets (verbatim label). Not for women. Keep this on any page mentioning finasteride.
- **Do not promise a timeline.** Hair-loss results take months and reverse on stopping — keep the repo's hedged language.
- **Oak "top pick" claim:** the repo review calls Oak "our top pick for 2026." That's an editorial ranking call (allowed, §4 disclosed methodology), but the is-oak-legit page should stay neutral/factual on legitimacy and not lean on unverified LegitScript/pharmacy claims until sourced.
- **No Trustpilot** anywhere on the new pages (§4) — including the Maximus/Happy Head Trustpilot blocks that still exist in `hair-loss.ts` (those are gated by `TRUSTPILOT_DATA_REMOVED`; do not reintroduce in prose).

---

## What's ready to build vs blocked
**READY:**
- FDA-approval / off-label / compounded wording for every product (primary labels, dated above) — use across is-oak-legit, the index, and the hub/shampoos/iron-deficiency/cost partner blocks.
- Monetized set + RevOffers IDs confirmed (oak, maximus, happyhead, petermd) → `hair-loss-price-index.ts` structure can be built now with price rows flagged provisional.
- `is-oak-legit` skeleton: identity, FDA-vs-compounded section, prescribing model, "what a legit provider looks like" (mirror existing `is-happyhead-legit` in hair-loss.ts L1845+).
- Partner-CTA surfacing on hub / do-hair-loss-shampoos-work / iron-deficiency-hair-loss / hair-loss-treatment-cost / breezula pages (brief's vertical top-2 rule) — note the `oak` + `AFFILIATE_PROVIDER_IDS` gap first.

**BLOCKED (needs operator):**
- Re-verified/fresh prices for Maximus, Happy Head, PeterMD (screenshots) + Oak foam price.
- Oak LegitScript cert, pharmacy name/license, refund/cancellation terms, complaint themes (permitted source).
- Live SERP competitor positions (if a ranked list is required).

## Blocked hosts (name for operator to allow)
- `oaklovesyou.com`, `maximustribe.com`, `happyhead.com`, `petermd.com` (provider pricing — all `ENOTFOUND`)
- `hims.com` (resolves but HTTP 403 bot-block)
- `legitscript.com`, `bbb.org`, `accessnewswire.com` (ENOTFOUND)
- Reachable this session: dailymed.nlm.nih.gov, accessdata.fda.gov, WebSearch.
