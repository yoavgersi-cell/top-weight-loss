import type { Article } from "./articles";

// ───── Zepbound vs Wegovy: cost and coverage (Dec 29, 2026) ─────
// Built only from the Dec 29, 2026 evidence file (Atlas):
// ops/research/2026-12-29-zepbound-vs-wegovy.md. Cash prices come from the
// Treatments Hub GLP-1 Price Index (src/lib/price-index.ts, index pass verified
// Nov 18, 2026; per-provider reads dated inline). FDA label facts are from
// DailyMed (revised 12/2026). Trial figures are reused repo citations
// (NEJM/PubMed). Coverage facts are from CMS (read Dec 29, 2026).
//
// Hard rules carried from the evidence file and house rules:
//  - Compounded semaglutide/tirzepatide are NOT Zepbound/Wegovy and are NOT
//    FDA-approved; every compounded price says so and never reads as a brand price.
//  - No manufacturer LIST price is asserted (hosts were blocked; left out).
//  - No LillyDirect/NovoCare self-pay numbers asserted (unverified; left out).
//  - No exact Medicare statutory text quoted; the Bridge documents the effect.
//  - No medical byline / reviewer on this slug (cited facts only).
//  - No Trustpilot. Nothing here is medical advice.

const ext = (href: string, text: string) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

const S = {
  zepLabel:
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b",
  wegLabel:
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b",
  osaRelease:
    "https://www.fda.gov/news-events/press-announcements/fda-approves-first-medication-obstructive-sleep-apnea",
  surmount5: "https://www.nejm.org/doi/full/10.1056/NEJMoa2416394",
  surmount1: "https://pubmed.ncbi.nlm.nih.gov/35658024/",
  step1: "https://pubmed.ncbi.nlm.nih.gov/33567185/",
  bridge:
    "https://www.cms.gov/medicare/coverage/prescription-drug-coverage/medicare-glp-1-bridge",
  bridgePress:
    "https://www.cms.gov/newsroom/press-releases/coming-soon-cms-provide-50-monthly-access-glp-1-medications-medicare-beneficiaries",
};

export const zepboundVsWegovyCostArticle: Article = {
  slug: "zepbound-vs-wegovy-cost",
  image: "/article-images/zepbound-vs-wegovy-cost.webp",
  imageAlt:
    "Two people on a sofa comparing Zepbound and Wegovy monthly costs on a tablet with a notebook nearby",
  title: "Zepbound vs Wegovy: Cost, Coverage and 2026 Price Guide",
  description:
    "Zepbound vs Wegovy cost: brand runs $1,249-$1,599 vs $1,579 a month, compounded from $35, plus FDA labels, SURMOUNT-5 and the $50 Medicare Bridge.",
  category: "Guide",
  readTime: "12 min read",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  heroColor: "#EEF4FB",
  author: "Treatments Hub Research Team",
  keyTakeaways: [
    "Without coverage, both brands are four-figure: provider self-pay shelves list Zepbound (tirzepatide) at $1,249-$1,599 a month and Wegovy (semaglutide) at $1,579 (read Dec 9, 2026). They land close on price, so cost is rarely the thing that decides between them.",
    "The cheaper route people actually use is a separate tier: compounded semaglutide runs $35-$199 a month and compounded tirzepatide $65-$299 across 19 providers in our GLP-1 Price Index (verified Nov 18, 2026). Compounded products are not FDA-approved and are not Zepbound or Wegovy.",
    "In the one head-to-head trial, SURMOUNT-5 (NEJM 2025, open-label, Lilly-funded, 751 adults with obesity, 72 weeks), tirzepatide produced 20.2% mean weight loss and semaglutide 13.7%.",
    "Most commercial plans cover GLP-1s loosely for weight loss, and Medicare Part D does not pay for weight-loss use at all. A $50-a-month Medicare GLP-1 Bridge demonstration runs July 1, 2026 through Dec 31, 2027 (CMS, read Dec 29, 2026).",
  ],
  sections: [
    {
      heading: "How much do Zepbound and Wegovy cost?",
      body: `<div class="qa"><strong>The short answer</strong>Paying cash, both brands are four figures a month: provider self-pay shelves list Zepbound (tirzepatide) at $1,249-$1,599 and Wegovy (semaglutide) at $1,579 (read Dec 9, 2026). On price they are close, so cost rarely decides between them. A separate, far cheaper tier is compounded semaglutide ($35-$199) and tirzepatide ($65-$299) across 19 providers in our GLP-1 Price Index (verified Nov 18, 2026). Compounded products are not Zepbound or Wegovy and are not FDA-approved.</div>
<p>Zepbound is Eli Lilly's brand of tirzepatide. Wegovy is Novo Nordisk's brand of semaglutide. Both are FDA-approved for chronic weight management, so the honest answer to "which costs less" starts with the brand products, not the cheaper compounded versions that share the active ingredient but are a different, unapproved tier.</p>
<p>At the self-pay prices telehealth providers publish for the brand products, the two drugs sit within a few hundred dollars of each other. We read altRx listing Zepbound at $1,249 a month and Wegovy at $1,579, Luvo listing Zepbound at $1,399, and welludr listing Zepbound at $1,599 (each read Dec 9, 2026, per the Treatments Hub GLP-1 Price Index brand shelf). $1,249 is the lowest verified brand figure in our data. Because the two brands land so close, the real cost question is not Zepbound-or-Wegovy but brand-or-compounded, and whether anything is covered.</p>
<p>One caveat we have to be straight about: these are prices providers put on their own pages for the FDA-approved brand products. They are not the manufacturers' list prices, and they are not LillyDirect or NovoCare self-pay rates. Those manufacturer numbers get quoted all over the web, but we could not verify them against a primary source this round, so they are not in the figures below. See the limits section at the end.</p>
<p>Our full, dated price dataset lives on the ${'<a href="/weight-loss/glp1-weight-loss-statistics">GLP-1 Price Index</a>'}, and you can model your own year with the ${'<a href="/weight-loss/glp1-cost-calculator">GLP-1 cost calculator</a>'}.</p>`,
    },
    {
      heading: "Zepbound vs Wegovy: the price table",
      body: `<p>Everything in this table traces to the Treatments Hub GLP-1 Price Index. Brand figures are provider self-pay prices read Dec 9, 2026; the index pass was verified Nov 18, 2026, with individual rows re-read through Dec 24, 2026. The compounded column is a different tier entirely: compounded semaglutide and tirzepatide are not FDA-approved and are not the brand drugs.</p>
<table><thead><tr><th>Metric</th><th>Zepbound (tirzepatide)</th><th>Wegovy (semaglutide)</th></tr></thead><tbody>
<tr><td>Maker / class</td><td>Eli Lilly; dual GIP/GLP-1 receptor agonist</td><td>Novo Nordisk; GLP-1 receptor agonist</td></tr>
<tr><td>Brand self-pay, per month (read Dec 9, 2026)</td><td>$1,249-$1,599</td><td>$1,579</td></tr>
<tr><td>Lowest verified brand figure</td><td>$1,249 (altRx)</td><td>$1,579 (altRx)</td></tr>
<tr><td>Brand, 12 months at the lowest figure (our arithmetic)</td><td>$14,988</td><td>$18,948</td></tr>
<tr><td>Compounded equivalent, per month (not FDA-approved)</td><td>$65-$299</td><td>$35-$199</td></tr>
<tr><td>Providers listing a compounded price</td><td>19</td><td>19</td></tr>
<tr><td>Head-to-head weight loss, SURMOUNT-5, 72 weeks</td><td>20.2%</td><td>13.7%</td></tr>
</tbody></table>
<p>Source: Treatments Hub GLP-1 Price Index (brand shelf read Dec 9, 2026; index verified Nov 18, 2026); ${ext(
        S.surmount5,
        "SURMOUNT-5, NEJM 2025",
      )}. The $14,988 and $18,948 figures are 12 times the lowest verified monthly brand figure for each drug. Compounded ranges are explained in the compounded section below, including the promotional and per-28-day caveats.</p>
<p>Two things stand out. First, the brands are close enough that price alone will not pick one. Second, the gap between either brand and its compounded equivalent is the real money: Wegovy's $1,579 is about 45 times welludr's $35 compounded semaglutide and about 16 times eden's flat $99, while Zepbound's $1,249 is about 19 times welludr's $65 compounded tirzepatide and about 13 times embody's flat $99.</p>`,
    },
    {
      heading: "What is Zepbound and what is Wegovy approved for?",
      body: `<p>They treat overlapping problems but their FDA labels are not identical, and the differences can change whether insurance pays. The labels below were read on DailyMed on Dec 29, 2026; both were revised 12/2026.</p>
<table><thead><tr><th>Label fact</th><th>Zepbound (${ext(S.zepLabel, "DailyMed, rev. 12/2026")})</th><th>Wegovy injection (${ext(S.wegLabel, "DailyMed, rev. 12/2026")})</th></tr></thead><tbody>
<tr><td>Active ingredient</td><td>Tirzepatide</td><td>Semaglutide</td></tr>
<tr><td>Weight indication</td><td>Reduce excess body weight and maintain reduction in adults with obesity, or overweight plus a weight-related condition, with diet and activity</td><td>Same, plus pediatric patients 12 and older with obesity</td></tr>
<tr><td>Second indication</td><td>Moderate to severe obstructive sleep apnea (OSA) in adults with obesity</td><td>Reduce major adverse cardiovascular events in adults with established CV disease and obesity or overweight</td></tr>
<tr><td>Third indication</td><td>None on label</td><td>Noncirrhotic MASH with moderate-to-advanced liver fibrosis (F2-F3) in adults, under accelerated approval</td></tr>
<tr><td>Dosing (injection, weekly)</td><td>Start 2.5 mg, step up by 2.5 mg no sooner than every 4 weeks; maximum 15 mg</td><td>0.25 mg up to 2.4 mg maintenance; may raise to a maximum 7.2 mg for weight reduction</td></tr>
<tr><td>Boxed warning</td><td>Risk of thyroid C-cell tumors</td><td>Risk of thyroid C-cell tumors</td></tr>
</tbody></table>
<p>Wegovy also comes as a once-daily tablet whose label covers CV risk reduction and weight reduction in adults only, with no MASH or pediatric use, titrating to a 25 mg maintenance dose (DailyMed, read Dec 29, 2026). Zepbound's OSA approval was the ${ext(
        S.osaRelease,
        "first FDA medication cleared for obstructive sleep apnea",
      )} (Dec 20, 2024); for OSA the recommended doses are 10 mg, 12.5 mg and 15 mg. Doses move up only under a prescriber's supervision. For a plain-language look at the molecules, see our ${'<a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide comparison</a>'}, and for the broader head-to-head our ${'<a href="/weight-loss/articles/zepbound-vs-wegovy">Zepbound vs Wegovy full comparison</a>'}.</p>`,
    },
    {
      heading: "Do Zepbound and Wegovy work differently?",
      body: `<p>On average, tirzepatide has produced more weight loss than semaglutide, and there is now one trial that compared them directly. In ${ext(
        S.surmount5,
        "SURMOUNT-5 (NEJM 2025)",
      )} - 751 adults with obesity and without type 2 diabetes, open-label, 72 weeks, each drug titrated to its highest tolerated dose - tirzepatide produced 20.2% mean weight loss and semaglutide 13.7%. That trial was open-label and funded by Eli Lilly, the maker of tirzepatide, so it is a strong signal rather than the last word.</p>
<p>The separate pivotal trials point the same way. In ${ext(
        S.surmount1,
        "SURMOUNT-1 (NEJM 2022)",
      )}, 2,539 adults with obesity or overweight and a weight-related condition, without diabetes, lost 15.0%, 19.5% and 20.9% of body weight on tirzepatide 5, 10 and 15 mg at 72 weeks, against 3.1% on placebo. In ${ext(
        S.step1,
        "STEP 1 (NEJM 2021)",
      )}, 1,961 adults in the same kind of population lost 14.9% on semaglutide 2.4 mg at 68 weeks, against 2.4% on placebo. These are averages at the trial's assessment point, measured in people who also changed diet and activity. They are not a promise of what any one person loses, or of when.</p>
<p>So the clinical edge leans toward Zepbound, while the two brands cost about the same. That is why, for most people, the budget decision is really brand versus compounded, and whether coverage applies.</p>`,
    },
    {
      heading: "How much does compounded tirzepatide or semaglutide cost?",
      body: `<p>This is the tier that makes the headlines, and the one most likely to be misread. Compounded semaglutide and tirzepatide are prepared by state-licensed pharmacies. They contain the same active ingredients as Wegovy and Zepbound, but they are <strong>not</strong> Wegovy or Zepbound, and they are <strong>not FDA-approved</strong>. The prices below are per Treatments Hub GLP-1 Price Index, verified Nov 18, 2026, with the rows below re-read Dec 9 to Dec 24, 2026.</p>
<table><thead><tr><th>Provider</th><th>Compounded semaglutide / month (not FDA-approved)</th><th>Compounded tirzepatide / month (not FDA-approved)</th><th>Note</th></tr></thead><tbody>
<tr><td>${'<a href="/weight-loss/reviews/wellmedr">welludr</a>'}</td><td>$35</td><td>$65</td><td>Holiday promo, same price at every dose (read Dec 23, 2026)</td></tr>
<tr><td>embody</td><td>$49</td><td>$99</td><td>12-month entry rate; month-to-month $79 / $129 (read Dec 24, 2026)</td></tr>
<tr><td>${'<a href="/weight-loss/reviews/collective">Collective</a>'}</td><td>$59</td><td>$69</td><td>Plus a $199/yr membership after a trial (read Dec 9, 2026)</td></tr>
<tr><td>altRx</td><td>from $89</td><td>from $149</td><td>Starting price, flat at every dose (read Dec 9, 2026)</td></tr>
<tr><td>${'<a href="/weight-loss/reviews/eden">eden</a>'}</td><td>$99</td><td>$129</td><td>Flat every month and every dose, no promo (read Dec 9, 2026)</td></tr>
<tr><td>healthrx</td><td>$199</td><td>$299</td><td>Month-to-month; 12-month agreement lowers it (read Dec 24, 2026)</td></tr>
</tbody></table>
<p>Across all 19 providers in our index the compounded range is $35-$199 a month for semaglutide and $65-$299 for tirzepatide. Two honest caveats on the extremes: welludr's $35 and $65 are promotional holiday prices with no published end date, and the two highest sellers we track, pentides and SHED, quote per 28-day supply rather than per calendar month, so their monthly cost runs a little higher than the sticker. The cheapest-overall, flat-rate and support-heavy picks are broken down on our ${'<a href="/weight-loss/cheapest-glp1">cheapest verified GLP-1 page</a>'}, and the brand-versus-compounded trade-offs on quality and safety are covered in ${'<a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name</a>'}.</p>`,
    },
    {
      heading: "Will insurance cover Zepbound or Wegovy?",
      body: `<p>Coverage, not list price, is what actually sets your cost, and it is uneven. Many commercial plans cover GLP-1s more readily for diabetes than for weight loss, and weight-loss coverage usually comes with prior authorization: a BMI threshold, documented weight-related conditions, sometimes a step through diet programs first. Wegovy's cardiovascular indication can open a door that a pure weight-loss request does not, because reducing major cardiovascular events is a different claim than reducing weight. Check your own formulary and the prior-authorization criteria before you assume either brand is covered.</p>
<p>Coverage is also moving. Employer plans have been tightening GLP-1 weight-loss benefits heading into 2027, which pushes more people toward cash and the compounded tier. We track that shift in ${'<a href="/weight-loss/articles/glp1-coverage-2027-employers-dropping">GLP-1 coverage in 2027</a>'}, and the fallback routes when a plan drops you in ${'<a href="/weight-loss/articles/lost-insurance-coverage-zepbound-wegovy">what to do if you lose coverage for Zepbound or Wegovy</a>'}. If your coverage falls through, the practical fork is brand cash (four figures a month) or compounded (not FDA-approved, far cheaper) - the same fork the price table above lays out.</p>`,
    },
    {
      heading: "Does Medicare cover Zepbound or Wegovy for weight loss?",
      body: `<p>For weight loss specifically, no - not through the normal benefit. Medicare Part D does not pay for GLP-1s used for weight loss. That is exactly why CMS set up a workaround. The ${ext(
        S.bridge,
        "Medicare GLP-1 Bridge",
      )} is a short-term demonstration that, in CMS's words, "will begin" on July 1, 2026 and runs through Dec 31, 2027, and it operates "outside of the Medicare Part D benefit's coverage and payment flow" (CMS, last modified 07/13/2026, read Dec 29, 2026). A demonstration sitting outside Part D is the tell: if Part D covered weight-loss GLP-1s, no bridge would be needed.</p>
<p>Under the Bridge, eligible beneficiaries "will have a $50 copay" for a monthly supply (${ext(
        S.bridgePress,
        "CMS press release, May 6, 2026",
      )}). CMS notes the Part D deductible does not apply, no part counts toward the out-of-pocket threshold, and the low-income subsidy does not apply. Separately, Medicare can cover these drugs for an approved medical indication other than weight loss - for example a cardiovascular or diabetes use - which is a different question from weight-loss coverage. We are stating the effect CMS documents, not quoting a statute: the exact statutory exclusion text sits on sources we could not reach this round.</p>`,
    },
    {
      heading: "Which costs less for you?",
      body: `<p>Put the routes side by side for a full year. The brand figures are the lowest verified self-pay numbers; the compounded figures use eden's flat, no-promo rate so the comparison is not resting on a promotional price that could end.</p>
<table><thead><tr><th>Route (12 months)</th><th>Monthly</th><th>Year</th><th>FDA-approved?</th></tr></thead><tbody>
<tr><td>Zepbound brand, self-pay (altRx)</td><td>$1,249</td><td>$14,988</td><td>Yes</td></tr>
<tr><td>Wegovy brand, self-pay (altRx)</td><td>$1,579</td><td>$18,948</td><td>Yes</td></tr>
<tr><td>Compounded tirzepatide, flat (eden)</td><td>$129</td><td>$1,548</td><td>No</td></tr>
<tr><td>Compounded semaglutide, flat (eden)</td><td>$99</td><td>$1,188</td><td>No</td></tr>
<tr><td>Either brand on the Medicare Bridge (through Dec 2027)</td><td>$50</td><td>$600</td><td>Yes</td></tr>
</tbody></table>
<p>Source: brand and compounded figures from the Treatments Hub GLP-1 Price Index (brand shelf read Dec 9, 2026; index verified Nov 18, 2026); Bridge copay from CMS (read Dec 29, 2026). Annual figures are 12 times the monthly figure. The two numbers that matter most: choosing compounded semaglutide over brand Wegovy saves about $17,760 in a year at these rates ($18,948 minus $1,188), and compounded tirzepatide over brand Zepbound saves about $13,440 ($14,988 minus $1,548). Those gaps buy a lot, but the compounded products are not FDA-approved, so the saving is not free of trade-offs. Run your own doses and plan length through the ${'<a href="/weight-loss/glp1-cost-calculator">GLP-1 cost calculator</a>'}.</p>`,
    },
    {
      heading: "What safety warnings do Zepbound and Wegovy share?",
      body: `<p>Both labels carry the same boxed warning: "WARNING: RISK OF THYROID C-CELL TUMORS." In rodents, tirzepatide and semaglutide each caused dose-dependent and treatment-duration-dependent thyroid C-cell tumors; whether that happens in humans is unknown (DailyMed, read Dec 29, 2026). Both drugs are contraindicated in people with a personal or family history of medullary thyroid carcinoma (MTC) or Multiple Endocrine Neoplasia syndrome type 2 (MEN 2), and in anyone with a known serious hypersensitivity to the drug. This is label information, not medical advice; a prescriber decides whether either drug is appropriate for you.</p>`,
    },
    {
      heading: "What we could not verify",
      body: `<p>Being clear about the gaps is part of the answer. Three cost numbers that circulate widely are <em>not</em> in this guide because we could not confirm them against a primary source this round:</p>
<ul>
<li><strong>Manufacturer list prices.</strong> The often-quoted list figures for Zepbound and Wegovy come from secondary summaries; the manufacturer pages were unreachable, so we left the specific numbers out rather than assert them.</li>
<li><strong>LillyDirect and NovoCare self-pay rates.</strong> Reported direct-pay prices for both brands exist, but the primary pages were blocked, so we did not publish them as verified. The brand figures above are provider self-pay prices we read on Dec 9, 2026, not manufacturer direct-pay rates.</li>
<li><strong>The exact Medicare statutory text.</strong> We describe the effect CMS documents - weight-loss GLP-1 use runs outside Part D, via the Bridge demonstration - without quoting the statute, because the statute hosts were unreachable.</li>
</ul>
<p>When those sources open up, we will add the numbers with their dates. Until then, the verified cash prices, the FDA labels and the CMS Bridge are what this page stands on. Nothing here is medical advice.</p>`,
    },
  ],
};
