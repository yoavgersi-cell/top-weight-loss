import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL = "https://www.treatmentshub.com/weight-loss/affiliate-disclosure";
const UPDATED = "2026-12-03";

export const metadata: Metadata = {
  title: "How We Make Money: Affiliate Disclosure",
  description:
    "Treatments Hub earns a commission when readers sign up with some providers through our links. What that pays for, what it can affect, and what it never changes.",
  alternates: { canonical: CANONICAL },
};

const ext = "font-semibold text-[#0C4B75] hover:underline";

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-2 text-3xl font-bold text-[#191919]">How we make money</h1>
      <p className="mb-8 text-[13px] text-gray-400">Affiliate disclosure. Last updated {UPDATED}</p>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          Treatments Hub is free to read. We earn money through affiliate links: when you click a link to a provider
          and then sign up, book a consultation or make a purchase, the provider may pay us a commission. It costs you
          nothing extra. This is how the site is funded.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-[#191919]">What the commission can affect</h2>
        <p>
          Which providers appear on the site, and the order and placement of listings, cards and links. Not every
          provider in this market is included.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-[#191919]">What it does not change</h2>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="text-[#191919]">Prices.</strong>{" "}
            We publish each provider&rsquo;s own listed rate, read
            from its site on a stated date. A commission never adds to or lowers a price you see here.
          </li>
          <li>
            <strong className="text-[#191919]">Editorial scores and verdicts.</strong>{" "}
            They follow the published method
            on <Link href="/weight-loss/how-we-rank" className={ext}>how we rank</Link>.
          </li>
          <li>
            <strong className="text-[#191919]">Medical statements.</strong> They are checked under our{" "}
            <Link href="/medical-review-policy" className={ext}>medical review policy</Link>, which is separate from
            any commercial relationship.
          </li>
          <li>
            <strong className="text-[#191919]">Complaints and limitations.</strong>{" "}
            We report them factually, whether or
            not the provider is a partner.
          </li>
        </ul>

        <h2 className="pt-4 text-xl font-semibold text-[#191919]">How to recognise an affiliate link</h2>
        <p>
          Buttons and links that send you to a provider are affiliate links, and they are marked{" "}
          <code className="rounded bg-gray-100 px-1 text-[14px]">rel=&quot;sponsored nofollow&quot;</code> in the page
          code. A short disclosure appears near them on pages that carry provider links, and the footer of every page
          links here.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-[#191919]">Questions</h2>
        <p>
          Read our <Link href="/weight-loss/editorial-standards" className={ext}>editorial standards</Link> and the
          full <Link href="/weight-loss/disclaimer" className={ext}>disclaimer</Link>, or write to{" "}
          <a href="mailto:contact@treatmentshub.com" className={ext}>contact@treatmentshub.com</a>.
        </p>
      </div>
    </div>
  );
}
