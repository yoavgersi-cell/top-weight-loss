# Exposure & partner growth plan — two fronts

Date: 2026-12-24 · Author: Cleo · Status: ready · Next: Atlas (verify TRT provider prices for the index build), then operator (partner deals)
Answers: operator request for a prioritized growth plan on (B) exposure across the 5 non-weight-loss verticals and (A) more weight-loss partners.

## Data state (read honestly before trusting any number below)
- **Ahrefs: Free plan, 0 workspace units** (checked 2026-12-24, resets 2027-01-18). No volume, difficulty, SERP or backlink data. Every "demand" figure here is shape, not size.
- **Keyword Tool: guest** (quota 24/120 daily used at session start; 6 calls spent here). Returns keyword strings; volume only on cached rows, labelled where present.
- **GSC / Bing / Windsor / GA4: not connected this session** (paused/blocked). No fresh click, impression, CTR or citation-share data. **An operator-exported GSC Pages+Queries CSV (last 3 months, both properties) + the Bing/Copilot citation export would sharpen this plan more than anything else** — it would replace "winnable, shape-only" with ranked, measured opportunity and tell us which non-WL pages already earn impressions we're leaving on the table. Flagging that as the single highest-value input the operator can hand over.
- Repo inventory (grep + route tree, 2026-12-24) and prior briefs (`2027-content-plan.md`, `2026-11-22-reddit-questions.md`, `2026-11-16-weight-loss-trends.md`) are the grounded base.
- Indexed-pages-per-vertical figures are the operator's verified live-sitemap counts supplied with the task.

---

## The honest cross-cut — read this first (it governs both fronts)
A prior 3-agent diagnosis converged, and nothing here contradicts it: **our bottleneck is authority/backlinks on a young DR-8 domain, not content volume and not technical.** We already beat low-DR affiliate sites on E-E-A-T; we lose money queries because they have links we don't. So the levers that actually move exposure are the ones that earn citations, not the ones that add pages.

**Growth levers ranked by real impact (where effort should go):**

| Rank | Lever | Why it ranks here | Moves exposure? |
|---|---|---|---|
| 1 | **Original data assets** (Price & Trust Indexes: dated, historical, uncited markets) | The one thing that earns journalist/clinician citations and links — the actual bottleneck. GLP-1 index already proved it (AP/FOX/Benzinga/BI/Yahoo). Grows more valuable with every dated read; can't be reconstructed later. | **Yes — directly** |
| 2 | **Backlink-worthy research + press distribution** of those assets | Outreach only distributes; the asset earns the link. The press-release machinery exists and is proven. Reuse it on asset #2. | **Yes — directly** |
| 3 | **Contributor / expert authority** (`/contribute`, `/contributors`) | E-E-A-T is *why* we already out-rank low-DR sites; deepening it compounds and is cheap. Real named clinician/researcher bylines lift the whole domain. | Yes — indirectly (domain-wide) |
| 4 | **Partner conversion (Front A)** | A **monetization** lever, not an exposure lever. It turns traffic we already have into revenue; it does **not** grow traffic or authority. Worth doing, but be honest it belongs here, not at the top. | **No — it monetizes** |
| 5 | **Content depth** (take existing thin non-WL pages to real depth) | Supports the assets and clears the value bar; modest direct authority. Only when a page has a verifiable edge. | Weakly |
| 6 | **Internal linking / indexing quick wins** | Cheapest; consolidates equity and attacks the ~287 Discovered-not-indexed backlog. Real but low ceiling — it protects, it doesn't grow. | Marginally |

**Do NOT spend effort on:** new thin/me-too pages per vertical, new "Best X 2027" URLs, programmatic battle-pair expansion. They feel productive and move nothing on a DR-8 domain. This is the house North Star restated: be the source others cite; depth over volume.

**Bottom line for the operator:** put this quarter's build effort into **one new data asset (TRT) + amplifying the one we already have in ED**, keep feeding contributors, and treat the partner work as a parallel revenue track that doesn't compete for the same hours.

---

# Front B — category exposure (the 5 non-weight-loss verticals)

Footprint uses live indexed counts (operator) + repo provider/article counts (grep, 2026-12-24). "Winnable" = intent clusters where our E-E-A-T + a data edge can beat thin affiliate incumbents; no volume available, so clusters are shape.

### TRT — build the index (flagship #2)
- **Footprint:** 60 indexed; **15 providers** reviewed; ~84 article/guide slugs — the **deepest non-WL vertical we already own**. Hub + articles + reviews + battle pages. **No price index, no tracker.** `online-trt-dea-deadline-2026` event page exists.
- **Winnable intent (shape):** `trt cost` fans out to **85 questions** dominated by price/insurance/legitimacy — "what is the average cost of trt," "is trt expensive," "how much do trt injections/pellets/shots cost," "are trt clinics legit/safe/profitable," "is trt covered by insurance" (Keyword Tool, guest, US, strings only, 2026-12-24). `online trt` fans out to **441 suggestions** — "best/cheapest online trt clinic," "are online trt clinics legit/safe/legal," "online trt that accepts insurance." Reddit demand already logged: Defy Medical, TRT Nation, Hone/Marek reviews and injection-frequency logistics (`2026-11-22-reddit-questions.md`, opp #4).
- **Highest-leverage move: (a) build a TRT Price & Trust Index.** TRT pricing is the **most fragmented and least transparent** of the non-GLP-1 verticals (per-injection vs monthly vs pellet vs clinic membership, labs bundled or not, HCG add-ons) and **no one publishes a consolidated, dated, verified comparison** — the exact gap the GLP-1 index filled. We already have the provider roster and the supporting content to internally link into it.
- **Recommendation on the TRT index as next flagship: YES.** It is the clearest application of the North Star outside weight loss, and it reuses the GLP-1 machinery almost wholesale.

### ED — amplify the index we already built (don't rebuild)
- **Footprint:** 45 indexed; **19 providers** (most of any non-WL vertical); ~48 slugs. **Already has a live ED price index + ED cost index + `/ed/ed-price-changes` tracker + RSS + CSV** (`src/lib/ed-price-index.ts`, 18 priced rows, same dated-reads model as GLP-1).
- **Winnable intent (shape):** `ed treatment cost` → 32 questions, brand-cost + coverage heavy — "how much does hims/ro/pilot ed treatment cost," "is ed treatment covered by insurance/medicare" (Keyword Tool, guest, US, 2026-12-24). Classic cost-comparison intent the existing index answers.
- **Highest-leverage move: (b/press) deepen + distribute the asset that already exists.** The ED index has never had the press/citation push the GLP-1 index got. Lowest marginal effort of any vertical for a shot at a second-vertical citation: tighten the cost-index methodology, make sure the tracker has enough dated history to be newsworthy, then run the press machinery. Not a build — an amplification.

### HRT — regulatory + access tracking now; index later if a roster forms
- **Footprint:** 43 indexed; **7 providers** (thinnest roster); ~40 slugs. `menopause-hormone-therapy-2026-what-changed` exists. No index.
- **Winnable intent (shape):** `online hrt` → 65 questions, access/legitimacy led — "is online hrt safe," "can online doctors prescribe hrt," "can you buy hrt online." **Caveat: heavy contamination from "HRTC" (Himachal Road Transport Corp bus tickets, India)** inflates raw "online hrt" strings — a reason to trust *clinical* phrasing over the bare head term. Strong, citable regulatory demand already logged: **estradiol patch shortage (8 Reddit threads, all in window)**, vaginal-estrogen/progesterone questions (`2026-11-22-reddit-questions.md`, opps #5, #9: Alloy/Evernow/Midi/Winona).
- **Highest-leverage move: (b) deepen the regulatory + access pages** (estradiol-shortage status tracker with dated FDA/manufacturer sources; "do you need progesterone with vaginal estrogen" from labels). An **HRT Access & Price Index** is a *second-wave* asset — the 7-provider roster is thin today; revisit once it reaches ~12+ priced providers.

### Hair-loss — depth, not an index (pricing is commoditized)
- **Footprint:** 60 indexed; **14 providers**; ~62 slugs — second-deepest non-WL vertical.
- **Winnable intent (shape + one cached figure):** `finasteride` carries a cached **volume 368,000, trend +124, CPC $13.86, comp 0.83** (Keyword Tool, cached, US, 2026-12-24) — large and commercial, **but the question set is clinical, not price**: "are finasteride side effects reversible/permanent/real," "can finasteride regrow hairline," "did finasteride work." Reddit echoes it: spironolactone + oral-minoxidil for women, oral-minoxidil side effects, finasteride PFS (opps #6, #8).
- **Highest-leverage move: (b) deepen clinical content with label-grade tables** (DailyMed finasteride/minoxidil/spironolactone adverse-reaction % with time points; women's hair-loss). A price index would **not** earn citations here — finasteride/minoxidil are cheap generics and Hims/Keeps/Roman already own the price conversation. Depth is the only authority play.

### Online-therapy — weakest fit; let the cross-vertical cancel hub carry it
- **Footprint:** 34 indexed (thinnest); **8 providers**; ~31 slugs.
- **Winnable intent (shape + one cached figure):** `betterhelp` carries a cached **volume 165,000, trend −18 (declining), CPC $13.59, comp 0.66** (Keyword Tool, cached, US, 2026-12-24). Intent is legitimacy/scandal + capability — "did betterhelp get sued / go bankrupt," "can betterhelp prescribe/diagnose." Reddit: BetterHelp cancel/FTC refunds, therapy-data privacy/FTC orders (opps #1, #7, privacy row).
- **Highest-leverage move: (c) internal-linking/indexing into the cross-vertical cancel hub + an FTC/privacy explainer.** Commercial fit is weakest (therapy payouts and our medical-pricing edge don't align), the flagship brand's trend is declining, and a price/trust index fits subscription therapy poorly. Spend the least here; serve it from the already-#1-ranked cancel hub opportunity rather than a bespoke asset.

## Front B ranking — invest here, in this order
| Rank | Vertical | Highest-leverage move | Why it wins | Effort |
|---|---|---|---|---|
| **1** | **TRT** | **(a) Build the TRT Price & Trust Index** | Most fragmented/opaque pricing of all non-GLP-1 verticals, uncited, highest price+legitimacy demand, deepest existing content to link in, reuses GLP-1 machinery. Best authority ROI. | Med (machinery exists) |
| **2** | **ED** | **(b) Amplify + press the existing ED index** | Asset already built — fastest path to a *second-vertical citation*. Pure upside, low marginal cost. | Low |
| 3 | HRT | (b) Deepen regulatory/access (shortage tracker, progesterone); index later | Citable dated regulatory events now; roster too thin for an index today. | Low–Med |
| 4 | Hair-loss | (b) Deepen clinical label tables | Big demand but commoditized pricing; depth is the only authority play. | Med |
| 5 | Online-therapy | (c) Feed the cross-vertical cancel/FTC hub | Weakest commercial + data-asset fit; declining head brand. | Low |

**Invest first: TRT.** And in parallel, because it's nearly free: **turn on the press/citation push for the ED index that already exists.** These two don't compete — one is a build, one is amplification.

## What the TRT Price & Trust Index would take (reuse the GLP-1 machinery)
- **Model to clone:** `src/lib/price-index.ts` + `src/lib/price-feed.ts` (dated per-row reads, change log, RSS, two CSVs, versioned methodology, "Partner / Not a partner" badge that suppresses affiliate links on non-partner rows). ED already proves the clone works (`ed-price-index.ts`/`ed-price-feed.ts`) — build a `trt-price-index.ts` the same way.
- **The hard part is data collection, not code.** Atlas must read each of the ~15 TRT providers' own pages and record, with dates: headline price, **unit** (per injection / per month / per pellet / membership), what's bundled (labs, HCG, provider visits), and commitment. TRT's unit problem is worse than ED's — nothing converts silently; every cell carries its unit, like the ED index.
- **The edge that earns citations:** a consolidated, dated, honest answer to "what does online TRT actually cost and which clinics are legitimate" — which the 85-question/441-suggestion demand shows people ask constantly and no one answers with verified numbers.
- **Gating (house rules §1 + value bar):** build only on verified, dated first-hand reads; null cells where a provider publishes no price; separate verified facts from estimates (ranges stay in a separate cost-index file, as ED does). If Atlas can't verify enough providers to make the comparison meaningful, ship a smaller honest index, not a padded one.
- **Then:** methodology page, tracker + feeds, internal links from the 84 existing TRT pages, and the press push once there's dated history worth citing.

---

# Front A — more weight-loss partners

Base: 29 WL providers, **17 partners / 12 non-partners** (`src/data/products.json`, 2026-12-24). The shortlist is the four highest-ranked non-partners. Validation is from our own editorial rank/rating, price-index presence, review-page assets, and demand shape — **not traffic numbers (GSC not connected).**

### Shortlist validation (value / intercept / review-page strength / brand pull)
| Provider | Our rank / rating | In price index? | Review assets | Intercept of our WL intent | Verdict |
|---|---|---|---|---|---|
| **altRx** | **#2 / 9.7** | Yes (verified rows, re-read Dec 3) | `is-altrx-legit` (7 Reddit threads), review record, battle pages (embody-vs-altrx-vs-medvi) | **Highest** — as our #2 pick it surfaces on the hub, comparison, and `/cheapest-glp1` | **PURSUE FIRST.** Biggest single conversion on the board: top editorial position, verified live pricing, real review surface, strong compounded-GLP-1 brand pull. |
| **TrimRx** | **#6 / 9.4** | Yes ($149, active price moves) | review record, `2026-11-22-eden-trimrx-visibility` brief, battle pages | Medium–high; already in our visibility work | **PURSUE.** Good compounded fit; its live price moves feed the index narrative. Solid #2 target. |
| **SHED** | **#7 / 9.3** | Yes — but **opaque** ("30% first-month offer, no price shown") | review record | Medium | **PURSUE, lower.** Opaque pricing weakens its review page and the index row until it publishes a real number; lower brand pull. |
| **Noom** | **#5 / 9.6** | No | **No review record; page is noindex** (`2027-content-plan.md`) | **Low for us** — noindexed, so we intercept ~none of Noom's large brand demand; different model (behavior program, not compounded meds) | **DEPRIORITIZE as an affiliate conversion.** High brand pull in the *market*, but we capture little of it today, and un-noindexing to chase it conflicts with why it was suppressed. Revisit only if the operator wants to build a real, indexable Noom review — a separate decision. |

**Priority order: altRx → TrimRx → SHED → (Noom only with a strategy change).**

### The 4 providers being added this week (Sunlight, Luvo, MedGM, Wellorithm)
Flags in `products.json` today: Sunlight rank 10 / 8.7 / partner=false; Wellorithm rank 15 / 8.2 / partner=true; **Luvo (13) and MedGM (14) have no rating yet / partner=true.**
- **Sunlight — most partner-worthy of the four.** Only one with a real, mid-pack rating (8.7, "Very Good") and a top-10 rank, yet flagged non-partner. If a deal is signable, it intercepts the most intent of the four. Sign it.
- **Wellorithm — mid.** Rated (8.2) with a review record; partner-worthy once its review page is built to depth.
- **Luvo / MedGM — premature.** No rating, no verified review surface yet. A partner flag with nothing to convert on earns nothing. **Don't prioritize until each has a verified, dated review page** — signing before the page exists is backwards.

### What makes a signed partner actually convert (review-page / comparison work)
For each provider we sign, the house pattern that converts here:
1. **Verified price-index row** (dated read) — the badge flips to "Partner," affiliate links switch on, and the row is honest. **This is the gate: no verified price, no strong conversion** (SHED's opacity is the live example).
2. **"Is <brand> Legit or a Scam?" review page** — the title pattern that converts 50–100% on Bing (seo-briefing §5). altRx, TrimRx, SHED have the review surface; new signings (Sunlight/Wellorithm) need theirs built to real depth first.
3. **Comparison/battle pages against the providers it's cross-shopped with** (e.g. altRx vs embody vs Medvi already exists) — these catch mid-funnel "X vs Y" intent where the affiliate decision happens.
4. **A specific number in title/description** ("$89/mo", editorial score) beats adjectives.
Keep house rules §4: report complaints factually and in proportion; affiliate status never changes a finding or who's in the index.

**Honest caveat (Front A):** without GSC/affiliate-click data we can't rank these by *measured* traffic intercepted or conversion rate — this ranking is editorial-position + asset-strength + demand-shape. A GSC Pages CSV would let me say which review pages already pull impressions and therefore which signed deal pays back fastest.

---

## One-line-per-vertical coverage status (per seo-briefing §1b)
- weight-loss: checked — Front A covers the partner gap; no new pages recommended.
- TRT: gap identified — **no data asset; build the index (Front B #1).**
- ED: gap identified — asset exists but **uncited; amplify (Front B #2).**
- HRT: gap unchanged — thin roster; deepen regulatory, index later.
- hair-loss: gap unchanged — commoditized pricing; deepen clinical depth.
- online-therapy: gap unchanged — weakest fit; serve via cancel hub.

## Open items for the operator
1. Approve **TRT Price & Trust Index** as the next flagship → I'll write the full build brief and hand Atlas the provider price-collection list.
2. Approve **turning on the press/citation push for the existing ED index** (near-free second-vertical citation shot).
3. **Hand over a GSC Pages+Queries CSV (3 months, both properties) + Bing/Copilot citation export** — the single input that would convert this plan's "shape" into measured priority.
4. Front A deals are yours to strike; recommended order altRx → TrimRx → SHED, plus Sunlight among the new four. Say which, and I'll spec the review/comparison work that makes each convert.
