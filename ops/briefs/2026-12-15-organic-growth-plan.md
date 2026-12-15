Date: 2026-12-15 · Author: Cleo · Status: ready · Next: Dashiell (decide) → Sloane (apply) / Atlas (if new page)
Request (Dashiell): a short, repo-grounded, organic-only growth plan — (1) is the money correct organically, (2) spread exposure beyond welludr/embody to Eden/Collective/Sprout etc., (3) 5–8 query-expansion angles. Ranked by impact/effort.

Data state this session: GSC / Bing Webmaster / Windsor = BLOCKED (no live traffic numbers — nothing estimated). Ahrefs = Free plan, no keyword/competitor data. Keyword Tool guest = used for phrasing/demand shape only (strings, no volumes); 40/120 daily used. All findings below are grounded in the repo (`products.json`, `config-store.ts`, page templates) or clearly marked NEEDS OPERATOR EXPORT.

---

## PRIORITIZED ACTION LIST (do this, in this order)

### DO-NOW (one-line config/constant edits, sitewide effect, ~minutes each — Sloane)
1. **Fix the `-alternatives` CRO block.** `article-page.tsx` ~L659 hardcodes `["embody","altrx","trimrx"]` — the comment calls them "our three GLP-1 partners" but in `products.json` **all three are `partner:false`**. This block fires on ~14 high-intent *alternatives* pages. Swap to a partner trio (e.g. `["eden","collective","wellmedr"]`). Highest impact, lowest effort.
2. **Fix the sitewide default top-picks order.** `TOP_TWO_PICK_IDS = ["embody","altrx"]` (top-providers-block.tsx L150) and the default `TopThreePicks` order `["embody","eden","collective"]` (config-store L4506) both put **embody at #1** — `partner:false` in the repo. Put a confirmed partner (Eden or Collective) in slot #1; keep embody only if the operator confirms a live deal (see item A).
3. **Fix `ro-cost` "Paying cash? Our top 2 picks."** It reuses `TOP_TWO_PICK_IDS` (embody/altrx, both non-partner). A page about Ro's high cash price should route cash-seekers to cheap **partners** — set its `providerIds` to e.g. `["collective","eden"]` or `["wellmedr","eden"]`.
4. **Fix the EXPLORE set on `how-to-choose-a-glp1-provider`.** Currently embody/altrx/medvi/wellmedr — only wellmedr is a partner. Replace altrx + medvi with Eden + Collective (both partners, both with verified flat-price stories).

### THIS-WEEK (content/placement — Sloane, or Atlas if a new page)
5. **Add Collective + Sprout to the flagship `glp1-provider-comparison`.** The page is hardcoded to 8 ids (wellmedr, embody, eden, directmeds, medvi, trimrx, altrx, ro) and its prose says "all eight are commercial partners" — but 4 of the 8 (embody, medvi, trimrx, altrx) are `partner:false`. Collective ($59/$69 flat) and Sprout ($99 flat) are partners with clean price stories and are **absent**. Adding them spreads exposure AND corrects the prose claim.
6. **Give Sprout any high-intent placement at all.** Sprout appears in **zero** curated blocks (not TopThree, TopTwo, tirzepatide top-3, weight-loss-pills, EXPLORE, or the comparison) — only its own review/cost/alternatives pages and the quiz. It is the most under-exposed partner. Add it to the comparison (item 5) and to the tirzepatide/cheapest sets where its flat price qualifies.
7. **Non-partner "is-X-legit" pages leak twice.** is-altrx / is-medvi / is-trimrx / is-shed / is-embody-legit render the subject's own text-link CTA (to a non-partner / `#`) *and* suppress the partner top-picks block. Add a partner "alternatives" block (e.g. Eden/Collective) to the non-partner legit pages — these are high-intent trust-checkers the subject earns nothing from.

### NEEDS-DATA / NEEDS-OPERATOR-CONFIRM
- **A. Confirm embody's and altRx's live affiliate status.** In the repo seed both are `partner:false` with `affiliateUrl:"#"`. The merge in `config-store.ts` (~L5007) takes a real URL from the live Blob config if one exists, which I cannot see here. Because embody is your stated money page AND Google Trends shows "embody / embody glp1 / embody tirzepatide" as **breakout rising queries**, this is the single most valuable thing to verify: *if embody is genuinely monetized, set its real URL and `partner:true`; if not, demote it below partners everywhere.* NEEDS OPERATOR CONFIRM.
- **B. Rank the fixes by revenue.** Everything above is ranked by reach/intent, not dollars, because affiliate-click events and network revenue are in no connector (coverage-map folders 09/14). NEEDS OPERATOR EXPORT: the RevOffers/affiliate payout-by-provider + GSC page-clicks export, so slot #1 goes to the partner with the best EPC, not just the highest rank.

---

## 1. IS THE MONEY CORRECT ORGANICALLY? (money on the floor)

How it works: outbound CTAs render only through `ProviderCta`; the provider shown is pulled from `config.ranking.providerOrder` or a hardcoded `providerIds` list. `products.json` is the source of truth for `partner` and `affiliateUrl`. **Non-partners in the repo: altrx, trimrx, shed, medvi, embody, noom, sunlight, yucca, livbody, calibrate, sequence** (affiliateUrl `#` or a direct non-tracked link). The new **GLP-1 price tracker is the gold standard** — it throws a build error if a `partner:true` row lacks a tracked link and renders no CTA for non-partners. The rest of the site does not follow that rule. The ~10 highest-value leaks:

| # | Page / surface | File | Problem | One-line fix |
|---|---|---|---|---|
| 1 | ~14 `*-alternatives` guides | `src/components/pages/article-page.tsx` L659 | CRO block = embody/altrx/trimrx, all `partner:false` | Set to a partner trio (eden/collective/wellmedr) |
| 2 | Default top-picks on most WL articles | `src/components/top-providers-block.tsx` L150 + `config-store.ts` L4506 | embody (`partner:false`) is #1 card | Put Eden or Collective at #1 (pending item A) |
| 3 | `ro-cost` "cash? top 2 picks" | `article-page.tsx` L619 | embody + altrx (non-partner) as the cheap alternative | `providerIds={["collective","eden"]}` |
| 4 | `how-to-choose-a-glp1-provider` | `src/app/(main)/how-to-choose-a-glp1-provider/page.tsx` L244 | EXPLORE = 3 non-partners + 1 partner | Replace altrx+medvi with Eden+Collective |
| 5 | `glp1-provider-comparison` (flagship) | `src/app/(main)/glp1-provider-comparison/page.tsx` L48 | 4 of 8 featured are `partner:false`; Collective/Sprout absent | Add Collective+Sprout; drop/relabel non-partners |
| 6 | `weight-loss-pills` top-3 | `src/app/(main)/weight-loss-pills/page.tsx` L41 | `["embody","wellmedr","eden"]` — embody #1 | Reorder wellmedr/eden ahead of embody |
| 7 | Tirzepatide buyer block | `article-page.tsx` L530 | `["eden","embody","wellmedr"]` — embody in slot #2 | Swap embody → Collective/Sprout (verified tirz price) |
| 8 | `is-altrx-legit` | brand cluster | subject CTA to a non-partner + no partner block | Add Eden/Collective alternatives block |
| 9 | `is-medvi-legit` | brand cluster | same as #8 (medvi `partner:false`) | Add partner alternatives block |
| 10 | `is-trimrx-legit` / `is-shed-legit` | brand cluster | same (trimrx, shed `partner:false`) | Add partner alternatives block |

Note on fairness (house rules §4): the fix is never to editorialize against embody/altrx or to hide verified facts — it is to stop giving **non-partners the #1 conversion slot** when 17 partners exist. The price tracker's partner/non-partner model is the pattern to copy.

## 2. SPREAD EXPOSURE TO MORE BRANDS (Eden, Collective, Sprout, …)

Partners today (`partner:true`, real tracked links): Ro, Eden, Collective, wellmedr, Sprout, Luvo, MEDGm, Wellorithm, DirectMeds, found, bmiMD, skinnyRx, HealthRx, Arbor, Snag, Fridays, Bodybuilding Health. Exposure is concentrated on embody/altrx/wellmedr/eden; the rest are near-invisible in curated blocks.

**Internal-link / placement actions (specific):**
- **Collective** — has a full review page (`/weight-loss/reviews/collective`, read 2026-11-11/26) and is already a tracker row, but is **missing from the flagship comparison** and most curated sets. Action: add to `glp1-provider-comparison` (item 5) and lift to #1/#2 in `TopThreePicks` (item 2). Its $59/$69 flat price is a strong "cheapest" hook — also add to `cheapest-glp1`'s set.
- **Sprout** — review page exists but **zero curated placements**. Action: add to the comparison, the tirzepatide block (flat-dose price), and `cheapest-glp1`. Biggest single exposure gap.
- **Eden** — already #2 in TopThree and has `is-eden-legit` + `eden-cost` pages. Action: promote to #1 in the default order (item 2); ensure the pillars and the price tracker link into `/weight-loss/reviews/eden` (the tracker already links each name to its review — verify Eden/Collective/Sprout rows are present and linked).
- **Strong pages that should link DOWN to these review/comparison pages:** the high-authority hubs/pillars — `glp1-price-changes` (press-ready, newest asset), `glp1-weight-loss-medications-guide`, `pillar-glp1-online`, `pillar-glp1-stopping-weight-regain`, `next-generation-weight-loss-drugs`, `cheapest-glp1`. The tracker already pushes to `/reviews/<id>`; add contextual in-prose links from the three big pillars to `/weight-loss/reviews/eden`, `/reviews/collective`, `/reviews/sprout` and to `/weight-loss/glp1-provider-comparison`. (`reviewSiblings` already cross-links all review pages to each other — the gap is top-of-funnel pillars linking in.)
- **Partners with a link but thin/no curated demand capture:** Luvo, MEDGm, Arbor, Snag, Fridays, HealthRx, Bodybuilding Health all have review entries and tracked links but appear only in the quiz/tracker. Lower priority than Eden/Collective/Sprout, but each could earn a one-line mention + link from the comparison's "others we track" footer rather than sitting orphaned.

## 3. QUERY / TRAFFIC EXPANSION (grounded in existing pages)

Source: Keyword Tool guest (United States), phrasing/demand shape only — no volumes (guest returns strings). Each ties to a page we already have authority on.

1. **"Compounded tirzepatide going away / banned / still available / FDA-approved"** — strong question cluster (Keyword Tool, Google). We own the semaglutide version (`compounded-semaglutide-going-away.ts`). Add a tirzepatide-specific section/FAQ there, or a sibling page. Edge: dated FDA/503A primary source (Atlas).
2. **"Is compounded tirzepatide the same as / as effective as Zepbound"** — add an FAQ block to the medications guide and `next-generation-weight-loss-drugs`. Pure AEO/featured-snippet play; we already carry the trial-figure wording (house rules §2).
3. **"How much does GLP-1 cost without insurance" / "…per month" / "…through Ro"** — maps directly to `cheapest-glp1`, `ro-cost`, and the price tracker. Add an explicit "GLP-1 cost without insurance" H2 + a price-index table; this is high commercial intent and we have the verified prices.
4. **"embody / embody glp1 / embody tirzepatide / embody reviews"** — **breakout rising** on Google Trends (US). We rank for the embody page already; confirm it captures the tirzepatide and "reviews" modifiers (section + title tweak). Pair with item A — this is where the money/visibility question is sharpest.
5. **"Eden weight loss — does it work / is it safe / effective"** (Keyword Tool, Bing) — trust-intent around a named partner. Strengthen `is-eden-legit` with a "Does Eden work / is it safe?" FAQ; Bing "Legit or a Scam?" title pattern applies and converts here.
6. **"Natural GLP-1 supplement" / "colonbroom glp1"** — rising adjacent demand (Trends). A myth-vs-medicine explainer ("Do natural GLP-1 supplements work?") off the medications guide; edge = primary-source debunk, routes to real providers. Confirms a demand gap we don't cover.
7. **"Wegovy pill price" / "Rybelsus without insurance"** — oral-GLP-1 pricing intent (Keyword Tool). We have `wegovy-pill-price-online` and `zepbound-price-online`; add Rybelsus cash-price rows and cross-link from the pills page. NEEDS OPERATOR EXPORT to prioritize vs. #3 (which cost query already gets impressions).
8. **"Switch from Ozempic / Ozempic alternatives" expansion** — existing `ozempic-alternatives` + `switch-from-ozempic` pages. Add brand-specific alternative sub-sections (Mounjaro, Wegovy, Noom alternatives already exist as slugs) and ensure each routes to partners, not the current non-partner CRO (fixed by item 1). NEEDS OPERATOR EXPORT (GSC) to confirm which alternative queries already rank 4–15.

Items 4, 7, 8 need live GSC/Bing to rank by actual impressions/position — marked NEEDS OPERATOR EXPORT (queries + pages CSV, last 28 days, both properties).

---

Coverage-map touchpoints: 01 Keyword Research (phrasing only, no volume — Ahrefs Free, Keyword Tool guest), 06 SaaS-style/comparison (items 1,4,5), 09 Analytics (blocked — needs exports), 13/14 Wins/Growth (the DO-NOW fixes are loggable wins once shipped). No site files were edited — brief only.
