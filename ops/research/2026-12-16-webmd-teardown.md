# webmd-teardown — research
Date: 2026-12-16 · Author: Atlas · Status: ready · Brief: competitive teardown of webmd.com (task from Cleo, verbal brief in prompt)
Next: Sloane. All reads 2026-12-16 (UTC). No prices, ratings, or medical trial figures asserted from memory. No Trustpilot data used.

## Fetch limitation (read first)
**Every WebMD-owned host is network-blocked in this session** (`webmd.com`, `www.webmd.com` → `getaddrinfo ENOTFOUND`), as is every hospital mirror of WebMD Ignite content I tried (`encyclopedia.nm.org`, and the `healthlibrary.brighamandwomens.org` / `livinghealthy.hawaiipacifichealth.org` family). I could **not** open a single live WebMD article, policy page, or the Ignite sourcing-policy PDF. This teardown is therefore built from:
- WebSearch result snippets that quote WebMD's own policy and corporate pages (quoted text below is what the search tool surfaced from those pages — I label it `secondary (snippet)` because I did not read the source page myself),
- WebSearch snippets of WebMD Ignite's content policy (the B2B syndication arm; its rules may not match every webmd.com consumer article),
- a small number of third-party/trade sources, labelled `secondary`.

**Hosts to allow** so a follow-up can verify byline/date layout and the exact review cadence directly: `www.webmd.com`, `webmdignite.com`, and one hospital mirror such as `encyclopedia.nm.org`. See "Blocked hosts" at the end. Nothing here should be treated as verbatim-from-source; it is a positioning/trust-machinery read, not a figure extraction.

## Question and scope
Tear down webmd.com for a small, young, physician-reviewed **affiliate comparison** site (treatmentshub.com): (1) positioning & business model, (2) E-E-A-T / trust machinery and which signals we can honestly mirror with one reviewing physician (Dr. B. Dolapihilla, MBBS) plus the Treatments Hub Research Team, (3) content architecture and answer-first formatting, (4) a ranked list of transferable tactics and an explicit list of what is NOT transferable. Research/brief only — no article prose, no site edits.

## Verified facts
"Verified" here means "the search tool returned this as a quote from the named page." Confidence is capped at `secondary (snippet)` because the primary pages were unreachable.

| # | Fact | Exact quote / figure (as surfaced) | Source | Read | Confidence |
|---|---|---|---|---|---|
| 1 | Public sites are ad/sponsorship funded | "Our public portals generate revenue primarily through the sale of various types of advertising and sponsorship products to our clients" (pharma, biotech, device, hospitals/clinics) | webmd.com/corporate/our-business (via search) | Dec 16 | secondary (snippet) |
| 2 | Consumer access is free | "We do not charge any usage, membership or download fees for access to our public portals or mobile applications" | webmd.com/corporate/our-business (via search) | Dec 16 | secondary (snippet) |
| 3 | Second revenue line = enterprise subscriptions, ad-free | WebMD Health Services sells "subscriptions" to employers/health plans/government; private portals "do not display or generate revenue from advertising or sponsorships" | webmd.com/corporate (via search) | Dec 16 | secondary (snippet) |
| 4 | Ownership / scale | Internet Brands (owned by PE firm KKR) agreed to buy WebMD Health Corp. for ~$2.8 billion in 2017 | Wikipedia / trade reports (via search) | Dec 16 | secondary |
| 5 | Revenue figures (conflicting — do NOT publish) | One source "$705 million…for 2016"; another lists "US$636 million (2024)". Sources disagree; a third (Dealroom) repeats $705M every year and is unreliable | Wikipedia / Dealroom (via search) | Dec 16 | secondary (conflicting) |
| 6 | Third-party credential verification | "Health Professionals, including those who write, review and edit our editorial content undergo credential verification by a third party" | webmd.com editorial policy (via search) | Dec 16 | secondary (snippet) |
| 7 | Board-certified physician editors | "every original article is reviewed by its staff of full-time, board-certified physician editors" | webmd.com editorial policy (via search) | Dec 16 | secondary (snippet) |
| 8 | Editorial independence from advertising | "WebMD maintains sole control of its editorial content"; "Advertising is not reviewed by the WebMD Editorial Staff and is not subject to this Editorial Policy"; staff must "fully disclose any potential conflict of interest" | webmd.com editorial policy (via search) | Dec 16 | secondary (snippet) |
| 9 | Advertising/editorial wall (2016 statement) | "editorial staff that is separate and distinct from our staff that works with advertisers and sponsors"; controls "prohibit the modifying of a story on behalf of, or for the benefit of, an advertiser or sponsor" | webmd.com/corporate/press 2016-04-06 (via search) | Dec 16 | secondary (snippet, dated 2016) |
| 10 | Sponsored content is labelled & walled off | "content from a sponsor is subject to WebMD's Advertising Policy, it is not subject to WebMD's Editorial Policy" | webmd.com policy page (via search) | Dec 16 | secondary (snippet) |
| 11 | Ignite reviewer licensure check | Ignite "verifies credentials of medical reviewers to ensure the medical reviewer has an active, unencumbered clinical license"; re-checked "typically every one to two years" | webmdignite.com content policy (via search) | Dec 16 | secondary (snippet, B2B arm) |
| 12 | Ignite review cadence | content "enters the medical review process every 24 months"; process = "two medical reviews, one editorial review, a QA (clinician review) process"; "at least one of the medical reviewers has clinical experience or expertise in the topic under review" | webmdignite.com content policy (via search) | Dec 16 | secondary (snippet, B2B arm) |
| 13 | "Last reviewed" date shown on content | syndicated Ignite copies state "the date of the last review is at the end of each topic" | hospital-mirror About page (via search) | Dec 16 | secondary (snippet, mirror not WebMD.com) |
| 14 | URAC accreditation | "since 2000, WebMD has been awarded Health Web Site accreditation from URAC" (Wikipedia says "continuously since 2001"); covers "disclosure of financial relationships" and distinguishing paid advertising from editorial | webmd.com 2016 statement / URAC / Wikipedia (via search) | Dec 16 | secondary (dated 2016–18; current status unconfirmed) |
| 15 | Content-type breadth | Conditions A–Z, Drugs & Supplements (monographs, pill identifier, interaction checker), Symptom Checker (body-part → symptom → possible condition), Slideshows, physician blogs, expert Q&A features | webmd.com nav / app listings / Wikipedia (via search) | Dec 16 | secondary |
| 16 | Drug monograph URL pattern (deep, faceted) | e.g. `/drugs/2/drug-181644/semaglutide-weight-loss-subcutaneous/details` and child paths `/details/list-sideeffects`; obesity hub at `/obesity/...`; drug-vs-feature-vs-monograph are three distinct page types for one drug | WebMD URLs surfaced in search | Dec 16 | secondary (URL structure only) |
| 17 | Expert-feature byline style | "By Caroline Apovian, MD, as told to Hallie Levine" (named expert + named journalist) on `/obesity/features/wegovy-expert-perspective` | WebMD URL/snippet (via search) | Dec 16 | secondary (snippet) |

## Numbers for tables (with arithmetic shown)
This is a qualitative teardown; there are **no figures here for a site-facing table**. The only numbers surfaced are:
- Acquisition price ~$2.8B (2017) and conflicting revenue ($705M 2016 / $636M 2024) — **flagged do-not-publish**: secondary, conflicting, and off-topic for our pages.
- Ignite review cadence "every 24 months" and licensure re-check "every one to two years" — usable only as a description of *their* process, not as a stat about us.
No arithmetic to show. If Sloane wants a "how often we review" number for our own trust page, it must come from `src/data/reviewers.ts` actual logged dates (house rule 3: never backfill), not from WebMD's cadence.

## Positioning & model (analysis)
**What WebMD is:** a general-audience, free, ad-and-sponsorship-funded health *information* portal at enormous scale, plus a separate B2B/enterprise arm (WebMD Health Services / WebMD Ignite) that sells ad-free health content and portals to employers and health plans (facts 1–3). It is owned by Internet Brands/KKR (fact 4). It serves the top of the funnel — symptom lookup, "what is this drug," "what is this condition" — for essentially everyone, and monetises that attention by selling display/sponsorship to pharma, device makers and providers.

**Why that model is almost the opposite of ours.** WebMD's incentive is *pageviews × ad load*; it is paid by the same manufacturers whose drugs it describes, and it manages the resulting conflict with a visible editorial/advertising wall and third-party accreditation (facts 8–10, 14). treatmentshub.com is paid by **affiliate links to the telehealth providers we compare** (house rules: `ProviderCta`, `rel="sponsored nofollow"`). Our conflict is narrower but sharper and more visible to the reader: we rank the very companies we earn from. So the *transferable* lesson is the **machinery for managing and disclosing that conflict**, not the ad model itself.

**Why WebMD is trusted at scale:** brand age, URAC accreditation since ~2000–01 (fact 14), named board-certified physician editors (fact 7), third-party credential verification (fact 6), and a loud, repeated advertising/editorial-separation statement (facts 8–10). None of these require scale to copy *in kind* — they require being explicit, dated, and honest. That is the opening for a small site.

## E-E-A-T / trust machinery (the transferable core)
WebMD's trust signals, decomposed, and whether we can honestly mirror each with Dr. B. Dolapihilla, MBBS + the Treatments Hub Research Team:

| WebMD signal | What they do | Can WE honestly mirror it? |
|---|---|---|
| Named medical reviewer with credentials | board-certified physician editors review every article (fact 7) | **Yes, partially.** We have one real reviewing physician. Show "Medically reviewed by Dr. B. Dolapihilla, MBBS" **only on pages he actually reviewed**, with the logged date. House rule 3: review date logged in `src/data/reviewers.ts` only when a review happened; never backfill or imply blanket review. Credentials exactly: "MBBS" (never "MD"). |
| Author ≠ reviewer, both named | writer + physician editor are distinct roles | **Yes.** Author = "Treatments Hub Research Team" (Organization in schema, never a Person — house rule 3). Reviewer = the physician. Showing the two-role split is itself a trust signal and is honest for us. |
| Third-party credential verification | external body verifies licences (fact 6) | **Partly / honestly limited.** We can't claim third-party verification we don't buy. We CAN link the reviewer's registration/credential and state who he is plainly. Do not imitate the *claim* without the *fact*. |
| "Last reviewed" / "last updated" dates, separated | review date at end of topic (fact 13); publishers separate "medically reviewed" from "last updated" | **Yes, and this is our single biggest cheap win.** Per-page dated review and a separate "last updated" tied to the record that changed (house rule 5: no sitewide last-updated floor; dates come from the record that changed). WebMD's discipline of *two different dates meaning two different things* is directly copyable. |
| Advertising/editorial separation, stated | explicit wall + COI disclosure (facts 8–10) | **Yes — and we need our own version.** Our analogue is an affiliate-disclosure + methodology statement: we earn from providers via affiliate links, links are `sponsored nofollow`, and the editorial verdict/score is not for sale. State it plainly on every comparison. This is the honest counterpart to WebMD's wall. |
| Accreditation badge (URAC) | URAC since ~2000 (fact 14) | **No / not now.** Don't fake a badge. Our substitute is a transparent, dated **methodology page** (how we verify prices, who reviews, how we score) — earned trust, not a purchased seal. |
| Citations to primary sources | editorial policy references sourcing; Ignite has a sourcing policy | **Yes, and we can out-do them.** We already cite FDA/DailyMed/guideline PDFs with read dates (house rules 1, research-method). Making those citations *visible on the page* (not just in our ops files) is a signal WebMD asserts but a small rigorous site can demonstrate more transparently. |

## Content architecture (analysis)
- **Three page types for one drug** (fact 16): a *drug monograph* (`/drugs/.../details` with faceted children like `/list-sideeffects`), a *condition/obesity hub* page, and an *expert feature*. One entity, multiple intents, cross-linked. Lesson for us: a single provider or drug can honestly support more than one page type — a **provider review**, a **comparison table slot**, and a **"is X legit / how it works" explainer** — as long as each clears our original-value bar (house rule 1, article-writing §6) and isn't a thin duplicate.
- **Faceted, answer-first URLs**: side effects, interactions, dosage each get their own indexable child URL. That is how they capture long-tail and AI-answer queries. Our analogue: question-headed sections and, where warranted, dedicated pages for high-intent questions (pricing, cancellation, state availability) rather than burying them.
- **Answer-first / question-headed formatting**: expert features are framed as plain questions and answered in the first sentence (the Apovian Q&A, fact 17). This is the format that wins both skimming humans and AI-overview/SERP extraction. Directly transferable and free.
- **Named-expert "as told to" byline** (fact 17): a named clinician + a named journalist. We can't staff that, but the *principle* — attach a real human with a real credential to the claim — is exactly what one reviewing physician lets us do on reviewed pages.
- **Symptom checker / slideshows / pill identifier**: interactive and breadth-driven. **Not transferable** (needs scale, engineering, and general-health breadth we will never have). Noted so we don't chase it.

## Ranked applicable lessons (how WE would do each)
1. **Two dated stamps, per page, meaning two different things.** "Medically reviewed by Dr. B. Dolapihilla, MBBS — <date>" (only where logged in `reviewers.ts`) AND a separate "Last updated — <date of the record that changed>." Highest ROI, lowest cost, fully honest. (facts 7, 13; house rules 3, 5)
2. **Author/reviewer role split, shown.** Author = Treatments Hub Research Team (Organization); reviewer = the physician, named with "MBBS". Mirrors WebMD's writer-vs-editor split without inventing people. (fact 7; house rule 3)
3. **An explicit, plain affiliate-disclosure + methodology statement = our version of WebMD's ad/editorial wall.** State that we earn via affiliate links, that links are `sponsored nofollow`, and that the editorial score is independent. This is the honest counterpart to facts 8–10 and arguably a stronger trust move for a comparison site than WebMD's because our conflict is more direct.
4. **Visible primary-source citations with read dates.** Surface the FDA/DailyMed/guideline links we already verify in ops onto the page. We can *demonstrate* sourcing where WebMD mostly *asserts* it. (research-method; house rule 1)
5. **Answer-first, question-headed sections.** Lead each section with the one-sentence answer, then detail. Wins AI overviews and skimmers at zero cost. (fact 17)
6. **One entity → a few distinct, non-thin page types.** Provider review vs comparison slot vs "how it works / is it legit" explainer, each clearing the original-value bar. Don't duplicate. (fact 16; house rule 1 / article-writing §6)
7. **A standing, linkable "How we research & review" methodology page.** Our substitute for a URAC badge: who reviews, how prices are operator-verified, how scores are formed, when we last checked. Earned transparency instead of a purchased seal. (fact 14)
8. **Credential honesty as a feature, not a liability.** WebMD leans on third-party verification (fact 6); we can't claim that, so we instead link the reviewer's real credential and say exactly who he is. Smaller, but verifiable — which is the whole point for a young site.

## NOT transferable (so we don't chase the wrong thing)
- **The ad/sponsorship revenue model** (facts 1–3): different incentive entirely; copying it would conflict with our affiliate model.
- **Scale and brand age / URAC seal** (facts 4, 14): we will not out-scale or out-badge WebMD; don't fake accreditation.
- **General-health content breadth** (symptom checker, pill identifier, thousands of conditions, fact 15): outside our five verticals and against our original-value bar — a thin me-too page is not shipped (house rule 1).
- **Interactive tools** (symptom checker, slideshows): engineering/scale we don't have and don't need.
- **Buying/claiming third-party credential verification** (fact 6): mirror the *honesty*, not the *claim*.

## Could not verify (left out)
| Item | Why |
|---|---|
| WebMD.com's **exact** live byline/date layout | every webmd.com host and hospital mirror blocked; byline layout inferred from policy text + one snippet (fact 17), not read on a live article |
| Whether WebMD's **consumer** articles follow the Ignite 24-month cadence (facts 11–12) | Ignite is the B2B syndication arm; its policy may not govern every webmd.com article. Not verified on a consumer page |
| Current URAC accreditation status (fact 14) | sources are 2016–18 and self-reported; current status not confirmed (would need URAC's directory) |
| Current/accurate revenue (fact 5) | sources conflict ($705M 2016 vs $636M 2024); none primary — left out of any table |
| HONcode / any certification beyond URAC | no source found either way |
| Any WebMD GLP-1 **trial figure** (e.g. "~14%", "~20%" surfaced in a snippet) | these appeared in a search snippet of a WebMD feature; **not** read at the FDA label / trial source, so not recorded as fact. If a weight-loss figure is ever needed, Atlas sources it from DailyMed/STEP/SURMOUNT per research-method, never from WebMD |

## Safety and wording notes (for Sloane / medical review)
- **Do not import WebMD's weight-loss percentages.** The "~14% pill / ~11% / ~20% Zepbound" numbers came from a WebMD feature snippet, not a primary trial source. Any GLP-1 figure we publish must be sourced to the FDA label/trial with population and time point (house rule 2: STEP 68 weeks, SURMOUNT 72 weeks; averages at the assessment point, never a universal timeline).
- **Reviewer wording is load-bearing.** Exactly "Dr. B. Dolapihilla, MBBS" — never "MD," no psychology mention. Only on pages actually reviewed, with a logged date (house rule 3; never backfill).
- **Author is an Organization.** "Treatments Hub Research Team," never a Person in schema (house rule 3).
- **If we copy the dated-review pattern,** the date must come from a real logged review, not a template default. A visible "medically reviewed" date that doesn't correspond to a logged review in `reviewers.ts` would violate house rules 1 and 3.
- **Affiliate disclosure must be truthful and not editorialise against partners** (house rule 4): the "independence" statement describes our process; it must not slide into claims we can't support.

## Blocked hosts (operator: allow to verify directly)
- `www.webmd.com` / `webmd.com` — ENOTFOUND (all consumer, drug, obesity, corporate and policy pages; nothing readable directly)
- `encyclopedia.nm.org` — ENOTFOUND (hospital mirror of WebMD Ignite content policy)
- Also expected blocked (same family, not separately tested): `healthlibrary.brighamandwomens.org`, `livinghealthy.hawaiipacifichealth.org`, `webmdignite.com`
- Allowing `www.webmd.com` + `webmdignite.com` + one hospital mirror would let a follow-up confirm: exact byline/date layout, whether consumer articles carry the Ignite 24-month cadence, and the on-page citation/sourcing format.
