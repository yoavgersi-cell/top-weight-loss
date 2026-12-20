Date: 2026-12-20 · Author: Cleo · Status: ready · Next: Atlas (verify ED/TRT provider prices + legitimacy facts for the clone build)

# Where our traffic actually scales — and how to engineer citation→click

Request (growth/scale session): we have 54,779 AI citations but only 771 classic Bing clicks over the same window. The AI cites us and answers the user in-panel without sending a click. Find where visibility converts to clicks, classify the queries by clickable intent, prescribe tactics to earn the click, and size the ED/TRT diversification upside in *clicks* (not citations). Builds on the current-state audit — this brief does not redo it.

## Data sources and plan state
- **Bing Webmaster exports** (operator uploads, 2026-12-20): `AIPerformanceOverviewStats` + `SearchPerformanceOverview` (daily, 9/5–12/2), `AIPageStatsReport` + `PageTrafficReport` (per-page, 12/15), `AISearchQueriesReport` (top 599 grounding queries, 12/15). This is the whole analysis.
- **Keyword Tool** (guest): used to confirm ED/TRT clickable phrasing; strings only, no volume (uncached). 104/120 daily calls left.
- **Ahrefs: Free plan, no data** (units_limit 0). No demand/difficulty numbers from Ahrefs this session.
- **BLOCKED — read this before trusting any "click" number below:** Bing's AI exports report *citations only*. There is **no AI-answer click field** in any Bing export, and **GSC and GA4 are not connected**. So every click figure here is **classic Bing web-search organic**, not clicks from the AI panel. We literally cannot measure true AI-citation→click conversion from this data. The clicks-per-citation ratios are a *proxy*: "when a page-type is visible, does it earn the click." To measure the real AI→click rate we need GA4 referrer/landing data (bing.com / copilot referrals) — flagged as the #1 instrumentation gap.

## The decision (highest-confidence lever)
**Build and retrofit decision pages — `is-{provider}-legit` and `{provider}-cost` — not more comparison/informational content.** One page-type, `is-X-legit`, holds 13% of our citations but earns 56% of our classic clicks (27 clicks per 1,000 citations). The comparison bucket is the mirror image: 34% of citations, 3% of clicks. We are sitting on ~21,000 citations across three pages that convert ~zero. Scaling = moving citation volume into page-types that click and cloning the legit/cost pattern into ED and TRT, where we already have the provider inventory but none of the converting pages.

## The numbers, reconciled (9/5–12/2, Bing)
- **54,779 AI citations · 771 classic clicks · 42,491 classic impressions · 1.81% classic CTR.** Confirmed from the daily series — matches the operator's headline exactly.
- Per-page snapshot (12/15) totals 50,132 citations / 314 clicks across 189 URLs — a narrower daily cut, same shape. Page-type and per-page figures below use this snapshot.
- **Citations are cooling; clicks are climbing.** Daily citations peaked ~2,000–2,200/day (10/27–11/2) and fell to ~440/day by 12/1–12/2 (−78% off peak). Over the same stretch daily *clicks* roughly tripled (Sept ~2–6/day → late Nov 17–21/day). The click engine is strengthening while the citation engine fades — a direct mandate to optimize for clicks, not citation count.

## 1. Citation→click by page-type — the core pattern
Clicks here = classic Bing organic (see BLOCKED note). "Clicks/1k cites" = classic clicks per 1,000 AI citations, a visibility-to-click proxy.

| Page-type | AI citations | classic clicks | classic impr | clicks/1k cites | read |
|---|--:|--:|--:|--:|---|
| **is-X-legit** | 6,542 | **177** | 4,619 | **27.1** | best converter; also ranks in classic search |
| cost/price | 3,966 | 36 | 1,446 | 9.1 | second-best; `wellmedr-cost` 6.2% CTR |
| review (provider) | 10,726 | 60 | 3,584 | 5.6 | heavily cited, weak click (embody 0.6%, altrx 0%) |
| informational article | 10,390 | 31 | 1,143 | 3.0 | |
| **vs/comparison** | **16,962** | **10** | 311 | **0.6** | most-cited, least-clicked — the trap |
| hub/index | 1,537 | 0 | 27 | 0.0 | |

**Yes, the pattern is real and sharp:** transactional/decision pages (is-legit, cost) convert AI/search visibility into clicks at **5–27× the rate** of comparison and hub pages. The determining factor is that legit/cost pages also earn *classic search impressions* (people search "is wellmedr legit" and click to verify before paying), whereas comparison pages are answered fully inside the AI panel and have almost no classic footprint (44 comparison URLs share just 311 classic impressions).

**The trapped value, concretely — our three most-cited pages:**
| Page | AI citations | classic impr | classic clicks |
|---|--:|--:|--:|
| `weight-loss/articles/foundayo-vs-wegovy-pill` | 9,908 | 3 | 0 |
| `weight-loss/articles/best-tirzepatide-online` | 6,097 | 36 | 0 |
| `weight-loss/glp1-pills-vs-injections` | 5,015 | 27 | 0 |

21,020 citations (42% of the snapshot) on three pages, **zero clicks**. They are pure AI-answer assets with no classic search demand. This is where "scale with no new content" lives — if we can engineer even a 1–2% click pull from them, that alone rivals our entire current click base.

By vertical: weight-loss is 87% of citations (43,873) and 91% of clicks (285); ED converts best per-citation (17.5/1k) off a tiny base; TRT and the hubs barely click.

## 2. The AI queries — where is the clickable intent?
From the 599 visible grounding queries (28,588 citations, ~52% of total):
- **Transactional/freshness (user likely needs to click): 17,956 citations / 62.8%.** price/cost cluster 4,921 (17.2%); review/legit/scam/reputable cluster 11,251 (39.4%); "best/online providers," "insurance," "coupon," year-stamped terms.
- **Informational/answered-in-AI: 10,632 citations / 37.2%.** Dominated by the `foundayo vs wegovy` cluster (6,710 cites, 23.5% of the window) and generic `pill vs injection` (2,881, 10.1%) — these are definitively answered in-panel and leak almost nothing.
- Raw Bing intent labels: Research 40.6%, Comparison 27.4%, Commercial 16.8%.
- Foreign-language queries are negligible for clicks (1.2% of citations) — ignore for this play.

**Takeaway:** ~63% of visible citation demand carries clickable intent, but most of it lands on pages we haven't optimized to *earn* the click (review pages at 0.6% CTR) or on comparison pages that answer the user. The intent is there; the page design isn't capturing it.

## 3. Engineer the click — tactics, and which pages first
The AI (and classic SERP) will only send a click when the page promises something the answer panel cannot contain: a *live* number, an *interactive* step, or a *complete list* too long to inline. Four mechanics:

1. **Freshness hooks the panel can't satisfy.** Put a visible, dated, live value in the title, H1 and first line: "Live {provider} price — updated {Month YYYY}", "Checked {date}". A static AI answer can't guarantee today's price, so a freshness promise is a reason to click. Wire the date to the price-index record that changed (no sitewide floor — house rule 5).
2. **Interactive tools the AI must hand off to.** A cost-per-usable-dose calculator, a "your dose → monthly cost" estimator, an availability/shortage tracker. The AI cannot run a calculator inside the answer, so it cites and *links*. This is the single highest-leverage net-new asset — one calculator can anchor every cost page.
3. **"See all N" completeness.** "Compare all 18 GLP-1 providers' current prices" / "all 9 ED providers side by side." The panel summarizes 2–3; the promise of the full, current table pulls the click. Make the count explicit and current.
4. **One unmistakable next step.** Decision pages need a single above-the-fold CTA ("Check {provider}'s current price →" via `ProviderCta`, sponsored nofollow) and a verdict line, not a wall of prose.

**Retrofit order (highest trapped value / lowest effort first):**
- **a. `reviews/embody` (3,786 cites, 0.6% CTR, 974 impr) and `reviews/altrx` (3,150 cites, 0% CTR, 410 impr).** Heavily cited, already earning classic impressions, converting far below the `is-wellmedr-legit` 4.3% benchmark. Add a dated verdict + live-price hook + a paired `is-embody-legit`/`is-altrx-legit` decision page (we have `is-altrx-legit` at 804 cites/1.3% — tighten its title/CTA). Lifting this review bucket from ~1.7% to ~3.5% CTR on its 3,584 impressions is ~+65 clicks/window — ~8% of total site clicks from retrofits alone.
- **b. The three mega-cited pages (21,020 cites, 0 clicks).** Add a "live price table, updated {date}" module and a calculator link to `best-tirzepatide-online`; add "see all providers' current prices" to `glp1-pills-vs-injections` and `foundayo-vs-wegovy-pill`. Even a 1% pull = ~200 clicks/window. Treat as an experiment; measure with GA4 once connected.
- **c. `ro-cost` (954 cites, 1.1%) and `semaglutide-cost-per-month` (780 cites, 0.9%)** — cost pages underperforming the `wellmedr-cost` 6.2% benchmark; add freshness + calculator.

## 4. Diversification sizing — cloning legit/cost/vs into TRT & ED (clicks, not citations)
**Why now:** weight-loss citations are cooling (−78% off peak) and concentrated in pages that don't click. ED converts best per-citation of any vertical (17.5 clicks/1k) and TRT already draws classic impressions (219) — both off almost no decision pages.

**What we already have vs what's missing:**
- Providers with review/comparison infrastructure in seeds: **TRT** — Maximus, Hims, DudeMeds, PeterMD, Medvi Quad, Fountain TRT, Marek Health (7). **ED** — Quad, DirectMeds, Rugiet, RexMD, Hims, DudeMeds, BraveRX, PeterMD, SHED (9).
- **Missing exactly the two converting page-types:** there is **no `is-{provider}-legit` and no per-provider `{provider}-cost` page for any ED or TRT provider.** Our single best converter does not exist outside weight-loss and hair-loss.
- Keyword Tool confirms the clickable phrasing is real for TRT: "is it safe to buy testosterone online," "how much does testosterone cost online," "how to get prescribed testosterone online," "can an online doctor prescribe testosterone" (Google questions, US; strings only — no volume on guest).

**Sizing (explicit assumptions — this is an estimate from our own conversion rates, not GA4-measured):**
- Weight-loss `is-X-legit` benchmark: ~436 citations and ~12 classic clicks per page per 91-day window; cost pages ~9 clicks/1k citations.
- Build ~15 provider legit pages + ~15 provider cost pages = **~30 decision pages** across ED/TRT, phased over a quarter (respecting the 1–2 articles/week cadence — this is a multi-month program, not a sprint).
- **Conservative** (new pages, lower authority, smaller per-provider demand → ~25% of weight-loss per-page): ~3 clicks/page/window × 30 ≈ **+90 classic clicks/window (~+12% on the 771 site total).**
- **Optimistic** (hims/marek/rugiet/rexmd carry real brand search → match weight-loss per-page): ~8 clicks/page × 30 ≈ **+240 clicks/window (~+31%).**
- **Realistic planning range: +60 to +180 incremental classic clicks per window**, ramping over 1–2 quarters, plus a fresh citation base that isn't exposed to the weight-loss cooldown. For comparison, ED+TRT combined earn ~8 clicks today — so this is roughly a 10–25× lift on those verticals and a material lift on the whole site, from *clicks*.
- Prioritize providers with both an existing review page and brand search: **ED — Rugiet, RexMD, Hims, Quad; TRT — Hims, Marek Health, Fountain TRT, PeterMD.** Each gets a paired `is-{x}-legit` + `{x}-cost` with the §3 hooks. Every price must come from `ed-price-index.ts` / the verified index and a dated provider read (house rule 1); Atlas verifies before any page proceeds.

## Blocked / instrumentation gaps (fix to make this measurable)
1. **No AI-click data anywhere in Bing exports** and **GA4 + GSC not connected** → true citation→click is unmeasured. Connect GA4 (bing/copilot referral + landing-page reports) before the retrofit so we can read actual AI-panel clicks, not the classic-search proxy. This is the #1 ask.
2. Ahrefs Free plan → no demand/difficulty sizing; the §4 numbers lean on our own rates and Keyword Tool phrasing only.
3. The referenced prior audit `ops/briefs/2026-12-20-seo-current-state.md` **does not exist in the repo** — I built directly on the Bing exports and prior weekly reviews instead. Flagging so it can be located or regenerated.

## Hand-off
Status **ready**. Next: **Atlas** — verify current prices and legitimacy facts (licensing, pharmacy type, complaint counts) for the priority ED/TRT providers (Rugiet, RexMD, Hims, Quad; Hims, Marek, Fountain TRT, PeterMD) so Sloane can build the paired legit/cost decision pages with the §3 click hooks. Operator decision needed on connecting GA4 before we can measure the lift.
