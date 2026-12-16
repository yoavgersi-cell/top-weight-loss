2026-12-16 · Author: Rio · Status: draft · Request (from Dashiell): YouTube half of the video-to-organic plan (ops/briefs/2026-12-15-video-to-organic-plan.md). DRAFT ONLY — operator pastes/publishes after approving. Added mid-task: an EMBED PLAN pulling each video INTO its matching site page (reverse direction).

# YouTube: outbound metadata (A) + inbound embed plan (B)

Channel: https://www.youtube.com/@TreatmentsHub (51 videos, operator = manager).
Windsor YouTube connector (partner@pointlaine.com) is connected but **reads are blocked by the Free-plan account limit** — so none of this is built on connector data, and I can't pull view/retention stats or enumerate the full library through it.

**Blocked source flag (house rules §1):** YouTube would not resolve/render for me in this session (`www.youtube.com` is outside the session's allowed network domains), so I could **not** fetch the public /videos page to enumerate titles or read video IDs. Everything below works from the **3 titles the operator gave from the channel screenshot**. **I do not have a single video ID yet.** See "What I need from the operator" — the operator must paste the watch URLs/IDs before anything publishes or gets embedded.

---

## STEP 1 — Per-video page mapping (video → one live site page)

| # | Video (operator's screenshot) | Len | Best-match live page | URL | Page exists? |
|---|---|---|---|---|---|
| 1 | Online therapy vs in person: what changes? | 1:08 | Online Therapy vs In-Person article | https://treatmentshub.com/online-therapy/articles/online-therapy-vs-in-person | **Yes** — `src/lib/seeds/online-therapy.ts` (slug `online-therapy-vs-in-person`, ~line 693) |
| 2 | Compounded vs brand semaglutide: what's different | 2:31 | Compounded Semaglutide vs Brand-Name article | https://treatmentshub.com/weight-loss/articles/compounded-semaglutide-vs-brand-name | **Yes** — `src/data/articles.ts` (slug `compounded-semaglutide-vs-brand-name`, line 770) |
| 3 | Eden vs Ro: pricing, membership and cancellation | 2:43 | Eden vs Ro comparison (battle) | https://treatmentshub.com/weight-loss/eden-vs-ro | **Yes** — `src/lib/config-store.ts` (`edenRoBattle`, slug `eden-vs-ro`, ~line 2674) |

**Eden vs Ro page check (the brief asked me to verify):** the page **EXISTS** and is live — `eden-vs-ro` is a canonical battle in `config-store.ts`, carries a logged medical-review path in `src/data/reviewers.ts`, and matches the video exactly (pricing / membership / cancellation are all in its `categories` and `features`). No build needed; it also serves the Eden-exposure strategy, so this video is a ready-made traffic driver into it.

**Bonus (operator's "Embody vs Eden" example):** an `eden-vs-embody` battle also exists and is live — `src/lib/config-store.ts` (`edenEmbodyBattle`, slug `eden-vs-embody`, ~line 2550) → https://treatmentshub.com/weight-loss/eden-vs-embody. If an "Embody vs Eden" video exists in the 51 (I can't see it), it maps here. Flagging so the operator can send that URL too.

Note: pages #1 and #2 render through `src/components/pages/article-page.tsx`; page #3 renders through `src/components/pages/battle-page.tsx` (route `src/app/(main)/[battleSlug]/page.tsx`).

---

## STEP 2 — (A) Outbound YouTube metadata, ready to paste

Facts are drawn only from the mapped page. No efficacy/safety claims, no weight-loss timelines, no Trustpilot, no invented stats. **Timestamps are a template matched to the stated runtime — the operator must confirm/adjust them against the actual cut (I can't watch the video).**

### Video 1 — Online therapy vs in person

**Title (optimized — swap in):**
`Online Therapy vs In-Person: What Actually Changes` (50 chars)
> Keeps your topic but leads with the full query and is more search-shaped than "what changes?". Optional year variant: `Online Therapy vs In-Person: What Changes (2026)`.

**Description (paste as-is):**
```
The real trade-offs between online therapy and seeing someone in person — without the marketing spin from either side.

Full comparison: https://treatmentshub.com/online-therapy/articles/online-therapy-vs-in-person

For many common concerns the best therapy is simply the one you actually attend; in-person keeps real advantages for higher-acuity or complex care, and hybrids are increasingly normal. We lay out when each format fits so you can decide.

0:00 The question
0:20 When online fits best
0:45 When in-person is worth the friction
1:00 How to decide

Read the full breakdown: https://treatmentshub.com/online-therapy/articles/online-therapy-vs-in-person

This is general information, not medical advice. For a crisis in the US, call or text 988.
```

**Pinned comment:**
```
When online fits, when in-person wins, and how to decide — full comparison: https://treatmentshub.com/online-therapy/articles/online-therapy-vs-in-person
```

---

### Video 2 — Compounded vs brand semaglutide

**Title:** keep close to current, polished for capitalization/search:
`Compounded vs Brand Semaglutide: What's the Difference?` (55 chars)
> Current title already reads well and is query-led; this is a light polish, not a rewrite. Keep the current one if you prefer — it ranks fine.

**Description (paste as-is):**
```
Compounded semaglutide uses the same active ingredient as Ozempic and Wegovy — but the compounded product itself is not FDA-approved. Here's what that actually means.

Full breakdown: https://treatmentshub.com/weight-loss/articles/compounded-semaglutide-vs-brand-name

We cover the one question to ask before ordering ("Do you compound semaglutide base?"), why the pharmacy matters, and the price gap between brand pens and compounded plans.

0:00 Same ingredient, different product
0:40 Is it the same as Ozempic/Wegovy?
1:20 Base vs salt forms — the FDA warning
2:00 The price difference

Read the full comparison: https://treatmentshub.com/weight-loss/articles/compounded-semaglutide-vs-brand-name

Compounded medications are not FDA-approved. This is general information, not medical advice — ask a licensed clinician about your situation.
```

**Pinned comment:**
```
Compounded medications are not FDA-approved — here's the real difference from brand-name: https://treatmentshub.com/weight-loss/articles/compounded-semaglutide-vs-brand-name
```

---

### Video 3 — Eden vs Ro

**Title:** **keep the current title** — `Eden vs Ro: pricing, membership and cancellation` is already query-led and matches the page. Optional polish for title-case + year:
`Eden vs Ro: Pricing, Membership & Cancellation (2026)` (53 chars)

**Description (paste as-is):**
```
Eden sells compounded semaglutide at one flat monthly price; Ro bills a membership plus FDA-approved medication separately. Two very different ways to pay — here's which fits.

Full comparison: https://treatmentshub.com/weight-loss/eden-vs-ro

Eden: $99/mo semaglutide, $129/mo tirzepatide, flat, no long-term contract (Eden's site, read Nov 26, 2026). Ro: a $39-first-month, then $74–$149/mo Body membership with the Wegovy or Zepbound medication billed separately — the structure that lets insurance apply. Paying cash the two aren't close; with coverage, Ro can be the cheaper route.

0:00 Two opposite models
0:30 Pricing: flat vs membership + medication
1:20 Membership — what Ro's fee covers
2:00 Cancellation terms on both
2:30 Who each one fits

Read the full breakdown: https://treatmentshub.com/weight-loss/eden-vs-ro

Eden's core plans are compounded semaglutide and tirzepatide, which are not FDA-approved. This is general information, not medical advice. We may earn a commission from provider links.
```

**Pinned comment:**
```
Flat compounded price vs membership + brand-name medication — full Eden vs Ro comparison: https://treatmentshub.com/weight-loss/eden-vs-ro (compounded medications are not FDA-approved)
```

**Tags (all three, pick the relevant set):** brand names in the video (`eden`, `ro`, `betterhelp`/`talkspace` if named, `semaglutide`, `ozempic`, `wegovy`), plus `glp1 cost`, `ozempic alternative cost`, `semaglutide price`, `weight loss telehealth`, `online therapy vs in person`, `compounded semaglutide`.

---

## STEP 2 — (B) Embed plan: pull each video INTO its matching page

The operator wants the on-topic video embedded on the matching site page (reverse direction), e.g. an "Embody vs Eden" video embedded on the embody-vs-eden page. **I'm only producing the mapping + placement plan — the actual embed is a separate CODE task for Sloane/Felix** (a lightweight facade / lite-embed, NOT a raw autoplaying iframe, ideally with optional `VideoObject` schema). Nothing here changes the repo.

| Video | Video ID | Target page (file to edit) | Rendered by | Suggested placement |
|---|---|---|---|---|
| 1 Online therapy vs in person | **NEEDED from operator** | `src/lib/seeds/online-therapy.ts` — slug `online-therapy-vs-in-person` (~line 693) | `src/components/pages/article-page.tsx` | After the first section ("Is online therapy as good as in-person?"), above "When does online therapy fit best?" |
| 2 Compounded vs brand semaglutide | **NEEDED from operator** | `src/data/articles.ts` — slug `compounded-semaglutide-vs-brand-name` (line 770) | `src/components/pages/article-page.tsx` | After the intro / "What Is Compounded Semaglutide?" section, before "Is It Safe?" |
| 3 Eden vs Ro | **NEEDED from operator** | `src/lib/config-store.ts` — `edenRoBattle` slug `eden-vs-ro` (~line 2674) | `src/components/pages/battle-page.tsx` | Right after the intro/subtitle, directly above the comparison table (categories/features) |
| (if it exists) Embody vs Eden | **NEEDED from operator** | `src/lib/config-store.ts` — `edenEmbodyBattle` slug `eden-vs-embody` (~line 2550) | `src/components/pages/battle-page.tsx` | Same: after intro, above the comparison table |

Implementation notes for the follow-up PR (not mine to build):
- Lite/facade embed (click-to-load poster → iframe) to protect LCP/CLS; no autoplay, no cookies until click (youtube-nocookie).
- Both article pages share one renderer (`article-page.tsx`) and both battle pages share one (`battle-page.tsx`) — a single reusable `<VideoEmbed videoId=… />` slot in each renderer, driven by an optional `videoId` field on the article/battle data, covers all four (and every future video→page pairing) cleanly.
- Optional `VideoObject` JSON-LD for the embedded video, consistent with the site's existing schema approach (coordinate with Felix/SEO).
- **This embed work is a separate code task; it is not part of this draft and nothing was changed in the repo.**

---

## STEP 3 — Weekly brand-rotation cadence (restated for the operator)

So daily videos spread exposure across Eden / Collective / Sprout, not just wellmedr/embody. Each day = one video mapped to one page (same page it drives to in the description and embeds back from):

| Day | Spotlight | Page it links / embeds |
|---|---|---|
| Mon | Price Tracker (flagship; rotate which provider "leads" the clip each week) | /weight-loss/glp1-price-changes |
| Tue | **Eden** | /weight-loss/reviews/eden (or /weight-loss/eden-vs-ro) |
| Wed | **Collective** | /weight-loss/reviews/collective |
| Thu | **Sprout** | /weight-loss/reviews/sprout |
| Fri | Comparison / "how to choose" | /weight-loss/glp1-provider-comparison |
| Sat | Wellmedr | /weight-loss/reviews/wellmedr |
| Sun | Embody / Cheapest-GLP-1 roundup | /weight-loss/reviews/embody · /weight-loss/cheapest-glp1 |

Rule: a brand gets its own provider day **and** appears in the Mon/Fri roundups, so Eden/Collective/Sprout get the airtime wellmedr/embody used to hold alone. The 3 current videos slot in: Eden vs Ro → a Tuesday (Eden); Compounded vs brand → any day as an evergreen explainer (pairs with Mon tracker or Fri comparison); Online therapy vs in-person → an online-therapy day outside the GLP-1 rotation.

---

## Compliance check
- Facts traced to the mapped pages ✓ (Eden $99/$129 flat and Ro membership structure from `edenRoBattle`; compounded "not FDA-approved" and base-vs-salt from the article; therapy framing from the seed).
- Compounded wording ✓ — "compounded medications are not FDA-approved" in both the compounded video and the Eden video (caption + pinned comment).
- No testimonials / no Trustpilot ✓.
- No efficacy/safety claims, no weight-loss timelines, no fabricated stats ✓.
- Affiliate disclosure ✓ — "We may earn a commission from provider links." on Eden vs Ro (providers named). Not added to the therapy/compounded descriptions because no provider is named there; add it if the operator names a provider in the final cut.
- "Not medical advice" present on all three ✓; 988 line on the therapy video ✓.

## What I still need from the operator
1. **Video watch URLs / IDs** for all 3 videos (and the "Embody vs Eden" video if it exists) — I could not fetch the channel (`www.youtube.com` is not in this session's allowed network domains), so I have **zero** IDs. The embed plan and the end-cards can't be finalized without them.
2. **Confirm/adjust the timestamps** in each description against the actual cut (mine are a template to the stated runtime).
3. **Title decisions:** OK to swap Video 1's title? Keep or polish Videos 2 and 3?
4. **YouTube API auth:** connector reads are blocked (Free-plan limit) and writes aren't set up here — assume the operator pastes titles/descriptions/pins manually. Confirm.
5. **Green light per video** before anything is pasted/published (house rules — nothing publishes without your yes on that specific draft).
6. Hand the **embed plan to Sloane/Felix** as a separate PR task once you've sent the video IDs.
