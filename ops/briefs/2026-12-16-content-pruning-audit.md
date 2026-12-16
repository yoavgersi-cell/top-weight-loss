Date: 2026-12-16 · Author: Cleo · Status: ready · Next: operator (approve action-by-action), then Sloane/Felix
Request (coordinator): multi-signal classification of weak pages for pruning — NOT by classic traffic alone, because AI citations are invisible in classic reports and are our biggest asset.

Data: PageTraffic 28d (`db7d3b89-…PageTrafficReport_12_15_2026.csv`) + AIPageStats (`96f6fb3e-…AIPageStatsReport_12_15_2026.csv`), both confirmed present in uploads 12/16. Internal-link role + age read from the repo. GSC/GA4 blocked. **Backlinks: Ahrefs is on the Free plan — per-page referring domains cannot be read this session, so "no backlinks" is NOT confirmable for any page. That alone is a reason to prefer 301/noindex over deletion** (house rule §4: flag the blocked source).

---

## LOUD FLAG — a naive "0 classic traffic → delete" would destroy our biggest asset

These pages have **0 or near-0 classic clicks** and would show as "dead" in any traffic-only cull. They are, in fact, the pages Bing Copilot cites most. **KEEP all — never delete:**

| Page | Classic (impr/clk) | AI citations | 
|---|---|---|
| articles/foundayo-vs-wegovy-pill | 3 / 0 | **9,908** |
| articles/best-tirzepatide-online | 36 / 0 | **6,097** |
| glp1-pills-vs-injections | 27 / 0 | **5,015** |
| reviews/altrx | 410 / 0 | **3,150** |
| reviews/embody | 974 / 6 | 3,786 |
| articles/embody-cost | 4 / 0 | 427 |
| articles/online-vs-clinic-weight-loss | 0 (not in report) | 389 |
| articles/iron-deficiency-hair-loss | 63 / 0 | 379 |
| articles/do-hair-loss-shampoos-work | 6 / 0 | 257 |
| hrt/hrt-side-effects | 44 / 1 | 295 |
| articles/embody-weight-loss-review | 0 (not in report) | 636 |
| retatrutide-weight-loss | 13 / 0 | 149 |
| articles/best-mounjaro-alternatives | 18 / 1 | 156 |

…and ~40 more pages with 10–100 AI citations and ≤1 classic click. **Decision rule, non-negotiable: any page with meaningful AI citations (≥ ~25) is KEEP or IMPROVE, never prune.** The classic-traffic report is the wrong tool for a cull on this site; AI citations are the load-bearing signal.

## Second structural reason almost nothing should be deleted

`article-page.tsx` / `review-page.tsx` / `battle-page.tsx` auto-render sibling-link navs (`articleSiblings`, `reviewSiblings`, `comparisonSiblings`). **Every article, review and comparison page therefore has an internal-link role by construction — there are effectively no true orphans.** Combined with broad AI citations and unconfirmable backlinks, the set that clears the DELETE bar (redundant + no citations + no backlinks + no role) is **empty** in the current data. The right tools here are IMPROVE, CONSOLIDATE+301, and NOINDEX,follow — not deletion (also house rule §5: don't delete files, add alongside).

---

## Summary tally (decision-worthy weak pages classified: ~48)

| Action | Count | What it means |
|---|---|---|
| **KEEP** | ~30 | AI-cited asset, converts well, young, or a hub/landing. No change. |
| **IMPROVE** | ~11 | Real classic demand (pos 4–15) but weak CTR/snippet — enrichment, see the linking+keyword brief. |
| **CONSOLIDATE-watch** | 2 | Possible cannibalization; both pages carry AI citations — monitor, do not merge yet. |
| **CONSOLIDATE + 301** | 2 (verify first) | Thin + low-both + a stronger sibling exists. Confirm thinness before merging. |
| **NOINDEX,follow** | 3–4 (operator call) | Thinnest provider-vs-provider battles / auto-generated slices: drop from index, keep file + crawl links. |
| **DELETE + 301** | **0** | None clear the bar in current data. |

---

## IMPROVE (real classic demand, fix snippet/FAQ — not prune)

These rank pos 4–15 with impressions but convert poorly; they are opportunities, covered in `ops/briefs/2026-12-16-internal-linking-keyword-plan.md` (Deliverable B) where they overlap.

- ed/reviews/quad — 177 impr / 0 clk, pos 5.1, AI 6 → title/snippet (review page, real ED demand).
- articles/hair-loss-treatment-cost — 79 / 0, pos 5.5, AI 145 → snippet + price table up top.
- ed/reviews/hims — 40 / 0, pos 6.3 → verdict/snippet.
- articles/trimrx-alternatives — 34 / 0, pos 4.1 → snippet; ensure partner CTAs (see organic-growth-plan item 1).
- articles/zepbound-vs-wegovy — 150 / 1, pos 7.8, AI 31 → at-a-glance table (keyword brief B#3).
- hrt/when-to-start-hrt — 1 / 0, pos 10 → FAQ, part of HRT timing cluster.
- trt/testosterone-levels-by-age — 8 / 0, pos 9 → snippet table of ranges.
- online-therapy/how-much-does-betterhelp-cost — 10 / 0, pos 7.3, AI 8 → price snippet.
- hair-loss/hims-vs-keeps — 12 / 0, pos 7.9, AI 64 → price FAQ (keyword brief B#4).
- weight-loss/reviews/ro, reviews/noom — modest impr, AI 30/33 → review-page snippet; keep.
- ed/best-ed-treatments-compared — 6 / 0, pos 4.7, AI 82 → snippet.

## CONSOLIDATE-watch (cannibalization; both carry AI — do NOT merge yet)

1. **articles/zepbound-vs-wegovy** (150 impr, AI 31) vs **articles/zepbound-vs-wegovy-vs-ozempic** (4 impr, AI 89). Overlapping intent, but the 3-way has 89 AI citations — deleting/merging would shed an AI asset. Action: differentiate (2-way = the decision page; 3-way = adds Ozempic/Mounjaro context), cross-link the two, and re-measure after a clean Bing window. Only NOINDEX,follow the 3-way *later* if its classic stays dead AND its AI falls.
2. **articles/embody-weight-loss-review** (0 classic, AI 636, published 2026-11-22) vs **reviews/embody** (974 impr, AI 3,786). Possible "embody review" cannibalization, but the newer page is **3 weeks old and already earns 636 AI citations** — far too young and too cited to touch. Give it time; revisit the pair after ~Dec 27. If it then cannibalizes reviews/embody in classic search, CONSOLIDATE → reviews/embody with a 301.

## CONSOLIDATE + 301 (verify thinness with the operator before acting)

3. **hair-loss/articles/oral-minoxidil-online** — 1 impr / 0 clk, pos 1 (noise), **AI 1**. A near-twin exists (`oral-minoxidil-vs-topical-minoxidil`, AI 3). Lowest-both candidate on the site. If it is thin/redundant, 301 → the vs-page (or the hair-loss best-treatment hub). Lowest-risk genuine consolidation.
4. **weight-loss/articles/glp1-weight-loss-over-40** — 2 / 0, **AI 2**. If thin, 301 → `glp1-weight-loss-for-women` (AI 3) or the medications guide. **Verify content depth first** — if it carries a unique dated figure, keep and IMPROVE instead.

## NOINDEX,follow (thin, low-both, keep the file + crawl links — operator call)

The thinnest provider-vs-provider battle pages with ~0 classic and ~0 AI — drop from the index, keep internal links/crawl paths (never delete, house rule §5):
- weight-loss/shed-vs-sprout (1 / 0, AI not listed)
- weight-loss/altrx-vs-eden (AI 1), weight-loss/embody-vs-sprout (AI 3), weight-loss/shed-vs-embody (AI 5)
- The `/[battleSlug]/review-analysis/[providerId]` auto-slices (e.g. review-analysis/embody 1 impr; review-analysis/medvi AI 9) — these are battle sub-pages, not duplicate reviews; low standalone value. NOINDEX the set if the operator wants a leaner index; keep them rendering (they support the comparison pages). **Confirm none carry AI citations above ~10 before noindexing any individual one.**

Note: these are seasonal/young exceptions to leave alone — `black-friday-glp1-deals` (seasonal, published 2026-11-22; keep, noindex off-season next year, operator call) and anything published after ~Nov 20 with 0 traffic is **too young to judge** — give new pages a full ranking window.

---

## Method & limits
- Signals combined per page: classic impr/clicks/position (Bing 28d), AI citations (decisive), internal-link role (repo: sibling-link architecture + pillar inlinks), age (publishedAt in the data files), cannibalization (overlapping slugs). 
- **Backlinks not readable** (Ahrefs Free) — cannot confirm "no backlinks," so no DELETE is recommended; CONSOLIDATE/NOINDEX preserve any unseen link equity via 301 or retained crawl paths.
- Google demand unmeasured (GSC blocked) — a page dead on Bing may rank on Google; another reason to prefer reversible actions.
- Nothing here is executed: this is an approve-action-by-action plan. The only genuinely safe, reversible cuts are the two CONSOLIDATE+301 (after a thinness check) and the handful of NOINDEX,follow battles. Everything else is KEEP or IMPROVE.
