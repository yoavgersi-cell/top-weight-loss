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

export const revalidate = 60;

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

const faqs: { question: string; answer: string }[] = [
  {
    question: "What is the cheapest GLP-1 medication in 2026?",
    answer:
      "The cheapest GLP-1 program among the providers we track is welludr, at $35/month (promotional price, read Nov 26, 2026) for compounded semaglutide - the same price at every dose. embody lists a flat monthly rate of $49/month on its Black Friday sale (read Nov 26, 2026), and says you can pause or adjust at any time. All prices on this page are the providers' real published rates, with their conditions disclosed.",
  },
  {
    question: "What is the cheapest tirzepatide?",
    answer:
      "welludr lists compounded tirzepatide from $65/month (promotional price, read Nov 26, 2026), the lowest published tirzepatide price we track. embody lists a flat monthly rate of $99/month (it says you can pause or adjust at any time), and DirectMeds lists $249/month for sublingual semaglutide and $297/month for injections (no tirzepatide price is published).",
  },
  {
    question: "Why are these so much cheaper than Ozempic?",
    answer:
      "Brand-name Ozempic, Wegovy and Zepbound list for roughly $1,149-$1,599/month on our providers' own brand shelves. The programs on this page prescribe compounded semaglutide or tirzepatide instead - the same active ingredients, prepared by state-licensed compounding pharmacies and sold cash-pay at a flat monthly rate. Compounded medications are not FDA-approved brand drugs, which is why the provider's pharmacy standards (LegitScript certification, licensed 503A pharmacies) matter more than the price alone.",
  },
  {
    question: "Do I need insurance for any of these?",
    answer:
      "No - every program on this page is cash-pay, with the consultation and prescription included in the monthly price. No insurance and no prior authorization is required. Several (Medvi, SHED) are HSA/FSA approved, so you can pay with pre-tax health funds.",
  },
  {
    question: "What's the catch with the lowest prices?",
    answer:
      "Commitment and speed. The headline price at welludr is a promotional price (read Nov 26, 2026), and HealthRx's $125/month semaglutide is its monthly plan after a $39 first month. A flat monthly rate costs a little more (embody at $49/$99 on its Black Friday sale, read Nov 26, 2026; embody says you can pause or adjust at any time). Slower shipping is the other trade: altRx at $89 ships in about 5-7 days versus 1-2 days at DirectMeds. Every condition is listed under each price above - there are no unlisted catches we're aware of.",
  },
  {
    question: "Are cheap compounded GLP-1s safe?",
    answer:
      "Price doesn't determine safety - the pharmacy and the clinical process do. Every provider in this index requires a medical intake reviewed by a licensed clinician, and the ones we rank highest work with state-licensed 503A compounding pharmacies (embody and HealthRx are LegitScript-certified). Compounded medications are not FDA-approved brand drugs, so avoid any site that skips the medical review or won't name its pharmacy standards. Always consult a licensed clinician about whether GLP-1 treatment is appropriate for you.",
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
            promo pricing, prepaid plans, first-month rates - printed right under the number. Sorted
            cheapest first.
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
            lists <strong className="text-[#191919]">$49/$99</strong> on its pre-Black Friday sale and says you can pause or adjust at any time,{" "}
            with free expedited delivery (no timeline guaranteed). For needle-free sublingual semaglutide,{" "}
            <Link href="/weight-loss/reviews/directmeds" className="font-semibold text-[#0C4B75] hover:underline">DirectMeds</Link>{" "}
            lists <strong className="text-[#191919]">$249/month</strong> (injections $297/month). Brand-name
            Ozempic and Zepbound list at $1,149-$1,599/month by comparison.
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
                  ["HealthRx", "$39 first month + $125 x 11 (monthly plan, until canceled)", "$1,414", "$12,374"],
                  ["SHED", "$139 first month (30% off, read Nov 26, 2026) + $199 x 11", "$2,328", "$11,460"],
                  ["DirectMeds", "$249 x 12 (sublingual semaglutide; injections $297)", "$2,988", "$10,800"],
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
                  ["Brand names", "Ozempic, Wegovy (injection); Rybelsus (oral)", "Mounjaro, Zepbound"],
                  [
                    "Pivotal trial result",
                    "~15% average body-weight loss at 68 weeks (STEP 1, 2.4 mg)",
                    "~21% average body-weight loss at 72 weeks (SURMOUNT-1, 15 mg)",
                  ],
                  ["Dosing", "One injection per week", "One injection per week"],
                  ["Cheapest compounded price", "$35/mo (promotional price, read Nov 26, 2026)", "$65/mo (welludr, promotional price, read Nov 26, 2026)"],
                  ["embody flat monthly rate", "$49/mo (embody)", "$99/mo (embody)"],
                  ["Month to month, $39 first month", "$125/mo after month one (HealthRx)", "$199/mo after month one (HealthRx)"],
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
            Trial figures are from the published STEP 1 (NEJM, 2021) and SURMOUNT-1 (NEJM, 2022)
            studies, cited in the sources below; results are trial averages at the highest studied
            doses, not guarantees. Which medication is appropriate for you is your prescribing
            clinician&rsquo;s decision.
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
                If you&rsquo;re paying brand prices today, switching to the compounded version of the
                same active ingredient is usually a $1,000+/month difference. We wrote a dedicated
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
