Date: 2026-12-16 · Author: Cleo · Status: ready (REVISED — re-anchored on HubHome) · Next: operator picks the reviewer path, then Sloane (copy) + Felix (schema/metadata)
Request: Build-ready homepage optimization for the LIVE treatmentshub.com apex — POSITIONING + TRUST (E-E-A-T) + SEO, folding in the WebMD learnings. Focused optimization, NOT a redesign: keep the existing look and language.

## Revision note (what changed after Felix's domain diagnosis)
My first draft targeted `src/app/(main)/page.tsx` — **dead code** (unreachable, canonicalises to topweightloss.io). Felix is right. The LIVE apex is:
- `src/proxy.ts` host-routes `treatmentshub.com` and rewrites `/` → `/hub`.
- `src/app/(main)/hub/page.tsx` sets metadata and renders **`<HubHome />`**.
- **`src/components/hub-home.tsx`** is the real homepage component — **all recommendations below target this file** (and `hub/page.tsx` for metadata). The GLP-1 ranking page is a separate page at `/weight-loss`. Canonicals are correct (`https://www.treatmentshub.com`); no domain bug. Windsor GSC/GA4 still Free-plan blocked, so no homepage click data this session.

Good news: the hub already does much of the trust work. This is genuinely a focused optimization, not a rebuild.

## Current state (quoted from the real source)
- **Metadata** (`hub/page.tsx`): title **"Treatments Hub - Compare Online Treatment Providers"**; description "Compare top online providers for weight loss, hair loss, TRT, HRT, online therapy and ED: independent rankings on pricing, medical support and real reviews."; canonical `https://www.treatmentshub.com`; hreflang en-US + x-default; OG set. (Matches what the coordinator saw live.)
- **H1** (hub-home.tsx line 443): **"Compare the Best Health & Wellness Services"** — generic, doesn't convey the wedge.
- **Hero subhead** (445–448): "Independent rankings across weight loss, hair growth, TRT, HRT, online therapy and ED - real published prices and verified customer reviews."
- **Affiliate disclosure**: `<AffiliateNote>` already renders **above the fold** (line 449): "Disclosure: we may earn a commission… never our scores, prices, or medical content." Independence is already stated AF.
- **Medical reviewer line** (`HomeReviewerLine`, lines 343–370; rendered line 450): **already surfaces the physician above the fold** as a staff credential — "Medical reviewer: Dr. B. Dolapihilla, MBBS · How we review" (`HOME_REVIEWER_SLUG = "buddhini-dolapihilla"`, `data-review-status="staff"`). Crucially, it **auto-switches**: `if (getPageReview("/")) return <MedicalReviewBar path="/" compact />`. So Option B (§3) is already live and Option A is already wired — see §3.
- **No visible verified/updated date** is shown to users anywhere on the hub landing. The only date signal is schema `dateModified`, derived honestly from `PRICE_DATA_UPDATED` / `ED_PRICE_DATA_UPDATED` + pinned-guide dates (line 434).
- **Sections in order:** hero (H1, subhead, affiliate note, reviewer line, category bento) → provider shelf (logo marquee, H2 "Compare trusted online providers") → top-rated weight-loss providers (3 mini cards, "From <price>", "See all N providers" → `/weight-loss`) → latest guides (dated, cross-vertical) → methodology (H2 "How Treatments Hub compares providers" → `/weight-loss/how-we-rank`).
- **Schema** (lines 423–438): a single `WebPage` node (`@id`/`url` = treatmentshub.com/, `name` "Compare the Best Health & Wellness Services", honest `dateModified`, `...pageReviewSchema("/")` which returns `{}` while "/" is unreviewed). **No `Organization`, no `WebSite`, no `ItemList`.**

## WebMD learnings, applied here
- WebMD's trust machinery (named reviewer + reviewed/updated date + clear org identity): we already have the named reviewer; we're missing a **visible verified date** and an **Organization entity**. Add both (§2, §4).
- WebMD hub discipline (hub passes authority down a breadcrumb/link spine to a complete facet set): the hub already links down to each vertical + money pages; keep and lightly tighten anchors (§3). The homepage's realistic SEO job at DR 7 vs DR 92 is entity anchor + link distribution + AEO, **not** ranking head terms.

---

## 1. Surface the wedge above the fold (keep the design language)
The AF already carries independence (affiliate note) and the physician (reviewer line). What's diluted is the **verified + dated prices + independent verdicts** wedge — it's buried in a generic H1 and a soft subhead. Three light, no-redesign moves:

**(a) H1 — pick one (lives at line 443; same centered 62px style, similar length):**
- **RECOMMENDED:** "Compare Online Treatment Providers on Verified Prices" (52 chars) — matches the title's entity ("online treatment providers") and leads with the wedge.
- Alt 1 (closest to current cadence): "Compare the Best Online Treatment Providers" (43) — drops the vague "Health & Wellness Services", keeps the rest of the wedge for the trust row.
- Alt 2 (lowest risk): keep the current H1 unchanged and let the new trust row (below) carry the wedge.

**(b) Subhead (lines 445–448) — tighten to name the wedge, same length/tone:**
> "Independent rankings across weight loss, hair growth, TRT, HRT, online therapy and ED — with prices verified on each provider's own site and independent editorial verdicts."
(Replaces "real published prices and verified customer reviews", which is vaguer and leans on "customer reviews" we no longer want to foreground post-Trustpilot.)

**(c) Add a compact trust row** directly under the subhead (between line 448 and the `<AffiliateNote>` at 449), in the EXISTING muted inline style used by the reviewer line — reuse the already-imported `Check` / `ShieldCheck` lucide icons, no new design system. Three items, one line (wraps on mobile):
> ✓ Prices verified on each provider's site · ✓ Independent editorial verdicts · ✓ Medically reviewed content
This is the WebMD trust strip, in our existing visual language, and it states the full wedge in the first screen. Keep it text-muted so it doesn't fight the hero.

## 2. The homepage date — the real field, used honestly
There is **no `PROVIDER_DATA_CHECKED` here** — that constant (Sept 2026) lives only in `sources-methodology.tsx` / `provider-audit.tsx` on other pages. The real, current price-verification field the hub already uses is:
- `PRICE_DATA_UPDATED` (`src/lib/price-index.ts` line 683) = max(`PRICE_INDEX_VERIFIED`, newest logged price change). **`PRICE_INDEX_VERIFIED` is currently `"2026-11-18"`** (line 328).
- `ED_PRICE_DATA_UPDATED` (`src/lib/ed-price-index.ts` line 264), `ED_PRICE_INDEX_VERIFIED = "2026-11-11"`.

**Recommendation:** the trust row's first item should show a *visible* verified date bound to `PRICE_DATA_UPDATED` (already imported in hub-home.tsx, line 11), formatted as a month — e.g. **"Prices verified November 2026"**. 
- Read the constant; never hardcode a date (house rules §1). This is honest and ~1 month old as of today — materially fresher and more accurate than the Sept-2026 `PROVIDER_DATA_CHECKED`, which must NOT be used here.
- Phrase it as a *last-verified* claim ("verified November 2026" / "last verified 18 Nov 2026"), never implying "today".
- If the operator wants it fresher before launch, re-verify the GLP-1 index and bump `PRICE_INDEX_VERIFIED` — the date then updates everywhere automatically. Do not bump the constant without a real re-verification.
- The schema `dateModified` (line 434) is already honest — leave it.

## 3. Doctor review on the homepage — BOTH compliant paths, build-ready
`/` is deliberately NOT in the review log (reviewers.ts, Dec 6 note; house rules §3 forbids a "medically reviewed" stamp without a logged review). The component is already built for both outcomes — the operator just chooses which, and it's a one-line data change, no component rewrite.

**Option A — genuine "Medically reviewed by Dr. B. Dolapihilla, MBBS — <date>" byline (operator is leaning here):**
- Prerequisite: Dr. Dolapihilla actually reviews the hub homepage. No backfill.
- Build step (after the review): add ONE dated entry for `/` to the review log in `src/data/reviewers.ts` — e.g. in the `REVIEWED_LATER` map: `"/": { reviewer: "buddhini-dolapihilla", reviewedAt: "2026-12-<DD>" }` (the real review date).
- Result, automatically, with no change to hub-home.tsx: `getPageReview("/")` becomes truthy, so `HomeReviewerLine` renders `<MedicalReviewBar path="/" compact />` (the real "Medically reviewed by…" byline + date), and the schema's `pageReviewSchema("/")` emits `reviewedBy` (full Dr. Dolapihilla `Person` node) + `lastReviewed`. One source of truth, honest.
- `HOME_REVIEWER_SLUG` is already `buddhini-dolapihilla`, so the names line up.

**Option B — site credential only (already live today, no build needed):**
- Keep `HomeReviewerLine`'s staff line: "Medical reviewer: Dr. B. Dolapihilla, MBBS · How we review" (`data-review-status="staff"`). It names her as the site's medical reviewer **without** claiming she reviewed this page.
- Optional copy tightening to match house wording and add the editorial owner: "Medical reviewer: Dr. B. Dolapihilla, MBBS · Edited by the Treatments Hub Research Team · How we review". (Research Team = Organization author, per house rules §3.)
- Schema stays as-is: `pageReviewSchema("/")` returns `{}` — **no `reviewedBy`/`lastReviewed`**, which is correct and honest under Option B. Do not add a page-level `reviewedBy` by hand.

Either way the physician is surfaced above the fold; the only difference is whether we make a page-level review *claim*, and that's gated on a real review.

## 4. SEO: schema + internal links (focused additions)
**Schema to add to the hub `<script>` block (lines 423–438), alongside the existing WebPage:**
- A standalone **`Organization`** node — `name: "Treatments Hub"`, `url`, `logo`, `description`, `knowsAbout` = our six verticals, and **`sameAs`** = real brand/social profiles only (operator supplies; omit if none — never invent). This gives us a real brand entity (knowledge-panel / entity signal) we currently lack. Emit it as a second `@graph` node or a second script tag.
- Optional: **`WebSite`** node with `potentialAction` SearchAction **only if** an on-site search endpoint exists (Felix to confirm; omit otherwise — a SearchAction pointing nowhere is worse than none).
- Optional: an **`ItemList`** of the three top-rated providers already rendered (mirrors their visible order) for richer comparison signal. Low priority.
- Reviewer in schema: handled entirely by `pageReviewSchema("/")` per the chosen option in §3 — nothing to hand-author.

**Internal links / anchors (mostly already good — light tightening only, no redesign):**
- The category bento already carries keyword-aligned links (`CATEGORY_LINKS`, lines 204–241): weight-loss → Injections `/weight-loss`, Pills & tablets `/weight-loss/weight-loss-pills`, Cheapest GLP-1 `/weight-loss/cheapest-glp1`, Switch from Ozempic `/weight-loss/switch-from-ozempic`; plus hub links to `/ed`, `/trt`, `/hrt`, `/hair-loss`, `/online-therapy` and their reviews/guides. Keep these.
- Methodology link "See how we rank providers" → `/weight-loss/how-we-rank` — keep (strong E-E-A-T anchor).
- Optional tightening (only if Sloane has spare cycles): the weight-loss card's lead anchor "Injections" → `/weight-loss` could read "Compare GLP-1 providers" for a stronger entity/keyword match; and consider surfacing the price tracker (`/weight-loss/glp1-price-changes`, anchor "GLP-1 price tracker") since it's our best linkable/AEO asset. Both are additive, not redesign.
- Weight-loss remains the most prominent cluster (wide bento tile + the only "Top-rated providers" shelf) — correct, matches our authority and demand. Don't dilute it.

## 5. Section order — keep it, it already serves all three goals
The existing order (hero → shelf → top-rated WL → latest guides → methodology) already serves positioning + trust + SEO. The only AF change is inserting the trust row (§1c) and the visible verified date (§2) into the hero, and optionally swapping the reviewer line to a real byline (§3A). No section reordering needed.

## Build checklist for the morning (all honest, no fabricated data)
1. Sloane: H1 (pick §1a), subhead edit (§1b), trust row (§1c) reusing `Check`/`ShieldCheck`, with the verified date bound to `PRICE_DATA_UPDATED` (§2). Keep styling muted/existing.
2. Operator: choose reviewer Option A or B (§3). If A, confirm Dr. Dolapihilla reviews `/` and give the date; Felix adds the one `REVIEW_LOG` line. If B, keep as-is (optional copy tweak).
3. Felix: add the `Organization` schema node (+ optional `WebSite`/`ItemList`) (§4); confirm no SearchAction unless search exists; re-run `seo-audit.mjs` + `deep-seo-audit.mjs`.
4. Operator: before fronting the verified date, confirm `PRICE_INDEX_VERIFIED` (2026-11-18) is acceptable or re-verify + bump. Do not bump without a real check.
5. Nothing here requires touching the dead `src/app/(main)/page.tsx`.
