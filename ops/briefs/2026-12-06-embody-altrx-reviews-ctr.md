# Brief: turn "embody reviews" and "altRx reviews" impressions into clicks (titles, descriptions, on-page gaps)

- Date: 2026-12-06 · Author: Cleo · Status: ready · Next: Sloane (meta now, sections after), Atlas (evidence items in section 7), Felix QA
- Answers: operator-approved follow-up to the Bing CTR diagnosis. Refresh of existing pages, not a new article; it counts as one of this week's one-to-two articles if the on-page sections ship.
- Data: Bing Webmaster Compare exports uploaded Dec 6, 2026 (keywords and pages). Window confirmed by the operator's screenshot: "Last" = Nov 29 to Dec 4, 2026, "Prev" = Nov 17 to 22, 2026. Six days each. Nothing here is month-over-month. Figures are rounded; the raw exports are not reproduced.
- GSC and GA4: not connected in this session. Ahrefs: Free plan, no data (0 workspace units). Keyword Tool (guest): 34 of 120 daily requests used after this brief; strings only, no volumes.
- Repo state read: `origin/main` at 9fe8119, cross-checked against the live pages (fetched Dec 6, 2026; live title, description and H1 match the repo on all seven pages).
- Price evidence: `ops/research/2026-12-06-price-pass.md` (Atlas, on branch `origin/research/price-pass-2026-12-06`, not yet on main). The index on main still reads Dec 3 (altRx) and Dec 4 (embody, welludr).

## 1. Decision

1. Ship new meta for `/weight-loss/reviews/embody` and `/weight-loss/reviews/altrx` together with the Dec 6 price update. That is a strings-only change, so reviewer bylines stay.
2. Do not expect much from it. Both pages sit at position 7 to 8. The real lever is the page itself: both titles promise "complaints" and neither page has a complaints section. Build that section from evidence we already hold (section 6).
3. Leave the `is-embody-legit` and `is-altrx-legit` titles alone. They are not the pages ranking for these queries, and "Legit or a Scam?" stays.

## 2. Which page ranks (we now have page-level data)

| Query family | Page Bing ranks | Confidence | Why |
|---|---|---|---|
| "embody reviews" (about 135 impressions, 0 clicks, position about 7.6) | `/weight-loss/reviews/embody` (about 200 impressions, 1 click, position about 7.1) | Medium-high | The query's position matches the review page, not `is-embody-legit`, which sits at about 4.7 in the same window. The export has no query-by-page join, so this is inference, not proof. |
| "altrx reviews", "altrx reviews and complaints", "alt rx" (about 95 impressions together, 0 clicks, positions 7 to 9) | `/weight-loss/reviews/altrx` (about 170 impressions, 0 clicks, position about 7.8) | High | `is-altrx-legit` had about 13 impressions in the window; it cannot be carrying 95. |

`is-embody-legit` moved from about 8.1 to about 4.7 between the two six-day windows and earns about 2% CTR. That is the page working as designed. It is out of scope for a title change.

Baseline check before calling anything a trend: "embody reviews" has been a zero-click page-one query since October (code comment of Oct 2026: about 410 impressions at position 6, 0 clicks; Nov 16 brief: about 430 review-intent impressions, 2 clicks, Oct 19 to Nov 15). The title was changed three times in that period (Oct, Nov 16, Nov 27). Zero clicks survived all three. That is the strongest evidence that the title is not the main problem.

## 3. Target and intent

- Queries: "embody reviews", "embody reviews and complaints", "embody glp-1 reviews", "embody reviews reddit"; "altrx reviews", "altrx reviews and complaints", "alt rx", "altrx reviews reddit" (phrasing from Bing suggestions, Keyword Tool guest, Dec 6, 2026; no volumes available).
- Intent: commercial investigation, with a strong "what do actual customers say" component. The searcher's real question: "What goes wrong with this company, how often, and can I get my money back?"
- "embody" is an ambiguous word on Bing (suggestions include a chair, a film and skincare). "GLP-1" or "Weight Loss" in the title pre-qualifies the click and must stay.

## 4. What ranks today

Read by WebSearch on Dec 6, 2026 (US results, not a Bing rank check; Ahrefs SERP data unavailable on the Free plan). Both result sets are dominated by the third-party review platform's own profile pages, across many country subdomains, plus one consumer complaint board for altRx. Competitor articles read for the Nov 16 brief (talktomira, top10) are in `ops/research/embody-review-refresh.md`.

What this means: the searcher gets user reviews, star scores and complaint counts above us. We cannot show or cite that platform's data at all (house rules section 4, `ops/trustpilot-removal-rules.md`). The operator's suggestion of a "Trustpilot/BBB/Reddit summary" therefore becomes a BBB, Reddit, Facebook and provider-terms summary. No Trustpilot rating, count, quote or name, including in titles and descriptions.

## 5. Titles and descriptions

Rules applied: titles 50 to 60 characters, descriptions 120 to 160; every figure is in the Dec 6 price pass or already on the page; no review counts or ratings; embody's $49 is shown under embody's own "Cyber Week" banner, so the copy states the price and the date read and says nothing about a sale ending or continuing. The date in each description is the date of that week's price re-read; if the ship date moves, the date moves with it.

### 5a. `/weight-loss/reviews/embody`

Before (repo and live):
- Title: "embody Weight Loss Reviews 2026: Complaints & $49 Sale Price" (60)
- Description: "embody weight loss reviews: we checked the $49 sale price (read Nov 26, 2026), the refund rule in its Terms and sorted the complaints. The catches first." (152)
- H1: "embody Reviews"
- Top-of-page answer ("The bottom line"): "embody is a real telehealth operation. The price is low and flat: $49/month semaglutide and $99/month tirzepatide on the homepage on November 26, 2026 and in embody's pricing section on November 29, 2026 (the same as on November 16), with embody's Terms listing $79 and $129 monthly and $49 and $99 on the 12-month bundle, so confirm the plan at checkout. Both medicines are compounded and not FDA-approved. The money rule matters most: payments are non-refundable, bundles are sold as one purchase, and if you are not approved you get back the unused portion less the consult and review. ..."

Problems: "Sale Price" (operator flag); the read date is ten days old; "sorted the complaints" promises more than the page has: there is no complaints section, and on the live page the word appears only in the title and twice inside the Reddit block (one recurring shipping complaint is summarised there).

| | Option | Chars |
|---|---|---|
| Title A | embody GLP-1 Reviews 2026: $49/mo Price, Refund Rule, Reddit | 60 |
| Title B | embody Reviews 2026: GLP-1 Complaints, Refunds, $49/mo Price | 60 |
| Description A | embody reviews for GLP-1 weight loss: $49/mo semaglutide and $99 tirzepatide on its site (read Dec 6, 2026), the refund rule and what Reddit users say. | 151 |
| Description B | embody reviews and complaints: what Reddit and Facebook users report, the refund and 72-hour cancel rules, and the $49/mo price we read on Dec 6, 2026. | 151 |

Support on the page: $49 and $99 (price pass Dec 6: "FLAT RATE AT $49/month", "FLAT RATE AT $99/month"); refund rule and 72-hour cancellation (FAQ and bottom line, refund policy updated Aug 25, 2026); Reddit and Facebook sections exist on the page.

Recommended: **Title A + Description A now** (true of the page as it stands). Switch to **Title B + Description B only when the complaints section in 6a is live**. Neither description has room for "not FDA-approved"; the page states it in the first screen.

### 5b. `/weight-loss/reviews/altrx`

Before (repo and live):
- Title: "altRx Reviews & Complaints 2026: Is the $89 Plan Worth It?" (58)
- Description: "altRx (alt rx) reviews: plans from $89 semaglutide and $149 tirzepatide (site, read Dec 3, 2026), brand-name Ozempic, shipping and the complaints." (146)
- H1: "altRx Reviews"
- Top-of-page answer ("The bottom line"): "As of Dec 3, 2026, altRx is a legitimate, operating self-pay telehealth membership: OpenLoop clinicians, four named 503A pharmacies, 50 states and DC. It sells compounded semaglutide at $89/month and tirzepatide at $149/month, which are not FDA-approved. An FDA marketing warning letter dated June 8, 2026 is on record, and altRx's policy is strict: all payments are final and non-refundable. Best for price-driven buyers comfortable with compounded medication (altRx site, read Dec 3, 2026)."

The current title already matches the queries word for word, and the page ranks for "altrx reviews and complaints". Removing "Complaints" would risk that ranking, so both options keep it. The gain from a rewrite here is small.

| | Option | Chars |
|---|---|---|
| Title A | altRx Reviews & Complaints 2026: $89/mo Plan & Refund Rules | 59 |
| Title B | altRx (alt rx) Reviews 2026: Complaints, $89/mo & Refunds | 57 |
| Description A | altRx reviews and complaints: $89/mo semaglutide and $149 tirzepatide (read Dec 6, 2026), non-refundable payments, the 72-hour cancel rule and Reddit. | 150 |
| Description B | altRx (alt rx) reviews: what Reddit users say, the June 2026 FDA warning letter, non-refundable payments and $89/mo compounded semaglutide (Dec 6, 2026). | 153 |

Support: $89 and $149 (price pass Dec 6, home and product pages, no promo banner); non-refundable payments and 72-hour rule (refund policy updated Aug 25, 2026, read Dec 3); FDA warning letter dated June 8, 2026 (read on the FDA page Dec 3); Reddit section on the page.

Recommended: **Title A + Description A**. Description B is accurate but puts the warning letter in the snippet for a partner; house rules ask for complaints in proportion, so that one is the operator's call, not mine. The complaints section (6b) is the priority for this page because the title already promises it.

### 5c. `is-embody-legit` and `is-altrx-legit`: no title change

Current titles: "Is embody Legit or a Scam? We Checked the Pharmacy & Refunds" (60) and "Is altRx Legit or a Scam? Prescribers, Pharmacy & Catches" (57). Keep both.

One accuracy fix worth making when Sloane is in the file, description only, for `is-embody-legit`. The current description lists "Its LegitScript seal" as if confirmed and ends "Plus the complaints"; the page says we could not verify the seal and has no complaints section. Replacement (153): "Is embody legit or a scam? 503A pharmacies, a licensed prescriber, a seal we could not verify and a partial refund if you're not approved. What to check." This page carries Dr. Dolapihilla's Dec 1 review; a description-only change does not rewrite it.

## 6. What a snippet change can do at position 7 to 8, and what moves the ranking

Honest estimate, from our own Bing data only (no industry curve quoted):
- In the Nov 29 to Dec 4 window our pages at positions 3.6 to 6.5 earned roughly 2 to 4% CTR; pages at 7 to 8 earned 0 to 0.5%.
- In the longer export uploaded Nov 30 (window not stated in the file), the two review pages earned about 0.35% and 0.7% at positions 6.7 to 7.3, while the two legit pages earned about 0.9% and 2.35% at similar positions.
- Realistic for a snippet-only change at 7 to 8: about 0.5 to 1.5% CTR. On roughly 170 to 200 impressions per six days that is 1 to 3 clicks per page per six days, so somewhere around 5 to 15 clicks a month per page. This is an estimate from small samples, not a forecast.
- Moving to position 4 to 5 at our observed 2 to 4% would roughly double or triple that. Position is the lever; the snippet is the multiplier.

Why the pages sit at 7 to 8 for "reviews" queries: the results above us are user-review pages. Our pages lead with a price-and-terms paragraph and put Reddit and Facebook near the bottom. A "reviews" searcher has to scroll past pricing, legitimacy and features to find what people say.

### 6a. On-page additions for Sloane: embody review

| # | Addition | Evidence |
|---|---|---|
| 1 | New H2 "embody complaints: what people report and what the terms say". Three to five items, each one a reported problem paired with the rule that governs it: refunds (non-refundable, partial if not approved), the 72-hour cancellation window, no guaranteed delivery timeline, which plan the $49 applies to (Terms list $79 monthly), sign-up pressure points. Positives alongside, in proportion. | Held: refund policy and Terms reads on the page; Reddit and Facebook captures on the page; the sign-up pressure section on `is-embody-legit`. Not usable: the counted complaint table in `ops/research/embody-review-refresh.md` section D if it was built from the removed review platform (Atlas to confirm provenance). |
| 2 | Rewrite "The bottom line" as a review summary: one verdict sentence, then "what users like" and "what users complain about" in two short lines, then price and date. The current paragraph is three date stamps before the first opinion. | Held (same facts, reordered). Update the price sentence to the Dec 6 read. |
| 3 | Move "What Reddit says" and the Facebook block up, directly after the bottom line and before the product carousel, as on `is-embody-legit`. | Held. Layout change in `review-page.tsx`. |
| 4 | Short "What signing up looks like" paragraph linking to the first-hand walkthrough on `is-embody-legit` (do not duplicate the carousel; it is deliberately on one page). | Held: `embody-signup` gallery, operator screenshots Dec 4. |
| 5 | BBB paragraph: rating, accreditation status, complaint count, date read. | Needs Atlas. bbb.org returned 403 through our proxy on Nov 22; likely needs an operator screenshot. The only figure we hold is second-hand (a competitor's Sep 30 page) and must not be used. |
| 6 | Refresh the Reddit capture with any threads since the last capture, dated. "embody reviews reddit" is a suggested query. | Needs Atlas. |
| 7 | FAQ additions from question mining (Keyword Tool, Google, Dec 6): "Does embody charge a membership fee?" (held: "No membership or hidden fees", Dec 6), "Does embody have pills?" (held: injectables only), "How do I cancel my embody subscription?" (held), "Does embody have an app?" (needs Atlas). | Mixed, as marked. |
| 8 | Check the FAQ sentence "Reviewers in the 96 reviews we store report 2 to 8 days." If those stored reviews came from the removed platform, delete the sentence under the removal rules. | Felix or Atlas to confirm provenance. I could not tell from the repo. |

### 6b. On-page additions for Sloane: altRx review

| # | Addition | Evidence |
|---|---|---|
| 1 | New H2 "altRx complaints: what people report and what the policy says". Items: non-refundable payments, the 72-hour cancellation rule, 4 to 5 business day shipping and pharmacy delays, price after the first month (altRx's page says "No Price Hike"), the FDA marketing warning letter stated once and factually. | Held: Dec 3 re-verification on the page, Dec 6 price pass, the Reddit capture (a commenter's payment-method concern is already quoted on the page). |
| 2 | Same bottom-line restructure as embody: verdict, what users like, what users complain about, then price and date (update to Dec 6). | Held. |
| 3 | Move "What Reddit says about altRx" up, after the bottom line. | Held. |
| 4 | BBB paragraph and the consumer complaint board that ranks for this query: rating, counts, date read. | Needs Atlas; expect blocked hosts and an operator screenshot. |
| 5 | FAQ additions from question mining (Keyword Tool, Google, Dec 6): "Are altRx and embody (or TrimRx, or Trinity) the same company?" (held: the FDA letter names Trinity HealthCare Supply, LLC dba altRx; `is-altrx-legit` has the section, link to it), "Does altRx charge a membership fee?" and "Does altRx go up in price?" (held: Dec 6 page wording), "Can altRx ship to my state?" (held: 50 states and DC, terms May 6, 2026), "Does altRx have the Wegovy pill?", "Does altRx come with needles?", "How do I contact altRx?" (all three need Atlas). | Mixed, as marked. |
| 6 | Consistency: `is-altrx-legit` says "pause or cancel anytime" and names physician, PA or NP review; the review page says 72 hours before billing and non-refundable (Dec 3 evidence). Align the legit page to the Dec 3 read. | Held. Note this rewrites text on a page with a logged Oct 30 review. |
| 7 | The trust strip line "Trusted by 125k+ Americans" is an operator-supplied brand claim shown without attribution. Either attribute it to altRx with a date or drop it. | Operator decision. |

## 7. Evidence requests for Atlas

1. BBB profile for embody (joinem.co / Modern Metabolic Medicine, Inc.) and for altRx (Trinity HealthCare Supply, LLC): rating, accreditation, complaint count and period, date read, screenshot. Say plainly if blocked.
2. Provenance of the complaint taxonomy in `ops/research/embody-review-refresh.md` section D and of the "96 reviews we store": removed platform or not.
3. New Reddit threads on embody and altRx since the last capture, with thread IDs and dates.
4. The FAQ items marked "needs Atlas" above (embody app; altRx Wegovy pill, needles, contact details).
5. For section 8: ro's current membership and medication prices from ro.co, and brand-name semaglutide list prices from the manufacturer's own page, both dated.

## 8. Second section: three cost pages from the same export

Small numbers, six-day windows: a move from 9 clicks to 4 is within noise. The patterns worth acting on are the titles, not the deltas.

### 8a. `/weight-loss/articles/wellmedr-cost` (position about 4.5 to about 3.6; clicks 9 to 4)

Before: title "welludr (formerly wellmedr) Cost 2026: Plans and Billing" (56); description "What welludr (formerly wellmedr) charges for compounded semaglutide and tirzepatide, how billing and plan terms work, and what to check before you pay." (151); H1 "welludr (formerly wellmedr) Cost 2026: The $35/Month Math".

The Nov 25 pass took the number out of the title. Our own rule says a specific number beats adjectives, and the page now ranks higher with a lower CTR. The top query in the keyword export is still the old name, so one option leads with it.

| | Option | Chars |
|---|---|---|
| Title A | wellmedr (now welludr) Cost 2026: $35/mo Price & Billing | 56 |
| Title B | wellmedr/welludr Cost 2026: $35 Semaglutide, $65 Tirzepatide | 60 |
| Description A | welludr (formerly wellmedr) lists compounded semaglutide at $35/mo and tirzepatide at $65 (promo prices, read Dec 6, 2026). How billing and refunds work. | 153 |
| Description B | What wellmedr, now welludr, costs: $35/mo semaglutide and $65 tirzepatide on its site Dec 6, 2026 (promo prices), plus billing terms. Not FDA-approved. | 151 |

Support: $35 and $65 confirmed Dec 6 under welludr's own "Holiday Savings" banner, no end date shown, so "promo prices" with the date and no claim about duration. Recommended: **Title A + Description B**.

### 8b. `/weight-loss/articles/semaglutide-cost-per-month` (impressions about 19 to about 150, 0 clicks, position about 4.9)

Before: title "Semaglutide Cost Per Month (2026): $49 vs $1,150+" (49); description "Compounded semaglutide costs far less per month via telehealth; brand-name Ozempic or Wegovy runs $1,150-$1,600 without insurance. Full real-price breakdown." (156); H1 "How Much Does Semaglutide Cost Per Month in 2026?".

Problems beyond CTR: the title's $49 is not the lowest price in our index ($35 at welludr); the title and description say $1,150 to $1,600 for brand-name while the page body says Ozempic about $900 to $1,000 and Wegovy $1,300 to $1,400. The body was last updated Sep 15. The impression jump suggests Bing started testing the page on a broader query; we need the query export to know which.

| | Option | Chars |
|---|---|---|
| Title A | Semaglutide Cost Per Month 2026: $35, $49 or $89 Compounded | 59 |
| Title B | Semaglutide Cost Per Month 2026: 3 Verified Prices From $35 | 59 |
| Description A | Compounded semaglutide per month: welludr $35, embody $49, altRx $89 on each site Dec 6, 2026 (the $35 and $49 are promo prices). Not FDA-approved. | 147 |
| Description B | What semaglutide costs per month: compounded plans at $35, $49 and $89 (read Dec 6, 2026), next to brand-name Ozempic at $1,149 a month at altRx. | 145 |

Support: all three compounded prices and altRx's Ozempic price are confirmed in the Dec 6 pass. No brand-name list price goes in the meta until Atlas reads the manufacturer's page. Recommended: **Title A + Description A**, and a **refresh request** for the body: reconcile the brand-name figures (three different ranges on one page) against a dated primary source.

### 8c. `/weight-loss/articles/ro-cost` (clicks 4 to 0, position steady at about 5.3)

Before: title "ro Weight Loss Cost 2026: $39 Membership + Year-One Total" (57); description "ro charges a $39 first-month membership, then $74-$149, plus medication: Wegovy pill $149 the first month, then $299. Your year-one total, worked out." (150); H1 "ro Weight Loss Cost 2026: The Membership Math Nobody Shows".

Every figure on this page dates from the Oct 4 read. Ro is not in the price index and was not in the Dec 6 pass. Under the standing rule no ro figure ships in a new title until Atlas re-reads ro.co.

| | Option | Chars | Condition |
|---|---|---|---|
| Title A | ro Weight Loss Cost 2026: Membership + Medication, Totaled | 58 | Number-free; safe if the two-charge structure still holds |
| Title B | ro Weight Loss Cost 2026: $39 to Start, Then the Real Bill | 58 | Only if the re-read confirms $39 |
| Description A | What ro's weight-loss program costs: a monthly membership plus the medication, billed separately. The year-one total, worked out for cash and insurance. | 152 | Number-free |
| Description B | (keep the current description) | 150 | Only if the re-read confirms $39, $74 to $149, $149 and $299 |

Recommended: **hold until the re-read**, then Title B + the current description if the figures stand, Title A + Description A if they moved and the body is being rewritten. This page carries a logged Oct 4 medical review; a body rewrite drops it until re-reviewed.

## 9. GA4 versus Bing for reviews/embody

GA4 showed 17 Bing sessions to `/weight-loss/reviews/embody` on Nov 29 to Dec 1. Bing Webmaster shows 1 click for the page for Nov 29 to Dec 4, a window that contains those three days. The date window therefore does not explain it. For scale, Bing reports about 45 clicks for the whole site on those three days (search performance overview export, Dec 5).

Possible explanations, none confirmed:
- Copilot or Bing chat referrals. They can arrive with a bing.com referrer and be counted by GA4 as Bing, while Bing Webmaster reports them under AI Performance, not Search clicks. The AI export we hold is site-level citations by day and cannot confirm this per page.
- Paid or partner traffic labelled bing in GA4 (source/medium other than bing / organic).
- GA4 attribution: sessions credited to Bing by last non-direct click, or sessions that viewed the page without landing on it.
- URL variants: clicks recorded by Bing under an apex, http or parameterised URL row rather than the www page row.
- Non-human traffic carrying a Bing referrer.

To settle it: GA4 landing page by session source/medium and full referrer for those three days, plus Bing's AI Performance page-level report for the same dates. If the Copilot explanation holds, this page is earning visits from AI answers that the Search CTR figure does not see, which changes how hard we should push the snippet versus citable structure.

## 10. Shipping rules for whoever picks this up

- Titles and descriptions with a price ship only with that week's price re-read. The Dec 6 pass covers embody, altRx and welludr; it is not on main yet, and the index dates on main are Dec 3 and Dec 4. Ship the meta with the index update, not before. Ro needs its own re-read.
- embody's $49 and $99: state the price and the date read. Do not write "sale price", "regular price", "ends", "still running" or "permanent". The Dec 6 funnel screens (struck-through figures, $79/$76/$73 tiers) were not re-read.
- Meta-only changes are strings in `REVIEW_SEO_OVERRIDES` and `ARTICLE_SEO_OVERRIDES`; they do not rewrite a page, so logged reviews stay. Adding the sections in 6a rewrites the embody review, which carries a logged Oct 30 review: the byline comes off until the reviewer has seen the new text. The altRx review already has no byline (dropped Dec 3). Request a re-review rather than backfilling.
- No Trustpilot data or name anywhere in the new copy. Compounded medicines are described as not FDA-approved on the page wherever a price appears.
- The year in titles follows the 2027 roll plan; do not hand-change it in this pass.
- Felix QA before merge; operator approves copy.
