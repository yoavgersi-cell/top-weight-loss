import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Users, PenLine } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContributorAvatar } from "@/components/contributor-avatar";
import {
  HUB_ORIGIN,
  CONTRIBUTORS,
  contributorDisplayName,
  contributorPath,
} from "@/data/contributors";

// ─────────────────────────────────────────────────────────────────────────────
// /contributors - the expert contributor directory. Noindex,follow until it
// holds real, verified contributors (there are none yet): a thin or empty
// directory should not be in the index. Flip to indexable once CONTRIBUTORS has
// published people. A contributor is NOT a medical reviewer - this page links to
// /contribute and is kept distinct from /medical-review-policy and /reviewers.
// JSON-LD is added by the discoverability pass, not here.
// ─────────────────────────────────────────────────────────────────────────────

const CANONICAL = `${HUB_ORIGIN}/contributors`;
const TITLE = "Contributors | Treatments Hub Expert Network";
const DESCRIPTION =
  "The healthcare professionals, researchers and patient advocates who contribute expert articles and commentary to Treatments Hub. Learn how to join the network.";

// Index the directory once it holds at least one verified contributor with a
// published contribution (same bar as a profile page); otherwise stay noindex so
// a thin or empty directory never ships to the index.
const hasIndexableContributor = CONTRIBUTORS.some(
  (c) => c.verified && c.contributions.length > 0,
);

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: hasIndexableContributor ? undefined : { index: false, follow: true },
};

const link = "font-semibold text-[#0C4B75] hover:underline";

export default function ContributorsPage() {
  const hasContributors = CONTRIBUTORS.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full" style={{ backgroundColor: "#0C2740" }}>
        <div className="mx-auto max-w-[1000px] px-4 pt-4 pb-10 sm:px-6 sm:py-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contributors" }]} theme="dark" />
          <p className="mb-2 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#8FB8F0]">
            <Users className="h-3.5 w-3.5" strokeWidth={2.25} />
            Expert contributor network
          </p>
          <h1 className="text-[28px] font-bold leading-[1.12] text-white sm:text-[38px]">Contributors</h1>
          <p className="mt-4 max-w-[760px] text-[15px] leading-[1.65] text-white/80 sm:text-[17px]">
            Treatments Hub publishes expert articles, professional commentary and research contributions from
            healthcare professionals, researchers and patient advocates. Published contributors appear here with their
            verified credentials and the pieces they have written. Contributors are not medical reviewers.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
        {hasContributors ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {CONTRIBUTORS.map((c) => (
              <Link
                key={c.id}
                href={contributorPath(c)}
                className="group rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-[#3B7CE0]/40"
              >
                <div className="flex items-start gap-3.5">
                  <ContributorAvatar image={c.image} name={contributorDisplayName(c)} size={56} className="mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="text-[18px] font-bold text-[#191919] group-hover:text-[#2f68c0]">{contributorDisplayName(c)}</h2>
                      {/* Clinical "verified" tick only - a non-clinical
                          contributor (founder/developer) carries no medical
                          verification badge. */}
                      {c.verified && !c.nonClinical && <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-600" strokeWidth={2} />}
                    </div>
                    <p className="mt-0.5 text-[13.5px] font-medium text-[#0C4B75]">{c.role}</p>
                    {c.affiliation && <p className="text-[13px] text-gray-500">{c.affiliation}</p>}
                  </div>
                </div>
                <p className="mt-3 text-[14px] leading-[1.6] text-gray-600">{c.bio}</p>
                {c.expertise.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.expertise.map((e) => (
                      <span key={e} className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[12px] font-semibold text-gray-700">{e}</span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center sm:p-12">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF1FB] text-[#3B7CE0]">
              <PenLine className="h-6 w-6" strokeWidth={2} />
            </div>
            <h2 className="text-[22px] font-bold text-[#191919]">Be among the first contributors</h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] leading-[1.7] text-gray-600">
              The network is new and open. Published contributors will be listed here with their verified credentials,
              areas of expertise and the pieces they have written. If you are a healthcare professional, researcher or
              patient advocate, this is the moment to help shape it.
            </p>
            <Link
              href="/contribute"
              className="mt-6 inline-flex h-[46px] items-center gap-2 rounded-lg bg-[#3B7CE0] px-5 text-[14.5px] font-bold text-white transition-colors hover:bg-[#2f68c0]"
            >
              See how to contribute
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </Link>
          </div>
        )}

        <p className="mt-8 text-[13.5px] leading-relaxed text-gray-500">
          Want to join? Read <Link href="/contribute" className={link}>how to contribute</Link>. A contributor writes
          articles, gives quoted commentary or helps with research, and is distinct from our{" "}
          <Link href="/medical-review-policy" className={link}>medical reviewers</Link>, who check the accuracy of
          medical statements.
        </p>
      </div>
    </div>
  );
}
