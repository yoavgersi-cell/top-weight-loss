Date: 2026-12-17 · Author: Cleo · Status: ready · Next: Atlas (price + legit-page research), then Sloane
Request: Per-vertical opportunity map for HRT, TRT, hair loss, online therapy — assess each against the weight-loss "playbook," then a prioritized cross-vertical plan.

## Data sources and blockers (read first)
- **Windsor GSC/GA4: blocked** this session (over Free-plan account limit). No Google click/impression numbers here.
- **Bing is our live channel.** All numbers below come from the operator's Bing Webmaster exports in `/root/.claude/uploads/4a32294e-162f-523e-a384-3c3ef37eaab2/`: PageTrafficReport + KeywordReport (12/15/2026), AIPageStatsReport + AISearchQueriesReport (Copilot citations, 12/15/2026). Files confirmed present. Treat as a snapshot, not a trend — compare to the next pull.
- **Ahrefs: Free plan** (per coverage-map 2026-11-17) → no volume/difficulty/SERP numbers; not queried.
- **Keyword Tool (guest):** used for phrasing only (strings, no volumes). Quota fine (114/120 left).
- No fabricated numbers anywhere. Repo state read directly from `src/lib/seeds/*`, `src/lib/config.ts`, `products.json`. All four verticals are live (`PUBLISHED_VERTICALS`, config.ts:375).

---

## TL;DR — rank by near-term ROI (demand × monetization × closeness to playbook)
1. **Hair loss — attack first.** Biggest combined demand of the four (strong on both Bing SERP *and* Copilot — the hub alone is cited ~757x), 4 of 7 providers monetized, playbook ~80% built. A few moves convert existing authority into clicks + revenue.
2. **Online therapy — second.** Lower SERP demand but the single best AI-citation earner after weight loss, and it earns on the exact pattern we own: "is X legit/scam" (is-talkiatry-legit ~648, is-betterhelp-legit ~595). 3 of 4 monetized. Fastest copy-the-pattern wins.
3. **TRT — third, foundational.** Largest latent inventory (20+ vs pages, 7+ reviews) and heavily monetized, but the #1 Bing pattern — **is-X-legit — is completely absent**, and several high-intent providers aren't monetized. Most upside, most build-out.
4. **HRT — fourth for *new* spend; it's the template.** Most playbook-complete of the four (3/3 monetized, full legit+cost+vs triangle, 13+ guides). Maintain + add the one missing piece (price index); don't commission net-new builds here. Clone its structure into the others.

**Nearly there:** HRT (complete) and hair loss (earning, fill gaps). **Needs foundational work:** TRT (no legit layer, no price index).
**One gap is universal:** none of the four has a **price index / tracker**. Only weight-loss (`price-index.ts`) and ED (`ed-price-index.ts`) do. That is the highest-leverage repeatable asset to add.

---

## The playbook scorecard (what weight-loss has vs each vertical)

| Playbook piece | HRT | TRT | Hair loss | Online therapy |
|---|---|---|---|---|
| Provider review pages | 3 | 7+ | 7 | 4 |
| **is-X-legit pages** | 3 ✅ | **0 ❌** | 3 ✅ | 2 (of 4) |
| X-vs-Y comparisons | 3 (full triangle) | 20+ ✅ | 15+ ✅ | 3 |
| Cost pages | 4 ✅ | 2 (generic) | 4 ✅ | 2 |
| **Price index / tracker** | ❌ | ❌ | ❌ | ❌ |
| Pillar/hub guide depth | deep (13+) ✅ | deep ✅ | deep ✅ | good ✅ |
| Monetized providers | 3/3 ✅ | partial | 4/7 | 3/4 |
| Bing SERP footprint | moderate | moderate | **strong** | thin |
| Copilot AI citations | moderate | low-moderate | **strong** | **strong (on legit)** |

---

## HAIR LOSS — rank 1 (attack first)
**One line:** Already earning on both channels with 4 monetized providers and most of the playbook built — closest to payback; fill the price index + partner-surfacing gaps.

- **Current state:** Providers oak, Maximus, Happy Head, PeterMD, Hims, Keeps, Ro (7 reviews). is-X-legit: happyhead, maximus, petermd (3). Cost: happyhead-cost, maximus-cost, petermd-cost, hair-loss-treatment-cost. Deep vs cluster (maximus-vs-happy-head, hims-vs-keeps, ro-vs-maximus, keeps-vs-happy-head, etc.) and guides (norwood-scale, dht-and-hair-loss, finasteride-vs-minoxidil, pipeline). **No price index.**
- **Demand (Bing 12/15):** SERP — breezula-clascoterone 90 imp (pos 4.5), finasteride-and-minoxidil-together 54, hair-loss-treatment-cost 79, iron-deficiency-hair-loss 63, is-maximus-legit 25% CTR (tiny base). Copilot — **/hair-loss hub ~757 citations**, iron-deficiency ~379, do-hair-loss-shampoos-work ~257, hair-loss-treatment-cost ~145, breezula ~102, is-happyhead-legit ~97, best-online-hair-loss-treatment ~36. Queries cited: "most trusted digital hair loss treatment provider," "shampoo for hair loss."
- **Monetization:** Monetized (RevOffers tracking): **oak (1724), Maximus (1347), Happy Head (1389), PeterMD (1344)**. Homepage-only (not monetized): Hims, Keeps, Ro. Problem: the top AI-cited pages (hub, shampoos, iron-deficiency, cost) are informational and don't clearly surface a paying partner.
- **Top gaps vs playbook:** (1) no price index; (2) **oak is monetized but has no is-oak-legit page**; (3) citation-magnet informational pages don't convert to a provider decision.

**First moves (hair loss):**
1. **Build `src/lib/hair-loss-price-index.ts`** (mirror `ed-price-index.ts`): dated, verified monthly prices for oak, Maximus, Happy Head, PeterMD across topical/oral finasteride, minoxidil, dutasteride, combos. This is the exact dated-table asset Copilot cites — and the hub already pulls ~757 citations.
2. **Surface a provider block on the high-citation informational pages** that lack one: /hair-loss hub, do-hair-loss-shampoos-work (~257), iron-deficiency-hair-loss (~379), hair-loss-treatment-cost (~145), breezula (~102). Vertical top-2 rule.
3. **Add is-oak-legit** ("Is Oak Legit or a Scam?") — monetized provider with no legit page. (Leave Hims/Keeps/Ro legit pages until monetized.)
4. **Refresh breezula-clascoterone** (pos 4.5, live SERP earner): dated clascoterone/Breezula FDA status + a first-hand read. Atlas to verify.
5. Point hair-loss-treatment-cost at the new index + partners.

---

## ONLINE THERAPY — rank 2
**One line:** Thin on SERP but a top-tier AI-citation earner on the "is-X-legit/scam" pattern we own — clone the pattern to the two monetized providers that lack it and build the cost/insurance cluster.

- **Current state:** BetterHelp, Talkspace, Headspace, Talkiatry (4 reviews). is-X-legit: **betterhelp, talkiatry only** (2 of 4). vs: betterhelp-vs-talkspace, headspace-vs-betterhelp, talkspace-vs-talkiatry. Cost: online-therapy-cost, how-much-does-betterhelp-cost. Insurance cluster: does-betterhelp/talkspace-take-insurance, online-therapy-that-takes-insurance, does-medicare-cover. Good guide depth. **No price index.** (YMYL note from house rules: keep 988 crisis line on crisis-adjacent surfaces.)
- **Demand (Bing 12/15):** SERP thin — free-and-low-cost-therapy-options 40 imp (5% CTR), how-much-does-betterhelp-cost 10. Copilot — **is-talkiatry-legit ~648, is-betterhelp-legit ~595**, free-and-low-cost ~252, online-therapy-reddit ~122, online-therapy-that-takes-insurance ~121, cbt-online ~111. Query "is betterhelp a scam" ~390 citations; "is talkiatry legit" ~222. Keyword Tool phrasing: "is online therapy covered by insurance," "how much does online therapy cost," "is online therapy as effective as in-person."
- **Monetization:** Monetized: **BetterHelp (1660), Talkspace (892), Headspace (1113)**. Homepage-only: Talkiatry. Note: is-talkiatry-legit is the #1 AI earner here but Talkiatry isn't monetized — BetterHelp/Talkspace/Headspace CTAs should carry these pages.
- **Top gaps vs playbook:** (1) **is-talkspace-legit and is-headspace-legit missing** — both monetized, and the pattern demonstrably prints citations here; (2) no price/insurance index; (3) partner surfacing on the two big legit pages.

**First moves (online therapy):**
1. **Add is-talkspace-legit + is-headspace-legit** ("Is Talkspace Legit or a Scam?"). Highest-confidence AI-citation plays on the site after weight-loss — the pattern already earns 595–648 here.
2. **Build the cost/insurance table** (dated, verified) across BetterHelp/Talkspace/Headspace/Talkiatry; strengthen online-therapy-cost + online-therapy-that-takes-insurance. This is the money intent (insurance/cost phrasing dominates Keyword Tool).
3. **Surface monetized partner CTAs** on is-betterhelp-legit (~595), is-talkiatry-legit (~648), free-and-low-cost (~252).
4. Refresh betterhelp-vs-talkspace with dated prices once the table exists.

---

## TRT — rank 3 (foundational)
**One line:** Largest inventory and heavily monetized, but the #1 Bing pattern is entirely missing and the vertical is price-opaque — most upside, most work before payback.

- **Current state:** Providers Maximus, Hims, DudeMeds, PeterMD, Medvi-Quad, Fountain, Marek + ported Brightmeds, Fridays, Taurus, Tmates, Hone, Male Excel. Huge vs cluster (hone-vs-*, tmates-vs-*, maleexcel-vs-*, taurus-vs-*, maximus-vs-hims, marek-health-vs-dudemeds, etc.). Strong safety/informational guides (what-is-trt, is-trt-safe, trt-vs-steroids, results-timeline, DEA-deadline-2026). Cost: trt-cost + cheapest-online-trt (generic, no per-provider verified prices). **is-X-legit: ZERO. No price index.**
- **Demand (Bing 12/15):** SERP — what-is-trt 149 imp (pos 6.3, CTR 0.67% → CTR gap), trt-results-timeline 17, reviews/marek 19. Copilot — trt-clinic-vs-online ~163, /trt hub ~112, how-to-get-trt-online ~51, what-is-trt ~46, is-trt-safe ~37, trt-vs-steroids ~25; review pages weak (petermd ~19, hims ~12, maximus ~9, dudemeds ~7). Keyword Tool: strong "is trt safe / covered by insurance / worth it / dangerous / bad for you," and brand-legit phrasing exists in-category ("is trt cle legit," "is trt australia legit").
- **Monetization:** Monetized (RevOffers): Maximus, DudeMeds, Medvi-Quad + ported Brightmeds/Fridays/Taurus/Tmates (and more revoffers links in trt-ported.ts). **Homepage-only (not monetized): Hims, PeterMD, Fountain, Marek, Male Excel** — so several high-intent review/vs pages don't pay.
- **Top gaps vs playbook:** (1) **build the is-X-legit layer from scratch** for monetized providers; (2) no price index; (3) unmonetized high-intent providers; (4) review pages barely cited.

**First moves (TRT):**
1. **Create the is-X-legit layer** for monetized providers: is-maximus-legit, is-dudemeds-legit, is-medvi-quad-legit (then Brightmeds/Fridays/Taurus/Tmates). Single biggest structural gap vs the playbook.
2. **Build `src/lib/trt-price-index.ts`** — dated verified all-in monthly cost incl. labs (TRT pricing is opaque; a true cost-per-month table is a strong edge + AI-citation asset). Feeds cheapest-online-trt + trt-cost.
3. **Fix monetization:** get tracking links for Hims/PeterMD/Fountain/Marek/Male Excel or down-rank them so high-intent pages surface a paying partner.
4. **Fix the what-is-trt CTR gap** (149 imp, 0.67% CTR): stronger numbered title + internal links into the new legit/cost cluster.

---

## HRT — rank 4 for new spend (the template to clone)
**One line:** The most complete vertical — treat as the model; maintain it and add the one missing piece rather than commissioning net-new builds.

- **Current state:** Winona, Midi, Gala (3 reviews). **Full playbook triangle:** is-winona/midi/gala-legit (3), winona/midi/gala-cost + online-hrt-cost, full vs triangle (midi-vs-winona, gala-vs-midi, winona-vs-gala), 13+ ported guides (menopause-complete-guide, what-is-hrt, perimenopause, progesterone, black-box-warning-removed). **No price index.**
- **Demand (Bing 12/15):** SERP — estrogen-patch-shortage 135 imp (5.19% CTR, pos 5.9 → the vertical's SERP winner), hrt-and-libido 30 (6.67%), hrt-black-box-warning-removed 19 (10.53%), how-long-can-you-stay-on-hrt 63. Copilot — hrt-side-effects ~295, estrogen-patch-shortage ~192, hrt-vs-birth-control ~185, how-long ~185, hrt-and-libido ~84, reviews/winona ~56, is-gala-legit ~38.
- **Monetization:** **3/3 monetized** — Winona (495), Midi (1558), Gala (1576). Cleanest roster on the site.
- **Top gaps vs playbook:** only the price index. Otherwise built.

**First moves (HRT):**
1. Add `src/lib/hrt-price-index.ts` for Winona/Midi/Gala (the one missing playbook piece; Winona publishes flat $39–$149/mo so it's verifiable).
2. Refresh estrogen-patch-shortage (135 imp, 5.19% CTR — vertical SERP winner): keep the shortage status current with a dated primary source.
3. Hold net-new builds; HRT is the clone-source for structure, internal-linking, and the legit+cost+vs pattern.

---

## Cross-vertical sequencing (fits the 1–2 article/week rotation rule)
The content calendar's non-weight-loss slot is still queued. Propose this order (each clears the value bar via a dated, verified edge; Atlas verifies prices/first-hand reads before any page proceeds):
1. **Hair-loss price index** — linkable asset feeding the ~757-citation hub (dated verified prices = clears the bar).
2. **Online-therapy is-talkspace-legit** — highest-confidence AI-citation play (pattern already prints 595–648).
3. **Hair-loss is-oak-legit** + partner-surfacing on the hub/shampoos/iron-deficiency pages.
4. **Online-therapy cost/insurance table.**
5. **TRT** foundational work (is-X-legit layer + price index) — larger build, schedule after the quick wins land.

**Repeatable takeaway:** the two assets that travel across every vertical are (a) a per-vertical **price index** (none exist outside weight-loss/ED) and (b) the **is-X-legit** page for each *monetized* provider (missing entirely in TRT, partial in online therapy and hair loss). Those two, plus surfacing partner CTAs on pages already winning AI citations, are the fastest path to cloning the weight-loss result.
