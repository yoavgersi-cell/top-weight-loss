# 2026-12-23-menopause-access-feasibility — research

Date: 2026-12-23 · Author: Atlas · Status: ready · Hand-off: Sloane
Request: §24 of the HRT-vertical brief — a **feasibility assessment only** for a proposed new TreatmentsHub asset, *The American Menopause Access Index* (proposed route `/hrt/menopause-access-index`). Not a design, not a build, not findings-as-conclusions. Governing principle from the operator: the moat is the DATA INFRASTRUCTURE (provider → state availability → insurance → price → terms, verified + dated), not a US map; and the DATA MUST LEAD TO THE STORY — do not assume geographic, cost or insurance gaps in advance.

> **Scope limit I held to:** this file assesses whether the data can be *collected and verified* from here, and names what would unblock it. It does **not** assert that access gaps exist, that prices differ, or that insurance is opaque. Those are findings the data must earn later. Every provider fact below is flagged `secondary` because — see §1 — I could not read a single provider page first-hand from this environment.

---

## Question and scope
Can TreatmentsHub collect, verify and date a provider × state × insurance × price × terms dataset for US menopause/HRT telehealth from this environment today? For each candidate provider and each proposed data field: is the fact reliably verifiable from a public primary source, and if not, what is the honest limit and the unblock the operator would need?

---

## 1. Reachability test FIRST (the go/no-go finding)

**Finding, stated plainly up front (house rule: blocked data source → tell operator first):**
**Almost every candidate provider host is network-blocked from this environment.** First-hand, dated price/state/insurance collection from here is **not possible today** for the providers that matter. This is the same constraint the GLP-1 Price & Trust Index already lives with — that index is maintained from **operator-supplied screenshots** plus occasional own-captures (see `src/lib/price-index.ts` header notes and `ops/research/2026-12-06-price-pass.md`), not from this environment fetching provider sites. The menopause index would depend on the identical unblock path.

Tested 2026-12-23 from this environment (curl over the agent proxy; WebFetch confirmed the same block on a sample):

| Host | Result | Classification |
|---|---|---|
| joinmidi.com / www.joinmidi.com | HTTP 000, `CONNECT tunnel failed, response 403` / `connect_rejected` | **network-blocked (proxy)** |
| myalloy.com / www.myalloy.com | 403 connect_rejected | **network-blocked** |
| bywinona.com / www.bywinona.com | 403 connect_rejected (WebFetch: `getaddrinfo ENOTFOUND`) | **network-blocked** |
| evernow.com / www.evernow.com | 403 connect_rejected | **network-blocked** |
| gennev.com / www.gennev.com | 403 connect_rejected | **network-blocked** |
| mavenclinic.com / www.mavenclinic.com | 403 connect_rejected | **network-blocked** |
| elektrahealth.com / www.elektrahealth.com | 403 connect_rejected | **network-blocked** |
| mymenopauserx.com / www.mymenopauserx.com | 403 connect_rejected | **network-blocked** |
| forhers.com / www.forhers.com | forhers.com 403 connect_rejected; www.forhers.com HTTP 403 | **network-blocked / bot-walled** |
| hims.com | HTTP 301 → www.hims.com (reachable at network level; `server: AmazonS3`/CloudFront) | **reachable, redirects** |
| www.hims.com | HTTP 403, `server: cloudflare`, `cf-mitigated: challenge` | **bot-walled (Cloudflare challenge), NOT a proxy block** |

Context/prior-art hosts tested the same day:

| Host | Result | Classification |
|---|---|---|
| www.menopause.org | HTTP 301 (reachable) | reachable |
| menopause.org (apex) | 403 connect_rejected | network-blocked |
| kff.org / www.kff.org | 403 connect_rejected | **network-blocked** |
| www.census.gov | HTTP 200 | reachable (portal only) |
| census.gov / api.census.gov / data.census.gov | 403 connect_rejected | **network-blocked (incl. the data API and data.census.gov)** |
| ourworldindata.org | 403 connect_rejected | network-blocked |
| healthysmenopause.org | 403 connect_rejected | network-blocked |

The prior scan's three blocked hosts (joinmidi.com, betterhelp.com, hims.com): joinmidi.com **still blocked**; hims.com apex now **reachable** but www.hims.com is **Cloudflare bot-walled** (a real origin 403, confirmed by `cf-mitigated: challenge` header — distinct from the proxy's `connect_rejected`); betterhelp.com not re-tested (not a menopause/HRT provider, out of scope).

**Consequence:** every provider "fact" in this file was gathered via the WebSearch tool (which returns a summarizer's reading of third-party pages), **not** by reading a provider's own pricing/terms page. So nothing here clears the house-rule bar of "primary source read and dated." All provider rows are `secondary` and must be re-verified from first-hand reads (operator screenshots or a host allowlist) before any of it touches the site.

---

## 2. Candidate providers — operating status & offering (all `secondary`, not first-hand)

Business-model column is the one that drives the data model (§4). "Datable cash price?" = does a single self-pay number appear to be publicly published without an account.

| Provider | Operating? (secondary) | Serves menopause/HRT? | Business model | Datable public cash price? | Comparable for the index? |
|---|---|---|---|---|---|
| **Winona** (bywinona.com) | Yes | Yes — core HRT | Cash-pay subscription | Likely yes (per-med monthly; sources disagree on consult fee) | **Yes** |
| **Evernow** (evernow.com) | Yes | Yes — core | Cash-pay subscription (own signup page shows $49/mo, $129/3-mo, $348/12-mo; med extra) | **Yes** | **Yes** |
| **Alloy** (myalloy.com) | Yes | Yes — core | Cash-pay (solutions page lists Estradiol Pill $39.99/mo; one-time consult ~$49) | **Yes** | **Yes** |
| **Midi Health** (joinmidi.com) | Yes | Yes — core | **Insurance-billing** (in-network "most PPO" per its site; not Medicare/Medicaid-billable; third party reports $249/mo cash tier) | **No single datable price** | Yes, but **insurance-variable track** (§4) |
| **Elektra Health** (elektrahealth.com) | Yes (payer panel expanding; HelloMeno ACA plan w/ Oscar live 2026-01-01 in 11 states) | Yes — core | **Insurance-billing** (in-network ~40 payers incl. select Medicaid/Medicare; "no membership fee," co-pay/coinsurance only) | **No single datable price** | Yes, **insurance-variable track** |
| **Maven Clinic** (mavenclinic.com) | Yes | Yes (menopause/midlife program) | **Employer-benefit first**; Nov 2026 added direct commercial-insurance access (475+ plans); cash/subscription also exists | No single datable price; eligibility often employer-gated | **Flag: largely not comparable** to self-pay consumer players; include only in an insurance/employer-note track, not the cash column |
| **Gennev** (gennev.com) | Likely yes (acq. by Unified Women's Healthcare Oct 2022; latest 3rd-party activity Feb 2026) | Yes — core | Hybrid (Aetna in-network per 2024 county notice; also cash) | Partial | Maybe — status needs first-hand confirmation |
| **MyMenopauseRx** (mymenopauserx.com) | Yes (treatment-costs page "updated Jun 11 2026") | Yes — core | Insurance-friendly; writes Rx to patient's pharmacy, doesn't sell meds; 90-day cost ranges published | Partial (ranges, insurance-dependent) | Maybe — insurance-variable track |
| **Hers** (forhers.com) | Yes — specialty **launched 2025-10-15**, more options promised through 2026 | Yes (peri/menopause specialty) | Cash-pay subscription (reviews say "from <$100/mo"; final price set after intake) | Partial (price gated behind provider review of intake) | Yes, newest entrant; price likely quiz-gated |
| **Hims (men's)** | Yes | No (men's brand; the HRT item is a separate low-T launch, Mar 2026) | — | — | **Not comparable — exclude from menopause index** |

Others surfaced (not yet verified, candidates for the shortlist): **Nurx** (Fortune roundup quotes ~$95/mo), **Kindr**, **Fountain**, **LifeMD**, **WeightWatchers menopause** (one-time consult checkout observed), **Telus Health menopause** (likely employer), plus UK/AU orgs (thebms.org.uk, menopause.org.au) that are **out of US scope**. A realistic verified US shortlist of ~12–18 looks achievable *if* the collection unblock is granted; do not pad to 25 for its own sake (house rule: depth over count).

---

## 3. Field-by-field verifiability

Classification: **(a)** reliably verifiable from a public primary page · **(b)** partially/inconsistently published · **(c)** gated behind intake/quiz/account · **(d)** not public. The "where it lives" column is the operative detail for whoever collects it.

| Proposed field | Class | Where it lives / why |
|---|---|---|
| **State availability** | **(a/b)** | Cash players publish a states list or "all 50 + DC" claim (Evernow FAQ). But it is a **provider self-claim**, and state licensure can lag the claim; verify per provider, date it, label as provider-reported unless a licensure cross-check is done. |
| **Initial consult fee** | **(a/b)** | Cash players publish it (Alloy ~$49 one-time); insurance players do not (it's a co-pay). Sources disagree even for cash players (Winona: "bundled" vs a reported ~$99), so must be read first-hand. |
| **Follow-up fee** | **(b)** | Inconsistently published; often bundled into subscription. |
| **Subscription/membership fee** | **(a)** for cash players (Evernow $49/$129/$348 tiers on its own page; Elektra "no membership fee") — **(d/variable)** for insurance players. |
| **Medication inclusion / price** | **(b/c)** | Some list per-med monthly (Alloy $39.99 estradiol pill); many make it "additional, varies," and the exact figure often appears only **after** intake. Hers explicitly sets final price post-intake → **(c)**. |
| **Lab cost** | **(b/d)** | Rarely on the pricing page; often only in FAQ or not public. |
| **Insurance acceptance (commercial)** | **(a/b)** | Stated on provider pages (Midi "in-network most PPO"; Elektra ~40 payers; Maven 475+ plans) but **the specific in-network status is plan- and state-specific** and the provider tells you to call your plan — so "accepts insurance = yes" is verifiable, but "your plan is covered" is not datable as one value. |
| **Medicare / Medicaid** | **(a)** at the yes/no level | Midi: not Medicare/Medicaid billable (self-pay only for Medicare beneficiaries; cannot treat Medicaid/Medi-Cal). Elektra: "select Medicaid and Medicare plans." These yes/no statements are on provider pages — datable, but must be read first-hand and dated (policies change). |
| **Self-pay availability** | **(a)** | Generally stated. |
| **Appointment availability (first-available)** | **(c/d)** — see §5 | Only a marketing claim ("within 24h") is public; a real wait time is not observable without booking. |
| **Clinician credentials** | **(a/b)** | Provider pages describe credentials generally (MD/NP, "menopause-trained"); The Menopause Society MSCP credential is independently checkable via its "Find a Menopause Clinician" directory (www.menopause.org, reachable). Per-clinician verification is partial. |
| **Pharmacy flexibility** | **(a/b)** | Some state it plainly (MyMenopauseRx: sends Rx to your chosen pharmacy, doesn't sell meds); others route to an in-house/partner pharmacy — stated inconsistently. |

Net: **state availability, self-pay subscription price (cash players), insurance-accepted yes/no, Medicare/Medicaid yes/no, and credential type are the collectable backbone.** Exact medication price and real appointment waits are the weak fields.

---

## 4. The split-market problem (core design constraint) — CONFIRMED (secondary)

The brief's prior scan is confirmed by the secondary evidence above:

- **Cash-pay subscription players publish a datable price.** Evernow's own signup page shows month-to-month **$49**, 3-month **$129** (~$43/mo), 12-month **$348** (~$29/mo), medication extra. Alloy lists Estradiol Pill **$39.99/mo** + ~$49 one-time consult. Winona publishes per-medication monthly pricing. These map cleanly to a price column.
- **Insurance-billing players have NO single datable price.** Midi bills commercial insurance ("in-network most PPO"), so the patient pays "standard co-pay and deductible" — a value that varies by plan and state; a third party reports a $249/mo cash tier but that could not be confirmed on Midi's own page. Elektra charges "no membership fee" and the patient pays "co-pay and/or coinsurance as determined by their insurance plan." Maven is employer/insurance-gated (475+ plans).

**Design constraint:** a single numeric "price" column would **misrepresent the insurance players** — printing "$249" or "$0" or blank next to Midi/Elektra/Maven would each be false in a different way. The data model MUST separate:
1. a **cash-pay track** with a dated self-pay price (consult + subscription + med, each dated), and
2. an **insurance-variable track** that records *acceptance facts* (commercial yes/no, Medicare yes/no, Medicaid yes/no, named payers, "co-pay only") and explicitly does **not** assert a dollar price.
Mixing the two in one sortable price column is the single most likely way this asset would publish a falsehood. Flag for Sloane as a hard requirement.

---

## 5. Appointment-availability honesty — CONFIRMED NOT OBSERVABLE

The brief forbids booking, blocking clinician slots, or submitting false patient info. Under those rules, a real first-available-appointment time **cannot be observed** from a public page: the live calendar sits behind account creation / intake. What *is* public is the provider's **marketing claim** ("appointments within 24 hours," "same-week"). Therefore any availability field must be labeled a **provider-reported claim**, with the date it was read — never presented as a verified wait time. Recommend: either drop "wait time" from the MVP or ship it only as a dated "provider claims: X" string. (This mirrors how the GLP-1 index treats promo banners — a dated quote of the provider's own words, not an assertion of fact.)

---

## 6. Existing competitors / prior art — what's out there and the gap

Top of the landscape for the target query space (all `secondary`, read 2026-12-23):

1. **The Menopause Society "Find a Menopause Clinician" directory** (menopause.org) — ZIP-code lookup of individual practitioners, flags the MSCP credential. **Covers:** clinician names/credentials by location. **Misses:** no price, no insurance, no self-pay vs telehealth comparison, not a provider/business comparison. Authoritative for *credentials*; not an access index.
2. **KFF State Profiles for Women's Health** (kff.org) — ACS-based women's insurance-coverage by state. **Covers:** macro coverage/demographics. **Misses:** nothing menopause-specific, nothing provider-level, no prices.
3. **State menopause-insurance guides / legislation trackers** — She Media/Flow Space "state-by-state guide to menopause insurance" (ceros.com), Axios menopause-legislation map (Jun 2026), MS Magazine, Mercer, Healthlaw.org. **Cover:** which *states mandate* coverage (e.g. IL, LA, NJ pending). **Miss:** provider-level availability, actual prices, who you can actually buy from and for how much.
4. **Affiliate "best online HRT" roundups** — Fortune, Innerbody, finvsfin, top10.com, plus a swarm of AI-generated comparison sites (telehealthally.com, healthrx.com, policylab.us, peptidedeck.com, medswitcher.com, horiva, themetabolicjournal, "HRT Watchdog"/"HRT Buyer Guide" MCP toys). **Cover:** a handful of providers with ballpark prices. **Miss:** undated or inconsistently dated, figures disagree wildly (Winona quoted anywhere $39–$219), no state matrix, no insurance-vs-cash separation, no evidence-per-observation, no history.
5. **Commercial company databases** (CB Insights, PitchBook, Sacra, Dealroom) — **Cover:** funding/ownership (useful for the "still operating?" column). **Miss:** consumer-facing price/state/insurance data entirely.

**The gap our asset fills:** nobody consolidates **provider → state availability → insurance acceptance (incl. Medicare/Medicaid yes/no) → self-pay price → terms**, with a **dated primary-source citation per observation**, the cash/insurance split handled honestly, and a **growing history** that can't be reconstructed later. The directories do credentials; KFF/legislation trackers do policy; affiliate roundups do undated ballpark prices. The consolidated, dated, verified, split-aware matrix does not exist. That clears the house-rules four-question bar — *provided* collection is unblocked.

---

## 7. Public context datasets for denominators (no fabrication)

| Dataset | Use | Access status here | License |
|---|---|---|---|
| **US Census ACS table B01001 (Sex by Age)** — women 45–64 by state | Menopause-age denominator per state (women 45–64 is the standard proxy) | **data.census.gov and api.census.gov both network-blocked**; www.census.gov portal reachable but serves no data directly. Operator download or host allowlist needed. | US Census data is US-Government public domain; confirm on census.gov terms before publishing. |
| **KFF State Profiles for Women's Health** (ACS-derived coverage/demographics) | Secondary context for insured-rate by state | kff.org network-blocked here | KFF permits reuse with attribution; not public domain — check per-page terms. |
| **The Menopause Society MSCP directory** | Credential cross-check denominator (certified clinicians per state) | www.menopause.org reachable | Org terms; directory is for consumer lookup, confirm reuse terms. |

No denominator should be computed until the source table is obtained first-hand; do not estimate women-45–64 counts from memory.

---

## 8. Go / no-go recommendation

**Conditional GO — the asset concept is sound and genuinely fills a gap, but it is BLOCKED on data collection from this environment.** The §22 MVP breaks down as:

| MVP element (§22) | Collectable **from this environment today**? | Note |
|---|---|---|
| Provider inclusion (who's in, still operating, serves menopause) | **Partially** — via secondary search only; ownership/status checkable, but not from provider pages first-hand | Needs first-hand confirmation per provider |
| State-level availability | **No first-hand** — provider sites blocked; and it's a provider self-claim even when read | Collectable with unblock; label as provider-reported |
| Self-pay consult price (cash players) | **No first-hand** — bywinona/myalloy/evernow all blocked | This is the strongest datable field *once unblocked* |
| Verified insurance acceptance (incl. Medicare/Medicaid y/n) | **No first-hand** — joinmidi/elektrahealth/mavenclinic blocked | Yes/no statements are datable with unblock; never as a price |
| Evidence per observation (dated primary source) | **Not from here** for any provider | The whole premise requires reads we can't do from this environment |
| Census denominators | **No** — data.census.gov/api.census.gov blocked | Public domain; operator download or allowlist |

**The unblock the operator must choose (one or both):**
1. **Host allowlist** for this session: bywinona.com, myalloy.com, evernow.com, joinmidi.com, elektrahealth.com, mavenclinic.com, mymenopauserx.com, gennev.com, forhers.com, menopause.org (apex), kff.org, data.census.gov + api.census.gov. (Note: even allowlisted, hims/hers sit behind a **Cloudflare bot-challenge**, so headless capture may still fail — operator screenshots are the reliable path for those.)
2. **Operator-supplied screenshots** — the proven model the GLP-1 Price & Trust Index already runs on (`src/lib/price-index.ts`, `ops/research/2026-12-06-price-pass.md`). This is the lowest-risk path and sidesteps bot-walls entirely.

**Recommendation to operator:** proceed to a scoped pilot of **~6 providers that span both market halves** — Winona, Evernow, Alloy (cash, datable) vs Midi, Elektra, Maven (insurance-variable) — collected via operator screenshots, to prove the split-track data model (§4) and the evidence-per-observation discipline before scaling the shortlist. Do **not** build any page, and do **not** assume the finding: let the pilot's dated data decide whether the story is about geography, cost, insurance opacity, or none of those.

---

## Could not verify (left out — honesty is the deliverable)
- **Any provider price, state list, or insurance fact as a primary, first-hand, dated read.** All provider hosts needed were network-blocked; everything in §2–§4 is secondary (a search summarizer's reading of third-party/affiliate pages) and must not be published as verified.
- **Midi's actual cash price** ($249/mo is a single third-party claim, unconfirmed on Midi's own page).
- **Winona's consult-fee structure** (sources contradict: "bundled" vs ~$99).
- **Gennev's current operating status** (latest signal is a Feb 2026 third-party aggregator entry, not Gennev itself).
- **Exact state counts** for any provider (Evernow "50+DC" is a self-claim; other sources said 35).
- **Census women-45–64-by-state figures** (table B01001 exists and is public domain, but data.census.gov/api.census.gov are blocked here — not retrieved, so not quoted).

## Safety and wording notes (for Sloane / medical reviewer)
- **Compounded hormones:** if the dataset or any supporting article touches compounded/bioidentical HRT, it must say compounded products are **not FDA-approved** (house rule §2). Several menopause players advertise "bioidentical" — do not let that imply FDA approval.
- **No medical advice / not a timeline:** the index reports access and price, not treatment guidance; say so.
- **Appointment "within 24h" is a provider claim, not a verified wait** (§5) — never present as fact.
- **Insurance "accepted" ≠ "your plan is covered":** wording must not imply a reader's specific plan/state is in-network; every insurance player tells patients to confirm with their own plan (§4).
- **Medicare/Medicaid:** state these as the provider's own dated yes/no, because they change (Midi explicitly cannot bill them today; Elektra accepts "select" plans).
- **Dates:** every cell needs the document date and the read date, kept separate, per research-method.

## Blocked hosts (name them so the operator can allow them)
Provider: **joinmidi.com, myalloy.com, bywinona.com, evernow.com, gennev.com, mavenclinic.com, elektrahealth.com, mymenopauserx.com, forhers.com** (all `connect_rejected`/403 at the proxy). **www.hims.com** reachable but **Cloudflare bot-walled** (`cf-mitigated: challenge`).
Context/data: **kff.org, census.gov (apex), api.census.gov, data.census.gov, ourworldindata.org, menopause.org (apex), healthysmenopause.org**.
Reachable today: **www.hims.com's apex hims.com (301), www.menopause.org (301), www.census.gov (200, portal only).**
