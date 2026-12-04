import type { Article } from "./articles";

// ───── GLP-1 storage, handling and injection: the four FDA labels (read Dec 4, 2026) ─────
// New P1 page for the "does it need refrigeration / 28-day / can I leave it
// out / injection-site bruising" cluster. Every storage and injection-site
// figure is a verbatim quote from the DailyMed label named in the References,
// read Dec 4, 2026, sourced from Atlas's evidence file
// (ops/research/2026-12-04-keyword-p1-evidence.md, item 2). Nothing is restated
// from memory.
//
// Facts deliberately LEFT OUT (not in the quoted label text, so not claimed):
//   - A "do not freeze" sentence for Wegovy: the Ozempic, Mounjaro and Zepbound
//     labels quote it explicitly; the Wegovy text we hold quotes only "protect
//     from light", so the Wegovy row is light-only.
//   - Any verbatim USP <797>/<795> beyond-use quote (paywalled). The compounded
//     28-day figure is attributed to sterile-compounding standards generally,
//     the way the site's 503a-vs-503b page already frames it, not to a specific
//     product label.
//   - "Bruising" on the semaglutide labels: only the Zepbound label bundles
//     injection-site bruising into its term; Ozempic/Mounjaro/Wegovy do not.

const ext = (href: string, text: string) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

const DM = "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=";

type Ref = { text: string; url: string; note: string };
const REFS: Record<string, Ref> = {
  wegovy: {
    text: "Wegovy (semaglutide) injection and tablets, prescribing information and Medication Guide, Novo Nordisk",
    url: `${DM}ee06186f-2aa3-4990-a760-757579d8f77b`,
    note: "Label revised 6/2026.",
  },
  ozempic: {
    text: "Ozempic (semaglutide) injection, prescribing information, Novo Nordisk",
    url: `${DM}adec4fd2-6858-4c99-91d4-531f5f2a2d79`,
    note: "Label revised 5/2026.",
  },
  mounjaro: {
    text: "Mounjaro (tirzepatide) injection, prescribing information, Eli Lilly (section 16.2)",
    url: `${DM}d2d7da5d-ad07-4228-955f-cf7e355c8cc0`,
    note: "Label revised 11/2026.",
  },
  zepbound: {
    text: "Zepbound (tirzepatide) injection, prescribing information and Medication Guide, Eli Lilly",
    url: `${DM}487cd7e7-434c-4925-99fa-aa80b1cc776b`,
    note: "Label revised 11/2026.",
  },
  fdaShortage: {
    text: "FDA, FDA clarifies policies for compounders as national GLP-1 supply begins to stabilize",
    url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fda-clarifies-policies-compounders-national-glp-1-supply-begins-stabilize",
    note: "Semaglutide shortage resolved 2/21/2025; tirzepatide 12/19/2024; neither on the shortage list as of 4/1/2026.",
  },
};

// References are numbered in the order they first appear, so the list at the
// end always matches the markers in the text.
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
const c = (...keys: string[]) =>
  keys.map((k) => `<a href="#ref-${num(k)}">[${num(k)}]</a>`).join("");
const t = (...keys: string[]) => keys.map((k) => `[${num(k)}]`).join("");

export const doGlp1PensNeedRefrigerationArticle: Article = {
  slug: "do-glp1-pens-need-refrigeration",
  image: "/article-images/do-glp1-pens-need-refrigeration.webp",
  imageAlt: "A GLP-1 injection pen stored in its carton on a home refrigerator shelf while a person reaches in",
  title: "Do GLP-1 Pens Need to Be Refrigerated? Storage Guide",
  description:
    "Wegovy and Ozempic last 28 days out of the fridge; Mounjaro and Zepbound just 21. The storage, light, freeze and injection-site rules from all four FDA labels.",
  category: "Guide",
  readTime: "11 min read",
  publishedAt: "2026-12-04",
  updatedAt: "2026-12-04",
  heroColor: "#EEF3F8",
  author: "Treatments Hub Research Team",
  keyTakeaways: [
    `Store every GLP-1 pen or vial in the refrigerator at 2 to 8 degrees C (36 to 46 degrees F). All four labels say so. ${t("wegovy", "ozempic", "mounjaro", "zepbound")}`,
    `Out of the fridge, single-dose semaglutide (Wegovy, the Ozempic prefilled syringe) is good for 28 days; single-dose tirzepatide (Mounjaro, Zepbound) only 21 days. Do not blur the two. ${t("wegovy", "ozempic", "mounjaro", "zepbound")}`,
    `The Ozempic and Wegovy FlexTouch pens, once in use, last 56 days at room temperature. Multi-dose tirzepatide vials and pens get 30 days. ${t("ozempic", "wegovy", "mounjaro", "zepbound")}`,
    `Zepbound is the only one of the four whose label lists injection-site bruising: 8% at 10 to 15 mg versus 2% on placebo. ${t("zepbound")}`,
  ],
  sections: [
    {
      heading: "Do GLP-1 pens need to be refrigerated?",
      body: `<div class="qa"><strong>The short answer</strong>Yes. Store Wegovy, Ozempic, Mounjaro and Zepbound in the refrigerator at 2 to 8 degrees C (36 to 46 degrees F) ${c("wegovy", "ozempic", "mounjaro", "zepbound")}. You can keep them at room temperature for a limited time: single-dose semaglutide (Wegovy, the Ozempic syringe) for 28 days, single-dose tirzepatide (Mounjaro, Zepbound) for only 21 days. Do not freeze them, and keep them in the carton, away from light.</div>
<p>This page puts the storage, handling and injection-site wording from all four FDA labels side by side. We read every quote on DailyMed on Dec 4, 2026: Wegovy (semaglutide, label revised 6/2026), Ozempic (semaglutide, revised 5/2026), Mounjaro (tirzepatide, revised 11/2026) and Zepbound (tirzepatide, revised 11/2026). Where the labels differ, the difference matters, which is why most short web answers that quote one number get it wrong for half the drugs.</p>
<p>Nothing here is medical advice. The label, your pharmacist and the prescriber who knows your history decide what to do with a pen that got too warm or sat out too long. For how the drugs themselves work, see <a href="/weight-loss/articles/how-glp1-medications-work">how GLP-1 medications work</a>.</p>`,
    },
    {
      heading: "How long can each GLP-1 stay out of the fridge?",
      body: `<p>Keep every pen or vial refrigerated until you need it. The room-temperature allowance is a grace window, not a second storage mode: once a dose has been at room temperature for its stated number of days, the label tells you to throw it away even if medicine is left inside. The single-dose table below is the one most people need, because the home pen is almost always a single-dose form.</p>
<p><strong>Single-dose pens and vials, unopened, at room temperature</strong></p>
<table>
<thead><tr><th>Product (single-dose pen or vial)</th><th>Refrigerated</th><th>Room-temperature window</th><th>Freeze and light</th></tr></thead>
<tbody>
<tr><td>Wegovy (semaglutide) ${c("wegovy")}</td><td>2 to 8 C (36 to 46 F)</td><td>8 to 30 C (46 to 86 F), up to 28 days</td><td>Protect from light; keep in the original carton</td></tr>
<tr><td>Ozempic prefilled syringe (semaglutide) ${c("ozempic")}</td><td>2 to 8 C (36 to 46 F)</td><td>8 to 30 C (46 to 86 F), up to 28 days</td><td>Do not freeze; protect from light</td></tr>
<tr><td>Mounjaro (tirzepatide) ${c("mounjaro")}</td><td>2 to 8 C (36 to 46 F)</td><td>not above 30 C (86 F), up to 21 days total</td><td>Do not freeze; protect from heat and light</td></tr>
<tr><td>Zepbound (tirzepatide) ${c("zepbound")}</td><td>2 to 8 C (36 to 46 F)</td><td>up to 86 F (30 C), up to 21 days total</td><td>Do not freeze; store in the carton to protect from light</td></tr>
</tbody>
</table>
<p>Source: each product's FDA label, read Dec 4, 2026. Wegovy ${c("wegovy")}: "If needed, prior to the pen or syringe cap removal, the pen can be kept from 8C to 30C (46F to 86F) up to 28 days." Ozempic ${c("ozempic")}: the prefilled syringe "can be kept from 8C to 30C (46F to 86F) up to 28 days." Mounjaro ${c("mounjaro")}: "can be stored unrefrigerated at temperatures not to exceed 30C (86F) for up to a total of 21 days." Zepbound ${c("zepbound")}: "can be stored at room temperature up to 86F (30C) for up to a total of 21 days."</p>
<p>The gap is the whole point. Single-dose semaglutide tolerates a week more at room temperature than single-dose tirzepatide: 28 days versus 21. A hotel fridge that quits, a checked bag, a long power cut, all land differently depending on which drug you carry. The Wegovy label text we read states the light rule but does not include a "do not freeze" sentence; the Ozempic, Mounjaro and Zepbound labels state "do not freeze" word for word, and freezing ruins any of these proteins, so treat all four the same in practice.</p>`,
    },
    {
      heading: "How long does an in-use or multi-dose pen last?",
      body: `<p>The numbers change once a pen is a multi-dose device or a vial you puncture more than once. The in-use semaglutide pens get the longest room-temperature life of anything here, 56 days; the multi-dose tirzepatide forms get 30 days.</p>
<table>
<thead><tr><th>Product</th><th>Room-temperature allowance after first use</th></tr></thead>
<tbody>
<tr><td>Ozempic pen (semaglutide), after first use ${c("ozempic")}</td><td>56 days at 15 to 30 C (59 to 86 F)</td></tr>
<tr><td>Wegovy FlexTouch pen (semaglutide), after first use ${c("wegovy")}</td><td>56 days at 15 to 30 C (59 to 86 F)</td></tr>
<tr><td>Mounjaro multi-dose vial or KwikPen (tirzepatide) ${c("mounjaro")}</td><td>discard after 30 days at room temperature</td></tr>
<tr><td>Zepbound multi-dose vial or KwikPen (tirzepatide) ${c("zepbound")}</td><td>discard after a total of 30 days at room temperature</td></tr>
</tbody>
</table>
<p>Source: each product's FDA label, read Dec 4, 2026. Ozempic ${c("ozempic")}: "the pen can be stored for 56 days at controlled room temperature 15C to 30C (59F to 86F)." Wegovy ${c("wegovy")}: the FlexTouch pen after first use "can be stored for 56 days between 15C to 30C (59F to 86F)." The Wegovy single-dose tablets are different again: store at 20 to 25 C (68 to 77 F), with excursions allowed to 15 to 30 C ${c("wegovy")}. Match the window to the exact form you were dispensed, not to the brand name on the box.</p>`,
    },
    {
      heading: "Can I leave my pen out overnight, and what if it got warm?",
      body: `<p>Leaving a pen out overnight is usually within the allowance, but the clock is cumulative, not nightly. The labels count total time at room temperature across the life of that pen or vial. Mounjaro spells it out: "Discard the single-dose pen or single-dose vial after a total of 21 days at room temperature" ${c("mounjaro")}; Zepbound says "Throw away single-dose pen or single-dose vial after a total of 21 days at room temperature" ${c("zepbound")}. A few hours on the counter here and there add up toward that total.</p>
<p>Three rules hold for all four:</p>
<ul>
<li><strong>Do not freeze.</strong> The Ozempic, Mounjaro and Zepbound labels say so outright, and Ozempic adds "do not use OZEMPIC if it has been frozen" ${c("ozempic", "mounjaro", "zepbound")}. A fridge that runs too cold, or a pen pressed against the back wall, can freeze the liquid.</li>
<li><strong>Protect from light.</strong> Keep the pen in its original carton until you use it; Zepbound names the carton explicitly ${c("zepbound", "wegovy", "mounjaro")}.</li>
<li><strong>Mind the ceiling.</strong> The room-temperature allowance tops out at 30 C (86 F). A hot car, a sunny windowsill or a beach bag can pass that fast, and the Mounjaro text sets the room-temperature allowance at "temperatures not to exceed 30C (86F)" ${c("mounjaro")}.</li>
</ul>
<p>If a dose has been warmer than 30 C, frozen, or out longer than its window, do not guess. Call the pharmacy that filled it or the prescriber. That is also the moment to check whether a replacement is covered, which ties into the <a href="/weight-loss/articles/weight-loss-medication-cost-guide">real monthly cost of GLP-1 treatment</a>.</p>`,
    },
    {
      heading: "Does GLP-1 cause injection-site bruising?",
      body: `<p>Injection-site reactions are on all four labels, but only one of them, Zepbound, lists bruising by name. If you searched for bruising after a tirzepatide shot, that is why. The table gives each label's own wording and rate.</p>
<table>
<thead><tr><th>Product</th><th>What the label calls the injection-site reaction</th><th>Rate on drug</th><th>Placebo</th></tr></thead>
<tbody>
<tr><td>Zepbound (tirzepatide) ${c("zepbound")}</td><td>includes injection site bruising, erythema, rash and reaction</td><td>6% (5 mg), 8% (10 mg), 8% (15 mg)</td><td>2%</td></tr>
<tr><td>Mounjaro (tirzepatide) ${c("mounjaro")}</td><td>injection site reactions (no bruising, erythema or rash term)</td><td>3.2%</td><td>0.4%</td></tr>
<tr><td>Wegovy (semaglutide) ${c("wegovy")}</td><td>pruritus, erythema, inflammation, induration, irritation (no bruising)</td><td>1.4%</td><td>1%</td></tr>
<tr><td>Ozempic (semaglutide) ${c("ozempic")}</td><td>discomfort, erythema (no bruising or rash term)</td><td>0.2%</td><td>reported, rate not split out</td></tr>
</tbody>
</table>
<p>Source: each product's FDA label, section 6.1, read Dec 4, 2026. Zepbound's Table 1 footnote d reads: "Includes multiple related adverse event terms, such as injection site bruising, injection site erythema, injection site rash, injection site reaction" ${c("zepbound")}. The two semaglutide labels do not use the word "bruising" for the injection site, so we do not attribute it to them. These are four separate trial programs, not a head-to-head, so read each rate against its own placebo column, not against another drug.</p>
<p>Both tirzepatide labels report that the reaction is more common in people who develop anti-drug antibodies: 11.3% versus 1% for Zepbound, and 4.6% in the Mounjaro antibody subgroup ${c("zepbound", "mounjaro")}. For the full side-effect picture beyond the injection site, see our <a href="/weight-loss/articles/semaglutide-side-effects-guide">semaglutide and tirzepatide side effects guide</a>.</p>`,
    },
    {
      heading: "How do you store compounded semaglutide or tirzepatide?",
      body: `<p>Compounded semaglutide and tirzepatide are not FDA-approved, and that changes the storage question. A compounded product has no FDA label, so none of the 21-day or 28-day room-temperature windows above apply to it. The pharmacy that made it sets the storage instructions and the beyond-use date, and those should come printed on the vial.</p>
<p>Sterile-compounding standards generally give an opened or punctured multi-dose vial a use period of about 28 days, "unless the manufacturer states otherwise," and the beyond-use date should never run past the product's own expiration. We could not quote the governing text first-hand here: USP General Chapters 797 and 795 sit behind a paywall, so treat the 28-day figure as a general compounding default, not a hard rule for any one product. Our page on the <a href="/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule">503A vs 503B pharmacy 28-day rule</a> walks through where that period comes from.</p>
<p>Two practical points for compounded vials. First, follow the pharmacy's printed instructions over anything generic, including this page. Second, compounded doses are measured in mg at a stated concentration, not in "units," and a storage slip is a good moment to re-check your dose math; our guide on <a href="/weight-loss/articles/compounded-semaglutide-units-to-mg">converting compounded semaglutide units to mg</a> shows how. For the shifting supply and legal picture, see <a href="/weight-loss/articles/compounded-semaglutide-going-away">why compounded semaglutide is going away</a>.</p>
<p>The regulatory backdrop: the FDA declared the semaglutide shortage resolved on Feb 21, 2025 and the tirzepatide shortage resolved on Dec 19, 2024, and as of Apr 1, 2026 neither drug was on the shortage list ${c("fdaShortage")}. Compounding at scale leaned on those shortages, so the compounded market is narrowing.</p>`,
    },
    {
      heading: "What this page does not cover",
      body: `<p>We stuck to what the four FDA labels state and did not fill gaps from memory. Three honest limits:</p>
<ul>
<li>The Wegovy label text we read states "protect from light" but did not give us a verbatim "do not freeze" sentence, so the Wegovy row is light-only. In practice, do not freeze any of these.</li>
<li>We could not quote USP 797 or 795 directly (paywalled), so the compounded 28-day figure is a general default, not a label rule.</li>
<li>These are storage and label facts, not a clinical review. A medical-reviewer pass would strengthen this page, and we will add the reviewer line only when that review is actually logged.</li>
</ul>
<p>When you compare telehealth services, part of the comparison is how each one ships and stores the medicine, and whether a heat-damaged shipment gets replaced. Use our <a href="/weight-loss/find-your-match">matching quiz</a> to line providers up on that and on price.</p>`,
    },
    {
      heading: "References",
      body: `<p>Numbers in square brackets link here. Every label was read on DailyMed on Dec 4, 2026. The date shown is the label's own revision date.</p>
<ol>
${order
  .map((k, i) => {
    const r = REFS[k];
    return `<li id="ref-${i + 1}">${ext(r.url, r.text)}. ${r.note} Read Dec 4, 2026.</li>`;
  })
  .join("\n")}
</ol>`,
    },
  ],
};
