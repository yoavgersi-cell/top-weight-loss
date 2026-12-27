import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { getExtraPageReviewers, getPageReview, reviewerPath, type Reviewer } from "@/data/reviewers";
import { ReviewerBubble, type ReviewerBubbleData } from "@/components/reviewer-bubble";

// ───── Article author & expert-review bar ─────
// The byline that sits under the H1/intro on every content page, built to read
// like a modern editorial publication rather than an affiliate strip:
//   1. Author    — "Written by Treatments Hub Research Team" (the writer, set
//                  apart from the reviewers; the "Updated <date>" above it is
//                  printed by the page template).
//   2. Reviewers — each professional reviewer as a small block (headshot, role
//                  label, name + credentials, review date). Desktop lays the
//                  blocks side by side; phones stack them, all text aligned in
//                  one column (no indentation/stepping). Each reviewer keeps its
//                  OWN role label - a nutrition reviewer is never grouped under
//                  "Medically reviewed by".
//   3. Fact-check — a compact secondary editorial line below the reviewer row.
//   4. "How we review" link at the bottom.
// Decided by the review log (operator decision): the bar renders only for a page
// with a real REVIEW_LOG or EXTRA_PAGE_REVIEWERS entry; an unlogged page shows a
// single plain writer credit (author, not a reviewer fallback) and emits no
// reviewedBy / lastReviewed. A reviewer flagged noBylinePhoto (Francheska
// Capistrano) shows no photo here or in the bubble; her profile page keeps it.
// LinkedIn marks were removed from the bar (operator: visual noise); the bubble
// popup still carries the link. `writerCredit={false}` turns off the author line
// where a template prints its own byline.

// Pages that print their own "Written by" line next to the bar.
const OWN_WRITER_CREDIT = new Set<string>(["/weight-loss/glp1-price-changes"]);

// The bubble's narrative, per reviewer: written for a reader deciding whether
// to trust the page, in plain words. Facts match the reviewer record and the
// profile page; nothing here claims a credential the record does not carry.
const BUBBLE_PARAGRAPHS: Record<string, string[]> = {
  "francheska-capistrano": [
    "Francheska Capistrano is a licensed Medical Laboratory Scientist (a Registered Medical Technologist) with a Master of Public Health from the University of Essex. Her training is in clinical laboratory medicine and in epidemiology and biostatistics, which is to say in how diagnostic tests, trial results and population statistics are produced, and where they go wrong.",
    "Before reviewing for Treatments Hub she coordinated international clinical trials, where her work was protocol compliance, clinical documentation and data review: checking that what a study recorded matched what its protocol required. She has also written and reviewed evidence-based health content for physicians and patients, from research summaries to patient education materials.",
    "On this site she reads every medical and scientific statement in our guides, reviews and comparisons against the cited trials, labels and regulators, and flags anything the evidence does not support, including outdated figures and loose terminology. She has no part in choosing providers, setting prices or rankings, or in any commercial partnership, so her review is independent of what a page recommends.",
  ],
};

function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function MedicalReviewBar({
  path,
  writer = "Treatments Hub Research Team",
  className = "",
  compact = false,
  writerCredit = true,
}: {
  /** Hub content path used for the review-log lookup, e.g. "/weight-loss/reviews/embody". */
  path: string;
  /** Author credit shown alongside the reviewer. */
  writer?: string;
  className?: string;
  /** Single-line variant for index pages and the hub landing. */
  compact?: boolean;
  /** Turns off the author line where the template prints its own byline. */
  writerCredit?: boolean;
}) {
  const pageReview = getPageReview(path);
  // A lead reviewer (flagged in EXTRA_PAGE_REVIEWERS) is the primary medical
  // reviewer; the page's logged reviewer then moves to the fact-check line.
  const leadExtra = getExtraPageReviewers(path).find((x) => x.lead && x.reviewedAt);
  // Nutrition reviewers (nutritionists, not prescribing clinicians) always keep
  // their own "Nutrition guidance reviewed by" label.
  const nutritionReviewers = getExtraPageReviewers(path).filter((x) => x.role === "nutrition" && x.reviewedAt);
  const review = leadExtra
    ? ({ reviewedAt: leadExtra.reviewedAt, reviewerProfile: leadExtra } as unknown as NonNullable<typeof pageReview>)
    : pageReview;
  const secondary = leadExtra && pageReview ? pageReview.reviewerProfile : null;
  const reviewer: Reviewer | undefined = review?.reviewerProfile;
  if (!reviewer) {
    if (!writerCredit || OWN_WRITER_CREDIT.has(path)) return null;
    return (
      <p className={`text-[12.5px] leading-[1.45] text-gray-500 ${className}`} data-writer-credit>
        Written by <Link href="/weight-loss/about" className="font-medium text-gray-600 hover:text-[#0C4B75] hover:underline">{writer}</Link>
      </p>
    );
  }

  // Everything a reviewer's bubble needs, as plain data (client component). A
  // reviewer flagged noBylinePhoto carries no image, so the popup shows no
  // portrait either (the profile page still has it).
  const makeBubble = (r: Reviewer, reviewedAt?: string): ReviewerBubbleData => ({
    name: r.name,
    credentials: r.credentials,
    jobTitle: r.jobTitle,
    headline: r.headline,
    paragraphs: BUBBLE_PARAGRAPHS[r.slug] ?? [r.shortBio],
    scope: r.scope,
    qualifications: [...r.licensure.map((l) => l.title), ...r.education.map((e) => `${e.degree}, ${e.school}`)],
    specialties: r.specialties,
    since: r.since,
    image: r.noBylinePhoto ? undefined : { thumb: r.image.thumb, webp: r.image.webp },
    profileHref: reviewerPath(r),
    linkedin: r.linkedin,
    reviewedAt,
    reviewedLabel: reviewedAt ? formatDate(reviewedAt) : undefined,
  });

  const nameOf = (r: Reviewer) => (
    <>
      {r.name}
      {r.credentials.length > 0 && <span className="whitespace-nowrap">, {r.credentials.join(", ")}</span>}
    </>
  );
  const portraitOf = (r: Reviewer, size: 28 | 44) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={r.image.thumb}
      alt={`${r.name}, ${r.jobTitle}`}
      width={size}
      height={size}
      className={
        size === 28
          ? "h-7 w-7 rounded-full object-cover ring-1 ring-gray-200"
          : "h-10 w-10 rounded-full object-cover ring-1 ring-gray-200 sm:h-11 sm:w-11"
      }
      loading="lazy"
      decoding="async"
    />
  );
  const policy = (
    <Link href="/medical-review-policy" className="inline-flex items-center gap-1 font-medium text-[#0C4B75] hover:underline">
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
      How we review
    </Link>
  );
  const showAuthor = writerCredit && !OWN_WRITER_CREDIT.has(path);

  // ── Compact variant (index pages / hub landing): one line, lead only. ──
  if (compact) {
    const bubble = makeBubble(reviewer, review?.reviewedAt);
    return (
      <div className={`flex min-w-0 items-start gap-2.5 ${className}`} data-review-status="reviewed">
        {!reviewer.noBylinePhoto && (
          <ReviewerBubble reviewer={bubble} trigger={portraitOf(reviewer, 28)} className="shrink-0 [&>button]:font-normal [&>button]:no-underline" />
        )}
        <div className="min-w-0 text-[12.5px] leading-[1.4]">
          <p className="text-gray-700 [text-wrap:balance]">
            Medically reviewed by{" "}
            <span className="whitespace-nowrap">
              <ReviewerBubble reviewer={bubble} trigger={nameOf(reviewer)} />
              <ShieldCheck className="ml-1 inline h-[14px] w-[14px] align-[-2px] text-emerald-600" strokeWidth={2.25} aria-label="Verified reviewer" />
            </span>
            <span className="text-gray-500">
              {review && (
                <>
                  {" · "}
                  <time dateTime={review.reviewedAt}>{formatDate(review.reviewedAt)}</time>
                </>
              )}
              {" · "}
              {policy}
            </span>
          </p>
        </div>
      </div>
    );
  }

  // ── Full variant: author line, a reviewer row, a fact-check line, policy. ──
  type Kind = "medical" | "nutrition";
  type Row = { r: Reviewer; reviewedAt?: string; label: string; kind: Kind };
  const pros: Row[] = [{ r: reviewer, reviewedAt: review?.reviewedAt, label: "Medically reviewed by", kind: "medical" }];
  for (const n of nutritionReviewers) pros.push({ r: n, reviewedAt: n.reviewedAt, label: "Nutrition guidance reviewed by", kind: "nutrition" });

  // Order: reviewers with a byline photo come first; within that, the medical
  // lead before nutrition. This keeps a photo'd physician first, and keeps the
  // photo'd nutrition reviewer ahead of a photo-less medical reviewer (the altRx
  // transitional case) without ever relabeling anyone.
  const hasPhoto = (r: Reviewer) => !r.noBylinePhoto;
  const kindOrder: Record<Kind, number> = { medical: 0, nutrition: 1 };
  pros.sort((a, b) => (hasPhoto(a.r) ? 0 : 10) + kindOrder[a.kind] - ((hasPhoto(b.r) ? 0 : 10) + kindOrder[b.kind]));

  const ReviewerBlock = (row: Row) => {
    const r = row.r;
    const bubble = makeBubble(r, row.reviewedAt);
    const title = r.bylineTitle ?? r.jobTitle;
    const date = row.reviewedAt ? formatDate(row.reviewedAt) : null;
    // Credentials sit in the name line; the meta line then carries the date, and
    // the job title too when the name has no post-nominal letters (e.g. a
    // nutritionist). This keeps every block to the same three-line rhythm.
    const showTitle = r.credentials.length === 0 && !!title;
    return (
      <div key={r.slug} className="flex min-w-0 items-start gap-2.5 sm:min-w-[216px] sm:max-w-[340px] sm:flex-1">
        {hasPhoto(r) ? (
          <div className="h-10 w-10 shrink-0 sm:h-11 sm:w-11">
            <ReviewerBubble reviewer={bubble} trigger={portraitOf(r, 44)} className="[&>button]:font-normal [&>button]:no-underline" />
          </div>
        ) : (
          // No byline photo (operator rule): a spacer on phones keeps the text
          // aligned under the other reviewers; on desktop the block is text-only,
          // so there is no empty avatar slot beside it.
          <div className="h-10 w-10 shrink-0 sm:hidden" aria-hidden />
        )}
        <div className="min-w-0 pt-px">
          <p className="text-[11.5px] leading-[1.35] text-gray-500">{row.label}</p>
          <p className="text-[13.5px] font-semibold leading-[1.35] text-[#191919]">
            <ReviewerBubble reviewer={bubble} trigger={nameOf(r)} />
            <ShieldCheck className="ml-1 inline h-[13px] w-[13px] align-[-2px] text-emerald-600" strokeWidth={2.25} aria-label="Verified reviewer" />
          </p>
          {(showTitle || date) && (
            <p className="mt-px text-[11.5px] leading-[1.35] text-gray-500">
              {showTitle && <>{title}{date ? " · " : ""}</>}
              {date && <time dateTime={row.reviewedAt}>{date}</time>}
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`flex min-w-0 flex-col gap-3 ${className}`} data-review-status="reviewed">
      {showAuthor && (
        <p className="text-[12px] leading-[1.45] text-gray-500">
          Written by{" "}
          <Link href="/weight-loss/about" className="font-semibold text-gray-700 hover:text-[#0C4B75] hover:underline">
            {writer}
          </Link>
        </p>
      )}

      {/* Professional reviewers: side by side on desktop, stacked on phones. */}
      <div className="flex flex-col gap-4 border-t border-gray-100 pt-3 sm:flex-row sm:flex-wrap sm:items-start sm:gap-x-8 sm:gap-y-4">
        {pros.map(ReviewerBlock)}
      </div>

      {/* Additional editorial verification. */}
      {secondary && (
        <p className="text-[12px] leading-[1.45] text-gray-500">
          Medical fact-checking by{" "}
          <Link href={reviewerPath(secondary)} className="font-medium text-gray-600 hover:text-[#0C4B75] hover:underline">
            {secondary.name}
            {secondary.credentials.length > 0 && <span className="whitespace-nowrap">, {secondary.credentials.join(", ")}</span>}
          </Link>
        </p>
      )}

      <p className="text-[12px] leading-none">{policy}</p>
    </div>
  );
}
