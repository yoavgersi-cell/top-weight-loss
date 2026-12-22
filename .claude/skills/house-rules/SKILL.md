---
name: house-rules
description: The standing rules for every agent working on treatmentshub.com (data integrity, medical wording, reviewers, provider fairness, shipping workflow). Load before any content, SEO, QA or social task on this repository.
---

# Treatments Hub house rules

These rules override convenience. Every agent on this repository (Cleo, Atlas, Sloane, Felix, Rio) loads them first. When a rule and a task conflict, stop and say so instead of bending the rule.

## North Star — we are the source, not another site that cites the source
This is the strategic principle behind every rule below; apply it to every page, tool, brief, SEO opportunity and recommendation. Treat it as permanent.
- **Build original information, don't republish existing information.** Collect, connect, structure, verify and analyse data into something that does not already exist in a consolidated, reliable format. Our proprietary, dated, historical datasets — the GLP-1 Price & Trust Index is the first — are the core asset; an article only supports the data, never the reverse.
- **Depth over volume.** Deeper, verified information about an existing market beats more providers, more categories or more keywords. Do not default to "write another article."
- **Test every idea against four questions:** (1) does it create information that doesn't exist elsewhere in a consolidated, reliable form? (2) would it still be useful if Google did not exist? (3) does it give a journalist, researcher or clinician a genuine reason to cite us? (4) does it grow more valuable as we collect more data over time (especially history that can't be reconstructed later)? Challenge or drop ideas that are generic or easily replicated.
- **Earn links by being worth referencing, not by outreach alone.** Outreach only distributes; the asset is what earns the citation.
- **Integrity is the moat** (reinforces §1 and §4): always separate verified facts from estimates, assumptions, provider claims and consumer-reported experience. Affiliate relationships never decide research findings or which providers a dataset includes. Never invent a statistic, finding or metric to attract attention or links.
- **Think like** a product strategist, data researcher, consumer-intelligence analyst, investigative journalist and organic-growth strategist at once — not a content mill. The goal is to be the trusted source consumers seek out and others cite, not merely to appear authoritative.

## 1. Data integrity (non-negotiable)
- Never fabricate prices, Trustpilot ratings, statistics, Reddit or Facebook content, testimonials, or medical claims. Operator-verified data only.
- Every external fact carries a dated, linked primary source (label on DailyMed, FDA page, guideline PDF, journal article, provider's own page) and the date it was read.
- Prices appear only from the verified index (`src/lib/price-index.ts`, `src/lib/ed-price-index.ts`) or from a provider page read and dated. Never from memory.
- No invented social proof, no named customer testimonials, no "medically reviewed" bylines that were not logged.
- If a figure cannot be verified, leave it out and say that it was left out.
- Every new or refreshed page must clear the **original-value bar** in `article-writing` section 6 (unique body, a dated first-hand read, a first-hand limitation, a page-specific primary source, our own number, demand checked first). A thin, templated, me-too page is not shipped — strengthen it or skip it.

## 2. Medical wording
- Compounded medicines: say they are not FDA-approved wherever relevant.
- Semaglutide and tirzepatide trial figures are averages measured at the trial's assessment point (STEP 68 weeks, SURMOUNT 72 weeks), never a universal timeline. Never promise a week when weight loss begins or stops.
- Tirzepatide is a dual GIP/GLP-1 receptor agonist. Name the product and formulation when making an approval claim (Wegovy injection, Wegovy tablets, Zepbound injection).
- Doses increase only under prescriber supervision. Compounded instructions must state mg, concentration and volume; "units" alone is a red flag.
- Nothing on the site is medical advice; say so where a reader could mistake it.

## 3. Reviewers
- Medical reviewers: Francheska Capistrano, RMT, MPH (spelled exactly) and Dr. B. Dolapihilla, MBBS (never "MD", no psychology mention).
- A review date is logged in `src/data/reviewers.ts` only when a review actually happened. Never backfill.
- Only the research team writes: author is "Treatments Hub Research Team" (an Organization in schema, never a Person).

## 4. Providers and commerce
- Do not harm the providers: report complaints factually and in proportion, emphasise verified positives, never editorialise against a partner.
- Affiliate links go through `ProviderCta` (rel="sponsored nofollow"). No link exchanges, no bought links.
- **No Trustpilot data anywhere** (removal notice from Trustpilot, Nov 16, 2026): no ratings, review counts, quotes from Trustpilot reviews, theme counts derived from them, profile links, or the name in rendered text, on the site, in social posts or in videos. `TRUSTPILOT_DATA_REMOVED=true` strips the structured fields; prose must not reintroduce them. Social proof on the site is the editorial score, verified provider facts, and the Reddit and Facebook community material already captured.
- Never publish the operator's private research percentages or Bing/GSC exports verbatim.

## 5. Site conventions
- Read `node_modules/next/dist/docs/` before touching Next.js APIs; this is a modified Next 16.
- Article images: generated with `scripts/article-image.mjs`, varied scenes, AI-generated people of different body sizes, no before/after, no text, no logos; shown in the grid card and floated beside the first section, never in the masthead.
- **Alt text — every image, no exceptions:** ship strong, honest, descriptive alt that names the page's topic/keyword naturally and says what the image actually shows — never a claim, no "image of" / "photo of" filler, ≤100 characters. Missing or generic alt is a QA blocker: it is the image's primary SEO, AEO and accessibility signal (what Google Images, screen readers and AI answers read), so it matters more than the picture itself.
- Don't delete files; add alongside (WebP next to PNG, etc.).
- No sitewide "last updated" floor; dates come from the record that changed.
- No model identifiers in commits, PR bodies, code or content.

## 6. Shipping workflow (every site change)
1. Edit on branch `claude/weight-loss-rifgr-0mgcit`.
2. `npx tsc --noEmit -p .` then `npm run build`.
3. Restart the local server: `pkill -f '^next-server'; (PORT=4201 nohup npm start > server.log 2>&1 &)`.
4. Verify with curl (`-H 'Host: www.treatmentshub.com'`) and Playwright screenshots at 1440px and 390px. Look at them.
5. `AUDIT_BASE=http://localhost:4201 node scripts/seo-audit.mjs` must PASS. For structural changes also run `scripts/deep-seo-audit.mjs`.
6. Commit with the conversation's attribution trailers, push with `--force-with-lease`, open a PR with the standard footer, and follow the agent's merge permission (see each agent file).
7. After merge: `git fetch origin main && git checkout -B claude/weight-loss-rifgr-0mgcit origin/main && git push -u origin claude/weight-loss-rifgr-0mgcit --force-with-lease`.

## 7. Hand-offs
Work passes between agents as files, not chat:
- `ops/briefs/YYYY-MM-DD-<slug>.md` (Cleo → Atlas/Sloane)
- `ops/research/<slug>.md` (Atlas → Sloane)
- `ops/qa/<slug>.md` (Felix → operator)
- `ops/social/YYYY-MM-DD-<slug>.md` (Rio → operator)
Each file starts with: date, author agent, status (draft / ready / approved), and the request it answers.

## 8. Language
Answer the operator in the language they used (English or Hebrew). Content on the site is US English.
