# 2026-12-11-tracker-scorecard-matrix — research
Date: 2026-12-11 · Author: Atlas · Status: ready · Hand-off: Sloane
Brief: GLP-1 tracker flagship refresh — evidence matrix from data we ALREADY hold (no live provider sites; most are blocked).

## Question and scope
Compile an evidence matrix for the GLP-1 tracker flagship refresh using only persisted repo evidence + scratchpad. Two deliverables:
- **Table A** — Transparency scorecard matrix (business-practice facts only; each cell = observed first-hand fact + its source, or "not assessed"). Rows = the 12 index providers, plus notes on Luvo, MEDGm, Wellorithm where we hold data.
- **Table B** — Brand-name self-pay shelf (dated, attributed; no efficacy claims as fact), reconciled with `BRAND_SHELF` in `src/lib/price-index.ts`, plus the compounded range for the delta stat and a pending manufacturer-direct line.

Rule applied throughout: anything in quotation marks is verbatim from the cited source. Where a criterion was not observed first-hand for a provider, the cell reads "not assessed" — never inferred.

## Sources mined (all first-hand reads already in the repo)
| Tag | Source file | What it gives | Read date |
|---|---|---|---|
| PP-Dec9 | `ops/research/2026-12-09-price-pass.md` | Operator screenshots of 15 provider sites, Dec 9, 2026; verbatim banners, countdowns, membership, FDA notices, strikethrough | 2026-12-09 |
| WUD-funnel | `…/scratchpad/2026-12-04-welludr-funnel-observations.md` | welludr full intake→checkout funnel, verbatim | 2026-12-04 |
| EM-funnel | `…/scratchpad/2026-12-04-embody-funnel-observations.md` | embody full intake→checkout funnel, verbatim | 2026-12-04 |
| ALTRX-verify | `…/scratchpad/2026-12-03-altrx-verify.md` | altRx home/product/terms/refund/FDA, verbatim (checkout NOT entered) | 2026-12-03 |
| GALLERY | `src/data/provider-gallery.ts` | Dated first-hand screenshot captions (embody countdown/strikethrough/pre-checked consents; TrimRx; Collective; welludr refund-banner caveat) | Nov 26–Dec 6, 2026 |
| INDEX | `src/lib/price-index.ts` | Per-row price notes, commitment/cancel terms, `BRAND_SHELF` | readOn dates per row (mostly Dec 6, 2026) |

`…/scratchpad/` = `/tmp/claude-0/-home-user-top-weight-loss/4a32294e-162f-523e-a384-3c3ef37eaab2/scratchpad/`

---

## TABLE A — Transparency scorecard matrix
Seven criteria per provider. Each cell: **yes / no / na / not assessed** + verbatim quote and source where yes. "no" is used only where we have a first-hand read broad enough to observe the criterion's absence (full funnel, or homepage+pricing screens); otherwise "not assessed".

Criteria key:
1. Countdown/urgency timer present
2. Strikethrough / "reference price" shown
3. Headline price ≠ true month-to-month price (both stated)
4. Separate membership fee (amount)
5. Pre-checked marketing-consent box
6. "Not FDA-approved" disclosure present (quoted)
7. Refund / cancel terms stated (summary)

### welludr (wellmedr.com) — full funnel + homepage
| # | Finding | Source |
|---|---|---|
| 1 | **No** countdown observed across homepage (Dec 9 banner "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!") or full funnel | PP-Dec9 welludr; WUD-funnel |
| 2 | **No** strikethrough/reference price on the $35/$65 compounded prices (shown flat); brand prices "Ozempic Starting at $1,399" also un-struck | PP-Dec9 welludr; WUD-funnel |
| 3 | **No** — $35 sema / $65 tirz is labeled the month-to-month rate: "Monthly Plan Starting At $35 a month", "shipped every 4 weeks" | INDEX row `wellmedr` (get-started page, Dec 6) |
| 4 | **No** separate membership fee observed; price described as monthly plan, cancel anytime | WUD-funnel; INDEX commitment |
| 5 | **No** — SMS consent is opt-in, not pre-checked: "By checking this box, you agree to receive SMS messages from WellMedr… Consent is not condition of purchase." | WUD-funnel screen 27 |
| 6 | **Yes** — verbatim: "Compounded medications are regulated by state Boards of Pharmacy, but are not evaluated by the FDA for safety or efficacy. GLP-1 medications may carry risks including thyroid C-cell tumors (including thyroid cancer) and medullary thyroid carcinoma (MTC)…" | PP-Dec9 welludr (Required Safety Notice) |
| 7 | Cancel: "Monthly plan shipped every 4 weeks; cancel or change anytime". Refund: markets a "WEIGHT LOSS WARRANTY" / "90-day 100% money-back" banner, **but** its refund policy says "Lack of a desired result by itself does not qualify an accepted pharmacy order for a refund." (could not find the guarantee in terms, Nov 22) | INDEX commitment; GALLERY (welludr refund-banner caveat, read Nov 22) |

### embody (joinem.co) — full funnel + homepage (richest)
| # | Finding | Source |
|---|---|---|
| 1 | **Yes** — "YOUR APPROVAL IS VALID FOR 09:52" (approval screen); homepage "Price increases in 04 : 08 : 44 : 42"; exit popup "Your $250 bonus is reserved 02:55" | EM-funnel screen 13; PP-Dec9 embody; GALLERY |
| 2 | **Yes** — "Flat rate at $49/month" beside struck-through "$299"; tirz "$99/month" beside "$349" (embody's own comparison, not a verified regular price) | EM-funnel screen 14; GALLERY; PP-Dec9 embody |
| 3 | **Yes** — headline $49 sema = the 12-Month commitment/promo entry price; true month-to-month "Monthly Plan" = $99/mo (Dec 9 tiers: $99 monthly / $89 3-mo / $79 6-mo / $49 12-mo) | PP-Dec9 embody ("INCONSISTENCY to note") |
| 4 | **No** — "No Hidden Fees · No Monthly Membership · Cancel Anytime" | PP-Dec9 embody (product cards) |
| 5 | **Yes** — two PRE-CHECKED boxes: marketing "I agree to receive marketing emails and text messages (e.g., promotions, offers, reminders)… Consent is not a condition of purchase." + a pre-checked auto-renew subscription consent | EM-funnel screen 12; GALLERY ("two pre-checked consent boxes, including a marketing-consent box") |
| 6 | **Not assessed** — no verbatim embody "not FDA-approved" on-page disclosure captured; vials marked "Compound GLP-1 & GLP-1 + GIP", "RX Only" (footer legal text not transcribed). Our gallery caption states compounded = not FDA-approved, but that is our editorial line, not embody's wording | PP-Dec9 embody; EM-funnel |
| 7 | **Yes** — "em GUARANTEE: With Embody You Don't Pay a Dime If Your Prescription Isn't Approved… you will receive a full refund."; subscription "automatically renews monthly unless I cancel"; "Cancel Anytime" | EM-funnel screens 16 & 12; PP-Dec9 embody |

### altRx (altrx.com) — home/product/terms/refund (checkout NOT entered)
| # | Finding | Source |
|---|---|---|
| 1 | **No** countdown/urgency banner on home or product pages (Dec 3; no promo banner Dec 3 or Dec 6; a "Black Friday – 15% Off" code banner last seen Nov 20, now gone) | ALTRX-verify; INDEX row `altrx` |
| 2 | **No** strikethrough observed Dec 3/Dec 9 ("No Price Hike"). (Historical note: we previously removed altRx "regular price" claims; not re-observed Dec 3/9) | ALTRX-verify; INDEX; EM-funnel analysis note |
| 3 | **No** — "from $89"/"from $149", "Same price at every dose"; starting = ongoing | INDEX row `altrx` (read Dec 6) |
| 4 | **No standalone fee amount** — markets "transparent pricing… no membership fees"; but its Terms call the subscription a "membership" ("Your membership in the subscription program… begins at the moment you submit payment") with no separate charge | GALLERY (altRx features); ALTRX-verify (REFUND/TERMS) |
| 5 | **Not assessed** — checkout not entered; consent screens not observed | ALTRX-verify (method) |
| 6 | **Yes** — verbatim: "Compounded medications are prepared by state-licensed 503A compounding pharmacies. These medications are not FDA approved and have not been evaluated by the FDA for safety, efficacy, or quality." | ALTRX-verify (HOME footer disclosures; SEMA) |
| 7 | **Yes** — "You may cancel your Subscription Service at any time… at least 72 hours prior to your next billing date"; "ALL PAYMENTS FOR THE SUBSCRIPTION SERVICES ARE FINAL AND NON-REFUNDABLE AT THE TIME OF PURCHASE." (sole exception: provider "Medical Disqualification") | ALTRX-verify (REFUND, Aug 25, 2026) |

### Eden (tryeden.com) — homepage + pricing pages
| # | Finding | Source |
|---|---|---|
| 1 | **No** — "No pricing gimmicks or surprises"; no countdown/strikethrough (explicit contrast with embody) | PP-Dec9 Eden |
| 2 | **No** — flat table Month 1/2/3/Every month all $99 (sema) / $129 (tirz); "The price you start with is the price you keep." | PP-Dec9 Eden |
| 3 | **No** — "one flat, all-inclusive monthly price at every dose"; $99/$129 every month | PP-Dec9 Eden; INDEX row `eden` |
| 4 | **No separate fee shown** — pricing pages say no membership fee; "no annual or long term plans required" (Eden's Terms still mention a membership program) | INDEX commitment (read Nov 24); PP-Dec9 Eden |
| 5 | **Not assessed** — no funnel/checkout captured | — |
| 6 | **Not assessed** — no verbatim "not FDA-approved" disclosure captured; Eden markets "Authentic Eden™ GLP-1 medication, made in the U.S." | PP-Dec9 Eden |
| 7 | **Yes** — "month-to-month subscription, cancel in Account Settings at least 48 hours before renewal"; no long-term contract | INDEX commitment (read Nov 24) |

### Collective (joincollective.com) — homepage + pricing
| # | Finding | Source |
|---|---|---|
| 1 | **No** urgency/countdown observed; "Cancel Easily Anytime" ("Stop Overpaying" button is not a timer) | PP-Dec9 Collective; GALLERY |
| 2 | **No** strikethrough observed | PP-Dec9 Collective |
| 3 | **No** — $59/$69 is month-to-month, "Always the Same Price, Any Dose", "No Multi-Month Orders Required" (membership is separate — see #4) | PP-Dec9 Collective; GALLERY |
| 4 | **Yes — $199/year** — verbatim: "Collective membership required. Includes a 21-day free trial; after that, membership is $199/year, billed annually—not monthly. Cancel anytime." (≈ $16.58/mo averaged) | PP-Dec9 Collective; INDEX log |
| 5 | **Not assessed** — no funnel/checkout captured | — |
| 6 | **Not assessed** — no verbatim FDA disclosure captured ("Medical Grade") | PP-Dec9 Collective |
| 7 | **Yes** — month-to-month, no multi-month orders, "Cancel Easily Anytime"; membership billed annually after the 21-day trial | PP-Dec9 Collective; INDEX commitment |

### HealthRx (healthrx.com) — homepage (Dec 9) + plan pages (Dec 6)
| # | Finding | Source |
|---|---|---|
| 1 | **No** countdown observed on homepage ("Shop GLPs starting at $39.") | PP-Dec9 HealthRx |
| 2 | **No** strikethrough observed | PP-Dec9 HealthRx |
| 3 | **Yes** — homepage headline "$39 first month" (intro, requires a 3/6/12-month agreement) vs true month-to-month "$139/month, the same every month" (sema) and "$244/month" (tirz); 3-month agreement rate $125 / $199 | PP-Dec9 HealthRx; INDEX row `healthrx` (read Dec 6) |
| 4 | **No separate fee** — agreement rates shown with "10% member savings already applied" (baked in, not a standalone membership charge) | INDEX row `healthrx` |
| 5 | **Not assessed** — checkout/consent screens not captured | — |
| 6 | **Yes** — verbatim footer: "*Compounded medications are not FDA-approved. Prescribed only when clinically appropriate after a provider evaluation. Packaging and prescription labels vary by dispensing pharmacy." | PP-Dec9 HealthRx |
| 7 | Cancel terms not captured verbatim; month-to-month price has no agreement; the $39 first month and lower rates "require a 3-month agreement" | INDEX commitment (read Dec 6) |

### TrimRx (trimrx.com) — homepage only
| # | Finding | Source |
|---|---|---|
| 1 | **No** countdown; banner "Save $140 + Free Shipping — Applied automatically at checkout" (no timer) | PP-Dec9 TrimRx |
| 2 | **Anchor framing, no struck-through number** — "Save $140" claim; no reference price shown | PP-Dec9 TrimRx; GALLERY |
| 3 | **Not clearly assessed** — single "Weight Loss Plans Starting at $149" (homepage Dec 9); a different page showed "Starting at $179" Dec 6; no per-drug or monthly-vs-commitment split observed | PP-Dec9 TrimRx; INDEX row `trimrx` |
| 4 | **No** — "No Surprise Fees"; "Straightforward pricing with no surprise fees." | PP-Dec9 TrimRx; GALLERY |
| 5 | **Not assessed** — no funnel/checkout captured | — |
| 6 | **Not assessed** — no verbatim FDA disclosure captured; vials "RX ONLY" | PP-Dec9 TrimRx |
| 7 | **Yes** — "Cancel Before Your Next Billing Cycle" | PP-Dec9 TrimRx; GALLERY |

### Medvi (medvi.com) — homepage
| # | Finding | Source |
|---|---|---|
| 1 | **Yes** — "Price increases in 04 : 08 : 34 : 30" (hero card); banner "OFFER ENDS DECEMBER 14TH" | PP-Dec9 Medvi |
| 2 | **Yes** — "Was $199 Now starting at $99"; "In Stock · Starting at $199 $99" and "$299 $166" (struck-through $199/$299, Medvi's own comparison) | PP-Dec9 Medvi |
| 3 | **Yes** — headline "starting at $99" (sema) / "$166" (tirz) is the promo; Medvi's own regular comparison is "Was $199" / "$299"; "Up to $100 OFF" | PP-Dec9 Medvi |
| 4 | **No** — "No hidden fees"; "None - no membership or hidden fees" | PP-Dec9 Medvi; INDEX commitment |
| 5 | **Not assessed** — no funnel/checkout captured | — |
| 6 | **Yes** — verbatim: "Compounded drug products are not approved or evaluated for safety, effectiveness, or quality by the FDA. Prescription required." | PP-Dec9 Medvi |
| 7 | "No membership or hidden fees"; explicit cancel terms not captured verbatim | PP-Dec9 Medvi; INDEX commitment |

### Sprout (sprouthealth / joinsprout) — pricing page (full tiers)
| # | Finding | Source |
|---|---|---|
| 1 | **No** countdown observed | PP-Dec9 Sprout |
| 2 | **No** strikethrough observed (tier table only) | PP-Dec9 Sprout |
| 3 | **Yes** — headline "from $99" (sema) / "$149" (tirz) = 12-month plan; true month-to-month = $149 (sema) / $199 (tirz) | PP-Dec9 Sprout; INDEX row `sprout` |
| 4 | **No** — "No membership fee" | INDEX commitment |
| 5 | **Not assessed** — no funnel/checkout captured | — |
| 6 | **Yes** — verbatim: "Compounded semaglutide and compounded tirzepatide are not FDA-approved and are not the same as Wegovy, Ozempic, Zepbound or Mounjaro. They are not generic versions of any brand-name drug." + footer "Compounded medications are not FDA-approved. Rx required; not everyone qualifies. Availability and pricing vary by state." | PP-Dec9 Sprout |
| 7 | **Yes** — "Plans renew until cancelled"; monthly option "no commitment" | PP-Dec9 Sprout; INDEX commitment |

### bmiMD (bmimd.com) — product/plan pages
| # | Finding | Source |
|---|---|---|
| 1 | **No** countdown observed | PP-Dec9 bmiMD |
| 2 | **Savings framing, no struck-through base** — "SAVE $90 — $357 Every 3 months" (sema), "SAVE $210 — $477 Every 3 months" (tirz) | PP-Dec9 bmiMD |
| 3 | **Yes** — headline "from $99" (sema) / "$139" (tirz) = 12-mo BEST DEAL; true month-to-month (1-mo) = $129 (sema) / $179 (tirz) | PP-Dec9 bmiMD; INDEX row `bmimd` |
| 4 | **No** — "No Membership · No Hidden [fees] · Cancel anytime · Free Shipping" | PP-Dec9 bmiMD |
| 5 | **Not assessed** — no funnel/checkout captured | — |
| 6 | **Not assessed** — no verbatim FDA disclosure captured; products marked "Compounded" | PP-Dec9 bmiMD |
| 7 | **Yes** — "Cancel anytime"; edge "fully refundable if you're not eligible" | PP-Dec9 bmiMD; INDEX |

### SHED (tryshed.com) — products only Dec 9 (no price shown)
| # | Finding | Source |
|---|---|---|
| 1 | **Not assessed** — only the product section was captured Dec 9 | PP-Dec9 SHED |
| 2 | **Not assessed** | PP-Dec9 SHED |
| 3 | **Not assessed** — no price Dec 9; index row "from $199/$299" is a stale Nov 3 read; "30% off first month" seen Nov 26 (no price that day) | PP-Dec9 SHED; INDEX row `shed` |
| 4 | **Not assessed** (index edge implies none; not observed) | — |
| 5 | **Not assessed** | — |
| 6 | **Not assessed** — product claims "Lose up to 15%/20% of body weight*" carry an asterisk, but the disclosure text was not captured | PP-Dec9 SHED |
| 7 | Edge note (not re-verified Dec 9): "5%-in-120-days money-back guarantee"; HSA/FSA | INDEX row `shed` |

### Non-index providers we hold data on (context only; operator decision pending on adding)
- **Luvo** — **Membership: No** ("No membership fees", verbatim). Headline ≠ ongoing: **Yes** — "50% off your first 4 weeks" intro (sema inj $104.50 first 4 wks, then $209; tirz inj $124.50 then $249). No countdown/strikethrough/FDA-disclosure captured; consent not assessed. (PP-Dec9 Luvo)
- **MEDGm** — only homepage captured: "STARTING AT $79" sema / "STARTING AT $119" tirz, banner "WINTER PROMO!". No countdown/strikethrough/membership/consent/FDA-disclosure/refund captured — effectively **not assessable**. (PP-Dec9 MEDGm)
- **Wellorithm** — Headline ≠ ongoing: **Yes** — "$179 for your first month. Then $299 per calendar month" (sema); "$279 for your first month. Then $399 per calendar month" (tirz). FDA disclosure **Yes** (verbatim): "Compounded medications are not FDA-approved. The FDA does not review them for safety, effectiveness, or quality…" Refund: "16-week weight-loss refund warranty. Conditions apply." No countdown/strikethrough/pre-checked-consent captured. (PP-Dec9 Wellorithm)

### Table A verdict — assessable now? (enough first-hand data for the scorecard)
| Provider | Verdict | If partial/no: exact funnel screens the operator must send |
|---|---|---|
| welludr | **Yes** | — (full funnel Dec 4 + homepage Dec 9) |
| embody | **Yes** | (optional) footer legal / product-page FDA-disclosure text, to turn criterion 6 from "not assessed" to a quote |
| altRx | **Partial** | Checkout contact/consent screen (to assess pre-checked consent); a countdown is unlikely but confirm on checkout |
| Eden | **Partial** | Checkout contact/consent screen; the page footer / "important safety information" block (FDA disclosure) |
| Collective | **Partial** | Checkout contact/consent screen; footer FDA-disclosure block |
| HealthRx | **Partial** | Checkout contact/consent screen; "View plans" screen re-read (ongoing price) if refreshing #3 |
| TrimRx | **Partial** | Per-drug / plan-selection screen (monthly vs commitment); checkout consent screen; footer FDA disclosure |
| Medvi | **Partial** | Checkout contact/consent screen (strong otherwise: countdown, strikethrough, FDA all captured) |
| Sprout | **Partial** | Checkout contact/consent screen (strong otherwise: FDA + headline split captured) |
| bmiMD | **Partial** | Checkout contact/consent screen; footer FDA-disclosure block |
| DirectMeds | **Partial** | Checkout contact/consent screen; a non-promo/regular pricing screen; footer FDA disclosure |
| SHED | **No** | The "Find your plan" pricing/plan screen (price); homepage banner; checkout consent screen; footer FDA disclosure |

**DirectMeds** row detail (home + exit popup captured Dec 9):
1. **Yes** countdown — "Deal ends in: 01:13:04:16"; exit popup "LIMITED-TIME ONLY". 2. Discount anchor — "HOLIDAY DEAL | UP TO 77% OFF LIMITED TIME", "Up to $228 OFF" / "Up to $280 OFF" (no struck-through base number shown). 3. **Yes** — headline "$69/mo … lock in for life" is a limited-time promo; regular/ongoing price not shown Dec 9 (prior index "from $249" superseded). 4. **No** — "no subscriptions, no surprise charges". 5. Not assessed. 6. Not assessed (popup fine print "*Offer eligibility and medication pricing vary…"; no FDA-status disclosure captured). 7. "full refund if the doctor does not approve treatment"; "no subscriptions". (PP-Dec9 DirectMeds; INDEX row `directmeds`)

**Tally:** fully assessable now = **2** (welludr, embody). Partial = **9** (altRx, Eden, Collective, HealthRx, TrimRx, Medvi, Sprout, bmiMD, DirectMeds). Not assessable = **1** (SHED). The single screen that unlocks the most partials is the **checkout contact/consent screen** (needed for 9 of them to score the pre-checked-consent criterion).

---

## TABLE B — Brand-name self-pay shelf (dated, attributed; no efficacy claims as fact)
All figures are the provider's own listed self-pay price, read **Dec 9, 2026** (operator screenshots) unless noted. Efficacy claims the providers attach (e.g. altRx's "highest efficacy", "22.5% average body weight reduction") are **not** reproduced here as fact.

| Brand (ingredient) | Provider | Listed self-pay price | Read / note |
|---|---|---|---|
| Ozempic (semaglutide) | welludr | $1,399/mo | Dec 9, 2026 — "Ozempic Starting at $1,399 (CONTAINS SEMAGLUTIDE)", month-to-month |
| Ozempic (semaglutide) | Luvo | $1,299/mo | Dec 9, 2026 — "Ozempic® Injection $1299 … 4 weeks of injections … No membership fees" |
| Ozempic (semaglutide) | altRx | $1,149/mo | **Earlier read only — NOT seen Dec 9** (see reconciliation flag A) |
| Wegovy (semaglutide) | altRx | $1,579/mo | Dec 9, 2026 — altRx brand shelf |
| Wegovy (semaglutide) | Sprout | $1,799/mo | **Earlier read only — NOT seen Dec 9** (see reconciliation flag B) |
| Zepbound (tirzepatide) | altRx | $1,249/mo | Dec 9, 2026 — altRx brand shelf |
| Zepbound (tirzepatide) | welludr | $1,599/mo | Dec 9, 2026 — "Zepbound starting at $1,599 (CONTAINS TIRZEPATIDE)" |
| Zepbound (tirzepatide) | Luvo | $1,399/mo | Dec 9, 2026 — "Zepbound® Injection $1399 … No membership fees" |
| LillyDirect / NovoCare (manufacturer-direct) | — | **PENDING operator screenshot** | No first-hand price held; do not use memory. Needed before any manufacturer-direct row goes on the tracker |

### Reconciliation with `BRAND_SHELF` (src/lib/price-index.ts lines 531–535)
Current code constant:
- `Ozempic` (Semaglutide): "$1,149-$1,399/mo" — altRx $1,149 · welludr $1,399
- `Zepbound` (Tirzepatide): "$1,249-$1,599/mo" — altRx $1,249 · welludr $1,599
- `Wegovy` (Semaglutide): "$1,579-$1,799/mo" — altRx $1,579 · Sprout $1,799

Agreement / conflict vs Dec 9 operator screenshots:
- **Matches (confirmed Dec 9):** welludr Ozempic $1,399; welludr Zepbound $1,599; altRx Zepbound $1,249; altRx Wegovy $1,579.
- **FLAG A — altRx Ozempic $1,149 not re-verified Dec 9.** altRx's Dec 9 brand shelf showed only Zepbound $1,249 and Wegovy $1,579; **no Ozempic price was captured**. The $1,149 is from an earlier read; either re-verify or stop citing it as current. This is the low end of the code's Ozempic range, so the range "$1,149-$1,399" rests on an unconfirmed figure.
- **FLAG B — Sprout Wegovy $1,799 not re-verified Dec 9.** Sprout's Dec 9 read was compounded tiers only; no brand Wegovy price captured. The code's Wegovy upper bound depends on it.
- **NEW — Luvo not in `BRAND_SHELF`.** Luvo Ozempic $1,299 and Zepbound $1,399 (Dec 9) are not yet represented; Luvo is also not yet an index row (operator decision pending). If Luvo is added, Ozempic would read altRx $1,149(?) / Luvo $1,299 / welludr $1,399, and Zepbound altRx $1,249 / Luvo $1,399 / welludr $1,599.

Suggested reconciled ranges (Dec 9 confirmed figures only; flag the unconfirmed ones rather than silently keeping them) — **Sloane/operator to decide**, I do not edit code:
- Ozempic: confirmed Dec 9 = welludr $1,399 + Luvo $1,299 → "$1,299–$1,399/mo" if altRx $1,149 is dropped pending re-check; "$1,149–$1,399" only if altRx $1,149 is re-verified.
- Wegovy: confirmed Dec 9 = altRx $1,579 only → "$1,579/mo" until Sprout $1,799 is re-verified.
- Zepbound: confirmed Dec 9 = altRx $1,249 · Luvo $1,399 · welludr $1,599 → "$1,249–$1,599/mo" (unchanged range; Luvo sits inside it).

### Compounded range for the delta stat (Dec 9, first-hand)
- **Lowest compounded:** semaglutide **$35/mo (welludr)**; tirzepatide **$65/mo (welludr)**. (INDEX row `wellmedr`, read Dec 6; same prices PP-Dec9.)
- **Highest compounded:** **Wellorithm** semaglutide **$299/mo**, tirzepatide **$399/mo** (ongoing/calendar-month price; first month discounted to $179/$279). (PP-Dec9 Wellorithm.)

Delta arithmetic (brand self-pay vs lowest compounded, shown):
- Ozempic $1,399 − welludr sema $35 = **$1,364/mo**; $1,399 ÷ $35 = **≈ 40.0×**.
- Wegovy $1,579 − welludr sema $35 = **$1,544/mo**; $1,579 ÷ $35 = **≈ 45.1×**.
- Zepbound $1,599 − welludr tirz $65 = **$1,534/mo**; $1,599 ÷ $65 = **≈ 24.6×**.
- Lowest brand Zepbound $1,249 − welludr tirz $65 = **$1,184/mo**; $1,249 ÷ $65 = **≈ 19.2×**.
- Compounded spread: sema $35 → $299 = **8.5×** (299 ÷ 35 = 8.54); tirz $65 → $399 = **6.1×** (399 ÷ 65 = 6.14).

---

## Could not verify (left out)
- altRx brand **Ozempic** current price (not shown Dec 9; $1,149 is an earlier read).
- Sprout brand **Wegovy** current price (not shown Dec 9; $1,799 is an earlier read).
- LillyDirect / NovoCare **manufacturer-direct** prices — no first-hand screenshot held; left as PENDING.
- Pre-checked marketing-consent status for all providers except welludr (opt-in) and embody (pre-checked) — checkout screens not captured.
- Verbatim "not FDA-approved" disclosures for embody, Eden, Collective, TrimRx, bmiMD, DirectMeds, SHED — not captured in the screens we hold.
- SHED Dec 9 price — products only; row stays at the stale Nov 3 read with its "Older read" marker.
- DirectMeds regular (non-promo) price — only the "$69/mo lock in for life" promo was shown.

## Safety and wording notes (for the medical reviewer)
- **Compounded wording:** welludr, altRx, HealthRx, Medvi, Sprout and Wellorithm each carry a verbatim "not FDA-approved / not evaluated by the FDA" disclosure (quoted above) — safe to reuse with attribution. For embody, Eden, Collective, TrimRx, bmiMD, DirectMeds, SHED we have **no** first-hand FDA-status quote; our page must supply the "compounded = not FDA-approved" context itself (house rule 2) rather than attribute a disclosure these providers may not display.
- **Do not reproduce as fact:** embody "most potent and effective option of all GLP-1 medications"; welludr "America's #1", "94% chance", "lose over 22%", "3.75 to 5 lbs per week"; altRx "highest efficacy", "22.5% average body weight reduction", "15–17%". All are marketing claims; attribute and add clinical context (STEP semaglutide ~15% at 68 weeks; SURMOUNT tirzepatide ~20–21% at 72 weeks — trial-endpoint averages, not timelines).
- **Reference/strikethrough prices** ($299/$349 at embody; $199/$299 at Medvi) are the providers' **own** comparison figures, not regular prices we have verified — label them as such.
- **welludr refund caveat:** the "90-day 100% money-back / WEIGHT LOSS WARRANTY" banner conflicts with welludr's own refund policy ("Lack of a desired result by itself does not qualify… for a refund"). Flag before any "money-back guarantee" wording is used for welludr.
- **Dark-pattern facts (business practice, safe to state as observed):** embody pre-checked marketing + auto-renew consent boxes, "approval valid for 09:52" and "price increases" countdowns; Medvi and DirectMeds countdowns ("price increases", "deal ends in"). welludr's SMS consent is opt-in, a point of contrast.
- **No Trustpilot** anywhere (house rule 4): the "4.8 / Excellent" and "TrustPilot Excellence Award" strings captured in sources must NOT be rendered on the site, in the scorecard, or in social.

## Blocked hosts
None newly hit — this pass used only persisted repo evidence (no live fetches), per the brief. Known blocked provider hosts for future live reads: ro.co (Ro stays a secondary-source lead), and most provider sites per the operator; FDA warning-letter pages need curl-through-proxy (WebFetch returned 401 on fda.gov in the altRx verify pass).
