2026-12-15 · Author: Rio · Status: draft · Request (from Dashiell): a short, concrete plan to convert the operator's existing daily video habit into organic growth + brand exposure for treatmentshub.com. Plan only — nothing published.

# Daily video → organic growth plan

**The asset:** operator already uploads one video/day to YouTube, Instagram, LinkedIn (TikTok = lowest priority). Today none of it deliberately points back to the site. This plan wires each upload to a site page, spreads exposure across providers, and uses YouTube as a search surface.

**Guardrails (house rules):** cost / transparency / "how to choose" angles only. No medical, efficacy, safety, dosing or weight-number claims in title, caption or framing. No fabricated stats — every number traces to the page with "as of <date>" if it's a price. No Trustpilot anything. Affiliate disclosure ("We may earn a commission from provider links") whenever a provider is named. Organic only.

**Pages we link (confirmed live slugs):**
- Tracker (flagship): https://treatmentshub.com/weight-loss/glp1-price-changes
- Comparison: https://treatmentshub.com/weight-loss/glp1-provider-comparison
- Cheapest GLP-1: https://treatmentshub.com/weight-loss/cheapest-glp1
- Reviews: /weight-loss/reviews/{eden | collective | sprout | wellmedr | embody}

---

## 1. Per-platform playbook (do this EVERY time)

### YouTube — treat it as search, not a feed
One site page per video; link it 3 ways (description top, pinned comment, end card).
- [ ] **Title ≤60 chars, lead with the query.** Pattern: `<Brand/topic> Cost in 2026: What You Actually Pay`. Put the dollar/comparison word early.
- [ ] **Description:** line 1 = the one verified fact + naked URL to the mapped page (above the fold). Then 2-3 sentences of context. Then timestamps (`0:00 Intro / 0:20 The price / …`). Then "Not medical advice — compare options at <page>." Affiliate disclosure line if a provider is named.
- [ ] **Pinned comment:** one sentence + the same URL (pin it yourself so it sits top).
- [ ] **End screen / card:** link to the mapped page (or the tracker as default) + "subscribe".
- [ ] **Tags:** brand name, "glp1 cost", "ozempic alternative cost", "semaglutide price", "weight loss telehealth cost".
- [ ] **Map to a page before recording** — never upload without knowing which URL it drives to.

### Instagram — link-in-bio rotation
No clickable links in captions, so the bio link is the lever.
- [ ] **Swap the bio link each morning** to the day's mapped page (needs a link-in-bio tool or manual edit — see §4).
- [ ] **Caption:** the one fact → one line why it matters → "Link in bio for the full breakdown" → affiliate disclosure if a provider is named → 3-6 specific hashtags (`#GLP1 #Semaglutide #WeightLossCost #Telehealth #<Brand>`). No emojis in any medical/price sentence.
- [ ] **Compounded products:** add "not FDA-approved" in the caption.
- [ ] **First comment:** repeat the page URL as plain text (people copy it).
- [ ] Publish as a Reel (9:16).

### LinkedIn — E-E-A-T / credibility angle
Professional framing: transparency, methodology, "we track this so you don't have to."
- [ ] **Link in the POST body** (LinkedIn no longer penalises outbound links materially, and it reads as authoritative). Put it on its own line after 2-3 sentences.
- [ ] **Angle:** our process / why price transparency matters / what changed this week in the tracker — not a sell.
- [ ] Name the physician-reviewed / methodology nature of the page when relevant (builds E-E-A-T and link-worthiness) without quoting a reviewer's opinion.
- [ ] Affiliate disclosure if a provider is named. 3 hashtags max, professional.
- [ ] One clear CTA: "Full data and method: <URL>".

### TikTok (lowest priority)
Mirror the IG Reel + rotate bio link. Don't spend extra production time here.

---

## 2. Weekly brand rotation (spreads exposure beyond wellmedr/embody)

| Day | Spotlight | Mapped page |
|---|---|---|
| Mon | **Price Tracker** (flagship, resets the week) | /weight-loss/glp1-price-changes |
| Tue | **Eden** | /weight-loss/reviews/eden |
| Wed | **Collective** | /weight-loss/reviews/collective |
| Thu | **Sprout** | /weight-loss/reviews/sprout |
| Fri | **Comparison / "how to choose"** | /weight-loss/glp1-provider-comparison |
| Sat | **Wellmedr** | /weight-loss/reviews/wellmedr |
| Sun | **Embody** or **Cheapest GLP-1 roundup** | /weight-loss/reviews/embody · /weight-loss/cheapest-glp1 |

Rule: same brand gets a provider day AND appears in Mon/Fri roundups, so Eden/Collective/Sprout get the same airtime wellmedr/embody used to get alone. Rotate which provider "leads" the Mon tracker clip each week.

---

## 3. YouTube-as-search: 5-8 video topics mapped to a page

Each targets a real cost/comparison query and drives to one page.
1. **"GLP-1 Prices in 2026: What You Actually Pay Per Month"** → tracker (/glp1-price-changes). Evergreen flagship; refresh monthly.
2. **"Cheapest Semaglutide & Tirzepatide Right Now"** → /cheapest-glp1.
3. **"Eden vs the Others: What a GLP-1 Plan Really Costs"** → /weight-loss/reviews/eden.
4. **"Is Collective Worth It? Pricing & What's Included"** → /weight-loss/reviews/collective.
5. **"Sprout GLP-1 Cost Breakdown (No Hype)"** → /weight-loss/reviews/sprout.
6. **"How to Choose a GLP-1 Provider: 5 Cost Questions to Ask"** → /glp1-provider-comparison.
7. **"Why GLP-1 Prices Keep Changing (and How We Track Them)"** → tracker; the E-E-A-T / methodology story (best link-earning candidate).
8. **"Compounded vs Brand GLP-1: The Cost Difference"** → /cheapest-glp1 or tracker; caption/framing must say compounded = not FDA-approved.

Titles stay cost/transparency-framed; no "lose X lbs" or efficacy promises.

---

## 4. What I need from the operator to execute

Plainly:
1. **Confirm handles/URLs:** YouTube channel URL (and confirm it's the "Treatments Hub" channel / repo `treatments-hub-youtube`), Instagram (@treatmentshub confirmed), LinkedIn company page URL, TikTok handle.
2. **Link-in-bio tool:** do we have one (Linktree/Later/etc.) or do you edit the IG bio link manually? If none, decide: daily manual swap vs one fixed link (I'd default IG bio to the tracker and rotate only if a tool exists).
3. **YouTube access:** is the channel authorised via the API yet? Needed to set descriptions/pins/cards/tags programmatically. If not, you do the upload and I hand you the exact title/description/tags/pinned-comment text per video.
4. **Video source:** are these daily videos already in the `treatments-hub-youtube` repo, or uploaded straight from your phone? Changes whether I can prep metadata ahead of time.
5. **Brand-name check:** brief said "welludr" — our page/data is **Wellmedr** (/weight-loss/reviews/wellmedr). Confirm that's the same provider.
6. **Cadence confirm:** 7 videos/week across the rotation, or weekdays only? I'll size the rotation to match.
7. **Green light** on this plan before I draft the first week's per-video metadata (titles, descriptions, captions) for your approval.

---

Next step on approval: I draft one full week of ready-to-paste metadata (YouTube title/description/tags/pinned comment + IG caption + LinkedIn post) following this playbook, as a `ops/social/` draft for your sign-off. Nothing publishes without your yes on each.
