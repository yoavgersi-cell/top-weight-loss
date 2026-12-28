import { AffiliateNote } from "@/components/affiliate-note";
import { MedicalReviewBar } from "@/components/medical-review-bar";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { pageReviewSchema } from "@/data/reviewers";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Clock } from "lucide-react";
import { GuideCluster } from "@/components/guide-cluster";
import { TopTwoPicks } from "@/components/top-providers-block";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MedicalSources } from "@/components/medical-sources";
import { enhanceArticleHtml } from "@/components/prose";
import { getConfig } from "@/lib/config-store";

// ─────────────────────────────────────────────────────────────────────────────
// GLP-1 pills vs injections - the long-form comparison.
//
// Oct 22, 2026 rebuild (operator request): the page now uses the same masthead
// and 1100px layout as every weight-loss article (light-blue hero band, the
// vertical's hero image on the right on desktop, category + read time, the
// quick-answer box instead of a "winner" verdict), and the body went from a
// 700-word summary to a full guide. Every clinical figure is the published
// trial result with its source linked inline; every provider price is the
// verified price index (PRICE_INDEX_VERIFIED) or a provider's own published
// terms as captured on its review page; manufacturer prices are reported from
// the dated sources linked and are labelled as not verified by us. Nothing is
// estimated.
// ─────────────────────────────────────────────────────────────────────────────

export const revalidate = 3600;

const CANONICAL = "https://www.treatmentshub.com/weight-loss/glp1-pills-vs-injections";
const PAGE_PUBLISHED = "2026-08-09";
const PAGE_UPDATED = "2026-12-01";
const HERO_COLOR = "#EDF2F8";
const READ_TIME = "16 min read";

export const metadata: Metadata = {
  title: "GLP-1 Pills vs Injections: Injections Lead on Results (2026)",
  description:
    "Injections lead on published averages: Zepbound 20.9%, Wegovy 14.9%, Wegovy pill 13.6% (separate trials). Cost by route, read Nov 2026.",
  alternates: { canonical: CANONICAL },
  openGraph: { images: [DEFAULT_OG_IMAGE],
    title: "GLP-1 Pills vs Injections: Injections Lead on Results (2026)",
    description:
      "The two FDA-approved GLP-1 pills against the weekly injections: trial results, dated prices by route, side effects and how to choose.",
    url: CANONICAL,
    type: "article",
  },
};

const fmt = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const ext = (href: string, label: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;

const SRC = {
  step1: "https://doi.org/10.1056/NEJMoa2032183",
  surmount1: "https://doi.org/10.1056/NEJMoa2206038",
  oasis4: "https://pubmed.ncbi.nlm.nih.gov/40934115/",
  attain1: "https://pubmed.ncbi.nlm.nih.gov/40960239/",
  surmount5: "https://pubmed.ncbi.nlm.nih.gov/40353578/",
  wegovyLabel: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b",
  zepboundLabel: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b",
  foundayoLabel: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8ac446c5-feba-474f-a103-23facb9b5c62",
  step1ext: "https://doi.org/10.1111/dom.14725",
  wegovyPillApproval: "https://www.healio.com/news/endocrinology/20260213/fda-approves-wegovy-pill-the-first-oral-glp1-to-treat-obesity",
  foundayoApproval: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-molecular-entity-under-national-priority-voucher-program",
  wegovyApproval: "https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014",
  zepboundApproval: "https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management",
  fdaConcerns: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss",
  fdaCompounding: "https://www.fda.gov/drugs/guidance-compliance-regulatory-information/human-drug-compounding",
  medlineSema: "https://medlineplus.gov/druginfo/meds/a618008.html",
  medlineTirz: "https://medlineplus.gov/druginfo/meds/a622044.html",
  lillyRelease: "https://www.biospace.com/press-releases/foundayo-orforglipron-lillys-new-oral-glp-1-pill-for-weight-loss-now-available-in-the-u-s",
  sciam: "https://www.scientificamerican.com/article/how-eli-lillys-new-glp-1-pill-stacks-up-against-wegovy-and-other-weight-loss/",
  noom: "https://www.noom.com/blog/weight-management/wegovy-pill-cost-with-and-without-insurance/",
  bridge: "https://www.stlpr.org/npr/2026-05-06/a-new-medicare-option-for-weight-loss-drugs-is-coming-heres-what-to-know",
};

const QUICK_ANSWER =
  "On published trial averages the weekly injections lead: Zepbound 20.9% at 72 weeks (SURMOUNT-1) and Wegovy 14.9% at 68 weeks (STEP 1), against 13.6% at 64 weeks for the Wegovy pill (OASIS 4). These are separate trials, not a head-to-head. At cash prices compounded injections start at $35 a month (promotional price, read Nov 26, 2026) and are not FDA-approved.";

const QUICK_ANSWER_DETAIL =
  "The one head-to-head trial, SURMOUNT-5 (open-label, 751 adults with obesity, 72 weeks, funded by Eli Lilly), compared two injections: tirzepatide 20.2%, semaglutide 13.7%. Foundayo produced 11.1% at 72 weeks (17.2 mg daily, ATTAIN-1 / label Trial 1). No trial compares a pill with an injection, so we do not call any pill equivalent to an injection; the Wegovy label notes that blood levels are lower and more variable with the tablets. Pills win on routine, and Foundayo has no food or water rules. With commercial coverage either pill can be $25 a month, and on Medicare's pilot both are $50 (both reported, not verified by us).";

const KEY_TAKEAWAYS = [
  "Four products, two categories. Injections: Wegovy (semaglutide) and Zepbound (tirzepatide), weekly pens approved in 2021 and 2023. Pills: the Wegovy pill (oral semaglutide 25 mg, approved December 2025) and Foundayo (orforglipron, approved April 1, 2026), both daily tablets.",
  "On the published trial results, injectable tirzepatide leads (20.9% at 72 weeks at 15 mg in SURMOUNT-1; 20.2% against 13.7% for semaglutide in the head-to-head SURMOUNT-5). The Wegovy pill (13.6% at 64 weeks, OASIS 4) and the Wegovy injection (14.9% at 68 weeks, STEP 1) were tested in separate trials with no head-to-head comparison, so we do not treat them as equivalent. Foundayo produced 11.1% at 72 weeks at 17.2 mg.",
  "The daily routine is the practical difference: the Wegovy pill needs an empty stomach, a sip of water and a 30-minute wait; Foundayo can be taken any time; the injections are once a week.",
  "Price depends on the route more than the format. Compounded injections run $35-$299 a month in our price index (the $35 is a promotional price, read Nov 26, 2026; not FDA-approved); the Wegovy pill at Ro was $149 the first month then $299 plus membership when we read it in August 2026. Reported, not verified by us: Foundayo $149-$349 self-pay, $25 with commercial coverage for either pill, $50 on Medicare's GLP-1 Bridge.",
];

const FAQS: { question: string; answer: string }[] = [
  {
    question: "Do GLP-1 pills or injections lose more weight?",
    answer:
      "Injections have the larger published averages, but no trial has compared a pill with an injection. Zepbound (tirzepatide 15 mg) reached 20.9% at 72 weeks in SURMOUNT-1 and Wegovy (2.4 mg) 14.9% at 68 weeks in STEP 1, against 13.6% at 64 weeks for the Wegovy pill. In detail: the Wegovy pill (25 mg daily) produced 13.6% mean weight loss at 64 weeks in OASIS 4; the Wegovy injection (2.4 mg weekly) produced 14.9% at 68 weeks in STEP 1. These are separate trials with different lengths, so we do not treat the two as equivalent, and the Wegovy label notes that semaglutide blood concentrations are lower and more variable with the tablets. Foundayo produced 11.1% at 72 weeks at 17.2 mg (ATTAIN-1 / label Trial 1). Injectable tirzepatide (Zepbound) produced 20.9% at 72 weeks at 15 mg in SURMOUNT-1, and in the one head-to-head trial, SURMOUNT-5, 20.2% against 13.7% for semaglutide injections (open-label, 751 adults with obesity, funded by Eli Lilly). Trial averages are not individual forecasts.",
  },
  {
    question: "Which is cheaper, GLP-1 pills or injections?",
    answer:
      "At cash prices, compounded injections are cheapest by a wide margin, and they are not FDA-approved: our price index shows $35-$199 a month for compounded semaglutide and $65-$299 for compounded tirzepatide (the $35 and $65 are promotional prices, read Nov 26, 2026). The brand pills sit in the middle: the Wegovy pill was $149 the first month then $299 plus membership at Ro (read August 2026, not re-read), and Foundayo lists $149-$349 a month self-pay (reported). Brand injections bought for cash are the most expensive, from $1,149 a month at the providers we track. With commercial insurance that covers the drug, either pill is reported at $25 a month, and both pills and both injections are in Medicare's $50 GLP-1 Bridge pilot through December 2027.",
  },
  {
    question: "Do GLP-1 pills have fewer side effects than injections?",
    answer:
      "No. They are the same drug class, and the side-effect profile is the same family: mostly gastrointestinal, mostly early, mostly during dose increases. In OASIS 4, 74% of people on the Wegovy pill reported a gastrointestinal adverse event against 42% on placebo; in ATTAIN-1 gastrointestinal events were also the most frequent with Foundayo. The labels for the injections list the same leading effects. How gradually you step up the dose matters more than whether it is a tablet or a pen.",
  },
  {
    question: "Why does the Wegovy pill contain 25 mg when the injection is 2.4 mg?",
    answer:
      "Because semaglutide is a peptide, and peptides are poorly absorbed from the gut. The tablet carries a much larger dose so that enough reaches the bloodstream, and it must be taken on an empty stomach with a small sip of water, followed by a 30-minute wait before food, drink or other medicines; miss the timing and absorption drops. Foundayo is a small molecule rather than a peptide, which is why it can be taken any time of day with no food or water restrictions.",
  },
  {
    question: "Can you switch from injections to pills, or vice versa?",
    answer:
      "Often, under medical supervision. People move between formulations for tolerance, convenience, coverage or availability. There is no do-it-yourself dose conversion between a weekly pen and a daily tablet; the prescribing clinician decides the medication, the starting dose and the titration when you switch. Both routes are long-term treatments: in the STEP 1 extension, people who stopped semaglutide regained about two-thirds of the lost weight within a year.",
  },
  {
    question: "Are the compounded 'pills' and 'drops' some telehealth programs sell the same as the Wegovy pill?",
    answer:
      "No one has shown that. The Wegovy pill and Foundayo are FDA-approved finished drugs with their own trials. Compounded oral semaglutide or tirzepatide, sold as tablets, sublingual drops or troches, is prepared by a licensed 503A pharmacy for an individual prescription. That is a legal, regulated channel, but the products are not FDA-approved, the FDA does not review them for safety, effectiveness or quality before they are marketed, and we found no published trials of their own. Sublingual drops lack robust clinical evidence. They have not been shown to match the approved tablet in absorption, efficacy, purity or safety.",
  },
  {
    question: "Is there a GLP-1 pill approved specifically for weight loss?",
    answer:
      "Yes, two. The FDA approved the Wegovy pill (oral semaglutide 25 mg) in December 2025, the first oral GLP-1 for chronic weight management, and Foundayo (orforglipron, Eli Lilly) on April 1, 2026, the first that can be taken with no food or water restrictions. Rybelsus, a lower-dose oral semaglutide, is approved for type 2 diabetes rather than weight management.",
  },
  {
    question: "Do I need a prescription for either one?",
    answer:
      "Yes. Every GLP-1 on this page, brand or compounded, pill or injection, is prescription-only in the United States. A licensed clinician reviews your health history and decides whether the medication is appropriate; any website offering a GLP-1 without that step is selling something you should not take.",
  },
];

type Section = { heading: string; body: string };

const SECTIONS: Section[] = [
  {
    heading: "What counts as a GLP-1 pill, and what counts as an injection",
    body: `<p>"Pills versus injections" sounds like one comparison. It is really four products in two categories, and the one you are offered online may be none of them, so the first job is to name them.</p>
<h3>The injections: Wegovy and Zepbound</h3>
<p><strong>Wegovy</strong> is semaglutide, approved by the FDA for chronic weight management on ${ext(SRC.wegovyApproval, "June 4, 2021")}. <strong>Zepbound</strong> is tirzepatide, approved on ${ext(SRC.zepboundApproval, "November 8, 2023")}. Both are once-weekly injections under the skin from a pre-filled pen, started at a low dose and stepped up over months. Semaglutide acts on the GLP-1 receptor; tirzepatide acts on two receptors, GLP-1 and GIP, which is the usual explanation for its larger trial result. The same two molecules are also sold as <strong>compounded injections</strong> by state-licensed pharmacies through telehealth providers, at a fraction of the brand price and without FDA approval of the product. That is the route most of the providers on this site use, and most of the "injection" prices quoted online refer to it.</p>
<h3>The pills: the Wegovy pill and Foundayo</h3>
<p><strong>The Wegovy pill</strong> is semaglutide in a 25 mg once-daily tablet, approved in ${ext(SRC.wegovyPillApproval, "December 2025")} as the first oral GLP-1 for chronic weight management. <strong>Foundayo</strong> is orforglipron, a small-molecule GLP-1 receptor agonist from Eli Lilly, approved on ${ext(SRC.foundayoApproval, "April 1, 2026")}. Both are brand-name, prescription-only and FDA-approved; neither is compounded. A third tablet, <strong>Rybelsus</strong>, is oral semaglutide approved for type 2 diabetes, not for weight management. Ozempic and Mounjaro, which are injections, are likewise diabetes drugs; Wegovy and Zepbound are the weight-management products.</p>
<h3>And a category that is neither</h3>
<p>Some telehealth programs sell <strong>compounded oral semaglutide or tirzepatide</strong> as tablets, sublingual drops or troches. These are not the Wegovy pill. They are not FDA-approved, we found no published trial data of their own, and sublingual (under-the-tongue) drops in particular lack robust clinical evidence of absorption or weight loss; the approved tablet needs a specific absorption enhancer, an empty stomach and a 30-minute wait. They belong in this guide only as a warning: if a program's "pill" is compounded, you are buying an unstudied product, not a cheaper Wegovy pill. The rest of this page compares the four approved products, plus the compounded injections, because those are the things with evidence and published prices behind them.</p>`,
  },
  {
    heading: "Results: what the trials actually showed",
    body: `<p>Every serious claim about these drugs traces back to randomized, placebo-controlled trials, each run by the manufacturer on top of lifestyle advice. The five in the table below were separate trials with different lengths and populations, so the honest comparison is "each against its own placebo", not "pill versus shot". Nobody has run a pill against an injection head to head. The one head-to-head trial, ${ext(SRC.surmount5, "SURMOUNT-5")}, compared two injections (see below). All five rows are adults with obesity or overweight and a weight-related condition, without diabetes; figures are mean percent change from baseline.</p>
<table><thead><tr><th>Product</th><th>Trial</th><th>Length</th><th>Mean weight change</th><th>Placebo</th></tr></thead><tbody>
<tr><td>Zepbound (tirzepatide 15 mg weekly injection)</td><td>${ext(SRC.surmount1, "SURMOUNT-1")}, NEJM, July 21, 2022</td><td>72 weeks</td><td><strong>-20.9%</strong></td><td>-3.1%</td></tr>
<tr><td>Zepbound (tirzepatide 5 mg weekly injection)</td><td>SURMOUNT-1</td><td>72 weeks</td><td>-15.0%</td><td>-3.1%</td></tr>
<tr><td>Wegovy (semaglutide 2.4 mg weekly injection)</td><td>${ext(SRC.step1, "STEP 1")}, NEJM, March 18, 2021</td><td>68 weeks</td><td><strong>-14.9%</strong></td><td>-2.4%</td></tr>
<tr><td>Wegovy pill (oral semaglutide 25 mg daily)</td><td>${ext(SRC.oasis4, "OASIS 4")}, NEJM, 2025 (307 adults)</td><td>64 weeks</td><td><strong>-13.6%</strong></td><td>-2.2% (NEJM); -2.4% in the ${ext(SRC.wegovyLabel, "FDA label")}</td></tr>
<tr><td>Foundayo (orforglipron 17.2 mg daily, the top approved strength)</td><td>${ext(SRC.attain1, "ATTAIN-1")}, NEJM, September 2025; figure as presented in the FDA label (rev. 7/2026)</td><td>72 weeks</td><td><strong>-11.1%</strong></td><td>-2.1%</td></tr>
</tbody></table>
<p>The figures above count everyone who was randomized, whether or not they stayed on the drug. Other analyses that count only people who stayed on treatment report higher numbers; we do not quote them here because we could not verify them against the labels or abstracts we read, and they answer a different question from the one most readers have.</p>
<p>The head-to-head: in ${ext(SRC.surmount5, "SURMOUNT-5")} (open-label, 751 adults with obesity and without type 2 diabetes, 72 weeks, maximum tolerated dose, funded by Eli Lilly), tirzepatide 10 or 15 mg produced 20.2% mean weight loss and semaglutide 1.7 or 2.4 mg produced 13.7% (P<0.001), a 6.5-point difference. It compared two weekly injections, not a pill.</p>
<h3>How to read the gap</h3>
<p>Three conclusions survive the caveats. First, <strong>tirzepatide injection has the strongest published average</strong> of any GLP-1, pill or pen, and the only head-to-head trial, SURMOUNT-5, found a 6.5-point advantage over semaglutide injections at the maximum tolerated dose. Second, <strong>the Wegovy pill and the Wegovy injection were never compared directly</strong>: 13.6% at 64 weeks (OASIS 4) and 14.9% at 68 weeks (STEP 1) come from separate trials of different lengths, so we do not call them equivalent, and the Wegovy label itself notes lower and more variable semaglutide blood levels with the tablets. Third, <strong>Foundayo's published number is 11.1% at 72 weeks at 17.2 mg</strong>, from a different trial again, so it should not be ranked against the others on that figure alone.</p>
<p>What the numbers do not say is also worth stating. They are averages measured at the full maintenance dose after a long titration, so they describe the end of the trial, not month two, and some participants lost very little; nothing on an intake form predicts which group you will be in. And every trial included lifestyle counselling that most telehealth programs do not provide. Treat the trial figures as a ceiling that a well-run, fully-dosed course can approach, not a promise for either format. For drugs still in late-stage trials, see <a href="/weight-loss/articles/next-generation-weight-loss-drugs">next-generation weight loss drugs</a>.</p>`,
  },
  {
    heading: "Why a pill needs a bigger dose than a pen",
    body: `<p>The Wegovy injection delivers 2.4 mg of semaglutide once a week. The Wegovy pill contains 25 mg, taken every day, with an absorption enhancer. The ${ext(SRC.wegovyLabel, "Wegovy label")} says the tablets give lower and more variable semaglutide blood concentrations than the injection (the injection's absolute bioavailability is 89%), which is why the dose is different and why the tablet must be taken on an empty stomach with a 30-minute wait. It is also why we do not treat the two products as interchangeable, and why compounded "oral semaglutide" without that formulation is a different and unstudied thing.</p>
<p>Foundayo takes the other path. Orforglipron is not a peptide but a small molecule designed to be absorbed through the gut the way most ordinary tablets are, which is why it can be taken at any time of day with or without food. Its published number (11.1% at 72 weeks at 17.2 mg) comes from a different trial and is smaller than the semaglutide figures, but the trials are separate. The injections sidestep absorption entirely: the drug goes under the skin and into circulation.</p>`,
  },
  {
    heading: "The routine: empty stomach, any time, or once a week",
    body: `<p>For most people this is the difference they will feel every day, and it is where the "pills are more convenient" assumption needs unpacking.</p>
<table><thead><tr><th>Product</th><th>How often</th><th>The rules</th></tr></thead><tbody>
<tr><td>Wegovy pill</td><td>Once a day</td><td>On an empty stomach, with a small sip of water, then a 30-minute wait before food, drink or other medicines. Dose stepped up from 1.5 mg to 25 mg over the first months.</td></tr>
<tr><td>Foundayo</td><td>Once a day</td><td>Any time of day, with or without food or water. Six tablet strengths from 0.8 mg to 17.2 mg, stepped up at least 30 days apart.</td></tr>
<tr><td>Wegovy or Zepbound pen</td><td>Once a week</td><td>A self-injection under the skin from a pre-filled, factory-sealed pen. No daily routine; dose stepped up every few weeks.</td></tr>
<tr><td>Compounded injection</td><td>Once a week</td><td>Drawn from a multi-dose vial into a syringe. You measure the dose in units yourself, which is where the FDA has recorded dosing errors.</td></tr>
</tbody></table>
<p><strong>The Wegovy pill is the most demanding routine on the table.</strong> A 30-minute wait every morning before coffee, breakfast or other medication is manageable for many people and a deal-breaker for some; miss the timing and absorption drops, so the rule is not optional. <strong>Foundayo is the simplest.</strong> No timing, no food rule, no needle: for someone who takes morning medication or does not want a timed routine, that is its main argument. <strong>The weekly pen is a different kind of simple.</strong> Fifty-two small, sealed, pre-measured doses a year and nothing to think about in between; the needle is fine and short, and most people who were anxious about it report that the first injection settles the question. <strong>The compounded vial is the least convenient and the most error-prone</strong>, because the patient measures the dose. The FDA's ${ext(SRC.fdaConcerns, "statement on unapproved GLP-1 drugs")} records adverse-event reports that trace to dosing mistakes with vials, and our guide to <a href="/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule">reading a compounded prescription</a> explains the units.</p>`,
  },
  {
    heading: "Cost: every verified price, by route",
    body: `<p>Format decides far less than route. Two facts organise the tables: the brand products, pill or pen, cost brand prices for cash, and the compounded injections cost a fraction of that because the product is not FDA-approved. The FDA says compounded drugs "should only be used in patients whose medical needs cannot be met by an FDA-approved drug" (${ext(SRC.fdaConcerns, "FDA, content current as of 10/01/2026")}, read Dec 1, 2026). Every compounded figure below is a provider's own published price from our price index, with its read date in the row; the Ro figures were read in August 2026 and not re-read; manufacturer prices are as reported by the dated source linked, which we have not verified ourselves. <strong>What we could not do:</strong> we could not load NovoCare or LillyDirect on Dec 1, 2026, so no pill self-pay price on this page was read by us from the manufacturer.</p>
<h3>Compounded injections, provider by provider (read Nov 11 to Nov 29, 2026)</h3>
<table><thead><tr><th>Provider</th><th>Semaglutide per month (read)</th><th>12 months</th><th>Tirzepatide per month (read)</th><th>12 months</th></tr></thead><tbody>
<tr><td><a href="/weight-loss/reviews/wellmedr">welludr</a> (formerly wellmedr)</td><td>$35 (Nov 26, promotional)</td><td>$420</td><td>$65 (Nov 26, promotional)</td><td>$780</td></tr>
<tr><td><a href="/weight-loss/reviews/embody">embody</a></td><td>$49 (Nov 29, sale price)</td><td>$588</td><td>$99 (Nov 29, sale price)</td><td>$1,188</td></tr>
<tr><td><a href="/weight-loss/reviews/collective">Collective</a></td><td>$59 (Nov 26) plus $199/yr membership</td><td>$907</td><td>$69 (Nov 11) plus $199/yr membership</td><td>$1,027</td></tr>
<tr><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td>from $89 (Nov 26)</td><td>$1,068</td><td>from $149 (Nov 20)</td><td>$1,788</td></tr>
<tr><td><a href="/weight-loss/reviews/eden">Eden</a></td><td>$99 (Nov 26)</td><td>$1,188</td><td>$129 (Nov 26)</td><td>$1,548</td></tr>
</tbody></table>
<p>The 12-month column is the monthly price times 12, plus $199 for Collective's yearly membership (our arithmetic; it assumes the price holds all year, and the promotional prices may not). Medvi lists a plan-level "from $99" (offer said to end December 1, read Nov 26, not re-read) with no per-drug tirzepatide row, so it is left out of the table. Compounded products are not FDA-approved.</p>
<h3>Every route on one table</h3>
<table><thead><tr><th>Route</th><th>Monthly price</th><th>The condition</th></tr></thead><tbody>
<tr><td>Compounded semaglutide injection, not FDA-approved (our index)</td><td><strong>$35-$199</strong> (the $35 is a promotional price, read Nov 26, 2026)</td><td>$35 at <a href="/weight-loss/reviews/wellmedr">welludr</a> (promotional, Nov 26); $49 at <a href="/weight-loss/reviews/embody">embody</a> (sale price, Nov 29); from $89 at <a href="/weight-loss/reviews/altrx">altRx</a> (Nov 26); $99 at Eden (Nov 26); the $199 top of the range is SHED's "from" price</td></tr>
<tr><td>Compounded tirzepatide injection, not FDA-approved (our index)</td><td><strong>$65-$299</strong> (the $65 is a promotional price, read Nov 26, 2026)</td><td>$65 at welludr (promotional, Nov 26); $69 at Collective plus membership (Nov 11); $99 at embody (sale price, Nov 29); $129 at Eden (Nov 26); from $149 at altRx (Nov 20); the $299 top of the range is SHED's "from" price</td></tr>
<tr><td>Wegovy pill at <a href="/weight-loss/reviews/ro">Ro</a> (read August 2026, not re-read)</td><td><strong>$149</strong> first month, then <strong>$299</strong></td><td>Plus Ro's membership: $39 the first month, then $74-$149 a month. The pill is billed separately, so insurance can apply where your plan covers Wegovy</td></tr>
<tr><td>Wegovy pill, NovoCare direct self-pay (reported)</td><td><strong>$149-$299</strong> by dose</td><td>Per ${ext(SRC.noom, "third-party trackers")}: $149 at the starting dose rising to $299 at the 25 mg maintenance dose. Not verified by us</td></tr>
<tr><td>Foundayo, LillyDirect self-pay (reported)</td><td><strong>$149-$349</strong> by dose</td><td>As reported by ${ext(SRC.sciam, "Scientific American")} from Lilly material. No telehealth provider we track has published a Foundayo price we could verify</td></tr>
<tr><td>Either pill with commercial insurance that covers it (reported)</td><td><strong>$25</strong></td><td>Lilly's savings card per its ${ext(SRC.lillyRelease, "April 9, 2026 release")}; Novo Nordisk's offer reported at as low as $25, capped at $100 of savings per 30-day supply. Not available on government plans</td></tr>
<tr><td>Medicare GLP-1 Bridge: both pills, both pens</td><td><strong>$50</strong> flat copay</td><td>CMS pilot, ${ext(SRC.bridge, "July 1, 2026 through December 31, 2027")}; eligibility and approval through your Part D plan. The $50 does not rise with the dose</td></tr>
<tr><td>Brand Zepbound pen, cash (listed in our index, no read date)</td><td><strong>$1,249-$1,599</strong></td><td>$1,249 at altRx, $1,599 at welludr; Ro sells Zepbound KwikPens from $299 the first month, then $399-$449, plus membership</td></tr>
<tr><td>Brand Wegovy pen at Ro (read August 2026, not re-read)</td><td>from <strong>$199</strong> introductory, then <strong>$299-$399</strong></td><td>Plus the same membership; billed separately so insurance can apply</td></tr>
</tbody></table>
<h3>The year-one arithmetic</h3>
<p>Month-one prices mislead in both directions. Put together at Ro's cash prices, a first year on the Wegovy pill comes to roughly $4,300-$5,100: $3,438 of medication plus $853-$1,678 of membership depending on the tier. A year of compounded semaglutide runs from $420 on welludr's $35 promotional price (read Nov 26, 2026) to $1,188 at Eden, and compounded tirzepatide from $780 at welludr to $1,788 at altRx's "from" price (first table above). A year of brand Zepbound at the $1,249 lowest cash price in our index is $14,988. The only routes that undercut compounded are the $25 commercial savings cards and Medicare's $50 pilot, which is why coverage is the first question, not the format. Our <a href="/weight-loss/articles/glp1-true-cost-month-1-vs-year-one">month 1 vs year one</a> guide does this arithmetic for every provider we track, and <a href="/weight-loss/articles/wegovy-pill-price-online">Wegovy pill price online</a> walks the semaglutide pill's routes in full.</p>`,
  },
  {
    heading: "Side effects: same class, same profile",
    body: `<p>A pill is not a gentler GLP-1. All four products act on the same receptor family and share the same side-effect profile: mostly gastrointestinal, mostly in the first weeks, mostly around dose increases. In OASIS 4, gastrointestinal adverse events occurred in 74% of people on the Wegovy pill against 42% on placebo, led by nausea and diarrhoea. In ATTAIN-1, gastrointestinal events were also the most frequent with Foundayo and were typically mild to moderate. The injection labels, summarised on MedlinePlus for ${ext(SRC.medlineSema, "semaglutide")} and ${ext(SRC.medlineTirz, "tirzepatide")}, list the same leading effects: nausea, diarrhoea, vomiting, constipation, abdominal pain and reduced appetite.</p>
<p>The serious warnings are shared too. Every product here carries the class boxed warning about thyroid C-cell tumours observed in rodents and is contraindicated for people with a personal or family history of medullary thyroid carcinoma or Multiple Endocrine Neoplasia syndrome type 2. The Wegovy, Zepbound and Foundayo labels (read Dec 1, 2026) also warn about acute pancreatitis (the labels say to discontinue if suspected); gallbladder disease; acute kidney injury, mostly after vomiting or diarrhea caused dehydration; the drug being "not recommended in patients with severe gastroparesis"; and rare reports of pulmonary aspiration during general anesthesia or deep sedation because the drugs delay gastric emptying, so tell every clinician before surgery or sedation. All may cause fetal harm, and the labels advise discontinuing when pregnancy is recognized; the ${ext(SRC.wegovyLabel, "Wegovy label")} advises discontinuing at least 2 months before a planned pregnancy. Do not start, stop or change a prescription without your prescriber.</p>
<p>Contraceptives: the ${ext(SRC.zepboundLabel, "Zepbound label")} advises people on oral hormonal contraceptives to switch to a non-oral method or add a barrier method for 4 weeks after starting and after each dose increase. The ${ext(SRC.foundayoLabel, "Foundayo label")} gives the same advice for 30 days after starting and after each dose increase, noting that the effect on oral contraceptive absorption has not been evaluated in a clinical trial. We found no such advice in the Wegovy label. Trial safety reporting for the pills is in the abstracts we cite; we have not read the full papers.</p>
<p>What actually changes tolerability is the titration: how low you start and how slowly you step up. A clinician who manages that, and who slows the schedule when side effects persist, matters more than whether the drug is a tablet or a pen. Our <a href="/weight-loss/articles/semaglutide-side-effects-guide">semaglutide side-effects guide</a> covers what helps in the first weeks on either format.</p>`,
  },
  {
    heading: "Insurance and Medicare: where the pills pull ahead",
    body: `<p>This is the one area where the format genuinely changes the answer, because the brand pills launched inside programmes the compounded injections can never join.</p>
<p><strong>Commercial insurance.</strong> If your plan covers the drug for weight management, each manufacturer offers a savings card: Lilly's brings Foundayo to $25 a month, and Novo Nordisk's is reported to bring the Wegovy pill to as low as $25, capped at $100 of savings per 30-day supply. Neither card works on Medicare, Medicaid or other government plans. Coverage itself is the gate; many plans still exclude weight-management GLP-1s or require prior authorisation, and <a href="/weight-loss/articles/glp1-with-insurance">our insurance guide</a> explains how to check your formulary before choosing. Where a plan covers the brand injection instead, the same logic applies to Wegovy and Zepbound pens, and a telehealth prescriber such as Ro can run the prior authorisation and bill the medication as its own line item.</p>
<p><strong>Medicare.</strong> Since July 1, 2026, the Medicare GLP-1 Bridge pilot charges eligible beneficiaries a flat $50 copay a month for the Wegovy pill and injection, the Zepbound KwikPen and Foundayo, through December 31, 2027. The $50 does not rise with the dose, and it applies to both formats equally, so a Medicare patient chooses on routine and results, not price. Medicare never covers compounded GLP-1s. <a href="/weight-loss/articles/glp1-after-65-medicare">GLP-1s after 65</a> covers what to ask your Part D plan.</p>
<p><strong>Paying cash.</strong> Then the compounded injections are the cheapest route by thousands of dollars a year, the brand pills are the cheapest FDA-approved route, and the brand pens are the most expensive option on the page.</p>`,
  },
  {
    heading: "Compounded versions: legal under conditions, not FDA-approved",
    body: `<p>Because most of the "injection" prices in this guide are compounded prices, it is worth being precise about what that means. Compounding is a licensed pharmacist preparing a medication for an individual patient under a prescription, allowed under two federal frameworks described on the FDA's ${ext(SRC.fdaCompounding, "human drug compounding")} page: section 503A, state-licensed pharmacies compounding for a specific patient, which is the route almost every telehealth GLP-1 program uses; and section 503B, registered outsourcing facilities producing larger batches under tighter oversight.</p>
<p>Compounded GLP-1s grew when semaglutide and tirzepatide were on the FDA's shortage list, which allows compounding with fewer restrictions. That window closed: the FDA declared the tirzepatide shortage resolved on December 19, 2024 and the semaglutide shortage on February 21, 2025. What remains legal is a patient-specific prescription where the prescriber documents a clinical need the approved product does not meet. The FDA's own ${ext(SRC.fdaConcerns, "summary of its concerns")} is the thing to read before buying: compounded products are not reviewed for safety, effectiveness or quality before sale; the agency has received adverse-event reports including dosing errors from vials; some products have been found to contain salt forms of semaglutide that are not the approved active ingredient; and products sold without a prescription may be counterfeit.</p>
<p>The FDA says it "does not review compounded drugs for safety, effectiveness or quality before they are marketed" and that compounded drugs "should only be used in patients whose medical needs cannot be met by an FDA-approved drug" (content current as of 10/01/2026, read Dec 1, 2026). FDA-approved Wegovy, Zepbound and Foundayo are the preferred option where one is suitable and available. A compounded injection contains semaglutide or tirzepatide, but it has not been shown to match the approved product in efficacy, absorption, purity or safety; the FDA notes that salt forms such as semaglutide sodium and acetate are different active ingredients. The quality lives in the pharmacy rather than in a brand, and you are trusting the telehealth provider's choice of pharmacy. The providers on this site name theirs, and that is the first thing we check. Note that there is no compounded equivalent of Foundayo at all, and no compounded oral product that has the Wegovy pill's evidence behind it: if you want a pill, the two approved pills are the pills. Our <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name</a> guide and the <a href="/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule">503A vs 503B explainer</a> go deeper.</p>`,
  },
  {
    heading: "Switching, stopping and the long term",
    body: `<p>People move between formats more often than the marketing suggests: a pill to an injection after plateauing, an injection to a pill when insurance changes, a brand pen to a compounded vial when a savings card expires. All of it goes through the prescriber. There is no do-it-yourself conversion between a weekly 2.4 mg pen and a daily 25 mg tablet, or between semaglutide and orforglipron, and a clinician will usually restart a titration rather than jump to the equivalent dose.</p>
<p>Whichever format you choose, it is a maintenance medication in the way blood-pressure medication is. In the STEP 1 extension, participants who stopped semaglutide and the lifestyle program regained about two-thirds of the weight they had lost within a year (Wilding et al., ${ext(SRC.step1ext, "Diabetes, Obesity and Metabolism")}, April 19, 2022). That is the number to budget around, and it is the strongest argument for choosing the route whose year-two price you can sustain rather than the one with the cheapest first month. Our guide to <a href="/weight-loss/articles/stopping-glp1-medication-what-happens">what happens when you stop</a> covers the tapering and maintenance strategies clinicians use.</p>`,
  },
  {
    heading: "Which should you choose? Five readers, five answers",
    body: `<p>There is no universal right answer, but most people fit one of these.</p>
<p><strong>Your insurance covers a GLP-1 for weight management.</strong> Take the covered product. At $25 a month either pill, or a covered pen, beats every cash route on this page, and the gap between the pills is a rounding error at that price. Check the formulary first; it decides more than anything else here.</p>
<p><strong>You are on Medicare.</strong> Ask your Part D plan about the GLP-1 Bridge before pricing anything. At a flat $50 for all four brand products, choose on routine and results: the injection for the larger trial result, Foundayo for the simplest routine.</p>
<p><strong>You are paying cash and the result is what matters most.</strong> The published evidence points to tirzepatide, and the compounded injection is the only affordable way to it: $65 a month at welludr (promotional price, read Nov 26, 2026; $780 over 12 months), $69 plus a $199 yearly membership at Collective (read Nov 11; $1,027), $99 at embody (sale price, read Nov 29; $1,188) or $129 at Eden (read Nov 26; $1,548). Read <a href="/weight-loss/articles/best-tirzepatide-online">best tirzepatide online</a> for every verified price, and go in understanding that it is not an FDA-approved product.</p>
<p><strong>You are paying cash and you will not inject.</strong> The Wegovy pill through Ro is the one verified telehealth route to an approved pill today, at $149 then $299 plus membership; Foundayo's reference price is LillyDirect's reported $149-$349. Between the two, the Wegovy pill had the larger result in its own trial (separate trials, not head to head) and Foundayo has no timing rules; <a href="/weight-loss/articles/foundayo-vs-wegovy-pill">Foundayo vs the Wegovy pill</a> compares them line by line. A compounded "pill" is not a substitute for an approved one.</p>
<p><strong>You are paying cash and price decides.</strong> Compounded semaglutide injection from $35-$99 a month (the $35 is a promotional price, read Nov 26, 2026) is the floor of the whole market, and the needle is a weekly thirty seconds that most people stop noticing by the second month. <a href="/weight-loss/articles/what-100-to-200-a-month-gets-you-glp1">What $100-$200 a month gets you</a> lays out what each price band buys.</p>
<p>Whatever you pick, a licensed clinician decides on your history, not on a table, and can decline to prescribe any of them. How we collect prices and score providers is explained on <a href="/weight-loss/how-we-rank">how we rank</a>.</p>`,
  },
  {
    heading: "How to get either one online",
    body: `<p>The process is the same for a pill or an injection, and it is the only legal process: an online intake covering your weight, health history, medications and goals; a review by a licensed clinician, by questionnaire, message or video; a prescription if appropriate, filled either by the provider's partner pharmacy and shipped to you, or sent to a pharmacy of your choice where insurance applies; and follow-up as the dose steps up. For the brand pill, <a href="/weight-loss/reviews/ro">Ro</a> is the provider we have verified. For compounded injections, the providers ranked on our <a href="/weight-loss">weight-loss comparison</a> all run that review before prescribing, and the <a href="/weight-loss/articles/glp1-weight-loss-online-complete-guide">complete guide to GLP-1 weight loss online</a> walks every step from intake to first dose, including what to check about the pharmacy, the refund terms if you are not approved, and the questions to ask before prepaying. Every approved option, with loss per month and cost, is compared in <a href="/weight-loss/articles/glp1-weight-loss-medications-guide">GLP-1 weight loss medications compared</a>.</p>
<p><em>This guide is general information, not medical advice. GLP-1 medications require evaluation and supervision by a licensed healthcare provider, who decides whether any of them is appropriate for you.</em></p>`,
  },
];

export default async function Glp1PillsVsInjectionsPage() {
  const config = await getConfig("weight-loss");
  const wordCount = SECTIONS.reduce((n, s) => n + s.body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length, 0);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: ["https://www.treatmentshub.com/og-default.png"],
    headline: "GLP-1 Pills vs Injections: Injections Lead on Results (2026)",
    description: metadata.description,
    datePublished: PAGE_PUBLISHED,
    dateModified: PAGE_UPDATED,
    wordCount,
    ...pageReviewSchema("/weight-loss/glp1-pills-vs-injections"),
    author: { "@type": "Organization", name: "Treatments Hub Research Team", url: "https://www.treatmentshub.com" },
    publisher: { "@type": "Organization", name: "Treatments Hub", url: "https://www.treatmentshub.com", logo: { "@type": "ImageObject", url: "https://www.treatmentshub.com/treatmentshub.png" } },
    mainEntityOfPage: CANONICAL,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.treatmentshub.com/weight-loss" },
      { "@type": "ListItem", position: 2, name: "Articles", item: "https://www.treatmentshub.com/weight-loss/articles" },
      { "@type": "ListItem", position: 3, name: "GLP-1 Pills vs Injections", item: CANONICAL },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="min-h-screen bg-gray-50">
        {/* Hero band - the article masthead: light-blue band, the vertical's
            hero image on the right on desktop, category + read time, H1, dek,
            date and the medical review line. Same layout and widths as
            src/components/pages/article-page.tsx. */}
        <div className="relative w-full overflow-hidden" style={{ backgroundColor: HERO_COLOR }}>
          {config.hero?.backgroundImageUrl && (
            <div className="absolute right-[380px] top-1/2 hidden h-[270px] w-[50%] -translate-y-1/2 sm:block lg:h-[300px]">
              <Image
                src={config.hero.backgroundImageUrl}
                alt={config.hero.imageAlt || ""}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 640px) 50vw, 1px"
                className="object-contain object-right"
              />
            </div>
          )}
          <div className="relative z-10 mx-auto max-w-[1100px] px-4 pt-4 pb-5 sm:px-6 sm:py-10">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/weight-loss" },
                { label: "Articles", href: "/weight-loss/articles" },
                { label: "GLP-1 Pills vs Injections" },
              ]}
            />
            <div className="mb-2 flex items-center gap-3">
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">Guide</span>
              <span className="flex items-center gap-1 text-[12px] text-gray-400">
                <Clock className="h-3 w-3" strokeWidth={1.5} />
                {READ_TIME}
              </span>
            </div>
            <h1 className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em] text-[#191919] sm:max-w-[640px] sm:text-[32px] sm:leading-tight sm:tracking-normal">
              GLP-1 Pills vs Injections (2026): Results, Cost and Routine
            </h1>
            <AffiliateNote className="mt-3" />
            <p className="mt-2 max-w-[640px] text-[14px] leading-[1.45] text-gray-600 sm:text-[16px] sm:leading-[1.55]">
              Injections have the larger published averages (Zepbound 20.9% at 72 weeks, Wegovy 14.9% at
              68 weeks) than the Wegovy pill (13.6% at 64 weeks), in separate trials and not head to head.
              Prices below were read Nov 11 to Nov 29, 2026.
            </p>
            <p className="mt-2 text-[12px] text-gray-400">Updated {fmt(PAGE_UPDATED)}</p>
            <MedicalReviewBar path="/weight-loss/glp1-pills-vs-injections" className="mt-3 max-w-[760px]" />
          </div>
        </div>

        {/* Body - the article container */}
        <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6">
          {/* Quick answer (featured-snippet target), in the article's neutral
              box rather than a "winner" verdict: this is a guide, not a battle. */}
          <div className="article-body mb-8 text-[16px] leading-[1.75] text-gray-800">
            <div className="qa">
              <strong>The quick answer</strong>
              {QUICK_ANSWER}
              <span className="mt-2 block text-[14px] text-gray-700">{QUICK_ANSWER_DETAIL}</span>
              <span className="mt-2 block text-[13px] text-gray-500">
                Trial figures are the published treatment-policy results linked below. Compounded prices are
                read on each provider&rsquo;s site, with the read date in each row (Nov 11 to Nov 29, 2026);
                Ro&rsquo;s brand-product prices were read in August 2026 and not re-read; manufacturer prices are
                as reported by dated sources and not verified by us. How we rank and score providers:{" "}
                <Link href="/weight-loss/how-we-rank" className="underline">how we rank</Link>.
              </span>
            </div>
          </div>

          <div className="mb-8 rounded-xl border border-[#0C4B75]/15 bg-[#F4F8FB] p-5 sm:p-6">
            <p className="mb-3 text-[12px] font-bold uppercase tracking-wider text-[#0C4B75]">Key takeaways</p>
            <ul className="space-y-2">
              {KEY_TAKEAWAYS.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-gray-800">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Table of contents" className="mb-8 rounded-xl border border-gray-200 bg-white p-5">
            <p className="mb-3 text-[12px] font-bold uppercase tracking-wider text-gray-400">In this article</p>
            <ol className="space-y-1.5">
              {SECTIONS.map((s, i) => (
                <li key={s.heading} className="flex gap-2 text-[14px] leading-snug">
                  <span className="shrink-0 font-semibold text-gray-400">{i + 1}.</span>
                  <a href={`#${slugify(s.heading)}`} className="text-[#0C4B75] hover:underline">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="space-y-8">
            {SECTIONS.map((section, i) => (
              <div key={section.heading}>
                <section id={slugify(section.heading)}>
                  <h2 className="mb-3 text-[20px] font-bold text-[#191919] scroll-mt-24">{section.heading}</h2>
                  <div
                    className="article-body text-[16px] leading-[1.75] text-gray-800 [&_a]:text-[#0C4B75] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-[#093d61]"
                    dangerouslySetInnerHTML={{ __html: enhanceArticleHtml(section.body) }}
                  />
                </section>
                {/* The two picks sit after the trial results, high on the page
                    (operator request, Oct 31, 2026): embody and Eden, in that
                    order, on this page only. */}
                {i === 1 && (
                  <div className="mt-8">
                    <TopTwoPicks config={config} linkPrefix="/weight-loss" providerIds={["embody", "eden"]} />
                  </div>
                )}
              </div>
            ))}
          </article>

          {/* FAQ */}
          <section className="mt-12 mb-12">
            <h2 className="mb-6 text-[24px] font-bold text-[#191919]">GLP-1 pills vs injections: FAQ</h2>
            <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              {FAQS.map((f) => (
                <div key={f.question} className="p-6">
                  <h3 className="mb-2 text-[16px] font-bold text-[#191919]">{f.question}</h3>
                  <p className="text-[16px] leading-[1.7] sm:text-[14px] text-gray-600">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-[24px] font-bold text-[#191919]">Compare providers</h2>
            <p className="mb-6 text-[16px] leading-[1.75] text-gray-800">
              Whether you lean toward a pill or an injection, the licensed telehealth providers we track are
              compared on verified pricing, medical support and value.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/weight-loss"
                className="inline-flex h-[46px] items-center justify-center rounded-lg bg-[#0C4B75] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#093d61]"
              >
                Compare top providers
              </Link>
              <Link
                href="/weight-loss/weight-loss-pills"
                className="inline-flex h-[46px] items-center justify-center rounded-lg border border-gray-200 bg-white px-6 text-[14px] font-semibold text-[#191919] transition-colors hover:bg-gray-50"
              >
                Weight loss pills guide
              </Link>
            </div>
          </section>

          <GuideCluster currentSlug="glp1-pills-vs-injections" />

          <MedicalSources vertical="weight-loss" />

          {/* Sources + disclaimer */}
          <section className="mt-10">
            <p className="mb-3 text-[13px] leading-relaxed text-gray-400">
              Sources: trial results as published in the New England Journal of Medicine - STEP 1 (March 18,
              2021), SURMOUNT-1 (July 21, 2022), and OASIS 4 and ATTAIN-1 (September 2025, summarised by the
              American College of Cardiology on September 24, 2025) - and the STEP 1 extension in Diabetes,
              Obesity and Metabolism (April 19, 2022), each linked where cited. FDA approvals: Wegovy (June 4,
              2021), Zepbound (November 8, 2023), the Wegovy pill (December 2025) and Foundayo (April 1,
              2026). Prices: the providers&rsquo; own published figures from our price index, read Nov 11 to Nov 29, 2026
              (dates per row), and August 2026 for Ro&rsquo;s brand products (not re-read); Foundayo and NovoCare prices and savings
              cards as reported by Scientific American, Lilly&rsquo;s April 9, 2026 release and third-party
              trackers, not verified by us. Weight-loss figures are trial averages; individual results vary.
              Brand names are trademarks of their manufacturers.
            </p>
            <p className="text-[13px] leading-relaxed text-gray-400">
              treatmentshub.com is not a medical provider and does not prescribe medications. This page is
              for educational and comparison purposes only and is not medical advice. GLP-1 medications
              require evaluation and supervision by a licensed healthcare provider.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
