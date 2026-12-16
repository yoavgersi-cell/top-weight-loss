Date: 2026-12-16 · Author: Cleo · Status: ready · Next: Sloane (links + app-route edits) / Felix (QA + article-data edits)
Request (coordinator): implementation-ready plan for (A) internal linking and (B) on-page keyword optimization. Builds on 2026-12-16-bing-query-mining, 2026-12-15-organic-growth-plan, 2026-12-15-bing-traffic-analysis — extends, does not repeat.

Data state: GSC/GA4 blocked (Windsor Free over-limit — Google unmeasured, operator says weak). Grounded in the repo (actual files/links checked, not guessed) + the operator's Bing exports (PageTraffic 28d + AIPageStats, 12/15/2026). No estimated traffic. Raw exports stay in scratchpad, not published (house rule §4).

---

## Bottom line

The site is NOT under-linked structurally — `article-page.tsx` / `review-page.tsx` / `battle-page.tsx` auto-render sibling-link navs (`articleSiblings` 8, `reviewSiblings` all, `comparisonSiblings` 10), so every page is reachable. The gap is **contextual, in-prose authority flow**: our highest-traffic pages (is-wellmedr-legit 3,502 impr; reviews/wellmedr 1,902) and our newest asset (the price tracker) do not link *in prose* down to (a) the tirzepatide money page that Bing Copilot cites 6,097 times but that gets 0 classic clicks, and (b) the exposure-target partners (Eden/Collective/Sprout). Collective's review gets **zero** contextual inlinks from any of the four big pillars.

Two mechanisms matter for implementation:
- **In-prose `<a href>`** inside article/review bodies (articles.ts, brand-cluster-articles.ts) and JSX app routes (`src/app/(main)/<slug>/page.tsx`).
- **`SEE_ALSO` editorial-pin map** in `src/components/sibling-links.tsx` (L84) — a one-line entry adds a real internal link block to a page. This is the clean lever for the **review pages**, whose records (config-store.ts) are structured fields with no prose body to drop a link into.

All anchors below are natural/descriptive (provider name or the destination's own topic) — no exact-match stuffing, no link schemes (house rule §4).

---

# DELIVERABLE A — INTERNAL LINKING MAP

## DO-NOW (13 highest-impact links, ranked by impact/effort)

| # | Source page (file) | → Target URL | Anchor text (natural) | Why |
|---|---|---|---|---|
| 1 | **is-wellmedr-legit** `src/data/articles.ts` §"How much does welludr cost?" (~L2078) | `/weight-loss/articles/best-tirzepatide-online` | "how welludr's $65 compares with every verified tirzepatide price" | Our #1 Bing page (3,502 impr) → the tirzepatide money page that earns 6,097 AI citations and 0 classic clicks. Single highest-value link on the site. |
| 2 | **is-wellmedr-legit** `articles.ts` verdict (~L2130, "Comparing the budget trio?") | `/weight-loss/articles/is-sprout-legit` and `/weight-loss/reviews/collective` | "is Sprout legit" · "what Collective costs" | Verdict already links is-embody/altrx/eden-legit + eden-cost; add the two under-exposed partners. Exposure from our strongest page. |
| 3 | **reviews/wellmedr** → `SEE_ALSO` in `src/components/sibling-links.tsx` (L84) add key `"weight-loss/reviews/wellmedr"` | `/weight-loss/articles/best-tirzepatide-online` · `/weight-loss/cheapest-glp1` | "Cheapest tirzepatide online: 9 verified prices" · "Our GLP-1 price index" | 1,902-impr / 3,472-AI review page has no prose body to edit; SEE_ALSO is the clean lever. Routes authority to the money pages. |
| 4 | **reviews/embody** → `SEE_ALSO` add key `"weight-loss/reviews/embody"` | `/weight-loss/articles/best-tirzepatide-online` · `/weight-loss/glp1-provider-comparison` | "Cheapest tirzepatide online" · "Compare every GLP-1 provider" | 974-impr / 3,786-AI review page, same structural reason as #3. |
| 5 | **cheapest-glp1** `src/app/(main)/cheapest-glp1/page.tsx` | `/weight-loss/articles/best-tirzepatide-online` | "the cheapest tirzepatide online" | Cluster gap: a "cheapest GLP-1" page that never links the "cheapest tirzepatide" page. Reciprocal of #8. |
| 6 | **cheapest-glp1** `page.tsx` (price/provider context) | `/weight-loss/reviews/eden`, `/weight-loss/reviews/collective`, `/weight-loss/reviews/sprout` | "Eden" · "Collective" · "Sprout" | Page currently links only wellmedr/embody/directmeds reviews. Add the three exposure targets where their flat/low prices are named. |
| 7 | **glp1-price-changes** (price tracker) `src/app/(main)/glp1-price-changes/page.tsx` | `/weight-loss/articles/best-tirzepatide-online` · `/weight-loss/glp1-provider-comparison` | "the cheapest tirzepatide online" · "our full GLP-1 provider comparison" | Our newest/press-ready asset has only 4 prose outlinks. It already links each provider to its review dynamically; it needs contextual links to the money + flagship pages. |
| 8 | **best-tirzepatide-online** `articles.ts` §"Who has the best price" (~L2168) + "Am I overpaying" table (~L2193) | `/weight-loss/reviews/collective` · `/weight-loss/reviews/sprout` | "Collective" · "Sprout" | Both are named repeatedly in prose/table as plain text. Link the brand names to their reviews (exposure). Also add a link to `/weight-loss/cheapest-glp1` (reciprocal of #5). |
| 9 | **glp1-provider-comparison** (flagship) `src/app/(main)/glp1-provider-comparison/page.tsx` | `/weight-loss/articles/best-tirzepatide-online` · `/weight-loss/articles/foundayo-vs-wegovy-pill` | "cheapest tirzepatide online" · "GLP-1 pill vs injection" | Flagship links review pages dynamically but not the two biggest AI-cited pages. Pushes classic authority into the AI landmines. |
| 10 | **weight-loss-pills** `src/app/(main)/weight-loss-pills/page.tsx` | `/weight-loss/articles/best-tirzepatide-online` | "the cheapest tirzepatide online" | Pills page links foundayo already but not the tirzepatide money page; natural in a cost/options section. |
| 11 | **pillar-glp1-online** `src/data/pillar-glp1-online.ts` | `/weight-loss/reviews/collective` | "Collective" | Collective = 0 contextual inlinks from any pillar. Add it where the flat-price value tier is discussed (pillar already links Eden/Sprout). |
| 12 | **glp1-weight-loss-medications-guide** `src/data/glp1-weight-loss-medications-guide.ts` | `/weight-loss/reviews/collective` · `/weight-loss/reviews/sprout` | "Collective" · "Sprout" | Guide links Eden ×4 but Collective/Sprout zero. Spread exposure from a high-authority hub. |
| 13 | **embody-vs-wellmedr** `src/data/articles.ts` (strong: 75 impr, 9.33% CTR, pos 3.1) | `/weight-loss/articles/best-tirzepatide-online` · `/weight-loss/cheapest-glp1` | "see every verified tirzepatide price" · "the full price index" | High-CTR comparison page → money pages; small page, big conversion efficiency. |

## Broader list (THIS-WEEK, after DO-NOW)

**Convert the AI landmines to classic visits (add classic inlinks + they already rank nowhere):**
- `foundayo-vs-wegovy-pill` (9,908 AI, 3 classic impr) and `glp1-pills-vs-injections` (5,015 AI, 27 impr): ensure inlinks from `weight-loss-pills`, `glp1-weight-loss-medications-guide`, `next-generation-weight-loss-drugs` (already links foundayo ×9), `pillar-glp1-online`. Most exist; add the missing `weight-loss-pills → glp1-pills-vs-injections` prose link (currently only a nav/CTA).
- `best-tirzepatide-online` (6,097 AI): add inlinks from `pillar-glp1-stopping-weight-regain` and `next-generation-weight-loss-drugs` (both currently zero).

**Under-linked exposure targets (few contextual inlinks in):**
- `reviews/collective` — add from the remaining pillars (`pillar-glp1-stopping-weight-regain`, `next-generation-weight-loss-drugs`) and from `zepbound-price-online` / `how-to-choose-a-glp1-provider` where value tier is named.
- `reviews/sprout` — add from `glp1-weight-loss-medications-guide`, `pillar-glp1-stopping-weight-regain`.
- `reviews/eden` — add from `pillar-glp1-stopping-weight-regain`, `next-generation-weight-loss-drugs` (currently zero in both).

**Cluster completeness:**
- Cheapest/price cluster: make `cheapest-glp1 ↔ best-tirzepatide-online ↔ glp1-price-changes ↔ glp1-provider-comparison` fully reciprocal (gaps filled by #5, #7, #8, #9 above).
- is-X-legit cluster: `is-sprout-legit` (4 impr, AI 9) is barely linked from money pages — add from `is-wellmedr-legit` (#2) and the comparison. **Gap flag (new content, not a link):** there is a Collective *review* and `is-eden-legit`/`is-sprout-legit` articles, but **no `is-collective-legit`** article — the legit-cluster is incomplete for a partner. Candidate for the content calendar, not this pass.
- "vs" exposure cluster: continue the welludr-vs-collective / welludr-vs-eden pilot (Sloane, per 2026-12-15 bing analysis) to give Eden/Collective branded-comparison inlinks; link each from `are-altrx-embody-welludr-same-company`.

**Do NOT touch:** affiliate CTAs (ProviderCta, rel="sponsored nofollow") — those are commerce, not internal links, and are governed by the partner fixes in 2026-12-15-organic-growth-plan (separate workstream). No link exchanges, no exact-match anchor stuffing (house rule §4).

---

# DELIVERABLE B — KEYWORD / ON-PAGE OPTIMIZATION

Scope rule honored: **no title rewrites.** Off-limits titles — the 4 frozen (is-embody-legit, altRx review, wellmedr-cost, semaglutide-cost-per-month) and the ~Dec-6 refreshed metas (reviews/embody, ro-cost, reviews/altrx). Everything below is **H2 / H3 / FAQ / body enrichment only**, which is always allowed. Each fix names the file + exact text to add. Ranked by value (demand × position × AI leverage).

| # | Page (file) | Current gap vs the real query | Exact fix |
|---|---|---|---|
| 1 | **how-long-can-you-stay-on-hrt** `src/lib/seeds/hrt.ts` — pos 6.7, 63 impr, AI 185 | Headings use "take HRT" but not searchers' verbatim variants ("how long can you *be* on HRT", "should you *continue*", "is it advisable to *stay*") | Add an **FAQPage** block with these verbatim Q's: "How long can you be on HRT?", "Should you continue HRT long-term?", "Is it safe to stay on HRT for years?" — each answered in 2–3 sentences from the existing body (no new claims). Title already strong; leave it. |
| 2 | **iron-deficiency-hair-loss** `src/lib/seeds/hair-loss.ts` — pos 6.6, 63 impr, **AI 379** | Strong H2s, but no concise snippet-shaped answer up top and no ferritin-threshold FAQ (the number is our edge) | Add a 2-line direct answer in the first 60 words ("Yes — low iron, measured as ferritin, is a reversible cause of hair shedding…"). Add FAQ: **"What ferritin level is linked to hair loss?"** with the numeric threshold — **Atlas to verify** the ng/mL cutoff and cite the primary source before it ships. |
| 3 | **zepbound-vs-wegovy** `src/data/articles.ts` — pos 7.8, 150 impr, AI 31 | H2s comprehensive, but no at-a-glance answer/table in first viewport for a comparison query | Add a snippet-shaped **at-a-glance table** (molecule, avg trial loss 22.5% vs ~15%, cash price, dosing) directly under the intro + a 2-sentence verdict line. Ensure "semaglutide vs tirzepatide" appears in body (synonym the query uses). |
| 4 | **hims-vs-keeps** `src/lib/seeds/hair-loss.ts` — pos 7.9, AI 64 | Has FAQs but none on price, which is the top decider for this query | Add FAQ **"Is Hims or Keeps cheaper?"** with the verified price line for each + a one-line verdict near the top ("For most people it comes down to price and which drugs you want…"). |
| 5 | **glp1-pills-vs-injections** `src/app/(main)/glp1-pills-vs-injections/page.tsx` — pos 8.0, 27 impr, **AI 5,015** | Data-driven FAQ exists; missing the exact classic queries | Add FAQ questions (the FAQ is a `f.question` loop — low-effort): **"What's the difference between GLP-1 pills and injections?"** and **"Are GLP-1 pills as effective as injections?"** (the effectiveness variant Copilot cites). |
| 6 | **hrt-and-libido** `src/lib/seeds/hrt.ts` — pos 5.1, 6.67% CTR, AI 84 | "Does standard HRT help libido?" exists but not the verbatim "what part of HRT helps with libido" | Add FAQ **"Which part of HRT raises libido — estrogen or testosterone?"** Keep side-effects content light here (a dedicated `hrt-side-effects` page exists — avoid cannibalizing it). |
| 7 | **foundayo-vs-wegovy-pill** `src/data/articles.ts` — **AI 9,908**, 3 classic impr | Strong Q-headings; no snippet answer carrying the AI click-trigger | Add a 2-line direct answer at the very top ("Foundayo and the Wegovy pill are both oral semaglutide…") and a dated "verified [month] 2026 prices, checked on each provider's site" line (the hook Copilot carries into citations → the click trigger, per bing-query-mining §2). Ensure "oral semaglutide" is in body. Main lever is inlinks (A), this supports AEO. |
| 8 | **is-eden-legit** `src/data/is-eden-legit.ts` — money page, trust-intent | No heading matches "does Eden work / is Eden safe" | Add FAQs **"Does TryEden actually work?"** and **"Is Eden safe?"** (answer from existing verified facts + trial-figure wording per house rule §2). Title already uses the proven "Legit or a Scam?" pattern — do not touch. |
| 9 | **best-tirzepatide-online** `src/data/articles.ts` — **AI 6,097**, pos 4.0, 36 impr, 0 clk | Title frozen (number-led). On-page is strong; missing the AI click-trigger up top | Add a 2-line snippet answer under the intro repeating the **"9 verified prices, checked [month] 2026 on each provider's site"** hook, with the "see the full 9-provider table" anchor. Pure AI→visit conversion support. No title change. |
| 10 | **ro-cost** `src/data/articles.ts` — 733 impr, 1.09% CTR, AI 954 — **title FROZEN (Dec 6 meta)** | Body only. High impressions, weak conversion | Body/FAQ enrichment only: add FAQ **"Is there a cheaper alternative to Ro?"** routing factually to cheap partners (Collective/Eden) — report in proportion, no editorializing against Ro (house rule §4). Do **not** rewrite the meta; re-measure after ~Dec 27. |

**Flagged, not actioned this pass:** `is-sprout-legit` title ("Is Sprout Legit? An Honest Audit") does not use the "Legit or a Scam?" pattern that converts 50–100% on Bing — a candidate for a *future* CTR title pass once it has a clean Bing window, out of scope here (title rewrites excluded).

---

## Hand-off
- **Sloane:** app-route link edits (#5, #6, #7, #9, #10 in A; #5 in B) and the `SEE_ALSO` entries (#3, #4 in A) — all low-risk, config/prose.
- **Felix:** article-data edits in `articles.ts` / `hrt.ts` / `hair-loss.ts` / `is-eden-legit.ts` (A #1, #2, #8, #13; B #1–#4, #6–#10), run the shipping checklist (house rule §6), and hold B#2 until Atlas verifies the ferritin number.
- Batch order: A DO-NOW 1–6 first (money + exposure, highest ROI), then A 7–13, then B 1–6, then B 7–10.
