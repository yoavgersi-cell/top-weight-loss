# 2026-12-08-hair-loss-trt-price-pass — research
Date: 2026-12-08 · Author: Atlas · Status: ready · Hand-off: Sloane (copy corrections), Felix (2027 roll gate), operator (screenshots)
Request: pre-roll price re-check for the hair-loss and TRT hubs (2027 title roll, branch `claude/felix-2027-roll-1127`, commits 9a18291 and faf76b2). No brief file; request came from the launching agent.

All reads below were made on 2026-12-08 between 07:04 and 07:13 UTC from this sandbox. Repo state read: `origin/main` at 69f4a27.

## Verdict

| Hub | Priced providers | Confirmed | Changed | Blocked | Verified enough to roll the year? |
|---|---|---|---|---|---|
| Hair loss | 7 (Oak, Maximus, Happy Head, PeterMD ranked; Keeps, Hims, Nutrafol on comparison pages) | 0 | 0 | 7 | **No** |
| TRT | 3 (DudeMeds ranked; Male Excel ranked; Medvi QUAD unranked) | 0 | 2 | 1 | **No** |

Not one displayed price on either hub could be confirmed first-hand today. Two TRT prices differ from what our site shows.

## Question and scope

Rule being applied: a hub's year rolls only after its provider prices have been re-checked. Scope:
1. Inventory every provider price the hair-loss hub and the TRT hub display on `origin/main`, with file:line and the read date our site states.
2. Re-read each on the provider's own site where this sandbox can reach it. Classify CONFIRMED / CHANGED / BLOCKED.
3. Quotation marks only around verbatim page text. No inference about promos ending or continuing.

Out of scope: editing site files, weight-loss/ED/HRT hubs.

## What the 2027-roll commits touch

| Commit | Files | Strings changed | Price strings touched |
|---|---|---|---|
| 9a18291 (hair-loss, "2027 roll 4/7") | `src/lib/seeds/hair-loss.ts` (1 line) | `h1: "Best Hair Loss Treatments & Providers of 2026"` to `... of 2027` | None |
| faf76b2 (TRT, "2027 roll 5/7") | `src/lib/seeds/trt.ts` (1 line), `src/app/(main)/[battleSlug]/page.tsx` (1 line) | `h1: "Best Online TRT Clinics of 2026"` to `... of 2027`; TRT meta description "best online TRT clinics of 2026" to "of 2027" | None |

Observations for Felix (facts from git, not judgments on the copy):
- The roll branch tip (79d6477, Nov 27) is based on main at 5a03909 (Nov 26) and is 47 commits behind `origin/main`. It predates the Oak addition (#721, Dec 6): `"oak"` does not occur in the branch's `hair-loss.ts`. The hair-loss h1 is at line 2655 on main, 2571 in the commit.
- After the roll the hair-loss H1 would read 2027 while the #1 provider's verdict on main still reads "Oak is our top pick for 2026" (`src/lib/seeds/hair-loss.ts:288`). The roll commit does not touch it.
- `RANKING_UPDATED_LABEL` is "Last Updated: November 2026" (`src/lib/config.ts:542`), shown on both hubs.

## Inventory: prices our site displays (origin/main)

Where the hub shows them: the ranking card (`src/components/rich-comparison-card.tsx`) renders `review.keyFeatures` (first 4) and `review.treatmentOptions` (first 4, desktop only); the review page renders `pricingSummary` and all `treatmentOptions`. Neither vertical has a price index file (`src/lib/price-index.ts` and `ed-price-index.ts` cover weight loss and ED only), and `src/lib/config-store.ts` holds no hair-loss or TRT price; both verticals are code-authoritative (`config-store.ts:72`), so the seed files are what is live.

### Hair-loss hub (`src/lib/seeds/hair-loss.ts` unless stated)

| Provider (rank) | Product / plan | Price string on our site | Read date our site states | Source file:line |
|---|---|---|---|---|
| Oak (#1) | Plans | "plans from $59/mo" | December 6, 2026 (line 261); review `updatedAt` 2026-12-06 | 99, 255, 261, 272, 288, 299 |
| Oak | Oral minoxidil 2.5mg | "from $56/mo" | December 6, 2026 | 99, 255, 261, 263, 272, 299 |
| Oak | Oral finasteride | "from $56/mo" | December 6, 2026 | 99, 255, 261, 264, 299 |
| Oak | Hair Solution Rx spray (men) | "from $86/mo" | December 6, 2026 | 261, 265, 299 |
| Oak | Women's oral compound | "from $95/mo" | December 6, 2026 | 261, 266, 299 |
| Oak | New-patient code HAIRSAVE10 | "$10 off the first order" | December 6, 2026 | 261 |
| Maximus (#2) | Oral minoxidil | "$24.99/mo (90-day supply)" | "August 2026" (line 326); `updatedAt` 2026-08-18 | 326, 328, 338, 354; repeated 623, 686, 812, 938, 1013-1064, 1151, 1326, 1367, 1380-1444, 1461-1479, 1585-1607, 1648-1712, 1750, 1828-1840, 1908-1946 |
| Maximus | Oral finasteride | "$34.99/mo" | August 2026 | 326, 329; repeated 1013-1061, 1394, 1432, 1525-1543, 1599, 1666-1704, 1806 |
| Maximus | Oral dutasteride | "$34.99/mo" | August 2026 | 326, 330; repeated 1063, 1394, 1432, 1555-1573, 1599 |
| Maximus | Minoxidil+ Gel | "$44.99/mo" | August 2026 | 326, 331, 1599, 1666, 1692 |
| Maximus | Dutasteride+ Gel | "$54.99/mo" | August 2026 | 326, 331, 1573, 1599, 1666, 1692 |
| Maximus | Oral minoxidil + dutasteride combo | "$59.99/mo" | August 2026 | 326, 332, 1475-1479, 1543, 1599-1633, 1666, 1692, 1908 |
| Maximus | All-in-One Gel | "$64.99/mo" | August 2026 | 326, 333, 354, 1015, 1033, 1064, 1394, 1432, 1599, 1666-1712, 1806, 1832, 1908, 1934 |
| Happy Head (#3) | Custom Topical | "$49 promo, reg $89" | August 2026 (line 373); `updatedAt` 2026-08-18 | 373, 375, 382, 388, 399; repeated 623, 749, 875, 1001, 1078-1131, 1380-1444, 1479, 1513, 1555-1573, 1595-1633, 1708-1750, 1806-1946 |
| Happy Head | 3-in-1 Daily SuperCapsule | "$49 promo, reg $89" | August 2026 | 373, 376, 1870, 1896 |
| Happy Head | Dual Action Bundle | "$98 promo, reg $178" | August 2026 | 373, 377, 1599, 1734, 1870, 1886, 1896, 1908 |
| Happy Head | Subscription saving | "Subscribing saves 20%" | August 2026 | 373, 1886, 1896 |
| PeterMD (#4) | Finasteride 1mg, 30 tablets | "$60 (reg $74)" | August 2026 (line 417); `updatedAt` 2026-08-24 | 177, 407, 409, 417, 419, 442; repeated 1013-1061, 1078-1127, 1390-1444, 1525-1543, 1599, 1758-1802, 1828-1840 |
| PeterMD | Finasteride 1mg, 60 tablets | "$90 (reg $110), about $45/month" | August 2026 | 417, 420, 427; repeated 1015-1035, 1082-1131, 1402, 1440, 1543, 1599, 1607, 1776-1806 |
| PeterMD | ReGenX Bundle | "$130 (reg $160)" | August 2026 | 417, 421, 1599, 1802 |
| PeterMD | Follicure RX spray, 50mL | "$70/50mL (reg $80), 2 for $140 (reg $160)" | August 2026 | 409, 417, 422, 442; repeated 1015, 1033, 1064, 1078-1080, 1402, 1440, 1495-1513, 1599-1633, 1758-1806, 1828 |
| Keeps (unranked, comparison only) | Generic finasteride | "from around $25/month" / "From ~$25/mo finasteride" | none stated; ported Oct 22, 2026 | `src/lib/seeds/hair-loss-ported.ts`:224, 226, 280 |
| Keeps | Minoxidil | "from around $15/month" | none stated | `hair-loss-ported.ts`:224, 227 |
| Hims (unranked, comparison only) | Generic finasteride | "around $20/month" / "From ~$20/mo (generic fin)" | none stated | `hair-loss-ported.ts`:374, 376, 421 |
| Nutrafol (unranked, comparison only) | Supplement | "roughly $79–$88/month" / "~$79–$88/mo" | none stated | `hair-loss-ported.ts`:374, 378, 422 |
| Ro, Hims and Keeps review pages | all | no figure ("Pricing varies by treatment and plan...") | n/a | 233-234, 459, 497, 535 |

The same Maximus / Happy Head / PeterMD figures also appear in `src/lib/seeds/hair-loss-articles/new-hair-loss-treatments-pipeline.ts`:428-444 ("as we recorded it in August 2026") and `src/lib/seeds/hair-loss-articles/online-hair-loss-treatment-guide.ts`:601-603.

Inconsistency inside our own copy, for Sloane: the main seed says of Hims and Keeps that there is no verified price (PRICING_TBD, and the pipeline article says "we do not have verified prices for them, so we give none"), while the ported comparison pages print "~$20/mo", "~$25/mo" and "~$15/mo" with no source or date.

### TRT hub (`src/lib/seeds/trt.ts` unless stated)

Ranking order (`trt.ts:1419`): hone, tmates, maleexcel, taurus, dudemeds, fridays, brightmeds, maximus, hims, petermd.

| Provider (rank) | Product / plan | Price string on our site | Read date our site states | Source file:line |
|---|---|---|---|---|
| DudeMeds (#5) | Injectable TRT, Bring-Your-Own-Labs | "from $77/mo (testosterone, anastrozole, syringes, televisit, shipping)" | "August 2026" (line 338) | 338, 340, 346, 362, 363, 588 |
| DudeMeds | TRT + lab work included | "from $98/mo" | August 2026 | 338, 341 |
| DudeMeds | Oral enclomiphene | "$125/mo (lab work, televisit, shipping included)" | August 2026 | 338, 342 |
| DudeMeds | TRT MAX stack | "$222/mo, quarterly commitment" | August 2026 | 338, 343, 362 |
| Male Excel (#3) | At-home labs + consultation | "around $49 at the time of writing, from a regular $99" | "at the time of writing"; review `updatedAt` 2026-09-14 | `src/lib/seeds/trt-ported.ts`:260 |
| Medvi QUAD (unranked; review page and article in the TRT vertical) | QUAD sublingual | "$114/month promotional (reg. $179)"; "36% off retail per Medvi" | operator screenshots "Aug 2026" (code comment, lines 195-196, 886) | 199, 416, 420, 433, 442, 891, 902, 907, 923, 931 |
| Hone (#1), TMates (#2), Taurus (#4), Fridays (#6), Brightmeds (#7) | all | no figure ("Approximate only - confirm at checkout...") | n/a | `trt-ported.ts`:139, 201, 317, 376, 434 |
| Maximus (#8), Hims (#9), PeterMD (#10), Fountain, Marek | all | no figure ("Pricing varies by program, labs, and treatment...") | n/a | 40-41, 259, 299, 379, 458, 480 |

No `$` figure appears in `trt-guides.ts`, `trt-articles-2026-10.ts`, `trt-articles/*` or the TRT best-of pages (`best-online-trt-clinics-compared`, `best-trt-for-beginners`, `best-trt-for-fertility`, `best-at-home-trt`). Those pages do make unquantified price claims about DudeMeds, e.g. "DudeMeds is built around low, simple pricing." (`trt-ported.ts`:632; similar at 610, 726, 748, 784, 806).

The QUAD figure is also printed outside these hubs: `src/lib/seeds/ed-articles/ed-treatment-options-compared.ts`:178 ("$114 per month (from $179)").

## Verified facts (today's first-hand reads)

| Fact | Exact figure / quote | Source | Doc date | Read | Confidence |
|---|---|---|---|---|---|
| Medvi QUAD price shown at phone width (390px) | "Starting at" "$85" "/month", with "$179" struck through; "Or Bundle & Save More"; "OVER 50% Off Retail"; "Doctor Consultation Included"; "Free Rush Shipping"; "24/7 Medical Support"; "Cancel Anytime"; "Risk-Free: If you don't qualify, you don't pay" | https://quad.medvi.org/ | HTTP last-modified Fri, 04 Dec 2026 23:15:21 GMT | 2026-12-08 | verbatim (visible in screenshot `medvi-quad-priceblock-390.png`) |
| Medvi QUAD price shown at tablet widths (820px and 1000px) | "Starting at" "$114" "/month", with "$179" struck through; "OVER 50% Off Retail" | https://quad.medvi.org/ | same | 2026-12-08 | verbatim (visible in screenshot `medvi-quad-priceblock-820.png`) |
| Medvi QUAD price in the desktop layout (1440px) | page text reads "$85" then "$179"; the price element is laid out (97 x 62 px) but rendered at opacity 0 in my headless capture, so there is no visible desktop screenshot | https://quad.medvi.org/ | same | 2026-12-08 | verbatim from rendered page text (`medvi-quad-home-1440.rendered.txt` lines 254-277); not visually confirmed |
| Medvi QUAD raw HTML carries three price blocks | "$85" twice, "$114" once, "$179" three times, "OVER 50%" three times | https://quad.medvi.org/ (`medvi-quad-home.html`) | same | 2026-12-08 | verbatim |
| "36% off" does not appear on the QUAD page | no match for "36%" in rendered text at any width | https://quad.medvi.org/ | same | 2026-12-08 | verbatim (absence in capture) |
| DudeMeds pricing page is gated | "Choose your state. See your options." "Know the total before health intake." Checkbox: "I agree to the Terms and Conditions and Telehealth Consent, and acknowledge the Privacy Policy." Button: "See my prices" | https://www.dudemeds.com/pricing/testosterone | HTTP last-modified Mon, 07 Dec 2026 16:27:34 GMT (home page) | 2026-12-08 | verbatim (screenshot `dudemeds-pricing-testosterone-1440.png`) |
| DudeMeds TRT page shows no dollar figure before the gate | three plans listed, each with "See plans & full pricing"; "Core TRT panel included"; "Anastrozole included if clinically indicated and prescribed."; "The injection plans use commercially manufactured testosterone cypionate, not compounded testosterone." | https://www.dudemeds.com/testosterone-trt | same | 2026-12-08 | verbatim |
| DudeMeds site data: injectable TRT, new patient | product "Commercial Testosterone Injection", `"priceLabel":"From $345.00"`; variants `"days":84,"price":345`, `"days":168,"price":690`, `"days":336,"price":1176`; `"compareAtPrice":null` | https://www.dudemeds.com/storefront-data.js (script loaded by the pricing page) | HTTP last-modified Mon, 07 Dec 2026 16:27:38 GMT | 2026-12-08 | verbatim from the site's data file; the rendered price was not seen |
| DudeMeds site data: oral enclomiphene | product "Oral TRT Enclomiphene", `"priceLabel":"From $375.00"`; variant `"days":84,"price":375` | same | same | 2026-12-08 | verbatim from data file |
| DudeMeds site data: injectable + oral combo | product "Injectable + Oral TRT Combo", `"priceLabel":"From $420.00"`; variant `"days":84,"price":420` | same | same | 2026-12-08 | verbatim from data file |
| DudeMeds site data: HCG | product "HCG (Pregnyl)", `"priceLabel":"From $300.00"`; variant `"quantity":10,"unit":"Milliliter","days":60,"refills":5,"price":300` | same | same | 2026-12-08 | verbatim from data file |
| DudeMeds site data: lab panel alone | "Lab Work - Men's TRT Core Lab Panel - 16 Biomarkers", `"priceLabel":"From $119.00"` | same | same | 2026-12-08 | verbatim from data file |
| DudeMeds: our four figures and two plan names are absent from everything captured | no "$77", "$98", "$125", "$222", "Bring Your Own", "BYO" or "TRT MAX" in the six captured pages or in `storefront-data.js`, `data.js`, `core-trt-panel.js`, `picker.js` | https://www.dudemeds.com/ | same | 2026-12-08 | verbatim (absence in capture) |
| DudeMeds on price equivalents | "A weekly equivalent provides context, not a payment schedule." "Weekly and per-unit amounts are comparison figures." | https://www.dudemeds.com/pricing-explained | same | 2026-12-08 | verbatim |
| Hims hair-loss page | HTTP 403, page title "Just a moment..." (Cloudflare challenge) | https://www.hims.com/hair-loss | n/a | 2026-12-08 | verbatim; no price read |

## Per-provider result

### TRT hub

| Provider | Result | Before (our site) | After (provider site, 2026-12-08) | Evidence |
|---|---|---|---|---|
| Medvi QUAD | **CHANGED**, with the provider's own page inconsistent | "$114/month promotional (reg. $179)"; "36% off retail per Medvi" | Phone and desktop layouts: "$85" "/month", "$179" struck through, "OVER 50% Off Retail". Tablet layout (820px, 1000px): "$114" "/month", "$179" struck through, "OVER 50% Off Retail". | https://quad.medvi.org/ ; captures `medvi-quad-*` |
| DudeMeds | **CHANGED** per the provider's page data file; rendered price is behind a state + consent gate that I did not open | "from $77/mo" (BYO labs), "from $98/mo" (labs included), "$125/mo" (enclomiphene), "$222/mo" (TRT MAX) | Data file: injectable TRT "From $345.00" per 84-day plan ($690 per 168 days, $1,176 per 336 days); enclomiphene "From $375.00" per 84-day plan; injectable + oral combo "From $420.00" per 84-day plan. No Bring-Your-Own-Labs plan and no TRT MAX in the data. | https://www.dudemeds.com/storefront-data.js ; captures `dudemeds-*` |
| Male Excel | **BLOCKED** (egress proxy refused maleexcel.com) | "around $49 at the time of writing, from a regular $99" | not read | n/a |
| Hone, TMates, Taurus, Fridays, Brightmeds, Maximus, Hims, PeterMD, Fountain, Marek | no price displayed on our site, nothing to confirm | n/a | n/a | n/a |

Why I did not open the DudeMeds gate: seeing the rendered price requires ticking "I agree to the Terms and Conditions and Telehealth Consent". Accepting a provider's legal terms is the operator's decision, not mine. The data file is what the page itself downloads before any consent, so it is a first-hand read of the provider's own published data, but it is not the rendered on-page price, and the site says prices depend on "the selected product configuration and state availability". Treat the direction of the change as established and the exact rendered figures as pending the operator's screenshot.

### Hair-loss hub

| Provider | Result | Our site shows | Read today |
|---|---|---|---|
| Oak | **BLOCKED** (egress proxy refused www.oaklovesyou.com, oaklovesyou.com, start.oaklovesyou.com) | $59 / $56 / $56 / $86 / $95, HAIRSAVE10 $10 off (read Dec 6, 2026) | not read |
| Maximus | **BLOCKED** (proxy refused www.maximustribe.com, maximustribe.com) | $24.99 / $34.99 / $34.99 / $44.99 / $54.99 / $59.99 / $64.99 (Aug 2026) | not read |
| Happy Head | **BLOCKED** (proxy refused www.happyhead.com, happyhead.com) | $49 first order, reg $89; bundle $98, reg $178; 20% subscribe saving (Aug 2026) | not read |
| PeterMD | **BLOCKED** (proxy refused getpetermd.com, www.getpetermd.com) | $60 (reg $74); $90 (reg $110); $130 (reg $160); $70 (reg $80); 2 for $140 (reg $160) (Aug 2026) | not read |
| Keeps | **BLOCKED** (proxy refused www.keeps.com, keeps.com) | "~$25/mo" finasteride, "~$15/mo" minoxidil (undated) | not read |
| Hims | **BLOCKED** (Cloudflare challenge, HTTP 403) | "~$20/mo" generic finasteride (undated) | not read |
| Nutrafol | **BLOCKED** (proxy refused nutrafol.com, www.nutrafol.com) | "~$79–$88/mo" (undated) | not read |
| Ro | no price displayed on our site | n/a | n/a |

The Oak read is two days old (Dec 6, 2026, per our own copy). It is the only hair-loss price with a dated December read; I could not repeat it. The other three ranked providers carry August 2026 reads, about four months old.

## Numbers for tables (with arithmetic shown)

Derived figures only. DudeMeds publishes plan totals per supply period; it does not state a monthly price in anything I captured, so every per-month figure below is ours and must be labelled as an equivalent.

| Plan (DudeMeds site data) | Billed | Days | Per day | Per 4 weeks (x28) | Per 30 days (x30) |
|---|---|---|---|---|---|
| Injectable TRT, 12-week | $345 | 84 | 345 / 84 = $4.1071 | $115.00 | $123.21 |
| Injectable TRT, 24-week | $690 | 168 | 690 / 168 = $4.1071 | $115.00 | $123.21 |
| Injectable TRT, 48-week | $1,176 | 336 | 1,176 / 336 = $3.5000 | $98.00 | $105.00 |
| Oral enclomiphene, 12-week | $375 | 84 | 375 / 84 = $4.4643 | $125.00 | $133.93 |
| Injectable + oral combo, 12-week | $420 | 84 | 420 / 84 = $5.0000 | $140.00 | $150.00 |

Two of our old figures reappear as 4-week equivalents: $98 (48-week injectable plan, $1,176 up front) and $125 (enclomiphene, $375 per 12 weeks). That is an arithmetic observation only. I did not see the provider present either as a monthly price, and the conditions differ from our copy (our "$98/mo" row does not mention a 48-week commitment). $77 and $222 match nothing.

Medvi QUAD discount arithmetic, against the struck-through $179:
- $85: 85 / 179 = 0.4749, so 52.5% below $179.
- $114: 114 / 179 = 0.6369, so 36.3% below $179.

The page prints "OVER 50% Off Retail" next to both prices; that line follows "Or Bundle & Save More" and may describe bundles, so do not attach it to the single-month price.

## Screenshots the operator needs to take

| Provider | URL | The screenshot must show |
|---|---|---|
| Oak | https://www.oaklovesyou.com/ (hair-loss intake through to the plan/checkout step; our affiliate entry is https://track.revoffers.com/aff_c?offer_id=1724&aff_id=12904) | Plan starting price ($59/mo on our site); oral minoxidil 2.5mg and oral finasteride prices ($56/mo); Hair Solution Rx ($86/mo); women's oral compound ($95/mo); the HAIRSAVE10 code and its $10 value; date visible |
| Maximus | https://www.maximustribe.com/ (hair-loss product pricing; the repo holds only the affiliate link, no product URL) | All seven products with monthly price and the 90-day billing statement |
| Happy Head | https://www.happyhead.com/ (Custom Topical, SuperCapsule, Dual Action Bundle product pages) | First-order price and regular price for each ($49 / $89, $98 / $178); the subscribe saving percentage; any stated promo end date |
| PeterMD | https://getpetermd.com/ (finasteride, ReGenX Bundle and Follicure RX product pages) | 30- and 60-tablet prices with struck-through regular prices; bundle price and contents; Follicure RX single and two-pack prices |
| Keeps | https://www.keeps.com | Finasteride and minoxidil monthly prices and the plan length behind them |
| Hims | https://www.hims.com/hair-loss | Generic finasteride monthly price and the plan length behind it |
| Nutrafol | https://nutrafol.com/ | Monthly subscription price range across its core products |
| Male Excel | https://maleexcel.com/ (TRT labs + consultation offer) | Current price of the at-home labs + consultation and the regular price beside it |
| DudeMeds | https://www.dudemeds.com/pricing/testosterone (pick a state, accept the gate, open each testosterone plan) | Rendered total and supply period for Commercial Testosterone Injection (12-, 24-, 48-week), Oral TRT Enclomiphene and the Injectable + Oral Combo; what is listed as included; whether any monthly figure is shown |
| Medvi QUAD | https://quad.medvi.org/ on a real desktop browser, plus the first checkout step | The desktop "Starting at" price ($85 or $114), the struck-through price, the bundle prices, and the price actually charged at checkout |

## Competitor read

Not applicable. This is a price-verification pass with no target query; no competitor pages were read.

## Could not verify (left out)

- Every hair-loss price: Oak, Maximus, Happy Head, PeterMD, Keeps, Hims, Nutrafol.
- Male Excel's "$49 ... from a regular $99".
- DudeMeds' rendered, state-specific prices (gate not opened), and whether prices differ by state.
- Which Medvi QUAD price is charged at checkout. The landing page shows $85 at two widths and $114 at a third; I did not enter the intake.
- Whether any offer at any provider has an end date. Nothing I read states one, and I draw no conclusion from that.
- Medvi QUAD bundle prices ("Or Bundle & Save More" shows no figure on the landing page).

## Safety and wording notes

- DudeMeds copy is stale beyond the numbers. Our site says anastrozole is included (`trt.ts:338, 340`); the provider now says "Anastrozole included if clinically indicated and prescribed." Our site sells a "Bring-Your-Own-Labs" plan and a "TRT MAX" stack; neither appears on the provider's site today. Our pro line "among the lowest published injectable-TRT entry prices in our ranking" (`trt.ts:346`) and the trust badge "From $77/mo verified" (`trt.ts:363`) rest on the $77 figure.
- DudeMeds bills per supply period (12, 24 or 48 weeks). If Sloane prints a monthly equivalent, it must say so and give the billed total, following the provider's own caution that equivalents are "comparison figures".
- DudeMeds now states its injectable testosterone is "commercially manufactured testosterone cypionate, not compounded". Enclomiphene is a separate matter; I read no statement on how it is made, so do not extend the "not compounded" wording to it.
- Medvi QUAD: do not print "36% off retail per Medvi"; the page no longer says it. Do not attribute "OVER 50% Off Retail" to the monthly price without the checkout read. QUAD is a compounded combination product, so the not-FDA-approved wording applies wherever the price is shown.
- The QUAD page displays a Trustpilot score. It must not be carried over (house rules section 4).
- Oak, Maximus and Happy Head sell compounded topicals; existing not-FDA-approved wording should stay with any corrected prices.
- "verified" appears beside several August figures ("verified August 2026", "From $77/mo verified"). After today, the DudeMeds and QUAD uses are no longer accurate.

## Blocked hosts

Refused by this sandbox's egress proxy (HTTP 403 on CONNECT, policy denial, not retried or routed around): www.oaklovesyou.com, oaklovesyou.com, start.oaklovesyou.com, www.maximustribe.com, maximustribe.com, www.happyhead.com, happyhead.com, getpetermd.com, www.getpetermd.com, www.keeps.com, keeps.com, ro.co, www.ro.co, nutrafol.com, www.nutrafol.com, maleexcel.com, www.maleexcel.com, honehealth.com, tmates.com, fountaintrt.com, marekhealth.com, taurusmeds.com, www.joinfridays.com, brightmeds.com, track.revoffers.com.

Blocked by the site's own Cloudflare challenge: www.hims.com.

Reachable: www.dudemeds.com, quad.medvi.org.

I did not use WebFetch, search snippets or third-party price reports for any blocked host: that would route around the network policy and would not be a first-hand, capturable read.

## Captures

Directory: `ops/qa/price-pass-2026-12-08/`

- Medvi QUAD: `medvi-quad-home.html` (raw, sha256 70e945d4...), `medvi-quad-home.headers.txt`, `medvi-quad-home-{1440,1000,820,390}.png` and `.rendered.txt`, `medvi-quad-priceblock-390.png` ($85 visible), `medvi-quad-priceblock-820.png` ($114 visible), `medvi-quad-priceblock-1440-BLANK-opacity0.png` (kept to document the failed desktop capture).
- DudeMeds: `dudemeds-home.*`, `dudemeds-pricing*.html/.txt`, `dudemeds-testosterone-trt.*`, `dudemeds-pricing-explained.*`, `dudemeds-pricing-testosterone-1440.png` (the gate), `dudemeds-testosterone-trt-1440.png`, `dudemeds-asset-storefront-data.js` (sha256 4b38332b...), `dudemeds-asset-data.js`, `dudemeds-asset-core-trt-panel.js`, `dudemeds-asset-picker.js`, `dudemeds-asset-checkout-handoff-config.js`.
- Hims: `hims-hair-loss-403.html`, `hims-hair-loss.headers.txt`.

Capture limits: third-party image and font hosts were refused by the proxy, so screenshots show broken image placeholders; text and prices are unaffected. The captures directory is untracked; nothing was committed.
