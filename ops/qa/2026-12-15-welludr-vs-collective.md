# QA: welludr-vs-collective · 2026-12-15 · Reviewer: Felix · PR: https://github.com/yoavgersi-cell/top-weight-loss/pull/733

Status: ready (hand-off to operator)
Request: QA the new comparison page `/weight-loss/articles/welludr-vs-collective` (Sloane, operator-approved pilot). Operator merges; Felix does not.

**Verdict: CONCERNS — do not merge until items B1 and B2 are resolved.**
Prices, math, CTAs, schema, audit and rendering all pass. Two provenance/accuracy items in the price-history paragraph and the stated read date need Sloane/operator action before merge. I did not reword them myself — they are factual claims, not mechanical fixes.

## Blockers (must fix before merge)

**B1 — Price-history sentence misstates the source (file `src/data/welludr-vs-collective.ts`, section "Is welludr's $35 price a promotion or the regular rate?", line ~122).**
Current text: *"our change log records it at $41 and $39 in November under a \"Black Friday\" banner before settling at $35."*
What the logged sources actually say:
- `src/components/reddit-community.tsx`: welludr compounded semaglutide was **$41 on October 28, 2026** (not November) and **$39 on November 20, 2026**, then **$35 on November 26, 2026**.
- `src/lib/price-index.ts` (wellmedr row): the **"Black Friday sale discount applied" banner is logged on Dec 4, 2026** (alongside the $35 price, first read $35 on Nov 26). The Nov 20 read at $39 is labelled "Monthly Plan"; no Black Friday banner is recorded over the $41/$39 period.
So two sub-claims are wrong: $41 was October, not November; and the Black Friday banner was not shown over the $41/$39 prices. This is a fact-vs-source mismatch (qa-review step 1 / house rule §1).
Fix (Sloane to apply, exact figures from the logged sources): e.g. *"our change log records it at $41 on October 28 and $39 on November 20 before it settled at $35 under a \"Black Friday\" banner in late November."* (Confirm against the change log; do not invent dates.)

**B2 — The "Dec 15, 2026 first-hand re-read" is not recorded anywhere in the repo.**
The page states "read Dec 15, 2026" ~15 times and the PR body says both rows were "re-read first-hand Dec 15, 2026 (unchanged)," but `src/lib/price-index.ts` still carries `readOn: "2026-12-09"` for both the `wellmedr` and `collective` rows, with no Dec 15 note. I can verify the figures ($35 / $65 / $59 / $69 / $199) against the **Dec 9** index read, but I cannot verify a Dec 15 read from the repo (house rule §1 dated-source rule; §3 "never backfill"). The numbers are correct either way because they are unchanged, so this is a provenance gap, not a wrong price.
Resolve one of two ways: (a) if the Dec 15 re-read genuinely happened, update the two price-index rows' `readOn`/notes to log it, so the article's date is traceable; or (b) change the article's read-date language to the logged **Dec 9, 2026** index read. Operator's call.

## Notes (non-blocking)
- **Known image gap (expected, not a blocker):** no dedicated grid/schema image — `Article.image` falls back to `https://www.treatmentshub.com/og-default.png` (confirmed in JSON-LD), same pattern as `embody-vs-ro-weight-loss`. Degrades gracefully. The in-body welludr gallery screenshot (`welludr-why-choose.webp`, 1400×854) is present, legible, shows no price and no PII. Follow-up: generate the article image with `scripts/article-image.mjs` when AI image credits return.
- Gallery figure caption reads "captured November 5, 2026" while the body says the provider was read Dec 15 — an older gallery capture reused; acceptable, worth a glance if the image is regenerated.
- Collective's card renders the provider name as "Collective Health"; the article prose uses "Collective." Consistent with existing provider config; no action needed.
- The embedded gallery `<img>` is `loading="lazy"`; it does not decode in a headless full-page capture until scrolled into view (showed blank in the raw full-page shot). It loads correctly in a normal browser — verified by direct render (naturalWidth 1400).

## Verified facts (opened / matching)
Prices — all match `src/lib/price-index.ts` (Dec 9 read) and the first-hand figures in the PR:
- welludr (wellmedr row): semaglutide **$35/mo**, tirzepatide **$65/mo**, promo banner "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!", no end date, no membership. ✓
- Collective row: semaglutide **$59/mo**, tirzepatide **$69/mo**, **$199/year** membership billed annually after a **21-day free trial**, flat at any dose. ✓
- Brand prices in body: welludr Ozempic **$1,399**, Zepbound **$1,599** — match `BRAND_SHELF` (welludr figures, Dec 9). ✓
- "$49 earlier list price" and "$89 tirzepatide" history — supported by `reddit-community.tsx` (welludr's earlier 12-month rates). ✓
Year-one math (re-computed, all correct and clearly labelled "our arithmetic"):
- welludr: 12×$35 = **$420**; 12×$65 = **$780**.
- Collective: 12×$59 + $199 = **$907**; 12×$69 + $199 = **$1,027**.
- Gaps: **$487** (sema), **$247** (tirz). Effective monthly incl. membership: **$75.58** (sema), **$85.58** (tirz); $199/12 ≈ $16.58. ✓
- No price stated as beyond-last-read; welludr's $35/$65 flagged promotional with no end date throughout; Collective's as standard flat rate. ✓

## House rules
- Compounded = **not FDA-approved** stated repeatedly (key takeaways, every table, FDA-sourced section). ✓
- No efficacy / safety / weight-loss-timeline claims; repeated "a licensed clinician, not the price, decides." ✓
- **No Trustpilot** in rendered output (only a source comment saying "no Trustpilot"). ✓
- Provider fairness: both presented factually, neither editorialised against; "what we could not see" limitation on each. ✓
- No fabricated testimonials; no model identifiers; author is the Research Team (Organization). ✓

## Name mapping & links
- welludr used as brand in title/H1/body; CTA routes to our `wellmedr` ProviderCta → `https://track.revoffers.com/aff_c?offer_id=1593&aff_id=12904` (live, rel="sponsored nofollow"). ✓
- Collective CTA → `https://track.revoffers.com/aff_c?offer_id=1667&aff_id=12904` (live, rel="sponsored nofollow"). ✓
- Both review internal links resolve: `/weight-loss/reviews/wellmedr` 200, `/weight-loss/reviews/collective` 200. All other internal links (price tracker, cheapest-glp1, how-to-choose, tirzepatide-vs-semaglutide, compounded-vs-brand, before-you-prepay, is-wellmedr-legit) return 200. ✓
- Generic top-2 block correctly suppressed; the page renders its own two-card [wellmedr, collective] block (`isWelludrVsCollective`). ✓

## SEO / AEO
- Title: "welludr vs Collective (2026): $35 vs $59 GLP-1 Cost" (51 chars). ✓
- Meta description: 152 chars. ✓
- One `<h1>`; no heading skips (H1 → H2 → H3). ✓
- 8 section headings; 7 are questions ending in "?" → FAQPage with 7 Question/Answer nodes. ✓
- Canonical absolute: `https://www.treatmentshub.com/weight-loss/articles/welludr-vs-collective`. ✓
- Article JSON-LD: `datePublished` 2026-12-15, `dateModified` 2026-12-15, `author` @type Organization, `image` present (og-default fallback), BreadcrumbList present. ✓
- AI-tells grep (qa-review §6): clean, no hits.

## Schema check (`scripts/schema-check.mjs`)
Types: Organization×3, WebSite, Article, ImageObject, BreadcrumbList, FAQPage, Question×7, ItemList, Product×8, Offer×8.
Only WARNs: `ImageObject` missing caption/name/description/width/height — site-wide recommended-field baseline (390 pages), driven here by the default-OG fallback, not a page-specific defect. No required-field gaps for the new page.

## Build / audit / render
- `npx tsc --noEmit -p .`: clean (exit 0).
- `npm run build`: clean, 0 errors; page prerenders.
- `AUDIT_BASE=http://localhost:4201 node scripts/seo-audit.mjs`: **RESULT: PASS** (0 fails, 12 warns, 431 pages). All 12 warns pre-existing/site-wide; 0 content failures, 0 connection failures.
- Screenshots (1440 & 390): masthead/H1/author, key takeaways, the two-card provider block (both cards + live "Visit Site" CTAs + "Read full review" links), and all price tables render; tables wrap cleanly and are readable on the 390px phone view with no horizontal overflow.

## Screenshots checked (paths)
- /tmp/claude-0/s/569355409391/scratchpad/welludr-1440-full.png
- /tmp/claude-0/s/569355409391/scratchpad/welludr-390-full.png
- /tmp/claude-0/s/569355409391/scratchpad/clip-1440-block.png
- /tmp/claude-0/s/569355409391/scratchpad/clip-390-providerblock.png
- /tmp/claude-0/s/569355409391/scratchpad/clip-390-block2.png (welludr + Collective cards, both CTAs)
- /tmp/claude-0/s/569355409391/scratchpad/clip-390-block3.png (TOC, 7 "?" headings)
- /tmp/claude-0/s/569355409391/scratchpad/clip-390-table1.png (first comparison table, phone)
- /tmp/claude-0/s/569355409391/scratchpad/webp-direct.png (in-body welludr screenshot, full content, no price/PII)

## Audit: PASS (12 site-wide warns; 0 content failures)
