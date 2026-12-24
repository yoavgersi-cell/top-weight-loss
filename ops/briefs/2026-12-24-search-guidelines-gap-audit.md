# Search-engine guidelines gap audit — treatmentshub.com

Date: 2026-12-24 · Author: Cleo · Status: ready · Next: Felix (technical gaps), Sloane/Cleo (content gaps)
Request: Operator — audit what we are NOT implementing against the *current* official Google and Bing guidelines, with uniqueness/originality treated as a first-class dimension. Report only; no site edits.

## Tooling state this session (per house rules)
- **Ahrefs**: Free plan, 0 workspace units — only `public-domain-rating-*` answers for arbitrary domains. No keyword/backlink/indexing data pulled. "Ahrefs: free plan, no data."
- **Keyword Tool**: guest, 92/120 daily remaining — not needed for a guidelines audit; no calls spent.
- **GSC / Bing Webmaster / GA4 / Copilot citation export**: **NOT connected this session.** Every "needs verification" tag below marks something only *their* report cards can confirm. See "Honest limits" at the end — connecting GSC + Bing Webmaster is what turns this from a guideline-based audit into one measured against our actual indexing, CWV and manual-action reports.
- Evidence below is from the repo (checked, not guessed) plus the live `robots.txt` (fetched and confirmed to match the repo). Other live/production claims are repo-verified and flagged where live confirmation is still owed.
- **Doc-access limit:** `developers.google.com` and `searchenginejournal.com` did **not resolve** in this session's network. Guideline text and dates below were confirmed via web search against Google/Microsoft primary posts and reputable secondary trackers, not by fetching the canonical pages directly. Re-confirm the exact "last updated" strings once those hosts are allowed. Treat the dates as "best confirmed 2026-12-24."

---

# STEP 1 — Current official guidelines (with dates + what changed in 2025–2026)

| Guideline doc | Current status / last confirmed | What changed recently (2025–2026) |
|---|---|---|
| **Google Search Essentials** (ex "Webmaster Guidelines") — technical requirements, spam policies, key best practices | Living page; three-part structure stable | Structure unchanged; the spam-policy section is where the movement is (below). |
| **Google SEO Starter Guide** (`/fundamentals/seo-starter-guide`) | Living | Still the baseline: crawlable, unique titles/descriptions, logical links, helpful content, "make it fast on mobile." |
| **Creating helpful, reliable, people-first content** + E-E-A-T + "Who/How/Why" + self-assessment questions | Living | Helpful Content *System* folded into core ranking at the **March 2024 core update** — "helpfulness" is now a core signal, not a separate filter. E-E-A-T is **not a direct ranking factor**; Google uses a mix of signals to identify it, and **Trust is the most important** of the E-E-A-T pillars. |
| **Google spam policies** | Living; material changes 2024–2025 | **Three policies added March 2024:** scaled content abuse, expired-domain abuse, site reputation abuse. **Scaled content abuse** explicitly applies "regardless of whether automation, humans, or a combination" produced the pages — i.e. AI is not the test, *scale + low value for ranking* is. **Site reputation abuse** wording tightened **Nov 19 2024** and again **Jan 21 2025**. |
| **Google AI-generated-content stance** | "AI content" guidance folded into helpful-content + spam | Position unchanged and reaffirmed: content is judged by quality/helpfulness, **not by how it was produced**; using automation primarily to manipulate ranking = scaled content abuse. Reward is people-first, "not made for search engines." |
| **Google structured-data general guidelines** + our types (Article, FAQPage, Product/Offer, Organization, BreadcrumbList, Dataset, Person/ProfilePage) | Living | **FAQ rich results fully deprecated:** restricted to authoritative gov/health sites in Aug 2023, then wound down entirely in 2026 (FAQ search appearance + rich-results report + Rich Results Test support removed ~June 2026; Search Console API support removed ~Aug 2026). FAQPage markup is still valid markup but **earns no Google rich result for anyone now.** Self-serving **review snippets** (Review/aggregateRating about your own Org/LocalBusiness) remain unshown since 2019; a **July 2026** addition bars fake/undisclosed incentivized reviews from markup. |
| **Google title-link + snippet / meta-description best practices** | Living | Unchanged in substance: unique, descriptive, not boilerplate; Google may rewrite titles/descriptions; one `<title>`, concise descriptions. |
| **Bing Webmaster Guidelines** + AI-content + IndexNow | **Rewritten 2025–2026** | Guidelines **rewritten to cover Copilot/AI answers**, now naming **GEO (Generative Engine Optimization)** and grounding/reference eligibility; **AI-abuse definitions expanded** (and the old "automatically generated content" section softened toward quality-based judgement). **IndexNow positioned as the primary real-time submission method** (Nov 2025). Bing rewards: cite sources, include data/examples, keep content current, clean canonicals. **AI Performance report in Bing Webmaster Tools — public preview Feb 2026.** |
| **Core Web Vitals thresholds** | Stable | "Good" at p75: **LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.** **INP replaced FID in March 2024.** |

---

# STEP 2 — Our implementation vs each area

Legend: ✅ implemented · ⚠️ partial · ❌ gap

### 1. Crawlability & indexing
- **robots.txt** — *Requires:* don't block what you want crawled; declare sitemaps. *We do:* `Allow: /`, `Disallow: /admin`, `Disallow: /api/`, host-aware `Sitemap:` line, plus a `Content-Signal: search=yes, ai-input=yes, ai-train=no` line; AI crawlers (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, bingbot) explicitly served full HTML and checked by `seo-audit.mjs`. Live file fetched and matches repo. **Verdict: ✅**
- **Sitemaps** — *Requires:* list only indexable pages; honest lastmod. *We do:* sitemap *index* → one file per vertical; noindexed/aliased/redirected records dropped; `<lastmod>` emitted only from a real content date, never a shared floor or a future date. **Verdict: ✅**
- **Canonical / two-host** — *Requires:* one canonical per page. *We do:* self-referential canonicals (audited equal to the sitemap URL); legacy `topweightloss.io` 301s one hop to the hub; apex→www 301/308; cross-vertical copies of shared pages 301; battle reverse-pairs 308. **Verdict: ✅**
- **noindex of thin pages** — *We do:* 4 thin WL reviews + 48 dead TRT/hair/ED battle pairs + 3-way comparisons served `noindex,follow` and dropped from sitemap. **Verdict: ✅ (mechanics)**
- **The ~287 "Discovered/Crawled — not indexed" backlog** (Nov 30 diagnosis: ~283 Discovered + ~10 Crawled-not-indexed) — *This is Google saying "seen, not worth indexing yet"* — usually a **quality/authority + crawl-efficiency** signal. Partially addressed by the Phase-1 noindex sweep, but the backlog itself can't be seen or attributed without GSC. **Verdict: ⚠️ — needs verification (GSC Page indexing report).**
- **IndexNow / Bing submission** — *We do:* IndexNow on deploy + daily cron, newest-changed URLs only, key file served publicly. Covers Bing/Copilot. Note: **Google does not consume IndexNow**, so Google discovery still rests on sitemaps + crawl — correct, not a gap, but it means the TTFB issue below bites Google discovery directly. **Verdict: ✅ (Bing side)**

### 2. Structured data
- Types emitted: Article, BreadcrumbList, Organization, WebSite, Product+Offer (with MerchantReturnPolicy + OfferShippingDetails), Dataset+DataDownload, Person/ProfilePage, MedicalWebPage, ItemList, WebApplication, VideoObject, FAQPage. Validity gated by `schema-check.mjs` in CI (required-field gaps *fail* the build).
- **Article** — ⚠️ one baselined gap: `datePublished` missing on **16 provider reviews** (held pending a dateModified-vs-first-publish decision). Maps to Article required fields. **Verdict: ⚠️**
- **FAQPage (~29 pages)** — code already gates it to genuinely question-shaped headings (≥2 real questions) and avoids marking narrative headings — good discipline. **But Google fully deprecated FAQ rich results in 2026**, so this markup now yields **zero Google SERP benefit**; its only remaining value is AI-answer grounding and page semantics. **Verdict: ⚠️ — not a defect, but recalibrate expectations; ensure it never trips a structured-data warning and don't invest in it as a CTR lever.**
- **Self-serving reviews** — review pages **intentionally do NOT** emit Review/aggregateRating; the Product carousel emits Product+Offer with **no** rating markup. Exactly matches Google's self-serving-review policy and the July-2026 incentivized-review rule. **Verdict: ✅ (correctly abstained)**
- **Product/Offer** — ✅ carries price, currency, return policy, shipping (merchant-listing recommended fields). By design no review stars (see above).
- **Dataset/DataDownload** — on the 4 original-data pages (GLP-1 price index, price-change log, weight-loss statistics, ED cost index). Strong, correct use. **Verdict: ✅**
- **Person/ProfilePage** — reviewers emit a full Person node (credentials, `alumniOf`, `knowsAbout`, `sameAs`), reused by `@id` on every page that names them, `reviewedBy` only where a real review is logged. **Verdict: ✅**

### 3. Helpful / original / people-first + E-E-A-T  (UNIQUENESS — first-class)
- **Originality / "information gain"** — *This is our strongest area.* Proprietary, dated, historical **price index + change log**, first-hand dated provider reads (`/verification/` screenshots), original calculations (true-cost month-1-vs-year-one), Dataset markup, CSV/RSS feeds. This clears Google's originality/"does it add value beyond other results" bar on the data pages and gives journalists/clinicians a real reason to cite us. **Verdict: ✅✅**
- **"Who"** — author is the Organization "Treatments Hub Research Team" (by house rule, not a Person); medical-reviewer Person bylines only where a review was logged; About + medical-review-policy + reviewer profiles are present and plain. Satisfies "Who" at org level. **Verdict: ✅**
- **"How" / "Why"** — how-we-rank (6 weighted factors), how-we-verify-prices, editorial-standards, affiliate-disclosure. Process transparency is genuinely good. **Verdict: ✅**
- **Experience (first-hand) at scale** — the data pages have it; the **expert-contributor network is empty** (`CONTRIBUTORS = []`) even though `/contribute` is live and `/contributors/[slug]` scaffolding exists. The single biggest *untapped* E-E-A-T/originality lever (named human expertise + quotable commentary). **Verdict: ⚠️ gap (unused lever).**
- **Thin / templated exposure** — the programmatic **battle (x-vs-y) pages** and some **"best X alternatives" / "<brand> cost"** articles are where we are most "templated." The original-value bar + Phase-1 noindex of 48 dead pairs are the right defenses, but the remaining comparison/battle inventory must each carry a first-hand data edge or be consolidated. **Verdict: ⚠️** (see Spam-policy exposure).

### 4. Titles & meta descriptions
- Inner pages drop the `| Treatments Hub` suffix (kept titles under ~60 and off SERP truncation); homepage keeps the brand; per-article CTR overrides; "Is <brand> Legit or a Scam?" pattern retained; audit flags `>70` title / `>200` description and duplicate titles. Site name consistent across `<title>` suffix, og:site_name, WebSite schema. **Verdict: ✅ (pass in flight is well-aligned).** Minor ⚠️: the audit enforces only the *upper* bounds — it does not enforce the 120–160 description floor from our own rules, so some descriptions may run short. Low impact.

### 5. Page experience / Core Web Vitals / mobile / HTTPS
- **HTTPS** ✅. **Mobile** ✅ (responsive; workflow verifies 390px + 1440px). 
- **CWV / speed** — Known, documented problem: **every page served uncached, TTFB 1–2s** (coverage map F7/F14, "held for an architecture decision"); `llms.txt` was already moved to static ISR precisely because its ~2.3s dynamic render timed out PageSpeed's agentic check. No field (CrUX) data in hand. Slow TTFB both hurts the LCP budget and throttles Google's crawl of the not-indexed backlog. **Verdict: ⚠️→❌ — real implementation gap; INP/LCP/CLS field status needs verification (CrUX / GSC CWV report).**

### 6. Duplicate content & canonicalization
- Two-host migration handled (legacy 301s, apex→www, self-canonical hub); battle reverse-pairs 308; three-way + thin pages noindex; shared legal/about pages 301 from non-weight-loss prefixes. Audit actively fails on a canonical mismatch or a sitemap URL that redirects. **Verdict: ✅**

### 7. Spam-policy exposure (honest read)
- **Affiliate mechanics** — all affiliate outbound via `ProviderCta` with `rel="sponsored nofollow"`. ✅ compliant.
- **Thin affiliate pages** — *Requires:* affiliate pages add original value, not just CTAs + manufacturer copy. Our provider/review pages carry first-hand dated prices, refund/cancellation terms read first-hand, Reddit/Facebook community material and our editorial verdict — so they clear the bar **today**. Risk sits with any page that is mostly CTA + templated boilerplate. **Verdict: ⚠️ (defensible, discipline-dependent).**
- **Scaled content abuse** — *Requires:* not producing many pages primarily to rank. Closest exposure is the **programmatic battle-page model** + multi-vertical article volume (54 WL articles + battles across 6 verticals). Mitigations in place: 1–2 articles/week total cap, the value-bar gate, Phase-1 noindex of 48 dead pairs, demand-gated new pairs. **Verdict: ⚠️ — on the right side of the line, but only because of active discipline; the battle/comparison proliferation is the thing to keep pruning.**
- **Doorway pages** — retired pairs pruned from sitemap; watch overlap between "alternatives" articles and battle pages. **Verdict: ✅ (watch).**
- **Site reputation abuse** — no third-party-hosted content on our domain. **Verdict: ✅ N/A.**
- **Expired-domain abuse** — N/A. **Verdict: ✅ N/A.**

### 8. AI-generated-content stance (vs what Google/Bing reward)
- Facts/prices kept as on-page text (not locked in images); Content-Signal allows AI input, forbids training; `llms.txt` curated index; 15 AI crawler UAs served full HTML; sources cited and dated; freshness driven by real content dates. This matches both Google's people-first bar and Bing's new GEO guidance (cite sources, include data, stay current). The only AI-adjacent *risk* is "scaled," addressed in §7, not "AI" per se. **Verdict: ✅**

---

# STEP 3 — Prioritized gap list (impact × effort)

### ►► #1 — most important: uncached rendering / TTFB 1–2s (Core Web Vitals + crawl efficiency)
- **Guideline:** Google page experience / Core Web Vitals + Starter Guide "make it fast on mobile"; also the likeliest lever behind the ~287 discovered-not-indexed backlog (slow + young domain ⇒ Google defers indexing).
- **Gap:** no caching/edge strategy on content routes; LCP/INP/CLS field status unknown.
- **Fix:** make the held architecture decision — edge-cache / ISR the content routes the way `llms.txt` was already fixed; then pull the CrUX/CWV report to confirm. **Impact: high (every URL + crawl budget). Effort: high.** → **Felix** (+ operator decision).
- *Needs verification* — can't confirm it's actually failing CWV without field data.

### Technical fixes → route to Felix
2. **Article `datePublished` missing on 16 provider reviews** — structured-data required field. Decide the dateModified/first-publish policy in `review-publish-dates.ts` and clear the schema baseline. *Impact: med (rich-result eligibility). Effort: low.*
3. **FAQPage markup now earns no Google rich result (2026 deprecation)** — not a defect, a recalibration: keep it only for AI grounding, confirm it raises no Search Console structured-data warning, and stop treating it as a CTR lever. *Impact: low. Effort: low (decision).*
4. **Tools lack full SoftwareApplication/WebApplication coverage + landing copy/schema** (only 3 WebApplication nodes; calculators/trackers are linkable assets). *Impact: low–med. Effort: med.*
5. **hreflang/x-default on homepage only; single en-US** — fine while single-locale; revisit only if a UK vertical opens. *Impact: low. Effort: low. (near-N/A)*

### Content / strategy → Cleo + Sloane
A. **Keep pruning/strengthening the templated breadth (battle + "alternatives"/"cost" pages).** Guideline: scaled-content abuse + helpful content + thin affiliate. Every comparison/battle page must carry a verifiable first-hand edge (dated price, counted complaint, a calculation) or be consolidated/noindexed; freeze new battle pairs that lack demand *and* a data edge. *Impact: high (site-quality signal + the not-indexed backlog). Effort: med, ongoing.*
B. **Activate the expert-contributor network (`CONTRIBUTORS` is empty).** Guideline: E-E-A-T experience/"Who." Recruit 1–2 verified experts (physician/dietitian/pharmacist) for original, attributed commentary on the data pages — adds first-hand expertise and a citation surface no competitor has. *Impact: high (long-term authority). Effort: med.*
C. **Add visible "how we tested / first-hand" notes on the data pages** to push the Experience signal beyond org-level "Who." *Impact: med. Effort: low.*
D. **Enforce the 120–160 description floor** in the title/description pass (audit only catches the upper bound today). *Impact: low–med CTR. Effort: low.*

---

## Honest limits — what GSC + Bing Webmaster data would turn from "guideline-based" to "measured"
Without GSC/Bing/GA4/CrUX connected this session I cannot see our actual report cards. Connecting **Google Search Console + Bing Webmaster Tools** is the single highest-leverage thing the operator can do to make this audit measured rather than guideline-based. Specifically, their data is needed to confirm:
- **The ~287 discovered/crawled-not-indexed backlog** — which exact URLs, and whether the cause is quality, crawl budget or speed (drives gaps #1 and A). *needs verification*
- **Core Web Vitals field report cards** (CrUX in GSC + Bing) — confirm or kill the TTFB/CWV concern in gap #1. *needs verification*
- **Manual Actions report** (only the operator can see it) — confirm "clean," especially given the scaled-content/affiliate exposure in §7. *needs verification*
- **Bing AI Performance report** (public preview since Feb 2026) + a Copilot citation export — to score our GEO/AI-citation share, which coverage-map folder 07 still lists as unmeasured.
- **Which pages actually earn impressions** — to prioritise *strengthen vs consolidate* on the templated breadth rather than guessing.
- **FAQ deprecation impact** — expected to be ~zero (we earned no FAQ rich results), but GSC's enhancement report would confirm it's gone cleanly.

Re-run against the canonical Google/Microsoft docs once `developers.google.com` and the SEO trade hosts are allowed in the session network, to lock the exact "last updated" dates.
