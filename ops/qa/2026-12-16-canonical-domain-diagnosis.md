# Canonical / domain diagnosis — treatmentshub.com vs topweightloss.io

- Date: 2026-12-16
- Author: Felix (QA / technical SEO)
- Status: ready
- Request: Cleo's homepage brief (`ops/briefs/2026-12-16-homepage-positioning-seo.md`) flagged that `src/app/(main)/page.tsx` renders a GLP-1 homepage canonicalising to topweightloss.io, while the live treatmentshub.com apex renders a generic hub homepage. Diagnose whether there is an active canonical/domain bug.

## Verdict (short)

**No active canonical bug on treatmentshub.com. The setup is intentional and correct.** `src/app/(main)/page.tsx` is the *legacy topweightloss.io root homepage* and is not reachable on any indexable host. Cleo read a dead/legacy code path, not the live treatmentshub.com homepage. **No PR opened** (per the "when in doubt, report" rule — there is nothing to fix on the live canonicals).

## (a) How the multi-domain / multi-tenant setup works

One deployment, host-routed in `src/proxy.ts` (this modified Next 16 uses `src/proxy.ts`, not `middleware.ts`):

- **treatmentshub.com (the hub):**
  - Any non-`www` treatmentshub host → 301 to `https://www.treatmentshub.com` (apex→www, kills wildcard-subdomain 200s).
  - `/` → internal **rewrite** to `/hub` (so the apex renders the hub landing, `HubHome`).
  - Any bare content path → 301 under `/weight-loss/...` so the hub never serves an un-prefixed content URL.
  - Vertical-prefixed paths (`/weight-loss/...`, etc.) served as-is.
- **topweightloss.io (legacy):** gated on `WEIGHT_LOSS_MIGRATED` in `src/lib/site-context.ts`, which is **`true`**. Every path 301-redirects to its `/weight-loss/*` equivalent on the hub (apex → `/weight-loss`).
- **Any other host** (Vercel `*.vercel.app` previews): served but `X-Robots-Tag: noindex, nofollow`.

Content/branding/canonical are chosen by a threaded `SiteContext`, not request headers (keeps pages statically renderable):
- `ROOT_CONTEXT` → origin `https://www.topweightloss.io`, brand "TopWeightLoss". Used by the legacy root routes under `(main)` served at bare paths.
- `hubContext(vertical)` → origin `https://www.treatmentshub.com`, prefix `/<vertical>`, brand "Treatments Hub". Because `WEIGHT_LOSS_MIGRATED === true`, even weight-loss on the hub now canonicalises to treatmentshub.com (the interim legacy-canonical branch is bypassed).

So: there are **two live homepages, both on treatmentshub.com** — the generic hub landing at `/` (`/hub` route, `HubHome`) and the GLP-1 ranking homepage at `/weight-loss`. topweightloss.io no longer serves content; it 301s into the hub.

`src/app/(main)/page.tsx` (the GLP-1 homepage hard-canonicalising to `https://www.topweightloss.io`) is the *old standalone root homepage*. On treatmentshub.com `/` is rewritten to `/hub`, so this component is never rendered there. On topweightloss.io `/` is 301'd away. It can only render on a noindexed Vercel preview host. It is stale legacy code, not a live page.

## (b) Live canonicals pulled 2026-12-16 (real values)

treatmentshub.com apex `/`:
- `<title>` Treatments Hub - Compare Online Treatment Providers
- `<h1>` Compare the Best Health & Wellness Services
- `<link rel="canonical" href="https://www.treatmentshub.com"/>`  ✓ self
- `<meta property="og:url" content="https://www.treatmentshub.com"/>`  ✓
- `<meta name="robots" content="index, follow"/>`  ✓

`/weight-loss` (the GLP-1 homepage):
- `<h1>` Best GLP-1 Weight Loss Providers of 2027
- `<link rel="canonical" href="https://www.treatmentshub.com/weight-loss"/>`  ✓ self (NOT topweightloss.io)

`/weight-loss/articles/is-wellmedr-legit`:
- `canonical href="https://www.treatmentshub.com/weight-loss/articles/is-wellmedr-legit"`  ✓ self
- `og:url` matches; `robots: index, follow`  ✓

`/weight-loss/glp1-price-changes`:
- `canonical href="https://www.treatmentshub.com/weight-loss/glp1-price-changes"`  ✓ self
- `og:url` matches; `robots: index, follow`  ✓

Redirect checks:
- `https://www.topweightloss.io/` → **301** → `https://www.treatmentshub.com/weight-loss`  ✓
- `https://www.topweightloss.io/reviews/altrx` → **301** → `https://www.treatmentshub.com/weight-loss/reviews/altrx`  ✓

Every treatmentshub.com URL self-canonicalises on www.treatmentshub.com. **No cross-domain canonical is emitted by any live page.** No noindex where there shouldn't be.

## (c) topweightloss.io relationship

A **completed migration**, not a separate live site and not an unfinished one. `WEIGHT_LOSS_MIGRATED = true` has flipped the legacy domain to 301 everything into `treatmentshub.com/weight-loss/*`. No duplicate content between the two domains (legacy returns 301s, not 200s). The topweightloss.io origin string survives only inside `ROOT_CONTEXT` and the stale `(main)/page.tsx`, neither of which is served to an indexable host.

## (d) Is there an active, harmful bug?

No.
- No cross-domain canonical on any live treatmentshub.com page.
- No duplicate content (legacy domain 301s; previews are noindexed).
- No wrongful noindex.

## Recommendation to operator (not a change — ambiguous, so no PR)

`src/app/(main)/page.tsx` is now dead code that still hard-codes `https://www.topweightloss.io` as canonical/og:url and `topweightloss.io` throughout its WebPage/ItemList schema. It is harmless today (unreachable on indexable hosts), but it is a latent trap: if anyone ever removes the `/` → `/hub` rewrite, changes the matcher, or lands on it via a future route, it would emit a cross-domain canonical. House rules say don't delete files. Options for the operator to decide (I did not implement any — the right one is a judgement call):
1. Leave it (works today), or
2. Point its `SiteContext`/canonical to the hub so it is self-consistent if ever exposed, or
3. Replace the component body with a redirect/`HubHome` render.

Because the live canonicals are correct and the fix here changes behaviour of a (currently invisible) page, this is a recommendation, not a mechanical regression I should fix unilaterally.
