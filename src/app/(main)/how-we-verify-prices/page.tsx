import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Database, Download, FileSearch, Rss, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProviderSubmissionForm } from "@/components/provider-submission-form";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { PRICE_CHANGELOG, PRICE_INDEX_VERIFIED, PRICE_INDEX_LATEST_READ } from "@/lib/price-index";
import {
  CHANGES_CSV_PATH,
  CURRENT_CSV_PATH,
  FEED_PATH,
  HUB,
  TRACKER_PATH,
  currentRows,
  longDate,
} from "@/lib/price-feed";

export const revalidate = 60;

// ───── How we verify GLP-1 prices (methodology / E-E-A-T asset) ─────
// The public credibility page behind the price tracker and the Dataset. It
// states the verification standard in plain words — every price read first-hand
// on the provider's own site and dated per row, re-verified on a cadence,
// independent of any seller, auditable via the live tracker + CSV/RSS exports —
// and carries the provider-submission intake. Counts and the "last verified"
// date are derived from the index (currentRows, PRICE_INDEX_VERIFIED); no figure
// is typed in, so this page can't drift from the data. It does NOT change any
// price or ranking logic.

const PATH = "/weight-loss/how-we-verify-prices";
const CANONICAL = `${HUB}${PATH}`;
const PUBLISHED = "2026-12-21";

const TITLE = "How We Verify GLP-1 Prices: Our Independent Method";
const DESCRIPTION =
  "How Treatments Hub verifies online GLP-1 prices: every figure is read first-hand on each provider site and dated, independent of any seller, with a public log.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: { images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: CANONICAL, type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const ext = "font-semibold text-[#0C4B75] hover:underline";

export default async function HowWeVerifyPricesPage() {
  const rows = await currentRows();
  const providerCount = rows.length;
  const changeCount = PRICE_CHANGELOG.length;
  const verified = longDate(PRICE_INDEX_VERIFIED);
  const latestRead = longDate(PRICE_INDEX_LATEST_READ);

  const faqs: { question: string; answer: string }[] = [
    {
      question: "How do you verify GLP-1 prices?",
      answer: `We read every price first-hand on the provider's own website, or from a pricing notice the provider sent us, and record the date we read it and the condition attached to it. A figure is listed only after it is verified that way. We never copy a price from memory, an estimate, or another comparison site. The newest read of any provider in the index is ${latestRead}.`,
    },
    {
      question: "Are you paid to list or rank a provider?",
      answer: `No. Listing is editorial and free, and we are not a seller. A partnership or a submission never changes a price or a provider's place in the table. Rows marked "Partner" may earn us a commission if you sign up through our link; rows marked "Not a partner" earn us nothing. Neither affects the price shown or the order.`,
    },
    {
      question: "What does \"last verified\" mean on the tracker?",
      answer: `We bind one index-wide "last verified" date (${verified}) that moves only after a pass over every row. Between those passes, each row also shows its own "Price read" date, so a single-provider update never makes the whole index look freshly checked. A row read before the index-wide date is marked as an older read.`,
    },
    {
      question: "Can I download or audit this price data?",
      answer: `Yes. The live tracker lists every current price with its read date and a dated log of all ${changeCount} changes, and the same records are published as CSV and RSS exports anyone can check. We would rather show when a row was last read than hide a stale number.`,
    },
    {
      question: "Do these prices include insurance or manufacturer-direct pricing?",
      answer: `No. Every figure is a self-pay cash price listed on a telehealth provider's own site. We do not estimate insurance copays or manufacturer-direct programs. Compounded semaglutide and tirzepatide are not FDA-approved, and we label them that way wherever they appear.`,
    },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: [DEFAULT_OG_IMAGE.url],
    datePublished: PUBLISHED,
    // Guard so dateModified is never earlier than datePublished (the page was
    // published today, after the current index-wide verification date). Mirrors
    // cheapest-glp1's guard. The visible "last verified" body text stays bound to
    // PRICE_INDEX_VERIFIED; only this schema field is clamped.
    dateModified: PRICE_INDEX_VERIFIED > PUBLISHED ? PRICE_INDEX_VERIFIED : PUBLISHED,
    author: { "@type": "Organization", name: "Treatments Hub Research Team", url: `${HUB}/weight-loss/about` },
    publisher: {
      "@type": "Organization",
      name: "Treatments Hub",
      url: HUB,
      logo: { "@type": "ImageObject", url: "https://www.treatmentshub.com/treatmentshub.png" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${HUB}/weight-loss` },
      { "@type": "ListItem", position: 2, name: "How We Verify GLP-1 Prices", item: CANONICAL },
    ],
  };

  return (
    <div className="bg-gray-50">
      {[articleSchema, faqSchema, breadcrumbSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* ── Hero ── */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1040px] px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs items={[{ label: "Home", href: "/weight-loss" }, { label: "How We Verify GLP-1 Prices" }]} />
          <h1 className="max-w-[880px] text-[27px] font-extrabold leading-[1.15] text-[#191919] sm:text-[34px]">
            How we verify GLP-1 prices
          </h1>
          <p className="mt-3 max-w-[760px] text-[16px] leading-relaxed text-gray-500">
            The method behind our <Link href={TRACKER_PATH} className={ext}>GLP-1 price tracker</Link>. We track {providerCount}&nbsp;US
            telehealth providers and growing, read every price on the provider&rsquo;s own site, and date each one. We are
            not a seller, so a listing never changes a price or a ranking.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/70 px-4 py-2.5 text-[14px] font-semibold text-emerald-800">
            <ShieldCheck className="h-5 w-5 shrink-0" strokeWidth={2} />
            Prices last verified across every row:&nbsp;<time dateTime={PRICE_INDEX_VERIFIED}>{verified}</time>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1040px] px-4 py-10 text-[16px] leading-[1.75] text-gray-700 sm:px-6">
        {/* ── Short answer ── */}
        <div className="qa mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <strong className="mb-2 block text-[18px] text-[#191919]">The short answer</strong>
          <p>
            Every price in our index is read first-hand on the provider&rsquo;s own website and dated, one read date per
            row. We re-verify on a cadence and log every change with the before and after figure. We are independent, not
            a seller, so a partnership or a submission never moves a price or a ranking. The whole index was last verified
            end to end on {verified}, and every current price and change is downloadable as CSV and RSS.
          </p>
        </div>

        {/* ── First-hand and dated ── */}
        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="first-hand">
          <div className="mb-3 flex items-center gap-2">
            <FileSearch className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="first-hand" className="text-[22px] font-bold text-[#191919]">Every price is read first-hand and dated</h2>
          </div>
          <p className="mb-3">
            We read each price on the provider&rsquo;s own public page, or from a pricing notice the provider sent us, and
            record the date we read it alongside the exact condition attached to it: a promotion, a plan length, a prepaid
            term, a separate membership fee. That condition sits next to the price so a low headline figure is never
            mistaken for an all-in rate. If we cannot verify a figure, we leave it out and say so.
          </p>
          <p className="mb-3">
            Providers are not all read on the same day, and the tracker is honest about that. Each row shows its own
            &ldquo;Price read&rdquo; date; the newest read of any provider is currently {latestRead}. A row last read
            before the index-wide verification date is flagged as an older read, because its price may have moved since.
            We treat a visible read date as a feature, not an embarrassment.
          </p>
          <ul className="mb-3 list-disc space-y-1.5 pl-6 text-gray-600">
            <li>Read first-hand on the provider&rsquo;s own site, or from a dated pricing notice the provider sent.</li>
            <li>Dated per row, never a single sitewide &ldquo;updated&rdquo; stamp.</li>
            <li>The pricing condition recorded with the figure, in the provider&rsquo;s own words where it is a promotion.</li>
            <li>Nothing from memory, estimates, scraped feeds, or other comparison sites.</li>
          </ul>
        </section>

        {/* ── Re-verification cadence ── */}
        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="cadence">
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="cadence" className="text-[22px] font-bold text-[#191919]">How often do you re-verify?</h2>
          </div>
          <p className="mb-3">
            We re-read the index at least monthly, and sooner when we see a provider launch or change a promotion. One
            entry is logged per verified change, with the previous price, the new price and the date. We keep two separate
            dates on purpose: a single index-wide &ldquo;last verified&rdquo; date that moves only after a full pass over
            every row ({verified}), and a per-row read date that updates the moment we re-read that one provider. That
            split is why a single-provider update can never make the whole index look freshly checked.
          </p>
        </section>

        {/* ── Independence (the moat) ── */}
        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="independence">
          <div className="mb-3 flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="independence" className="text-[22px] font-bold text-[#191919]">We are independent, not a seller</h2>
          </div>
          <p className="mb-3">
            We do not sell medication. That is the difference between this tracker and a seller-run &ldquo;price
            index,&rdquo; which ranks the field it competes in. A listing, a partnership, or a provider submission never
            changes a price or a provider&rsquo;s place in the table. We list partner and non-partner providers side by
            side and label which is which: a &ldquo;Partner&rdquo; row may earn us a commission if you sign up through our
            link, a &ldquo;Not a partner&rdquo; row earns us nothing and carries no affiliate link at all.
          </p>
          <p className="mb-3">
            How that works in practice: when Pentides emailed us their pricing, we did not list it on their word. The row
            went in only after our own dated first-hand check of their live site, flagged as a non-partner with no
            affiliate link. A submission is a tip for our queue, never a shortcut past verification. You can read the
            fuller version in our <Link href="/weight-loss/editorial-standards" className={ext}>editorial standards</Link>{" "}
            and <Link href="/weight-loss/affiliate-disclosure" className={ext}>how we make money</Link>.
          </p>
        </section>

        {/* ── Auditable ── */}
        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="auditable">
          <div className="mb-3 flex items-center gap-2">
            <Database className="h-6 w-6 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="auditable" className="text-[22px] font-bold text-[#191919]">The data is auditable</h2>
          </div>
          <p className="mb-3">
            You do not have to take our word for any of this. The live{" "}
            <Link href={TRACKER_PATH} className={ext}>GLP-1 price tracker</Link> shows every current price with its read
            date, a transparency scorecard of observed business practices, and a dated log of all {changeCount} changes
            we have recorded, newest first. The same records are published as downloadable files:
          </p>
          <div className="mb-3 flex flex-wrap gap-2">
            <a href={FEED_PATH} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0C4B75] hover:border-[#0C4B75]/40 hover:bg-[#EEF3F8]">
              <Rss className="h-4 w-4" strokeWidth={2.25} />Change feed (RSS)
            </a>
            <a href={CURRENT_CSV_PATH} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0C4B75] hover:border-[#0C4B75]/40 hover:bg-[#EEF3F8]">
              <Download className="h-4 w-4" strokeWidth={2.25} />Current prices (CSV)
            </a>
            <a href={CHANGES_CSV_PATH} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0C4B75] hover:border-[#0C4B75]/40 hover:bg-[#EEF3F8]">
              <Download className="h-4 w-4" strokeWidth={2.25} />Change log (CSV)
            </a>
          </div>
          <p>
            In the current-prices file, <code className="text-[14px]">price_read_on</code>{" "}is the date that provider&rsquo;s
            price was last read, so one stale row is visible rather than hidden. If a price on a provider&rsquo;s site
            differs from ours, email <a href="mailto:contact@treatmentshub.com" className={ext}>contact@treatmentshub.com</a>{" "}
            and we will re-verify and log it.
          </p>
        </section>

        {/* ── What we do not claim ── */}
        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="not-claim">
          <h2 id="not-claim" className="mb-3 text-[22px] font-bold text-[#191919]">What this page does not claim</h2>
          <ul className="list-disc space-y-1.5 pl-6 text-gray-600">
            <li>
              <strong className="text-[#191919]">Not insurance or manufacturer-direct pricing.</strong> Every figure is a
              self-pay cash price listed on a telehealth provider&rsquo;s own site. We do not estimate insurance copays or
              manufacturer savings programs.
            </li>
            <li>
              <strong className="text-[#191919]">Compounded medicines are not FDA-approved.</strong> The semaglutide and
              tirzepatide prices we track are mostly for compounded versions, and compounded products are not
              FDA-approved. We label that wherever they appear and do not repeat providers&rsquo; efficacy claims.
            </li>
            <li>
              <strong className="text-[#191919]">Not a guarantee of today&rsquo;s price.</strong> Prices move. The read
              date on each row is how current that figure is; check the provider&rsquo;s own site before you buy.
            </li>
            <li>
              <strong className="text-[#191919]">Not medical advice.</strong> Price is one factor. A licensed clinician
              decides whether a medication and dose are right for you.
            </li>
          </ul>
        </section>

        {/* ── Provider submission intake ── */}
        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="submit">
          <h2 id="submit" className="mb-3 text-[22px] font-bold text-[#191919]">Providers: submit your pricing</h2>
          <p className="mb-4 text-gray-600">
            We are expanding coverage. If you run a US telehealth GLP-1 service and want to be considered for the tracker,
            send us your current pricing below. To be clear about what a submission is and is not: we verify every price
            independently on your own live site before we list anything, listing is editorial and free, and submitting
            does not buy placement or a higher ranking. It adds you to our verification queue, nothing more.
          </p>
          <ProviderSubmissionForm id="provider-submission-verify" />
        </section>

        {/* ── FAQ ── */}
        <section className="mb-4" aria-labelledby="faq">
          <h2 id="faq" className="mb-4 text-[22px] font-bold text-[#191919]">Frequently asked questions</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.question} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="text-[16px] font-bold text-[#191919]">{f.question}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-gray-600 [overflow-wrap:anywhere]">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
