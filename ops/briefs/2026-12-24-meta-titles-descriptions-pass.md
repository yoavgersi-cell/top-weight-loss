Date: 2026-12-24 · Author: Cleo · Status: ready · Next: Sloane (apply rewrites in batched PRs; Atlas only where a new on-page block is flagged)
Request: Meta title + description optimization pass to lift CTR/exposure on EXISTING pages (no new pages, no new data asset). Prioritize under-exposed non-weight-loss verticals + money pages + default templates. Report only — Cleo does not edit the site.

## Tooling / data state (house-rule header)
- Ahrefs: **Free plan** (workspace units limit 0, read 2026-12-24). No keyword volume, difficulty or SERP data available this session. Treated as "Ahrefs: free plan, no data".
- Keyword Tool (guest): used to confirm phrasing only (strings, no volume claims). Quota fine (18/120 daily at start). Cached volumes seen: "betterhelp" 165k, "how much does betterhelp cost" 3.6k, "is betterhelp free" 1.3k, "keeps hair" 6.6k — reported as "Keyword Tool, cached" and used only to confirm intent, not to size pages.
- **GSC / Bing: NOT CONNECTED.** This is the binding limit for this task. The ideal targeting (high impressions, low CTR, position 4-15) is impossible without it. Everything below is prioritized by **page commercial value + rule/pattern violations**, not by measured impressions. See "What GSC would change" at the end — an operator-exported GSC Pages+Queries CSV (last 3 months, both properties) is the single highest-value input before shipping the per-page rewrites.

## Converting patterns applied (from seo-briefing §5, verified against the live code)
1. "Is X Legit / a Scam?" — only where the page actually renders a legitimacy verdict (REVIEW_LEGIT / REVIEW_LEGIT_TRT). Keyword Tool confirms the intent is everywhere: "is hone testosterone legit", "is rex md legit", "is betterhelp a scam".
2. A real verified number beats adjectives ($35/mo, $49/mo) — only from the price index, with the date it was read.
3. Year for anything price/label dependent.
4. Length: title ~50-60, description ~150-160; description answers the question then names the proof.
- **Hard rule carried through every proposal below:** no invented number or rating; no Trustpilot; no "#1"/"best" we can't substantiate; compounded = not FDA-approved; no claim the page doesn't deliver. Where a provider publishes no verified price (all of TRT today = PRICING_TBD), the proposals carry NO dollar figure — they use the pattern without the number, per the existing `marek` precedent in the code.

---

# (A) TEMPLATE FIXES — highest leverage (one change lifts many pages)

### A1. Default review DESCRIPTION — biggest single lever
- **File:** `src/components/pages/review-page.tsx`, `reviewMetadata()` → `pageDescription = fillPrices(override?.description ?? review.shortSummary, prices)`.
- **Current:** every review WITHOUT an override falls back to `review.shortSummary` — a flat declarative sentence with no question, no hook, no proof line. This is the default for the **majority of TRT, HRT, ED, hair-loss and online-therapy review pages** (the override map is almost all weight-loss + a handful of ported pages). Example live default (TRT/Hone): "A recognizable men's telehealth brand offering testosterone replacement therapy - injectable cypionate - after online labs and a provider review."
- **Proposed default pattern (no invented numbers, pulls only existing fields):**
  `Is {name} legit and worth it? Our independent {category} review: treatments, pricing, pros, cons and the bottom line.`
  e.g. Hone → "Is Hone Health legit and worth it? Our independent TRT review: treatments, pricing, pros, cons and the bottom line." (116 chars)
- **Why:** answers the dominant query ("is X legit", "cost", "worth it") and names the proof, on every non-overridden review at once. Rule-safe: no number, no legit *assertion* in the meta (it poses the question the page answers). Keep `{prices}` token support so weight-loss keeps injecting catalog prices.

### A2. Default review TITLE — add the legit hook where the page delivers it
- **File:** same function, `reviewTitleCandidates`. Current default: `{Provider}{vertical} Review 2026: Cost, Results & Is It Worth It?`
- **Proposed:** when a review has a legitimacy verdict block (`REVIEW_LEGIT` / `REVIEW_LEGIT_TRT` present for the slug), use a legit-led candidate list instead, stepping down to stay ≤60:
  1. `{Provider}{vq}Review 2026: Is It Legit? Cost & Verdict`
  2. `{Provider}{vq}Review 2026: Is It Legit? & Verdict`
  3. (fallback) current pattern.
  e.g. "Hone Health Review 2026: Is It Legit? Cost & Verdict" (52).
- **Why:** "Is It Legit?" is the top converting hook here and matches searcher phrasing across every vertical — but only fires where the page renders the verdict, so it never over-promises. Pages with no verdict block keep the current (honest) "Is It Worth It?" title.
- **Caveat for Sloane:** for verticals with no published price (TRT = PRICING_TBD today), the candidate that keeps the word "Cost" is acceptable as a *topic* word only because the page has a pricing section that points to the provider's site; it must NOT become a dollar figure. If that feels too strong, use candidate #2 ("Is It Legit? & Verdict").

### A3. Vertical HUB meta descriptions — ED, hair-loss, online-therapy are MISSING theirs
- **File:** `src/app/(main)/[battleSlug]/page.tsx`, `VERTICAL_META_DESCRIPTION` map (currently only weight-loss, hrt, trt, hearing-aids).
- **Current:** ED / hair-loss / online-therapy hubs fall back to `vConfig.hero.description` — fine-ish length but no year, no number, and online-therapy's hero bakes the "988" crisis line into the snippet (eats the snippet, buries the value prop).
- **Proposed additions (≤160, grounded in each hero's own scope):**
  - `ed`: "Compare the best online ED treatment providers of 2026 on treatment, price and support — generic sildenafil from $22/mo to compounded multi-ingredient options." (Hims $22/mo generic sildenafil verified in ED price index, read 2026-11-11.)
  - `hair-loss`: "Compare 2026's best online hair-loss providers — finasteride, minoxidil, dutasteride and doctor-led regrowth — on treatments, medical support and real value."
  - `online-therapy`: "Compare 2026's best online therapy and psychiatry platforms on cost, insurance, medication and session formats, so you can pick the right one. Crisis? Call 988."
- **Why:** gives the three under-exposed hubs a snippet that won't truncate mid-claim and leads with the commercial angle; keeps the 988 line but at the end where it won't swallow the snippet.

### A4. (note, not a one-line fix) Default ARTICLE + default BATTLE meta
- Article default = the seed's own `article.title`/`article.description` (no enforced year/pattern); battle default description = `battle.description`. There is no single template string to flip for these — they are per-record. Lever = expand the `ARTICLE_SEO_OVERRIDES` / `BATTLE_SEO_OVERRIDES` maps (both are weight-loss-only today). Non-WL articles/battles get zero override treatment. Lower ROI per edit than A1-A3; address per-page as capacity allows. Flagged so it's not silently skipped.

---

# (B) HIGH-VALUE PER-PAGE REWRITES (ranked by expected impact)

### B1. ED hub — `/ed` · file `[battleSlug]/page.tsx` (title = hero.h1 in `src/lib/seeds/ed.ts`)
- Current title: "Best Erectile Dysfunction (ED) Treatments Online 2026" (53). Current desc: hero fallback (see A3).
- Proposed title: "Best ED Treatment Online 2026: Pills & Cost Compared" (52) — leads with the shorter head term people type, adds the cost hook.
- Proposed desc: see A3 (`ed`).
- Why: adds a price/benefit hook + shorter head term; fixes the missing dedicated snippet. Highest-value under-exposed hub (commercial intent).

### B2. online-therapy hub — `/online-therapy`
- Current title: "Best Online Therapy Platforms of 2026" (37). Current desc: hero fallback with 988 line up front.
- Proposed title: "Best Online Therapy & Psychiatry 2026: Cost & Insurance" (55).
- Proposed desc: see A3 (`online-therapy`).
- Why: "cost" + "insurance" are the dominant modifiers (Keyword Tool: "how much does betterhelp cost" 3.6k cached, "does betterhelp take insurance"). Current title wastes the second half of the pixel budget.

### B3. hair-loss hub — `/hair-loss`
- Current title: "Best Hair Loss Treatments & Providers of 2026" (45). Current desc: hero fallback.
- Proposed desc: see A3 (`hair-loss`). Title is acceptable; optional tighten to "Best Hair Loss Treatments 2026: Finasteride, Minoxidil & More" (59) to surface the drug terms searchers type.
- Why: adds the dedicated snippet it lacks; drug-name terms in the title catch the ingredient queries.

### B4. Weight-loss money pages (is-X-legit, best-X, cheapest, reviews) — mostly ALREADY optimized
- `cheapest-glp1`, `ozempic-alternatives`, `switch-from-ozempic`, `glp1-provider-comparison`, `weight-loss-pills`, `retatrutide-weight-loss`: current titles/descriptions already follow the pattern (year, verified $35/$65, question hooks). **No rewrite recommended on pattern grounds** — these are the pages where GSC would most change the call (a low-CTR number here is worth more than a guess). Flag for GSC confirmation; do not touch blind.
- One consistency nit: `ozempic-alternatives` and `weight-loss-pills` say **2027** while `cheapest-glp1`/`glp1-provider-comparison` say **2026**. Pick one year site-wide before the next crawl so the SERP doesn't show mixed years across sibling money pages. (Editorial call for Felix/operator — not a number I can set.)

### B5. ED money/tracker pages — already solid
- `/ed/ed-cost-index` ("Erectile Dysfunction (ED) Treatment Cost Index 2026") and `/ed/ed-price-changes` ("ED Price Tracker (2026): Sildenafil, Tadalafil & Compounded") are well-formed. Leave as-is; GSC-confirm.

---

# (C) REVIEW-OVERRIDE EXPANSIONS — expand `REVIEW_SEO_OVERRIDES` to under-exposed providers
Mechanics reminder for Sloane: adding a key to `REVIEW_SEO_OVERRIDES` is NOT enough for non-weight-loss slugs — the slug must also be added to the vertical's allow-set in `reviewMetadata()` (`TRT_OVERRIDE_SLUGS`, `ED_OVERRIDE_SLUGS`, etc.). Today those sets are: TRT {marek}, ED {quad, rexmd}, HRT {winona, gala, midi}, hair-loss {oak}.

### C1. TRT — six providers that render an on-page "Yes, X is legit" verdict (REVIEW_LEGIT_TRT) but have NO override. Highest-value expansion.
No verified prices exist for TRT (PRICING_TBD) → **no dollar figures**, per the `marek` precedent. The legit verdict IS on the page, so "Is It Legit?" is honest here.
Add to `REVIEW_SEO_OVERRIDES` AND to `TRT_OVERRIDE_SLUGS`:

- **hone** — `/trt/reviews/hone` (Hone Health)
  - Current (default): "Hone Health Review 2026: Cost, Results & Is It Worth It?" / shortSummary.
  - Proposed title: "Is Hone Health Legit? TRT Labs, Reviews & Verdict (2026)" (55)
  - Proposed desc: "Is Hone Health legit? It requires bloodwork and a licensed-clinician review before any TRT prescription, with ongoing monitoring. Pros, cons and our verdict." (157)
  - Why: fires "is hone testosterone legit / reviews" intent (Keyword Tool confirmed); verdict + signals are on the page.
- **tmates** — `/trt/reviews/tmates` (TMates)
  - Proposed title: "Is TMates Legit? TRT Cost, Labs & Review (2026)" (47)
  - Proposed desc: "Is TMates legit? A TRT-focused membership built on lab testing, a licensed-clinician review and ongoing monitoring. What it covers, pros, cons and the verdict." (158)
- **maleexcel** — `/trt/reviews/maleexcel` (Male Excel)
  - Proposed title: "Is Male Excel Legit? TRT Labs, Reviews & Verdict 2026" (53)
  - Proposed desc: "Is Male Excel legit? At-home labs and a licensed-clinician review before prescribing, with unlimited provider follow-ups. Treatments, pros, cons and our verdict." (159)
- **taurus** — `/trt/reviews/taurus` (Taurus Meds)
  - Proposed title: "Is Taurus Meds Legit? Online TRT Reviewed (2026)" (48)
  - Proposed desc: "Is Taurus Meds legit? Lab-based diagnosis and a licensed-clinician review before any TRT prescription. Treatments, pros, cons and our verdict — confirm pricing on its site." → trim to ≤160: "Is Taurus Meds legit? Lab-based diagnosis and a licensed-clinician review before TRT. Treatments, pros, cons and our verdict." (123)
- **fridays** — `/trt/reviews/fridays` (Fridays) — NOTE: `fridays` is a SHARED_REVIEW_PROVIDER (TRT + weight-loss), so its title already carries the vertical qualifier. Keep "TRT" in the override.
  - Proposed title: "Is Fridays Legit? Men's TRT Reviewed (2026)" (43)
  - Proposed desc: "Is Fridays legit for TRT? Lab-based diagnosis and a licensed-clinician review before prescribing, delivered discreetly. Treatments, pros, cons and our verdict." (156)
- **dudemeds** — `/trt/reviews/dudemeds` (DudeMeds) — SHARED (TRT + ED); keep "TRT" to differentiate from the ED page.
  - Proposed title: "Is DudeMeds Legit? Value TRT Reviewed (2026)" (44)
  - Proposed desc: "Is DudeMeds legit? Even at a lower price it runs required labs and a licensed-clinician review before TRT. Treatments, pros, cons and our verdict." (145)

### C2. TRT — providers WITHOUT a verdict block (maximus, petermd, fountain, medvi-quad): do NOT ship a legit title yet.
Use the review-seeker pattern, or have Atlas add a grounded REVIEW_LEGIT_TRT block first (then they qualify for C1 treatment). Interim title e.g. maximus: "Maximus TRT Review 2026: Oral Options, Labs & Verdict" (52). Flag: legit angle blocked until the on-page verdict exists.

### C3. ED — no provider currently renders a legit verdict block (REVIEW_LEGIT has no ED keys; ED only reads quad/rexmd). So use the **reviews / cost / complaints** pattern, which the pages DO deliver, not "Is It Legit?" unless Atlas adds a block.
Add to `REVIEW_SEO_OVERRIDES` + `ED_OVERRIDE_SLUGS`:
- **hims** (ED) — `/ed/reviews/hims` (Hims; SHARED → keeps "ED Treatment" qualifier)
  - Proposed title: "Hims ED Review 2026: $22 Sildenafil, Pills & Verdict" (52) — $22/mo generic sildenafil verified in ED price index (read 2026-11-11).
  - Proposed desc: "Hims ED review: generic sildenafil from $22/mo and tadalafil from $24, plus compounded chews and Hard Mints. What's included, pros, cons and our verdict." (153)
- **rugiet** — `/ed/reviews/rugiet` (Rugiet)
  - Proposed title: "Rugiet Review 2026: ED Treatment Cost, Dosing & Verdict" (55) — no $ until a Rugiet price is verified.
  - Proposed desc: "Rugiet review: how its compounded ED treatment works, what's included, who it suits, and the catches to know. Pros, cons and our verdict." (136)
- **braverx** — `/ed/reviews/braverx` (BraveRX): title "BraveRX Review 2026: ED Treatment, Cost & Verdict" (49).
- **petermd** (ED) — `/ed/reviews/petermd` (Peter MD; SHARED): keep "ED Treatment" qualifier; "Peter MD ED Review 2026: Cost, Plans & Verdict".
- Note: KW confirms "rex md reviews and complaints" style — the review pages own reviews/cost/complaints; `is-rexmd-legit` (if/where an article exists) owns legit. Keep that split (same as the WL embody/altrx split already coded).

### C4. online-therapy — betterhelp, talkspace, headspace, talkiatry. No legit block on page → use cost/insurance/reviews, not "scam".
Add to `REVIEW_SEO_OVERRIDES` + a new `ONLINE_THERAPY_OVERRIDE_SLUGS` set (does not exist yet — Sloane to add the branch in `reviewMetadata()`):
- **betterhelp** — `/online-therapy/reviews/betterhelp`
  - Proposed title: "BetterHelp Review 2026: Cost, Insurance & Our Verdict" (53)
  - Proposed desc: "BetterHelp review: what it costs per month, whether it takes insurance, how therapist matching works, and who it suits. Pros, cons and our verdict." (147)
  - Why: "how much does betterhelp cost" (3.6k, Keyword Tool cached) and "does betterhelp take insurance" are the top modifiers. Only put a $ figure in once a current BetterHelp price is in a verified source — none in our index today, so keep it topic-level.
- **talkspace** — "Talkspace Review 2026: Cost, Insurance & Verdict" (48); desc parallel to BetterHelp.
- **talkiatry** — "Talkiatry Review 2026: Online Psychiatry, Insurance & Cost" (58) — Talkiatry is insurance-first psychiatry, so lead with that.
- **headspace** — "Headspace Review 2026: Therapy, Cost & Is It Worth It?" (54).

### C5. hair-loss — keeps, happyhead, maximus(HL), petermd(HL), hims(HL), ro(HL). No legit block → "reviews / cost / does it work".
- **keeps** — `/hair-loss/reviews/keeps`: "Keeps Review 2026: Hair Loss Cost, Results & Verdict" (52); desc: "Keeps review: finasteride and minoxidil plans, what they cost, how long results take, and who it suits. Pros, cons and our verdict." Keyword Tool confirms "keeps hair loss review", "does keeps hair loss work".
- **happyhead** — "HappyHead Review 2026: Custom Hair-Loss Rx, Cost & Verdict" (57).
- Others (hims/petermd/maximus/ro on hair-loss are SHARED): keep the "Hair Loss" qualifier; apply the same reviews/cost/results pattern.

---

## Ranked "do first" (top 5 by expected impact, given no GSC)
1. **A1** default review description — lifts the most non-WL review pages at once (safe, generic-but-intent-matched).
2. **A2** default review title legit-hook (TRT's six legit-block pages gain the hook immediately via A2 even before C1 per-page copy).
3. **A3/B1-B3** the three missing hub meta descriptions (ED, hair-loss, online-therapy) — high-traffic hubs, currently snippet-less.
4. **C1** the six TRT "Is It Legit?" review overrides — strongest commercial + intent match in the most under-exposed vertical.
5. **C3/C4** ED (Hims $22 hook) + online-therapy (cost/insurance) review overrides.

## What GSC would change (flag — the single highest-value input before shipping)
Without GSC/Bing I cannot see which of these titles is losing the most clicks, so I ranked by value + rule-fit. Before Sloane batches the PRs, I most want a GSC Pages+Queries CSV (last 3 months, both properties) to confirm:
- Whether the **weight-loss money pages (B4)** actually have a CTR problem — do NOT rewrite those blind; they already follow the pattern.
- That the **TRT legit pages (C1)** are getting impressions on "is X legit/reviews" (they should, per the ported hrtwomen/toptrt query notes in code, but I can't measure it here).
- The real **position band** for the ED/hair/therapy hubs — a title rewrite only wins clicks if the page is already on page 1-2.
- Which **under-performing default-template reviews** sit at impressions ≥500 with below-average CTR (the exact A1/A2 win list).
Give me that CSV and I'll turn this into a targeted, measured shortlist instead of a value-ranked one.

## House-rule compliance check (every proposal above)
- No invented numbers: only $22/$24 (ED Hims, index 2026-11-11) and the WL $35/$49/$65 figures (price index, read Dec 2026) are used; TRT/therapy/most-ED proposals carry NO dollar figure by design.
- No Trustpilot, no "#1"/"best"-we-can't-substantiate (the hub "Best X" titles are the existing editorial-ranking framing already live on those pages, not a new superlative).
- Compounded wording stays honest; no FDA-approval implied.
- No "Is It Legit?" title proposed for any page that does not render a legitimacy verdict on-page (the ED/hair/therapy pages are deliberately given reviews/cost patterns, with a flag to add a block first if the legit angle is wanted).
