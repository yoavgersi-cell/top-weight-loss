import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LastUpdated } from "@/components/last-updated";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { StateExplorer, type ExplorerRow } from "./explorer";
import {
  MENOPAUSE_INDEX_VERIFIED,
  JURISDICTION_COUNT,
  providersByState,
  providersWithUnverifiedGeography,
  menopauseProvider,
} from "@/lib/menopause-access-index";

export const revalidate = 3600;

export const generateStaticParams = () => [{ battleSlug: "hrt" }];

const SITE_URL = "https://www.treatmentshub.com";
const VERTICAL_URL = `${SITE_URL}/hrt`;
const INDEX_URL = `${VERTICAL_URL}/menopause-access-index`;
const CANONICAL = `${INDEX_URL}/state-explorer`;
const VERIFIED = MENOPAUSE_INDEX_VERIFIED ?? "2026-12-24";

const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const TITLE = "Menopause Provider State Explorer: Who Serves You?";
const DESCRIPTION =
  "Pick a state and see which of 6 verified menopause telehealth providers confirm they serve it. Covers all 52 jurisdictions: 50 states, plus DC and Puerto Rico.";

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

// Providers with a public hrt review page get a link; the rest render as text
// so no internal link points at a page that does not exist.
const REVIEW_HREF: Record<string, string> = {
  winona: "/hrt/reviews/winona",
  midi: "/hrt/reviews/midi",
};

export default async function StateExplorerPage({ params }: { params: Promise<{ battleSlug: string }> }) {
  const { battleSlug } = await params;
  if (battleSlug !== "hrt") return notFound();

  const coverage = providersByState();
  const rows: ExplorerRow[] = coverage.map((c) => ({
    code: c.code,
    name: c.name,
    kind: c.kind,
    providers: c.providerIds.map((id) => ({
      id,
      name: menopauseProvider(id)?.name ?? id,
      reviewHref: REVIEW_HREF[id] ?? null,
    })),
  }));

  const unverified = providersWithUnverifiedGeography().map((id) => menopauseProvider(id)?.name ?? id);

  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Treatments Hub Menopause Provider Coverage by Jurisdiction",
    description:
      `A verified map of which US menopause telehealth providers confirm availability in each of ${JURISDICTION_COUNT} jurisdictions (50 states, plus DC and Puerto Rico). Derived from dated, confirmed availability reads; a provider whose geography was not found publicly is reported as unverified, not as unavailable.`,
    url: CANONICAL,
    dateModified: VERIFIED,
    datePublished: "2026-12-24",
    spatialCoverage: "United States",
    creator: { "@type": "Organization", name: "Treatments Hub", url: SITE_URL },
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    variableMeasured: ["Confirmed provider availability per jurisdiction"],
    keywords: ["menopause telehealth by state", "HRT availability", "online menopause providers by state"],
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
      { "@type": "ListItem", position: 3, name: "Menopause Access Index", item: INDEX_URL },
      { "@type": "ListItem", position: 4, name: "State Explorer", item: CANONICAL },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "HRT & Menopause", href: "/hrt" },
              { label: "Menopause Access Index", href: "/hrt/menopause-access-index" },
              { label: "State Explorer" },
            ]}
          />
          <h1 className="text-[28px] font-extrabold text-[#191919] sm:text-[36px]">
            Menopause provider State Explorer
          </h1>
          <p className="mt-3 max-w-[700px] text-[16px] leading-relaxed text-gray-500">
            Pick a jurisdiction to see which of the six indexed menopause telehealth providers confirm
            they serve it. The full map below covers all {JURISDICTION_COUNT} jurisdictions &mdash; 50
            states, plus DC and Puerto Rico &mdash; and is listed in full whether or not you filter.
          </p>
          <LastUpdated date={VERIFIED} className="mt-4" />
        </div>
      </div>

      <div className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
        <section className="mb-8 rounded-xl border border-[#7A3B6B]/20 bg-[#7A3B6B]/5 p-5 sm:p-6">
          <h2 className="mb-2 text-[18px] font-bold text-[#191919]">How to read this</h2>
          <p className="text-[15px] leading-[1.7] text-gray-700">
            A provider is listed for a jurisdiction only when it carries a dated, confirmed-available
            read there. Evernow, Alloy and Midi confirm 50 states plus DC; Gennev confirms 50 states;
            Winona confirms 38 states plus Puerto Rico.
            {unverified.length > 0 ? (
              <>
                {" "}
                <strong className="text-[#191919]">{unverified.join(", ")}</strong>&rsquo;s state-by-state
                availability was not found on a public page, so it is left unverified and does not appear
                in the rows below &mdash; that is not the same as being unavailable there.
              </>
            ) : null}
          </p>
        </section>

        <section className="mb-10">
          <StateExplorer rows={rows} />
          <p className="mt-3 text-[12.5px] text-gray-400">
            Source: Treatments Hub Menopause Access Index, read {longDate(VERIFIED)} from each
            provider&rsquo;s own pages. Confirm current availability directly with the provider before
            you rely on it.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-[22px] font-bold text-[#191919]">Keep exploring</h2>
          <p className="text-[16px] leading-[1.75] sm:text-[15px] text-gray-600">
            Back to the full{" "}
            <Link href="/hrt/menopause-access-index" className="font-semibold text-[#7A3B6B] hover:underline">
              Menopause Access Index
            </Link>{" "}
            and its price-and-insurance matrix, how we verified every figure on the{" "}
            <Link href="/hrt/menopause-access-index/methodology" className="font-semibold text-[#7A3B6B] hover:underline">
              methodology page
            </Link>
            , or the clinics themselves on our{" "}
            <Link href="/hrt/reviews" className="font-semibold text-[#7A3B6B] hover:underline">
              HRT provider reviews
            </Link>
            .
          </p>
          <p className="mt-6 text-[13px] text-gray-400">
            General information about provider availability, not medical advice. Availability can change;
            confirm directly with each provider.
          </p>
        </section>
      </div>
    </div>
  );
}
