# BUILD SPEC — GLP-1 Price Tracker as an independent, differentiated data product + digital-PR landing

Date: 2026-12-11 · Author: Cleo · Status: ready · Next: Felix (build) → Dr. B. Dolapihilla (review) → Sloane/Felix (log byline) · Request: operator green-lit turning `/weight-loss/glp1-price-changes` into an independent, differentiated data product and the digital-PR landing page (my Dec 11 PR-readiness top-3 + the operator's "transparency scorecard"). Spec only — no site edits in this branch.

---

## 0. Scope, source of truth, and what does NOT change

- **Page:** `/weight-loss/glp1-price-changes` (`src/app/(main)/glp1-price-changes/page.tsx`). URL stays (linked sitewide, in the sitemap, in the feed since Oct 2026). This is also the PR landing page — no second URL.
- **Single source of truth stays `src/lib/price-index.ts`** read through `src/lib/price-feed.ts` (`currentRows()`). No figure is typed into the page template; the "copy cannot drift from the data" invariant holds for every new block below. Every new datum (partner flag, brand price, scorecard flag, read date) is a typed field on a record, rendered — never a string in JSX.
- **Do not edit `price-index.ts` numbers in the build branch** while PR #724's rebase is in flight (per the Dec 9 price-pass note). The Dec 9 price refreshes are a separate queued round. This spec adds *structure*; the operator confirms when the Dec 9 data round lands.
- **House-rules that bind this build:** operator-verified data only; every external fact dated + attributed; compounded = not FDA-approved stated wherever relevant; no Trustpilot data in any new block; affiliate links only through `ProviderCta` (rel="sponsored nofollow"); reviewer byline only when a real dated review happened (never backfill); do not editorialise against a provider — the scorecard reports observed business-practice facts, never a medical/efficacy judgement.
- **External keyword/demand tools (Ahrefs, Keyword Tool):** not load-bearing for a build spec of an existing, already-ranking data page — no new keyword target is being chosen. Not called this session; flagged here so the omission is deliberate, not an oversight. Demand/CTR work on this URL belongs in the weekly review.

The build has four parts. Each is specced concretely below, then a "ship now vs needs operator screenshots" section, then a file-touch summary for Felix.

---

## PART 1 — INDEPENDENCE (partner disclosure + non-partner providers)

### 1.1 New column: "Partner"

Add one column to the current-prices table, between **Provider** and **Semaglutide** (so it reads before the money):

- Desktop `<th>`: **"Our relationship"** (header), cell renders a badge.
- Badge values (exact text):
  - Partner row: `Partner` — style `bg-amber-50 text-amber-700` pill (neutral, not alarm-red), with `title`/`aria-label` = "We may earn a commission if you sign up through our link. This does not affect ranking or the price you pay."
  - Non-partner row: `Not a partner` — style `bg-gray-100 text-gray-600` pill, `aria-label` = "We have no affiliate relationship with this provider and earn nothing if you use it. Listed for completeness."
- Mobile card: render the badge on its own line directly under the provider name (before the price grid), same two values.

### 1.2 Classification rule and the data model (IMPORTANT — do not string-sniff)

Rule (from the task): **a row with a real tracked affiliate link = Partner; a row with no tracked link = Not a partner.** Today that is derivable from `products.json` `affiliateUrl` (a `track.revoffers.com/...` link = partner; `"#"` = non-partner). **But do not derive it by sniffing the URL** — three new candidates carry revoffers links yet the operator wants them listed as non-partners (see 1.4). Sniffing would misclassify them and would silently flip a row if a link were ever added.

**Add an explicit boolean** `partner: boolean` to each provider's record in the weight-loss provider config (same record that holds `affiliateUrl` / feeds `getConfig("weight-loss")`). The tracker reads `partner` from that record.

Felix adds a build-time invariant (unit test or a `console.warn`/throw in a dev guard, mirroring the gallery's self-hide pattern):
- `partner === true` ⇒ `affiliateUrl !== "#"` and the URL is a tracked link. (A partner must have a real link.)
- `partner === false` ⇒ the row renders **no** `ProviderCta` regardless of what `affiliateUrl` holds. (A non-partner never emits an affiliate link even if one exists in the record.)

### 1.3 Partner / non-partner classification of the 12 current tracker rows

Verified against `src/data/products.json` `affiliateUrl` on 2026-12-11:

| # | Provider (tracker row) | affiliateUrl in products.json | Classification |
|---|---|---|---|
| 1 | wellmedr (welludr) | `track.revoffers.com … offer_id=1593` | **Partner** |
| 2 | embody | `#` | **Not a partner** |
| 3 | altRx | `#` | **Not a partner** |
| 4 | healthrx | `track.revoffers.com … offer_id=1630` | **Partner** |
| 5 | collective | `track.revoffers.com … offer_id=1667` | **Partner** |
| 6 | eden | `track.revoffers.com … offer_id=1435` | **Partner** |
| 7 | sprout | `track.revoffers.com … offer_id=1286` | **Partner** |
| 8 | medvi | `#` | **Not a partner** |
| 9 | directmeds | `track.revoffers.com … offer_id=1304` | **Partner** |
| 10 | trimrx | `#` | **Not a partner** |
| 11 | bmimd | `track.revoffers.com … offer_id=1332` | **Partner** |
| 12 | shed | `#` | **Not a partner** |

**Current tracker: 7 partners, 5 non-partners.** Partners = welludr, healthrx, collective, eden, sprout, directmeds, bmimd. Non-partners = embody, altRx, medvi, trimrx, shed.

This classification is itself a differentiator: the tracker already carries five non-partner rows, so "we list providers we earn nothing from" is a true statement *today*, before any additions.

### 1.4 Adding non-partner providers (DECISION/BLOCKER for the operator)

Candidates with Dec 9 first-hand reads the operator proposed as non-partners: **Luvo, MEDGm, Wellorithm.**

**Conflict I must flag before this ships:** all three already carry **tracked revoffers affiliate links** in `products.json`:
- `luvo` → `offer_id=1633`
- `medgm` → `offer_id=1656`
- `wellorithm` → `offer_id=1565`

By the classification rule (tracked link = partner) these are **partners**, which contradicts the operator's "no affiliate deal / non-partner" description. **This must be resolved before they go on the tracker.** Two clean options, operator picks:
- (a) **Treat them as partners** — list with the affiliate `ProviderCta`, badge "Partner". Honest, and no data change needed.
- (b) **List them as non-partners** — then the affiliate link must be **removed from `products.json`** (set `affiliateUrl: "#"`, `partner: false`) so the row emits no `ProviderCta`. Listing a provider as "Not a partner" while shipping its tracked affiliate link would be a false disclosure — hard stop per house-rules §1/§4.

Do **not** ship (b) with the links still in place. Until the operator resolves this, the three stay off the tracker.

New-provider price data on hand (Dec 9, first-hand, `ops/research/2026-12-09-price-pass.md`), for whichever classification:
- **Luvo** — sema injection **$209**/4wk ongoing (intro $104.50 first 4 wks), tirz injection **$249**/4wk ongoing (intro $124.50), sema tablets $259/4wk. No membership. readOn 2026-12-09. Headline the *ongoing* price; note the 50%-off intro — never headline the intro.
- **MEDGm** — sema **from $79**, tirz **from $119** ("starting at", Winter Promo). readOn 2026-12-09.
- **Wellorithm** — sema **$299/mo** (first month $179), tirz **$399/mo** (first month $279). Headline the ongoing price; note first-month intro. readOn 2026-12-09. Premium end of the range — good for the spread.

### 1.5 How a non-partner row renders

- Provider name: **still links to our internal review page** `/weight-loss/reviews/{id}` (that is our editorial content, not the provider's link) — same for all rows.
- Price cells, commitment, last-change, read date: **identical** to partner rows.
- CTA cell: **no `ProviderCta`, no affiliate link.** Render the muted text **"No affiliate link"** (13px, `text-gray-400`) in place of the "Check price" CTA.
- Recommendation: **no outbound link at all** for non-partners (cleanest, zero ambiguity under house-rules §4). If the operator wants a convenience link, the only acceptable form is a plain `rel="nofollow"` text link "Visit site" to the provider's own homepage — **never** `ProviderCta` and **never** `rel="sponsored"`. Default to no link unless the operator asks.

### 1.6 On-page selection statement (one sentence, place it directly under the table)

Exact copy (Sloane to final-polish, keep the substance):

> **How providers are listed:** we include US telehealth providers that publish a compounded GLP-1 price we can read and date on their own site, partner or not. Rows marked "Partner" may earn us a commission if you sign up through our link; rows marked "Not a partner" earn us nothing. Neither affects a provider's place in this table or the price shown — the prices are read from each provider's own site and ordered as the index records them.

(The table is already "not sorted by price" per the existing note; keep that true. Ranking independence must be literally accurate.)

---

## PART 2 — BRAND-NAME SELF-PAY SHELF ON THE TRACKER ITSELF

### 2.1 Problem

`BRAND_SHELF` exists in `price-index.ts` but renders only on `/weight-loss/glp1-weight-loss-statistics`. The tracker's Method section actively pushes brand prices *away* ("Brand-name list prices are on the … statistics page"). The single most quotable PR stat — the brand-vs-compounded delta — is therefore not on the page journalists will land on.

### 2.2 What to build

A compact **"Brand name vs compounded"** block, placed **immediately after the Short-answer box and before "Current GLP-1 prices by provider"** (so the delta is the first number a journalist sees).

- Render **from `BRAND_SHELF`** (reuse the existing typed array; extend it with the Dec 9 points in the queued data round — see 2.4). Do not type figures into JSX.
- Layout: a small 3-row table or card trio — one per molecule (Ozempic / Wegovy / Zepbound) — showing the brand self-pay range and the "sold at" attribution, beside the compounded range pulled live from the index (`sema` / `tirz` `priceRange`).
- **Headline stat (the PR line), computed from the data, not hardcoded:** brand self-pay roughly **$1,249–$1,599/mo** vs compounded roughly **$35–$149/mo** — i.e. compounded is on the order of **10–40× cheaper** than the brand self-pay list price. Render the multiple as a derived range from the actual min/max so it can't drift.
- Each brand figure shows its **provider attribution + read date** inline, e.g. "Zepbound $1,249 (altRx, read Dec 9, 2026) – $1,599 (welludr, read Dec 9, 2026)".
- **One-line caveat under the block (required):** "These are the self-pay list prices telehealth providers show for the brand products; they are each provider's listed price, read on the date shown, not a manufacturer quote. Compounded medicines are not FDA-approved. We do not repeat providers' efficacy claims."

### 2.3 Manufacturer-direct placeholder row (pending)

LillyDirect (Zepbound) and NovoCare (Wegovy/Ozempic) manufacturer-direct self-pay prices are **not yet verified first-hand** — operator screenshots pending. Spec a **visible placeholder row** so the gap is honest and the block is press-ready the moment the screenshots arrive:

- Row label: **"Manufacturer direct (LillyDirect / NovoCare)"**
- Price cell: **"Pending — manufacturer-direct self-pay price not yet verified"** (muted, `text-gray-400`).
- Drive it from the data: add a `pending: true` entry (or a `price: null` sentinel) to `BRAND_SHELF` so the row renders the placeholder and auto-fills when the operator's figure + date is added. No invented number, ever.

### 2.4 `BRAND_SHELF` data note (for the queued data round, not this branch)

Current `BRAND_SHELF` (Dec 6 reads): Ozempic $1,149–$1,399 (altRx · welludr); Zepbound $1,249–$1,599 (altRx · welludr); Wegovy $1,579–$1,799 (altRx · Sprout). Dec 9 adds, with attribution + date: Ozempic **Luvo $1,299**; Zepbound **Luvo $1,399**. Fold these in during the data round (keep altRx/welludr figures, extend "soldAt"), plus the pending LillyDirect/NovoCare rows. Do not repeat any provider's "highest efficacy / 22.5%" claims as fact.

### 2.5 Keep the statistics-page brand block too

Leave the existing `BRAND_SHELF` render on the statistics page (don't delete — house-rules §5 "add alongside"). Both pages read the same array. Update the tracker's Method bullet so it no longer says brand prices are "on the statistics page" (they're now on both) — reword to "Brand-name self-pay list prices are shown above and also on the statistics page."

---

## PART 3 — TRANSPARENCY SCORECARD (the differentiator)

### 3.1 Principles (non-negotiable)

- **Business-practice facts only.** Every criterion is an *observed, binary* fact about the funnel/checkout/site — never a medical, safety or efficacy judgement, never "is this provider good/bad."
- **A provider is scored only on criteria we have observed first-hand** (operator screenshot or our own capture, dated). Anything not observed renders **"Not yet assessed"** — never inferred, never left blank-as-pass.
- **Flags, not a grade.** Recommendation: show the flags + a per-provider **"Funnel last reviewed <date>"**, *not* a single 0–100 or A–F score. A single grade is gameable, invites "you rated us X" disputes, and reads as an editorial verdict on a provider (house-rules §4). Flags that each link to the evidence are more defensible and more useful. (If the operator insists on a roll-up, the only honest form is "X of N practices observed" with N = the count actually assessed for that provider, shown next to the flags — not a letter.)

### 3.2 The criteria (8), exact wording, and yes/no/na rule

Each criterion renders as a short label + a state. States: **Yes** (practice present), **No** (practice absent), **Not yet assessed** (not observed first-hand). Tag `[H]` = observable on the public homepage/pricing page; `[F]` = requires walking the sign-up funnel/checkout.

| # | Criterion label shown on page | Reader tooltip (exact) | "Yes" means | "No" means | Obs. |
|---|---|---|---|---|---|
| 1 | **Countdown / urgency timer** | "A ticking clock or 'price increases in…' timer pressuring a faster decision." | A countdown or an expiring-offer timer is shown. | No timer shown on the pages we read. | [H] |
| 2 | **Struck-through 'reference' price** | "A higher crossed-out price shown next to the real price as the saving." | A strikethrough / 'was $X' / 'regular $X' comparison is shown. | No strikethrough comparison shown. | [H] |
| 3 | **Headline price ≠ month-to-month price** | "The big advertised price is a long-plan or promo rate; paying month-to-month costs more." | The headline figure is a prepaid/promo rate and the true month-to-month price is higher. | The headline IS the month-to-month price. | [H] |
| 4 | **Separate membership / platform fee** | "A membership or platform fee charged on top of the medication price." | A separate recurring membership/platform fee applies. | No separate fee; medication price is all-in. | [H] |
| 5 | **Pre-checked marketing-consent box** | "A marketing email/SMS consent box ticked for you by default at sign-up." | A marketing-consent box arrives pre-ticked in the funnel. | Consent boxes are unchecked by default. | [F] |
| 6 | **Auto-renew disclosure clear vs buried** | "Whether the subscription auto-renews is stated plainly, not hidden in a pre-ticked consent line." | Auto-renew is stated plainly/separately before checkout. | Auto-renew is bundled into a pre-ticked consent line or not surfaced before payment. | [F] |
| 7 | **'Not FDA-approved' disclosure present** | "The site states compounded medicines are not FDA-approved, near the offer." | The not-FDA-approved disclosure is present and near the price/offer. | Not shown, or buried far from the offer. | [H] |
| 8 | **Refund / cancel terms stated** | "Clear cancellation and refund terms stated on the site." | Cancel + refund terms are stated and findable. | Terms absent, or a claim contradicted by the stated policy. | [H] |

Wording rules so the scorecard never editorialises:
- Flags are phrased as **neutral facts** ("Countdown timer: Yes"), not verdicts ("Manipulative: Yes").
- Criteria 1–4 are **not inherently bad** — a membership (Collective) or a long-plan headline can be legitimate. The scorecard *states the fact*; the reader judges. Add a one-line framer above the scorecard: "These are observed business practices, not a quality or safety rating. Some are common and legitimate; we show them so you can compare on the same terms." 
- For criterion 8, a flag is "No" only when terms are absent **or a stated claim is contradicted by the provider's own policy** (e.g. welludr's "90-day money-back" banner vs its refund policy — `provider-gallery.ts` wellmedr "guarantee" slide). When we flag that, the cell links to the dated evidence and quotes the provider's own policy line. Report factually, in proportion (house-rules §4) — state both the banner and the policy line; don't call it deceptive.

### 3.3 Render

- **Expandable per-row panel** on the current-prices table: each row gets a "Transparency ▸" disclosure control. Expanded, it shows the 8 criteria as a compact flag list (icon + label + state), each state linking to the evidence (the provider-gallery slide or the dated price-index note), plus the line **"Funnel last reviewed <date> · Homepage last read <date>"** for that provider.
- **Plus a companion summary table** lower on the page ("Transparency at a glance") — providers as rows, the 8 criteria as columns, cells = Yes / No / "—" (not yet assessed), each provider's "last reviewed" date in the first column. This is the screenshot journalists will lift, so it must be self-labelled and dated.
- Drive both from one typed structure (see 3.5) so the per-row panel and the companion table cannot disagree.
- Every "Yes"/"No" cell carries the read date in its tooltip; "—" cells carry "Not yet assessed first-hand."

### 3.4 Which providers can be scored NOW vs "not yet assessed"

Observed first-hand sources: `ops/research/2026-12-09-price-pass.md` (Dec 9 homepage/pricing reads), `ops/research/2026-12-06-price-pass.md` (Dec 6 reads), `src/data/provider-gallery.ts` (dated screenshots incl. embody's **full Dec 4 sign-up funnel** and partial welludr intake), the `is-embody-legit` / `is-wellmedr-legit` pages.

- **embody — scoreable on ALL 8 now.** Full funnel captured Dec 4 (+ homepage Nov 26/29, Dec 6/9). Known states (evidence in hand): countdown **Yes**; strikethrough **Yes** ($299/$349); headline ≠ monthly **Yes** ($49 = 12-month bundle, monthly plan $79–$99); separate membership **No** ("no membership or hidden fees"); pre-checked marketing-consent **Yes** (Dec 4 funnel, verbatim); auto-renew **buried/No** (bundled into a pre-ticked consent line); not-FDA-approved **Yes** (footer, near price); refund/cancel **stated** (pause/cancel anytime).
- **welludr (wellmedr) — scoreable on the 6 homepage criteria now; criteria 5 & 6 "Not yet assessed".** We have the homepage + intake-BMI + "what happens next" steps, but **not the contact/consent step**, so pre-checked-consent and auto-renew are unobserved. Homepage states: countdown **No** (Dec 9 banner, no timer); strikethrough **No**; headline ≠ monthly **No** ($35/$65 labelled "Monthly Plan"); membership **No**; not-FDA-approved **Yes** (clean verbatim safety notice); refund/cancel — flag the "90-day money-back" banner-vs-policy contradiction with both quotes.
- **Scoreable on the homepage criteria (1,2,3,4,7,8) now; 5 & 6 "Not yet assessed" (no first-hand funnel):** altRx, eden, collective, medvi, directmeds, healthrx, sprout, bmimd, trimrx — all have a Dec 9 or Dec 6 first-hand read. Notable homepage facts already on record: eden = all "No" on urgency (flat, "no pricing gimmicks") — the honest contrast; medvi & directmeds = countdown **Yes** + strikethrough **Yes**; collective = membership **Yes** ($199/yr); healthrx = membership **Yes** ("free membership, $240/yr value") + strikethrough; sprout & wellorithm & welludr = not-FDA-approved **Yes** (verbatim).
- **Luvo, MEDGm, Wellorithm —** homepage criteria scoreable from Dec 9 reads *if they go on the tracker at all* (pending the Part 1.4 partner decision). Funnel criteria "Not yet assessed".
- **shed — "Not yet assessed" (too thin).** No price shown Dec 9; last real read Nov 3/Nov 26, homepage banner only. Score nothing until a funnel/pricing capture exists; if shed stays on the tracker, its scorecard shows all "—" with "Not yet assessed."

**Net: launch the scorecard fully for embody; launch the 6 homepage criteria for the ~9–12 providers with a Dec 6/9 read; mark funnel criteria (5,6) "Not yet assessed" for everyone except embody until the operator sends funnel screenshots.** This asymmetry is honest and is itself the story — "we only flag what we've walked through ourselves."

### 3.5 Data model

Add a typed scorecard record keyed by providerId, e.g. in a new `src/lib/transparency-scorecard.ts`:

```
type Flag = "yes" | "no" | "na";   // "na" renders "Not yet assessed"
type ScorecardRow = {
  providerId: string;
  funnelReviewedOn?: string;   // ISO; set only when the funnel was observed first-hand
  homepageReadOn: string;      // ISO; usually mirrors the price-index readOn
  criteria: {
    countdown: Flag; strikethrough: Flag; headlineVsMonthly: Flag;
    membershipFee: Flag; preCheckedConsent: Flag; autoRenewClarity: Flag;
    notFdaDisclosure: Flag; refundCancelTerms: Flag;
  };
  evidence?: Partial<Record<keyof criteria, { note: string; href?: string }>>; // dated source per flag
};
```

Rule enforced in a dev guard: a criterion may be `"yes"`/`"no"` **only if** `evidence` carries a dated note for it (and, for criteria 5 & 6, `funnelReviewedOn` is set). Otherwise it must be `"na"`. This makes "we only score what we observed" a code invariant, not a promise.

---

## PART 4 — METHODOLOGY (versioned) + REVIEWER (sequenced, no backfill)

### 4.1 Replace the "How this tracker works" section with a dated, versioned methodology

Keep the existing four bullets' substance; add a version header line and the disclosure/cadence facts. Header line (exact format, tokens filled at ship time):

> **Methodology v1 · published <ship date> · last revised <ship date> · next review <ship date + 90 days>**

Then the methodology states, in plain bullets:
- **Provider count**, pulled live (`rows.length`) — "N US telehealth providers currently listed."
- **What 'read' means:** each price is read on the provider's own public page (or taken from a pricing notice the provider sent) and dated; a change is logged only after it is verified; providers are not all read on the same day and each price carries its own read date (this is already true on the page — keep it).
- **Read cadence:** state the real cadence the operator commits to (e.g. "we re-read the index at least monthly and after any provider promotion we see"). Do not promise a cadence the operator won't hold.
- **Partner disclosure:** restate the Part 1.6 sentence in short form + "partner status is shown on every row; it does not affect ranking or price."
- **Transparency scorecard:** "we flag observed business practices only, score a provider only on what we've seen first-hand, and date each provider's last funnel review; practices are facts, not a quality or safety rating."
- **Not medical advice** (keep existing bullet).
- Keep the Dataset schema (`measurementTechnique`, `variableMeasured`, license) — extend `variableMeasured` with "Provider affiliate-partner status" and "Observed checkout/funnel transparency practices" so the structured data matches the new blocks.

Version the methodology in code (a `METHODOLOGY = { version: "1", published, lastRevised, nextReview }` const) so the header can't drift from the body and future revisions bump one place.

### 4.2 Reviewer — build first, review second, log third (NEVER backfill)

- **Current state is correct:** the tracker shows **no** medical-reviewer byline (post-#724). Keep it that way through the build. `MedicalReviewBar path={TRACKER_PATH}` will render nothing while there is no log entry — good.
  - **Felix check:** confirm `/weight-loss/glp1-price-changes` is **not** present in `REVIEW_LOG` at build time (it still appears in the `REVIEWED_2026_10_26` and `REVIEWED_2026_10_30` arrays in `reviewers.ts` at the revision I read; if #724's removal hasn't landed on the build base, it must be removed so the page truthfully shows no reviewer). The tracker is substantially rebuilt by this spec, so any prior review is stale regardless.
- **Sequence (hard order, do not reorder):**
  1. Build the page (Parts 1–4) and merge.
  2. **Dr. B. Dolapihilla reviews the built page** — scope limited to the medical-wording surface she can speak to (the not-FDA-approved statements, the brand-vs-compounded framing, the thyroid/safety notice quoting). She does **not** review prices, rankings or partner selection (editorial; see her `scope` in `reviewers.ts`).
  3. **Only after she actually reviews,** log it as a real dated entry in `EXTRA_PAGE_REVIEWERS` (the mechanism already used for her other pages):
     ```
     "/weight-loss/glp1-price-changes": [{ slug: "buddhini-dolapihilla", reviewedAt: "<real review date>", lead: true }],
     ```
     Credentials exactly "Dr. B. Dolapihilla, MBBS" (house-rules §3 — never "MD"). The byline and `reviewedBy`/`lastReviewed` schema then appear automatically via `pageReviewSchema`.
- **Do NOT** add the entry in the build PR, do NOT pre-date it, do NOT reuse an old Francheska date. No review = no byline.

---

## SHIP NOW vs NEEDS OPERATOR SCREENSHOTS

### Ship now (no new operator input required)
- Part 1 partner column + badges + selection sentence, for the **12 current rows** (7 partner / 5 non-partner) — classification is already verifiable from `products.json`.
- Part 2 brand-vs-compounded block from existing `BRAND_SHELF` (Dec 6 figures already verified) + the **pending** manufacturer-direct placeholder row.
- Part 3 scorecard scaffold + **embody scored on all 8** + the 6 homepage criteria for every provider with a Dec 6/9 read; funnel criteria (5,6) show "Not yet assessed" for all but embody.
- Part 4 versioned methodology; reviewer left blank (correct).

### Needs operator screenshots before it can ship / be filled
1. **LillyDirect** — Zepbound manufacturer-direct self-pay pricing page (US). Fills the Part 2 placeholder (Lilly side).
2. **NovoCare** — Wegovy and Ozempic manufacturer-direct self-pay pricing page (US). Fills the Part 2 placeholder (Novo side).
3. **Funnel screenshots (contact/consent + checkout step) for every provider we want scored on criteria 5 (pre-checked consent) & 6 (auto-renew clarity)** — i.e. all except embody. Priority order by PR value and current coverage gap:
   - **welludr** — the contact/consent step (we have everything up to it, so this single screen completes welludr).
   - **altRx, eden, collective, medvi, directmeds, healthrx, sprout, bmimd, trimrx** — each one's consent/checkout step.
   - **Luvo, MEDGm, Wellorithm** — only if they join the tracker (and only after the Part 1.4 partner decision).
4. **Part 1.4 decision (not a screenshot, a decision):** are Luvo / MEDGm / Wellorithm partners (keep the revoffers link, badge "Partner") or non-partners (remove the link from `products.json`)? Blocks adding them.
5. **shed** — any dated pricing/funnel capture; until then shed is "Not yet assessed" on the scorecard and keeps its stale ("Older read") price note.
6. (Optional, strengthens the block but not blocking) **embody** sign-up funnel re-capture if the operator wants the scorecard's embody "funnel last reviewed" date refreshed past Dec 4.

---

## FILE-TOUCH SUMMARY (for Felix — orientation, not prescription)

- `src/app/(main)/glp1-price-changes/page.tsx` — new Partner column, brand-vs-compounded block, scorecard panel + companion table, versioned methodology, selection sentence; extend Dataset `variableMeasured`.
- weight-loss provider config (the record feeding `getConfig("weight-loss")`, same place as `affiliateUrl`) — add `partner: boolean`; `ProviderCta` suppressed when `partner === false`.
- `src/lib/price-index.ts` (queued data round, **not** the build branch) — `BRAND_SHELF` Dec 9 additions + `pending` manufacturer-direct entries; Dec 9 price refreshes.
- `src/lib/transparency-scorecard.ts` (new) — typed scorecard data + dev guard (`"yes"/"no"` requires dated evidence; 5 & 6 require `funnelReviewedOn`).
- `src/data/reviewers.ts` — **only after a real review:** add the `EXTRA_PAGE_REVIEWERS` entry for the tracker; first confirm the path is absent from `REVIEW_LOG` so no byline shows pre-review.
- Follow house-rules §6 shipping workflow (branch, tsc, build, Playwright 1440/390, `seo-audit.mjs` PASS, `deep-seo-audit.mjs` for this structural change).

## House-rules compliance check
- No fabricated figures: every price/flag is operator-verified + dated, or renders "pending"/"not yet assessed". ✓
- Compounded = not FDA-approved stated in the brand block and is itself scorecard criterion 7. ✓
- No Trustpilot data in any new block (embody approval-screen badge already masked in the gallery; scorecard excludes review-platform data). ✓
- Affiliate links only via `ProviderCta`; non-partners emit none. ✓
- Provider fairness: scorecard reports facts in proportion, links evidence, no editorialising; the membership/urgency flags are framed as neutral, legitimate-or-not. ✓
- Reviewer byline only after a real dated review; no backfill. ✓
