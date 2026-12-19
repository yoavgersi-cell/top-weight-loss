# next-hub-analysis — research
Date: 2026-12-19 · Author: Atlas · Status: ready · Brief: operator request in chat (2026-12-19): "find which specific vertical we could open as the next hub, replicating treatmentshub; any vertical, US market; check business, feasibility, trends, everything". Read-only; nothing built.
Next: operator decision (pick a candidate or ask for a second pass), then Cleo for a launch brief.

## תקציר למפעיל (Hebrew summary)
- **המלצה: האב השוואתי לבדיקות מעבדה ביתיות / בדיקות דם ל‑longevity** (Function Health, Superpower, Quest Health, Labcorp OnDemand, Everlywell). זה הוורטיקל היחיד שבו כל ששת הקריטריונים יוצאים בינוני ומעלה: עמלה מאומתת של 100$ למכירה (Superpower, נקרא היום), תוכנית אפיליאציה של Quest דרך Impact, מימון של 450M$ ל‑Function ביולי 2026, מודל ללא מרשם (פחות סיכון רגולטורי ומילולי), והמודל שלנו (אינדקס מחירים מתוארך, "האם X לגיטימי", X מול Y) מתאים בדיוק כי המתחרה המרכזי בתוכן ההשוואתי הוא Superpower עצמה.
- **מקום שני ושלישי: טיפולי עור במרשם (tretinoin/אקנה) ושינה (בדיקת דום נשימה ביתית, CPAP).** שניהם עם ביקוש גדול, אבל עמלות נמוכות יותר (Curology 24$ למכירה) או לא מכומתות (cpap.com), ומתחרים חזקים ששולטים בתוכן. ההמלצה שלי: לא האב חדש, אלא ורטיקלים נוספים בתוך treatmentshub, שהקוד שלו תומך בזה בשורה אחת.
- **לא מומלץ כהאב:** פפטידים (ביקוש מתפוצץ, אבל מכתבי אזהרה של ה‑FDA באוגוסט 2026 ומוצרים לא מאושרים; מתנגש בכללי הבית), ADHD אונליין (כלל DEA חדש מ‑1.1.2027, פרשת Done), ביטוח חיות מחמד (שוק צומח 19.4% אבל NerdWallet/Forbes/MarketWatch שולטים, והעמלות הן לליד ולא מאומתות), מערכות התראה רפואיות (ביקוש יורד 33%‑), תיירות רפואית (ליד‑ג'ן לא מאומת, תוכן ממומן).
- **מה לא הצלחתי לאמת:** שיעור העמלה של Quest ו‑Function (הדפים מאשרים שקיימת תוכנית, לא את הסכום), עמלות ביטוח חיות ממקור ראשוני, נפחי חיפוש למונחי הראש של בדיקות המעבדה (Ahrefs על Free, Keyword Tool ללא מטמון), וביצועי 9 האתרים הקודמים שלכם ב‑GSC (Windsor חסום). ראה סעיפים 6 ו‑9.

## 1. Question and scope
Which vertical should the operator open as the next "hub" site, replicating the treatmentshub.com model (independent comparison hub, verified dated price index, provider reviews and "is X legit" pages, brand clusters, affiliate CTAs through a network, medical reviewers)? Any vertical, US market. Deliverable: scored shortlist, deep-dive on the top 3, recommendation, and what could not be verified.

## 2. What "the treatmentshub model" is, measured from the repo (read 2026-12-19)
| Fact | Figure / quote | Source | Read | Confidence |
|---|---|---|---|---|
| Live verticals | weight-loss, hair-loss, trt, hrt, online-therapy, ed; hearing-aids retired Sep 2026 as "off-topic from the GLP-1 / hormone / telehealth-medicine cluster" | `src/lib/config.ts:376-408` | 2026-12-19 | verbatim |
| Adding a vertical | "Adding a vertical later is a single entry here - nothing else in the routing or CMS is hard-coded to a specific vertical." | `src/lib/config.ts:363-364` | 2026-12-19 | verbatim |
| Affiliate network | 42 CTA links on `track.revoffers.com` (aff_id 12904), 1 on vyrov30g.com | grep of `src/` | 2026-12-19 | derived (count) |
| Google baseline | hub: 0 clicks / ~70 impressions (Nov 2 to 13); legacy host 7 clicks / ~3,460 impressions; Bing ~44 clicks / ~4,700 impressions (Oct 19 to Nov 15) | `ops/briefs/2026-11-16-weekly-review.md` | 2026-12-19 | verbatim (Cleo's rounded aggregates) |
| Indexation | 180 of ~480 pages indexed, 287 discovered-not-indexed (GSC to 2026-11-13) | `ops/qa/2026-11-18-indexation.md` via 2027 plan | 2026-12-19 | verbatim |
| Domain Rating | treatmentshub.com DR 7.0 (Ahrefs free, 2026-12-19); was 8 on 2026-11-16 | Ahrefs `public-domain-rating-free` | 2026-12-19 | verbatim |
| Prior hub attempts | GSC properties connected to Windsor: thetopwebhosting.com, thetophomewarranty.com, dogfoodscout.com, zollopet.com, hrtwomen.com, edtreatmenthub.com, toponlinetherapy.io, topglp1.io, topweightloss.io, treatmentshub.com | Windsor `get_connectors` | 2026-12-19 | verbatim |
| Prior hub performance | **not readable**: Windsor reads paused ("15 accounts connected ... Free plan includes 1 account") | Windsor `get_data` error | 2026-12-19 | n/a |

Read: the replicable asset is the machine (vertical-agnostic codebase, price index with change log, reviewer roster, agent pipeline, RevOffers relationship), not a measured search position. The measured Google baseline is close to zero and DR is 7, so "success" here must mean something I cannot see in the repo (affiliate revenue, GA4 conversions). The operator should state the success metric before a domain is bought; this file scores market opportunity, not past revenue.

## 3. Scoring framework
Six criteria, 1 to 5 each. Weights: Demand 20%, Monetization 25%, Winnability 20%, Model fit 15%, Regulatory and reputational risk 10% (5 = low risk), Trend 10%. A regulatory **gate** overrides the score: a vertical whose core products are unapproved or under active FDA/DEA enforcement is not recommended as a standalone hub whatever its score (house-rules §1 and §2).

Arithmetic shown for the top rows. Weighted score = 0.20·D + 0.25·M + 0.20·W + 0.15·F + 0.10·R + 0.10·T.

| # | Candidate hub | D | M | W | F | R | T | Weighted | Gate | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | At-home lab testing / longevity biomarkers | 3 | 5 | 3 | 5 | 4 | 5 | 0.6+1.25+0.6+0.75+0.4+0.5 = **4.10** | pass | **Recommended new hub** |
| 2 | Peptides and longevity injectables (NAD+, BPC-157, sermorelin) | 5 | 4 | 4 | 3 | 1 | 5 | 1.0+1.0+0.8+0.45+0.1+0.5 = 3.85 | **fail** | Watch item only; not a hub |
| 3 | Prescription skincare telehealth (tretinoin, acne, melasma) | 5 | 3 | 2 | 4 | 3 | 4 | 1.0+0.75+0.4+0.6+0.3+0.4 = 3.45 | pass | treatmentshub vertical, not a new domain |
| 4 | Sleep (home sleep apnea test, online CPAP, Zepbound OSA, Inspire) | 4 | 3 | 2 | 4 | 4 | 4 | 0.8+0.75+0.4+0.6+0.4+0.4 = 3.35 | pass | treatmentshub vertical, not a new domain |
| 5 | Metabolic devices (OTC CGM: Stelo, Lingo) | 4 | 2 | 2 | 4 | 5 | 4 | 0.8+0.5+0.4+0.6+0.5+0.4 = 3.20 | pass | Section inside weight-loss |
| 6 | Pet insurance (+ pet telehealth) | 5 | 3 | 1 | 2 | 4 | 5 | 1.0+0.75+0.2+0.3+0.4+0.5 = 3.15 | pass | Strongest non-health option, but incumbents DR 90+ |
| 7 | Life insurance | 5 | 4 | 1 | 1 | 3 | 3 | 2.95 | pass | Saturated; no |
| 8 | ADHD / online psychiatry meds | 4 | 3 | 2 | 3 | 2 | 3 | 2.90 | fail (DEA) | Already inside online-therapy; no |
| 9 | Medical tourism (hair transplant Turkey, dental) | 4 | 2 | 3 | 2 | 2 | 4 | 2.80 | pass | Lead-gen unverified; sponsored-content SERP; no |
| 10 | Medical alert / senior safety | 2 | 4 | 1 | 2 | 5 | 3 | 2.70 | pass | Demand falling; no |
| 11 | Home warranty (operator tried) | 4 | 3 | 1 | 1 | 4 | 3 | 2.60 | pass | no |
| 12 | Menopause / midlife women | – | – | – | – | – | – | – | – | Existing HRT vertical; expand there (see §5.4) |
| 13 | Online dietitian (Nourish, Fay) | ? | 1 | ? | 3 | 5 | 4 | not scored | – | Insurance-paid model, weak affiliate; no |
| 14 | Pet telehealth / online vet | 2 | ? | ? | 2 | 4 | 3 | not scored | – | "chewy online vet" 1,000/mo, trend −32; no |
| 15 | Addiction telehealth (Suboxone, alcohol) | ? | ? | ? | 2 | 2 | 3 | not scored | – | Sensitive, no monetization data; no |
| 16 | Dental implants / aligners | 5 | ? | 1 | 1 | 3 | 2 | not scored | – | Local lead-gen; aligner DTC collapsed; no |
| 17 | Fertility / egg freezing | ? | ? | ? | 2 | 3 | 4 | not scored | – | No cached demand data; could not verify |
| 18 | Birth control / sexual health telehealth | 2 | ? | ? | 4 | 3 | 3 | not scored | – | "birth control online" 4,400/mo (+50); section, not hub |

Score inputs are in §4 (demand), §5 (deep dives) and §7 (incumbent DR). "?" = no verified datum; the row is left unscored rather than guessed.

## 4. Demand: verified rows (Keyword Tool guest, Google US, cached values; cache date not stated by the tool; pulled 2026-12-19)
Trend = the tool's 12-month relative change in percent. Only head terms with a cached metric are listed; terms that returned strings only are in §6.

| Keyword | Volume / mo | Trend | Google top-of-page bid | Candidate |
|---|---|---|---|---|
| continuous glucose monitoring | 110,000 | 0 | $2.59 to $6.53 | 5 |
| female hormone test | 9,900 | +22 | $3.52 to $17.30 | 1 |
| tretinoin | 368,000 | +235 | $1.58 to $7.18 | 3 |
| tretinoin cream | 301,000 | +50 | $1.29 to $5.88 | 3 |
| acne treatment | 246,000 | +50 | $1.88 to $8.31 | 3 |
| sleep apnea | 368,000 | +22 | $0.48 to $4.32 | 4 |
| obstructive sleep apnea | 90,500 | +22 | $0.40 to $4.70 | 4 |
| cpap machine | 246,000 | +50 | $1.29 to $4.55 | 4 |
| sleep apnea test at home | 22,200 | +50 | $2.21 to $11.09 | 4 |
| inspire sleep apnea | 60,500 | 0 | $1.33 to $37.83 | 4 |
| best cpap machine | 6,600 | +23 | $0.69 to $4.39 | 4 |
| pet insurance | 368,000 | +123 | $12.34 to $38.48 | 6 |
| best pet insurance | 40,500 | +50 | $10.65 to $32.24 | 6 |
| best pet insurance for dogs | 33,100 | +22 | $11.95 to $36.05 | 6 |
| lemonade pet insurance | 135,000 | −18 | $4.83 to $13.72 | 6 |
| peptides for weight loss | 165,000 | +123 | $3.19 to $10.49 | 2 |
| peptides online | 6,600 | +125 | $0.07 to $6.19 | 2 |
| reta weight loss | 40,500 | +174 | none | 2 |
| adhd test | 135,000 | +49 | $1.08 to $3.63 | 8 |
| online adhd medication | 1,000 | +30 | $14.16 to $49.51 | 8 |
| medical alert systems | 9,900 | −33 | $6.38 to $19.94 | 10 |
| home warranty | 49,500 | +49 | $17.93 to $66.48 | 11 |
| life insurance | 246,000 | +124 | $0.38 to $43.93 | 7 |
| hair transplant | 74,000 | 0 | $3.41 to $18.34 | 9 |
| fue hair transplant | 22,200 | −76 | $2.65 to $14.21 | 9 |
| dental implants cost | 135,000 | −55 | $2.74 to $16.03 | 16 |
| birth control online | 4,400 | +50 | $4.99 to $21.92 | 18 |
| menopause treatment | 9,900 | −55 | $1.76 to $8.34 | 12 |
| online menopause treatment | 320 | +86 | $7.26 to $42.91 | 12 |
| telehealth | 135,000 | +50 | $3.29 to $14.38 | context |
| online doctor | 18,100 | +50 | $5.50 to $16.20 | context |
| Baselines of existing verticals: weight loss 301,000 (+233); semaglutide 368,000 (+83); erectile dysfunction 550,000 (+122); hair loss treatment 301,000 (−45); online therapy 74,000 (0, bid to $46.04) | | | | existing |
| Operator's past hubs: web hosting 201,000 (+308); dog food 246,000 (−18) | | | | past |

Note on candidate 1: the head terms "at home blood test", "blood test online", "lab tests online", "function health", "everlywell", "longevity" returned autosuggest strings but no cached volume, so demand for the recommended hub is scored 3 on brand and adjacent evidence (female hormone test, CGM, funding and membership figures in §5.1), not on a measured head-term volume. This is the single biggest gap in the recommendation; a paid Ahrefs or Keyword Tool Pro month closes it.

## 5. Deep dives (primary sources read 2026-12-19 unless stated)

### 5.1 At-home lab testing / longevity biomarkers (recommended)
| Fact | Exact figure / quote | Source | Doc date | Confidence |
|---|---|---|---|---|
| Superpower partner payout | "Earn $100 for every new member you refer"; "$100 per sale"; "Top partners earn $1,000-$10,000/mo"; "Earn $200 when the referred partner earns at least $400 in commissions" | https://partners.dub.co/superpower (linked from superpower.com footer) | undated page | verbatim |
| Superpower price and panel | "Black Friday: Superpower membership now $179 $199"; "100+ biomarkers tested"; "Starts at $179/year"; "4.4 on Trustpilot · 64,000+ members"; "Blood + Genome Bundle $299" | https://superpower.com/ and /welcome | undated, Black Friday banner live on 2026-12-19 | verbatim |
| Function Health price and panel | "$365 per year"; "160+ lab tests across your whole body"; "Test at 2000+ Quest locations nationwide, or schedule an at-home blood draw ... for an additional charge"; "in all states except New York and New Jersey"; gift promo "$365 $295"; add a member "$295/year (regularly $340/year)" | https://www.functionhealth.com/pricing | undated | verbatim |
| Function affiliate terms | Promotion Endorsement Policy defines "Function Health Ambassador" and requires disclosure that the collaborator "has received compensation, product and/or other consideration from Function"; no rate published | https://www.functionhealth.com/legal/promotion-endorsement-policy | undated | verbatim (rate: not published) |
| Function funding | $450M growth financing, July 30, 2026, non-dilutive (General Catalyst Customer Value Fund); $298M Series B at $2.5B valuation, Nov 2025 | fiercehealthcare.com, techcrunch.com (search results) | 2026-07-30; 2025-11-19 | secondary |
| Quest Health affiliate | "Quest's affiliate program is easy to join, enables you to start earning on each lab test sold"; "fill out the form to apply to Impact, our affiliate network partner"; no rate published; site promo "Spend $300+, Save 20% on most lab tests" | https://www.questhealth.com/affiliate-program.html | undated | verbatim (rate: not published) |
| Quest consumer business | "grew by more than 20 percent year over year in 2025 to $250 million"; partners include Function Health, Oura, Whoop | 360dx.com (search result) | 2026 (date not shown) | secondary |
| Labcorp OnDemand | consumer-initiated tests, prices seen on the home page $89 to $499 ("$499", "$399", "$319", "$159", "$149", "$89"); "Order Lab Tests from Home Without a Doctor's Visit" | https://www.ondemand.labcorp.com/ | undated | verbatim (price list partial) |
| Everlywell affiliate | 4.8% to 9.6% per sale, 45-day cookie, Impact platform; Everlywell's own affiliate page 404 (two URLs tried) | getlasso.co, fmtc.co (search results) | undated | secondary |
| Hims & Hers direction | "Cross-sell potential increases further as we extend the reach of lab testing on our platform"; "categories like hormonal health, longevity medicine, and peptide therapy" | Q2 2026 earnings call transcript PDF (s27.q4cdn.com) | 2026-08 | verbatim |
| Regulatory status of lab-developed tests | "On March 31, 2025, a federal district court vacated that final rule." "On September 19, 2025, the FDA issued a final rule reverting to the text of the regulation as it existed prior to the effective date of the May 2024 final rule." | https://www.fda.gov/medical-devices/in-vitro-diagnostics/laboratory-developed-tests | Content current as of 09/19/2025 | verbatim |
| Competitor content | Superpower publishes its own "X vs Y" pages (superpower.com/biomarker-testing-companies/function-health-vs-insidetracker/...) and "What Is the Best At-Home Blood Test?"; DR 70 | search results; Ahrefs DR | 2026-12-19 | verbatim (DR), secondary (SERP) |

Numbers for tables (arithmetic shown):
- Superpower bounty as share of first-year price: $100 / $199 = 50.3% (list price); $100 / $179 = 55.9% (Black Friday price).
- Function vs Superpower annual price: $365 − $199 = $166 more for 160+ vs 100+ tests, i.e. 60 or more extra tests for $166 (Function counts "lab tests", Superpower "biomarkers": not the same unit, so show both labels, do not compute a per-biomarker price).
- Labcorp OnDemand single-test range seen: $89 to $499 (partial read of the home page, not the catalog).

Why it fits the model: non-prescription (no compounded-drug wording, no dose language), subscription and single-purchase prices that change often (our dated price index and change log are the edge), a handful of national providers plus two lab giants (a natural "best of" and "X vs Y" matrix), and the loudest comparison publisher is a vendor (Superpower), which an independent, dated, disclosed table beats on trust. The audience overlaps the hormone verticals already on treatmentshub (TRT and HRT buyers test first), so cross-links are natural.

Risks and wording: tests are wellness screening, not diagnosis; the reviewer must check every claim about "early detection"; state exclusions (Function: not NY, NJ) must be shown; Quest and Function are partners, so "independent" claims about Function need care; no FDA-approval language applies to these panels (they are CLIA-lab tests, and the FDA LDT rule is vacated, so say nothing about approval).

### 5.2 Prescription skincare telehealth
| Fact | Exact figure / quote | Source | Doc date | Confidence |
|---|---|---|---|---|
| Curology price | "$24.95 * when you subscribe" | https://curology.com/ | undated | verbatim |
| Curology affiliate | "The payout is $24 per sale." "This program offers a 30-day cookie duration." | https://www.flexoffers.com/affiliate-programs/curology-affiliate-program/ | undated | verbatim (network listing) |
| Nurx skincare prices | "Tretinoin $30 / month x 3 months ($90 charged for 1 full size 45g tube)"; acne "starting at just $15/month"; "We accept insurance for prescriptions"; "Spironolactone ... has not been approved by the FDA as safe and effective to treat acne" | https://www.nurx.com/skincare-treatments/ | undated | verbatim |
| Musely | "Custom Prescription Cost Per Month $50-100" vs dermatologist "$400+"; "Compounded & shipped to you"; "Average savings $1,290 per patient, per year" | https://www.musely.com/ | undated | verbatim (vendor claims) |
| Hers skincare | 403 on fetch; not read | https://www.forhers.com/skincare | – | not read |
| Apostrophe | redirects to app.apostrophe.com/login (host not allowed); not read | – | – | not read |
| Compounded wording | "Compounded drugs are not FDA-approved." | https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers | Content current as of 09/16/2025 | verbatim |
| FDA on telehealth marketing | 30 warning letters to telehealth companies marketing compounded GLP-1s (March 3, 2026); 25 more the week of June 15, 2026 | foley.com, drugtopics.com (search results) | 2026-03; 2026-06 | secondary |

Read: demand is the largest of any candidate (tretinoin 368,000/mo, +235), but the verified payout is $24 per $24.95 subscription (about 1 month of revenue), the SERP is beauty media plus vendor blogs (Healthline, Miiskin, MedSwitcher, finvsfin), and most products are compounded, which puts every page under the same wording rules as our GLP-1 pages. Better as a seventh treatmentshub vertical (reuse the compounded safety box) than as a new domain.

### 5.3 Sleep
| Fact | Exact figure / quote | Source | Doc date | Confidence |
|---|---|---|---|---|
| Lofta home sleep test | "Price: $189 USD"; "The Lofta home sleep test costs $189 USD ... An in-clinic sleep study can range from $1,000 USD to $7,000 USD"; sale shown "$141.75"; "required for the independent medical practice to review your medical history form and approve the prescription for the home sleep test" | https://lofta.com/products/sleep-apnea-test | undated | verbatim |
| Sleep Doctor home sleep test | "our test is affordable at a transparent rate of just $189 and HSA/FSA eligible. Patients also have the option to bill through insurance." | https://sleepdoctor.com/pages/sleep-test-partner-program | undated | verbatim |
| Who owns the top content sites | "As of 2023, Sleep Foundation is a part of Sleep Doctor, a comprehensive sleep care company"; "no longer affiliated with the non-profit organization"; "© 2026 Sleep Doctor Holdings, LLC" | https://www.sleepfoundation.org/about-us | 2026 footer | verbatim |
| cpap.com affiliate | "We provide competitive commissions"; "you earn a commission on that sale" on "CPAP machines, masks, and replacement accessories"; no rate published | https://www.cpap.com/pages/affiliates | undated | verbatim (rate: not published) |
| Zepbound for OSA | FDA "approved Zepbound (tirzepatide) for the treatment of moderate to severe obstructive sleep apnea (OSA) in adults with obesity"; two trials, 469 adults, 10 or 15 mg weekly, 52 weeks | https://www.fda.gov/news-events/press-announcements/fda-approves-first-medication-obstructive-sleep-apnea | 2024-12-20 | verbatim |
| Lofta ownership change | "In August 2026 Lofta became part of ReDream Brands, the cpap.com group" | bestguide.com (search result) | 2026 | secondary, unverified |
| Market size | HSAT market 2026 estimates range $734M to $2.1B across three vendors | marketsandmarkets, FMI, MarkWide (search results) | 2026 | secondary, conflicting |

Read: real demand and a clean editorial edge (the two biggest content sites, DR 90 and 81, are owned by a company that sells the $189 test), plus a direct bridge to the weight-loss vertical (Zepbound OSA). But payouts are unquantified and the two test sellers are now possibly one group. Fits as a treatmentshub vertical; as a standalone hub it would start at DR 0 against DR 90 incumbents with no verified bounty.

### 5.4 Pet insurance (strongest non-health alternative)
| Fact | Exact figure / quote | Source | Doc date | Confidence |
|---|---|---|---|---|
| US market | "$6.2B" written premium, "19.4%" increase 2024 to 2025; "4.27%" of US pets insured (dogs "5.99%", cats "2.29%"); "87.3 million dogs and 76.3 million cats owned in the U.S."; North America in-force insured pets +12.4% | NAPHIA State of the Industry 2026 highlights PDF | 2026-06-21 | verbatim |
| Payouts | Embrace $5 to $36 per lead (sources conflict), Pets Best $2.40 per lead, Fetch $25 per lead; Embrace and Lemonade affiliate pages 404, Pets Best 403 | authorityhacker, getlasso, uppromote (search results) | undated | secondary, conflicting |
| Incumbents | nerdwallet.com DR 90, forbes.com 94, marketwatch.com 91, usnews.com 91, pawlicy.com 75 | Ahrefs DR | 2026-12-19 | verbatim |

Read: the market is growing fast and under-penetrated, but the model fit is weak (no medical-reviewer edge, quotes depend on zip code, breed and age), payouts are per lead and unverified, and the SERP is owned by DR 90+ finance publishers. Only worth it if the operator's earlier pet sites (zollopet.com, dogfoodscout.com) showed traction that I cannot see.

### 5.5 Peptides (gate fail, watch item)
Hims & Hers Q2 2026 call: "While we wait to hear the FDA's decision on the six peptides recommended at the last month's PCAC hearing, we've started validation and stability testing on APIs for those peptides" and "we plan to offer access to already allowed peptides" (transcript PDF, read 2026-12-19). FDA sent warning letters to five online peptide sellers in August 2026 (afslaw.com, sheppard.com, secondary). PCAC's July 2026 vote recommending six peptides (BPC-157 among them) for the 503A bulks list is non-binding (secondary). Demand: "peptides for weight loss" 165,000/mo (+123), "reta weight loss" 40,500 (+174). Verdict: until FDA places these peptides on the Category 1 list, a hub whose core products are unapproved cannot meet house-rules §1 and §2. Re-score on an FDA decision; the natural home is then a weight-loss section, not a new domain.

### 5.6 Existing verticals that got new market signals (expand, do not duplicate)
- Menopause: Midi Health $100M Series D, Feb 3, 2026, over $1B valuation; Alloy $13M Series B, Dec 2026 (fiercehealthcare, hlth.com; secondary). "online menopause treatment" 320/mo (+86) with top-of-page bids to $42.91. Expand the HRT vertical's provider set rather than open a hub.
- Testosterone: Hims & Hers Q2 2026 call: "Only three quarters after launch, testosterone is scaling faster than any other specialty outside" weight loss; "we expect testosterone will become our sixth U.S. specialty to" reach the $100M run rate (transcript, verbatim fragments). The TRT vertical is the right place for this.
- ADHD / psychiatry: DEA final rule "Special Registrations for Telemedicine and Limited State Telemedicine Registrations" effective January 1, 2027 (hklaw.com, polsinelli.com, DEA press release Dec 2, 2026; secondary). Done Global founder convicted Nov 2025 (DEA/DOJ releases). Keep inside online-therapy with the event pages already planned.

## 6. Could not verify (left out, not estimated)
- Search volume for the lab-testing head terms ("at home blood test", "blood test online", "lab tests online", "function health", "everlywell", "longevity"): Keyword Tool returned strings only; Ahrefs Keywords Explorer refused ("Insufficient plan", Free).
- Quest Health affiliate rate and cookie (page confirms Impact and "earn on each sale", no figure). Function Health ambassador compensation (policy page, no figure). Everlywell rate (only third-party listings). InsideTracker affiliate article (404).
- Pet insurance payouts from any insurer's own page (Embrace, Lemonade 404; Pets Best 403; Fetch 404).
- cpap.com and Lofta commission rates (cpap.com page says "competitive commissions"; Lofta has no affiliate page at the URLs tried).
- Hers skincare prices (403), Apostrophe prices (login redirect), Musely consultation fee (home page shows ranges only).
- Lofta's August 2026 ownership change (one review site, not read on lofta.com or cpap.com).
- Performance of the operator's nine earlier hub properties in Search Console (Windsor paused on Free plan). GA4 "TopWeightLoss" conversions (same block).
- Live Google SERP positions for the target queries: DuckDuckGo html and lite endpoints returned challenge pages with zero results; incumbents in §7 come from WebSearch result sets and Ahrefs DR, not from Google rank positions.
- Medical tourism referral fees per patient; Sleep Doctor retail test page (404; $189 figure comes from its physician partner page).

## 7. Competitor read (incumbents by candidate; DR = Ahrefs free, 2026-12-19; coverage from result sets, not rank positions)
| Candidate | Who publishes the comparisons | DR | What they get wrong or leave out | Our edge |
|---|---|---|---|---|
| Lab testing | superpower.com (vendor "X vs Y" pages, "best at-home blood test" guide) | 70 | vendor ranking its own product | independent, dated price and biomarker-count table, disclosed partner status |
| | functionhealth.com (vendor) | 72 | no comparison | same |
| | innerbody.com | 75 | undated prices (target page 404 today) | dated reads, change log |
| | Medical News Today mirror, crowncounseling, mito, lolahealth (UK), jinfiniti (vendor) | n/a | affiliate blogs, vendor stakes, "did not run its own samples" | reviewer-checked claims, state exclusions, "is X legit" pages |
| Rx skincare | healthline.com | 92 | generic lists | price index of compounded formulas, compounded wording |
| | miiskin.com (vendor), medswitcher, finvsfin | 42 (finvsfin) | vendor-written comparisons | independence |
| Sleep | sleepfoundation.org, sleepdoctor.com (same owner, sells the test) | 90, 81 | reviews its own product ("Sleep Doctor home sleep test review" on sleepfoundation.org) | independence, Zepbound OSA bridge, dated prices |
| | ncoa.org | 86 | reviews Sleep Doctor test, affiliate | same |
| Pet insurance | nerdwallet, forbes, marketwatch, usnews, pawlicy | 90, 94, 91, 91, 75 | nothing we can out-do on authority | none worth the fight |
| Medical alert | ncoa 86, safewise 78, theseniorlist 69, consumeraffairs 85 | | | none |

## 8. Safety and wording notes (for whichever candidate is picked)
- Lab tests: "screening", "wellness panel", never "diagnoses"; show the provider's own disclaimer and state exclusions; no "FDA-approved" language for LDT panels (rule vacated 2025-03-31, FDA reverted 2025-09-19); Quest is Function's lab partner, say so when comparing them.
- Skincare: compounded tretinoin and custom formulas are compounded, "not FDA-approved" on every money page; Nurx's own spironolactone line ("has not been approved by the FDA ... to treat acne") is the wording standard; no dose or strength advice.
- Sleep: home tests need a prescription (Lofta: the practice "approve[s] the prescription for the home sleep test"); Zepbound OSA is "adults with obesity", 10 or 15 mg, 52-week trials, never a universal timeline.
- Peptides: compounded and unapproved until FDA acts; do not publish prices or "legit" pages for peptide sellers.
- Affiliate economics (impact.com, "Healthcare performance marketing", read 2026-12-19): in a $167M DTC healthcare portfolio, "Content & editorial partners 0.85x" ROAS on "~45%" of spend, "Creator partnerships 11.8x"; "CPA ranges from $13 to $68 among transaction-based brands". Read: brands are being told to cut editorial-affiliate budgets, so fixed per-sale bounties (Superpower $100) and a data edge matter more than network listings.

## 9. Blocked hosts and tool limits (for the operator)
- Allowed today by the operator (approval cards, 2026-12-19): functionhealth.com, superpower.com, questhealth.com, everlywell.com, ondemand.labcorp.com, insidetracker support, curology.com, musely.com, forhers.com, nurx.com, lofta.com, sleepdoctor.com, sleepfoundation.org, cpap.com, naphia.org, embracepetinsurance.com, lemonade.com, petsbest.com, fetchpet.com, flexoffers.com, impact.com, duckduckgo (html, lite), partners.dub.co, innerbody.com, pawlicy.com, dreemhealth.com, inspiresleep.com, apostrophe.com, s27.q4cdn.com, investors.hims.com, affiliatesummit.com.
- Still blocked or failing: app.apostrophe.com (login redirect, not allowed); investors.hims.com returned 403; pawlicy.com 403; forhers.com 403; DuckDuckGo returns a challenge page (no results) even when allowed.
- Ahrefs: Free plan, Keywords Explorer and SERP overview refuse ("Insufficient plan"); only DR works. Keyword Tool guest: 5 cached rows per query, 60/hour. Windsor: reads paused (15 accounts on a 1-account Free plan), so no GSC or GA4 pulls.
- Not retried: WebFetch inside subagents failed on DNS even after the allowlist change; curl through the proxy worked, so provider pages in §5 were read with curl and tag-stripped locally (files under the session scratchpad, not committed).

## 10. Recommendation and next step
1. **Open the lab-testing / longevity biomarker hub** as the next domain, conditional on two reads the operator can do in minutes: the Quest Health rate inside Impact after applying, and the Superpower partner terms after joining (the public page says $100 per sale). If Quest pays a single-digit percentage and Superpower confirms $100, the economics still clear because Superpower and Function are the two highest-intent brands in the category.
2. **Add skincare and sleep as treatmentshub verticals** (one config entry each) instead of new domains; both fit the "telehealth-medicine cluster" the hub was narrowed to in Sep 2026 and inherit DR 7 rather than starting at 0.
3. **Before buying a domain**, read the Search Console history of the nine earlier hubs (unblock Windsor or export from GSC) and state the success metric for treatmentshub (revenue per month, conversions) so the next hub is measured against it from day one.
4. Hand-off: Cleo for a launch brief (target queries, title rules) once the operator picks; Atlas then builds the provider price index for the chosen vertical (first read: Function, Superpower, Quest Health, Labcorp OnDemand, Everlywell, LetsGetChecked, SiPhox, Mito; all dated).
