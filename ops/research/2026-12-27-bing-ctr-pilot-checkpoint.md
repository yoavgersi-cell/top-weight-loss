Date: 2026-12-27 · Author: Cleo · Status: ready · Request: Dec 27 measurement checkpoint (operator-approved Dec 16) — (1) did the Dec 6 refreshed titles lift Bing CTR on reviews/embody, articles/ro-cost, reviews/wellmedr? (2) is the welludr-vs-collective pilot (merged Dec 16, PR #733) capturing branded "welludr" demand? Source: Bing Webmaster via Windsor.ai (`bing_webmaster`, account https://www.treatmentshub.com), pulled 2026-12-27. Baseline: `ops/research/2026-12-15-bing-traffic-analysis.md` (recovered from git commit 1dd1ab8 — not in the working tree).

NOTE (house rule §4): this is derived analysis for internal ops only. Raw Windsor rows stay in session; nothing here is for the site, social, or verbatim export. CTR is a ratio, not a raw export figure.

## Bottom line
- **Titles: qualified win, carried by embody.** The refresh's primary target — reviews/embody, flagged the "worst leak" at 0.62% — roughly doubled its CTR to ~1.2-1.5% and held across two post-refresh weeks at a steady position 7. ro-cost is flat (but its click volume is too low to judge). wellmedr's CTR dip is an impression-growth artifact, not a title regression. No sign the refresh hurt anything.
- **Pilot: too early to grade on traction, and the premise looks weak on Bing.** welludr-vs-collective has no page-level data yet (published Dec 15; page-level weekly data only runs through the week of Dec 11-17, where it was live ~2 days and did not make Bing's top-100 pages). Separately, the query data shows the proven "welludr" demand is overwhelmingly review/legitimacy intent (400-600+ impr/wk), while the "welludr vs collective" comparison query the pilot targets is ~0-2 impr/wk. The branded volume is real; the *comparison* volume the series would chase is not.

## Data coverage and the two hard limits
1. **Windsor Free plan = last 30 days only.** I could not pull the full 8 weeks; the window is 2026-11-27 → 2026-12-27.
2. **Page-level weekly data lags ~1 week and currently ends at the week of Dec 11-17.** Confirmed: no Dec 18 page rows exist yet for any page. Query-level weekly data runs one week fresher (through the week of Dec 18-24).

Weekly buckets I actually have at page level: **Nov 27**, **Dec 4**, **Dec 11** (Bing labels each row with the week's first day).
- Week of **Nov 27** (Nov 27-Dec 3): fully pre-Dec-6 → OLD titles.
- Week of **Dec 4** (Dec 4-10): straddles the Dec 6 deploy (5 of 7 days post-refresh).
- Week of **Dec 11** (Dec 11-17): fully post-Dec-6 → NEW titles. This is the clean post-refresh week.

**Christmas caveat — does NOT affect this checkpoint.** Site-wide Bing impressions cratered Dec 24 (252) / Dec 25 (173) vs ~440-500 before. But every weekly page row I have ends at Dec 11-17, entirely pre-holiday, so these CTRs are undistorted. The holiday dip WILL depress the Dec 18-24 and Dec 25-31 weeks when they report (~early-to-mid Jan). At the next checkpoint, read CTR ratios, not absolute volume.

## 1. Titles — did the Dec 6 refresh lift CTR?

Baseline (old titles, 28-day Nov 17-Dec 15 window from the 2026-12-15 file):
- reviews/embody: 974 impr, 6 clicks, **0.62%**, pos 7.2 — flagged "worst leak"
- articles/ro-cost: 733 impr, 8 clicks, **1.09%**, pos 5.8
- reviews/wellmedr: 1902 impr, 53 clicks, **2.79%**, pos 6.0 (was in the "earns clicks" group, not a leak-fix target)

Post-refresh weekly rows (this pull):

| Page | Nov 27 wk (OLD) | Dec 4 wk (straddle) | Dec 11 wk (NEW, clean) | vs baseline |
|---|---|---|---|---|
| reviews/wellmedr | 482 impr, 11 clk, 2.28%, pos 6 | 613, 15, 2.45%, pos 6 | 833, 15, **1.80%**, pos 6 | down (confounded) |
| reviews/embody | 224 impr, 1 clk, 0.45%, pos 7 | 206, 3, 1.46%, pos 7 | 241, 3, **1.24%**, pos 7 | **~2x up** |
| articles/ro-cost | 143 impr, 1 clk, 0.70%, pos 5 | 133, 0, 0%, pos 6 | 89, 1, **1.12%**, pos 6 | flat |

Per-page verdict:
- **reviews/embody — LIFTED (low-to-moderate confidence).** 0.62% baseline → 1.24% in the clean week, and 1.46% the week before; its own pre-refresh week (Nov 27) was 0.45%. Three signals agree: old-title weeks ~0.45-0.62%, both post-refresh weeks ~1.24-1.46%, position steady at 7 (so the lift is not a ranking effect — it is the title/snippet pulling better). Caveat: only 3 clicks/week, so call it directional, not proven. This is the clearest win and it is exactly the page the refresh was built to fix.
- **articles/ro-cost — FLAT / unmeasurable.** 1.09% baseline → 1.12% in the clean week. No lift. Volume is too low to read (89-143 impr, 0-1 clicks/wk) and impressions are shrinking. Not a failure, just no signal — don't draw a conclusion from one click.
- **reviews/wellmedr — CTR drifted DOWN, but not a title problem.** 2.79% → 1.80% while impressions jumped 73% (482 → 833/wk) at a flat position 6 and clicks held/rose (11 → 15/wk). That is classic impression dilution (more long-tail/lower-intent queries entering at the same rank), not a snippet regression. Note: the 2026-12-15 file's Dec 6 meta list named embody, ro-cost and altrx — not wellmedr — so wellmedr may not have been part of that pass at all; its move is confounded either way. Worth a query-level look next time, but no action.

Blended, the two pages the refresh actually targeted (embody + ro-cost): old-title baseline (6+8 clk / 974+733 impr) = **0.82%** → clean Dec 11 week (3+1 clk / 241+89 impr) = **1.21%**. embody carries it; ro-cost is dead weight at this volume.

**Titles recommendation: hold the refreshed titles, do not re-touch, re-measure in ~2 weeks.** embody validates the verdict/price-led, "Legit or a Scam?"-pattern approach; nothing regressed. Let the Dec 18-24 and Dec 25-31 page weeks report (early-to-mid Jan) for a 3-4 week clean read, and use ratios because those weeks are holiday-depressed. Do not thrash operator-approved titles on 1-3 clicks/week.

## 2. Pilot — welludr-vs-collective (published Dec 15, merged Dec 16, PR #733)

**Page-level: no data yet.** The page is absent from Bing's top-100 pages for the week of Dec 11-17 (its only overlapping week, live ~2 days). The first full week it existed (Dec 18-24) is not reported at page level yet (the ~1-week lag + Christmas). So there is no page-attributed impressions/clicks/position figure to grade this checkpoint.

**Query-level (the welludr/collective cluster, weekly, through the week of Dec 18):** branded "welludr" demand is large and proven — but it is review/legitimacy intent, not comparison intent.

- Head term "welludr": 329 → 292 → 480 → 289 impr across the four weeks (pos 5-6).
- Review intent dominates the tail: week of Dec 18 alone — "welludr.com reviews" 190 impr/6 clk, "welludr reviews" 107/3, "is welludr legit" 48/6. Earlier weeks similar. These are served by our existing reviews/wellmedr and is-wellmedr-legit pages, which convert well at pos 2-6.
- The comparison intent the pilot and the proposed series target is tiny: "welludr vs go collective" appeared once (week of Dec 11: 2 impr, 2 clicks, pos 4) and did NOT recur in the week of Dec 18. "embody vs welludr vs direct meds" 2 impr once. "wellmedr vs welludr" 2 impr once. The "same company" confusion cluster (e.g. "is wellmedr the same company as welludr") shows up repeatedly but is also small.

**Pilot verdict: INCONCLUSIVE on traction (data lag), premise WEAK on the Bing evidence.** The welludr brand pulls hundreds of impressions a week, but into "is it legit / reviews" queries — not "welludr vs collective." A standalone comparison page is chasing a ~0-2 impression/week query. Riding branded demand to expose Eden/Collective is a sound idea; "X vs Y" comparison pages are likely the wrong vehicle on Bing because the comparison queries barely exist, while the review/"same company"/legit cluster is where the volume and the high CTRs are.

**Series recommendation: do NOT build out welludr-vs-eden / embody-vs-eden/collective yet.** Two reasons:
1. We have zero page-level traction on the pilot. Grading the pattern now is premature — wait for the Dec 18-24 and Dec 25-31 page weeks (early-to-mid Jan) to see if the pilot captures anything at page level.
2. The demand shape argues against the format: put the exposure-to-Eden/Collective angle *inside* the pages that already win the proven welludr review/legit/"same company" cluster, rather than new standalone comparison pages aimed at 2-impression queries. If a comparison page is built, justify it on Google demand, not Bing — this analysis is Bing-only.

Caveat: Bing only. Google (the larger channel, and weak right now per the operator Dec 15) is unmeasured this session — GSC/GA4 not connected. The pilot could still earn on Google; this checkpoint cannot see it.

## Next checkpoint (early-to-mid Jan)
- Re-pull weekly page data once the Dec 18-24 and Dec 25-31 weeks report. Use CTR ratios (those weeks are holiday-depressed).
- Grade the pilot on its first page-level rows (impressions / clicks / position / which queries it shows for).
- If GSC gets connected, add the Google read before committing any series build.
