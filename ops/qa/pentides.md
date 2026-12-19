# QA: pentides · 2026-12-19 · Reviewer: Felix · PR: #747 (claude/sloane-pentides-price-index)
Verdict: block

Pentides added to the GLP-1 tracker as a non-partner. Data, tracker row, schema, build and audit are all correct, but the **review page `/weight-loss/reviews/pentides` renders a sponsored, href="#" affiliate CTA for a provider that asked to be listed** — the exact thing the independence rule forbids — and the **sitewide price ticker silently relabels the per-4-week price as "$199/mo"**. Both go back to Sloane.

## Blockers (file:line, what, why, the fix)

1. **Independence — sponsored CTA on the non-partner review page.**
   `src/components/pages/review-page.tsx:1074, 1420, 1586` — each renders `<ProviderCta href={provider.affiliateUrl} ...>` unconditionally. `provider-cta.tsx:61-66` always emits `<a href=... target="_blank" rel="sponsored nofollow noopener noreferrer">`. For Pentides `affiliateUrl === "#"`, so the live page renders **four** `rel="sponsored nofollow"` `href="#"` "Visit Pentides" buttons (verified in rendered HTML and the hero screenshot). The page also shows the partner disclosure "We may earn a commission from links on this page" and carries **no** "Not a partner" / "No affiliate link" treatment. A provider that emailed to be listed must buy nothing; this hands it four sponsored outbound CTAs and a commission framing.
   Fix: gate every `ProviderCta` on partner status (e.g. `provider.partner === true && provider.affiliateUrl !== "#"`), and for a non-partner render the "Not a partner"/"No affiliate link" treatment and drop the commission disclosure — the same structural rule `glp1-price-changes` and the cost-calculator already enforce. This is a provider-presentation/template change, so it is Sloane's to make, not mine.

2. **Per-4-week fidelity — sitewide ticker shows "$199/mo" with no 28-day basis.**
   `src/app/(main)/layout.tsx:26-31` (`tickerItems`) appends `/mo` to every `PRICE_INDEX` price with no per-provider note, and `src/components/price-ticker.tsx` renders it under the strip label "Verified prices · we may earn a commission". Now that Pentides is in `PRICE_INDEX`, the ticker shows **"Pentides from $199/mo"** on every weight-loss page (including `/weight-loss/cheapest-glp1` and `/weight-loss/switch-from-ozempic`). That is the silent per-4-week→/mo relabel requirement #2 forbids, and the "we may earn a commission" strip implies monetisation of a non-partner. (Ticker sort gives Pentides rank = order.length, i.e. last — no preferential position, that part is fine.)
   Fix (Sloane's call): exclude non-partner providers from the ticker, or render Pentides' ticker figure without a bare "/mo" and ensure the commission label doesn't cover it.

## Notes (non-blocking)
- `src/data/products.json` Pentides carries `rating: 8, ratingLabel: "Good"`, `reviewCount: 0`. Not rendered today (Pentides isn't in `ranking.providerOrder`, so `editorial` is null and no score shows) — but it is placeholder score data on a provider we must never score. Set `rating` to 0/remove the label so it can never surface.
- PR body says the review page shows an "Expert Review" badge instead of a score. It shows neither — it shows the partner CTA + commission disclosure (0 "Expert Review" in rendered HTML). Description overstated; verify by render, which is why this is a block.

## Verified sources (count opened / count matching)
Provider site network-blocked to us; source is the operator's dated first-hand check (operator-verified December 19, 2026). Confirmed every figure in the diff matches the task brief exactly: semaglutide from $199, tirzepatide from $279, microdose $229 / $259 (all per 4 weeks); no membership / no auto-renewal; cancel help@thepentides.com; card auth released if not approved / cancelled before approval; 40 U.S. jurisdictions; Medical Director James O. Hill II, DO; readOn/datePublished 2026-12-19; all attributed "operator-verified", not "read by us". Compounded = not FDA-approved stated throughout. No Trustpilot anywhere.

## Independence checks
- NOT in `AFFILIATE_PROVIDER_IDS` (config.ts:431-468) — pass.
- NOT in `ranking.providerOrder` (config-store.ts) — pass.
- Excluded from the affiliate carousels on `/weight-loss/cheapest-glp1` and `/weight-loss/switch-from-ozempic` (only a footer directory link + the ticker appear) — carousel pass; ticker is Blocker 2.
- Tracker row: "Not a partner" badge + "No affiliate link", no sponsored link, appended at end, `PRICE_INDEX_VERIFIED` not moved — pass.
- Review page: **FAIL** (Blocker 1).

## Regression (logo text-wordmark fallback)
Pass. `review-page.tsx` / `reviews-index-page.tsx` render the `provider.logo ? <img> : <span wordmark>` branch. Providers with a logo (embody and 27 others) still render their `<img>` and editorial score; Pentides (empty logo) renders a plain text wordmark. Verified in rendered HTML (28 logo imgs intact, 0 for Pentides) and screenshots (embody logo + 9.8/10 intact; Pentides clean wordmark).

## Screenshots checked (paths)
/tmp/pentides-review-desk.png, /tmp/pentides-review-phone.png, /tmp/reviews-index-desk.png, /tmp/reviews-index-phone.png, /tmp/embody-review-desk.png, /tmp/embody-review-phone.png, /tmp/tracker-desk.png, /tmp/tracker-phone.png

## Build / Audit: PASS
tsc clean; `npm run build` 0 errors; `AUDIT_BASE=... node scripts/seo-audit.mjs` → RESULT: PASS (0 fails, 13 warns, 433 pages); Pentides review Article JSON-LD: datePublished 2026-12-19, dateModified 2026-12-19, author @type Organization, image present. Warns are all pre-existing recommended-field categories.
