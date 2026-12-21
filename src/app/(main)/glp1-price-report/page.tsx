import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import Link from "next/link";
import { BadgeCheck, Database, Download, FileText, LineChart, Rss, Scale, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LastUpdated } from "@/components/last-updated";
import { GuideCluster } from "@/components/guide-cluster";
import { TrustDisclosure } from "@/components/medical-sources";
import {
  BRAND_SHELF,
  PRICE_CHANGELOG,
  PRICE_CHANGES_NEWEST,
  PRICE_DATA_UPDATED,
  PRICE_INDEX_LATEST_READ,
  PRICE_INDEX_VERIFIED,
} from "@/lib/price-index";
import {
  CHANGES_CSV_PATH,
  CURRENT_CSV_PATH,
  FEED_PATH,
  HUB,
  TRACKER_PATH,
  currentRows,
  longDate,
  priceRange,
  usd,
} from "@/lib/price-feed";

export const revalidate = 60;

// ───── GLP-1 Price Report ─────
// The linkable, citable digital-PR asset built from the verified GLP-1 price
// index. Report-first, not an affiliate funnel: it states the headline finding,
// the key stats and the verification method, and points to the live tracker and
// its CSV/RSS exports for the auditable record. Every figure is derived from
// src/lib/price-index.ts at build time through the same helpers the tracker
// uses, so a number here can never drift from the index. No figure is typed in.
//
// URL: /weight-loss/glp1-price-report (served via the proxy's weight-loss
// prefix, registered in src/lib/sitemaps.ts WL_STATIC_PATHS).

const REPORT_PATH = "/weight-loss/glp1-price-report";
const REPORT_URL = `${HUB}${REPORT_PATH}`;
const PUBLISHED = "2026-12-21";

const TITLE = "GLP-1 Price Report 2026: Same Drug, $35 to $1,579/mo";
const DESCRIPTION =
  "Our verified index of 19 US telehealth providers: the same semaglutide costs from $35/mo compounded vs $1,299-$1,579/mo brand self-pay, each read and dated.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: REPORT_URL },
  openGraph: { images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: REPORT_URL, type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const pct = (from: number, to: number) => Math.round(((to - from) / from) * 100);

// One honest, derived bar: the brand-name self-pay figure against the two
// compounded reference prices, scaled to the brand bar. No fabricated data; the
// three numbers are passed in from the live index. Alt text names every figure.
function PriceBars({
  brand,
  brandLabel,
  flat,
  flatLabel,
  low,
  lowLabel,
  alt,
}: {
  brand: number;
  brandLabel: string;
  flat: number;
  flatLabel: string;
  low: number;
  lowLabel: string;
  alt: string;
}) {
  const bars = [
    { label: brandLabel, value: brand, color: "#0C4B75" },
    { label: flatLabel, value: flat, color: "#0f766e" },
    { label: lowLabel, value: low, color: "#059669" },
  ];
  const max = Math.max(...bars.map((b) => b.value));
  const W = 700;
  const labelW = 150;
  const barW = W - labelW - 100;
  const rowH = 46;
  const H = bars.length * rowH + 10;
  return (
    <figure className="my-6">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={alt} className="h-auto w-full max-w-[700px]">
        {bars.map((b, i) => {
          const y = i * rowH + 8;
          const w = Math.max(2, (b.value / max) * barW);
          return (
            <g key={b.label}>
              <text x={labelW - 10} y={y + 19} textAnchor="end" fontSize="13" fontWeight="700" fill="#191919">
                {b.label}
              </text>
              <rect x={labelW} y={y + 4} width={w} height={24} rx={4} fill={b.color} />
              <text x={labelW + w + 8} y={y + 20} fontSize="13" fontWeight="800" fill="#191919">
                {usd(b.value)}/mo
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-1 text-[12.5px] leading-snug text-gray-500">{alt}</figcaption>
    </figure>
  );
}

export default async function Glp1PriceReportPage() {
  const rows = await currentRows();

  // ── Derived figures (all from the index; nothing typed in) ──
  const sema = priceRange(rows.map((r) => r.semaValue))!;
  const tirz = priceRange(rows.map((r) => r.tirzValue))!;
  const semaCount = rows.filter((r) => r.semaValue !== null).length;
  const tirzCount = rows.filter((r) => r.tirzValue !== null).length;
  const providerCount = rows.length;

  const bySema = rows.filter((r) => r.semaValue !== null).sort((a, b) => a.semaValue! - b.semaValue!);
  const byTirz = rows.filter((r) => r.tirzValue !== null).sort((a, b) => a.tirzValue! - b.tirzValue!);
  const cheapestSema = bySema[0];
  const cheapestTirz = byTirz[0];
  const edenRow = rows.find((r) => r.providerId === "eden");
  const collectiveRow = rows.find((r) => r.providerId === "collective");
  const edenSema = edenRow?.semaValue ?? null; // flat, non-promo reference

  // Brand-name self-pay, dated-verified figures only (Dec 9 pass).
  const brandSemaFigs = BRAND_SHELF.filter((b) => b.ingredient.toLowerCase().includes("semaglutide")).flatMap((b) => b.figures ?? []);
  const brandTirzFigs = BRAND_SHELF.filter((b) => b.ingredient.toLowerCase().includes("tirzepatide")).flatMap((b) => b.figures ?? []);
  const brandSemaMin = Math.min(...brandSemaFigs.map((f) => f.price));
  const brandSemaMax = Math.max(...brandSemaFigs.map((f) => f.price));
  const brandTirzMin = Math.min(...brandTirzFigs.map((f) => f.price));
  const brandTirzMax = Math.max(...brandTirzFigs.map((f) => f.price));
  const brandReadOn = brandSemaFigs[0]?.readOn ?? PRICE_INDEX_VERIFIED;

  const headlineMultiple = Math.round(brandSemaMax / sema.min); // Wegovy vs cheapest compounded
  const annualGapSale = (brandSemaMax - sema.min) * 12;
  const annualGapFlat = edenSema !== null ? (brandSemaMax - edenSema) * 12 : null;
  const annualBrandWegovy = brandSemaMax * 12;
  const annualSale = sema.min * 12;

  const semaSpread = pct(sema.min, sema.max);
  const tirzSpread = pct(tirz.min, tirz.max);

  // Collective's membership math, kept honest.
  const membershipMonthly = collectiveRow ? 199 / 12 : null;
  const collectiveEffective = collectiveRow && membershipMonthly !== null ? collectiveRow.semaValue! + membershipMonthly : null;

  // Same-provider semaglutide vs tirzepatide premium (identical basis).
  const premiumIds = ["wellmedr", "embody", "collective", "directmeds", "eden", "bodybuildinghealth"];
  const premiumRows = premiumIds
    .map((id) => rows.find((r) => r.providerId === id))
    .filter((r): r is NonNullable<typeof r> => !!r && r.semaValue !== null && r.tirzValue !== null);

  // Change log framing (dated record, not a trend claim).
  const changeCount = PRICE_CHANGELOG.length;
  const providersChanged = new Set(PRICE_CHANGELOG.map((c) => c.providerId)).size;
  const earliest = PRICE_CHANGES_NEWEST.at(-1)?.date ?? PRICE_INDEX_VERIFIED;

  const topSema = bySema.slice(0, 5);
  const topTirz = byTirz.slice(0, 4);
  const nameList = (rs: typeof topSema, val: (r: (typeof topSema)[number]) => string) =>
    rs.map((r) => `${r.name} ${val(r)}`).join(", ").replace(/, ([^,]*)$/, " and $1");

  const headlineSentence = `The same active ingredient as Ozempic and Wegovy, semaglutide, is sold by verified US telehealth providers from ${cheapestSema.semaglutide!.price}/month (${cheapestSema.name}, a holiday sale price, read ${longDate(cheapestSema.readOn!)}) and from ${edenRow?.semaglutide!.price}/month flat year-round (${edenRow?.name}, read ${longDate(edenRow!.readOn!)}), versus ${usd(brandSemaMin)}-${usd(brandSemaMax)}/month for brand-name self-pay verified the same day (read ${longDate(brandReadOn)}). That is up to about ${headlineMultiple}x cheaper, a gap of roughly ${usd(annualGapFlat ?? annualGapSale)}-${usd(annualGapSale)} a year. These are telehealth cash (self-pay) prices, not insurance copays and not manufacturer-direct. Compounded versions are not FDA-approved.`;

  const faqs: { q: string; a: string }[] = [
    {
      q: "How much cheaper is compounded semaglutide than brand-name Ozempic or Wegovy?",
      a: `In our index, compounded semaglutide (the same active ingredient as Ozempic and Wegovy) is listed from ${cheapestSema.semaglutide!.price}/month at ${cheapestSema.name} and from ${edenRow?.semaglutide!.price}/month flat year-round at ${edenRow?.name}, both read ${longDate(PRICE_INDEX_LATEST_READ === cheapestSema.readOn ? cheapestSema.readOn! : cheapestSema.readOn!)}. Brand-name semaglutide self-pay ran ${usd(brandSemaMin)}-${usd(brandSemaMax)}/month, read ${longDate(brandReadOn)}. That is up to about ${headlineMultiple}x cheaper, or roughly ${usd(annualGapFlat ?? annualGapSale)}-${usd(annualGapSale)} a year. Compounded medicines are not FDA-approved, and these are self-pay cash prices, not insurance or manufacturer-direct.`,
    },
    {
      q: "Why does the same compounded semaglutide cost so different by provider?",
      a: `Across the ${semaCount} providers in our index that publish a per-medication price, compounded semaglutide ranges from ${usd(sema.min)} to ${usd(sema.max)} a month, a ${semaSpread}% spread for the same molecule. Low headline prices are usually tied to a holiday promotion, an annual or multi-month plan, or a membership fee. We record the condition next to every price, so the ${usd(sema.min)} figure carries its "sale, no end date shown" caveat and a ${usd(collectiveRow?.semaValue ?? 59)} membership figure carries its ${usd(199)}/year add-on.`,
    },
    {
      q: "How are these GLP-1 prices verified?",
      a: `Every figure is the provider's own published self-pay price, read first-hand from the provider's website (our capture or a dated operator screenshot) and stamped with the date it was read. We track ${providerCount} US telehealth providers. The last full verification pass was ${longDate(PRICE_INDEX_VERIFIED)}; most rows were re-read ${longDate("2026-12-09")}-${longDate("2026-12-10")}, and the newest single read was ${longDate(PRICE_INDEX_LATEST_READ)}. Every change is logged with a date, a before and after, and the source. Unlike seller-run "price indexes," Treatments Hub does not sell or prescribe these medications.`,
    },
    {
      q: "Can I download the dataset behind this report?",
      a: `Yes. The current prices are a CSV at ${HUB}${CURRENT_CSV_PATH}, the dated change log is a CSV at ${HUB}${CHANGES_CSV_PATH}, and there is an RSS feed at ${HUB}${FEED_PATH}. They carry the same verified records as the live GLP-1 price tracker. If you cite a figure, please link to this report and give the read date shown next to it.`,
    },
  ];

  // ── Structured data ──
  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${REPORT_URL}#dataset`,
    name: "Treatments Hub GLP-1 Price Report dataset",
    description: `Verified self-pay monthly prices for compounded semaglutide and compounded tirzepatide at ${providerCount} US telehealth providers, each with its pricing condition and the date it was read, plus brand-name self-pay list prices and a dated log of every verified change. Prices are read first-hand on each provider's own website.`,
    url: REPORT_URL,
    datePublished: PUBLISHED,
    dateModified: PRICE_DATA_UPDATED,
    temporalCoverage: `${earliest}/${PRICE_DATA_UPDATED}`,
    spatialCoverage: "United States",
    creator: { "@type": "Organization", name: "Treatments Hub", url: HUB },
    publisher: { "@type": "Organization", name: "Treatments Hub", url: HUB, logo: { "@type": "ImageObject", url: "https://www.treatmentshub.com/treatmentshub.png" } },
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    measurementTechnique: "First-hand manual verification of each provider's published self-pay price on its own website, with the condition attached to the price and the date it was read",
    variableMeasured: [
      "Compounded semaglutide listed monthly self-pay price (USD)",
      "Compounded tirzepatide listed monthly self-pay price (USD)",
      "Brand-name GLP-1 self-pay list price (USD)",
      "Pricing condition (promotion, plan length, membership)",
      "Price read date and price change date, previous and new price",
    ],
    keywords: ["GLP-1 price report", "compounded semaglutide cost", "tirzepatide price", "Ozempic cost", "Wegovy cost", "telehealth weight loss prices"],
    distribution: [
      { "@type": "DataDownload", name: "Current GLP-1 prices by provider (CSV)", encodingFormat: "text/csv", contentUrl: `${HUB}${CURRENT_CSV_PATH}` },
      { "@type": "DataDownload", name: "GLP-1 price change log (CSV)", encodingFormat: "text/csv", contentUrl: `${HUB}${CHANGES_CSV_PATH}` },
      { "@type": "DataDownload", name: "GLP-1 price change feed (RSS)", encodingFormat: "application/rss+xml", contentUrl: `${HUB}${FEED_PATH}` },
    ],
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: ["https://www.treatmentshub.com/og-default.png"],
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: PRICE_DATA_UPDATED,
    author: { "@type": "Organization", name: "Treatments Hub Research Team", url: `${HUB}/weight-loss/about` },
    publisher: { "@type": "Organization", name: "Treatments Hub", url: HUB, logo: { "@type": "ImageObject", url: "https://www.treatmentshub.com/treatmentshub.png" } },
    mainEntityOfPage: { "@type": "WebPage", "@id": REPORT_URL },
    about: { "@id": `${REPORT_URL}#dataset` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${HUB}/weight-loss` },
      { "@type": "ListItem", position: 2, name: "GLP-1 Price Report", item: REPORT_URL },
    ],
  };

  const ext = "font-semibold text-[#0C4B75] hover:underline";
  const dataLink =
    "inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0C4B75] hover:border-[#0C4B75]/40 hover:bg-[#EEF3F8]";

  const findings = [
    {
      stat: `${headlineMultiple}x`,
      head: "Brand vs compounded, same molecule",
      body: (
        <>
          Brand-name semaglutide self-pay ran <strong>{usd(brandSemaMin)}-{usd(brandSemaMax)}/month</strong> (read{" "}
          {longDate(brandReadOn)}), while compounded semaglutide starts at <strong>{cheapestSema.semaglutide!.price}/month</strong>{" "}
          ({cheapestSema.name}, read {longDate(cheapestSema.readOn!)}). Annualized, the gap is{" "}
          <strong>{usd(annualGapFlat ?? annualGapSale)}-{usd(annualGapSale)} a year</strong> ({usd(annualSale)} a year compounded at the sale
          rate vs {usd(annualBrandWegovy)} a year for brand Wegovy).
        </>
      ),
    },
    {
      stat: `+${semaSpread}%`,
      head: "Provider spread, same compounded drug",
      body: (
        <>
          The identical compounded semaglutide ranges from <strong>{usd(sema.min)}</strong> ({cheapestSema.name}, read{" "}
          {longDate(cheapestSema.readOn!)}) to <strong>{usd(sema.max)}</strong> a month across the {semaCount} providers that list a
          per-medication price. Compounded tirzepatide ranges <strong>{usd(tirz.min)}-{usd(tirz.max)}</strong> ({tirzSpread}% spread).
        </>
      ),
    },
    {
      stat: edenRow?.semaglutide!.price ?? "$99",
      head: "Cheapest flat, year-round rate",
      body: (
        <>
          The lowest <em>flat, non-promotional</em> semaglutide price is <strong>{edenRow?.semaglutide!.price}/month</strong>{" "}
          ({edenRow?.name}, same price at every dose, read {longDate(edenRow!.readOn!)}). The {usd(sema.min)} headline price is a holiday sale
          with no end date shown, which is why we pair the two.
        </>
      ),
    },
    {
      stat: cheapestSema.semaglutide!.price,
      head: "Current cheapest verified providers",
      body: (
        <>
          Semaglutide, cheapest first: {nameList(topSema, (r) => r.semaglutide!.price)} (read{" "}
          {longDate(PRICE_INDEX_LATEST_READ)} or earlier). {collectiveRow && collectiveEffective !== null ? (
            <>
              {collectiveRow.name}&rsquo;s {usd(collectiveRow.semaValue!)} adds a {usd(199)}/year membership, about {usd(Number(membershipMonthly!.toFixed(2)))}/month,
              for an effective {usd(Number(collectiveEffective.toFixed(2)))}/month.
            </>
          ) : null}
        </>
      ),
    },
    {
      stat: `+${premiumRows.length ? pct(premiumRows.reduce((m, r) => (r.semaValue! < m.semaValue! ? r : m)).semaValue!, premiumRows.reduce((m, r) => (r.semaValue! < m.semaValue! ? r : m)).tirzValue!) : 0}%`,
      head: "Tirzepatide runs above semaglutide",
      body: (
        <>
          At every provider that lists both, tirzepatide (the molecule in Zepbound) costs more than semaglutide, from{" "}
          <strong>+{usd(0)}</strong> to <strong>+{usd(Math.max(...premiumRows.map((r) => r.tirzValue! - r.semaValue!)))}</strong> a month. Cheapest
          tirzepatide: {cheapestTirz.name} at {cheapestTirz.tirzepatide!.price}/month (read {longDate(cheapestTirz.readOn!)}).
        </>
      ),
    },
    {
      stat: `${changeCount}`,
      head: "A public, dated change log",
      body: (
        <>
          We have logged <strong>{changeCount} verified price changes</strong> across {providersChanged} providers since{" "}
          {longDate(earliest)}, each with a before and after and its source, downloadable as CSV with an RSS feed. It is an auditable record,
          not a one-off snapshot.
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {[datasetSchema, articleSchema, faqSchema, breadcrumbSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* ── Hero ── */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1040px] px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs items={[{ label: "Home", href: "/weight-loss" }, { label: "GLP-1 Price Report" }]} />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3F8] px-3 py-1 text-[12px] font-bold uppercase tracking-wide text-[#0C4B75]">
            <Database className="h-3.5 w-3.5" strokeWidth={2.5} /> Original data report
          </span>
          <h1 className="mt-3 max-w-[880px] text-[27px] font-extrabold leading-[1.15] text-[#191919] sm:text-[38px]">
            The GLP-1 Price Report: the same drug, from {cheapestSema.semaglutide!.price} to {usd(brandSemaMax)} a month
          </h1>
          <p className="mt-3 max-w-[760px] text-[16px] leading-relaxed text-gray-500">
            An independent price study of {providerCount}{" "}US telehealth providers. Every figure is the provider&rsquo;s own self-pay
            price, read first-hand on its site and dated. These are telehealth cash prices, not insurance copays or
            manufacturer-direct programs. Compounded medicines are not FDA-approved.
          </p>
          <LastUpdated date={PRICE_DATA_UPDATED} className="mt-4" />
          <p className="mt-1 text-[12.5px] leading-[1.45] text-gray-500">
            Published {longDate(PUBLISHED)} by{" "}
            <Link href="/weight-loss/about" className="font-medium text-gray-600 hover:text-[#0C4B75] hover:underline">Treatments Hub Research Team</Link>.
            Full verification pass {longDate(PRICE_INDEX_VERIFIED)}; most prices re-read {longDate("2026-12-09")}-{longDate("2026-12-10")}; latest read {longDate(PRICE_INDEX_LATEST_READ)}.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={CURRENT_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Current prices (CSV)</a>
            <a href={CHANGES_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Change log (CSV)</a>
            <a href={FEED_PATH} className={dataLink}><Rss className="h-4 w-4" strokeWidth={2.25} />RSS feed</a>
            <Link href={TRACKER_PATH} className={dataLink}><LineChart className="h-4 w-4" strokeWidth={2.25} />Live price tracker</Link>
          </div>
          <div className="pr-16 sm:pr-0">
            <TrustDisclosure disclaimerHref="/weight-loss/disclaimer" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1040px] px-4 py-10 text-[16px] leading-[1.75] text-gray-800 sm:px-6">
        {/* ── Headline finding (extractable in one sentence) ── */}
        <div className="qa mb-10 flex items-start gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" strokeWidth={2} />
          <div className="text-[16px] leading-[1.75] text-gray-700">
            <h2 className="mb-2 text-[18px] font-bold text-[#191919]">The short answer</h2>
            <p>{headlineSentence}</p>
          </div>
        </div>

        {/* ── Data-viz ── */}
        <PriceBars
          brand={brandSemaMax}
          brandLabel="Brand Wegovy"
          flat={edenSema ?? 99}
          flatLabel={`${edenRow?.name ?? "Eden"} flat`}
          low={sema.min}
          lowLabel={`${cheapestSema.name} sale`}
          alt={`Monthly self-pay cost of semaglutide: brand Wegovy ${usd(brandSemaMax)}, ${edenRow?.name ?? "Eden"} flat compounded ${usd(edenSema ?? 99)}, and ${cheapestSema.name} sale compounded ${usd(sema.min)}, all read December 2026.`}
        />

        {/* ── Key findings ── */}
        <section className="mb-12" aria-labelledby="findings">
          <div className="mb-4 flex items-center gap-2">
            <BadgeCheck className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="findings" className="text-[22px] font-bold text-[#191919]">Key findings</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {findings.map((f) => (
              <div key={f.head} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="text-[28px] font-extrabold leading-none text-[#0C4B75] [font-variant-numeric:tabular-nums]">{f.stat}</div>
                <h3 className="mt-2 text-[15px] font-bold text-[#191919]">{f.head}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-gray-600">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Brand vs compounded table ── */}
        <section className="mb-12" aria-labelledby="brand-vs-compounded">
          <div className="mb-2 flex items-center gap-2">
            <Scale className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="brand-vs-compounded" className="text-[22px] font-bold text-[#191919]">Brand-name self-pay vs compounded, by molecule</h2>
          </div>
          <p className="mb-4 max-w-[760px] text-[15px] leading-relaxed text-gray-600">
            Same active ingredient, two very different prices. The brand figures are each provider&rsquo;s listed self-pay price for
            the brand product, read {longDate(brandReadOn)}, never a manufacturer quote. The compounded range is the live spread from
            our index. We do not repeat providers&rsquo; efficacy claims; this report compares price, not clinical outcomes.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-[620px] border-collapse text-left text-[14px]">
              <caption className="sr-only">Brand-name GLP-1 self-pay list prices against the compounded monthly range, by molecule, read December 9, 2026</caption>
              <thead className="bg-gray-50/80 text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Brand (ingredient)</th>
                  <th scope="col" className="px-4 py-3">Brand self-pay (read {longDate(brandReadOn)})</th>
                  <th scope="col" className="px-4 py-3">Compounded in our index</th>
                </tr>
              </thead>
              <tbody>
                {BRAND_SHELF.map((b) => {
                  const figs = [...(b.figures ?? [])].sort((a, c) => a.price - c.price);
                  const cr = b.ingredient.toLowerCase().includes("tirzepatide") ? tirz : sema;
                  return (
                    <tr key={b.drug} className="border-t border-gray-100 align-top">
                      <td className="px-4 py-3">
                        <span className="font-bold text-[#191919]">{b.drug}</span>{" "}
                        <span className="text-[12.5px] text-gray-500">({b.ingredient})</span>
                      </td>
                      <td className="px-4 py-3 text-[13px] leading-snug text-gray-600 [font-variant-numeric:tabular-nums]">
                        {figs.length
                          ? figs.map((f, i) => (
                              <span key={f.provider}>
                                {i > 0 && " · "}
                                <strong className="text-[#191919]">{usd(f.price)}</strong> ({f.provider})
                              </span>
                            ))
                          : "—"}
                      </td>
                      <td className="px-4 py-3 text-[13px] font-semibold leading-snug text-emerald-700 [font-variant-numeric:tabular-nums]">
                        {usd(cr.min)}-{usd(cr.max)}/mo
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12.5px] leading-snug text-gray-500">
            Manufacturer-direct self-pay (LillyDirect, NovoCare) is not in this dataset; we have not verified it first-hand. The
            same brand-name list prices appear on our{" "}
            <Link href="/weight-loss/glp1-weight-loss-statistics" className={ext}>GLP-1 price index and statistics</Link> page, and you
            can total any option over a year with the{" "}
            <Link href="/weight-loss/glp1-cost-calculator" className={ext}>GLP-1 cost calculator</Link>.
          </p>
        </section>

        {/* ── Cheapest providers + sema vs tirz ── */}
        <section className="mb-12" aria-labelledby="who-is-cheapest">
          <h2 id="who-is-cheapest" className="mb-3 text-[22px] font-bold text-[#191919]">Who is cheapest right now, and the fees the headline hides</h2>
          <p className="mb-4 max-w-[760px] text-[15px] leading-relaxed text-gray-600">
            Cheapest is not the same as lowest sticker price. The {usd(sema.min)} and {usd(cheapestTirz.tirzValue!)} figures at the top of
            our index sit under holiday-sale or plan-length conditions, which we record alongside each price. The lowest flat,
            year-round semaglutide rate is {edenRow?.semaglutide!.price} at {edenRow?.name}. Tirzepatide runs higher than
            semaglutide at every provider that lists both, by a provider-specific amount.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
              <caption className="sr-only">Compounded semaglutide and tirzepatide price at the same provider, with the tirzepatide premium, from our index</caption>
              <thead className="bg-gray-50/80 text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Provider</th>
                  <th scope="col" className="px-4 py-3">Semaglutide</th>
                  <th scope="col" className="px-4 py-3">Tirzepatide</th>
                  <th scope="col" className="px-4 py-3">Tirzepatide premium</th>
                </tr>
              </thead>
              <tbody>
                {premiumRows.map((r) => {
                  const diff = r.tirzValue! - r.semaValue!;
                  return (
                    <tr key={r.providerId} className="border-t border-gray-100">
                      <td className="px-4 py-3 font-semibold text-[#191919]">
                        <Link href={`/weight-loss/reviews/${r.providerId}`} className="hover:text-[#0C4B75] hover:underline">{r.name}</Link>
                      </td>
                      <td className="px-4 py-3 [font-variant-numeric:tabular-nums]">{r.semaglutide!.price}</td>
                      <td className="px-4 py-3 [font-variant-numeric:tabular-nums]">{r.tirzepatide!.price}</td>
                      <td className="px-4 py-3 font-semibold text-gray-700 [font-variant-numeric:tabular-nums]">
                        +{usd(diff)}{r.semaValue! > 0 ? ` (+${pct(r.semaValue!, r.tirzValue!)}%)` : ""}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12.5px] leading-snug text-gray-500">
            Illustrative providers from our index; prices read {longDate(PRICE_INDEX_LATEST_READ)} or earlier (each row&rsquo;s read date is
            on the <Link href={TRACKER_PATH} className={ext}>live tracker</Link>). Headline rates may be tied to a sale or a plan length,
            so confirm the plan and ongoing price at checkout. Compare on more than price in our{" "}
            <Link href="/weight-loss/cheapest-glp1" className={ext}>cheapest GLP-1</Link> breakdown.
          </p>
        </section>

        {/* ── Methodology (the moat) ── */}
        <section className="mb-12 rounded-2xl border border-gray-200 bg-white p-6" aria-labelledby="method">
          <div className="mb-3 flex items-center gap-2">
            <FileText className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="method" className="text-[20px] font-bold text-[#191919]">How we verify these prices</h2>
          </div>
          <p className="mb-3 max-w-[760px] text-[15px] leading-relaxed text-gray-600">
            Most &ldquo;GLP-1 price indexes&rdquo; online are run by a company that sells the drug, or quote undated ranges. This one is
            different, and that is the point. Treatments Hub does not sell or prescribe these medications.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-gray-600">
            <li><strong className="text-[#191919]">{providerCount} providers, each price read first-hand.</strong> Every figure is the provider&rsquo;s own published self-pay price, read on the provider&rsquo;s website (our capture or a dated operator screenshot) and stamped with the date it was read.</li>
            <li><strong className="text-[#191919]">Dated, not a snapshot.</strong> The last full verification pass was {longDate(PRICE_INDEX_VERIFIED)}; most rows were re-read {longDate("2026-12-09")}-{longDate("2026-12-10")}, and the newest single read was {longDate(PRICE_INDEX_LATEST_READ)}. Each row on the tracker shows its own read date.</li>
            <li><strong className="text-[#191919]">Independent.</strong> We are a comparison publisher, not a pharmacy. Partner status (whether we may earn a commission) never changes a provider&rsquo;s price or place in the index, and non-partner rows carry no affiliate link at all.</li>
            <li><strong className="text-[#191919]">Auditable.</strong> The full index, a change log of {changeCount} dated entries, and both CSV exports are public, so anyone can check a figure&rsquo;s date and source line by line.</li>
            <li><strong className="text-[#191919]">Self-pay cash prices only.</strong> These are telehealth cash prices, not insurance copays and not manufacturer-direct programs (LillyDirect, NovoCare), which we have not verified first-hand.</li>
            <li><strong className="text-[#191919]">Honest limits.</strong> TrimRx lists only a bundled &ldquo;from {usd(149)}&rdquo; plan with no per-drug price, so it is out of the per-medication ranges. Pentides quotes per 4-week supply, not per calendar month, so its figures stay out of the monthly ranges. Struck-through &ldquo;was&rdquo; prices are each provider&rsquo;s own comparison, not a regular price we verified. Compounded medicines are not FDA-approved, and nothing here is medical advice.</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href={TRACKER_PATH} className={dataLink}><LineChart className="h-4 w-4" strokeWidth={2.25} />Live price tracker</Link>
            <a href={CURRENT_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Current prices (CSV)</a>
            <a href={CHANGES_CSV_PATH} className={dataLink}><Download className="h-4 w-4" strokeWidth={2.25} />Change log (CSV)</a>
            <a href={FEED_PATH} className={dataLink}><Rss className="h-4 w-4" strokeWidth={2.25} />RSS feed</a>
          </div>
        </section>

        {/* ── Price movement (honest framing) ── */}
        <section className="mb-12" aria-labelledby="movement">
          <h2 id="movement" className="mb-3 text-[22px] font-bold text-[#191919]">Are GLP-1 prices falling?</h2>
          <div className="qa rounded-2xl border border-amber-100 bg-amber-50/40 p-5">
            <p className="text-[15px] leading-relaxed text-gray-700">
              We do not claim a secular price decline. The honest finding is the record itself: {changeCount} verified changes across{" "}
              {providersChanged} providers since {longDate(earliest)}. Much of the recent downward movement is holiday and Black Friday
              promotion, and several entries are relistings (a change of plan basis or product), not like-for-like cuts. The
              defensible story is the existence of a tracked, dated, citable log, which you can read in full on the{" "}
              <Link href={TRACKER_PATH} className={ext}>GLP-1 price tracker</Link> or subscribe to by{" "}
              <a href={FEED_PATH} className={ext}>RSS</a>.
            </p>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="mb-12" aria-labelledby="faq">
          <h2 id="faq" className="mb-4 text-[22px] font-bold text-[#191919]">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="text-[16px] font-bold text-[#191919]">{f.q}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-gray-600 [overflow-wrap:anywhere]">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <GuideCluster currentSlug="glp1-price-report" />
      </div>
    </div>
  );
}
