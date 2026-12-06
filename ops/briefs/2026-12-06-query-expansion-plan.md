# Query-expansion plan: more queries from the pages we already have

- Date: 2026-12-06 · Author: Cleo · Status: ready · Next: Sloane (wave items 1, 2, 5), Felix (item 3, QA on all), Atlas (evidence for items 4 and 6)
- Answers: operator priority of Dec 6, 2026: "we must start getting traffic for more queries; we can't rest on what we have today." Plan and hand-offs only. No site files touched, nothing committed.
- Companion brief, not repeated here: `ops/briefs/2026-12-06-embody-altrx-reviews-ctr.md` (embody and altRx review titles and complaints sections; welludr-cost, semaglutide-cost-per-month and ro-cost titles). Items below that depend on it say so.
- In flight, not repeated here: Sloane's P1 wave (cancel and refund per brand, TrimRx fact set, GLP-1 storage) from `ops/research/2026-12-04-keyword-p1-evidence.md` (on branch `atlas/p1-evidence-2026-12-04`, not on main).

## 0. Data used, and its limits

| Source | State | What it gave | Limit |
|---|---|---|---|
| Bing Webmaster, operator Compare exports (uploaded Dec 6) | at hand | queries and pages, two windows each | Window labels corrected below. Rows where both columns are identical are one-window values copied across, not "no change". |
| Bing Webmaster, older exports (uploaded Nov 30) | at hand | long-window keyword and page reports | The files do not state their date range. Used only for "has this page ever earned clicks", never for a rate. |
| Bing Webmaster via Windsor | connected | daily query series Nov 8 to Dec 4; weekly page table for two weeks only (Nov 13 to 26) | Trial plan: last 30 days only. The API returns a subset of rows (about a third of the impressions the Bing UI reports per day), so its totals are lower bounds. Positions are whole numbers. |
| Google Search Console via Windsor | connected (both treatmentshub properties and five legacy domains) | queries, pages, daily totals, sitemap submission | Last 30 days only. No index-coverage, URL-inspection, manual-action or Change of Address data. |
| GSC coverage exports (uploaded Nov 18 and Nov 30) | at hand | indexed vs not indexed, reasons | Latest day in the file is Nov 27. |
| GA4 via Windsor | connected | sessions by source and landing page, Nov 8 to Dec 5 | 30 days. |
| Ahrefs | Free plan, 0 workspace units | Domain Rating only: treatmentshub.com 8; topweightloss.io, topglp1.io, toponlinetherapy.io, edtreatmenthub.com 0; hrtwomen.com 1.7 (read Dec 6) | No keyword, SERP, backlink or Brand Radar data. None estimated. |
| Keyword Tool (guest) | 22 calls this session | phrasing; Google US volume only where a cached row carried it | Most seeds returned strings only. Every volume below says "Keyword Tool, cached, Google US, read Dec 6". Everything else is "volume unknown". |

**Window correction (checked against the daily Bing series, exact match on "welludr" and "embody reviews"):**
- First keyword export and the page export: "Last" = Nov 29 to Dec 4 (six days of data), "Prev" = **Nov 22 to 28 (seven days)**, not Nov 17 to 22.
- Third export: "Prev" = Nov 29 to Dec 4, "Last" = **Nov 17 to 29 (thirteen days)**, not Nov 17 to 22.
- Consequence: "embody reviews" at about 300 impressions is a thirteen-day figure. Per day it is flat at about 23 in every window since Nov 17. It did not double. The companion brief labels its "Prev" window Nov 17 to 22; its conclusions do not depend on that, but the label should be fixed.

## 1. Decision

1. **Do not commission new pages this week.** Every query with measurable demand in our data already has a page. The gap is that Bing shows those pages at positions 5 to 9, nobody clicks, and in several cases Bing then stops showing them.
2. **Stop the title churn after one more pass.** The embody and altRx review titles have changed four times since October (Oct, Nov 12, Nov 16, Nov 27). Two head queries stopped appearing within a day of a retitle pass (section 3). Ship the companion brief's titles once, with the price re-read, then freeze those titles until Dec 27 so a result can be read.
3. **Google is a migration problem, not a content problem** (section 6). The legacy domains still held about 58,000 Google impressions in the last four weeks against about 220 for treatmentshub.com. Nothing we write changes that; finishing and verifying the move does.
4. First wave, six items, in section 8.

## 2. How the expected clicks are scored

CTR by position, from our own Bing page data (Nov 29 to Dec 4 and Nov 13 to 26). Small samples; no industry curve used.

| Bing position | CTR assumed | What we observed |
|---|---|---|
| 1 to 3 | 10% | "is <brand> legit" queries earn 20 to 30% here, other queries far less; 10% is the cautious figure |
| 4 to 5 | 3% | pages at 3.6 to 4.7 earned about 2 to 5%; two pages at 4.9 and 5.3 earned 0 |
| 6 to 7 | 1.5% | 0.5 to 2%, except welludr brand pages at about 3.75% |
| 8 to 10 | 0.5% | 0 to 0.5% |

Expected gain = Bing impressions per 28 days x (CTR at the position we can realistically reach minus today's CTR). Where only a short window exists it is scaled to 28 days and marked "if sustained". These are Bing clicks. In GA4 (Nov 8 to Dec 5) Yahoo, DuckDuckGo and Ecosia together sent about as many sessions as Bing did (about 325 vs about 310), and they draw on Bing's index, so real sessions are plausibly about double the Bing figure. That doubling is an observation for this window, not part of the estimate.

## 3. A pattern to fix before adding queries: we lose the ones Bing trials us on

Measured in the daily Bing series (Windsor, Nov 8 to Dec 4) and confirmed by absence from the Nov 29 to Dec 4 export:

| Query or page | Before | After | Date it stopped | What shipped that day |
|---|---|---|---|---|
| "altrx" (bare brand) | about 25 to 55 impressions a day, position 9, 0 clicks | none Nov 12 to Dec 2, about 15 on Dec 3 | after Nov 11 | Nov 12 CTR pass (#595): altRx review and legit page retitled |
| "embody weight loss reviews" | about 15 to 25 a day | none | after Nov 11 | same pass: embody review title dropped the words "Weight Loss" |
| "embody weight loss" | about 30 a day, position 9.5, 3 clicks in 19 days | none | after Nov 26 | Nov 27 CTR pass (#682): six pages retitled |
| `/ed/reviews/quad` | about 240 impressions in the week of Nov 13, position 5, 0 clicks | about 15 the next week, under 5 in Nov 29 to Dec 4 | week of Nov 20 | none found; the retitle came after, on Nov 27 |
| `/weight-loss/articles/best-tirzepatide-online` | long-window export: about 2,470 impressions, about 60 clicks, position 5.5 | about 35 impressions in two weeks (Nov 13 to 26), absent from the Dec 6 export | before Nov 13, exact date not visible (30-day limit) | Nov 12 pass changed "Best Tirzepatide Online" to "Cheapest Tirzepatide Online" |
| `/weight-loss/glp1-pills-vs-injections` | long-window export: about 1,250 impressions, about 20 clicks | about 20 impressions in two weeks | not visible | Nov 12 pass retitled it too ("Which Loses More Weight?") |

What this does and does not show: the dates line up for four of six rows; that is correlation. Quad fell before its retitle, so retitling is not the whole story. The reading that fits all six is that Bing trials a page on a new query at positions 5 to 9, the page earns no clicks, and Bing withdraws it. Either way the conclusion is the same: fewer, better-evidenced title changes, and pages that answer the query on the first screen. Bing's total impressions are not falling (about 500 to 700 a day throughout); welludr growth is masking these losses, which is why clicks look flat.

Needed to settle it (operator, two minutes each in Bing Webmaster): the six-month page trend for `best-tirzepatide-online` and `glp1-pills-vs-injections`, and URL Inspection for `/weight-loss/articles/is-embody-legit` and `/weight-loss/reviews/altrx`.

## 4. Ranked opportunities (all verticals)

Evidence is Bing unless marked. "28d" figures are rounded. Effort: S = strings, M = a section or a re-read, L = rebuild. Bucket: A = page one, no clicks; B = striking distance or lost; C = no page.

| # | Query or cluster | Vertical | Bucket | Evidence | Page that should win | Change | Expected Bing clicks per 28d | Effort | Who |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ro weight loss cost / "ro weight loss" | WL | A | `ro-cost`: about 510 impressions in two weeks (Nov 13 to 26), position 5 to 6, about 1% CTR; 0 clicks on about 125 impressions Nov 29 to Dec 4. Volume: "ro weight loss" 110,000, "ro weight loss reviews" 9,900 (Keyword Tool, cached, Google US, read Dec 6). The bare query is mostly navigational. | `/weight-loss/articles/ro-cost` | Companion brief 8c: hold the title until ro.co is re-read (every figure dates from Oct 4), then ship. | +15 to +20 (about 1,000 impressions at 3%) | M | Atlas re-read first, then Sloane |
| 2 | semaglutide cost per month | WL | A | About 150 impressions in six days, 0 clicks, position 4.9 (Nov 29 to Dec 4); about 20 the week before. Volume 590 (Keyword Tool, cached, Google US). The driving query is not in any export. | `/weight-loss/articles/semaglutide-cost-per-month` | Companion brief 8b: new title and description from the Dec 6 price pass; body refresh (three different brand-name ranges on one page). | +20 if the new impression level is sustained; unproven | S meta, M body | Sloane; Atlas for brand-name list prices |
| 3 | embody reviews (+ "and complaints", "glp-1 reviews", "reddit") | WL | A | About 625 impressions in 27 days, 1 click, position 7.3 to 7.6. Volume: "embody glp-1 reviews" 8,100; "embody reviews" 27,100 but that number includes the Herman Miller chair, so do not quote it as ours (Keyword Tool, cached). | `/weight-loss/reviews/embody` | Companion brief 5a and 6a: meta now, complaints section, community blocks moved up. | +10 at position 7; +20 if the section lifts it to 4 to 5 | S then M | Sloane; Atlas for BBB and Reddit |
| 4 | cheapest / best tirzepatide online | WL | B (lost) | Section 3. Was our largest non-brand page (about 60 clicks in the long-window export). "best prices for tirzepatide": about 25 impressions, position 3, 0 clicks. Volume: "cheapest tirzepatide" 12,100, "...without insurance" 3,600, "...compounding pharmacy" 1,900 (Keyword Tool, cached). GA4: six non-Bing organic sessions landed here Nov 8 to Dec 5. | `/weight-loss/articles/best-tirzepatide-online` | Re-read all nine prices this week (the Dec 6 pass covers three), then test a title carrying both words searchers use ("Best and Cheapest"). Number in the title only from that re-read. | Unknown until the Bing trend is seen; its old run-rate cannot be computed from an undated export | M | Atlas, then Sloane |
| 5 | embody weight loss | WL | B (lost) | About 30 impressions a day at position 9.5 until Nov 26, none since. | `/weight-loss/articles/is-embody-legit` (inferred: its average position jumped from about 8 to about 4.7 when this query vanished) | Diagnose before editing (Bing URL Inspection; Felix diff of Nov 26 to 27 changes). If nothing is broken, add a short "embody weight loss program: what it is" answer block and link to it from the review, cost and comparison pages with that anchor. No title change (it converts). | +4 at position 9 to 10; +12 at 6 to 7 (about 830 impressions) | S to M | Felix, then Sloane |
| 6 | altrx reviews, altrx reviews and complaints, alt rx | WL | A/B | About 110 impressions in 27 days across variants, 0 clicks, positions 7 to 8.6; the review page drew about 170 impressions in Nov 29 to Dec 4 and is recovering. Bare "altrx": section 3. | `/weight-loss/reviews/altrx` | Companion brief 5b and 6b. The title already matches; the complaints section is the lever. | +2 to +12 | M | Sloane; Atlas for BBB |
| 7 | medvi quad, medvi quad reviews, quad ed medication | ED | A, cannibalised | `/ed/reviews/quad`: about 255 impressions, 0 clicks, position 5, nearly all in one week (Nov 13), then withdrawn. Queries at positions 4 to 5 with 0 clicks. Volume: "medvi quad" 3,600, "medvi quad reviews" 3,600, "medvi quad side effects" 590, "does medvi quad work" 170 (Keyword Tool, cached). "medvi quad reviews" and "quad for ed" are rising related queries in Google Trends (Dec 6). | `/ed/reviews/quad` | Three pages chase this (`/ed/reviews/quad`, `/trt/reviews/medvi-quad`, `/trt/articles/what-is-medvi-quad`). Make the ED review the target: title with the words people type ("MEDVi Quad Reviews"), a side-effects and "does it work" FAQ, and links from the two TRT pages and `best-4-in-1-ed-medication`. Section 8 item 2. | +8 if Bing re-trials it at the Nov 13 level; the volume says the ceiling is far higher, unmeasured | S meta, M FAQ | Sloane; Atlas for the FAQ sources |
| 8 | hair loss treatment cost | Hair | A | About 75 impressions in the week of Nov 20, 0 clicks, position 6. Volume unknown. | `/hair-loss/articles/hair-loss-treatment-cost` | Title says "(Verified Prices)" with no number; the description has "$24.99/month". Put the number in the title only after the hair-loss prices are re-read. | +5 to +9 (about 300 impressions) | M | Atlas re-read, Sloane |
| 9 | best ed pills / strongest ed medicine | ED | A | About 60 impressions in six days (Nov 29 to Dec 4), 1 click, position 6.8; up from about 15. "strongest ed medicine" clicked at position 4. Volume unknown. | `/ed/articles/best-ed-medicine` | Leave the title (it matches both phrasings). Add internal links from the nine ED reviews and the ED hub with "best ED pills" anchors. | +4 if sustained | S | Sloane |
| 10 | trt meaning / what is trt | TRT | B | Page: about 40 impressions in six days, 0 clicks, position 7.1; up from about 5. Query at position 8. Volume unknown. | `/trt/articles/what-is-trt` | Title already leads with "TRT Meaning". Put the one-sentence definition as the first line under the H1, and link from the 13 TRT reviews. | +3 if sustained | S | Sloane |
| 11 | does / can iron deficiency cause hair loss | Hair | A/B | About 70 impressions in two weeks, 0 clicks, position 6 to 7; long-window export about 590 impressions, 2 clicks. Retitled Nov 27. Volume unknown. | `/hair-loss/articles/iron-deficiency-hair-loss` | No further title change. Make the description open with the answer in the page's own words (candidate in section 8 item 5). | +2 | S | Sloane |
| 12 | trimrx alternatives | WL | A | About 75 impressions in 27 days, 0 clicks, position 3 to 5; long-window export about 235 impressions at 3.3, 0 clicks. Fading (about 10 in six days). Volume unknown. | `/weight-loss/articles/trimrx-alternatives` | Hold. Retitled Nov 26; too little data since to judge. Zero clicks at position 3 suggests the searcher wants something a list does not give; revisit Dec 20. | +2 | none now | Cleo to re-check |
| 13 | how long can you stay on HRT (about 15 phrasings) | HRT | B | Page: about 50 impressions in two weeks, 1 click, position 6; phrasings at 7 to 10. Volume unknown. | `/hrt/articles/how-long-can-you-stay-on-hrt` | Description is 175 characters and gets cut; shorten (section 8 item 5). Add the top three phrasings as H2 questions. | +1 to +2 | S | Sloane |
| 14 | hrt side effects in women | HRT | B | Page: about 40 impressions in two weeks, 1 click, position 7; query at 7.5 to 8. Volume unknown. | `/hrt/articles/hrt-side-effects` | Title lacks "in Women", which is how it is searched. | +1 | S | Sloane |
| 15 | marek health (+ reviews, cost, legit) | TRT | A | About 12 impressions, 0 clicks, position 6; page about 20 impressions, 1 click. Suggestions: "marek health reviews", "how much does marek health cost", "is marek health legit". Volume unknown. | `/trt/reviews/marek` | Title says "Review ... Explained"; none of reviews, cost or legit is in it. | +1 | S | Sloane |
| 16 | hims ed treatment | ED | A | About 40 impressions in one week, 0 clicks, position 6. Volume unknown. | `/ed/reviews/hims` | Description is 174 characters and opens with a generic sentence; rewrite to lead with the query. | +1 | S | Sloane |
| 17 | telehealth controlled substances / DEA rules | Therapy, TRT | A, dated | About 35 impressions, 0 clicks, position 5.2 (one window). The rule the page explains expires Dec 31, 2026. | `/online-therapy/articles/telehealth-controlled-substances-dea-rules-2026` and `/trt/articles/online-trt-dea-deadline-2026` | Refresh request: Atlas re-reads the DEA and Federal Register pages for any extension or final rule; Sloane updates both pages and the title year. Demand will peak in the next four weeks. | Not scored; event-driven | M | Atlas first |
| 18 | Google: comparison and guide pages that ranked on the legacy domains | WL, Therapy, HRT | B (Google) | GSC, Nov 8 to Dec 5, legacy URLs: `medvi-vs-trimrx` about 1,600 impressions at position 8.5; `embody-vs-altrx` about 770 at 7.2; `embody-vs-ro` about 720 across two URLs at 8 to 11; `glp1-weight-loss-medications-guide` about 5,200 at 13.9; `best-online-weight-loss-programs` about 1,430 at 19.8; `free-and-low-cost-therapy-options` about 1,200 at 8.5. | The same pages on treatmentshub.com | Section 6. Technical, no content. | Protects about 40 Google clicks per 28d that the legacy estate earned; see section 6 | M | Felix, operator |
| 19 | medvi reviews | WL | B | `/weight-loss/reviews/medvi`: long-window export about 215 impressions, 0 clicks, position 5.4; Google about 10 impressions at position 4. Volume: "medvi reviews" 27,100, "medvi reviews and complaints" 590 (Keyword Tool, cached). | `/weight-loss/reviews/medvi` | Title carries "$99" and Medvi's site has been unreachable for Atlas (502/403), so the price cannot be re-read. Needs an operator screenshot before any title work. | Unknown | M, blocked | Operator, then Atlas |
| 20 | ro weight loss reviews (and complaints) | WL | B | `/weight-loss/reviews/ro`: about 45 impressions a week, position 7, 1 click; "ro weight loss reviews complaints" at 7.6. Volume 9,900 (Keyword Tool, cached). | `/weight-loss/reviews/ro` | Same complaints-section pattern as embody and altRx, after those two ship and are measured. Title is 62 characters; trim now. | +2 to +5 | S now, M later | Sloane |

Bucket C, genuinely new queries with no page: **none this week.** See section 5 for the brands and section 6 for the legacy URLs that may need porting.

## 5. Brand coverage outside welludr

Brands we review whose searches do not turn into clicks (Bing, long-window export unless a window is given):

| Brand | What people search | Our result | Why |
|---|---|---|---|
| embody | reviews, weight loss, glp-1, cost, program | about 3,100 impressions, about 50 clicks | Almost all the clicks come from "legit" and "scam" queries; "reviews" and the bare brand earn about none (items 3, 5) |
| altRx | bare brand, reviews, reviews and complaints | about 4,200 impressions, about 45 clicks | The bare brand is navigational; reviews queries sit at 7 to 8 (item 6) |
| ro | weight loss, cost, reviews complaints | "ro weight loss" about 235 impressions, 0 clicks; `ro-cost` about 1,050 impressions, about 15 clicks | Items 1, 20 |
| Medvi | reviews; Quad | review page about 215 impressions, 0 clicks; Quad about 255, 0 clicks | Items 7, 19 |
| TrimRx | alternatives, reviews | alternatives about 235 impressions, 0 clicks; "trimrx reviews" at position 25 to 72 | Our own review does not rank for its brand's reviews query. In Sloane's P1 TrimRx wave; "trimrx reviews" is a rising related query in Google Trends (Dec 6) |
| Sprout, Eden | is sprout legit, tryeden reviews | single-digit impressions at positions 5 to 8 | Too small to act on |
| Marek (TRT) | marek health | about 12 impressions, 0 clicks | Item 15 |
| Hims (ED, hair) | hims ed treatment, hims vs keeps | about 40 and about 25 impressions, 0 to 1 click | Item 16; `hims-vs-keeps` title is 63 characters |
| Talkiatry, BetterHelp | talkiatry, is betterhelp a scam, does betterhelp take insurance | `is-talkiatry-legit` about 100 impressions, 0 clicks, position 6.4 | Legit page exists; watch |
| Winona, Midi, Gala (HRT) | midi health, gala trt reviews | single digits on Bing; legacy hrtwomen.com review URLs sit at position 60 to 70 on Google | Not a title problem; authority |

Searched brands we have no page for:

| Brand | Evidence | Verdict |
|---|---|---|
| BlueChew (ED) | Only `quad-vs-bluechew` and a mention in `best-4-in-1`. Suggestions show "bluechew reviews", "...reddit", "...and complaints", "rugiet vs bluechew reviews". Volume unknown (no cached row). | The one net-new review with a case: a comparison article cannot rank for "bluechew reviews". Not this week: needs volume, a dated price read and a partner decision. |
| Hims / Hers weight loss | We review Hims in ED, TRT and hair loss, not weight loss. Suggestions show "hims weight loss reviews" and variants. Volume unknown. | Blocked: Atlas could not reach any big-brand host on Dec 4, so the value bar cannot be cleared. |
| Henry Meds, Mochi Health | Suggestions exist ("henry meds reviews reddit", "mochi health reviews and complaints", "mochi vs henry meds reviews"). No impressions in our data, volume unknown. | No evidence strong enough to commission. |
| Gala for TRT | "gala trt reviews", about 3 impressions at position 7. We review Gala under HRT only. | Too small. |
| "Care GLP", "Blossom Nutrition", orlanivo.com, peptidesguide.com | One to 30 impressions each, attached to other sites' names. | Ignore. |

Honest limit: our own data cannot show demand for brands we do not cover, and the free tools returned no volumes for them. A shortlist of new brand reviews needs one paid volume pull (operator decision, section 9).

## 6. Google: why about 15 sessions, and what would change it

What the data shows (GSC via Windsor, Nov 8 to Dec 4, domain property):
- treatmentshub.com: about 220 impressions and 1 click in four weeks. 52 URLs had any impression. About half of all impressions are one page, `/weight-loss/weight-loss-pills`, at an average position near 80.
- Where we do appear on page one it is for provider-pair and brand queries with almost no volume (for example "ro vs wellmedr" at about 3, "welludr" at 1 to 10 on comparison pages), a handful of impressions each.
- GA4's 15 Google sessions (Nov 8 to Dec 5) landed mostly on `embody-vs-ro-weight-loss`, `glp1-weight-loss-medications-guide` and `reviews/eden`: the same URLs that earned clicks under the legacy domain. Those are redirected clicks from legacy results, not new rankings.
- The legacy domains in the same four weeks: topweightloss.io about 9,800 impressions and 7 clicks; topglp1.io about 4,800 and 11; hrtwomen.com about 3,000 and 6; toponlinetherapy.io about 40,100 and 19; edtreatmenthub.com about 200 and 0. Together about 58,000 impressions and 43 clicks.
- topweightloss.io fell from several hundred impressions a day to 1 or 2 from Dec 2; topglp1.io fell to zero from Nov 28. Google has processed those redirects. treatmentshub.com did not rise: it stayed at 3 to 7 impressions a day. As of Dec 4 the impressions have left the old domains and have not arrived on the new one.
- toponlinetherapy.io (about 1,500 to 2,100 a day) and hrtwomen.com (about 100 to 200 a day) are still fully served by Google.
- Index coverage (GSC export, latest day Nov 27): 186 URLs indexed, 360 not indexed. Of the not indexed, 283 are "Discovered, currently not indexed" (Google knows the URL and has not crawled it), 10 "Crawled, currently not indexed", 41 redirects, 23 "Excluded by noindex" with validation marked Failed. The sitemaps submit 442 URLs. Indexed count rose from 174 to 186 over November.
- Authority: Ahrefs Domain Rating 8 for treatmentshub.com (unchanged since Nov 16), 0 to 1.7 for the legacy domains.

What that means, without guessing:
1. Google has not crawled most of the site. 283 of 442 submitted URLs are waiting to be fetched at all. Titles and content cannot matter for a page Google has not read.
2. The legacy estate never earned much on Google either: 43 clicks in four weeks across five domains, most pages at positions 20 to 80. A perfect migration restores roughly that, not more.
3. So the realistic near-term Google ceiling is tens of clicks a month, and it depends on the move completing. Growth beyond that needs links (coverage-map folder 05 has no owner) and time. Bing is where content work pays this quarter.

What would realistically change it, in order:
- Operator: confirm in GSC whether Change of Address was filed for each legacy property, and read the Manual Actions report. Neither is visible through Windsor.
- Felix: verify from outside this sandbox that every legacy URL with page-one Google positions 301s in one hop to its equivalent, not to a hub. I could reach only topweightloss.io: `medvi-vs-trimrx`, `glp1-weight-loss-medications-guide`, `embody-vs-ro-weight-loss`, `best-online-weight-loss-programs` and `noom-weight-loss-review` map one to one; `shed-vs-embody` and `noom-vs-glp1-providers` go to the programs page (many-to-one, already an open operator decision from Nov 16). The other four legacy hosts are blocked by this session's proxy.
- Felix: legacy paths I could not find on treatmentshub.com at the obvious URL (404): online-therapy `how-much-does-talkspace-cost` (about 135 Google impressions at position 8.5), `best-online-therapy-2026` (about 325 at 8.8), `how-much-does-headspace-cost` (about 555 at 20), `online-therapy-guide` (about 8,200 at 45), the state pages under `/online-therapy/<state>` and `/glp1-by-state/<state>` (several at position 8 to 9 with 45 to 90 impressions each), and hrt `glp1-menopause`. They may redirect to renamed pages; that needs checking from a network that reaches those hosts. If they were dropped, porting the two or three with page-one positions is the only "new page" work I would support, because the ranking already exists.
- Felix: the 23 noindex URLs whose validation failed. List them and confirm each is meant to be noindex.
- Operator: URL Inspection, Request Indexing, for the dozen destination URLs in item 18. It is rate-limited and manual, so spend it on those.

What GSC via Windsor cannot show: which URLs are indexed, why a given URL is not, crawl stats, Change of Address status, manual actions, and anything older than 30 days.

## 7. Buckets at a glance

- **A. Page one, no clicks (snippet and first-screen fixes):** items 1, 2, 3, 6, 7, 8, 9, 11, 12, 15, 16, 17.
- **B. Striking distance or lost (depth, internal links, recovery):** items 4, 5, 10, 13, 14, 18, 19, 20.
- **C. No page:** none commissioned. Candidates held: BlueChew review; ported legacy online-therapy cost pages if Felix confirms they were dropped.

Summed honestly: if every item in A and B lands at the position assumed, the gain is roughly 80 to 120 Bing clicks per 28 days on a base of about 310 Bing clicks in the 25 days to Dec 2. About half of that sits in items 1 to 3, which are already briefed and waiting on price re-reads.

## 8. First wave: six items, in order

| # | Item | Hand-off | Gate |
|---|---|---|---|
| 1 | Ship the companion brief's meta for `reviews/embody`, `reviews/altrx`, `wellmedr-cost` and `semaglutide-cost-per-month`, together with the Dec 6 price index update. Then freeze those four titles until Dec 27. | Sloane, Felix QA, operator approves copy | Price titles ship only with the Dec 6 re-read on main. `ro-cost` waits for its own ro.co re-read (Atlas). |
| 2 | MEDVi Quad: one target page. Title candidate for `/ed/reviews/quad`: "MEDVi Quad Reviews 2026: Is the 4-in-1 ED Medication Legit?" (59). Description: "MEDVi Quad reviews: what is in the compounded 4-in-1 ED medication (not FDA-approved), the side effects to know, what it costs and whether it is legit." (151). Add in-prose links to it from `/trt/reviews/medvi-quad`, `/trt/articles/what-is-medvi-quad` and `/ed/articles/best-4-in-1-ed-medication`. | Sloane (strings and links), Felix QA | No price in the title. Refresh request: the TRT article's description carries "$114/month promo (reg. $179)" with no read date and Medvi's site is unreachable for Atlas; remove the figure or supply an operator screenshot. The side-effects FAQ waits for Atlas (label sources for each ingredient). |
| 3 | Google migration check (section 6): Change of Address and Manual Actions (operator); one-hop 1:1 redirects for the legacy URLs with page-one positions, the list of possibly dropped online-therapy and state URLs, and the 23 failed-validation noindex URLs (Felix, from an unrestricted network). | Felix writes `ops/qa/2026-12-xx-google-migration.md`; operator does the GSC steps | None. No site change until the findings are in. |
| 4 | Lost-query diagnosis (section 3): operator exports the six-month Bing page trend for `best-tirzepatide-online` and `glp1-pills-vs-injections`; Felix lists what changed on `is-embody-legit`, `reviews/embody` and `reviews/altrx` on Nov 12 and Nov 26 to 27. In parallel Atlas re-reads the six tirzepatide prices the Dec 6 pass did not cover. | Atlas (`ops/research/2026-12-xx-tirzepatide-reread.md`), Felix, then Sloane | The tirzepatide title changes only after the trend is seen and the nine prices are re-read. |
| 5 | Number-free meta batch, strings only, so logged reviews are untouched: `hrt-side-effects` title "HRT Side Effects in Women: Common, Manageable, Serious" (54); `how-long-can-you-stay-on-hrt` description "There is no universal time limit on HRT. Why the 'shortest time possible' rule has softened, what drives the decision, and why it is a periodic review." (151); `/ed/reviews/hims` description "Hims ED treatment review: generic sildenafil, tadalafil and chewable hard mints after an online provider review. What it costs and who it suits." (144); `/trt/reviews/marek` title "Marek Health Reviews 2026: Cost, Labs & Is It Legit?" (52); `/hair-loss/hims-vs-keeps` title "Hims vs Keeps 2026: Hair Loss Cost, Plans & Meds Compared" (57); `/weight-loss/reviews/ro` title "ro Weight Loss Reviews 2026: Wegovy Pill Cost, Pros, Cons" (57). Plus the internal links in items 9 and 10. | Sloane, Felix QA | Each string must be true of the page as it stands; Sloane checks the Marek page states cost before using "Cost". Five of these six were in neither retitle pass; `reviews/ro` was retitled on Nov 12, so its change here is a length trim only, same words. |
| 6 | DEA telehealth rule refresh before the Dec 31, 2026 expiry: both the online-therapy and the TRT page. This is the week's non-weight-loss article slot (a refresh counts). | Atlas first (`ops/research/2026-12-xx-dea-telehealth-reread.md`: DEA and Federal Register pages, dated), then Sloane | The page changes only on a dated primary read. A body rewrite drops any logged review until re-reviewed. |

Cadence check: items 1 (sections) and 6 are the week's two articles. Items 2, 3, 4 and 5 are strings, links and checks.

## 9. Operator decisions

1. Title freeze on the embody and altRx pages until Dec 27 after one more pass (section 1, point 2).
2. Google: Change of Address status, Manual Actions, and whether toponlinetherapy.io and hrtwomen.com are meant to be redirecting yet (section 6).
3. Whether dropped legacy online-therapy and state pages should be ported if Felix confirms they are gone. My recommendation: only those with existing page-one Google positions.
4. New brand reviews (BlueChew first): not without volume data. A single month of Keyword Tool Pro (from $88, read Nov 17) or one Ahrefs month would size the whole brand shortlist. No upgrade is assumed in this plan.
5. A Medvi price screenshot, since Atlas cannot reach the site (items 7, 19).
6. Windsor is on a trial limited to the last 30 days, so no baseline older than Nov 7 can be re-pulled. Either keep exporting from the Bing and GSC UIs monthly or decide on the plan.

## 10. What I could not get

- Search volume for most queries (only cached rows: ro, medvi, medvi quad, cheapest tirzepatide, semaglutide cost per month, embody variants). Bing-side volume: none.
- Keyword difficulty, SERP composition, competitor keywords, backlinks, AI share of voice (Ahrefs Free plan).
- Which Bing query is behind the semaglutide-cost-per-month jump, and query-by-page joins generally.
- Bing page data beyond two weeks, and anything before Nov 7 from either engine through Windsor.
- The date ranges of the two exports uploaded Nov 30.
- Google index status per URL, and the redirect behaviour of four of the five legacy hosts (blocked by this session's proxy).
- Per-page Copilot citations (the AI export is site-level by day only).
