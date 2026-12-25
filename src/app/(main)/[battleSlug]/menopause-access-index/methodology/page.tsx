import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LastUpdated } from "@/components/last-updated";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import {
  MENOPAUSE_PROVIDERS,
  MENOPAUSE_PRICING,
  MENOPAUSE_CHANGELOG,
  MENOPAUSE_INDEX_VERIFIED,
  MENOPAUSE_LATEST_READ,
  JURISDICTION_COUNT,
  coverageSummary,
  pricingIsHonest,
  menopauseProvider,
  accessChangeId,
} from "@/lib/menopause-access-index";
import { FEED_PATH, CSV_PATH } from "@/lib/menopause-feed";

export const revalidate = 3600;

export const generateStaticParams = () => [{ battleSlug: "hrt" }];

const SITE_URL = "https://www.treatmentshub.com";
const VERTICAL_URL = `${SITE_URL}/hrt`;
const INDEX_URL = `${VERTICAL_URL}/menopause-access-index`;
const CANONICAL = `${INDEX_URL}/methodology`;
const VERIFIED = MENOPAUSE_INDEX_VERIFIED ?? "2026-12-24";

const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const TITLE = "Menopause Access Index Methodology & Data Sources (2026)";
const DESCRIPTION =
  "How we verified the Menopause Access Index: first-hand dated reads, what null and not-verified mean, the cash-vs-insurance distinction, and the full change log.";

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

export default async function MethodologyPage({ params }: { params: Promise<{ battleSlug: string }> }) {
  const { battleSlug } = await params;
  if (battleSlug !== "hrt") return notFound();

  const summary = coverageSummary();
  const allHonest = MENOPAUSE_PRICING.every(pricingIsHonest);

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
      { "@type": "ListItem", position: 3, name: "Menopause Access Index", item: INDEX_URL },
      { "@type": "ListItem", position: 4, name: "Methodology", item: CANONICAL },
    ],
  };

  const FAQS: { question: string; answer: string }[] = [
    {
      question: "What does not-verified mean in this Index?",
      answer:
        "Not-verified is the default state for any fact we have not checked on a public page. It means we have not confirmed it, never that the service is unavailable. Only a confirmed-unavailable status, set from a dated source, is a real negative. We never count a not-verified row as coverage.",
    },
    {
      question: "Why does a provider show no price?",
      answer:
        "A provider that bills insurance has no single up-front price a patient can be quoted; the cost is the plan copay, which varies by plan, deductible and network. For those offers we record the price fields as empty and show 'varies by plan' with the reason, rather than inventing a 'from $X'. Where the same provider also publishes a self-pay fee, that real number lives on its own separate offer row.",
    },
    {
      question: "How often is the Index updated?",
      answer:
        `The pilot was read in one pass on ${longDate(VERIFIED)}. Every later change to a record is logged with its date and source in the change log on this page, so the history can be audited rather than overwritten.`,
    },
    {
      question: "Does a provider pay to be included?",
      answer:
        "No. Commercial relationships are tracked separately from inclusion and never decide who is in the Index or what a record says. Every provider in the pilot is marked pending for both inclusion and affiliate status.",
    },
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "HRT & Menopause", href: "/hrt" },
              { label: "Menopause Access Index", href: "/hrt/menopause-access-index" },
              { label: "Methodology" },
            ]}
          />
          <h1 className="text-[28px] font-extrabold text-[#191919] sm:text-[36px]">
            How the Menopause Access Index is built
          </h1>
          <p className="mt-3 max-w-[680px] text-[16px] leading-relaxed text-gray-500">
            This is the trust page. It states exactly how every figure in the Index was gathered, what
            each status means, and why an insurance-billing provider carries no single price. If you want
            to cite the Index, start here.
          </p>
          <LastUpdated date={VERIFIED} className="mt-4" />
          <p className="mt-2 text-[12px] text-gray-400">
            Verified {longDate(VERIFIED)}
            {MENOPAUSE_LATEST_READ ? ` · latest read ${longDate(MENOPAUSE_LATEST_READ)}` : ""}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[900px] px-4 py-10 sm:px-6">
        {/* How we verified */}
        <section className="mb-10">
          <h2 className="mb-3 text-[22px] font-bold text-[#191919]">How we verified each figure</h2>
          <div className="space-y-3 text-[16px] leading-[1.75] sm:text-[15px] text-gray-600">
            <p>
              We read each provider&rsquo;s public pages once, on {longDate(VERIFIED)}, with no account,
              no quiz and no checkout. We recorded only what the provider itself states, with the source
              page and the read date attached to every observation. Nothing here is entered from memory,
              inference or a third-party summary.
            </p>
            <p>
              Prices are entered exactly as published, with the condition the provider attaches &mdash;
              billing cadence, plan length, or a per-treatment line. A price is never stored without that
              condition. Geographic coverage is taken from the provider&rsquo;s own state list or
              locations page. Insurance facts are kept as three separate ideas: whether the provider
              accepts insurance at all, which networks it names, and &mdash; never asserted here &mdash;
              whether a given patient is covered.
            </p>
            <p>
              The pilot covers {summary.totalProviders} providers &mdash; Winona, Evernow, Alloy, Midi
              Health, Maven Clinic and Gennev &mdash; across {JURISDICTION_COUNT} jurisdictions (50
              states, plus DC and Puerto Rico). Inclusion in the Index is still under operator review;
              populating a provider&rsquo;s data does not mean it has been selected.
            </p>
          </div>
        </section>

        {/* What the statuses mean */}
        <section className="mb-10">
          <h2 className="mb-3 text-[22px] font-bold text-[#191919]">What null and &ldquo;not verified&rdquo; mean</h2>
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-[12px] uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">What it means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 align-top">
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919]">confirmed_available</td>
                  <td className="px-4 py-3 text-gray-600">A dated read confirmed the provider serves this jurisdiction. Only these count as coverage.</td>
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="px-4 py-3 font-semibold text-[#191919]">confirmed_unavailable</td>
                  <td className="px-4 py-3 text-gray-600">A dated source confirmed the provider does not serve it. The only real negative. None in the pilot.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919]">not_verified</td>
                  <td className="px-4 py-3 text-gray-600">We have not checked. It is never read as a negative and never counted as coverage. Maven&rsquo;s state-by-state list sits here.</td>
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="px-4 py-3 font-semibold text-[#191919]">null (price)</td>
                  <td className="px-4 py-3 text-gray-600">The provider publishes no number for that field. Shown as &ldquo;varies by plan&rdquo; with the reason, never as $0 or blank.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Cash vs insurance */}
        <section className="mb-10">
          <h2 className="mb-3 text-[22px] font-bold text-[#191919]">Cash price vs insurance-variable</h2>
          <div className="space-y-3 text-[16px] leading-[1.75] sm:text-[15px] text-gray-600">
            <p>
              A cash-subscription provider publishes a number a patient can be quoted, so its price fields
              carry that figure with its date and source. An insurance-billing provider does not: the
              out-of-pocket cost is the plan copay, which depends on the plan, the deductible and the
              network. Forcing a &ldquo;from $X&rdquo; onto that provider would be a fabricated price, so
              we leave the price fields empty, mark the offer insurance-variable, and record why it
              varies.
            </p>
            <p>
              When an insurance-billing provider also lists a self-pay fee for patients who do not use
              insurance &mdash; Midi&rsquo;s $250 / $150, Maven Hormone Care&rsquo;s $140 per visit,
              Gennev&rsquo;s $250 / $199 &mdash; that is a real, datable number, so it lives on its own
              separate offer row and is never presented as the typical in-network price. The same
              structure lets one provider hold more than one offer (an employer plan and a self-pay plan)
              without flattening them into a single misleading figure.
            </p>
            <p className="rounded-lg bg-gray-50 p-4 text-[14px] text-gray-700 ring-1 ring-gray-100">
              Integrity check: every one of the {MENOPAUSE_PRICING.length} pricing offers in the Index{" "}
              {allHonest ? "passes" : "must pass"} the automated honesty guard &mdash; an
              insurance-variable offer may carry no number of any kind, and any offer that declares no
              published price must say so. {allHonest ? "All pass." : "A failing row is a data error."}
            </p>
          </div>
        </section>

        {/* Providers read */}
        <section className="mb-10">
          <h2 className="mb-3 text-[22px] font-bold text-[#191919]">Providers and sources read</h2>
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-[12px] uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3 font-semibold">Provider</th>
                  <th className="px-4 py-3 font-semibold">Source read</th>
                  <th className="px-4 py-3 font-semibold">Read date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 align-top">
                {MENOPAUSE_PROVIDERS.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-semibold text-[#191919]">{p.name}</td>
                    <td className="px-4 py-3">
                      <a href={p.website} target="_blank" rel="noopener noreferrer" className="break-all text-[#7A3B6B] hover:underline">
                        {p.website.replace(/^https?:\/\//, "")}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{p.lastVerified ? longDate(p.lastVerified) : "Not verified"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[12.5px] text-gray-400">
            Each provider&rsquo;s individual price, coverage and insurance observations carry their own
            source URL and date inside the Index data.
          </p>
        </section>

        {/* Change log */}
        <section id="change-log" className="mb-10 scroll-mt-20">
          <h2 className="mb-3 text-[22px] font-bold text-[#191919]">Change log</h2>
          <p className="mb-5 text-[14px] text-gray-500">
            Every verified change to a record is logged here with its date and source. The first entries
            record the pilot population. Subscribe to this log as an{" "}
            <a href={FEED_PATH} className="font-semibold text-[#7A3B6B] hover:underline">RSS feed</a>, or{" "}
            <a href={CSV_PATH} className="font-semibold text-[#7A3B6B] hover:underline">download the full Index as CSV</a>{" "}
            (one row per provider-offer).
          </p>
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <ol className="divide-y divide-gray-100">
              {MENOPAUSE_CHANGELOG.map((entry, i) => (
                <li key={i} id={`change-log-${accessChangeId(entry)}`} className="flex scroll-mt-24 flex-col gap-1 px-5 py-4 sm:flex-row sm:gap-5">
                  <div className="shrink-0 sm:w-[160px]">
                    <p className="text-[12.5px] font-semibold text-gray-400 [font-variant-numeric:tabular-nums]">{longDate(entry.date)}</p>
                    <p className="text-[14px] font-bold text-[#191919]">{menopauseProvider(entry.providerId)?.name ?? entry.providerId}</p>
                    <p className="text-[11px] uppercase tracking-wide text-gray-400">{entry.kind}</p>
                  </div>
                  <div className="text-[15px] leading-[1.7] text-gray-600">
                    <p>{entry.change}</p>
                    <p className="mt-1 text-[12px] text-gray-400">
                      Source:{" "}
                      <a href={entry.source} target="_blank" rel="noopener noreferrer" className="break-all text-[#7A3B6B] hover:underline">
                        {entry.source.replace(/^https?:\/\//, "")}
                      </a>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10">
          <h2 className="mb-4 text-[22px] font-bold text-[#191919]">Methodology questions</h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <div key={f.question} className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="mb-1.5 text-[16px] font-bold text-[#191919]">{f.question}</h3>
                <p className="text-[15px] leading-[1.7] text-gray-600">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-[22px] font-bold text-[#191919]">Back to the data</h2>
          <p className="text-[16px] leading-[1.75] sm:text-[15px] text-gray-600">
            Return to the{" "}
            <Link href="/hrt/menopause-access-index" className="font-semibold text-[#7A3B6B] hover:underline">
              Menopause Access Index
            </Link>{" "}
            and its comparison matrix, open the{" "}
            <Link href="/hrt/menopause-access-index/state-explorer" className="font-semibold text-[#7A3B6B] hover:underline">
              State Explorer
            </Link>
            , or read how we research clinics across our{" "}
            <Link href="/weight-loss/how-we-rank" className="font-semibold text-[#7A3B6B] hover:underline">
              ranking methodology
            </Link>
            .
          </p>
          <p className="mt-6 text-[13px] text-gray-400">
            The Menopause Access Index is a research dataset about access, price and coverage. It carries
            no clinical or medical claims and is not medical advice.
          </p>
        </section>
      </div>
    </div>
  );
}
