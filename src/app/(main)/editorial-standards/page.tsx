import type { Metadata } from "next";
import Link from "next/link";

const CANONICAL = "https://www.treatmentshub.com/weight-loss/editorial-standards";
const UPDATED = "2026-12-03";

export const metadata: Metadata = {
  title: "Editorial Standards & Corrections Policy",
  description:
    "How the Treatments Hub research team verifies facts, dates its sources, separates editorial from commercial decisions, and corrects errors. How to report a mistake.",
  alternates: { canonical: CANONICAL },
};

const ext = "font-semibold text-[#0C4B75] hover:underline";

export default function EditorialStandardsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-2 text-3xl font-bold text-[#191919]">Editorial standards and corrections</h1>
      <p className="mb-8 text-[13px] text-gray-400">Last updated {UPDATED}</p>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          Pages on Treatments Hub are written by the Treatments Hub Research Team, a team byline rather than an
          individual. Medical statements are checked by the reviewers named in our{" "}
          <Link href="/medical-review-policy" className={ext}>medical review policy</Link>. This page sets out the
          standards every page is held to.
        </p>

        <p>
          <strong className="text-[#191919]">Who is responsible for this content:</strong> the Treatments Hub
          Research Team is the accountable editorial owner and publisher of the content on this site. It is a
          collective team byline, not a single named individual, and it is separate from the medical reviewers, who
          only check medical statements and do not decide which providers appear or how they rank. Reach the team at{" "}
          <a href="mailto:contact@treatmentshub.com" className={ext}>contact@treatmentshub.com</a>.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-[#191919]">How we verify facts</h2>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            Prices are each provider&rsquo;s own published rate, read from its site and dated. We do not estimate or
            quote a price from memory, and when we cannot verify a figure we leave it out.
          </li>
          <li>
            Health claims cite a primary source where one exists: an FDA label or communication, a published trial, or
            a medical-society guideline, with the date we read it.
          </li>
          <li>
            Trial results are described as averages at the trial&rsquo;s own assessment point, never as a timeline any
            reader should expect. Compounded medicines are described as not FDA-approved.
          </li>
          <li>
            Quoted community posts are labelled as the opinions of their authors and are not treated as medical
            evidence.
          </li>
        </ul>

        <h2 className="pt-4 text-xl font-semibold text-[#191919]">Independence from commercial relationships</h2>
        <p>
          We earn commissions from some providers, as explained in{" "}
          <Link href="/weight-loss/affiliate-disclosure" className={ext}>how we make money</Link>. Scores and verdicts
          follow the method on <Link href="/weight-loss/how-we-rank" className={ext}>how we rank</Link>, and medical
          review is separate from any partnership.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-[#191919]">Keeping pages current</h2>
        <p>
          Dates come from the record that changed: a price check moves the price date, a medical review moves the
          review date. A review date is recorded only when a review actually took place, and it is removed when the
          medical content is rewritten until the new version is reviewed.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-[#191919]">Corrections</h2>
        <p>
          If something on the site is wrong or out of date, email{" "}
          <a href="mailto:contact@treatmentshub.com" className={ext}>contact@treatmentshub.com</a>{" "}
          with the page
          address and the statement in question. We check it against the provider&rsquo;s own site or the primary
          source, correct the page if it is wrong, and log the change like any other. Confirmed medical errors are
          corrected and the page is re-reviewed.
        </p>
        <p>
          Qualified healthcare professionals, researchers and patient advocates can contribute
          articles, expert commentary or research to Treatments Hub, subject to editorial review and
          credential verification &mdash; see <Link href="/contribute" className={ext}>write for us</Link>.
        </p>
        <p>
          See also our <Link href="/weight-loss/about" className={ext}>about page</Link> and{" "}
          <Link href="/weight-loss/disclaimer" className={ext}>disclaimer</Link>.
        </p>
      </div>
    </div>
  );
}
