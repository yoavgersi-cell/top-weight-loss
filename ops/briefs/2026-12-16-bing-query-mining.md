Date: 2026-12-16 · Author: Cleo · Status: ready · Next: Atlas (verify orlanivo + tirzepatide price cluster), then Sloane for FAQ enrichment
Data: operator's manual Bing Webmaster exports, 12/15/2026 — KeywordReport (~399 queries, 28d), AISearchQueriesReport (599 Copilot grounding queries), AIPageStats, PageTraffic. GSC/GA4 still blocked (Windsor Free over-limit) — Bing only, directional.

NOTE (house rule §4): raw exports held in scratchpad, not committed, not published. This is derived analysis only; no raw query list is reproduced in full.

---

## Bottom line (read this first)

Coverage is NOT the problem. I checked every demand cluster against `src/data`, `src/lib/seeds` and `src/app` — the informational questions people ask on Bing are already answered on-site, usually with strong, number-led titles (e.g. "How Long Can You Stay on HRT? The Honest Answer (2026)", "Does Iron Deficiency Cause Hair Loss? The Ferritin Test", "Cheapest Tirzepatide Online 2026: 9 Verified Prices From $65"). So the lever is **conversion of pages we already have**, not a pile of new articles.

Two facts frame everything:
1. **Classic Bing search is tiny and almost entirely branded.** 28d: ~4,645 impressions / 180 clicks across 399 queries. The volume is wellmedr / welludr / embody / altrx brand/review terms. Non-branded informational questions are a thin long tail (mostly 1-7 impressions each) and already covered.
2. **The AI channel is ~6x bigger and disconnected from clicks.** 28,588 Copilot citations across 599 grounding queries vs 180 classic clicks. We are a source Bing Copilot leans on heavily (30-50% citation share on whole clusters) and it converts to ~0 visits.

So: three real moves — (A) FAQ/snippet enrichment on existing pos 6-10 pages, (B) an AI-citation conversion play on the tirzepatide-price and foundayo/GLP-1 comparison clusters, (C) one genuine net-new brand gap: **orlanivo**.

---

## 1. Answerable-question demand, with coverage status (CHECKED against repo)

Ranked by impact/effort. "Covered" = a live page targets it; the gap is enrichment, not a new article.

| # | Cluster (real query phrasings, derived) | Demand signal | Covered? | Recommendation |
|---|---|---|---|---|
| 1 | **"best / cheapest price for tirzepatide"** — best price for tirzepatide, best tirzepatide prices, best tirzepatide online providers, best online pharmacy for tirzepatide, least expensive tirzepatide online, best price on tirzepatide | AI: dozens of variants, ~3,000+ citations combined, 30-51% citation share (very high) | YES — `best-tirzepatide-online` ("Cheapest Tirzepatide Online 2026…") + `semaglutide-cost-per-month`, `cheapest-glp1` | Keep the page; this is the #1 **AI-conversion** play (see §2). Make the live price table the reason to click. |
| 2 | **"foundayo vs wegovy" / GLP-1 pill vs injection** — foundayo vs wegovy (10+ phrasings incl. effectiveness, obesity, tablet, price), glp-1 pill vs injection differences/tradeoffs, weight loss pills vs injections effectiveness | AI: foundayo-vs-wegovy-pill cited **9,908**; glp1-pills-vs-injections **5,015**; "pills vs injections effectiveness" 614 | YES — `foundayo-vs-wegovy-pill`, `glp1-pills-vs-injections`, `weight-loss-pills` | Covered and dominant in AI. Classic ranking is near-zero (3-27 impr) — see §2 conversion. |
| 3 | **HRT duration** — how long can you be on hrt / for / should you continue / is it advisable to stay on / how long can you take hrt | Classic: ~6 near-duplicate phrasings, pos 8-10, **0 clicks** | YES — `how-long-can-you-stay-on-hrt` (title already strong) | **FAQ enrichment**: add an FAQPage block answering the exact variant phrasings verbatim. Ranking (pos 8-10), not title. Quick win §3. |
| 4 | **HRT libido & side effects** — what part of hrt helps with libido, can being on hrt 1 week improve libido, hrt side effects in women, 2026 side effects of hrt | Classic: pos 6-7, 0 clicks | YES — `hrt-and-libido`, plus HRT side-effects content | FAQ enrichment on `hrt-and-libido`; add a "which part of HRT drives libido (estrogen vs testosterone)" Q. |
| 5 | **Iron deficiency → hair loss** — can/does iron deficiency cause hair loss | Classic: pos 8.3-8.5 (2 phrasings), 0 clicks; AI cites the page 379 | YES — `iron-deficiency-hair-loss` ("…The Ferritin Test") | FAQ/snippet enrichment to grab the featured snippet at pos ~8. Quick win §3. |
| 6 | **Zepbound vs Wegovy** — zepbound vs wegovy (+ comparison) | Classic: pos 8.2 | YES — `zepbound-vs-wegovy` | A snippet-shaped comparison table at top; quick win §3. |
| 7 | **Hims vs Keeps** — hims vs keeps (+ reviews) | Classic: pos 8-9.5 | YES — `hims-vs-keeps` | Minor FAQ/verdict-line enrichment; quick win §3. |
| 8 | **orlanivo tirzepatide price** — tirzepatide price orlanivo.com, tirzepatide cost orlanivo.com | AI: **990 + 605 citations, 41.7% / 39.3% share** — we're the cited price authority | **NO page** (grep: zero hits for "orlanivo" in src/) | **GENUINE GAP.** Bing cites us on a brand we don't even cover. Candidate: an "Is Orlanivo Legit? Tirzepatide Price (2026)" page in the proven legit-page pattern — IF Atlas verifies orlanivo is a real, safe provider and the operator wants it. See §2/§4. |
| 9 | **Online-therapy legit** — is betterhelp a scam, is talkiatry legit, real user reviews online psychiatry, talkiatry vs talkspace | AI: 390 / 222 / 85 / 47 citations | YES — `is-betterhelp-legit`, `is-talkiatry-legit` cited | Covered. Low classic demand; leave. |
| 10 | **Hair-loss discovery** — shampoo for hair loss, most trusted digital hair loss treatment provider | AI: 175 (27%) / 184 citations | YES — `do-hair-loss-shampoos-work`, hair-loss hub (cited 757) | Covered. Enrichment only if hair-loss gets its rotation turn. |

**Honest read:** only cluster #8 (orlanivo) is a true net-new content gap. Everything else is enrichment or AI-conversion on pages that already exist and already clear the value bar. Do not manufacture me-too articles to fill a gap that isn't there.

---

## 2. The AI-citation puzzle — which grounding queries drive it, and how to convert

**What's actually happening (from the AISearchQueries report):**
- By intent, citations split: Research 11,602 · Comparison 7,822 · Commercial 4,817 · Informational 1,714.
- By topic: Customer Reviews 8,076 · Weight-Loss Medicine 7,277 · Medications/Prescriptions 4,714.
- The citation volume is driven by three engines:
  1. **Comparison engine — foundayo vs wegovy / GLP-1 pill vs injection.** One page (`foundayo-vs-wegovy-pill`, 9,908 citations) + `glp1-pills-vs-injections` (5,015) answer hundreds of phrasing variants. Classic search for these: 3 impr / 27 impr, **0 clicks**. Pure AI assets today.
  2. **Commercial price engine — "best/cheapest tirzepatide price".** 15+ query variants, 30-51% citation share, grounded on `best-tirzepatide-online` (6,097) and `semaglutide-cost-per-month` (780). High share = Copilot trusts our price tables specifically. Classic: 36 impr / 0 clicks.
  3. **Review engine — altrx/embody/welludr reviews.** "altrx reviews" 2,572, "embody reviews" 2,457, "welludr.com reviews" 641 → our review pages. These DO also earn some classic clicks (wellmedr/embody legit pages).

**Why ~0 clicks:** Copilot answers the comparison/price question inline from our tables, so there's nothing left to click; and the cited pages barely rank in classic Bing search for the same question (3-36 impressions), so there's no organic fallback either. We're feeding the answer and getting no visit.

**How to convert (concrete, no site edits from me — these are recommendations):**
1. **Put a click-worthy hook inside the content the AI quotes.** The price and comparison tables are what Copilot lifts. Add one element the static answer can't fully reproduce and that cites the page as the place to get it: a dated "verified [month] 2026 prices — checked on each provider's site" line and a "see the full 9-provider table" anchor. Copilot tends to carry the "verified [date]" hook into its citation, which is the click trigger. (Keeps §4 — verified, dated, no Trustpilot.)
2. **Make the two pure-AI pages rank in classic search for the same question.** `foundayo-vs-wegovy-pill` and `glp1-pills-vs-injections` are cited thousands of times but invisible in classic Bing. Target the exact classic queries ("zepbound vs wegovy", "glp-1 pill vs injection differences", "weight loss pills vs injections") with an FAQ block + a snippet-shaped 2-line answer up top, so we capture the user who clicks instead of reading the AI summary.
3. **Own the price-shopping query classically.** `best-tirzepatide-online` already has the ideal title ("Cheapest Tirzepatide Online 2026: 9 Verified Prices From $65"). It just needs classic visibility — internal links from the high-traffic `is-welludr-legit` (3,502 impr) and `reviews/wellmedr` (1,902 impr) pages into it, pushing it from 36 impressions toward real volume on "cheapest/best tirzepatide price".
4. **orlanivo (see §1 #8):** a dedicated classic-ranking page for a brand we're already the AI price authority on is the cleanest citation→visit conversion available — if Atlas verifies the brand first.

---

## 3. Page-1-adjacent quick wins (pos ~8-20, we already rank)

These are **enrichment (FAQ / snippet block / section)**, not title rewrites. Deliberately excludes the branded review pages (reviews/embody, reviews/altrx, ro-cost, wellmedr) — Felix's 2026-12-15 note confirms those titles were rewritten ~Dec 6, the 28-day Bing window predates the deploy, so their dead CTRs measure OLD titles. Do not re-touch; re-measure after ~Dec 27.

| Query (derived) | Owning page | Current pos | Move |
|---|---|---|---|
| how long can you be on hrt / should you continue / can you take | `how-long-can-you-stay-on-hrt` | 8-10 | FAQPage block with the exact variant phrasings as questions |
| can / does iron deficiency cause hair loss | `iron-deficiency-hair-loss` | 8.3 | 2-line snippet answer + FAQ (ferritin threshold) at top |
| zepbound vs wegovy (comparison) | `zepbound-vs-wegovy` | 8.2 | snippet-shaped comparison table in first viewport |
| hims vs keeps (reviews) | `hims-vs-keeps` | 8.0 | verdict line + "which is cheaper" FAQ |
| glp-1 pill vs injection differences | `glp1-pills-vs-injections` | 8.0 (27 impr) | FAQ with the classic query verbatim; links to foundayo page |
| hrt side effects in women / 2026 side effects of hrt | `hrt-and-libido` / HRT side-effects content | 7.1 | side-effects FAQ section, dated to 2026 |

Also surfacing but LEAVE (branded, frozen per Felix): embody reviews (527 impr, pos 7.7, 0 clk), alt rx (112, 9.1), ro weight loss (60, 8.0).

---

## 4. For Atlas / operator before anything ships

- **orlanivo** is the one decision that needs a human + research: is orlanivo.com a real, safe provider? Is it a partner or a competitor? We are already Copilot's cited price source for it (1,595 citations, ~40% share) with zero page of our own. Atlas to verify legitimacy + a dated price read; operator to decide whether we cover it (legit-page pattern converts here) or deliberately stay out.
- **tirzepatide price cluster**: Atlas to confirm the `best-tirzepatide-online` table is current (prices from the verified index / dated provider reads only, house rule §1).
- No new article is required to act on §2-§3 — these are enrichment + internal-linking passes on existing, value-bar-clear pages. Under the one-to-two-articles-a-week cadence, orlanivo (if approved) is a strong single candidate; the rest is an enrichment sprint, not new commissions.

## 5. Method note
Grounded entirely in the operator's real Bing exports (the actual demand), not external estimates — so I did not spend Keyword Tool guest quota or Ahrefs units here; the exports answer all three asks directly. GSC/GA4 remain blocked (Windsor Free over-limit) — Google demand is still unmeasured and, per operator, weak right now, so Bing is the channel. Re-send of fresh exports after ~Dec 27 will let us re-measure the Dec-6 title work on a clean window.
