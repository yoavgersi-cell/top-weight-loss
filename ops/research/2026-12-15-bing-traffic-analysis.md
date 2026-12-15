Date: 2026-12-15 · Author: Dashiell (from operator's Bing exports) · Status: ready · Source: Bing Webmaster manual CSV (28-day page/keyword + AI citations). GSC/GA4 blocked (Windsor Free over-limit). Bing only — directional, not full picture.

NOTE (house rule §4): raw exports kept in scratchpad, NOT committed and NOT published on site/social. This file is derived analysis only.

## Bing sitewide (28d / 3mo)
- 28 days: 384 clicks, 16K impressions, CTR 2.4% (up from 1.88% over 3 months → title work showing).
- Trending up: 3-mo = ~292 clicks/mo avg; last 28d = 384.

## Pages that EARN Bing clicks (28d)
| Page | Impr | Clicks | CTR | Pos | Monetizes to |
|---|---|---|---|---|---|
| is-wellmedr-legit | 3502 | 152 | 4.34% | 5.9 | wellmedr (partner) |
| reviews/wellmedr | 1902 | 53 | 2.79% | 6.0 | wellmedr |
| is-embody-legit | 869 | 21 | 2.42% | 6.8 | embody |
| wellmedr-cost | 338 | 21 | 6.21% | 3.8 | wellmedr |
| ro-cost | 733 | 8 | 1.09% | 5.8 | ro / cash picks |
| embody-vs-wellmedr | 75 | 7 | 9.33% | 3.1 | both |
| is-embody/altrx-legit, reviews/embody | — | low | — | — | — |

## MONEY ON THE FLOOR — high impressions, near-zero CTR (title/snippet problem, pos 6-8)
- reviews/embody — 974 impr, 6 clicks, **0.62%**, pos 7.2 (worst leak; lots of demand, title not pulling)
- reviews/altrx — 410 impr, **0 clicks**, pos 8.1
- ro-cost — 733 impr, 1.09%, pos 5.8
- ed/reviews/quad — 177 impr, 0 clicks
- is-altrx-legit — 236 impr, 1.27%, pos 7.6
CORRECTION (Felix, 2026-12-15): these titles were ALREADY rewritten ~Dec 6 (#722 + Nov 27/Dec 6 CTR passes). The 28-day Bing window (Nov 17–Dec 15) mostly PREDATES those deploys, so these CTRs measure the PRIOR titles, not the live ones. The live metas are verdict/price-led, Trustpilot-clean (§4) and medical-clean (§2): reviews/embody = "embody GLP-1 Reviews 2026: $49/mo Price, Refund Rule, Reddit"; ro-cost meta = "ro Weight Loss Cost 2026: $39 Membership + Year-One Total"; reviews/altrx = FROZEN ("altRx Reviews & Complaints 2026…"). Do NOT re-touch — that would thrash operator-approved titles against stale data. Let the Dec 6 titles get 3–4 weeks of Bing data, then re-measure. The real title leaks were real, but already fixed. Note live meta lives in REVIEW_SEO_OVERRIDES (review-page.tsx) / ARTICLE_SEO_OVERRIDES (article-page.tsx), NOT config-store/brand-cluster-articles (those are H1/stored titles).

## AI CITATIONS (Bing Copilot) — a separate channel, big and disconnected from clicks
Pages cited heavily in Bing AI answers but with almost no classic-search clicks:
- foundayo-vs-wegovy-pill — **9908 citations**, but 3 impr / 0 clicks in search
- best-tirzepatide-online — **6097**, 36 impr / 0 clicks
- glp1-pills-vs-injections — **5015**, 27 impr / 0 clicks
- reviews/embody 3786, reviews/wellmedr 3472, is-wellmedr-legit 3181
→ We are an AI-answer source Bing trusts, but those citations aren't turning into visits. AEO opportunity (Cleo).

## welludr vs wellmedr — RESOLVED by the data
Both are real search terms with traffic, and the market conflates them:
- "welludr": 1054 impr, 41 clicks, 3.89%, pos 5.1 (MORE clicks than "wellmedr": 1232 impr, 11 clicks, 0.89%, pos 7.7)
- Heavy "are wellmedr and welludr the same company / is wellmedr the same as welludr / reviews for welludr and wellmedr" cluster, plus welludr legit/scam at pos 2-5.
→ They are perceived as related/same brand by searchers. Our page is `wellmedr`; we already catch welludr spillover. Opportunity: a clarifying "welludr vs wellmedr — are they the same?" angle (we have `are-altrx-embody-welludr-same-company`) to own the confusion cluster, which converts (many 20-50% CTRs at pos 2-4).

## Takeaways / next
1. ~~Title/meta rewrites~~ — ALREADY DONE Dec 6 (see correction above). The dead CTRs measure the old titles; do not re-touch. Re-measure after ~Dec 27 once the new titles have a clean Bing window. Google weak right now (operator, Dec 15) so Bing is the channel to watch.
2. Capture the welludr/"same company" + comparison cluster (welludr vs collective/eden) — pilot page in progress (Sloane). This is the active lever for spreading exposure to Eden/Collective, which have ~0 branded demand of their own (see 2026-12-15 Eden/Collective signal check).
3. Investigate why huge AI citations (foundayo-vs-wegovy-pill, best-tirzepatide-online, glp1-pills-vs-injections) don't convert — AEO (Cleo).
4. STILL NEEDED: GSC export (Google = the big channel) and GA4 (both blocked in Windsor by the Free-plan account limit).
