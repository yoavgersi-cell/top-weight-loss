import type { Article } from "./articles";

// ───── Semaglutide and tirzepatide side effects: rates from the FDA labels (Nov 28, 2026) ─────
// Rebuild of the existing /weight-loss/articles/semaglutide-side-effects-guide
// (same slug, same publishedAt). Every clinical figure is numbered and links
// to the document it came from; the list at the end gives the label revision
// or document date and the read date (all Nov 28, 2026). Rate tables are the
// labels' own pooled-trial tables (percent of patients, drug vs placebo); a
// blank cell means the reaction is not in that label's table, not zero.
// Trial papers were read as abstracts only and are described that way.
// Removed from the previous version because no primary source backs them:
// week-by-week timing ("improve by weeks four to six"), staying upright for
// 30 minutes, ginger, peppermint, crackers, fiber supplements, and the claim
// that tirzepatide has higher rates "in head-to-head comparisons".

const ext = (href: string, text: string) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

const DM = "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=";
const DAF = "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=";
const PM = "https://pubmed.ncbi.nlm.nih.gov/";

type Ref = { text: string; url: string; note: string };
const REFS: Record<string, Ref> = {
  wegovy: {
    text: "Wegovy (semaglutide) injection and tablets, prescribing information and Medication Guide, Novo Nordisk",
    url: `${DM}ee06186f-2aa3-4990-a760-757579d8f77b`,
    note: "Label effective Jun 18, 2026 (version 19).",
  },
  qsymia: {
    text: "Qsymia (phentermine and topiramate extended-release) capsules, prescribing information, Vivus",
    url: `${DM}40dd5602-53da-45ac-bb4b-15789aba40f9`,
    note: "Label revised 03/2026 (effective Apr 22, 2026); read Dec 1, 2026.",
  },
  zepbound: {
    text: "Zepbound (tirzepatide) injection, prescribing information and Medication Guide, Eli Lilly",
    url: `${DM}487cd7e7-434c-4925-99fa-aa80b1cc776b`,
    note: "Label effective Nov 16, 2026 (version 42).",
  },
  fdaSuicide: {
    text: "FDA Drug Safety Communication, Jan 13, 2026: FDA Requests Removal of Suicidal Behavior and Ideation Warning from GLP-1 RA Medications",
    url: "https://www.fda.gov/drugs/drug-safety-and-availability/fda-requests-removal-suicidal-behavior-and-ideation-warning-glucagon-peptide-1-receptor-agonist-glp",
    note: "Page content current Apr 3, 2026.",
  },
  fdaConcerns: {
    text: "FDA, FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss",
    url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss",
    note: "Content current Oct 1, 2026.",
  },
  step1: {
    text: "STEP 1, Once-Weekly Semaglutide in Adults with Overweight or Obesity (abstract), PubMed PMID 33567185",
    url: `${PM}33567185/`,
    note: "Abstract only; publication date not captured.",
  },
  surmount1: {
    text: "SURMOUNT-1, Tirzepatide Once Weekly for the Treatment of Obesity (abstract), PubMed PMID 35658024",
    url: `${PM}35658024/`,
    note: "Abstract only; publication date not captured.",
  },
  surmount5: {
    text: "SURMOUNT-5, Tirzepatide as Compared with Semaglutide for the Treatment of Obesity (abstract), PubMed PMID 40353578",
    url: `${PM}40353578/`,
    note: "Abstract only; publication date not captured.",
  },
  stepUp: {
    text: "STEP UP, semaglutide 7.2 mg trial (abstract), PubMed PMID 40961952",
    url: `${PM}40961952/`,
    note: "Abstract only; publication date not captured.",
  },
  oasis4: {
    text: "OASIS 4, Oral Semaglutide at a Dose of 25 mg in Adults with Overweight or Obesity (abstract), PubMed PMID 40934115",
    url: `${PM}40934115/`,
    note: "Abstract only; publication date not captured.",
  },
  attain1: {
    text: "ATTAIN-1, Orforglipron, an Oral Small-Molecule GLP-1 Receptor Agonist for Obesity Treatment (abstract), PubMed PMID 40960239",
    url: `${PM}40960239/`,
    note: "Abstract only; publication date not captured.",
  },
  gallbladderMeta: {
    text: "Glucagon-Like Peptide-1 Receptor Agonists and Gastrointestinal Adverse Events: A Systematic Review and Meta-Analysis (abstract), PubMed PMID 40499738",
    url: `${PM}40499738/`,
    note: "Abstract only; publication date not captured.",
  },
  foundayo: {
    text: "Foundayo (orforglipron) tablets, prescribing information, Eli Lilly",
    url: `${DM}8ac446c5-feba-474f-a103-23facb9b5c62`,
    note: "Label effective Jul 29, 2026 (version 10).",
  },
  drugsFdaTablet: {
    text: "Drugs@FDA, NDA 218316, Wegovy tablets",
    url: `${DAF}218316`,
    note: "Original approval Dec 22, 2025 (ORIG-1).",
  },
  fdaFoundayoRelease: {
    text: "FDA press release, FDA Approves First New Molecular Entity Under National Priority Voucher Program",
    url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-molecular-entity-under-national-priority-voucher-program",
    note: "Apr 1, 2026.",
  },
  saxenda: {
    text: "Saxenda (liraglutide) injection, prescribing information, Novo Nordisk",
    url: `${DM}3946d389-0926-4f77-a708-0acb8153b143`,
    note: "Label effective Feb 25, 2026 (version 22).",
  },
  ozempic: {
    text: "Ozempic (semaglutide) injection, prescribing information, Novo Nordisk",
    url: `${DM}adec4fd2-6858-4c99-91d4-531f5f2a2d79`,
    note: "Label effective Jun 1, 2026 (version 20).",
  },
  mounjaro: {
    text: "Mounjaro (tirzepatide) injection, prescribing information, Eli Lilly",
    url: `${DM}d2d7da5d-ad07-4228-955f-cf7e355c8cc0`,
    note: "Label effective Nov 16, 2026 (version 41).",
  },
  fdaDosing: {
    text: "FDA, FDA alerts health care providers, compounders and patients of dosing errors associated with compounded injectable semaglutide products",
    url: "https://www.fda.gov/drugs/human-drug-compounding/fda-alerts-health-care-providers-compounders-and-patients-dosing-errors-associated-compounded",
    note: "Content current Jul 26, 2024 (an older page; its list of approved semaglutide products predates Wegovy tablets).",
  },
  fdaShortage: {
    text: "FDA, FDA clarifies policies for compounders as national GLP-1 supply begins to stabilize",
    url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fda-clarifies-policies-compounders-national-glp-1-supply-begins-stabilize",
    note: "Page current Apr 1, 2026.",
  },
  guideline: {
    text: "2026 AHA/ACC/ADA/ASN Guideline for Cardiovascular-Kidney-Metabolic Syndrome, J Am Coll Cardiol 2026 Jun 9;87(22 Suppl):e1889-e2007 (Table 19), PMC13399222",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13399222/",
    note: "Published Jun 9, 2026. Only the quoted fragments of Table 19 are reproduced here.",
  },
  niddk: {
    text: "NIDDK, Prescription Medications to Treat Overweight & Obesity",
    url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity",
    note: "Last reviewed June 2024 (predates Wegovy tablets and Foundayo).",
  },
  medlineplus: {
    text: "MedlinePlus, Semaglutide Injection",
    url: "https://medlineplus.gov/druginfo/meds/a618008.html",
    note: "Last revised May 15, 2026.",
  },
};

// References are numbered in the order they first appear on the page, so the
// list at the end always matches the markers in the text.
const order: string[] = [];
const num = (k: string): number => {
  if (!REFS[k]) throw new Error(`unknown reference ${k}`);
  let i = order.indexOf(k);
  if (i < 0) {
    order.push(k);
    i = order.length - 1;
  }
  return i + 1;
};
// Linked markers for body HTML: [1][2]
const c = (...keys: string[]) =>
  keys.map((k) => `<a href="#ref-${num(k)}">[${num(k)}]</a>`).join("");
// Plain markers for fields that render as text (key takeaways): [1][2]
const t = (...keys: string[]) => keys.map((k) => `[${num(k)}]`).join("");

export const semaglutideSideEffectsGuideArticle: Article = {
  slug: "semaglutide-side-effects-guide",
  image: "/article-images/articleimage6.webp",
  imageAlt:
    "Woman sitting thoughtfully at a kitchen table with a laptop, notebook and coffee, reflecting on how to manage semaglutide side effects",
  title: "Semaglutide & Tirzepatide Side Effects: FDA Label Rates",
  description:
    "Wegovy and Zepbound side-effect rates against placebo from the FDA labels, plus warnings, the pills, compounded risks and when to call a doctor.",
  category: "Guide",
  readTime: "18 min read",
  publishedAt: "2026-06-15",
  updatedAt: "2026-11-28",
  heroColor: "#F0FAF5",
  author: "Treatments Hub Research Team",
  keyTakeaways: [
    `In the Wegovy label's pooled trials (up to 68 weeks), 44% of adults on 2.4 mg had nausea vs 16% on placebo. In the Zepbound label's pool (up to 72 weeks), 25% to 29% on 5 to 15 mg did, vs 8% on placebo. These are different trials, not a head-to-head. ${t("wegovy", "zepbound")}`,
    `A minority stopped because of side effects, more often than on placebo: 6.8% vs 3.2% on Wegovy 2.4 mg, and 4.8% to 6.7% vs 3.4% on Zepbound. ${t("wegovy", "zepbound")}`,
    `On Jan 13, 2026 the FDA said its review found no increased risk of suicidal behavior or ideation with GLP-1 medicines and asked to remove that wording from the Saxenda, Wegovy and Zepbound labels. ${t("fdaSuicide")}`,
    `Compounded semaglutide and tirzepatide are not FDA-approved. As of May 31, 2026 the FDA had 990 adverse event reports for compounded semaglutide and more than 730 for compounded tirzepatide. Those are report counts, not rates. ${t("fdaConcerns")}`,
  ],
  sections: [
    {
      heading: "What are the most common semaglutide and tirzepatide side effects?",
      body: `<div class="qa"><strong>The short answer</strong>Stomach and bowel effects are the most common. In the Wegovy label's pooled trials, 44% of adults on 2.4 mg had nausea vs 16% on placebo ${c("wegovy")}. In the Zepbound label's pool, 25% to 29% did on 5 to 15 mg vs 8% on placebo ${c("zepbound")}. Pancreatitis, gallbladder disease and dehydration-related kidney injury are rarer but are on both labels.</div>
<p>This page puts the FDA labels' own numbers side by side with their placebo groups, then covers the serious warnings, the pills, compounded products and the point at which to call a doctor. Every figure carries a numbered reference to the document it came from. The labels were read on Nov 28, 2026: Wegovy (effective Jun 18, 2026), Zepbound (Nov 16, 2026) and Foundayo (Jul 29, 2026).</p>
<p>For why these drugs affect digestion at all, see <a href="/weight-loss/articles/how-glp1-medications-work">how GLP-1 medications work</a>. Nothing on this page is medical advice. A prescriber who knows your history decides the dose and what to do about side effects.</p>`,
    },
    {
      heading: "How common are side effects on Wegovy and Zepbound?",
      body: `<p>The two tables give the percent of adults with each reaction, on the drug and on placebo. Wegovy figures are the label's pool of three trials of the 2.4 mg injection (2,116 on the drug, 1,261 on placebo, up to 68 weeks, including STEP 1). Zepbound figures are the label's pool of SURMOUNT-1 and SURMOUNT-2 (630, 948 and 941 people on 5, 10 and 15 mg, 958 on placebo, up to 72 weeks; about 25% had type 2 diabetes). Each label lists reactions in at least 2% of people on the drug and more common than on placebo ${c("wegovy", "zepbound")}.</p>
<p><strong>Wegovy 2.4 mg injection, adults, pooled trials, up to 68 weeks</strong></p>
<table>
<thead><tr><th>Reaction (% of patients)</th><th>Wegovy 2.4 mg</th><th>Placebo</th></tr></thead>
<tbody>
<tr><td>Nausea</td><td>44</td><td>16</td></tr>
<tr><td>Diarrhea</td><td>30</td><td>16</td></tr>
<tr><td>Vomiting</td><td>24</td><td>6</td></tr>
<tr><td>Constipation</td><td>24</td><td>11</td></tr>
<tr><td>Abdominal pain</td><td>20</td><td>10</td></tr>
<tr><td>Headache</td><td>14</td><td>10</td></tr>
<tr><td>Fatigue</td><td>11</td><td>5</td></tr>
<tr><td>Dyspepsia (indigestion)</td><td>9</td><td>3</td></tr>
<tr><td>Dizziness</td><td>8</td><td>4</td></tr>
<tr><td>Abdominal distension</td><td>7</td><td>5</td></tr>
<tr><td>Eructation (belching)</td><td>7</td><td>&lt;1</td></tr>
<tr><td>Flatulence</td><td>6</td><td>4</td></tr>
<tr><td>Gastroesophageal reflux disease</td><td>5</td><td>3</td></tr>
<tr><td>Hair loss</td><td>3</td><td>1</td></tr>
<tr><td>Dysesthesia (abnormal skin sensation)</td><td>2</td><td>1</td></tr>
<tr><td>Gastroenteritis</td><td>6</td><td>4</td></tr>
<tr><td>Gastritis</td><td>4</td><td>1</td></tr>
<tr><td>Viral gastroenteritis</td><td>4</td><td>3</td></tr>
<tr><td>Injection site reactions (from the label's text, not its table)</td><td>1.4</td><td>1</td></tr>
</tbody>
</table>
<p>Source: Wegovy label, Table 3 and text ${c("wegovy")}.</p>
<p><strong>Zepbound injection, adults, SURMOUNT-1 and SURMOUNT-2 pool, up to 72 weeks</strong></p>
<table>
<thead><tr><th>Reaction (% of patients)</th><th>Placebo</th><th>Zepbound 5 mg</th><th>10 mg</th><th>15 mg</th></tr></thead>
<tbody>
<tr><td>Nausea</td><td>8</td><td>25</td><td>29</td><td>28</td></tr>
<tr><td>Diarrhea</td><td>8</td><td>19</td><td>21</td><td>23</td></tr>
<tr><td>Vomiting</td><td>2</td><td>8</td><td>11</td><td>13</td></tr>
<tr><td>Constipation</td><td>5</td><td>17</td><td>14</td><td>11</td></tr>
<tr><td>Abdominal pain</td><td>5</td><td>9</td><td>9</td><td>10</td></tr>
<tr><td>Dyspepsia (indigestion)</td><td>4</td><td>9</td><td>9</td><td>10</td></tr>
<tr><td>Injection site reactions</td><td>2</td><td>6</td><td>8</td><td>8</td></tr>
<tr><td>Fatigue</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
<tr><td>Hypersensitivity reactions</td><td>3</td><td>5</td><td>5</td><td>5</td></tr>
<tr><td>Eructation (belching)</td><td>1</td><td>4</td><td>5</td><td>5</td></tr>
<tr><td>Hair loss</td><td>1</td><td>5</td><td>4</td><td>5</td></tr>
<tr><td>Gastroesophageal reflux disease</td><td>2</td><td>4</td><td>4</td><td>5</td></tr>
<tr><td>Flatulence</td><td>2</td><td>3</td><td>3</td><td>4</td></tr>
<tr><td>Abdominal distension</td><td>2</td><td>3</td><td>3</td><td>4</td></tr>
<tr><td>Dizziness</td><td>2</td><td>4</td><td>5</td><td>4</td></tr>
<tr><td>Hypotension</td><td>0</td><td>1</td><td>1</td><td>2</td></tr>
<tr><td>Headache (not in this label's table)</td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>
<p>Source: Zepbound label, Table 1 ${c("zepbound")}. A blank cell means the reaction is not in that label's table. Blank does not mean zero.</p>
<p><strong>These two tables are not a head-to-head comparison.</strong> They come from different trials, run by different companies, for different lengths of time and in different groups of people. The labels say it themselves: adverse reaction rates from one drug's trials "cannot be directly compared to rates in the clinical trials of another drug and may not reflect the rates observed in practice" ${c("wegovy", "zepbound")}. Read each product against its own placebo column. That gap shows how much more often the reaction happened on the drug in that pool.</p>
<p>Two patterns are visible inside the Zepbound pool. Nausea does not rise steadily with dose (25, 29, 28). Vomiting (8, 11, 13) and diarrhea (19, 21, 23) do rise across the three doses, while constipation goes the other way (17, 14, 11) ${c("zepbound")}. One small mismatch inside the Wegovy label: its Table 3 gives vomiting as 24%, while a paragraph in the same label says 25%. We use the table ${c("wegovy")}.</p>
<p>The only trial that put the two drugs head to head, SURMOUNT-5, is open-label, enrolled 751 adults with obesity and without type 2 diabetes, and ran 72 weeks. Its abstract says only that the most common adverse events in both groups were gastrointestinal, mostly mild to moderate and mainly during dose escalation. It gives no per-reaction percentages, and we could not open the full text ${c("surmount5")}.</p>`,
    },
    {
      heading: "How many people stop treatment because of side effects?",
      body: `<p>Most people who start do not stop for this reason, but more stop on the drug than on placebo. The figures below are from the labels' pooled trials, drug vs placebo. "Any GI reaction" means any gastrointestinal adverse reaction, not only the ones in the table above.</p>
<table>
<thead><tr><th>Product, trial pool and length</th><th>Stopped because of side effects</th><th>Stopped because of GI effects</th><th>Severe GI reactions</th><th>Any GI reaction</th></tr></thead>
<tbody>
<tr><td>Wegovy injection 2.4 mg (3 trials, 68 weeks)</td><td>6.8% vs 3.2%</td><td>4.3% vs 0.7%</td><td>4.1% vs 0.9%</td><td>73% vs 47%</td></tr>
<tr><td>Zepbound 5 / 10 / 15 mg (SURMOUNT-1 and -2, 72 weeks)</td><td>4.8% / 6.3% / 6.7% vs 3.4%</td><td>1.9% / 3.3% / 4.3% vs 0.5%</td><td>1.7% / 2.5% / 3.1% vs 1%</td><td>56% / 56% / 56% vs 30%</td></tr>
<tr><td>Wegovy tablets 25 mg (one trial, 64 weeks)</td><td>6.9% vs 5.9%</td><td>3.4% vs 2%</td><td>2% vs 0%</td><td></td></tr>
<tr><td>Foundayo 5.5 / 9 / 17.2 mg (2 trials, 72 weeks)</td><td>6% / 9% / 10% vs 3%</td><td>3% / 6% / 6% vs 0.7%</td><td>about 3% vs 1%</td><td>60% / 68% / 69% vs 37%</td></tr>
</tbody>
</table>
<p>Sources: Wegovy and Wegovy tablets ${c("wegovy")}, Zepbound ${c("zepbound")}, Foundayo ${c("foundayo")}. The Wegovy tablet label does not state an any-GI figure, so that cell is blank. Again, these are different trials and not a ranking of the drugs.</p>
<p>The trial abstracts tell the same story. In STEP 1 (1,961 adults without diabetes, 68 weeks), more people on semaglutide than on placebo stopped because of GI events, 59 (4.5%) vs 5 (0.8%), and the abstract calls nausea and diarrhea "typically transient and mild-to-moderate in severity" ${c("step1")}. In SURMOUNT-1 (2,539 adults, 72 weeks), the abstract reports that adverse events led to stopping in 4.3%, 7.1% and 6.2% of people on 5, 10 and 15 mg, and in 2.6% on placebo ${c("surmount1")}. Those differ from the label's pool (4.8%, 6.3%, 6.7% vs 3.4%), which combines SURMOUNT-1 with SURMOUNT-2, a trial in people with type 2 diabetes, so the two groups of people are not the same ${c("zepbound")}.</p>
<p>The Wegovy label also reports a 7.2 mg dose in two 72-week studies: 5% stopped for adverse reactions on 7.2 mg, 5% on 2.4 mg and 2% on placebo ${c("wegovy")}. In the STEP UP abstract, GI adverse events were reported by 70.8% on 7.2 mg, 61.2% on 2.4 mg and 42.8% on placebo, and dysesthesia by 22.9%, 6.0% and 0.5% ${c("stepUp")}.</p>`,
    },
    {
      heading: "When do GLP-1 side effects happen?",
      body: `<p>The labels tie the stomach and bowel effects to dose escalation. Wegovy: the reactions "were most frequently reported during dosage escalation" ${c("wegovy")}. Zepbound: "the majority of nausea, vomiting, and/or diarrhea events occurred during dose escalation and decreased over time," and most people who stopped for side effects did so "during the first few months of treatment" ${c("zepbound")}. Foundayo: the incidence of nausea, vomiting and diarrhea "was higher during the FOUNDAYO dosage escalation period and decreased over time" ${c("foundayo")}.</p>
<p>That is why every label raises the dose in steps:</p>
<table>
<thead><tr><th>Product</th><th>How the label steps the dose up</th></tr></thead>
<tbody>
<tr><td>Wegovy injection</td><td>0.25, 0.5, 1 and 1.7 mg, four weeks on each (16 weeks), then the maintenance dose from week 17 ${c("wegovy")}</td></tr>
<tr><td>Wegovy tablets</td><td>1.5 mg days 1 to 30, 4 mg days 31 to 60, 9 mg days 61 to 90, then 25 mg from day 91 ${c("wegovy")}</td></tr>
<tr><td>Zepbound</td><td>Increased in 2.5 mg steps, each after at least 4 weeks on the current dose ${c("zepbound")}</td></tr>
<tr><td>Foundayo</td><td>Starts at 0.8 mg, then 2.5 mg, then 5.5 mg, each after at least 30 days on the current dose; higher steps up to 17.2 mg ${c("foundayo")}</td></tr>
</tbody>
</table>
<p>What the labels tell prescribers to do when a dose is not tolerated: Wegovy, "consider delaying dosage escalation for 4 weeks," and if two or more consecutive injections are missed, restart escalation at a lower dose to reduce the risk of GI reactions ${c("wegovy")}. Zepbound, "consider a lower maintenance dosage" ${c("zepbound")}. These are prescriber decisions. Do not change a dose on your own.</p>
<p>What we left out: how many weeks the effects last, and what share of people see nausea go away. No primary source we read gives either number, so this page gives none. A 2026 AHA/ACC/ADA/ASN guideline table says many GI effects "will improve over time with consistent dosing, but patient tolerance is highly variable" ${c("guideline")}. NIDDK puts it as: "Most side effects are mild and most often improve if you continue to take the medication. Rarely, serious side effects can occur" ${c("niddk")}. For what the first weeks can look like, see our <a href="/weight-loss/articles/first-month-weight-loss-medication">first month on weight loss medication</a> guide.</p>`,
    },
    {
      heading: "Which serious side effects do the labels warn about?",
      body: `<p>Wegovy and Zepbound share most of their warnings. The table shows what each label says and the trial numbers it gives, drug vs placebo. Several numbers come from people with type 2 diabetes, as marked. Different trials, so again no ranking.</p>
<table>
<thead><tr><th>Warning</th><th>Wegovy label ${c("wegovy")}</th><th>Zepbound label ${c("zepbound")}</th></tr></thead>
<tbody>
<tr><td>Boxed warning: thyroid C-cell tumors</td><td>In rodents semaglutide causes thyroid C-cell tumors. It is unknown whether Wegovy causes them, including medullary thyroid carcinoma (MTC), in humans. Not for anyone with a personal or family history of MTC or MEN 2.</td><td>The same structure, for tirzepatide in rats. Same contraindication.</td></tr>
<tr><td>Acute pancreatitis</td><td>If suspected, stop Wegovy and start appropriate management. In trials, 4 people (0.2 cases per 100 patient-years) vs 1 on placebo (under 0.1).</td><td>In trials, 0.2% vs 0.2% (0.14 vs 0.15 per 100 patient-years).</td></tr>
<tr><td>Gallbladder disease</td><td>Cholelithiasis (gallstones) 1.6% vs 0.7%, cholecystitis 0.6% vs 0.2%. The label says acute gallbladder disease was greater on Wegovy "even after accounting for the degree of weight loss." Tablets: cholelithiasis 2.5% vs 1%.</td><td>Cholelithiasis 1.1% vs 1%, cholecystitis 0.7% vs 0.2%, cholecystectomy 0.2% vs none.</td></tr>
<tr><td>Acute kidney injury from fluid loss</td><td>7 people (0.4 per 100 patient-years) vs 4 (0.2). The label says most events were in people whose nausea, vomiting or diarrhea led to dehydration.</td><td>0.5% vs 0.2%.</td></tr>
<tr><td>Low blood sugar (hypoglycemia)</td><td>In a type 2 diabetes trial, 6.2% vs 2.5% (below 54 mg/dL). The label says to consider lowering the dose of an insulin secretagogue or insulin taken with it.</td><td>In type 2 diabetes, 4.2% vs 1.3%; 10.3% in people also taking a sulfonylurea vs 2.1% in those not taking one.</td></tr>
<tr><td>Diabetic retinopathy</td><td>In type 2 diabetes (Study 3), 4% vs 2.7%.</td><td>Listed as a warning.</td></tr>
<tr><td>NAION (a cause of sudden painless vision loss in one eye)</td><td>Not a warning in this label.</td><td>In an analysis of randomized trials, 6.4 cases per 100,000 person-years in people on GLP-1 receptor agonists vs 3.8 in placebo or non-GLP-1 comparator groups.</td></tr>
<tr><td>Heart rate</td><td>Warning: mean resting heart rate rose 1 to 4 beats per minute. If the increase is sustained, discontinue.</td><td>Not a warning. The trial text reports a mean rise of 1 to 3 beats per minute.</td></tr>
<tr><td>Severe stomach emptying problems (gastroparesis)</td><td>Not recommended in people with severe gastroparesis.</td><td>Same.</td></tr>
<tr><td>Serious allergic reaction</td><td>Warning, and a contraindication after a prior serious reaction to semaglutide or an excipient.</td><td>Warning, and a contraindication after a prior serious reaction to tirzepatide or an excipient.</td></tr>
<tr><td>Aspiration during anesthesia or sedation</td><td>Rare postmarketing reports in people who had food in the stomach despite fasting as advised. The label says the data are insufficient to recommend how to reduce the risk.</td><td>Same wording.</td></tr>
</tbody>
</table>
<p>On gallbladder disease beyond the labels: a meta-analysis of 55 randomized trials with 106,395 participants found GLP-1 receptor agonists increased the risk of cholelithiasis (risk ratio 1.46, about 2 more cases per 1,000) and probably increased reflux (risk ratio 2.19, about 4 more per 1,000) compared with placebo, with probably little or no effect on other GI or biliary events. This is from the abstract only ${c("gallbladderMeta")}.</p>
<p>The Foundayo label also carries a thyroid C-cell boxed warning, and reports pancreatitis in 6 people (0.14 per 100 patient-years) vs 1 on placebo in its trial pool ${c("foundayo")}. Before surgery or any procedure with sedation, the Wegovy Medication Guide says to tell all your healthcare providers you take it. The labels give no hold period, so ask the team doing the procedure ${c("wegovy")}.</p>`,
    },
    {
      heading: "What did the FDA conclude about suicidal thoughts and GLP-1 medicines?",
      body: `<p>On Jan 13, 2026 the FDA said it "is requesting that drug application holders remove information regarding the risk of suicidal ideation and behavior (SI/B) from the labeling" of Saxenda, Wegovy and Zepbound, and that the request "follows a comprehensive FDA review that found no increased risk of SI/B associated with the use of GLP-1 RA medications" ${c("fdaSuicide")}.</p>
<p>The review included a meta-analysis of 91 placebo-controlled GLP-1 trials with 107,910 patients (60,338 on a GLP-1 medicine, 47,572 on placebo). The FDA reports it "did not show an increased risk for SI/B or for other relevant psychiatric adverse events such as anxiety, depression, irritability, or psychosis." The FDA's evidence also included a Sentinel cohort of 2,243,138 users, 1,161,983 who started a GLP-1 medicine and 1,081,155 who started an SGLT2 inhibitor, between Oct 1, 2015 and Sep 20, 2023 ${c("fdaSuicide")}.</p>
<p>We searched the current Wegovy, Zepbound, Saxenda, Foundayo, Ozempic and Mounjaro labels for the word "suicid" and found no hits in any of them ${c("wegovy", "zepbound", "saxenda", "foundayo", "ozempic", "mounjaro")}. So these labels no longer carry a suicidal-ideation warning, and this page does not claim they do.</p>
<p>The FDA's advice to patients: keep taking the medication as prescribed and discuss concerns with your healthcare professional. Tell them about new or worsening depression, suicidal thoughts, or any unusual changes in mood or behavior. Call or text 988 ${c("fdaSuicide")}. For more on mood and GLP-1 medicines, see our <a href="/weight-loss/articles/glp1-and-mental-health">GLP-1 and mental health</a> guide.</p>`,
    },
    {
      heading: "What are the side effects of Wegovy tablets and Foundayo?",
      body: `<p>The two FDA-approved GLP-1 pills covered here are Wegovy tablets and Foundayo. Wegovy tablets (oral semaglutide, 25 mg maintenance dose) have an original approval date of Dec 22, 2025 in Drugs@FDA ${c("drugsFdaTablet")}. Foundayo (orforglipron) was approved on Apr 1, 2026 ${c("fdaFoundayoRelease")}. For how the pills and injections compare on use, see <a href="/weight-loss/articles/foundayo-vs-wegovy-pill">Foundayo vs the Wegovy pill</a> and <a href="/weight-loss/glp1-pills-vs-injections">pills vs injections</a>.</p>
<p><strong>Wegovy tablets.</strong> The label gives no per-reaction table for the tablets. It says that in the clinical trial of the 25 mg tablets, "the types and frequency of common adverse reactions were similar to those listed in Table 3," which is the injection table above. That trial treated 204 people for up to 64 weeks and excluded type 2 diabetes. The figures the label does give are in the discontinuation table earlier on this page, plus dysesthesia in 5% on the tablets vs none on placebo and cholelithiasis in 2.5% vs 1% ${c("wegovy")}. The OASIS 4 abstract reports GI adverse events in 74.0% on oral semaglutide (205 people) vs 42.2% on placebo (102 people) at 64 weeks ${c("oasis4")}. We did not obtain per-reaction rates for the tablets.</p>
<p><strong>Foundayo.</strong> The label's table covers reactions in at least 5% of people and more common than on placebo, from two trials of up to 72 weeks (1,576 on placebo; 1,051, 1,055 and 1,049 on 5.5, 9 and 17.2 mg; about 31% had type 2 diabetes). The label presents the doses as equivalent dosages of the investigational formulation used in the trials ${c("foundayo")}.</p>
<table>
<thead><tr><th>Reaction (% of patients)</th><th>Placebo</th><th>5.5 mg</th><th>9 mg</th><th>17.2 mg</th></tr></thead>
<tbody>
<tr><td>Nausea</td><td>10</td><td>26</td><td>34</td><td>35</td></tr>
<tr><td>Constipation</td><td>9</td><td>20</td><td>27</td><td>24</td></tr>
<tr><td>Diarrhea</td><td>11</td><td>21</td><td>23</td><td>25</td></tr>
<tr><td>Vomiting</td><td>4</td><td>13</td><td>21</td><td>24</td></tr>
<tr><td>Dyspepsia</td><td>4</td><td>12</td><td>16</td><td>13</td></tr>
<tr><td>Abdominal pain</td><td>7</td><td>13</td><td>14</td><td>14</td></tr>
<tr><td>Headache</td><td>7</td><td>8</td><td>9</td><td>9</td></tr>
<tr><td>Abdominal distension</td><td>3</td><td>7</td><td>9</td><td>8</td></tr>
<tr><td>Fatigue</td><td>4</td><td>6</td><td>7</td><td>9</td></tr>
<tr><td>Eructation</td><td>1</td><td>6</td><td>8</td><td>8</td></tr>
<tr><td>Gastroesophageal reflux disease</td><td>2</td><td>6</td><td>6</td><td>7</td></tr>
<tr><td>Flatulence</td><td>2</td><td>5</td><td>6</td><td>6</td></tr>
<tr><td>Hair loss</td><td>2</td><td>4</td><td>4</td><td>5</td></tr>
</tbody>
</table>
<p>Source: Foundayo label ${c("foundayo")}. Outside the table, the label reports dizziness in 4% vs 3% on placebo and tachycardia in 3% vs 0.9%, with a mean heart rate rise of 4 to 5 beats per minute vs 0.5 on placebo. It also says combining Foundayo with another GLP-1 receptor agonist is not recommended ${c("foundayo")}. The ATTAIN-1 abstract, which tested 6, 12 and 36 mg (not the label doses), reports that adverse events led 5.3% to 10.3% of people on orforglipron to stop, vs 2.7% on placebo, and that the most common adverse events were gastrointestinal and mostly mild to moderate ${c("attain1")}.</p>`,
    },
    {
      heading: "Do GLP-1 medicines cause hair loss?",
      body: `<p>Hair loss is listed in all three labels' reaction tables, and it is more common in women in the trials. Wegovy: 3.3% on 2.4 mg (4% of women, 0.9% of men) vs 1% on placebo (2% of women, 0% of men), and the label says it was "associated with weight reduction" ${c("wegovy")}. Zepbound: 7.1% of women vs 0.5% of men on the drug, and 1.3% vs 0% on placebo, also described as associated with weight reduction ${c("zepbound")}. Foundayo: 7% of women vs 0.9% of men, and 3% vs 0.7% on placebo ${c("foundayo")}. The labels say only that it was associated with weight reduction, so we make no claim about the cause. More in our <a href="/weight-loss/articles/ozempic-hair-loss">Ozempic hair loss</a> guide.</p>`,
    },
    {
      heading: "What do the labels say about pregnancy and birth control?",
      body: `<p>Wegovy, Zepbound and Foundayo labels each say that weight loss offers no benefit to a pregnant patient and may cause fetal harm, and that the drug should be stopped when a pregnancy is recognized. The Wegovy Medication Guide says: "You should stop using WEGOVY 2 months before you plan to become pregnant" ${c("wegovy", "zepbound", "foundayo")}. If you are pregnant or planning a pregnancy, talk with your prescriber before changing anything.</p>
<p>Three labels give birth control or pregnancy-test advice. Zepbound: people using oral hormonal contraceptives should switch to a non-oral method, or add a barrier method, for 4 weeks after starting and for 4 weeks after each dose increase ${c("zepbound")}. Foundayo: the label says the effect on the absorption of oral contraceptives has not been evaluated in a clinical trial, and gives the same advice for 30 days after starting and for 30 days after each dose increase ${c("foundayo")}. Qsymia (not a GLP-1; phentermine and topiramate): a negative pregnancy test is recommended before starting and monthly during treatment, with effective contraception, and it is dispensed only through a REMS ${c("qsymia")}. We did not find contraceptive advice in the Wegovy label, so we do not extend it to semaglutide. For breastfeeding, the Wegovy tablet label says it is not recommended during treatment; the injection label has no human milk data ${c("wegovy")}.</p>`,
    },
    {
      heading: "What are the risks of compounded semaglutide and tirzepatide?",
      body: `<p><strong>Compounded semaglutide and tirzepatide are not FDA-approved.</strong> The FDA says "compounded drugs are not FDA approved. This means the agency does not review compounded drugs for safety, effectiveness or quality before they are marketed." It adds that compounded drugs "should only be used in patients whose medical needs cannot be met by an FDA-approved drug" ${c("fdaConcerns")}.</p>
<p>The FDA's adverse event counts, as of May 31, 2026: 990 reports for compounded semaglutide and more than 730 for compounded tirzepatide. These are counts of reports, not confirmed cases and not rates. The FDA gives no breakdown of how many involve dosing errors. It says adverse events from compounded versions are likely underreported, many appear consistent with those of the approved products, and it is not always possible to tell whether the drug caused the event ${c("fdaConcerns")}.</p>
<p>Dosing errors are the FDA's named concern. It received multiple reports, some requiring hospitalization, that may be related to dosing errors with compounded injectable semaglutide: patients measuring and injecting the wrong dose, and in some cases clinicians miscalculating it. It also received reports of use beyond the approved label, with more product per dose, doses more often or faster increases, and nausea, vomiting, diarrhea, abdominal pain and constipation ${c("fdaConcerns")}. An earlier FDA alert described patients giving five to 20 times the intended dose after confusion between milliliters, milligrams and "units." In one example, patients told to draw a 5-unit (0.05 mL) dose on a U-100 insulin syringe mistakenly gave 50 units. The events listed include nausea, vomiting, abdominal pain, fainting, headache, migraine, dehydration, acute pancreatitis and gallstones ${c("fdaDosing")}.</p>
<p>The FDA's alert traces the errors to confusion between milliliters, milligrams and "units" ${c("fdaDosing")}. Our <a href="/weight-loss/articles/compounded-semaglutide-units-to-mg">units-to-mg guide</a> explains the conversion. Other FDA points: salt forms such as semaglutide sodium and acetate "are different active ingredients" from the approved drugs; added ingredients such as vitamin B-12 have no established safety or effectiveness when combined with semaglutide; multi-dose vials should be discarded within 28 days after first use; and red flags include deep discounts, claims that the product is the same as an approved drug, and no screening or prescription by a licensed doctor ${c("fdaConcerns", "fdaDosing")}.</p>
<p>The FDA has also said the tirzepatide shortage was resolved on Dec 19, 2024 and the semaglutide injection shortage on Feb 21, 2025 ${c("fdaShortage")}. For the trade-offs, see <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded semaglutide vs brand name</a>.</p>`,
    },
    {
      heading: "How can you manage nausea and other common side effects?",
      body: `<p>We list only advice that a label, a Medication Guide, a government site or a guideline states. Food-specific tips such as particular teas, snacks or fiber products are not here, because we found no primary source for them. Our <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">guide to eating on GLP-1 medication</a> covers food.</p>
<ul>
<li><strong>Follow the dose schedule.</strong> The Wegovy label says to follow its dosage escalation "to reduce the risk of gastrointestinal adverse reactions" ${c("wegovy")}.</li>
<li><strong>Ask about slowing down.</strong> Labels tell prescribers they may delay escalation (Wegovy) or use a lower maintenance dose (Zepbound) ${c("wegovy", "zepbound")}. The guideline table says: "Slowing dose escalation and waiting longer to escalate can help reduce gastrointestinal adverse effects" ${c("guideline")}.</li>
<li><strong>Drink fluids.</strong> The Medication Guides say diarrhea, nausea and vomiting may cause fluid loss that may cause kidney problems, and "it is important for you to drink fluids to help reduce your chance of dehydration" ${c("wegovy", "zepbound")}.</li>
<li><strong>Eating pattern.</strong> The guideline table advises: "Eat smaller meals more frequently, eat slowly, and stop when full," and drink "plenty of water and sugar-free beverages throughout the day" ${c("guideline")}.</li>
<li><strong>Medicines for symptoms are a clinician's call.</strong> The same table says: "Consider temporary use of antiemetic and/or prokinetic medications, or probiotic and/or antidiarrheal supplements." It also says: "Consider switching to a different GLP-1-based therapy." ${c("guideline")}</li>
<li><strong>Do not wait out severe or persistent symptoms.</strong> The labels tell prescribers to instruct patients to contact them about severe or persistent GI symptoms ${c("wegovy", "zepbound", "foundayo")}. MedlinePlus says to tell your doctor if nausea, vomiting or diarrhea is severe or does not go away ${c("medlineplus")}.</li>
</ul>
<p>We read Table 19 of the guideline through a web extractor and quote only the fragments we could confirm word for word ${c("guideline")}.</p>`,
    },
    {
      heading: "When should you call a doctor or get urgent care?",
      body: `<p>These warning signs come from the Medication Guides and MedlinePlus. They are not a diagnosis. If you are unsure, call your prescriber.</p>
<ul>
<li><strong>Severe stomach pain that will not go away,</strong> with or without nausea or vomiting, sometimes spreading to the back. The Wegovy and Zepbound Medication Guides say to stop using the medicine and call your healthcare provider right away (possible pancreatitis) ${c("wegovy", "zepbound")}. Call your prescriber or get care promptly; do not decide on your own what to do next.</li>
<li><strong>Gallbladder signs:</strong> pain in the upper stomach, fever, yellowing of the skin or eyes, clay-colored stools ${c("wegovy", "zepbound")}.</li>
<li><strong>Serious allergic reaction:</strong> swelling of the face, lips, tongue or throat; severe rash or itching; very rapid heartbeat; problems breathing or swallowing; fainting or feeling dizzy. The Wegovy Medication Guide says to stop using Wegovy and get medical help right away ${c("wegovy")}. Tell your prescriber afterward.</li>
<li><strong>Nausea, vomiting or diarrhea that does not go away,</strong> which can lead to dehydration and kidney problems. Tell your provider right away ${c("wegovy", "zepbound")}. MedlinePlus also lists decreased urination and swelling of the legs, ankles or feet among the signs to call about ${c("medlineplus")}.</li>
<li><strong>Vision changes.</strong> The Zepbound Guide says to call right away for sudden painless decrease or loss of vision, blurry vision, or a dark or missing area in your field of vision ${c("zepbound")}.</li>
<li><strong>A racing or pounding heart</strong> that lasts for several minutes: tell your provider ${c("wegovy")}.</li>
<li><strong>New or worsening depression, suicidal thoughts or unusual mood changes:</strong> tell a health care professional. Call or text 988 ${c("fdaSuicide")}.</li>
<li><strong>Too much medicine.</strong> The Wegovy Guide says an overdose may cause severe nausea, severe vomiting and severe low blood sugar. Call your healthcare provider or Poison Help at 1-800-222-1222, or go to the nearest hospital emergency room ${c("wegovy")}.</li>
</ul>
<p>This is general information and not medical advice. In an emergency, get emergency care.</p>`,
    },
    {
      heading: "What we could not verify",
      body: `<ul>
<li>Per-reaction rates from the STEP 1 and SURMOUNT-1 papers themselves. Their full texts were not accessible to us, so the tables use the labels' pooled data and say so. Trial abstracts are described as abstracts.</li>
<li>Safety numbers from SURMOUNT-5 beyond its abstract's one sentence.</li>
<li>Per-reaction rates for Wegovy tablets, which the label does not give.</li>
<li>How many weeks side effects last, and what share of people see them resolve. No primary source we read states either.</li>
<li>The Wegovy tablet approval date comes from the Drugs@FDA record, which we read through a web extractor. The Foundayo date comes from the FDA's own press release.</li>
<li>Ozempic and Mounjaro are labeled for type 2 diabetes, with lower doses and a different reporting threshold, so their rates are not mixed into the tables here.</li>
</ul>
<p>The sources are primary: labels on DailyMed, FDA pages, trial abstracts, a society guideline and NIH pages. No provider reviews, forum posts or testimonials are used on this page.</p>`,
    },
    {
      heading: "Where a prescriber fits in",
      body: `<p>Every mitigation the labels describe, from slower escalation to a lower maintenance dose, is something a prescriber does, and several of the warnings (diabetes medicines, surgery, pregnancy) depend on your history. When you compare telehealth services, <a href="/weight-loss/articles/choosing-telehealth-weight-loss-provider">check how each handles dose changes and side-effect questions</a>. To compare services directly, use our <a href="/weight-loss/find-your-match">matching quiz</a>. For how the two drugs differ beyond side effects, see <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide</a>.</p>`,
    },
    {
      heading: "References",
      body: `<p>Numbers in square brackets in the text link here. Every source was read on Nov 28, 2026. Label dates are the label's own effective date.</p>
<ol>
${order
  .map((k, i) => {
    const r = REFS[k];
    return `<li id="ref-${i + 1}">${ext(r.url, r.text)}. ${r.note} Read Nov 28, 2026.</li>`;
  })
  .join("\n")}
</ol>`,
    },
  ],
};
