import { MedicalReviewBar } from "@/components/medical-review-bar";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { pageReviewSchema } from "@/data/reviewers";
import type { Metadata } from "next";
import Link from "next/link";
import { GuideCluster } from "@/components/guide-cluster";
import { TopThreePicks } from "@/components/top-providers-block";
import { BadgeDollarSign, ScanSearch, Repeat } from "lucide-react";
import { getConfig } from "@/lib/config-store";
import { CONTENT_LAST_UPDATED, AFFILIATE_PROVIDER_IDS } from "@/lib/config";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LastUpdated } from "@/components/last-updated";
import { PriceIndex } from "@/components/price-index";
import { PRICE_INDEX, PRICE_INDEX_VERIFIED } from "@/lib/price-index";
import { ProductCarousel } from "@/components/product-carousel";
import { MedicalSources, TrustDisclosure } from "@/components/medical-sources";

export const revalidate = 3600;

const CANONICAL = "https://www.treatmentshub.com/weight-loss/cheapest-glp1";
const TITLE = "Cheapest GLP-1 in 2026: Real Prices From 8 Providers";
const DESCRIPTION =
  "The cheapest GLP-1 programs of 2026, ranked by verified prices: compounded semaglutide from $35/month, tirzepatide from $65/month - conditions disclosed.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: { images: [DEFAULT_OG_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "article",
  },
};

const SRC = {
  fdaConcerns: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss",
  wegovy: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b",
  zepbound: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b",
  ozempic: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79",
  rybelsus: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=27f15fac-7d98-4114-a2ec-92494a91da98",
  mounjaro: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0",
  step1: "https://pubmed.ncbi.nlm.nih.gov/33567185/",
  surmount1: "https://pubmed.ncbi.nlm.nih.gov/35658024/",
  surmount5: "https://pubmed.ncbi.nlm.nih.gov/40353578/",
  oasis4: "https://pubmed.ncbi.nlm.nih.gov/40934115/",
};

const faqs: { question: string; answer: string }[] = [
  {
    question: "What is the cheapest GLP-1 medication in 2026?",
    answer:
      "The cheapest GLP-1 program among the providers we track is welludr, at $35/month (promotional price, read Nov 26, 2026) for compounded semaglutide - the same price at every dose. embody lists a flat monthly rate of $49/month (read Dec 4, 2026; its homepage carried a Black Friday sale banner on Nov 26, 2026), and says you can pause or adjust at any time. All prices on this page are the providers' real published rates, with their conditions disclosed.",
  },
  {
    question: "What is the cheapest tirzepatide?",
    answer:
      "welludr lists compounded tirzepatide from $65/month (promotional price, read Nov 26, 2026), the lowest published tirzepatide price we track. embody lists a flat monthly rate of $99/month (it says you can pause or adjust at any time), and DirectMeds lists $249/month for sublingual semaglutide and $297/month for injections (no tirzepatide price is published). Sublingual semaglutide drops are not FDA-approved and lack robust clinical evidence; the only approved oral semaglutide for weight loss is the Wegovy tablet.",
  },
  {
    question: "Why are these so much cheaper than Ozempic?",
    answer:
      "Brand-name Ozempic, Wegovy and Zepbound list for roughly $1,149-$1,599/month on our providers' own brand shelves. The programs on this page prescribe compounded semaglutide or tirzepatide instead - products that contain semaglutide or tirzepatide, prepared by state-licensed compounding pharmacies and sold cash-pay at a flat monthly rate. Compounded medications are not FDA-approved and have not been shown to match the brand drugs in efficacy, absorption, purity or safety, which is why the provider's pharmacy standards (LegitScript certification, licensed 503A pharmacies) matter more than the price alone.",
  },
  {
    question: "Do I need insurance for any of these?",
    answer:
      "No - every program on this page is cash-pay, with the consultation and prescription included in the monthly price. No insurance and no prior authorization is required. Several (Medvi, SHED) are HSA/FSA approved, so you can pay with pre-tax health funds.",
  },
  {
    question: "What's the catch with the lowest prices?",
    answer:
      "Commitment and speed. The headline price at welludr is a promotional price (read Nov 26, 2026), and HealthRx's $139/month semaglutide is its month-to-month price; its $39 first month and $125 rate require a 3-month agreement (read Dec 6, 2026). A flat monthly rate costs a little more (embody at $49/$99, read Dec 4, 2026; embody says you can pause or adjust at any time). Slower shipping is the other trade: altRx at $89 ships in about 5-7 days versus 1-2 days at DirectMeds. Every condition is listed under each price above - there are no unlisted catches we're aware of.",
  },
  {
    question: "Are cheap compounded GLP-1s safe?",
    answer:
      "Price doesn't determine safety - the pharmacy and the clinical process do. Every provider in this index requires a medical intake reviewed by a licensed clinician, and the ones we rank highest work with state-licensed 503A compounding pharmacies (embody and HealthRx are LegitScript-certified). Compounded medications are not FDA-approved brand drugs, so avoid any site that skips the medical review or won't name its pharmacy standards. Always consult a licensed clinician about whether GLP-1 treatment is appropriate for you.",
  },
  {
    question: "Is compounded semaglutide the same as Wegovy?",
    answer:
      "No one has shown that. Compounded semaglutide and tirzepatide are not FDA-approved. The FDA says it does not review compounded drugs for safety, effectiveness or quality before they are marketed, and that they should only be used in patients whose medical needs cannot be met by an FDA-approved drug (FDA, content current as of 10/01/2026, read Dec 1, 2026). FDA-approved Wegovy, Zepbound and Foundayo are the preferred option where one is suitable and available. The FDA also notes that salt forms such as semaglutide sodium and semaglutide acetate are different active ingredients.",
  },
  {
    question: "Which of these drugs are approved for weight loss?",
    answer:
      "Wegovy (injection and tablet) and Zepbound are FDA-approved for weight management in adults with obesity, or overweight plus a weight-related condition (Zepbound also for moderate-to-severe obstructive sleep apnea in adults with obesity). Ozempic, Rybelsus and Mounjaro are approved for type 2 diabetes, not for weight loss; prescribing them for weight loss is off-label (labels read Dec 1, 2026).",
  },
];

export default async function CheapestGlp1Page() {
  const config = await getConfig("weight-loss");
  const providers = config.providers.filter((p) => AFFILIATE_PROVIDER_IDS.includes(p.id));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: ["https://www.treatmentshub.com/og-default.png"],
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: "2026-08-23",
    dateModified: PRICE_INDEX_VERIFIED > CONTENT_LAST_UPDATED ? PRICE_INDEX_VERIFIED : CONTENT_LAST_UPDATED,
    ...pageReviewSchema("/weight-loss/cheapest-glp1"),
    author: { "@type": "Organization", name: "Treatments Hub Team", url: "https://www.treatmentshub.com" },
    publisher: { "@type": "Organization", name: "Treatments Hub", url: "https://www.treatmentshub.com", logo: { "@type": "ImageObject", url: "https://www.treatmentshub.com/treatmentshub.png" } },
    mainEntityOfPage: CANONICAL,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.treatmentshub.com/weight-loss" },
      { "@type": "ListItem", position: 2, name: "Cheapest GLP-1", item: CANONICAL },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1000px] px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-12">
          <Breadcrumbs items={[{ label: "Home", href: "/weight-loss" }, { label: "Cheapest GLP-1" }]} />
          <h1 className="max-w-[760px] text-[27px] font-extrabold leading-[1.15] text-[#191919] sm:text-[36px]">
            The Cheapest GLP-1 in 2026: Real Prices, Ranked
          </h1>
          <p className="mt-3 max-w-[680px] text-[15.5px] leading-relaxed text-gray-500">
            Every price below is a provider&rsquo;s real published rate, with its honest condition -
            promo pricing, prepaid plans, first-month rates - printed right under the number. The list is
            not sorted strictly by price, so compare the figures.
          </p>
          <LastUpdated date={PRICE_INDEX_VERIFIED > CONTENT_LAST_UPDATED ? PRICE_INDEX_VERIFIED : CONTENT_LAST_UPDATED} className="mt-4" />
          <MedicalReviewBar path="/weight-loss/cheapest-glp1" className="mt-4 max-w-[760px]" />
          <TrustDisclosure disclaimerHref="/weight-loss/disclaimer" />
        </div>
      </div>

      <div className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
        {/* Direct answer - the to-the-point block the query deserves */}
        <div className="mb-10 rounded-2xl border border-[#0C4B75]/20 bg-white p-6 shadow-sm sm:p-7">
          <p className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.07em] text-[#0C4B75]">
            The short answer
          </p>
          <p className="text-[15.5px] leading-[1.85] text-gray-800">
            The cheapest GLP-1 we track is{" "}
            <Link href="/weight-loss/reviews/wellmedr" className="font-semibold text-[#0C4B75] hover:underline">welludr</Link>{" "}
            - compounded semaglutide at <strong className="text-[#191919]">$35/month</strong> (promotional price, read Nov 26, 2026), and the cheapest tirzepatide at{" "}
            <strong className="text-[#191919]">$65/month</strong>{" "}(promotional price, read Nov 26, 2026). If you want a flat
            monthly rate,{" "}
            <Link href="/weight-loss/reviews/embody" className="font-semibold text-[#0C4B75] hover:underline">embody</Link>{" "}
            lists <strong className="text-[#191919]">$49/$99</strong> (read Dec 4, 2026) and says you can pause or adjust at any time,{" "}
            with free expedited delivery (no timeline guaranteed). For needle-free sublingual semaglutide,{" "}
            <Link href="/weight-loss/reviews/directmeds" className="font-semibold text-[#0C4B75] hover:underline">DirectMeds</Link>{" "}
            lists <strong className="text-[#191919]">$249/month</strong> (injections $297/month). Other plans in the index below include{" "}
            <Link href="/weight-loss/reviews/eden" className="font-semibold text-[#0C4B75] hover:underline">Eden</Link>,{" "}
            <Link href="/weight-loss/reviews/collective" className="font-semibold text-[#0C4B75] hover:underline">Collective</Link> and{" "}
            <Link href="/weight-loss/reviews/sprout" className="font-semibold text-[#0C4B75] hover:underline">Sprout</Link>, and the full nine-provider breakdown is in{" "}
            <Link href="/weight-loss/articles/best-tirzepatide-online" className="font-semibold text-[#0C4B75] hover:underline">the cheapest tirzepatide online</Link>. Brand-name
            Ozempic and Zepbound list at $1,149-$1,599/month by comparison.
          </p>
          <p className="mt-3 text-[14px] leading-[1.8] text-gray-600">
            Compounded semaglutide and tirzepatide are not FDA-approved. The FDA says it{" "}
            &ldquo;does not review compounded drugs for safety, effectiveness or quality before they are marketed&rdquo;
            and that they &ldquo;should only be used in patients whose medical needs cannot be met by an FDA-approved drug&rdquo;
            (<a href={SRC.fdaConcerns} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">FDA, content current as of 10/01/2026</a>, read Dec 1, 2026).
            FDA-approved Wegovy, Zepbound and Foundayo are the preferred option where one is suitable and available;
            compounded versions have not been shown to match them in efficacy, absorption, purity or safety.
            Sublingual (under-the-tongue) drops are not FDA-approved and lack robust clinical evidence. The only approved oral
            semaglutide for weight loss is the Wegovy tablet, which needs an empty stomach and a 30-minute wait.
          </p>
        </div>

        {/* Shopping carousel - product-led entry point above the index */}
        <div className="mb-10">
          <ProductCarousel
            providers={providers}
            title="Shop the cheapest GLP-1 plans"
            subtitle="Product-by-product, cheapest first - promo conditions printed under every price."
            withSchema
            pageUrl={CANONICAL}
          />
        </div>

        {/* The index itself */}
        <div className="mb-3 flex items-center gap-2">
          <BadgeDollarSign className="h-5 w-5 text-[#0C4B75]" strokeWidth={2} />
          <h2 className="text-[22px] font-bold text-[#191919]">The 2026 GLP-1 price index</h2>
        </div>
        <p className="mb-5 max-w-[680px] text-[14px] text-gray-500">
          {PRICE_INDEX.filter((r) => providers.some((p) => p.id === r.providerId)).length} providers, ranked by their published starting price.
        </p>
        <PriceIndex providers={providers} />

        <TopThreePicks config={config} linkPrefix="/weight-loss" />

        {/* What a year actually costs - promo math done honestly, per provider */}
        <section className="mt-12">
          <div className="mb-3 flex items-center gap-2">
            <ScanSearch className="h-5 w-5 text-[#0C4B75]" strokeWidth={2} />
            <h2 className="text-[22px] font-bold text-[#191919]">What a year of semaglutide actually costs</h2>
          </div>
          <p className="mb-5 max-w-[680px] text-[14px] text-gray-500">
            Headline prices hide the arithmetic - first-month promos expire and prepaid plans front-load
            the cost. This is the real 12-month math per provider, promo conditions applied exactly as
            published, next to the cheapest brand-name year (Ozempic at altRx&rsquo;s $1,149/month = $13,788).
            To run the same math on your own choice - medication, plan type and months - use the{" "}
            <Link href="/weight-loss/glp1-cost-calculator" className="font-semibold text-[#0C4B75] hover:underline">GLP-1 cost calculator</Link>,
            which returns a year-one total and names the cheapest verified provider.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-gray-200 bg-gray-50/80">
                  <th className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400">Provider</th>
                  <th className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400">The 12-month math</th>
                  <th className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400">First-year total</th>
                  <th className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400">Saved vs brand Ozempic</th>
                </tr>
              </thead>
              <tbody className="text-[13.5px]">
                {[
                  ["welludr", "$35 x 12 (promotional price, read Nov 26, 2026)", "$420", "$13,368"],
                  ["embody", "$49 x 12 (promo), flat monthly rate", "$588", "$13,200"],
                  ["altRx", "$89 x 12, flat at every dose", "$1,068", "$12,720"],
                  ["Medvi", "from $99 x 12 - all-inclusive", "$1,188", "$12,600"],
                  ["HealthRx", "$139 x 12, month to month (read Dec 6, 2026; a 12-month agreement is $39 + $105 x 11 = $1,194)", "$1,668", "$12,120"],
                  ["SHED", "$139 first month (30% off, read Nov 26, 2026) + $199 x 11", "$2,328", "$11,460"],
                  ["DirectMeds", "$249 x 12 (sublingual semaglutide, not FDA-approved, lacks robust clinical evidence; injections $297)", "$2,988", "$10,800"],
                ].map(([name, math, total, saved], i) => (
                  <tr key={i} className="border-b border-gray-100 last:border-0">
                    <td className="px-4 py-3.5 font-bold text-[#191919]">{name}</td>
                    <td className="px-4 py-3.5 text-gray-600">{math}</td>
                    <td className="px-4 py-3.5 font-extrabold text-[#191919] [font-variant-numeric:tabular-nums]">{total}</td>
                    <td className="px-4 py-3.5 font-semibold text-emerald-700 [font-variant-numeric:tabular-nums]">{saved}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12.5px] leading-relaxed text-gray-400">
            Assumes published prices hold for 12 months and promo conditions apply exactly as listed
            (SHED&rsquo;s 30% off is a month-one rate; embody&rsquo;s $49 is
            promotional). Savings compare against Ozempic&rsquo;s lowest listed
            brand price on our providers&rsquo; shelves ($1,149/month at altRx; welludr lists it at
            $1,399). What&rsquo;s bundled differs - Medvi and SHED include coaching layers others
            don&rsquo;t - so the cheapest row isn&rsquo;t automatically the best fit. TrimRx is not in this table: its site shows plans from $149 a month (read Nov 26, 2026) but no per-drug semaglutide price we could read, so we cannot build a 12-month total. The dated,
            citable version of this data, with its change log, is our{" "}
            <Link href="/weight-loss/glp1-weight-loss-statistics" className="font-medium text-[#0C4B75] hover:underline">
              GLP-1 price index
            </Link>.
          </p>
        </section>

        {/* Semaglutide vs tirzepatide - the clinical decision behind the price */}
        <section className="mt-12">
          <h2 className="mb-3 text-[22px] font-bold text-[#191919]">
            Semaglutide vs tirzepatide: what the price difference buys
          </h2>
          <p className="mb-5 max-w-[680px] text-[14px] text-gray-500">
            Tirzepatide costs $40-$110/month more at most providers. Whether it&rsquo;s worth it is a
            clinical question - here&rsquo;s the published evidence side by side.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-gray-200 bg-gray-50/80">
                  <th className="w-[26%] px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400" />
                  <th className="px-4 py-3.5 text-[13px] font-bold text-[#191919]">Semaglutide</th>
                  <th className="px-4 py-3.5 text-[13px] font-bold text-[#191919]">Tirzepatide</th>
                </tr>
              </thead>
              <tbody className="text-[13.5px]">
                {[
                  ["Mechanism", "GLP-1 receptor agonist", "Dual GIP + GLP-1 receptor agonist"],
                  ["Brand names", "Wegovy (injection and tablet); Ozempic (injection) and Rybelsus (tablet)", "Zepbound; Mounjaro"],
                  [
                    "Approved for",
                    "Obesity: Wegovy injection and Wegovy tablet (weight reduction and maintenance in adults with obesity, or overweight plus a weight-related condition). Type 2 diabetes: Ozempic and Rybelsus (not approved for weight loss)",
                    "Obesity: Zepbound (weight reduction in adults with obesity, or overweight plus a weight-related condition; also moderate-to-severe sleep apnea in adults with obesity). Type 2 diabetes: Mounjaro (not approved for weight loss)",
                  ],
                  [
                    "Separate trials (not head to head)",
                    "Wegovy injection: 14.9% mean weight loss at 68 weeks (2.4 mg weekly, STEP 1, 1,961 adults with obesity or overweight and a weight-related condition, without diabetes; placebo 2.4%). Wegovy tablet: 13.6% at 64 weeks (25 mg daily, OASIS 4, 307 adults, same population; placebo 2.2% in NEJM, 2.4% in the FDA label)",
                    "Zepbound: 20.9% mean weight loss at 72 weeks (15 mg weekly, SURMOUNT-1, 2,539 adults with obesity or overweight and a weight-related condition, without diabetes; 5 mg 15.0%, 10 mg 19.5%; placebo 3.1%)",
                  ],
                  [
                    "Head to head (SURMOUNT-5)",
                    "13.7% mean weight loss at 72 weeks (semaglutide 1.7 or 2.4 mg weekly, maximum tolerated dose)",
                    "20.2% mean weight loss at 72 weeks (tirzepatide 10 or 15 mg weekly, maximum tolerated dose); P<0.001, a 6.5-point gap",
                  ],
                  ["Dosing", "Injection: once weekly. Wegovy tablet: once daily on an empty stomach, then wait at least 30 minutes", "Once weekly injection"],
                  ["Cheapest compounded price", "$35/mo (promotional price, read Nov 26, 2026)", "$65/mo (welludr, promotional price, read Nov 26, 2026)"],
                  ["embody flat monthly rate", "$49/mo (embody)", "$99/mo (embody)"],
                  ["HealthRx month to month (read Dec 6, 2026)", "$139/mo; $39 first month, then $125/mo, on a 3-month agreement", "$244/mo; $39 first month, then $199/mo, on a 3-month agreement"],
                ].map(([label, sema, tirz], i) => (
                  <tr key={i} className="border-b border-gray-100 align-top last:border-0">
                    <td className="px-4 py-3.5 text-[12.5px] font-semibold text-gray-500">{label}</td>
                    <td className="px-4 py-3.5 text-gray-800">{sema}</td>
                    <td className="px-4 py-3.5 text-gray-800">{tirz}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12.5px] leading-relaxed text-gray-400">
            SURMOUNT-5 (NEJM, 2025) is the only head-to-head trial: 751 adults with obesity and
            without type 2 diabetes, open-label, 72 weeks, funded by Eli Lilly. The 20.2% and 13.7%
            figures are for the maximum tolerated dose, so they do not apply to lower doses. The STEP 1,
            OASIS 4 and SURMOUNT-1 rows are separate trials with different lengths, so we do not treat the
            Wegovy injection and tablet as equivalent; the Wegovy label notes that semaglutide blood
            concentrations are lower and more variable with the tablets. Trial figures are averages, not
            guarantees. Sources:{" "}
            <a href={SRC.surmount5} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">SURMOUNT-5</a>,{" "}
            <a href={SRC.step1} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">STEP 1</a>,{" "}
            <a href={SRC.surmount1} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">SURMOUNT-1</a>,{" "}
            <a href={SRC.oasis4} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">OASIS 4</a>, and the labels for{" "}
            <a href={SRC.wegovy} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">Wegovy</a>,{" "}
            <a href={SRC.zepbound} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">Zepbound</a>,{" "}
            <a href={SRC.ozempic} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">Ozempic</a>,{" "}
            <a href={SRC.rybelsus} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">Rybelsus</a> and{" "}
            <a href={SRC.mounjaro} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">Mounjaro</a>{" "}(all read Dec 1, 2026).
            Which medication is appropriate for you is your prescribing clinician&rsquo;s decision.
          </p>
        </section>

        {/* Switcher cross-link - the audience this page exists for */}
        <section className="mt-12">
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 sm:flex-row sm:items-center sm:p-7">
            <Repeat className="h-6 w-6 shrink-0 text-emerald-600" strokeWidth={2} />
            <div className="flex-1">
              <h2 className="mb-1 text-[17px] font-bold text-[#191919]">
                Already on Ozempic, Wegovy or Zepbound?
              </h2>
              <p className="text-[14px] leading-relaxed text-gray-600">
                If you&rsquo;re paying brand prices today, switching to a compounded product that contains
                the same drug is usually a $1,000+/month difference, though compounded products are not FDA-approved
                and have not been shown to match the brand drug. We wrote a dedicated
                guide to how the switch actually works - and what to check first.
              </p>
            </div>
            <Link
              href="/weight-loss/switch-from-ozempic"
              className="shrink-0 text-[14px] font-bold text-emerald-700 hover:underline"
            >
              Read the switching guide
            </Link>
          </div>
        </section>

        {/* Safety */}
        <section className="mt-12">
          <h2 className="mb-3 text-[22px] font-bold text-[#191919]">Safety: who should not use a GLP-1</h2>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 text-[14px] leading-[1.75] text-gray-600 shadow-sm">
            <p className="mb-3">
              Price does not change the warnings. The Wegovy, Zepbound and Foundayo labels (read Dec 1, 2026) say:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><strong>Thyroid tumors (boxed warning).</strong> Contraindicated with a personal or family history of medullary thyroid carcinoma or Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).</li>
              <li><strong>Pregnancy.</strong> May cause fetal harm; the labels advise discontinuing when pregnancy is recognized, and the Wegovy label advises discontinuing at least 2 months before a planned pregnancy. Talk to your prescriber before changing any prescription.</li>
              <li><strong>Pancreatitis.</strong> Acute pancreatitis has been reported; the labels say to discontinue the drug if it is suspected, which is a prescriber decision.</li>
              <li><strong>Severe gastroparesis.</strong> &ldquo;Not recommended in patients with severe gastroparesis&rdquo; (a warning, not a contraindication).</li>
              <li><strong>Dehydration and kidney injury.</strong> Acute kidney injury has been reported, mostly after nausea, vomiting or diarrhea caused dehydration.</li>
              <li><strong>Anesthesia.</strong> The drugs delay gastric emptying; rare cases of pulmonary aspiration during general anesthesia or deep sedation have been reported. Tell every clinician and the procedure team before surgery or sedation.</li>
            </ul>
            <p className="mt-3">
              Microdosing (a fraction of the labelled dose) and twice-weekly injection schedules are not FDA-approved regimens.
              The Wegovy and Zepbound labels give once-weekly dosing with step-wise escalation, and no randomized trial has tested a dose
              below the starting dose, so they lack robust evidence. A prescriber&rsquo;s off-label judgment is not evidence of benefit; see our{" "}
              <Link href="/weight-loss/articles/glp1-microdosing-complete-guide" className="font-medium text-[#0C4B75] hover:underline">microdosing guide</Link>.
              Labels: <a href={SRC.wegovy} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">Wegovy</a>,{" "}
              <a href={SRC.zepbound} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0C4B75] hover:underline">Zepbound</a>.
              This is general information, not medical advice.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-12">
          <h2 className="mb-5 text-[22px] font-bold text-[#191919]">Cheapest GLP-1: FAQs</h2>
          <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {faqs.map((f, i) => (
              <div key={i} className="p-6">
                <h3 className="mb-2 text-[15.5px] font-bold text-[#191919]">{f.question}</h3>
                <p className="text-[14px] leading-[1.75] text-gray-600">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="mt-10">
          <p className="text-[14px] text-gray-500">
            Keep comparing:{" "}
            <Link href="/weight-loss/ozempic-alternatives" className="font-semibold text-[#0C4B75] hover:underline">
              Ozempic alternatives
            </Link>
            {" · "}
            <Link href="/weight-loss/glp1-pills-vs-injections" className="font-semibold text-[#0C4B75] hover:underline">
              pills vs injections
            </Link>
            {" · "}
            <Link href="/weight-loss/embody-vs-wellmedr" className="font-semibold text-[#0C4B75] hover:underline">
              embody vs welludr
            </Link>
            {" · "}
            <Link href="/weight-loss/reviews" className="font-semibold text-[#0C4B75] hover:underline">
              all reviews
            </Link>
          </p>
        </section>

        <GuideCluster currentSlug="cheapest-glp1" />

        <MedicalSources vertical="weight-loss" />

        <p className="mt-6 text-[13px] leading-relaxed text-gray-400">
          Prices are the providers&rsquo; published cash-pay rates at the time of the last update and
          can change; confirm current pricing on the provider&rsquo;s site. Compounded medications are
          not FDA-approved brand drugs. treatmentshub.com is not a medical provider - this page is for
          information only and is not medical advice.
        </p>
      </div>
    </div>
  );
}
