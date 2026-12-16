Date: 2026-12-16 · Author: Cleo · Status: ready · Next: operator (approve), then Sloane (hero/copy) + Felix (schema/metadata)
Request: Concrete, implementation-ready homepage brief for treatmentshub.com — POSITIONING + TRUST (E-E-A-T) + SEO at once, folding in the WebMD learnings (their trust machinery + hub structure).

## Read this first — a source/live mismatch the operator must resolve
I read the actual source (`src/app/(main)/page.tsx`, `src/lib/config.ts`, `src/data/reviewers.ts`), not the live render. Three facts change how this brief should be implemented:

1. **The homepage in THIS repo is not the generic page the coordinator saw live.** `config.ts` `WEIGHT_LOSS_HERO_TEXT` is **code-authoritative and merged OVER the CMS blob** (comment, line ~546), and it already sets:
   - H1: **"Best GLP-1 Weight Loss Providers of 2027"**
   - H2: "The top online GLP-1 weight loss programs, ranked and verified"
   - Description: "Licensed GLP-1 clinics compared on verified prices - semaglutide from $35/mo and tirzepatide from $65/mo."
   The live apex the coordinator described ("Compare the Best Health & Wellness Services" / "Treatments Hub - Compare Online Treatment Providers") does **not** match this code. 
2. **This repo's homepage canonicalises to `https://www.topweightloss.io`** and `siteName` is `topweightloss.io` (page.tsx lines 23–31, 105–116). But the rest of the repo (reviewers `HUB_ORIGIN`, all `/ed /hrt /trt /hair-loss /online-therapy` paths) is treatmentshub.com. **This is the unfinished domain move** (coverage-map folder 14). So the root homepage still carries the old topweightloss.io weight-loss identity while the live treatmentshub.com apex serves something generic I cannot see in this checkout.
3. **Conclusion / action for operator + Felix:** confirm which codebase/config actually serves the live `treatmentshub.com` apex before anyone edits. Everything below is written for the **treatmentshub.com hub homepage** per the coordinator's goal, and each recommendation names where the value lives so it can be applied to whichever source governs the live apex. **No live homepage numbers are quoted — I could not verify the live render against code.** Windsor GSC/GA4 is also Free-plan blocked, so there is no homepage click/impression data this session.

## WebMD learnings folded in (from 2026-12-16-webmd-seo-analysis.md)
- WebMD's trust machinery = visible medical-reviewer byline + reviewed/updated date + clear org identity. We copy the *mechanism*, honestly.
- WebMD's hub discipline = a hub links down to a fixed, complete facet set with a breadcrumb spine. The homepage is our **top hub**: its SEO job is to pass authority and topical signal **down** to vertical hubs, not to rank head terms (we're DR 7 vs their DR 92 — §3).
- The wedge that beats both WebMD (generic info) and providers (self-interested): **independent + verified dated prices + editorial verdict + medical review.** The homepage must state that wedge in the first screen.

---

## 1. H1 + hero positioning (3 options, wedge-led, honest)
Replace the generic "Best Health & Wellness Services" with a line that leads with what no competitor on our SERPs has: verified, dated prices + independent verdicts. Lives in `config.ts` `WEIGHT_LOSS_HERO_TEXT.h1` (and `config.hero.h1` at runtime).

**Option A — RECOMMENDED (wedge-led, multi-vertical hub):**
> **H1: "Compare Online Treatment Providers on Verified, Dated Prices"**
> H2/subhead: "Independent editorial verdicts and medically reviewed guidance across weight loss, ED, TRT, HRT, hair loss and online therapy — every price checked on the provider's own site."
- Why: leads with the wedge (verified + dated + independent), names the category for entity/topical signal, honest (no medical overclaim in the H1; medical review named in the subhead and trust block).

**Option B — positioning/independence-forward:**
> **H1: "Independent Telehealth Comparisons — Verified Prices, Real Verdicts"**
> H2: "We check each provider's pricing, medical support and policies on their own site, then score them. Weight loss and GLP-1 first."

**Option C — GLP-1-first (use if the apex stays a weight-loss money page per the domain decision):**
> **H1: "Compare GLP-1 & Telehealth Providers on Verified Monthly Prices"**
> H2: "Semaglutide and tirzepatide clinics ranked on verified prices and independent verdicts — plus ED, TRT, HRT and hair loss."
- Note: keeps the existing GLP-1 keyword lever (config comment calls the H1 "the main lever for the GLP-1 query cluster") while adding the hub framing.

Honesty guardrails on all three: do not write "doctor-reviewed" or "physician-reviewed" **sitewide** — the sitewide reviewer (Francheska Capistrano, RMT, MPH) is not a physician. "Medically reviewed" is the honest sitewide claim; "physician-reviewed" is honest **only for weight-loss**, where Dr. B. Dolapihilla, MBBS is the logged lead reviewer. The "$35/mo semaglutide / $65/mo tirzepatide" figures already in the hero description must stay only while they match the verified price index — Atlas/Sloane confirm against `src/lib/price-index.ts` before shipping, or drop them.

## 2. Above-the-fold trust block (E-E-A-T) — WebMD trust machinery, applied
Add a compact trust strip directly under the hero (where `MedicalReviewBar` renders now, page.tsx line 170). Surface exactly these four, all backed by existing data:
1. **Medical reviewer, named + linked.** "Medical content reviewed by Dr. B. Dolapihilla, MBBS" linking to `/reviewers/buddhini-dolapihilla`, with Francheska Capistrano, RMT, MPH as content reviewer linking to `/reviewers/francheska-capistrano`. **Framing matters (house rules §3 + reviewers.ts):** the homepage `/` is deliberately **not** in the review log, so use the **staff/editorial-standard** wording ("Our [weight-loss] content is medically reviewed by…"), **not** a per-page "this page reviewed on <date>" stamp. See §3 schema note — the page currently borrows `/weight-loss`'s review, which should change.
2. **"Prices verified" with the real date.** Use `PROVIDER_DATA_CHECKED` (config.ts) — **currently "September 2026"**, i.e. 3+ months old. Do **not** front a fresher date than that. Recommended: operator re-verifies the headline providers and bumps `PROVIDER_DATA_CHECKED`, then the strip reads "Provider prices verified <month> on each provider's own site." If it is not re-verified, say "last verified September 2026" honestly rather than implying it is current. (No fabricated date — house rules §1.)
3. **Independence + affiliate disclosure.** `disclosureText` already exists in config ("Some providers… may compensate us… does not influence our editorial ratings"). Surface a one-line version above the fold with a link to the full disclosure, and a link to **how we rank** (`/weight-loss/how-we-rank`). This is the independence half of the wedge and a direct E-E-A-T signal.
4. **Methodology link.** "How we compare providers →" to `/weight-loss/how-we-rank` (and a sitewide methodology page if one is created). WebMD-style "how we know this" transparency.

Keep it to one scannable strip (icons + short text); it serves trust and CTR without pushing the comparison table below a second screen.

## 3. SEO structure — the homepage's realistic job for a DR-7 site
**Job, honestly:** (a) brand/entity anchor (who we are, what we cover), (b) topical/entity signal for our six verticals, (c) internal-link distribution of authority down to vertical hubs and money pages. **Not** ranking head informational terms — WebMD/Healthline/Cleveland Clinic own those (see WebMD brief §1). Treat the homepage as the top of the hub tree, link-equity distributor first.

**Internal links the homepage should carry (with anchors), weight-loss first:**
| Target | Anchor (descriptive, keyword-aligned) | Why |
|---|---|---|
| `/weight-loss` | "Compare GLP-1 weight-loss providers" | Lead cluster, our authority + demand |
| `/weight-loss/cheapest-glp1` | "Cheapest semaglutide & tirzepatide prices" | Commercial money page, verified-price wedge |
| `/weight-loss/glp1-price-changes` | "GLP-1 price tracker (updated monthly)" | Our linkable asset; freshness + AEO |
| `/weight-loss/how-we-rank` | "How we rank providers" | E-E-A-T / methodology (WebMD lesson) |
| `/weight-loss/best-weight-loss-injections` | "Best weight-loss injections, compared" | High-intent commercial |
| `/ed` | "Online ED treatment, compared" | Vertical hub |
| `/trt` | "Online TRT clinics, compared" | Vertical hub |
| `/hrt` | "Online HRT for menopause, compared" | Vertical hub |
| `/hair-loss` | "Online hair-loss treatment, compared" | Vertical hub |
| `/online-therapy` | "Online therapy & psychiatry, compared" | Vertical hub |

Rule of thumb: descriptive keyword anchors (not "learn more"), weight-loss links first and most prominent, one clear link per vertical hub so equity spreads without diluting focus. Keep the ranked comparison table and FAQ (already present) — both are strong internal-link and AEO surfaces.

**Recommended meta (lives in page.tsx `metadata` — currently hardcoded to a GLP-1 title + topweightloss.io canonical):**
- Title (≤60): **"Treatments Hub: Compare Providers on Verified Prices"** (52 chars). GLP-1-first variant: "Compare GLP-1 & Telehealth Providers | Treatments Hub" (53).
- Description (≤160): **"Compare telehealth providers for weight loss, ED, TRT, HRT and hair loss. Prices verified on each provider's site. Independent, medically reviewed verdicts."** (~155).
- **Canonical: fix to `https://www.treatmentshub.com`** once the domain decision is confirmed (currently `topweightloss.io` — blocker #2). Update OG url and `isPartOf`/`publisher`/`author` URLs with it.

**Schema — current vs. add (checked in page.tsx):**
- *Already emitted:* `WebPage` (with `about` Thing, `datePublished`/`dateModified` from `CONTENT_LAST_UPDATED`), `ItemList` of ranked providers, `FAQPage`, thin `Organization` as `author` and `publisher`, `WebSite` (thin, via `isPartOf`), and `pageReviewSchema("/weight-loss")` → `reviewedBy` + `lastReviewed`.
- *Add:* a proper standalone **`Organization`** node — `name`, `url`, `logo`, `description`, and **`sameAs`** (real social/brand profiles only), so we have a real brand entity (knowledge-panel / entity signal). Add **`WebSite` with `potentialAction` SearchAction** if an on-site search exists (sitelinks search box); omit if there is no search. Consider `Organization.knowsAbout` listing the six verticals for topical signal.
- *Fix (honesty):* the homepage currently emits **`/weight-loss`'s `reviewedBy` + `lastReviewed` on the homepage URL**, but `/` was deliberately dropped from the review log (reviewers.ts, Dec 6 note). Emitting a `lastReviewed` for a page that was not reviewed is the kind of claim house rules §1/§3 forbid. **Either** log a real `/` review (then the stamp is honest) **or** remove the page-level `reviewedBy`/`lastReviewed` from the homepage and express medical oversight through the `Organization`/reviewer links instead (staff framing). Recommend the latter unless a genuine homepage review is done.
- All monetary/claim dates in schema must come from real fields (`updatedAt`, `PROVIDER_DATA_CHECKED`), never `new Date()`.

## 4. Recommended section order (positioning + trust + SEO in one scroll)
1. **Hero** — new H1 + subhead (§1). Positioning wedge stated in the first line.
2. **Trust strip** (§2) — reviewer (named/linked), prices-verified date, independence + disclosure link, "how we compare" link. Immediately validates the hero claim.
3. **Ranked provider comparison** (existing `ComparisonCard` list) — the proof of the wedge; keep the `#1`/badge, score, verified-price highlights. This is the money + AEO block.
4. **"How we compare / our methodology"** short block → link to `/weight-loss/how-we-rank`. (WebMD "how we know this" transparency; reinforces independence.)
5. **Explore by need — vertical hub links** (§3 table), weight-loss first. The hub's link-distribution job.
6. **Editorial content** (existing `EditorialContent`) — topical body copy for entity signal.
7. **FAQ** (existing `FaqAccordion` + `FAQPage` schema) — AEO/snippet surface; ensure questions are real questions.
8. Footer with full affiliate disclosure, reviewer/about links, sitemap.

Above the fold = 1 + 2 (+ the #1 provider card peeking). That order serves positioning (hero), trust (strip), and SEO (links + schema) together, which is the operator's goal.

## Realistic-for-our-scale notes
- The homepage will not rank for "semaglutide side effects" or head terms; don't optimise it for those. Its wins are brand/entity search, AEO/Copilot citations (our live strength), and funnelling equity to the vertical money pages. Measure it by assisted internal navigation and citation, not head-term rank.
- Biggest single lever here is honesty-as-differentiation: the dated "prices verified" line + named medical reviewer + independence disclosure is exactly what providers' own pages and WebMD's generic pages lack, and it is cheap for us to show because we already hold the data.
- **Blockers to clear before build:** (1) confirm which source serves the live treatmentshub.com apex; (2) fix the topweightloss.io canonical/domain; (3) re-verify + bump `PROVIDER_DATA_CHECKED` or label it "last verified September 2026"; (4) decide the homepage review-schema honesty fix. None require fabricated data; all are operator/Felix confirmations.
