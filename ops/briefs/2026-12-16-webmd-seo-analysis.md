Date: 2026-12-16 · Author: Cleo · Status: ready · Next: operator (reference brief, no article commissioned)
Request: Competitive SEO analysis of webmd.com — search footprint, architecture, and transferable tactics for a small physician-reviewed comparison site (treatmentshub.com) in weight-loss/GLP-1, TRT, HRT, ED, hair-loss telehealth.

## Data & blockers (read first)
- **Ahrefs: Free plan.** Only `public-domain-rating-free` answers for arbitrary domains. Domain Rating is real; all keyword/traffic/backlink/top-page volumes need a paid plan and were **not pulled — marked [paid data needed] below. No numbers invented.**
- **WebMD could not be fetched directly.** `www.webmd.com` is outside this session's allowed network domains (WebFetch failed to resolve). Architecture below is reconstructed from **observed live SERP URLs** (WebSearch, 2026-12-16) plus known structure, and is labelled as such. To verify page-level detail, allow `webmd.com` in network settings and re-run.
- **Keyword Tool** not used here — this is a competitor-architecture analysis, not a content brief, so no question-mining was needed. Guest quota preserved.
- Our scale, honestly: we are DR 7, young, Google-weak, Bing-live, and our real asset is AI citations (Bing Copilot). This is a **learning** exercise, not a plan to match a general-health giant.

## 1. Authority benchmark — Domain Rating (Ahrefs, Free plan, read 2026-12-16)
| Domain | DR | Role |
|---|---|---|
| webmd.com | 92 | General-health giant |
| healthline.com | 92 | General-health giant |
| drugs.com | 88 | Drug reference |
| goodrx.com | 86 | Price/drug reference |
| hims.com | 79 | Telehealth provider |
| ro.co | 77 | Telehealth provider |
| **treatmentshub.com** | **7** | us |

**What the 85-point gap means.** DR is a backlink-authority proxy, not a ranking guarantee, but a gap this size is decisive on **head informational terms**. We will not out-rank WebMD/Healthline/Cleveland Clinic/drugs.com on "semaglutide side effects", "what is tirzepatide", "TRT side effects" — those are won by domain trust plus citation mass we don't have and shouldn't chase. Realistic ground for DR 7:
- **Long-tail + commercial + comparison intent**: "is <brand> legit", "<brand A> vs <brand B>", "<drug> cost per month without insurance", "best <drug> alternatives", "cheapest tirzepatide online". These reward *specific verified data and recency* over domain authority, and the giants under-serve them (see §4).
- **AI answers**, where citation is driven by a clean, extractable, dated answer to a specific question — not by DR. This is already our strongest channel; it is where a DR-7 site can beat a DR-92 site on a given prompt.

## 2. Site & URL architecture (reconstructed from observed SERP URLs; verify if WebMD is unblocked)
Observed live URLs, 2026-12-16:
- Condition hub: `webmd.com/obesity/...`
- Drug monograph: `webmd.com/drugs/2/drug-181658/wegovy-subcutaneous/details`
- Monograph sub-tab: `.../drug-181644/semaglutide-weight-loss-subcutaneous/details/list-sideeffects`
- Both apex (`webmd.com`) and `www.` resolve in results.

Structure that is doing the work:
- **Condition hub → drug → symptom/side-effect clusters.** A condition hub (`/obesity/`) links down to drug monographs; each drug has a **canonical detail page plus stable sub-tabs** (`/details`, `/details/list-sideeffects`, interactions, reviews). One entity, one URL spine, many indexable facets — a programmatic library that scales to thousands of pages on a fixed template.
- **Stable, ID-based, human-readable URLs** (`drug-181658/wegovy-subcutaneous`) — persistent IDs survive renames; the slug carries the keyword.
- Breadcrumbs mirror the hub→drug→facet path (BreadcrumbList), which is what earns the breadcrumb display in SERPs and feeds internal-link depth.

**Lessons for our clusters** (we already run a hub→battle/review/cost model; tighten it):
- Treat each **brand/drug as an entity with a fixed facet set**: `is-X-legit`, `X-cost`, `X-vs-Y`, `X-alternatives`, `X-reviews`. We already have exactly these patterns in `articles.ts` (is-embody-legit, embody-cost, embody-alternatives; best-ozempic/wegovy/mounjaro-alternatives; the vs- battles). **The lesson is consistency and completeness of the facet set per entity, not new page types.** Where an entity has a legit page but no cost or vs page, that's a gap to close before adding new entities.
- Keep the **vertical hub as the parent that links to every facet** and let breadcrumbs mirror it — we have `breadcrumbs.tsx` and BreadcrumbList schema (30 uses); make sure every battle/review/cost page sits under its vertical hub in the trail, not orphaned.
- WebMD's drug-monograph library is **not** something to copy — it's informational, DR-92 territory, and off our commercial model. Copying the *pattern discipline* (entity + fixed facets + stable URLs + breadcrumb spine) is the transferable part.

## 3. On-page / SERP tactics (how WebMD wins snippets, PAA, AI answers)
Observable from the SERP snippets (answer-first lists of common vs serious effects, question-shaped sub-pages). Standard WebMD/Healthline playbook:
- **Answer-first block** at the top (direct, extractable paragraph/list before the long body) — the single biggest driver of featured snippets and AI citation.
- **Question-headed H2s** matching People-Also-Ask phrasing.
- **FAQ schema** on question sections.
- **Tables** for structured comparisons (dose, side effects, cost).
- **Medical reviewer byline + visible "reviewed" / "updated" date** = E-E-A-T and freshness signal.
- **Clean facet sub-pages** so one narrow query ("wegovy side effects list") has one tightly-matched URL.

**What we already do** (confirmed in repo):
- FAQPage/Question/Answer schema — 26 pages each. Article schema (21), BreadcrumbList (30), Organization author. Components: `faq-accordion.tsx`, `medical-review-bar.tsx`, `breadcrumbs.tsx`, price tables (`tirzepatide-price-table.tsx`), `review-faceoff.tsx`.
- Reviewer bar + logged review dates (house rules §3), Organization author.

**What to strengthen:**
- **Answer-first discipline on every page.** Confirm each legit/vs/cost page opens with a 2–4 sentence extractable verdict (number-led) above the fold, before any preamble — this is the AI-citation lever and our highest-ROI on-page habit given the Copilot channel.
- **FAQ schema must use real questions** (coverage map F11: non-question FAQ still emitted on ~12 LPs). Fix — malformed FAQ schema can be ignored or flagged by engines.
- **Visible publish + updated dates** on price/label-dependent pages (coverage map F10/F26). Freshness is a ranking and citation signal we can win on because our prices are dated and re-verified.
- **MedicalWebPage / Drug / Dataset schema** where honest: we already use Dataset/DataDownload on the price tracker (good, keep). Consider `MedicalWebPage` with `reviewedBy` on medically-reviewed pages — cheap E-E-A-T signal the giants use.
- **Tables everywhere a comparison exists** — we have price-table components; make a comparison table the default module on every vs- and cost- page.

## 4. Where WebMD appears in OUR verticals — and the wedge (WebSearch, 2026-12-16)
| Query (intent) | Who ranks top | WebMD present? |
|---|---|---|
| "semaglutide side effects" (informational/drug) | **WebMD drug pages dominate**, + GoodRx, Noom, Ro | **Yes — owns it** |
| "semaglutide vs tirzepatide cost" (comparison/commercial) | ro.co, drugs.com, healthline, singlecare, maven, consumeraffairs | **No** |
| "is hims legit for weight loss" (trust/commercial) | hims.com own pages, Mira, Bloomberg, Fox | **No** |
| "testosterone replacement therapy side effects" (informational, TRT) | Cleveland Clinic, Harvard, PMC | **No** (Cleveland Clinic owns it) |
| "best ED pill sildenafil vs tadalafil" (comparison) | PMC, ro.co, drugs.com, goodrx, UK pharmacies | **No** |

**Read:** WebMD's strength is narrow — the **drug-monograph / "side effects of X" / "what is X" informational layer**, mostly in weight-loss where its `/drugs/` library is deep. The moment intent turns to **comparison, "is it legit", cost-without-insurance, or provider choice, WebMD is absent** and the SERP is held by telehealth providers (self-serving), price aggregators (GoodRx/SingleCare), and forums/news. In TRT/ED/HRT even the *informational* slots go to Cleveland Clinic/Harvard/PMC, not WebMD — WebMD is weaker outside weight-loss than its DR suggests.

**The wedge we can own:** the comparison + verdict + verified-price layer that sits *between* WebMD's generic drug info and the providers' own marketing.
- They answer "what is it / what are the side effects." We answer **"which one, from whom, at what real monthly cost, and is it legit"** — dated verified prices, provider-by-provider comparison, an editorial verdict/score, counted complaints.
- Providers' own pages rank but are self-interested; aggregators have prices but no verdict or provider comparison. **An independent, physician-reviewed, dated price+verdict page has no strong incumbent on these queries** — and it is exactly our model. This is also prime AI-citation territory: when a user asks Copilot "is hims legit" or "cheapest tirzepatide", a neutral dated comparison is the ideal source.

## 5. Transferable tactics, ranked (how WE apply; do we already do it?)
1. **Compete only where authority doesn't gate — comparison / legit / cost / alternatives long-tail.** Do not chase "side effects of X" head terms WebMD/Cleveland Clinic own. *Us:* keep building the is-X-legit / X-vs-Y / X-cost / best-X-alternatives clusters; drop any ambition on head informational terms. **Already doing — keep the discipline; this is the core strategic takeaway.**
2. **Answer-first extractable block on every page (number-led verdict above the fold).** The #1 driver of snippets and AI citations, and DR-independent — a DR-7 page can win a prompt. *Us:* audit every legit/vs/cost page for a 2–4 sentence dated verdict at the top. **Partially — standardise and enforce.**
3. **Entity + fixed facet set + stable URLs + breadcrumb spine.** Copy WebMD's *pattern discipline*, not its drug library. *Us:* for each brand, ensure the full facet set exists (legit, cost, vs, alternatives, reviews) under the vertical hub with breadcrumbs. **Mostly — close per-entity gaps before adding entities.**
4. **Visible reviewed + updated dates and freshness on all price/label pages.** Freshness is a real signal and we can out-fresh the giants because our prices are re-verified and dated. *Us:* surface publish+updated dates (coverage map F10/F26). **Partially — finish it.**
5. **FAQ / question-headed H2s matching real PAA phrasing, with valid FAQ schema.** *Us:* fix non-question FAQ schema (F11) and shape H2s as the questions people actually ask. **Doing, but schema needs cleanup.**
6. **A comparison table as the default module on every comparison/cost page.** Structured, snippet-friendly, citation-friendly. *Us:* reuse price-table/faceoff components site-wide. **Doing — generalise.**
7. **Lean on medical-review E-E-A-T signals (reviewer byline + `reviewedBy` schema).** Cheap, honest, and the differentiator vs provider/aggregator pages that lack it. *Us:* `medical-review-bar.tsx` + consider `MedicalWebPage.reviewedBy`. **Partially.**
8. **Treat AI citation as a first-class target, not a byproduct.** WebMD wins it passively via DR + clean structure; we must win it *actively* via the cleanest, most specific, dated answer — our live advantage on Copilot. *Us:* keep llms.txt, full-HTML-to-crawlers, quick-answer blocks; measure citation share per page (coverage map F07 gap). **Doing on crawlability; measurement still a gap.**

## One-line takeaway
WebMD is DR 92 to our DR 7 and owns the drug-monograph/"side effects" informational layer (strong in weight-loss, weaker in TRT/ED/HRT where Cleveland Clinic/PMC win) — but it is **absent from every comparison, "is it legit", and cost SERP in our verticals**, and that independent price+verdict+provider-comparison layer, answered first and dated, is both our wedge and our best AI-citation play. Copy WebMD's *structural discipline* (entity + facets + answer-first + freshness + schema), not its scale.
