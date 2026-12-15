import type { Article } from "./articles";
import { PRICE_INDEX, priceValue } from "@/lib/price-index";
import { galleryFigureHtml } from "./provider-gallery";

// ───── welludr vs Collective (published Dec 15, 2026) ─────
// Cost comparison for the "welludr vs collective" / "welludr vs go collective"
// query cluster. welludr is our wellmedr provider (welludr.com; review page
// /weight-loss/reviews/wellmedr); Collective is the collective provider
// (/weight-loss/reviews/collective). Both are wired affiliate partners.
//
// Every dollar figure comes from the verified price index
// (src/lib/price-index.ts, welludr/wellmedr and collective rows, readOn Dec 9,
// 2026): welludr $35/$65 under its "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!"
// banner; Collective $59/$69 plus a $199/year membership, 21-day free trial.
// The page cites the logged Dec 9, 2026 read (the date in price-index.ts), so
// every figure is traceable to the index. A live confirmation read of both
// sites on Dec 15, 2026 matched the Dec 9 figures exactly, which is why the
// prices were safe to publish; that live read is not separately logged, so it
// is not cited as the read date. No review-site ratings, no Trustpilot, no
// testimonials. Compounded semaglutide and tirzepatide are not FDA-approved.
// Nothing here is medical advice.

const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

const S = {
  // FDA compounding pages (page-specific primary sources); cite their own
  // "content current" dates as the provenance.
  fdaCompoundingQA: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers", // content current 09/16/2025
  fdaConcerns: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss", // content current 10/01/2026
};

// welludr and Collective prices come only from the verified index, so the page
// can never state a figure the index does not hold.
const idx = (id: string) => {
  const row = PRICE_INDEX.find((r) => r.providerId === id);
  if (!row) throw new Error(`price-index row missing: ${id}`);
  return { sema: priceValue(row.semaglutide) ?? 0, tirz: priceValue(row.tirzepatide) ?? 0 };
};
const WELLUDR = idx("wellmedr");
const COLL = idx("collective");

// Collective's membership: $199/year, billed annually after a 21-day free
// trial (Collective's site, per the index note and change log, read Dec 9,
// 2026). Not a per-medication figure, so it is not in priceValue; held here
// with its source so the year-one math is explicit.
const MEMBERSHIP = 199;

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const months = (monthly: number, n: number) => usd(monthly * n);
// Collective's effective monthly rate with the membership spread over 12 months.
const effMonthly = (medMonthly: number) => `$${(medMonthly + MEMBERSHIP / 12).toFixed(2)}`;

// Year-one totals (our arithmetic on the listed prices).
const WELLUDR_YR_SEMA = WELLUDR.sema * 12; // 420
const WELLUDR_YR_TIRZ = WELLUDR.tirz * 12; // 780
const COLL_YR_SEMA = COLL.sema * 12 + MEMBERSHIP; // 907
const COLL_YR_TIRZ = COLL.tirz * 12 + MEMBERSHIP; // 1027

export const welludrVsCollectiveArticle: Article = {
  slug: "welludr-vs-collective",
  // NOTE: no grid-card/schema image yet - the AI image API was out of credits on
  // Dec 15, 2026 (scripts/article-image.mjs returned insufficient_quota). The
  // page falls back to the default OG image, like embody-vs-ro-weight-loss. The
  // body carries a first-hand welludr screenshot. Add the article image with
  // scripts/article-image.mjs when credits are restored.
  title: "welludr vs Collective (2026): $35 vs $59 GLP-1 Cost",
  description:
    "welludr lists compounded semaglutide at $35/mo, Collective at $59 plus a $199/year membership (read Dec 9, 2026). Which costs less over a year? The math.",
  category: "Guide",
  readTime: "13 min read",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  heroColor: "#EEF3F8",
  author: "Treatments Hub Research Team",
  keyTakeaways: [
    `On sticker price welludr is lower: compounded semaglutide ${usd(WELLUDR.sema)} a month and tirzepatide ${usd(WELLUDR.tirz)}, against Collective's ${usd(COLL.sema)} and ${usd(COLL.tirz)} (each provider's own site, read Dec 9, 2026). Both are compounded and not FDA-approved.`,
    `welludr's ${usd(WELLUDR.sema)} sits under a "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!" promotional banner with no end date shown; Collective's ${usd(COLL.sema)} is its standard flat price, the same at any dose, with no multi-month order required.`,
    `Collective adds a ${usd(MEMBERSHIP)}/year membership, billed annually after a 21-day free trial, so its effective monthly rate is about ${effMonthly(COLL.sema)} for semaglutide and ${effMonthly(COLL.tirz)} for tirzepatide (our arithmetic).`,
    `Year one of semaglutide is ${usd(WELLUDR_YR_SEMA)} at welludr against ${usd(COLL_YR_SEMA)} at Collective (medication plus the one membership) - a ${usd(COLL_YR_SEMA - WELLUDR_YR_SEMA)} gap. A licensed clinician, not the price, decides the medication and dose.`,
  ],
  sections: [
    {
      heading: "welludr vs Collective: which is cheaper for GLP-1?",
      body: `<div class="qa"><strong>The short answer</strong>welludr is the lower price on paper: ${usd(WELLUDR.sema)} a month for compounded semaglutide and ${usd(WELLUDR.tirz)} for tirzepatide, against Collective's ${usd(COLL.sema)} and ${usd(COLL.tirz)} (each site, read Dec 9, 2026). But welludr's ${usd(WELLUDR.sema)} is a promotional "HOLIDAY SAVINGS" price with no end date shown, while Collective's ${usd(COLL.sema)} is a flat standard rate plus a ${usd(MEMBERSHIP)}/year membership. Over a full year, semaglutide is ${usd(WELLUDR_YR_SEMA)} at welludr and ${usd(COLL_YR_SEMA)} at Collective. Both are compounded and not FDA-approved.</div>
<p><em>This is general information, not medical advice. GLP-1 medications are prescription-only and need a licensed clinician's evaluation. Compounded semaglutide and tirzepatide are not FDA-approved.</em></p>
<p>People searching "welludr vs Collective" are usually weighing one well-known value brand against a quieter one, and the decision is almost entirely about cost and terms, because the medications are the same two molecules. We read both providers' own pages on December 9, 2026 and cross-checked every figure against our <a href="/weight-loss/glp1-price-changes">verified GLP-1 price tracker</a>. Here is the snapshot; the rest of the page shows the working.</p>
<table><thead><tr><th>&nbsp;</th><th>welludr</th><th>Collective</th></tr></thead><tbody>
<tr><td>Compounded semaglutide</td><td>${usd(WELLUDR.sema)}/mo (promotional, no end date shown)</td><td>${usd(COLL.sema)}/mo (flat, any dose) + ${usd(MEMBERSHIP)}/yr membership</td></tr>
<tr><td>Compounded tirzepatide</td><td>${usd(WELLUDR.tirz)}/mo (promotional)</td><td>${usd(COLL.tirz)}/mo (flat, any dose) + ${usd(MEMBERSHIP)}/yr membership</td></tr>
<tr><td>Membership fee</td><td>None</td><td>${usd(MEMBERSHIP)}/year, billed annually after a 21-day free trial</td></tr>
<tr><td>Plan structure</td><td>Monthly plan, shipped every 4 weeks; cancel or change anytime</td><td>Month to month, no multi-month order required; cancel anytime</td></tr>
<tr><td>Shipping</td><td>Ships in 3-5 business days</td><td>2-day express cold shipping; most orders within 7 days of medical review</td></tr>
<tr><td>Year one, semaglutide</td><td><strong>${usd(WELLUDR_YR_SEMA)}</strong></td><td><strong>${usd(COLL_YR_SEMA)}</strong> (medication + one membership)</td></tr>
</tbody></table>
<p>Source: welludr.com and collective.org, read Dec 9, 2026, matching our price index (welludr and Collective rows read Dec 9, 2026). welludr is the brand searched on its own site; we review it under its former name, wellmedr, at <a href="/weight-loss/reviews/wellmedr">our welludr review</a>, and Collective at <a href="/weight-loss/reviews/collective">our Collective review</a>. The provider cards below carry each one's live checkout and our editorial score.</p>`,
    },
    {
      heading: "How much do welludr and Collective cost per month?",
      body: `<p>The monthly numbers are close on the shelf and separate once you add Collective's membership. These are the providers' own listed prices as we read them on December 9, 2026, with the condition on each.</p>
<table><thead><tr><th>Line item</th><th>welludr</th><th>Collective</th></tr></thead><tbody>
<tr><td>Semaglutide (compounded, not FDA-approved)</td><td>${usd(WELLUDR.sema)}/mo, same price at every dose</td><td>${usd(COLL.sema)}/mo, same price at any dose</td></tr>
<tr><td>Tirzepatide (compounded, not FDA-approved)</td><td>${usd(WELLUDR.tirz)}/mo, same price at every dose</td><td>${usd(COLL.tirz)}/mo, same price at any dose</td></tr>
<tr><td>Membership</td><td>None</td><td>${usd(MEMBERSHIP)}/year (about ${usd(Math.round((MEMBERSHIP / 12) * 100) / 100)} a month spread over 12 months), billed after a 21-day free trial</td></tr>
<tr><td>Clinician review and messaging</td><td>Included; welludr lists unlimited messaging with licensed clinicians</td><td>Included in the membership; Collective lists unlimited messaging with US-licensed doctors</td></tr>
<tr><td>Shipping cost</td><td>Included; ships in 3-5 business days</td><td>Included; 2-day express cold shipping</td></tr>
<tr><td>Price basis</td><td>Promotional "HOLIDAY SAVINGS" rate, no end date shown</td><td>Standard flat rate, no promotion attached</td></tr>
</tbody></table>
<p>Read the membership as part of Collective's price, not a hidden extra. Spread over a year, the ${usd(MEMBERSHIP)} adds about ${usd(Math.round((MEMBERSHIP / 12) * 100) / 100)} a month, so Collective's real monthly cost is roughly ${effMonthly(COLL.sema)} for semaglutide and ${effMonthly(COLL.tirz)} for tirzepatide once the membership is counted. welludr folds everything into the one monthly figure and charges no membership, which is why its ${usd(WELLUDR.sema)} and ${usd(WELLUDR.tirz)} are the lower all-in numbers today. The catch sits in the word "today": welludr's price is promotional and Collective's is not, which the next two sections unpack.</p>
<p>Both prices are for compounded medication, not brand-name Ozempic, Wegovy, Mounjaro or Zepbound. If you are deciding between the two molecules rather than the two providers, our <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide</a> guide covers the trade-off, and our <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name</a> guide covers why the compounded route costs a fraction of a brand pen.</p>`,
    },
    {
      heading: "What is the real 12-month cost of welludr vs Collective?",
      body: `<p>A year is the honest horizon, because it is long enough to reach a maintenance dose and because Collective's membership is billed annually. This is arithmetic on the listed prices, not a quote: it assumes the price does not change, you stay on the plan for twelve months, and tax and anything shown only at checkout are zero because we did not see either checkout.</p>
<table><thead><tr><th>Route</th><th>Arithmetic</th><th>Year-one total</th></tr></thead><tbody>
<tr><td>welludr, semaglutide</td><td>12 &times; ${usd(WELLUDR.sema)}</td><td><strong>${usd(WELLUDR_YR_SEMA)}</strong></td></tr>
<tr><td>welludr, tirzepatide</td><td>12 &times; ${usd(WELLUDR.tirz)}</td><td><strong>${usd(WELLUDR_YR_TIRZ)}</strong></td></tr>
<tr><td>Collective, semaglutide</td><td>12 &times; ${usd(COLL.sema)} + ${usd(MEMBERSHIP)} membership</td><td><strong>${usd(COLL_YR_SEMA)}</strong></td></tr>
<tr><td>Collective, tirzepatide</td><td>12 &times; ${usd(COLL.tirz)} + ${usd(MEMBERSHIP)} membership</td><td><strong>${usd(COLL_YR_TIRZ)}</strong></td></tr>
</tbody></table>
<p>On these figures welludr is cheaper over a year on both molecules: ${usd(COLL_YR_SEMA - WELLUDR_YR_SEMA)} less for semaglutide (${usd(WELLUDR_YR_SEMA)} against ${usd(COLL_YR_SEMA)}) and ${usd(COLL_YR_TIRZ - WELLUDR_YR_TIRZ)} less for tirzepatide (${usd(WELLUDR_YR_TIRZ)} against ${usd(COLL_YR_TIRZ)}). The gap is wider than the sticker difference suggests, because Collective's membership lands on top of twelve monthly charges while welludr has no membership at all.</p>
<p>That lead holds only while welludr's promotional price holds. If welludr's ${usd(WELLUDR.sema)} rose to, say, its earlier ${usd(49)} list price mid-year, the annual math would tighten; Collective's ${usd(COLL.sema)} is the figure it has shown us at every read since November, so it is the more predictable of the two. Both companies can change prices, and neither showed us a price lock we could verify. For the live figure on every provider we track, cheapest first, see our <a href="/weight-loss/cheapest-glp1">cheapest GLP-1 comparison</a>, and read <a href="/weight-loss/articles/before-you-prepay-glp1">what to check before you prepay</a> before committing to any annual plan.</p>`,
    },
    {
      heading: "Is welludr's $35 price a promotion or the regular rate?",
      body: `<p>A promotion, as welludr presents it. When we read welludr.com on December 9, 2026 the banner across the top read "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!" with "${usd(WELLUDR.sema)} /mo Semaglutide" and "${usd(WELLUDR.tirz)} /mo Tirzepatide" beside it, and "Why wait until January? Get New Year ready today!" underneath. The plan cards label it a "Monthly Plan" shipped every 4 weeks, "same price regardless of dosage", with "cancel or change anytime", and a separate new-customer line offers "${usd(150)} off for Life". No end date is shown on the banner.</p>
<p>That matters for budgeting. welludr's ${usd(WELLUDR.sema)} is the lowest price in our entire index, but it is a sale price that has moved before. Our change log records compounded semaglutide at ${usd(41)} on October 28, 2026 (a pre-Black Friday sale), ${usd(39)} on November 20, then ${usd(WELLUDR.sema)} on November 26, 2026; welludr's "Black Friday sale discount applied" banner was still showing over the ${usd(WELLUDR.sema)} price as late as December 4, 2026, before the wording changed to "HOLIDAY SAVINGS". The promotional language is the provider's own, not a guarantee from us, and we do not state that the sale has ended or will continue past our last read. Collective's ${usd(COLL.sema)}, by contrast, carries no promotion and has read the same at every check since November 11, 2026.</p>
${galleryFigureHtml("wellmedr", "welludr-why-choose.webp")}
<p><strong>What we could not see.</strong> We did not reach either checkout, so we have not seen the first charge, the tax, or the exact date welludr's banner expires. welludr's own refund policy (read in our <a href="/weight-loss/articles/is-wellmedr-legit">is welludr legit</a> review) describes its 12-month plans as prepaid in full, while the plan page we read shows only a Monthly Plan at the promotional rate, so confirm on welludr's checkout whether the ${usd(WELLUDR.sema)} you see is month to month or tied to a longer commitment before you pay. The honest statement is: welludr lists ${usd(WELLUDR.sema)} today under a sale with no end date; treat a higher regular price as possible and check at checkout.</p>`,
    },
    {
      heading: "What does Collective's $199 membership buy?",
      body: `<p>Collective splits its bill into a medication price and a yearly membership, which is the single most important thing to understand about its pricing. On collective.org, read December 9, 2026, the homepage leads with "Get GLP-1s at ${usd(COLL.sema)}/month", "Always the Same Price, Any Dose", "No Multi-Month Orders Required" and "Cancel Easily Anytime". The membership line reads: "Collective membership required. Includes a 21-day free trial; after that, membership is ${usd(MEMBERSHIP)}/year, billed annually - not monthly. Cancel anytime."</p>
<p>So the medication is ${usd(COLL.sema)} (semaglutide) or ${usd(COLL.tirz)} (tirzepatide) a month, and the membership is a separate ${usd(MEMBERSHIP)} a year that Collective says covers unlimited messaging with US-licensed doctors, check-ins and its 2-day express cold shipping. Collective's FAQ says if you cancel before the 21-day trial ends you are never charged the membership fee, and that cancelling is a one-click process. That structure rewards staying a full year: the membership is the same ${usd(MEMBERSHIP)} whether you fill one month or twelve, so the longer you stay, the smaller its share of each month.</p>
<p><strong>What we could not see.</strong> We did not complete the 21-day trial or reach Collective's checkout, so we have not confirmed the date the first ${usd(MEMBERSHIP)} membership charge lands, the tax, or whether the trial requires a card on file up front. We take the ${usd(MEMBERSHIP)}, the 21-day trial and the flat ${usd(COLL.sema)}/${usd(COLL.tirz)} prices from Collective's own public pages; the checkout total is the one figure we cannot verify from outside. Our <a href="/weight-loss/reviews/collective">Collective review</a> covers the plan and terms in full.</p>`,
    },
    {
      heading: "Which medications do welludr and Collective offer?",
      body: `<p>The same two, which is why this comes down to price. Both sell compounded semaglutide and compounded tirzepatide as weekly injections, each at one flat price regardless of dose. welludr also lists brand-name Ozempic (from ${usd(1399)} a month) and Zepbound (from ${usd(1599)}) on its site; Collective's pitch is the compounded pair only. Neither provider's compounded product is the same as, or a substitute for, an FDA-approved drug.</p>
<p>Compounded semaglutide and tirzepatide are prepared by licensed pharmacies from the active ingredient. The FDA's own ${ext(S.fdaCompoundingQA, "compounding questions and answers")} page (content current September 16, 2025) states plainly that compounded drugs are not FDA-approved, which means the agency does not verify their safety, effectiveness or quality before they are sold, and there are no clinical trials of the compounded products themselves. The FDA's page on ${ext(S.fdaConcerns, "concerns with unapproved GLP-1 drugs")} (content current October 1, 2026) describes adverse-event reports, some requiring hospitalization, tied to dosing errors when patients drew the wrong amount from a multi-dose vial. That is the risk a low price does not remove, and it is why the pharmacy and the prescriber matter more than the number on the banner.</p>
<p>What a reputable provider does about that: a licensed clinician reviews your intake and can decline you, the vial arrives labelled with your name, the drug, the strength and a beyond-use date, and there is a way to reach someone for your first dose. Both welludr and Collective run a clinician gate and both offer messaging with licensed providers. For how to vet either one, our <a href="/weight-loss/how-to-choose-a-glp1-provider">guide to choosing a GLP-1 provider</a> lists the checks, and <a href="/weight-loss/articles/is-wellmedr-legit">is welludr legit</a> runs the pharmacy and refund audit on welludr.</p>`,
    },
    {
      heading: "How do shipping and cancellation compare?",
      body: `<p>Both are month-to-month at heart, with different shipping promises and one difference in commitment: Collective's annual membership.</p>
<table><thead><tr><th>&nbsp;</th><th>welludr</th><th>Collective</th></tr></thead><tbody>
<tr><td>Shipping</td><td>Ships in 3-5 business days; refills shipped before you run out</td><td>2-day express cold shipping; most orders within 7 days of the medical review</td></tr>
<tr><td>Plan length</td><td>Monthly Plan, shipped every 4 weeks (the plan page we read showed no 12-month plan; the refund policy still references prepaid 12-month plans)</td><td>Month to month; no multi-month order required</td></tr>
<tr><td>Membership commitment</td><td>None</td><td>${usd(MEMBERSHIP)}/year membership, billed annually after a 21-day free trial</td></tr>
<tr><td>Cancellation</td><td>"Cancel or change anytime" (welludr's plan cards)</td><td>"Cancel easily anytime"; one-click, per Collective's FAQ; cancel inside the 21 days and the membership is never charged</td></tr>
</tbody></table>
<p>The practical read: welludr has no membership to unwind, so cancelling is cleaner, but its price is the one more likely to move. Collective asks for a yearly membership but gives you a 21-day window to leave before it bills, faster cold-chain shipping, and a price that has not changed since we first logged it. Across every provider we track, shipping delays are the most common complaint and pharmacy backlog is the usual cause, so order before your current supply runs low whichever you pick. Neither delivery promise is a guarantee in the providers' terms as we read them.</p>`,
    },
    {
      heading: "welludr vs Collective: how to choose",
      body: `<p>Choose on two questions. Do you want the lowest number today, and are you comfortable that it is a promotional price? Then welludr is the pick: ${usd(WELLUDR.sema)} a month for compounded semaglutide and ${usd(WELLUDR.tirz)} for tirzepatide, no membership, ${usd(WELLUDR_YR_SEMA)} for a year of semaglutide, with the caveat that the "HOLIDAY SAVINGS" rate has no end date shown and has moved before. Do you want a flat price you can plan around and faster cold-chain shipping, and are you willing to pay a yearly membership for it? Then Collective is the pick: ${usd(COLL.sema)}/${usd(COLL.tirz)} a month plus ${usd(MEMBERSHIP)} a year, about ${effMonthly(COLL.sema)} and ${effMonthly(COLL.tirz)} all-in, with a 21-day free trial to test it first.</p>
<p>Both are compounded, not FDA-approved, and both put a licensed clinician between you and the prescription. That clinician, not this page and not the price list, decides whether a GLP-1 is right for you and which one. Prices are each provider's listed rates on December 9, 2026 and change often, so confirm them at checkout. See the full records in <a href="/weight-loss/reviews/wellmedr">our welludr review</a> and <a href="/weight-loss/reviews/collective">our Collective review</a>, track every move on the <a href="/weight-loss/glp1-price-changes">GLP-1 price tracker</a>, and compare the whole field on our <a href="/weight-loss/cheapest-glp1">cheapest GLP-1</a> page. This is general information, not medical advice.</p>`,
    },
  ],
};
