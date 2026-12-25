import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LastUpdated } from "@/components/last-updated";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import {
  MENOPAUSE_PROVIDERS,
  MENOPAUSE_PRICING,
  MENOPAUSE_INSURANCE,
  MENOPAUSE_INDEX_VERIFIED,
  MENOPAUSE_LATEST_READ,
  MENOPAUSE_CHANGELOG,
  JURISDICTION_COUNT,
  coverageSummary,
  coverageLabel,
  priceBasisLabel,
  menopauseProvider,
  type Pricing,
  type Insurance,
} from "@/lib/menopause-access-index";
import { FEED_PATH, CSV_PATH } from "@/lib/menopause-feed";

export const revalidate = 3600;

export const generateStaticParams = () => [{ battleSlug: "hrt" }];

const SITE_URL = "https://www.treatmentshub.com";
const VERTICAL_URL = `${SITE_URL}/hrt`;
const CANONICAL = `${VERTICAL_URL}/menopause-access-index`;
const VERIFIED = MENOPAUSE_INDEX_VERIFIED ?? "2026-12-24";

const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const TITLE = "Menopause Access Index: 6 Telehealth Providers (2026)";
const DESCRIPTION =
  "A verified, dated index of how 6 US menopause telehealth providers compare on business model, published price, coverage across 52 jurisdictions, and insurance.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "article",
    modifiedTime: VERIFIED,
  },
};

const businessModelLabel: Record<string, string> = {
  cash_subscription: "Cash subscription",
  insurance_billing: "Insurance billing",
  hybrid: "Hybrid",
};

function insuranceLabel(ins: Insurance | undefined): string {
  if (!ins) return "Not verified";
  if (ins.acceptanceStatus === "does_not_accept") return "Self-pay only (no insurance)";
  if (ins.acceptanceStatus === "accepts") {
    const cat = ins.insuranceCategory === "commercial" ? "commercial plans" : ins.insuranceCategory;
    return `Accepts insurance (${cat})`;
  }
  if (ins.acceptanceStatus === "varies_by_plan") return "Varies by plan";
  return "Not verified";
}

// One matrix row per published offer (a provider can hold up to 3), so the
// employer-vs-self-pay and insurance-vs-self-pay splits are never flattened.
type MatrixRow = {
  providerId: string;
  providerName: string;
  businessModel: string;
  offerName: string;
  priceBasis: string;
  isVaries: boolean;
  varianceNote: string | null;
  coverage: string;
  insurance: string;
};

function buildMatrix(): MatrixRow[] {
  return MENOPAUSE_PRICING.map((p: Pricing) => {
    const provider = menopauseProvider(p.providerId);
    const ins = MENOPAUSE_INSURANCE.find((i) => i.providerId === p.providerId);
    const isVaries = p.priceNotPublished || p.pricingModel === "insurance_variable";
    return {
      providerId: p.providerId,
      providerName: provider?.name ?? p.providerId,
      businessModel: businessModelLabel[provider?.businessModel ?? ""] ?? "Not verified",
      offerName: p.offerName ?? "Standard plan",
      priceBasis: priceBasisLabel(p),
      isVaries,
      varianceNote: isVaries ? p.varianceNote : null,
      coverage: coverageLabel(p.providerId),
      insurance: insuranceLabel(ins),
    };
  });
}

export default async function MenopauseAccessIndexPage({ params }: { params: Promise<{ battleSlug: string }> }) {
  const { battleSlug } = await params;
  if (battleSlug !== "hrt") return notFound();

  const matrix = buildMatrix();
  const summary = coverageSummary();
  const offersCount = matrix.length;

  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Treatments Hub Menopause Access Index",
    description:
      `A verified, dated record of how ${summary.totalProviders} US menopause telehealth providers compare on business model, published price, geographic coverage across ${JURISDICTION_COUNT} jurisdictions (50 states plus DC and Puerto Rico), and insurance acceptance. Every figure is read first-hand from the provider's own pages and dated; where a provider publishes no single price, the record says so rather than inventing one.`,
    url: CANONICAL,
    dateModified: VERIFIED,
    datePublished: "2026-12-24",
    temporalCoverage: VERIFIED.slice(0, 7),
    spatialCoverage: "United States",
    creator: { "@type": "Organization", name: "Treatments Hub", url: SITE_URL },
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    variableMeasured: [
      "Business model (cash subscription, insurance billing, hybrid)",
      "Published price basis (USD) or insurance-variable",
      "Geographic coverage (jurisdictions served)",
      "Insurance acceptance (accepts, does not accept, varies by plan)",
    ],
    keywords: [
      "menopause telehealth",
      "HRT access",
      "menopause provider comparison",
      "menopause insurance coverage",
      "online menopause care",
    ],
    // Machine-readable distributions so this is a complete, citable dataset:
    // one row per provider-offer as CSV, and the dated change log as RSS.
    distribution: [
      {
        "@type": "DataDownload",
        name: "Menopause Access Index (CSV)",
        encodingFormat: "text/csv",
        contentUrl: `${SITE_URL}${CSV_PATH}`,
      },
      {
        "@type": "DataDownload",
        name: "Menopause Access Index change feed (RSS)",
        encodingFormat: "application/rss+xml",
        contentUrl: `${SITE_URL}${FEED_PATH}`,
      },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    inLanguage: "en-US",
    dateModified: VERIFIED,
    isPartOf: { "@type": "WebSite", name: "Treatments Hub", url: SITE_URL },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "HRT & Menopause", item: VERTICAL_URL },
      { "@type": "ListItem", position: 3, name: "Menopause Access Index", item: CANONICAL },
    ],
  };

  const FAQS: { question: string; answer: string }[] = [
    {
      question: "What is the Menopause Access Index?",
      answer:
        `It is a verified, dated dataset comparing ${summary.totalProviders} US menopause telehealth providers — Winona, Evernow, Alloy, Midi Health, Maven Clinic and Gennev — on four facts: how each one gets paid, what it publishes for price, where it is confirmed to operate across ${JURISDICTION_COUNT} jurisdictions, and whether it accepts insurance. Every figure is read from the provider's own pages and dated. It carries no clinical or medical claims.`,
    },
    {
      question: "Which menopause providers accept insurance?",
      answer:
        "Of the six, Evernow, Midi Health, Maven Clinic and Gennev bill or accept insurance (commercial plans), while Winona and Alloy are self-pay only and do not bill insurance. An insurance-billing provider has no single up-front price a patient can be quoted; the cost is the plan copay, which varies by plan, deductible and network.",
    },
    {
      question: "How many states do online menopause providers cover?",
      answer:
        `Across the six providers we found at least one with confirmed availability in all ${JURISDICTION_COUNT} jurisdictions (50 states, plus DC and Puerto Rico). Individually: Evernow, Alloy and Midi confirm 50 states plus DC; Gennev confirms 50 states; Winona confirms 38 states plus Puerto Rico; Maven's state-by-state availability was not found publicly and is left unverified, which is not the same as unavailable.`,
    },
    {
      question: "How much does online menopause care cost?",
      answer:
        "It depends on the model. Winona lists per-treatment cash prices from $39 to $199 a month; Alloy from $39.99 to $100 a month; Evernow a membership of $35 to $49 a month plus insurance-billed visits. Self-pay visit fees where published are $250 initial / $150 follow-up (Midi), $140 per visit (Maven Hormone Care), and $250 / $199 for a Gennev doctor. Insurance-billed visits have no single published price.",
    },
    {
      question: "Is this medical advice?",
      answer:
        "No. The Menopause Access Index is a research dataset about access, price and coverage. It does not recommend a treatment, rank a provider as best, or offer any clinical guidance. Whether hormone therapy is right for you is a decision for you and a licensed clinician.",
    },
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "HRT & Menopause", href: "/hrt" }, { label: "Menopause Access Index" }]} />
          <span className="inline-block rounded-full bg-[#7A3B6B] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
            Treatments Hub original data
          </span>
          <h1 className="mt-3 text-[28px] font-extrabold text-[#191919] sm:text-[36px]">
            The Menopause Access Index
          </h1>
          <p className="mt-3 max-w-[700px] text-[16px] leading-relaxed text-gray-500">
            A dated, citable record of how {summary.totalProviders} US menopause telehealth providers
            compare on the four things that decide access: how each one gets paid, what it publishes for
            price, where it is confirmed to operate, and whether it accepts insurance. Every figure is
            read first-hand from the provider&rsquo;s own pages and dated. No clinical claims, no
            &ldquo;best&rdquo; provider.
          </p>
          <LastUpdated date={VERIFIED} className="mt-4" />
          <p className="mt-2 text-[12px] text-gray-400">
            Verified {longDate(VERIFIED)}
            {MENOPAUSE_LATEST_READ ? ` · latest read ${longDate(MENOPAUSE_LATEST_READ)}` : ""} ·{" "}
            {MENOPAUSE_CHANGELOG.length} logged changes
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
        {/* The short answer */}
        <section className="mb-10 rounded-xl border border-[#7A3B6B]/20 bg-[#7A3B6B]/5 p-5 sm:p-6">
          <h2 className="mb-2 text-[18px] font-bold text-[#191919]">The short answer</h2>
          <p className="text-[16px] leading-[1.75] sm:text-[15px] text-gray-700">
            Six US menopause telehealth providers split cleanly on money:{" "}
            <strong className="text-[#191919]">Winona and Alloy are cash-pay</strong>{" "}with published
            per-treatment prices (Winona $39&ndash;$199/mo, Alloy $39.99&ndash;$100/mo),{" "}
            <strong className="text-[#191919]">Evernow is hybrid</strong>{" "}($35&ndash;$49/mo membership plus
            insurance-billed visits), and{" "}
            <strong className="text-[#191919]">Midi, Maven and Gennev bill insurance</strong>, so their
            visit cost is a plan copay that varies and has no single published price. Between them, at
            least one provider is confirmed available in all {JURISDICTION_COUNT} jurisdictions (50
            states, plus DC and Puerto Rico). Verified {longDate(VERIFIED)}.
          </p>
        </section>

        {/* Methodology summary */}
        <section className="mb-10">
          <h2 className="mb-3 text-[22px] font-bold text-[#191919]">What this Index is, in one paragraph</h2>
          <p className="max-w-[720px] text-[16px] leading-[1.75] sm:text-[15px] text-gray-600">
            We read each provider&rsquo;s public pages once, on {longDate(VERIFIED)}, with no signup and
            no quiz, and recorded only what the provider itself states. Prices are entered exactly as
            published, with the condition attached (cadence, plan, per treatment). Where a provider bills
            insurance and therefore has no single price a patient can be quoted up front, we record that
            as &ldquo;varies by plan&rdquo; with the reason, never a fabricated &ldquo;from $X&rdquo;.
            Where a fact was not on a public page &mdash; Maven&rsquo;s state-by-state list, for one
            &mdash; we mark it unverified, which is not the same as unavailable. The full rules, and what
            every status means, are on the{" "}
            <Link href="/hrt/menopause-access-index/methodology" className="font-semibold text-[#7A3B6B] hover:underline">
              methodology page
            </Link>
            .
          </p>
        </section>

        {/* The comparison matrix */}
        <section className="mb-10" id="matrix">
          <h2 className="mb-2 text-[22px] font-bold text-[#191919]">
            How do the {summary.totalProviders} providers compare? The {offersCount}-offer matrix
          </h2>
          <p className="mb-5 max-w-[720px] text-[15px] leading-[1.7] text-gray-600">
            One row per published offer, because a single provider can carry more than one &mdash; an
            employer plan and a self-pay plan, or an insurance line and its self-pay sibling. A price
            that is not published (an insurance-billed visit) reads{" "}
            <strong className="text-[#191919]">&ldquo;Varies by plan&rdquo;</strong>, never $0 and never
            blank.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-[780px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-[12px] uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">Provider / offer</th>
                  <th className="px-4 py-3 font-semibold">Business model</th>
                  <th className="px-4 py-3 font-semibold">Price basis</th>
                  <th className="px-4 py-3 font-semibold">Coverage</th>
                  <th className="px-4 py-3 font-semibold">Insurance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 align-top">
                {matrix.map((r, i) => (
                  <tr key={`${r.providerId}-${r.offerName}`} className={i % 2 ? "bg-gray-50/50" : ""}>
                    <td className="px-4 py-3">
                      <span className="block font-semibold text-[#191919]">{r.providerName}</span>
                      <span className="mt-0.5 block text-[12px] text-gray-500">{r.offerName}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{r.businessModel}</td>
                    <td className="px-4 py-3">
                      <span className={`font-semibold ${r.isVaries ? "text-[#7A3B6B]" : "text-[#191919]"}`}>
                        {r.priceBasis}
                      </span>
                      {r.varianceNote ? (
                        <span className="mt-0.5 block text-[12px] leading-snug text-gray-500">{r.varianceNote}</span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{r.coverage}</td>
                    <td className="px-4 py-3 text-gray-600">{r.insurance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12.5px] text-gray-400">
            Source: Treatments Hub Menopause Access Index, {summary.totalProviders} providers read{" "}
            {longDate(VERIFIED)} from each provider&rsquo;s own pages. Prices and terms change; confirm
            current figures directly with each provider. Coverage counts only dated, confirmed
            availability; &ldquo;Not verified&rdquo; means we have not confirmed it, not that the service
            is unavailable.
          </p>
          <p className="mt-4 text-[14px] text-gray-700">
            Want to know who serves your state?{" "}
            <Link href="/hrt/menopause-access-index/state-explorer" className="font-semibold text-[#7A3B6B] hover:underline">
              Open the State Explorer
            </Link>{" "}
            for the full jurisdiction-by-jurisdiction map.
          </p>
        </section>

        {/* Coverage snapshot */}
        <section className="mb-10">
          <h2 className="mb-5 text-[22px] font-bold text-[#191919]">Coverage at a glance</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: `${summary.totalProviders}`, label: "Providers in the Index", sub: "Winona, Evernow, Alloy, Midi, Maven, Gennev" },
              { value: `${JURISDICTION_COUNT}`, label: "Jurisdictions reasoned about", sub: "50 states, plus DC and Puerto Rico" },
              { value: `${summary.providersWithVerifiedAvailability}`, label: "With verified geography", sub: "Maven's state list was not found publicly" },
              { value: `${summary.providersWithVerifiedPricing}`, label: "With a dated price record", sub: "Published price or insurance-variable, dated" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-gray-200 bg-white p-5">
                <div className="text-[26px] font-extrabold leading-none text-[#191919]">{s.value}</div>
                <div className="mt-2 text-[13.5px] font-semibold text-gray-700">{s.label}</div>
                <div className="mt-0.5 text-[12.5px] text-gray-500">{s.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10">
          <h2 className="mb-4 text-[22px] font-bold text-[#191919]">Questions people ask</h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <div key={f.question} className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="mb-1.5 text-[16px] font-bold text-[#191919]">{f.question}</h3>
                <p className="text-[15px] leading-[1.7] text-gray-600">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cite this */}
        <section className="mb-10">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-2 text-[16px] font-bold text-[#191919]">Cite this Index</h2>
            <p className="mb-3 text-[14px] text-gray-600">
              Writing about menopause telehealth access? You are welcome to cite the Menopause Access
              Index with a link. Suggested attribution:
            </p>
            <div className="rounded-lg bg-gray-50 p-4 text-[13.5px] leading-relaxed text-gray-700 ring-1 ring-gray-100">
              &ldquo;Menopause Access Index (2026),&rdquo; Treatments Hub.{" "}
              <span className="break-all text-[#7A3B6B]">{CANONICAL}</span>
            </div>
            <div className="mt-4 border-t border-gray-100 pt-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-gray-400">Grab the data</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a
                  href={CSV_PATH}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-[#7A3B6B] hover:border-[#7A3B6B]/40 hover:bg-[#7A3B6B]/5"
                >
                  Download the data (CSV)
                </a>
                <a
                  href={FEED_PATH}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-[#7A3B6B] hover:border-[#7A3B6B]/40 hover:bg-[#7A3B6B]/5"
                >
                  Subscribe to changes (RSS)
                </a>
              </div>
              <p className="mt-2 text-[12.5px] leading-snug text-gray-500">
                One row per provider-offer in the CSV, each carrying the citation line and the{" "}
                {longDate(VERIFIED)}{" "}verification date; the RSS feed carries every logged change, newest
                first. Insurance-billed offers read &ldquo;varies by plan&rdquo;, never a made-up price.
              </p>
            </div>
          </div>
        </section>

        {/* Where this fits */}
        <section>
          <h2 className="mb-4 text-[22px] font-bold text-[#191919]">Explore the data</h2>
          <p className="text-[16px] leading-[1.75] sm:text-[15px] text-gray-600">
            See who serves your state in the{" "}
            <Link href="/hrt/menopause-access-index/state-explorer" className="font-semibold text-[#7A3B6B] hover:underline">
              State Explorer
            </Link>
            , read how we verified every figure on the{" "}
            <Link href="/hrt/menopause-access-index/methodology" className="font-semibold text-[#7A3B6B] hover:underline">
              methodology page
            </Link>
            , or compare the clinics themselves across our{" "}
            <Link href="/hrt" className="font-semibold text-[#7A3B6B] hover:underline">
              HRT and menopause hub
            </Link>{" "}
            and the full set of{" "}
            <Link href="/hrt/reviews" className="font-semibold text-[#7A3B6B] hover:underline">
              provider reviews
            </Link>
            .
          </p>
          <p className="mt-6 text-[13px] text-gray-400">
            This page is a research dataset about access, price and coverage &mdash; general information,
            not medical advice, and not a ranking of which provider is best. Confirm current pricing,
            coverage and terms directly with each provider.
          </p>
        </section>
      </div>
    </div>
  );
}
