# embody commitment wording, site-wide soften (operator option 2)
Date: 2026-11-29. Author: Felix. Status: ready for operator review (branch pushed, no PR, not merged).
Request: operator decision Nov 29 "Go with option 2". Replace embody "no commitment / month to month / cancel anytime, no contract" at $49/$99 with embody's own words: "flat monthly rate" and "pause or adjust at any time" (embody's site, read Nov 29, 2026). Scope: embody commitment/plan-length wording only.
Branch: claude/felix-embody-commitment-wording-1129 (from origin/main cae8be8).

## Result
- 198 lines changed in 26 files (table below). No price, ranking order, verdict winner, title or structure change.
- tsc clean. Build clean. seo-audit PASS (0 fails, 2 warns, same two warns as main).
- Crawl main vs branch, 475 sitemap URLs: status changes 0, canonical changes 0, title changes 0, H1 changes 0, sponsored-link count changes 0. One meta description changed (embody-tirzepatide-review, 153 -> 148 chars). 66 pages have changed visible text.
- Every dollar figure on the 66 changed pages is identical to main (only comma/punctuation tokens differ), so no computed total moved ($588, $1,188 and the rest unchanged).
- FAQPage schema: 47 pages have changed JSON-LD; none has an FAQ answer that is missing from the visible text where main had it (0 pages worse).
- 390px screenshots of /weight-loss/cheapest-glp1 and /weight-loss: no page overflow; the comparison table sits in its existing horizontal-scroll wrapper (640px min width, as on main).

## Counts by file (lines changed)
| File | Lines |
|---|---|
| src/data/brand-cluster-articles.ts | 39 |
| src/lib/config-store.ts | 26 |
| src/data/articles.ts | 24 |
| src/lib/three-way.ts | 18 |
| src/app/(main)/glp1-provider-comparison/page.tsx | 9 |
| src/data/pillar-glp1-online.ts | 9 |
| src/app/(main)/cheapest-glp1/page.tsx | 8 |
| src/data/embody-vs-ro-weight-loss.ts | 8 |
| src/data/glp1-weight-loss-medications-guide.ts | 8 |
| src/components/pages/battle-page.tsx | 7 |
| src/lib/price-index.ts | 7 |
| src/app/(lp)/[battleSlug]/go/[slug]/page.tsx | 5 |
| src/components/pages/article-page.tsx | 4 |
| src/data/glp1-coverage-2027.ts | 4 |
| src/app/(main)/glp1-pills-vs-injections/page.tsx | 3 |
| src/app/(main)/how-to-choose-a-glp1-provider/page.tsx | 3 |
| 10 files with 1-2 lines each (glp1-cost-calculator, battle-sticky-cta, editorial-content, native-funnel, tirzepatide-price-table, verified-prices-glance, glp1-providers-same-company, sections-b, stopping-weight-regain, chatbot, holiday-offers) | 17 |

## Superlative / ranking-like lines changed (before -> after)
No hub order changed. Where welludr (or Collective at $69 tirzepatide) is lower, no "cheapest" claim is left for embody; embody's superlative was removed rather than handed to another provider.
| Where | Before | After |
|---|---|---|
| price-index embody `edge` (price tables, funnel lead) | Cheapest with no commitment - month to month, free expedited delivery (no timeline guaranteed) | Flat monthly rate; free expedited delivery (no timeline guaranteed) |
| cheapest-glp1 intro (meta-free body) | The cheapest with no commitment is embody at $49/month, month to month, on its Black Friday sale | embody lists a flat monthly rate of $49/month on its Black Friday sale (read Nov 26, 2026), and says you can pause or adjust at any time |
| cheapest-glp1 tirzepatide | embody is the cheapest month-to-month option at $99/month | embody lists a flat monthly rate of $99/month (it says you can pause or adjust at any time) |
| cheapest-glp1 hub paragraph | If you don't want a commitment, embody is the cheapest month to month at $49/$99 | If you want a flat monthly rate, embody lists $49/$99 ... and says you can pause or adjust at any time |
| cheapest-glp1 comparison table row | "Cheapest month-to-month" $49/mo / $99/mo (embody) | "embody flat monthly rate" $49/mo / $99/mo (embody) |
| cheapest-glp1 FAQ "catch" | Month-to-month flexibility costs a little more (embody ...) | A flat monthly rate costs a little more (embody ...; embody says you can pause or adjust at any time) |
| cheapest-glp1 12-month table | $49 x 12 (promo), month to month | $49 x 12 (promo), flat monthly rate |
| tirzepatide guide CTA (article-page) | Cheapest with no commitment: embody | Flat monthly rate: embody |
| glp1-provider-comparison card | advantage "Cheapest with no commitment; fastest shipping"; pros "Cheapest no-commitment price here"; "the cheapest way on this page to try a compounded GLP-1 without committing" | "Flat monthly rate; fastest shipping"; "Flat monthly rate; pause or adjust any time (embody's words)"; "a low-cost way on this page to try a compounded GLP-1: a flat monthly rate (embody says you can pause or adjust at any time)" |
| pillar-glp1-online | row "Cheapest no-commitment price"; "the lowest no-commitment price"; "Our pick for a first course with no commitment" | "Flat monthly rate (embody says you can pause or adjust at any time)"; "a flat monthly rate"; "... at a flat monthly rate (embody says ...)" |
| articles.ts | "Best no-commitment: embody"; "is the no-commitment pick" (x2); "Which Ro alternative has no commitment?" (H2); "the no-commitment version" | "Flat monthly rate: embody"; "is the flat-monthly-rate pick"; "Which Ro alternative has a flat monthly rate?"; "the flat-monthly-rate alternative" |
| glp1-coverage-2027 | embody is the cheapest with no commitment and ships in one to two days | embody lists a flat monthly rate and ships in one to two days |
| same-company article | Lowest price without a commitment: embody | A flat monthly rate that embody says you can pause or adjust at any time: embody |
| embody-vs-ro article | lowest no-commitment price (Best for); "The cheapest with no commitment was embody at $49"; "the lowest price with a month-to-month term we have confirmed in writing" | a flat monthly rate; "embody was $49 a month at a flat monthly rate"; "a flat monthly rate, and embody says you can pause or adjust at any time (embody's site, read Nov 29, 2026)" |
| three-way (3 trios, FAQs) | "none of them asks for a commitment"; "No - all three bill month to month"; "Which is best if I don't want a commitment? embody - ... cancel anytime"; "embody carries the least commitment risk"; "If you want month-to-month terms in writing, embody is the right second choice" | "each lists a flat monthly price"; "Check each provider's terms before you pay. embody lists a flat monthly rate, says you can pause or adjust at any time ..."; "embody - $49/month flat, and embody says you can pause or adjust at any time (embody's site, read Nov 29, 2026) ..."; "embody offers a flat $49/month, says you can pause or adjust ..."; "If you want a flat monthly rate, embody is the right second choice" |
| brand-cluster | "the cheapest with no long-term plan"; "lowest no-commitment price on compounded tirzepatide"; "the anti-commitment pick"; H2 "Pay $14 more for freedom: embody"; "the cleanest exit"; "Cheap + no commitment" / "Semaglutide, no commitment" / "Zero commitment" table labels | "a flat monthly rate"; "a flat monthly rate on compounded tirzepatide"; "the flat-rate pick"; "Pay $14 more for a flat monthly rate: embody"; "a simple option"; "Cheap + flat monthly rate" / "Semaglutide, flat monthly rate" / "Flat monthly rate" |
| config-store seeded battles | calibrate-vs-embody "Commitment Required" explanation "embody is month-to-month ... you can test the waters" and "Cancel anytime (embody)"; eden-vs-embody subtitle "Two no-commitment ... providers", intro/verdict "Both are month to month with no long-term contract"; found/embody-vs-ro/trimrx "cancel anytime (embody)" | embody lists a flat monthly rate and says you can pause or adjust at any time (embody's site, read Nov 29, 2026); subtitle "Two flat-price ..."; Eden stays "month to month with no long-term contract" (Eden's own terms), embody gets the flat-rate wording; "pause or adjust any time (embody's words)". Winner fields untouched. |
| battle sticky bar (battle-sticky-cta.tsx) | "Cancel anytime" shown on every battle page, including all embody pairings | "Review plan terms" when embody is one of the pair; other pairs unchanged |

## Structured fields (price-index.ts) and what they drive
| Field | Before | After | Drives |
|---|---|---|---|
| embody `commitment` | None - month to month, cancel anytime | Flat monthly rate; embody says you can pause or adjust at any time (embody's site, read Nov 29, 2026) | Display only: Commitment column (price tracker, verified-prices table, statistics page, glp1-prices.csv, chatbot context, true-cost table and "(...)" reading, go-page facts). Not used for totals. Cost calculator only tests `/12-month/` on it; embody does not match, as before. |
| `verified-prices-glance` `noCommit` | regex `/none|no membership|month to month|cancel anytime/` on `commitment` | added `|pause or adjust` | LOGIC. It counts providers for the sentence "N of M providers ...". Without the change embody would drop out and 7 of 8 would read 6 of 8. I kept the count at 7 of 8 (crawl confirms) and reworded the sentence from "sell month to month with no long-term plan" to "list a monthly price with no long-term plan stated" because the old wording named embody's plan. That edit touches every provider's sentence by one clause; flagged for you. |
| embody `edge` | Cheapest with no commitment - month to month, ... | Flat monthly rate; free expedited delivery ... | Display only (price cards, funnel lead line, go page). |
| semaglutide/tirzepatide `note` | "sale price, flat month to month" | "sale price, flat monthly rate" | Display. true-cost.ts reads `note` for "promo", "reg. $", "starting price", "% off month one", "$N at checkout"; none of these are touched, so year totals are unchanged. |
| price change `moves[].condition` (Oct 28 entry) | "month to month, no commitment" | "flat monthly rate" | Display chip and glp1-price-changes.csv column. |

Public CSVs (glp1-prices.csv, glp1-price-changes.csv) carry the new labels.

## Titles and meta descriptions
- Titles containing the phrases about embody: none (the only title hit is TrimRx, "Is TrimRx (Trim Rx) Legit? The No-Contract GLP-1 Model", out of scope). Nothing left for your decision.
- Meta descriptions: embody-tirzepatide-review "$99/month, month to month, shipped cold ..." -> "$99/month, flat rate, shipped cold ..." (148 chars). No other embody description used the phrases.
- Left as is, other providers: embody-vs-trimrx and wellmedr-vs-embody-vs-trimrx descriptions say "TrimRx ... no contract" (TrimRx's wording).

## Store-served pages that still show the old wording after deploy
Method: pulled live /api/public-config (Nov 29), searched every article, battle and review for the old phrases within reach of "embody", then classified by the merge code in config-store.ts (brand-cluster = code-authoritative, codeAuthoritativeGuides/Reviews/Battles, CODE_NEWER_* via codeOverStored). Reasoned from code, not from a Blob stand-in run.
Articles served from the stored copy (not in any code-wins set), old wording will remain until the stored copy is updated:
- /weight-loss/articles/zepbound-price-online
- /weight-loss/articles/glp1-true-cost-month-1-vs-year-one
- /weight-loss/articles/what-100-to-200-a-month-gets-you-glp1
- /weight-loss/articles/wegovy-pill-price-online
- /weight-loss/articles/glp1-weight-loss-online-complete-guide
- /weight-loss/articles/stopping-glp1-weight-regain-complete-guide
- /weight-loss/articles/glp1-microdosing-complete-guide
- /weight-loss/articles/glp1-coverage-2027-employers-dropping
- /weight-loss/articles/are-altrx-embody-welludr-same-company
Battle served from the stored copy for everything except verdict/winner points/categories: /weight-loss/eden-vs-embody (stored subtitle, intro, comparison rows keep old wording; the verdict and categories come from code).
Stored-only text with no code counterpart (old wording, not editable from here): /weight-loss/embody-vs-altrx ("No long-term commitment required" in the stored pros). The legacy article embody-weight-loss-review (stored "month-to-month with no long-term contracts") 301s to /weight-loss/reviews/embody, so it is not reachable.
Pages that do pick up the change in production (code wins): all brand-cluster articles, best-tirzepatide-online, glp1-weight-loss-medications-guide, embody-vs-ro-weight-loss, and the CODE_NEWER battles/articles listed in config-store.ts, plus all code-rendered pages (cheapest-glp1, glp1-provider-comparison, three-way pages, price tracker, standalone go pages).

## Residual grep (embody, forbidden phrases)
Final grep of src for "no commitment / no contract / month to month / cancel anytime" on any line that also names embody returns lines that are not about embody's plan (other provider in the same line: Sprout, TrimRx, Eden, altRx, Collective, HealthRx) plus these embody-related exceptions, all allowed or flagged:
1. src/data/articles.ts:1784 and src/lib/config-store.ts:602 (is-embody-legit and the embody review): "whether those prices are month to month or a 12-month commitment" - the Terms-vs-site explanation, left intact as instructed.
2. src/components/reddit-community.tsx:238 and :280: a verbatim Reddit user quote ("$129 for all levels of tri and no contract ...") shown on /weight-loss/reviews/embody and /weight-loss/altrx-vs-embody. It is a user's words, undated, about an earlier price. Left unchanged; your call whether to drop it.
3. src/components/pages/review-page.tsx:460: FAQ question "Can you cancel embody anytime?" - the answer explains the 72-hour cutoff and bundle non-refundability from the Terms; left.
4. src/components/battle-sticky-cta.tsx:75: the phrase remains in code only for pairings without embody.
Rendered-HTML check on all 475 pages: no embody-attached "no commitment / no contract / month to month / cancel anytime" remains except items 1-3.

## Unconfirmed / notes
- Live pages were not re-fetched after change (not deployed); store-served classification is from code reasoning plus the live config snapshot.
- src/data/pillar-glp1-stopping-weight-regain.ts line 188 still says "the cheapest verified compounded semaglutide plan costs $588" ($588 is embody's year; welludr is $420). Pre-existing price claim, not a commitment claim, so not touched; recommend Sloane fix.
- "embody ... the second-cheapest tirzepatide" (embody-tirzepatide-review key takeaway) is unverifiable while Collective lists $69; not commitment wording, not touched.
- Eden, altRx, TrimRx, Sprout, Collective, welludr, Ro commitment wording untouched by design.
