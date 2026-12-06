Date: 2026-12-06 · Author: Cleo · Status: ready · Next: operator (pick the split), then Sloane for the wording changes in section 7
Request: exact page lists for stage 1 of removing the "Medically reviewed by Francheska Capistrano, RMT, MPH" stamp. List only. No site file was edited.

# Reviewer stamp, stage 1: the groups

## Decision first
- `REVIEW_LOG` on origin/main resolves to **441 unique paths**, all under Francheska Capistrano.
- **297** have no meaningful search signal and can go in stage 1. **126** are HELD for stage 2. **8** are the doctor's pages. **8** are logged paths that now 301-redirect (inert entries). **2** are handled separately (`/` by operator decision today; `/weight-loss/glp1-price-changes` by PR #724, open).
- Only **75** paths are strictly zero in every source, far below the ~220 the plan assumed. The rule as written therefore gives Group 1 = 75 and Group 2 = 222. If the operator wants two comparable halves instead, Option B (section 4) gives 159 / 138. **Recommendation: ship Group 1 = 75 as written.** It is the safest set, and no split of near-zero-traffic pages makes the week's measurement more sensitive (section 6).

## 1. Counts

| Class | Total | /weight-loss | /ed | /hair-loss | /trt | /hrt | /online-therapy | other |
|---|---|---|---|---|---|---|---|---|
| All logged paths | 441 | 173 | 44 | 68 | 84 | 40 | 31 | 1 |
| DOCTOR | 8 | 7 | 0 | 0 | 0 | 1 | 0 | 0 |
| Handled separately | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| Redirected (301, inert entry) | 8 | 8 | 0 | 0 | 0 | 0 | 0 | 0 |
| HELD (stage 2) | 126 | 59 | 10 | 18 | 19 | 14 | 6 | 0 |
| ZERO-SIGNAL | 297 | 98 | 34 | 50 | 65 | 25 | 25 | 0 |
|   Tier A strict zero | 75 | 29 | 10 | 8 | 20 | 7 | 1 | 0 |
|   Tier B GA4 non-search 1-2 sessions only | 165 | 44 | 19 | 30 | 37 | 16 | 19 | 0 |
|   Tier C 1-9 impressions, no click | 57 | 25 | 5 | 12 | 8 | 2 | 5 | 0 |
| Group 1 (= Tier A) | 75 | 29 | 10 | 8 | 20 | 7 | 1 | 0 |
| Group 2 (= Tier B + C) | 222 | 69 | 24 | 42 | 45 | 18 | 24 | 0 |
| Option B Group 1 | 159 | 51 | 20 | 23 | 39 | 15 | 11 | 0 |
| Option B Group 2 | 138 | 47 | 14 | 27 | 26 | 10 | 14 | 0 |

Page types in the log: 239 articles, 92 comparisons, 57 reviews, 34 landing/tool pages, 12 section indexes, 7 hubs (incl. `/`).

## 2. Sources and windows

| Source | Window | State |
|---|---|---|
| Bing Webmaster via Windsor (weekly pages table) | weeks starting Nov 6, 13, 20, 2026 (Nov 6 to Nov 26) | Reached. Windsor trial is capped at 30 days of history; Bing's weekly page table lags about a week and reports the top 100 pages per week. 90 pages had impressions. |
| Operator Bing page export, 12/6/2026 (_1) | "Last" and "Prev" periods, length not stated in the file (totals are consistent with 7 days each) | Read. 25 pages. Both periods used. |
| Operator Bing page export, 11/30/2026 | Not stated in the file; totals are consistent with Bing's multi-month default ending late Nov | Read. 139 pages. This is the longest Bing window available and it held the most pages. |
| Google Search Console via Windsor (`sc-domain:treatmentshub.com`) | Nov 6 to Dec 5, 2026 | Reached, 30-day cap. 56 pages with impressions. |
| GA4 via Windsor (property TopWeightLoss) | Nov 6 to Dec 5, 2026 | Reached, 30-day cap. Sessions by landing page and channel; `ProviderClick` / `provider_click` by page path. |
| Ahrefs | n/a | Not used: it holds estimates, not measured traffic. |

Not reachable: any Bing, Google or GA4 history older than 30 days through Windsor (trial limit). The only longer view is the operator's Nov 30 export. Bing AI/Copilot citation data by page was not available per page in this session.

## 3. Classification rule (reproducible)

Path normalisation: strip origin, query and trailing slash; apex and www URLs count as the same path. Evaluate in this order:

1. **HANDLED SEPARATELY**: `/` and `/weight-loss/glp1-price-changes`.
2. **DOCTOR**: the 8 keys of `EXTRA_PAGE_REVIEWERS`.
3. **REDIRECTED**: logged path does not answer 200 on https://www.treatmentshub.com (checked Dec 6, all 441 paths).
4. **HELD** if any one of:
   - vertical hub (`/ed`, `/trt`, `/hrt`, `/hair-loss`, `/online-therapy`) or section index (`/<vertical>/articles`, `/<vertical>/reviews`), regardless of traffic;
   - 1 or more clicks in any search source or window;
   - 10 or more impressions in any single source and window;
   - 1 or more GA4 sessions from Organic Search or AI Assistant (treated as an organic click);
   - 5 or more GA4 landing sessions, all channels;
   - 1 or more affiliate click events.
5. **ZERO-SIGNAL** otherwise, in three tiers:
   - Tier A: no row in any source (zero impressions, zero landing sessions, zero events).
   - Tier B: no search impressions anywhere; only 1 or 2 GA4 landing sessions from Direct/Referral/Unassigned.
   - Tier C: 1 to 8 search impressions in some window, no click, no organic session.

Two additions to the brief I was given, both on the conservative side: GA4 organic and AI-assistant sessions count as clicks, and the 12 section index pages are held with the hubs.

## 4. Group rule

**As specified (the .txt files `group1` / `group2`):** Group 1 = Tier A (75). Group 2 = Tier B + Tier C (222).

**Option B, comparable halves (`group1-optionB` / `group2-optionB`):** Group 1 = Tier A plus, within each vertical, the Tier B paths in alphabetical order at odd positions (1st, 3rd, 5th ...) = 159. Group 2 = the remaining Tier B plus all Tier C = 138. Tier C (pages Bing or Google has actually shown) stays in the second group in both options.

## 5. Sanity checks
- No DOCTOR, HELD, redirected or separately-handled path is in any group file (asserted in the build).
- Group 1 + Group 2 + HELD + DOCTOR + redirected + separate = 75 + 222 + 126 + 8 + 8 + 2 = 441.
- HTTP: all 441 logged paths were requested on Dec 6. 433 answered 200. 8 answer 301 and are listed below; every path in the group files answered 200.
- `/about` and `/medical-review-policy` are not in the log, so they are in no class. `/about` 301s to `/weight-loss/about`.
- All 8 DOCTOR pages also carry a Francheska entry in `REVIEW_LOG` today. Untouched in stage 1 as instructed, but they will need the same decision later.

### Redirected logged paths (inert entries, 8)
Their log entries stamp nothing a visitor or crawler can load. They can be deleted with Group 1 at no risk, but they are not "treated pages" for measurement.
- `/weight-loss/found-vs-embody`
- `/weight-loss/review-analysis/eden`
- `/weight-loss/review-analysis/embody`
- `/weight-loss/review-analysis/found`
- `/weight-loss/review-analysis/medvi`
- `/weight-loss/review-analysis/ro`
- `/weight-loss/review-analysis/trimrx`
- `/weight-loss/review-analysis/wellmedr`

(`/weight-loss/found-vs-embody` and `/weight-loss/review-analysis/embody` land on `/weight-loss/reviews/embody`; the other six land on the matching `/weight-loss/reviews/<brand>` page.)

## 6. Measurement plan for the week between groups

**What can be learned.** Group 1 pages have no impressions, so they cannot "drop". The test is not about those pages; it is whether removing the reviewer line and the `reviewedBy` / `lastReviewed` schema from a batch of URLs is followed by a sitewide change in how Bing treats the pages that do earn traffic. A null result supports "no sitewide penalty from removing 75 stamps on unvisited pages". It says nothing about what happens when the stamp leaves a page that ranks; only stage 2 can answer that.

**Control:** the 126 HELD + 8 DOCTOR pages (stamp unchanged). **Treated:** Group 1.

**Metrics (Bing Webmaster):**
1. Daily sitewide impressions and clicks (Search Performance overview).
2. Impressions, clicks and average position for the top 10 control pages by impressions.
3. Indexed-page count and crawl requests per day (Site Explorer / crawl information), plus URL Inspection on 5 Group 1 URLs to confirm Bing recrawled them after the change.
4. AI Performance (Copilot citations) total and cited-page count.

**What counts as a drop.** Compare the 7 full days after ship with the same weekdays in the prior 4 weeks. Daily Bing impressions on this site already swing widely week to week, so treat as a signal only: 7-day sitewide impressions below the lowest of the prior 4 weeks **and** average position on at least 3 of the top 10 control pages worse by 2 or more. One of the two alone is noise. Indexed pages falling by more than the size of Group 1 is a separate stop signal. Anything short of that: proceed to Group 2.

**Exports and dates (D = ship day of Group 1):**
- D-1: Search Performance overview (3 months, daily), Page traffic report (3 months and 7 days), Keyword report, AI Performance overview, index coverage. This is the baseline; the Dec 5 and Dec 6 exports already in hand cover most of it if D is within two days.
- D+3: URL Inspection on 5 Group 1 URLs (recrawled yes/no). Re-submit the sitemap on D if lastmod does not change by itself.
- D+8: same five exports as D-1. Bing's page-level data lags, so D+8 is the first date the full 7 days are visible; the Windsor weekly table will only show that week around D+14.
- Decision on Group 2 at D+8. Same exports again at D+8 after Group 2.

Confound to avoid: no title, template or internal-link changes to control pages during the week.

## 7. Pages whose wording depends on the log (list only, no drafts)
- `/weight-loss/about` (source `src/app/(main)/about/page.tsx`): prints the live count of logged pages twice ("N pages carry her name and a review date") and describes her as checking clinical statements on every page she has read. The number falls automatically as entries are removed; the role sentences do not.
- `/medical-review-policy`: headline stat "N pages carry a logged medical review", "most recent review date", a per-vertical count grid, the FAQ answers about what the reviewer does, and the "every content page carries a review bar" passage.
- `/reviewers/francheska-capistrano`: "What Francheska reviews on this site" section ("Pages she has reviewed carry a dated ... line"), plus her bio and scope text in `src/data/reviewers.ts` ("At Treatments Hub she reviews the medical and scientific statements in our guides, reviews and comparisons").
- Review-bar bubble text for her (`src/components/medical-review-bar.tsx`) and the footer link "Medical Reviewer: Francheska Capistrano" (sitewide).
- `llms.txt`: reviewer line "credentials, background and the pages reviewed" and the policy line.
- Comments in `src/data/reviewers.ts` that call the Oct 4 / Oct 26 / Oct 30 passes "operator-confirmed" full-site reviews (not rendered, but they are the record).

## 8. Lists

### Handled separately (2)
- `/` (operator decision, Dec 6: stamp replaced by a "Medical reviewer: Dr. B. Dolapihilla" line with no review claim)
- `/weight-loss/glp1-price-changes` (PR #724, open, removes the entry)

### DOCTOR (8), untouched in stage 1
- `/hrt/articles/hrt-black-box-warning-removed`
- `/weight-loss`
- `/weight-loss/articles/best-tirzepatide-online`
- `/weight-loss/articles/is-embody-legit`
- `/weight-loss/articles/is-wellmedr-legit`
- `/weight-loss/cheapest-glp1`
- `/weight-loss/reviews/eden`
- `/weight-loss/reviews/wellmedr`

### Group 1 (75) = Tier A
- `/ed/articles/daily-vs-as-needed-tadalafil`
- `/ed/articles/ed-medication-side-effects`
- `/ed/articles/how-long-does-sildenafil-last`
- `/ed/articles/how-to-get-ed-treatment-online`
- `/ed/articles/quad-vs-bluechew`
- `/ed/articles/sildenafil-vs-cialis`
- `/ed/hims-vs-braverx`
- `/ed/hims-vs-dudemeds`
- `/ed/quad-vs-braverx`
- `/ed/reviews/braverx`
- `/hair-loss/articles/does-creatine-cause-hair-loss`
- `/hair-loss/articles/dutasteride-online`
- `/hair-loss/articles/how-long-hair-loss-treatment-works`
- `/hair-loss/articles/how-to-get-finasteride-online`
- `/hair-loss/articles/male-pattern-baldness-explained`
- `/hair-loss/hims-vs-maximus`
- `/hair-loss/maximus-vs-nutrafol`
- `/hair-loss/reviews/petermd`
- `/hrt/articles/does-hrt-cause-weight-gain`
- `/hrt/articles/gala-cost`
- `/hrt/articles/is-gala-legit`
- `/hrt/articles/is-midi-legit`
- `/hrt/articles/midi-cost`
- `/hrt/articles/perimenopause-symptoms`
- `/hrt/winona-vs-gala`
- `/online-therapy/articles/how-to-choose-an-online-therapy-platform`
- `/trt/articles/enclomiphene-vs-trt`
- `/trt/articles/natural-ways-to-boost-testosterone`
- `/trt/articles/online-doctors-that-prescribe-testosterone`
- `/trt/articles/trt-for-bodybuilding`
- `/trt/articles/trt-vs-steroids`
- `/trt/best-at-home-trt`
- `/trt/best-trt-for-beginners`
- `/trt/best-trt-for-fertility`
- `/trt/dudemeds-vs-fridays`
- `/trt/dudemeds-vs-petermd`
- `/trt/fountain-trt-vs-petermd`
- `/trt/hone-vs-brightmeds`
- `/trt/maleexcel-vs-taurus`
- `/trt/marek-health-vs-dudemeds`
- `/trt/reviews/brightmeds`
- `/trt/reviews/fountain`
- `/trt/reviews/fridays`
- `/trt/reviews/hone`
- `/trt/taurus-vs-fridays`
- `/trt/tmates-vs-taurus`
- `/weight-loss/altrx-vs-ro-vs-sprout`
- `/weight-loss/altrx-vs-sprout`
- `/weight-loss/articles/altrx-alternatives`
- `/weight-loss/articles/emotional-eating-and-weight-loss`
- `/weight-loss/articles/glp1-and-mental-health`
- `/weight-loss/articles/glp1-microdosing-complete-guide`
- `/weight-loss/articles/healthrx-alternatives`
- `/weight-loss/articles/is-healthrx-legit`
- `/weight-loss/articles/ozempic-face`
- `/weight-loss/articles/shed-cost`
- `/weight-loss/articles/sprout-alternatives`
- `/weight-loss/calibrate-vs-medvi`
- `/weight-loss/embody-vs-altrx-vs-medvi`
- `/weight-loss/embody-vs-medvi-vs-wellmedr`
- `/weight-loss/embody-vs-sprout`
- `/weight-loss/embody-vs-trimrx`
- `/weight-loss/found-vs-trimrx`
- `/weight-loss/healthrx-vs-embody-vs-wellmedr`
- `/weight-loss/healthrx-vs-medvi`
- `/weight-loss/medvi-vs-ro`
- `/weight-loss/ozempic-for-weight-loss`
- `/weight-loss/reviews/sunlight`
- `/weight-loss/semaglutide`
- `/weight-loss/sequence-vs-medvi`
- `/weight-loss/sequence-vs-trimrx`
- `/weight-loss/sprout-vs-trimrx`
- `/weight-loss/switch-from-ozempic`
- `/weight-loss/trimrx-vs-ro`
- `/weight-loss/wegovy-providers`

### Group 2 (222) = Tier B + Tier C
- `/ed/articles/alternatives-to-viagra-and-cialis` (tier B)
- `/ed/articles/best-ed-treatments-compared` (tier B)
- `/ed/articles/buying-ed-medication-online-safely` (tier B)
- `/ed/articles/can-low-testosterone-cause-ed` (tier B)
- `/ed/articles/ed-and-diabetes` (tier B)
- `/ed/articles/ed-in-your-20s-and-30s` (tier B)
- `/ed/articles/ed-pills-and-blood-pressure-medication` (tier B)
- `/ed/articles/ed-treatment-cost` (tier C)
- `/ed/articles/ed-treatment-near-me` (tier B)
- `/ed/articles/erectile-dysfunction-heart-disease-warning-sign` (tier B)
- `/ed/articles/erectile-dysfunction-treatment-complete-guide` (tier B)
- `/ed/articles/latest-ed-treatments` (tier B)
- `/ed/articles/quad-vs-rugiet` (tier C)
- `/ed/articles/sildenafil-doses-explained` (tier B)
- `/ed/articles/trimix-for-ed` (tier C)
- `/ed/articles/what-causes-erectile-dysfunction` (tier C)
- `/ed/dudemeds-vs-braverx` (tier B)
- `/ed/ed-cost-index` (tier B)
- `/ed/quad-vs-directmeds` (tier C)
- `/ed/quad-vs-dudemeds` (tier B)
- `/ed/quad-vs-hims` (tier B)
- `/ed/reviews/directmeds` (tier B)
- `/ed/reviews/petermd` (tier B)
- `/ed/reviews/shed` (tier B)
- `/hair-loss/articles/best-online-hair-loss-treatment` (tier C)
- `/hair-loss/articles/can-stress-cause-hair-loss` (tier C)
- `/hair-loss/articles/dht-and-hair-loss` (tier C)
- `/hair-loss/articles/do-hair-loss-shampoos-work` (tier C)
- `/hair-loss/articles/does-finasteride-lower-testosterone` (tier B)
- `/hair-loss/articles/does-finasteride-work` (tier B)
- `/hair-loss/articles/does-minoxidil-work` (tier B)
- `/hair-loss/articles/dutasteride-vs-finasteride` (tier B)
- `/hair-loss/articles/finasteride-side-effects` (tier B)
- `/hair-loss/articles/finasteride-vs-minoxidil` (tier B)
- `/hair-loss/articles/hair-loss-treatment-for-women` (tier B)
- `/hair-loss/articles/hair-transplant-vs-medication` (tier C)
- `/hair-loss/articles/happyhead-alternatives` (tier B)
- `/hair-loss/articles/happyhead-cost` (tier B)
- `/hair-loss/articles/how-to-stop-hair-loss` (tier B)
- `/hair-loss/articles/is-petermd-legit` (tier B)
- `/hair-loss/articles/keeps-alternatives` (tier B)
- `/hair-loss/articles/maximus-alternatives` (tier C)
- `/hair-loss/articles/maximus-cost` (tier C)
- `/hair-loss/articles/menopause-hair-loss` (tier B)
- `/hair-loss/articles/microneedling-for-hair-loss` (tier C)
- `/hair-loss/articles/oral-minoxidil-online` (tier C)
- `/hair-loss/articles/oral-minoxidil-vs-topical-minoxidil` (tier C)
- `/hair-loss/articles/petermd-alternatives` (tier B)
- `/hair-loss/articles/petermd-cost` (tier B)
- `/hair-loss/articles/receding-hairline-treatment` (tier B)
- `/hair-loss/articles/saw-palmetto-hair-loss` (tier B)
- `/hair-loss/happyhead-vs-petermd` (tier B)
- `/hair-loss/hims-vs-happy-head` (tier C)
- `/hair-loss/hims-vs-nutrafol` (tier B)
- `/hair-loss/hims-vs-ro` (tier B)
- `/hair-loss/keeps-vs-maximus` (tier B)
- `/hair-loss/maximus-vs-happy-head` (tier B)
- `/hair-loss/maximus-vs-petermd` (tier B)
- `/hair-loss/reviews/happyhead` (tier B)
- `/hair-loss/reviews/hims` (tier B)
- `/hair-loss/reviews/maximus` (tier C)
- `/hair-loss/reviews/nutrafol` (tier B)
- `/hair-loss/reviews/ro` (tier B)
- `/hair-loss/ro-vs-happy-head` (tier B)
- `/hair-loss/ro-vs-maximus` (tier B)
- `/hair-loss/women` (tier B)
- `/hrt/articles/bioidentical-hormones-explained` (tier B)
- `/hrt/articles/how-to-get-hrt-online` (tier B)
- `/hrt/articles/hrt-and-hair-thinning` (tier B)
- `/hrt/articles/hrt-for-perimenopause` (tier B)
- `/hrt/articles/hrt-pros-and-cons` (tier B)
- `/hrt/articles/is-hrt-safe` (tier B)
- `/hrt/articles/is-hrt-the-same-as-trt` (tier B)
- `/hrt/articles/menopause-complete-guide` (tier B)
- `/hrt/articles/non-hormonal-menopause-treatment` (tier B)
- `/hrt/articles/online-hrt-cost` (tier B)
- `/hrt/articles/perimenopause-vs-menopause` (tier B)
- `/hrt/articles/progesterone-side-effects` (tier B)
- `/hrt/articles/testosterone-for-menopausal-women` (tier B)
- `/hrt/articles/what-is-hrt` (tier B)
- `/hrt/articles/winona-cost` (tier C)
- `/hrt/articles/winona-products` (tier B)
- `/hrt/gala-vs-midi` (tier B)
- `/hrt/reviews/winona` (tier C)
- `/online-therapy/articles/ai-therapy-chatbots-vs-online-therapy` (tier B)
- `/online-therapy/articles/cbt-online` (tier B)
- `/online-therapy/articles/does-online-therapy-work` (tier B)
- `/online-therapy/articles/does-talkspace-take-insurance` (tier C)
- `/online-therapy/articles/how-much-does-betterhelp-cost` (tier C)
- `/online-therapy/articles/is-betterhelp-legit` (tier C)
- `/online-therapy/articles/online-couples-therapy` (tier C)
- `/online-therapy/articles/online-psychiatry` (tier B)
- `/online-therapy/articles/online-therapy-cost` (tier B)
- `/online-therapy/articles/online-therapy-for-anxiety` (tier B)
- `/online-therapy/articles/online-therapy-for-depression` (tier B)
- `/online-therapy/articles/online-therapy-reddit` (tier B)
- `/online-therapy/articles/online-therapy-that-takes-insurance` (tier B)
- `/online-therapy/articles/online-therapy-vs-in-person` (tier B)
- `/online-therapy/articles/online-therapy-with-medication` (tier B)
- `/online-therapy/articles/therapy-vs-psychiatry` (tier B)
- `/online-therapy/articles/types-of-therapy` (tier C)
- `/online-therapy/betterhelp-vs-talkspace` (tier B)
- `/online-therapy/headspace-vs-betterhelp` (tier B)
- `/online-therapy/reviews/betterhelp` (tier B)
- `/online-therapy/reviews/headspace` (tier B)
- `/online-therapy/reviews/talkiatry` (tier B)
- `/online-therapy/reviews/talkspace` (tier B)
- `/online-therapy/talkspace-vs-talkiatry` (tier B)
- `/trt/articles/does-trt-cause-hair-loss` (tier B)
- `/trt/articles/does-trt-increase-libido` (tier C)
- `/trt/articles/easiest-way-to-get-trt-online` (tier B)
- `/trt/articles/free-vs-total-testosterone` (tier C)
- `/trt/articles/how-to-get-trt-online` (tier B)
- `/trt/articles/is-trt-covered-by-insurance` (tier B)
- `/trt/articles/is-trt-safe` (tier C)
- `/trt/articles/low-testosterone-symptoms` (tier B)
- `/trt/articles/normal-testosterone-levels-by-age` (tier B)
- `/trt/articles/signs-of-low-testosterone` (tier B)
- `/trt/articles/testosterone-cypionate-vs-enanthate` (tier B)
- `/trt/articles/testosterone-injections-vs-gel` (tier B)
- `/trt/articles/trt-and-estrogen` (tier B)
- `/trt/articles/trt-and-fertility` (tier B)
- `/trt/articles/trt-benefits` (tier B)
- `/trt/articles/trt-blood-work` (tier C)
- `/trt/articles/trt-clinic-vs-online` (tier B)
- `/trt/articles/trt-cost` (tier B)
- `/trt/articles/trt-guide` (tier B)
- `/trt/articles/types-of-trt` (tier C)
- `/trt/articles/weight-loss-testosterone-glp1-vs-trt` (tier B)
- `/trt/articles/what-causes-low-testosterone` (tier B)
- `/trt/articles/what-is-medvi-quad` (tier B)
- `/trt/dudemeds-vs-brightmeds` (tier B)
- `/trt/fridays-vs-brightmeds` (tier B)
- `/trt/hims-vs-male-excel` (tier B)
- `/trt/hone-health-alternatives` (tier B)
- `/trt/hone-health-vs-maximus` (tier C)
- `/trt/hone-vs-fridays` (tier B)
- `/trt/hone-vs-taurus` (tier B)
- `/trt/hone-vs-tmates` (tier B)
- `/trt/maleexcel-vs-brightmeds` (tier B)
- `/trt/maleexcel-vs-dudemeds` (tier B)
- `/trt/maleexcel-vs-fridays` (tier B)
- `/trt/reviews/maleexcel` (tier B)
- `/trt/reviews/medvi-quad` (tier B)
- `/trt/reviews/petermd` (tier C)
- `/trt/reviews/taurus` (tier B)
- `/trt/reviews/tmates` (tier C)
- `/trt/taurus-vs-brightmeds` (tier B)
- `/trt/taurus-vs-dudemeds` (tier B)
- `/trt/tmates-vs-brightmeds` (tier B)
- `/trt/tmates-vs-dudemeds` (tier B)
- `/trt/tmates-vs-fridays` (tier B)
- `/trt/tmates-vs-maleexcel` (tier B)
- `/weight-loss/altrx-vs-eden` (tier C)
- `/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule` (tier B)
- `/weight-loss/articles/before-you-prepay-glp1` (tier C)
- `/weight-loss/articles/best-glp1-for-weight-loss` (tier B)
- `/weight-loss/articles/best-noom-alternatives` (tier B)
- `/weight-loss/articles/best-ro-alternatives` (tier C)
- `/weight-loss/articles/choosing-telehealth-weight-loss-provider` (tier B)
- `/weight-loss/articles/compounded-semaglutide-vs-brand-name` (tier C)
- `/weight-loss/articles/directmeds-alternatives` (tier B)
- `/weight-loss/articles/embody-alternatives` (tier C)
- `/weight-loss/articles/exercise-while-on-glp1-medication` (tier B)
- `/weight-loss/articles/glp1-muscle-loss-how-to-protect-lean-mass` (tier B)
- `/weight-loss/articles/glp1-weight-loss-over-40` (tier C)
- `/weight-loss/articles/healthrx-cost` (tier B)
- `/weight-loss/articles/how-glp1-medications-work` (tier B)
- `/weight-loss/articles/how-to-get-ozempic-online` (tier B)
- `/weight-loss/articles/in-person-vs-online-weight-loss` (tier B)
- `/weight-loss/articles/is-directmeds-legit` (tier B)
- `/weight-loss/articles/is-medvi-legit` (tier B)
- `/weight-loss/articles/is-shed-legit` (tier C)
- `/weight-loss/articles/is-sprout-legit` (tier C)
- `/weight-loss/articles/lost-insurance-coverage-zepbound-wegovy` (tier B)
- `/weight-loss/articles/medvi-cost` (tier B)
- `/weight-loss/articles/medvi-tirzepatide-cost` (tier B)
- `/weight-loss/articles/menopause-weight-gain` (tier B)
- `/weight-loss/articles/ozempic-hair-loss` (tier C)
- `/weight-loss/articles/ozempic-vs-wegovy-differences` (tier B)
- `/weight-loss/articles/shed-alternatives` (tier C)
- `/weight-loss/articles/sprout-cost` (tier B)
- `/weight-loss/articles/stopping-glp1-medication-what-happens` (tier C)
- `/weight-loss/articles/stopping-glp1-weight-regain-complete-guide` (tier B)
- `/weight-loss/articles/testosterone-and-weight-loss` (tier B)
- `/weight-loss/articles/wegovy-pill-price-online` (tier B)
- `/weight-loss/articles/weight-loss-medication-cost-guide` (tier C)
- `/weight-loss/articles/weight-loss-medication-that-works-fast` (tier B)
- `/weight-loss/articles/weight-loss-plateau-what-to-do` (tier B)
- `/weight-loss/articles/what-100-to-200-a-month-gets-you-glp1` (tier C)
- `/weight-loss/articles/what-to-eat-on-glp1-medication` (tier B)
- `/weight-loss/articles/who-qualifies-for-glp1-weight-loss` (tier B)
- `/weight-loss/articles/zepbound-price-online` (tier B)
- `/weight-loss/best-online-weight-loss-programs` (tier C)
- `/weight-loss/best-weight-loss-injections` (tier B)
- `/weight-loss/calibrate-vs-embody` (tier B)
- `/weight-loss/cheapest-weight-loss-medication` (tier B)
- `/weight-loss/embody-vs-medvi` (tier B)
- `/weight-loss/glp1-bmi-calculator` (tier B)
- `/weight-loss/glp1-cost-calculator` (tier B)
- `/weight-loss/glp1-dose-schedule` (tier B)
- `/weight-loss/glp1-weight-loss-statistics` (tier B)
- `/weight-loss/how-to-choose-a-glp1-provider` (tier B)
- `/weight-loss/medvi-vs-healthrx-vs-directmeds` (tier B)
- `/weight-loss/medvi-vs-trimrx` (tier B)
- `/weight-loss/medvi-vs-trimrx-vs-shed` (tier B)
- `/weight-loss/reviews/bmimd` (tier B)
- `/weight-loss/reviews/bodybuildinghealth` (tier B)
- `/weight-loss/reviews/calibrate` (tier C)
- `/weight-loss/reviews/directmeds` (tier C)
- `/weight-loss/reviews/found` (tier C)
- `/weight-loss/reviews/healthrx` (tier C)
- `/weight-loss/reviews/livbody` (tier B)
- `/weight-loss/reviews/luvo` (tier C)
- `/weight-loss/reviews/medgm` (tier C)
- `/weight-loss/reviews/noom` (tier C)
- `/weight-loss/reviews/sequence` (tier C)
- `/weight-loss/reviews/shed` (tier C)
- `/weight-loss/reviews/skinnyrx` (tier B)
- `/weight-loss/reviews/wellorithm` (tier C)
- `/weight-loss/reviews/yucca` (tier B)
- `/weight-loss/sprout-vs-wellmedr` (tier C)

### HELD (126), with the signal type that put each there
Figures are withheld from this file on purpose (house rule on operator exports); they are in the hand-off message.
- `/ed`: vertical hub (operator decision); Google impressions >=10; GA4 sessions >=5; affiliate click
- `/ed/articles`: section index (operator decision)
- `/ed/articles/best-4-in-1-ed-medication`: affiliate click
- `/ed/articles/best-ed-medicine`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, last click; Bing export Dec 6, prev impressions >=10; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/ed/articles/natural-ed-remedies`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session
- `/ed/articles/over-the-counter-ed-treatment`: Bing export Nov 30 click; GA4 organic-search session
- `/ed/reviews`: section index (operator decision)
- `/ed/reviews/dudemeds`: affiliate click
- `/ed/reviews/hims`: Bing (Windsor) impressions >=10; Bing export Nov 30 impressions >=10; GA4 organic-search session
- `/ed/reviews/quad`: Bing (Windsor) impressions >=10; Bing export Nov 30 impressions >=10; GA4 organic-search session
- `/hair-loss`: vertical hub (operator decision); Google impressions >=10; GA4 sessions >=5; affiliate click
- `/hair-loss/articles`: section index (operator decision)
- `/hair-loss/articles/breezula-clascoterone-hair-loss`: Bing (Windsor) impressions >=10; Bing export Nov 30 click; Bing export Dec 6, last click; Bing export Dec 6, prev impressions >=10; GA4 organic-search session; GA4 AI-assistant session; GA4 sessions >=5
- `/hair-loss/articles/finasteride-and-minoxidil-together`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, last click; Bing export Dec 6, prev impressions >=10; GA4 organic-search session
- `/hair-loss/articles/hair-loss-treatment-cost`: Bing (Windsor) impressions >=10; Bing export Nov 30 click; GA4 organic-search session
- `/hair-loss/articles/hims-alternatives`: GA4 organic-search session
- `/hair-loss/articles/iron-deficiency-hair-loss`: Bing (Windsor) impressions >=10; Bing export Nov 30 click
- `/hair-loss/articles/is-happyhead-legit`: GA4 organic-search session
- `/hair-loss/articles/is-maximus-legit`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session; affiliate click
- `/hair-loss/articles/minoxidil-shedding-phase`: GA4 organic-search session
- `/hair-loss/articles/norwood-scale`: Bing export Nov 30 impressions >=10
- `/hair-loss/articles/topical-finasteride`: GA4 organic-search session
- `/hair-loss/articles/veradermics-vdphl01`: Bing export Nov 30 impressions >=10
- `/hair-loss/hims-vs-keeps`: Bing (Windsor) impressions >=10; Bing export Nov 30 click; GA4 organic-search session; affiliate click
- `/hair-loss/keeps-vs-happy-head`: GA4 organic-search session
- `/hair-loss/keeps-vs-ro`: GA4 organic-search session
- `/hair-loss/reviews`: section index (operator decision)
- `/hair-loss/reviews/keeps`: GA4 organic-search session
- `/hrt`: vertical hub (operator decision)
- `/hrt/articles`: section index (operator decision)
- `/hrt/articles/best-online-hrt-providers-compared`: GA4 sessions >=5
- `/hrt/articles/estrogen-patch-vs-pill`: Bing export Nov 30 impressions >=10
- `/hrt/articles/how-long-can-you-stay-on-hrt`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, prev impressions >=10; GA4 organic-search session; GA4 sessions >=5
- `/hrt/articles/hrt-and-libido`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session
- `/hrt/articles/hrt-side-effects`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session; GA4 sessions >=5
- `/hrt/articles/hrt-vs-birth-control`: Bing (Windsor) impressions >=10; Bing export Nov 30 click; GA4 organic-search session
- `/hrt/articles/is-winona-legit`: GA4 organic-search session
- `/hrt/articles/when-to-start-hrt`: GA4 organic-search session
- `/hrt/midi-vs-winona`: Bing export Nov 30 click
- `/hrt/reviews`: section index (operator decision)
- `/hrt/reviews/gala`: GA4 organic-search session
- `/hrt/reviews/midi`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session; GA4 sessions >=5
- `/online-therapy`: vertical hub (operator decision); affiliate click
- `/online-therapy/articles`: section index (operator decision)
- `/online-therapy/articles/does-betterhelp-take-insurance`: GA4 organic-search session
- `/online-therapy/articles/free-and-low-cost-therapy-options`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/online-therapy/articles/is-talkiatry-legit`: Bing export Nov 30 impressions >=10; GA4 organic-search session; GA4 sessions >=5
- `/online-therapy/reviews`: section index (operator decision)
- `/trt`: vertical hub (operator decision); GA4 sessions >=5; affiliate click
- `/trt/articles`: section index (operator decision)
- `/trt/articles/best-online-trt-clinics-compared`: GA4 sessions >=5
- `/trt/articles/can-you-stop-trt`: Bing (Windsor) impressions >=10; Bing export Nov 30 impressions >=10
- `/trt/articles/is-trt-bad-for-you`: Bing export Nov 30 click
- `/trt/articles/testosterone-injections-vs-cream-vs-oral`: GA4 organic-search session
- `/trt/articles/testosterone-levels-by-age`: GA4 sessions >=5
- `/trt/articles/trt-results-timeline`: Bing export Nov 30 impressions >=10
- `/trt/articles/trt-side-effects`: Bing (Windsor) click; Bing export Nov 30 click
- `/trt/articles/what-is-trt`: Bing (Windsor) impressions >=10; Bing export Nov 30 impressions >=10; Bing export Dec 6, last impressions >=10
- `/trt/cheapest-online-trt`: GA4 AI-assistant session
- `/trt/hone-vs-dudemeds`: GA4 organic-search session
- `/trt/hone-vs-maleexcel`: GA4 organic-search session
- `/trt/maximus-vs-hims`: Bing export Nov 30 click
- `/trt/reviews`: section index (operator decision)
- `/trt/reviews/dudemeds`: GA4 organic-search session
- `/trt/reviews/hims`: GA4 organic-search session
- `/trt/reviews/marek`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session
- `/trt/reviews/maximus`: GA4 organic-search session
- `/weight-loss/altrx-vs-embody`: GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/weight-loss/altrx-vs-ro`: GA4 organic-search session; GA4 sessions >=5
- `/weight-loss/altrx-vs-trimrx`: Bing (Windsor) impressions >=10; Bing export Nov 30 click
- `/weight-loss/altrx-vs-wellmedr`: GA4 organic-search session; affiliate click
- `/weight-loss/articles`: section index (operator decision); GA4 sessions >=5
- `/weight-loss/articles/altrx-cost`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/weight-loss/articles/best-mounjaro-alternatives`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, prev click; GA4 organic-search session; GA4 sessions >=5
- `/weight-loss/articles/best-ozempic-alternatives`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, prev click; GA4 organic-search session; GA4 sessions >=5
- `/weight-loss/articles/best-wegovy-alternatives`: Bing (Windsor) impressions >=10; Bing export Nov 30 impressions >=10; GA4 organic-search session
- `/weight-loss/articles/can-you-get-ozempic-without-doctor`: Bing export Nov 30 click
- `/weight-loss/articles/directmeds-cost`: GA4 organic-search session
- `/weight-loss/articles/embody-cost`: Bing export Nov 30 click; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/weight-loss/articles/embody-tirzepatide-review`: Bing export Nov 30 click; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/weight-loss/articles/first-month-weight-loss-medication`: Bing export Nov 30 click
- `/weight-loss/articles/foundayo-vs-wegovy-pill`: Bing (Windsor) impressions >=10; Bing export Nov 30 click; GA4 sessions >=5
- `/weight-loss/articles/glp1-after-65-medicare`: GA4 organic-search session
- `/weight-loss/articles/glp1-true-cost-month-1-vs-year-one`: GA4 AI-assistant session
- `/weight-loss/articles/glp1-weight-loss-for-women`: Bing export Nov 30 click; GA4 organic-search session
- `/weight-loss/articles/glp1-weight-loss-online-complete-guide`: GA4 organic-search session
- `/weight-loss/articles/glp1-with-insurance`: GA4 organic-search session
- `/weight-loss/articles/how-long-for-semaglutide-to-work`: GA4 organic-search session
- `/weight-loss/articles/is-altrx-legit`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, last impressions >=10; Bing export Dec 6, prev impressions >=10; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/weight-loss/articles/is-ro-legit`: Bing export Nov 30 impressions >=10
- `/weight-loss/articles/is-trimrx-legit`: Bing export Nov 30 click; GA4 organic-search session
- `/weight-loss/articles/medvi-alternatives`: GA4 organic-search session
- `/weight-loss/articles/mounjaro-vs-ozempic`: Bing export Nov 30 impressions >=10
- `/weight-loss/articles/ro-cost`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, last impressions >=10; Bing export Dec 6, prev click; GA4 organic-search session; GA4 sessions >=5
- `/weight-loss/articles/semaglutide-cost-per-month`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, last impressions >=10; Bing export Dec 6, prev click; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/weight-loss/articles/tirzepatide-vs-semaglutide`: Bing export Nov 30 impressions >=10; GA4 organic-search session
- `/weight-loss/articles/trimrx-alternatives`: Bing (Windsor) impressions >=10; Bing export Nov 30 impressions >=10; GA4 organic-search session
- `/weight-loss/articles/trimrx-cost`: GA4 organic-search session
- `/weight-loss/articles/weight-loss-medication-without-insurance`: Bing export Dec 6, last click; Bing export Dec 6, prev click; GA4 organic-search session
- `/weight-loss/articles/wellmedr-alternatives`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session
- `/weight-loss/articles/wellmedr-cost`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, last click; Bing export Dec 6, prev click; Google impressions >=10; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/weight-loss/articles/zepbound-vs-wegovy`: Bing export Nov 30 click; Bing export Dec 6, last click; Bing export Dec 6, prev click; GA4 organic-search session
- `/weight-loss/articles/zepbound-vs-wegovy-vs-ozempic`: Bing export Nov 30 impressions >=10
- `/weight-loss/eden-vs-embody`: GA4 organic-search session
- `/weight-loss/eden-vs-ro`: GA4 organic-search session
- `/weight-loss/embody-vs-altrx-vs-wellmedr`: GA4 organic-search session
- `/weight-loss/embody-vs-ro`: GA4 organic-search session; affiliate click
- `/weight-loss/embody-vs-wellmedr`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, last click; Bing export Dec 6, prev impressions >=10; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/weight-loss/glp1-pills-vs-injections`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session; GA4 sessions >=5
- `/weight-loss/glp1-provider-comparison`: GA4 organic-search session
- `/weight-loss/how-we-rank`: GA4 organic-search session
- `/weight-loss/medvi-vs-altrx`: Bing export Nov 30 click; GA4 organic-search session
- `/weight-loss/medvi-vs-wellmedr`: Google impressions >=10
- `/weight-loss/ozempic-alternatives`: Bing export Nov 30 impressions >=10
- `/weight-loss/retatrutide-weight-loss`: Bing (Windsor) impressions >=10; Bing export Nov 30 click
- `/weight-loss/reviews`: section index (operator decision)
- `/weight-loss/reviews/embody`: Bing (Windsor) click; Bing export Nov 30 click; Bing export Dec 6, last click; Bing export Dec 6, prev click; Google impressions >=10; GA4 organic-search session; GA4 sessions >=5; affiliate click
- `/weight-loss/reviews/medvi`: Bing export Nov 30 impressions >=10
- `/weight-loss/reviews/ro`: Bing (Windsor) click; Bing export Nov 30 click; GA4 organic-search session
- `/weight-loss/reviews/sprout`: GA4 organic-search session
- `/weight-loss/reviews/trimrx`: GA4 organic-search session
- `/weight-loss/ro-vs-wellmedr`: Bing export Nov 30 click; Google impressions >=10; GA4 organic-search session
- `/weight-loss/tirzepatide`: affiliate click
- `/weight-loss/trimrx-vs-wellmedr`: Google click; GA4 organic-search session
- `/weight-loss/weight-loss-pills`: Google impressions >=10; GA4 sessions >=5
- `/weight-loss/wellmedr-vs-embody-vs-trimrx`: Bing export Nov 30 click
