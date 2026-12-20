Date: 2026-12-20 · Author: Cleo · Status: ready · Next: Atlas (research the TRT/ED is-legit cluster) then Sloane
Request: Formal current-state SEO audit for treatmentshub.com with a prioritized roadmap, grounded in the operator's Bing Webmaster exports (to 12/15), the Screaming Frog crawl (12/17), and Ahrefs free DR. For the operator (he reads Hebrew; doc is English).

---

## Data sources and what is blocked (read this first)

| Source | State | Used for |
|---|---|---|
| Bing Webmaster exports (Page Traffic, AI Page Stats, AI Search Queries, Keyword, Overviews) | **Available** — operator CSVs, page-level to 12/15, daily overview 9/5–12/2 | All traffic numbers below |
| Screaming Frog crawl | **Available** — 12/17, 443 URLs | Technical + internal-linking |
| Ahrefs | **Free plan** — only `public-domain-rating-free` answers; no keyword/traffic/backlink data | DR comparison only |
| Keyword Tool (guest) | **Available** — strings only, no volumes | Demand/phrasing validation |
| Google Search Console | **BLOCKED** (Windsor Free plan) | — no Google traffic in this audit |
| GA4 | **BLOCKED** (Windsor Free plan) | — no on-site behaviour |
| Bing Webmaster API | **BLOCKED** (Windsor Free plan) | — we rely on the manual CSV exports above |

Every number below is from Bing Webmaster or the crawl unless labelled Ahrefs/Keyword Tool. No figure is estimated; where a channel is dark (Google, GA4) the audit says so rather than guessing.

---

## Executive summary

1. **We are AEO-native, not search-native.** Over 9/5–12/2, Bing logged **54,779 AI citations vs 771 classic clicks — a 71:1 ratio**. On the 12/15 page snapshot it is **50,132 citations vs 314 clicks (~160:1)**. AI answer engines, not the blue links, are the business.
2. **The channel is concentrated and recently cooling.** Weight loss is **88% of citations and 91% of clicks**. Citations peaked in **October (31,434; peak day 2,213 on 10/29)**, fell to **14,213 in November**, and the last-14-day run-rate is **~345/day**. Classic clicks are small but **growing every month** (126 → 264 → 350).
3. **We know exactly which page *types* win citations.** vs/comparison (16,962), provider-review (10,726), best-X (6,667), is-X-legit (6,542). These four patterns are 80% of all citations — and they are repeatable.
4. **The biggest content gap is proven-pattern pages missing from thin verticals.** **TRT has 13 provider reviews but zero `is-X-legit` and zero cost pages per provider; ED has 8 reviews and zero `is-X-legit`.** The is-legit pattern earns 3,000+ citations each in weight loss and 600+ in therapy. We have the provider authority in TRT/ED already — we just have not built the money pages.
5. **Technically the site is clean** — 442/443 `200`, one intentional `308`, 0 orphans and 0 canonical/meta-description defects in the discovered set, max crawl depth 3, a deliberate 44-page noindex set. Only two real on-page issues: the `semaglutide` (659px) and `tirzepatide` (648px) titles overflow the SERP.
6. **Internal-link discoverability is the top technical risk.** The 12/17 spider reached 340 HTML pages but **did not reach our highest-ranking and highest-cited pages** — `is-wellmedr-legit` (3,181 citations, 152 clicks, our #1 classic page), `foundayo-vs-wegovy-pill` (9,908 citations, the single most-cited URL on the site), `is-altrx-legit`, `ro-cost`, `wellmedr-cost`. They are live, indexed and cited via the sitemap, but the brand-cluster money pages are weakly linked from the site's own navigation.
7. **Authority is the long pole.** Ahrefs DR **7** vs WebMD 92, Hims 79, Ro 77, Talkiatry 62. One GlobeNewswire release is a start; DR will not be competitive on Google for commercial terms for a long time — which is *why* the AEO lead is the right bet.

**#1 recommended next move:** Build the **TRT `is-X-legit` + per-provider cost cluster** (Marek, Hone, Maximus, Tmates, Fountain, PeterMD), then the same for ED. It is the highest-ROI move because it clones the single most citation-efficient page pattern we own into a vertical where we *already* have the provider reviews and the demand is validated (Keyword Tool returned 99 "is marek health legit" variants incl. "…reddit"; the AI-query export already shows "trt nation reviews", "telehealth testosterone providers … reviews", "find trt doctor online"). Pattern proven + authority present + demand confirmed + zero current coverage = the cleanest lever on the board.

---

## 1. Traffic reality — the AEO vs classic split

**Daily overview, 9/5–12/2 (source: Bing AI + Search overview exports):**

| Month | AI citations | Classic clicks | Classic impressions |
|---|---|---|---|
| Sep (from 9/5) | 8,249 | 126 | 9,207 |
| Oct | 31,434 | 264 | 15,335 |
| Nov | 14,213 | 350 | 16,586 |
| Dec (to 12/2) | 883 | 31 | 1,363 |
| **Window total** | **54,779** | **771** | **42,491** |

**Page snapshot, 12/15 (source: AI Page Stats + Page Traffic exports):** 50,132 citations across 189 URLs; 314 clicks / 11,131 impressions / 2.82% CTR across 102 URLs.

**The strategic point: treatmentshub.com is an answer-engine property with a search-engine side-business.** AI citations outrun classic clicks ~71:1 over the quarter and ~160:1 on the latest snapshot. The robots.txt Content-Signal (`search=yes, ai-input=yes, ai-train=no`) and the curated `llms.txt` route show this is a deliberate posture, and it is paying off. Two caveats to manage, not panic over:
- **Cooling from the October spike.** Citations are ~6x off the late-October peak. Some is normal answer-engine volatility, but the decline is real and sustained through November; the roadmap treats "defend and re-grow citations" as a live objective, not a solved one.
- **Classic is small but compounding.** Clicks grew every month and CTR is climbing (late-November days hit 3–4%). The classic channel is a free option on top of the AEO engine — worth the cheap CTR wins in §3, not worth a re-platform.

**Concentration:** weight loss = 43,943 of 50,132 citations (88%) and 285 of 314 clicks (91%). The other five verticals combined are ~12% of citations. That is the opportunity (room to diversify into TRT/ED/HRT/hair/therapy) and the risk (one Bing/Copilot ranking shift in weight loss moves the whole site).

---

## 2. Content coverage matrix (the core output)

Built from the **union of all live URLs** (crawl + citation export + traffic export), so it includes pages the spider missed. Counts are live indexable pages per type.

| Vertical | provider-review | is-X-legit | cost/pricing | calculator | best-X | vs/comparison |
|---|---|---|---|---|---|---|
| weight-loss | 24 | **9** | 15 | 2 | 8 | 37 |
| hair-loss | 8 | 3 | 2 | 0 | 1 | 5 |
| hrt | 3 | 3 | 4 | 0 | 1 | 6 |
| trt | **13** | **0 ← GAP** | **1 ← thin** | **0** | 1 | 10 |
| ed | **8** | **0 ← GAP** | 2 | 1 | 3 | 3 |
| online-therapy | 4 | 2 | 3 | 0 | **0** | 6 |

**Gaps per vertical, in priority order:**

- **TRT — the flagship gap.** 13 provider reviews live (Marek, Hone, Maximus, Tmates, Fountain, PeterMD, Taurus, MaleExcel, Brightmeds, Dudemeds, Fridays, Hims, Medvi-Quad) but **zero `is-X-legit` pages and only one cost page** (`trt-cost`, no per-provider pricing). We have the authority and no money pages sitting on top of it. Demand is validated (Keyword Tool "is marek health legit" + reddit variants; AI queries "trt nation reviews", "telehealth testosterone providers … reviews"). **Add: is-marek-legit, is-hone-legit, is-maximus-legit (TRT), is-tmates-legit, is-fountain-legit, is-petermd-legit; marek-cost / hone-cost / tmates-cost; a trt-cost-calculator.**
- **ED — second gap.** 8 reviews (Hims, RexMD, Quad, BraveRx, DirectMeds, Dudemeds, PeterMD, Shed), **zero `is-X-legit`.** `ed/reviews/quad` already pulls 177 impressions at position 5.1 with 0% CTR — demand with no legit/decision page to convert it. **Add: is-hims-ed-legit, is-rexmd-legit, is-quad-legit (or best-4-in-1 decision page tie-in).**
- **online-therapy — no best-X hub.** Six comparisons and two legit pages but **no "best online therapy / best online psychiatry" ranking hub** to anchor them; AI queries "best free online therapy services", "companies offering talk therapy services" are unclaimed. **Add: best-online-therapy-platforms (ranked hub).**
- **hair-loss — thin cost + legit.** Only 3 legit (HappyHead, Maximus, PeterMD) and 2 cost pages; "is happy head a scam" already earns 80 citations. **Add: is-hims-hair-legit, is-keeps-legit; a hair-loss-cost-calculator.**
- **hrt — no provider-review pages, no calculator.** 3 legit + 3 cost but the `/reviews/` type is nearly empty (Gala, Midi, Winona only) and there is no cost calculator despite the estradiol-shortage traffic. Lower priority — HRT citations are only 1,296.
- **Calculators** exist only in weight-loss (BMI + cost) and ED (cost-index). TRT, HRT and hair-loss have none — calculators are strong AEO/link assets (linkable, citable, unique data).

**Cross-reference — which page TYPES earn the citations (so we replicate what works):**

| Page type | Citations | Share |
|---|---|---|
| vs/comparison | 16,962 | 34% |
| provider-review | 10,726 | 21% |
| best-X | 6,667 | 13% |
| is-X-legit | 6,542 | 13% |
| guide/other | 4,984 | 10% |
| cost/pricing | 4,091 | 8% |

The four repeatable money-page types (vs, review, best, legit) are **~81% of all citations.** The coverage matrix and this table together say: the thin verticals (TRT, ED) are under-built in exactly the types that earn citations, while sitting on the provider-review base those types link to. That is the whole content thesis.

---

## 3. Technical

**From the 12/17 crawl (443 URLs) + repo config:**

- **Status codes:** 442 × `200`, 1 × `308` (intentional redirect). No 4xx/5xx in the discovered set.
- **Indexability:** 340 HTML pages; 295 indexable, 45 non-indexable = **44 intentional `noindex` + 1 redirected.** The noindex set is deliberate and correct: 27 TRT head-to-head battle pages (`dudemeds-vs-brightmeds`, `hone-vs-brightmeds`, …), 13 hair-loss battle pages (`hims-vs-nutrafol`, …), 4 suppressed thin weight-loss reviews (`bodybuildinghealth`, `livbody`, `skinnyrx`, `yucca`), plus 6 machine price-feed files (`*.csv`/`*.xml`). Thin combinatorial pages are being kept out of the index on purpose — healthy.
- **Canonicals:** 0 indexable pages with a canonical pointing somewhere other than self. Clean.
- **Meta descriptions:** 0 indexable pages missing a description. Clean.
- **Crawl depth:** max depth 3 (1 at depth 1, 57 at depth 2, 237 at depth 3) in the discovered set — shallow and good.
- **Schema / medical trust:** medical-schema and reviewer infrastructure in place (`src/lib/medical-schema.ts`, `src/data/reviewers.ts`); reviewers limited to the two logged medical reviewers per house rules. No defects found to flag.

**The only real on-page issues:**

1. **Two money-page titles overflow the SERP** (confirmed): `/weight-loss/semaglutide` = **659px / 68 chars**, `/weight-loss/tirzepatide` = **648px / 68 chars**. Both exceed the ~600px cap and will truncate on Bing and Google. These are top-of-funnel category pages — rewrite to ≤575px (~55–58 chars). Everything else is within pixel limits.
2. (Housekeeping) apex vs www: 3.9% of citations land on the apex `treatmentshub.com` (1,970 of 50,132) vs 96.1% on `www`. Canonicals are self-consistent so this is minor, but a few AI engines are citing the non-www host — worth confirming the apex 301s to www at the edge so citation equity consolidates.

---

## 4. Internal linking

**The headline finding is a discoverability gap, not an orphan count.** Within the pages the spider *discovered*, there are **0 orphans** and depth is shallow — that part is healthy. But the 12/17 spider, following internal links, **reached only 340 HTML pages and did not reach the site's best pages**:

| Page | AI citations | Bing clicks | In spider crawl? |
|---|---|---|---|
| `/weight-loss/articles/foundayo-vs-wegovy-pill` | **9,908** (most-cited URL on the site) | — | **No** |
| `/weight-loss/articles/is-wellmedr-legit` | 3,181 | **152** (#1 classic page) | **No** |
| `/weight-loss/articles/is-altrx-legit` | 804 | 3 | **No** |
| `/weight-loss/articles/ro-cost` | 954 | 8 | **No** |
| `/weight-loss/articles/wellmedr-cost` | 789 | 21 | **No** |
| `/weight-loss/articles/embody-weight-loss-review` | 636 | — | **No** |

These are registered in `src/data/articles.ts` / `src/data/brand-cluster-articles.ts` and the sitemaps, and Bing indexes and AI cites them — so they are live. The spider simply could not reach them by following links from its entry point, even though it *did* find 161 other `/articles/` paths. **Interpretation:** the brand-cluster money pages (wellmedr / altrx / embody / foundayo / ro-cost) are weakly linked from the site's own navigation and hubs — they rank on sitemap + external signal, not on internal link equity. **Caveat:** confirm the Screaming Frog run was a full spider (not a scoped/list crawl) before treating this as absolute; the pattern (161 articles found, these specific flagships missing) strongly points to weak internal linking rather than crawl scope.

**Under-linked high-value pages in the discovered set (join of citations × unique inlinks):**

| Page | Citations | Unique inlinks |
|---|---|---|
| `/weight-loss/articles/best-tirzepatide-online` | 6,097 | 21 |
| `/weight-loss/glp1-pills-vs-injections` | 5,015 | 27 |
| `/weight-loss/reviews/embody` | 3,786 | 100 |
| `/online-therapy/articles/is-talkiatry-legit` | 648 | 16 |
| `/online-therapy/articles/is-betterhelp-legit` | 595 | 18 |
| `/weight-loss/articles/embody-cost` | 427 | 13 |
| `/hrt/articles/hrt-side-effects` | 295 | 15 |

**Concrete "add a link from X to Y" actions:**
- From the **weight-loss hub and the top 5 provider reviews** (`/reviews/wellmedr`, `/altrx`, `/embody`, `/ro`, `/trimrx`) → link down to `is-wellmedr-legit`, `is-altrx-legit`, `foundayo-vs-wegovy-pill`, `ro-cost`, `wellmedr-cost`. These are the flagships the spider can't reach; the reviews are the natural parents.
- From **`glp1-pills-vs-injections` (5,015 cites, only 27 inlinks)** and **`best-tirzepatide-online` (6,097 cites, 21 inlinks)** → ensure every weight-loss provider review and the pillar guides link in; these are citation magnets starved of internal equity.
- From the **online-therapy hub** → link to `is-talkiatry-legit` and `is-betterhelp-legit` (16 and 18 inlinks for 648/595 citations).
- When the **TRT/ED is-legit cluster ships (§2)**, wire each new legit page to its existing `/reviews/` page and the vertical hub from day one so it is not born orphaned.

---

## 5. AEO (answer-engine optimisation)

- **What earns citations:** the four patterns in §2 (vs 34%, review 21%, best 13%, legit 13%). The single biggest page is `foundayo-vs-wegovy-pill` (9,908) — a branded drug-vs-drug comparison. The AI-query export is dominated by the **"foundayo vs wegovy" cluster** (dozens of language/phrasing variants, often 20–57% citation share) and **tirzepatide price/cheapest** commercial queries (e.g. "best tirzepatide online providers" 50.7% share, "tirzepatide price orlanivo.com" 41.7%). We own branded comparison + cheapest-provider intent.
- **Queries we show for but under-serve:** TRT ("trt nation reviews", "telehealth testosterone providers … reviews", "find trt doctor online"), ED ("best erectile dysfunction treatments 2026", "most effective ed pill" 100% share on a thin base), therapy ("best free online therapy services"). These map one-to-one onto the §2 content gaps.
- **llms.txt / robots:** both are implemented as live route handlers generating from config — `llms.txt` is a curated, hand-picked high-intent index (correct per llmstxt.org), and robots carries the `search=yes, ai-input=yes, ai-train=no` Content-Signal. Good hygiene; keep the llms.txt selection ranking-driven so new TRT/ED legit pages get added as they earn citations.
- **How to win more:** (a) clone the branded vs-comparison pattern into TRT/ED provider pairs and drug pairs; (b) ship the TRT/ED legit cluster; (c) keep per-provider cost pages with *our own* dated price number (the cheapest-provider queries reward a concrete figure); (d) defend the October decline by refreshing the weight-loss comparison/legit pages that drove the peak so they stay the cited source.

---

## 6. Authority / off-page

Ahrefs DR (free endpoint, 12/20): **treatmentshub.com = 7** vs **WebMD 92, Hims 79, Ro.co 77, Talkiatry 62** (Winona 0 on the apex queried). The gap is enormous and will not close on a timeline that matters for Google commercial rankings — which is the structural reason the AEO-first strategy is correct: answer engines are citing us on the strength of specific, dated, first-hand data, not domain authority.

Realistic plan (no link schemes, per house rules — affiliate links stay `sponsored nofollow`):
- **Now:** make the data assets linkable — the price indexes, the cost calculators, the "are altrx/embody/welludr the same company" investigations, and the GLP-1 comparison tables are the kind of primary-source pages journalists and forums cite. One GlobeNewswire release is done; measure its referring-domain lift over the next 30 days before buying another.
- **Next:** pitch the unique-data pages (cheapest-GLP-1 tracker, price-change feeds) to health/finance writers as a citable source; earn editorial links rather than directory links.
- **Later:** a quarterly data study (e.g. "compounded GLP-1 price movements 2026→2027") as a repeatable link/citation asset. DR will climb slowly; treat off-page as a 12-month compounding effort, not a quarter's project.

---

## 7. Prioritized roadmap

**NOW (next 2–3 weeks) — highest ROI, proven patterns, existing authority**
1. **TRT `is-X-legit` + per-provider cost cluster** (lever: clone the 6,542-citation legit pattern + the cheapest-provider commercial intent into a vertical with 13 reviews and 0 money pages). Start with Marek, Hone, Maximus, Tmates, Fountain, PeterMD. Effort: M (reviews already exist; Atlas verifies each provider's current price/claims with a dated primary-source read). **This is the #1 move.**
2. **Fix the title overflow on `/weight-loss/semaglutide` (659px) and `/weight-loss/tirzepatide` (648px)** (lever: stop SERP truncation on two top category pages). Effort: XS.
3. **Internal-link the orphaned flagships** — add links from the weight-loss hub and top-5 reviews into `is-wellmedr-legit`, `foundayo-vs-wegovy-pill`, `ro-cost`, `wellmedr-cost`, `is-altrx-legit`; feed `glp1-pills-vs-injections` and `best-tirzepatide-online` from every provider review (lever: convert sitemap-only ranking into internal-equity ranking; protects the pages that drive 88% of citations). Effort: S. First verify the SF crawl scope.

**NEXT (3–8 weeks)**
4. **ED `is-X-legit` cluster** (Hims-ED, RexMD, Quad) — same pattern, 8 reviews waiting; `ed/reviews/quad` already shows 177 impressions at pos 5.1 / 0% CTR. Effort: M.
5. **CTR salvage on high-impression low-CTR pages** using the proven "Legit or a Scam? / specific-number" title rules: `/reviews/embody` (974 impr, 0.62%), `ro-cost` (733, 1.09%), `/reviews/altrx` (410, 0%), `is-altrx-legit` (236, 1.27%), `semaglutide-cost-per-month` (220, 0.91%). Effort: S.
6. **Push the position-4–15 weight-loss pages toward the top 3** — `is-wellmedr-legit` (3,502 impr, pos 5.9) and `/reviews/wellmedr` (1,902 impr, pos 6.0) are the two largest classic opportunities; refresh depth + internal links. Effort: M.
7. **online-therapy "best online therapy/psychiatry" hub** to anchor the 6 existing comparisons. Effort: M.

**LATER (quarter+)**
8. **Calculators for TRT, HRT, hair-loss** (linkable/citable data assets; also off-page §6). Effort: M–L.
9. **HRT provider-review build-out + cost calculator**, riding the estradiol-shortage interest. Effort: M.
10. **Quarterly data study** for links/citations (off-page §6). Effort: L.
11. **Monitoring:** stand up a weekly citation-trend check against the October baseline so the cooling in §1 is managed, not discovered late. Effort: S, recurring.

---

### Hand-off
Status **ready**. Next agent: **Atlas** — research and verify the TRT `is-X-legit` + cost cluster (roadmap item 1): for each of Marek, Hone, Maximus, Tmates, Fountain, PeterMD, confirm current pricing, licensing/legitimacy signals, and complaint themes from dated first-hand reads; land notes in `ops/research/`. Items 2–3 (title fix, internal links) are site changes for Sloane/Felix and do not need research. Rotation note: this audit proposes TRT as the next vertical's turn, keeping weight loss from monopolising the cadence.
