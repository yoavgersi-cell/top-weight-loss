# QA: GLP-1 Cost Calculator v2 · 2026-12-17 · Reviewer: Felix · PR: https://github.com/yoavgersi-cell/top-weight-loss/pull/739

Verdict: **approve** (PASS) — safe for the operator to merge. No blockers; two non-blocking notes.

Reviewed at PR head `e7b475dc79e64274f4fb8db540c8013af4be5dff` (branch `claude/sloane-cost-calculator-v2`), built and served locally, logic unit-tested, rendered at 1440/390.

## 1. Monetization correctness + honesty rule (PASS — the headline finding)
Verified the structural partner model, not just today's data:
- `ProviderCta` renders **only** when `partner === true` AND a real tracked `affiliateUrl` exists (non-`#`). Server page (`glp1-cost-calculator/page.tsx` L80-106) sets `affiliateUrl` only for partners and throws at build if a partner lacks a link. Rendered CTAs all carry `rel="sponsored nofollow noopener noreferrer"`, `target="_blank"`, `data-source-flow="cost_calculator"`, `placement="result_card"`/`"table"`, and resolve to live `track.revoffers.com/aff_c?offer_id=…` links (welludr 1593, collective 1667, directmeds 1304, snag 1645, arbor 1741, bodybuildinghealth 1584, eden 1435, sprout 1286, bmimd 1332, fridays 1284, found 1162, skinnyrx 1464, healthrx 1630).
- Non-partners (embody, altrx, medvi, shed) get a "Not a partner" badge and **no** affiliate link — confirmed in the rendered table and result card.
- **"Never hide a cheaper non-partner" — tested the non-partner path directly** (not just trusting that welludr is today's cheapest partner). I replicated the component's exact selection logic (`effectiveRow`/`totalFor`/sort/`cheapestComp`/`cheapestPartner`/`showSeparatePartner`) and ran four scenarios:
  - Cheapest IS a partner (welludr $35) → shown first, no separate block. Correct.
  - Cheapest is a **non-partner** (embody $49) with a dearer partner (collective $59) → card names embody first with `cheapestIsPartner=false` (review link + "no affiliate link" note) AND surfaces collective separately as "the cheapest provider we have an affiliate link with" (`showSeparatePartner=true`). Correct.
  - Non-partner cheapest, all partners dearer → cheapest partner still surfaced. Correct.
  - `partner=true` but missing `affiliateUrl` → not treated as a partner link (and the server guard would fail the build first). Correct.
- Disclosure line states price and rank never depend on partner status. Matches house rule §4 and the tracker's model.

## 2. Prices + math vs the index (PASS — every figure traces to price-index.ts / BRAND_SHELF)
Confirmed live across toggle states:
- Compounded semaglutide: $35/mo → **$420** year-one (welludr $35, read Dec 9; no 12-month billing). ✓
- Brand gap (sema): cheapest brand cash = Luvo Ozempic $1,299 → **$15,588**/yr; gap **$15,168** ($15,588 − $420). ✓
- Compounded tirzepatide: $65/mo → **$780**; brand-tirz cheapest = Zepbound at altRx $1,249 → $14,988; gap $14,208. ✓
- Short-answer dearest-vs-cheapest sema gap $1,968 = (199−35)×12. ✓
- Month-to-month mode: welludr has no separately published m2m rate, so it correctly falls back to "only this plan is published" and keeps $35 (does not fabricate). embody's note ("month-to-month is $99") is read correctly to $99 in that mode.
- Stamps honest: "Prices verified November 18, 2026" (= `PRICE_INDEX_VERIFIED`) distinct from "latest price read December 10, 2026" (= derived `PRICE_INDEX_LATEST_READ`). Latest-read never presented as "verified". ✓

## 3. House rules (PASS)
- "Compounded medicines are not FDA-approved" present in the result card and FAQs. ✓
- `MedicalDisclaimer` present ("not medical advice"). ✓
- No efficacy/safety/weight-loss claims — price-only tool. ✓
- No Trustpilot anywhere (diff clean). ✓
- Provider fairness: non-partners shown factually, no editorializing. ✓
- Brand framed as cash/self-pay with the insurance + manufacturer-direct-pending (LillyDirect/NovoCare not yet verified) caveat, in both the brand result card and the brand-table footnote. ✓

## 4. Schema + SEO (PASS)
- `schema-check.mjs` on the rendered page: WebApplication (FinanceApplication), FAQPage (9 Questions = 4 new + 5 base), Article (image, datePublished, dateModified, author `@type: Organization`), BreadcrumbList — all present; only recommended-field WARNs (ImageObject dims; WebApplication Offer.availability/url — same pattern as the existing bmi-calculator/dose-schedule tools).
- Title `GLP-1 Cost Calculator 2026: Monthly & Year-One Price` (52 chars ≤60). Meta description 150 chars ≤160. One H1. Canonical absolute. Heading outline h1→h2→h3 with no skips; all 9 FAQ `<h3>` end with "?".
- All-provider table and brand table kept. Inbound links added (cheapest-glp1, tracker CTA, editorial-content, hub-home FAQ, verified-prices-glance, Ro brand article) — all targets return 200.
- Frozen titles: the H1 `TITLE` constant is unchanged; only this page's own meta title was updated (the spec's ask). No other page `title:`/`<h1>` touched.

## 5. Build / audit / render (PASS)
- `tsc --noEmit`: clean. `npm run build`: 0 errors.
- `seo-audit.mjs`: **RESULT: PASS (0 fails, 12 warns, 431 pages)**; 0 connection + 0 content failures. WARNs are pre-existing recommended-field baselines, not regressions from this PR.
- Screenshots (1440 + 390): result card, three metric tiles, partner badge/CTA, provider table and brand table all render; result card updates correctly across semaglutide/tirzepatide, compounded/brand, lowest/month-to-month; commitment toggle correctly hides on brand. Phone: table is horizontally scrollable inside its container (no page overflow), badges legible.

## Notes (non-blocking)
- WebApplication `Offer` is missing `availability`/`url` (recommended only) — consistent with the other two tool pages; optional future polish, not a gate. Do not add to pass the audit (already passes).
- `partner` flags and `affiliateUrl`s come from the weight-loss config blob at runtime; I verified the structural guard and the rendered output, which is what protects the honesty rule regardless of which providers are partners on a given day.

## Verified sources (opened / matching): index figures 6 / 6 traced to price-index.ts + BRAND_SHELF (welludr $35/$65, embody $49/$99, Luvo Ozempic $1,299, altRx Zepbound $1,249); derived totals recomputed and matched.
## Screenshots checked: /tmp/claude-0/s/569355409391/scratchpad/{desk-default,desk-tirz,desk-brand,phone-default,phone-table}.png
## Audit: PASS (12 recommended-field warnings, pre-existing)
