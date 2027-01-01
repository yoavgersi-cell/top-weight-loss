import { getPageReview, getReviewer, pageReviewSchema, reviewerDisplayName, reviewerPath } from "@/data/reviewers";
import { MedicalReviewBar } from "@/components/medical-review-bar";
import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, Stethoscope } from "lucide-react";
import { VERTICALS, DEFAULT_VERTICAL, isPublishedVertical, isHiddenVertical, type Provider, type RankingPosition, type ReviewData } from "@/lib/config";
import { getConfig } from "@/lib/config-store";
import { ProviderCta } from "@/components/provider-cta";
import { LatestGuides, newestGuides } from "@/components/latest-guides";
import { PRICE_DATA_UPDATED, PRICE_INDEX_VERIFIED } from "@/lib/price-index";
import { ED_PRICE_DATA_UPDATED } from "@/lib/ed-price-index";
import { ORG_SAME_AS } from "@/lib/social";
import { imgDims } from "@/lib/image-dims";

// ───── Category icons ─────
// Hand-drawn two-tone line icons (outline + light fill), matching the
// comparison-publisher look: detailed enough to feel bespoke, drawn inline so
// there are no external assets. Purely decorative - no data implied.
const ICON_STROKE = "#1673B9";
const ICON_FILL = "#DCEDF9";

function WeightLossIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* apple body */}
      <path
        d="M32 19c-3.5-4.5-10-5.5-14.5-2C11 21.5 9 31.5 13.5 41c3.5 7.5 9.5 12 13.5 12 2 0 3.5-1 5-1s3 1 5 1c4 0 10-4.5 13.5-12C55 31.5 53 21.5 46.5 17 42 13.5 35.5 14.5 32 19z"
        fill={ICON_FILL}
        stroke={ICON_STROKE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* stem + leaf */}
      <path d="M32 18v-7" stroke={ICON_STROKE} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M33.5 12.5c1.5-4.5 5.5-7 10.5-6.5-.5 5-3.5 8.5-8.5 9.5"
        fill="#fff"
        stroke={ICON_STROKE}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* measuring tape wrapped across the apple */}
      <path
        d="M8 31.5c9 3.8 39 3.8 48 0v9c-9 3.8-39 3.8-48 0z"
        fill="#fff"
        stroke={ICON_STROKE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M15 34.5v4M22 35.5v4M29 36v4M36 36v4M43 35.5v4M50 34.5v4" stroke={ICON_STROKE} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function HairGrowthIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* skin cross-section */}
      <rect x="13" y="37" width="38" height="15" rx="4" fill={ICON_FILL} stroke={ICON_STROKE} strokeWidth="2.2" />
      {/* follicle root + bulb under the surface */}
      <path d="M32 37v7" stroke={ICON_STROKE} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="32" cy="46.5" r="2.4" fill="#fff" stroke={ICON_STROKE} strokeWidth="2" />
      {/* two hairs - different heights, flowing the same way */}
      <path d="M32 37c-2-5.5-.2-9.5-2.8-15.5" stroke={ICON_STROKE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 37c2.6-3.5 3.2-7.5 2.4-11.5" stroke={ICON_STROKE} strokeWidth="2.2" strokeLinecap="round" />
      {/* sparkles */}
      <path d="M44 13v8M40 17h8" stroke={ICON_STROKE} strokeWidth="2" strokeLinecap="round" />
      <path d="M20 11v5.5M17.25 13.75h5.5" stroke={ICON_STROKE} strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="49" cy="28" r="1.4" fill={ICON_STROKE} />
    </svg>
  );
}

function TrtIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* dumbbell - unmistakable at small sizes */}
      {/* outer plates */}
      <rect x="6" y="22" width="7" height="20" rx="3" fill={ICON_FILL} stroke={ICON_STROKE} strokeWidth="2.2" />
      <rect x="51" y="22" width="7" height="20" rx="3" fill={ICON_FILL} stroke={ICON_STROKE} strokeWidth="2.2" />
      {/* inner plates */}
      <rect x="15" y="17" width="9" height="30" rx="3.5" fill={ICON_FILL} stroke={ICON_STROKE} strokeWidth="2.2" />
      <rect x="40" y="17" width="9" height="30" rx="3.5" fill={ICON_FILL} stroke={ICON_STROKE} strokeWidth="2.2" />
      {/* bar */}
      <path d="M24 32h16" stroke={ICON_STROKE} strokeWidth="3" strokeLinecap="round" />
      {/* effort sparkle */}
      <path d="M50 8v7M46.5 11.5h7" stroke={ICON_STROKE} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function HrtIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* droplet */}
      <path
        d="M32 8C24 19 15 28 15 38.5 15 48 22.5 55 32 55s17-7 17-16.5C49 28 40 19 32 8z"
        fill={ICON_FILL}
        stroke={ICON_STROKE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* inner highlight crescent */}
      <path d="M23 39c0 5 3.5 9 8 10" stroke={ICON_STROKE} strokeWidth="2" strokeLinecap="round" />
      {/* balance sparkles - hormone equilibrium */}
      <path d="M52 14v7M48.5 17.5h7" stroke={ICON_STROKE} strokeWidth="2" strokeLinecap="round" />
      <path d="M11 10v5M8.5 12.5h5" stroke={ICON_STROKE} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function HearingAidsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* ear outline - helix curving into the canal */}
      <path
        d="M22 26c0-9 6.5-15 14-15s13.5 6 13.5 14c0 6.5-3.5 9.5-6.5 13-2.6 3-4 5.5-4.5 9-.6 4.5-3.5 7-7.5 7-4.5 0-7.5-3-7.5-7"
        fill={ICON_FILL}
        stroke={ICON_STROKE}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* inner helix fold */}
      <path d="M28.5 26.5c0-5 3.2-8.5 7.5-8.5 4.5 0 7.5 3.5 7.5 8" stroke={ICON_STROKE} strokeWidth="2" strokeLinecap="round" />
      {/* hearing-aid: behind-the-ear body hooking over the helix */}
      <path d="M22 26c-4.5.5-8 4-8 8.5 0 3.5 2 6.5 5 7.9" stroke={ICON_STROKE} strokeWidth="2.2" strokeLinecap="round" />
      {/* in-ear receiver */}
      <circle cx="33" cy="30.5" r="4.2" fill="#fff" stroke={ICON_STROKE} strokeWidth="2.2" />
      {/* tube connecting device to receiver */}
      <path d="M19 42.4c3.5 1.6 7.5-.5 10.5-8" stroke={ICON_STROKE} strokeWidth="2" strokeLinecap="round" />
      {/* sound sparkle */}
      <path d="M53 36c1.5-2.5 1.5-5.5 0-8M57 39c2.5-4.5 2.5-9.5 0-14" stroke={ICON_STROKE} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function OnlineTherapyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* speech bubble - the conversation itself */}
      <path
        d="M10 14h44a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H30l-11 10 2.5-10H10a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z"
        fill={ICON_FILL}
        stroke={ICON_STROKE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* heart inside the conversation */}
      <path
        d="M32 39c-5.5-3.6-9-6.8-9-10.6 0-2.7 2-4.7 4.6-4.7 1.8 0 3.4 1 4.4 2.6 1-1.6 2.6-2.6 4.4-2.6 2.6 0 4.6 2 4.6 4.7 0 3.8-3.5 7-9 10.6z"
        fill="#fff"
        stroke={ICON_STROKE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* calm sparkle */}
      <path d="M54 5v6M51 8h6" stroke={ICON_STROKE} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function EdIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* heart + pulse line - circulation, legible at small sizes */}
      <path
        d="M32 54s-20-12.2-20-27a11 11 0 0 1 20-6.3A11 11 0 0 1 52 27c0 14.8-20 27-20 27Z"
        fill={ICON_FILL}
        stroke={ICON_STROKE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M16 31h8l3-6 5 12 4-8 2 2h10" stroke={ICON_STROKE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const VERTICAL_ICON: Record<string, (p: { className?: string }) => React.JSX.Element> = {
  "weight-loss": WeightLossIcon,
  ed: EdIcon,
  "hair-loss": HairGrowthIcon,
  trt: TrtIcon,
  hrt: HrtIcon,
  "hearing-aids": HearingAidsIcon,
  "online-therapy": OnlineTherapyIcon,
};

// Display names tuned for the category grid (treatment-led, like a
// comparison publisher, rather than condition-led).
const CATEGORY_NAME: Record<string, string> = {
  "weight-loss": "Weight Loss",
  "hair-loss": "Hair Growth Treatments",
  trt: "TRT",
  hrt: "HRT",
  "hearing-aids": "Hearing Aids",
  "online-therapy": "Online Therapy",
  ed: "Erectile Dysfunction (ED)",
};

// Real, keyword-rich internal links surfaced on a live category card. Only
// routes that actually exist are listed here - all hub-prefixed so they
// resolve without a redirect hop.
const CATEGORY_LINKS: Record<string, { label: string; href: string }[]> = {
  "weight-loss": [
    { label: "Injections", href: "/weight-loss" },
    { label: "Pills & tablets", href: "/weight-loss/weight-loss-pills" },
    { label: "Cheapest GLP-1", href: "/weight-loss/cheapest-glp1" },
    { label: "Switch from Ozempic", href: "/weight-loss/switch-from-ozempic" },
  ],
  "hair-loss": [
    { label: "All treatments", href: "/hair-loss" },
    { label: "For women", href: "/hair-loss/women" },
    { label: "Reviews", href: "/hair-loss/reviews" },
    { label: "Guides", href: "/hair-loss/articles" },
  ],
  trt: [
    { label: "Compare providers", href: "/trt" },
    { label: "Reviews", href: "/trt/reviews" },
    { label: "Guides", href: "/trt/articles" },
  ],
  hrt: [
    { label: "Compare providers", href: "/hrt" },
    { label: "Reviews", href: "/hrt/reviews" },
  ],
  "hearing-aids": [
    { label: "Compare brands", href: "/hearing-aids" },
    { label: "Reviews", href: "/hearing-aids/reviews" },
  ],
  "online-therapy": [
    { label: "Compare platforms", href: "/online-therapy" },
    { label: "Reviews", href: "/online-therapy/reviews" },
    { label: "Guides", href: "/online-therapy/articles" },
  ],
  ed: [
    { label: "All treatments", href: "/ed" },
    { label: "Reviews", href: "/ed/reviews" },
    { label: "Cost index", href: "/ed/ed-cost-index" },
    { label: "Guides", href: "/ed/articles" },
  ],
};

// Bento layout for the category grid (desktop). Order + width tile into a
// balanced mosaic rather than a uniform grid: `wide` cards span two columns and
// show up to two sub-links; the rest are compact, name-only tiles. On a 4-col
// desktop grid this fills two clean rows - row 1: one wide + two compact, row 2:
// two wide - so the sizes vary but stay balanced. Only published, non-hidden
// verticals render; the link count is deliberately small to avoid CTA clutter.
const BENTO: { id: string; wide: boolean }[] = [
  { id: "weight-loss", wide: true },
  { id: "trt", wide: false },
  { id: "hrt", wide: false },
  { id: "hair-loss", wide: true },
  { id: "online-therapy", wide: false },
  { id: "ed", wide: false },
];


// Compact provider card for the homepage shelf - mirrors the ranking card's
// data but in a lighter, three-up form. Every value (logo, score, highlights,
// price) comes from config; nothing is invented.
function ProviderMiniCard({
  provider,
  position,
  review,
  rank,
}: {
  provider: Provider;
  position: RankingPosition;
  review?: ReviewData;
  rank: number;
}) {
  const highlights = (review?.keyFeatures ?? provider.highlights).slice(0, 3);
  const startingPlan = review?.pricingPlans?.[0];
  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex h-[40px] w-[130px] items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={provider.logo} {...imgDims(provider.logo)} alt={`${provider.name} logo`} className="max-h-full max-w-full object-contain object-left" />
        </div>
        <div className="flex flex-col items-center rounded-lg bg-[#0C4B75] px-2.5 py-1 text-white">
          <span className="text-[17px] font-extrabold leading-none">{position.score.toFixed(1)}</span>
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-white/70">/ 10</span>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-[#0C4B75]">
        <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
        {position.label}
      </div>

      <ul className="mt-3 space-y-1.5">
        {highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-[13px] leading-snug text-gray-800">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" strokeWidth={2.5} />
            <span className="line-clamp-2">{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex-1" />

      {startingPlan?.price && (
        <p className="mb-2.5 text-[12.5px] text-gray-500">
          From <span className="text-[15px] font-extrabold text-[#191919]">{startingPlan.price}</span>
          {startingPlan.unit && <span className="font-semibold text-gray-500">{startingPlan.unit}</span>}
        </p>
      )}
      <ProviderCta
        href={provider.affiliateUrl}
        providerName={provider.name}
        providerSlug={provider.id}
        position={rank}
        pageType="listing"
        sourceFlow="main_comparison"
        placement="ranking_card"
        vertical={DEFAULT_VERTICAL}
        className="flex h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0C4B75] text-[14px] font-bold text-white transition-colors hover:bg-[#093d61]"
      >
        Visit Site
        <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
      </ProviderCta>
      <Link
        href={`/${DEFAULT_VERTICAL}/reviews/${review?.slug ?? provider.id}`}
        className="mt-2 text-center text-[12.5px] font-semibold text-[#0C4B75] hover:underline"
      >
        Read review
      </Link>
    </div>
  );
}

// ───── Home page reviewer line ─────
// Dec 6, 2026 (operator decision, home page only): the home page has no logged
// review, so it names the site's medical reviewer as staff and nothing more:
// "Medical reviewer: <name, credentials> · How we review". No "Medically
// reviewed by", no date, no reviewedBy / lastReviewed. Every other page keeps
// the shared MedicalReviewBar rule (a bar only for a logged review). If a real,
// dated review of "/" is ever logged, the shared bar takes this slot again.
const HOME_REVIEWER_SLUG = "buddhini-dolapihilla";

function HomeReviewerLine() {
  if (getPageReview("/")) {
    return (
      <div className="mx-auto mt-6 max-w-[560px] text-left">
        <MedicalReviewBar path="/" compact />
      </div>
    );
  }
  const reviewer = getReviewer(HOME_REVIEWER_SLUG);
  if (!reviewer) return null;
  return (
    <p className="mx-auto mt-4 max-w-[560px] text-center text-[12.5px] leading-[1.4] text-gray-700 sm:mt-6" data-review-status="staff">
      {"Medical reviewer: "}
      <Link href={reviewerPath(reviewer)} className="font-medium text-[#0C4B75] hover:underline">
        {reviewerDisplayName(reviewer)}
      </Link>
      {/* Narrow phones: the policy link takes its own line and the separator
          is hidden, so the dot never dangles at the end of the first line. */}
      <span className="text-gray-500 max-[419px]:mt-0.5 max-[419px]:block">
        <span className="max-[419px]:hidden">{" · "}</span>
        <Link href="/medical-review-policy" className="inline-flex items-center gap-1 font-normal text-[#0C4B75] hover:underline sm:font-medium">
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
          How we review
        </Link>
      </span>
    </p>
  );
}

// ───── Above-the-fold trust row ─────
// States the full wedge (verified + dated prices · independent verdicts ·
// medically reviewed content) in the first screen, in the existing muted inline
// style, reusing the lucide icons already imported. The verified date is
// derived from PRICE_INDEX_VERIFIED (the date of the last full GLP-1 price
// verification pass), never hardcoded, so the word "verified" can only say what
// we actually verified across every row. We deliberately do NOT use
// PRICE_DATA_UPDATED here: it tracks the newest single logged price change
// (currently Dec 9), which is a dated read of one provider, not a full
// re-verification - fronting it as "verified" would claim a fresher pass than
// happened (house rules §1, and the note at price-index.ts:324-327). Phrased as
// a last-verified claim at month granularity, not "today". "Medically reviewed
// content" describes the site's reviewed pages as a whole; it is NOT a
// page-level review claim for "/", which stays gated on a logged review.
const PRICES_VERIFIED_MONTH = new Date(PRICE_INDEX_VERIFIED).toLocaleDateString("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const PRICES_VERIFIED_SHORT = new Date(PRICE_INDEX_VERIFIED).toLocaleDateString("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// The three honest signals, shared by both trust-row variants. `caption` carries
// the fuller honest meaning under each short label: the date is bound to
// PRICE_INDEX_VERIFIED (month granularity), "Doctor-reviewed / content" is the
// same site-content signal as "Medically reviewed content", never a page-level
// review claim.
const TRUST_SIGNALS: { icon: typeof Check; label: string; caption: string; captionFull?: string }[] = [
  { icon: ShieldCheck, label: "Verified prices", caption: PRICES_VERIFIED_SHORT, captionFull: PRICES_VERIFIED_MONTH },
  { icon: Check, label: "Independent", caption: "editorial verdicts" },
  { icon: Stethoscope, label: "Doctor-reviewed", caption: "content" },
];

// Caption that can read short on phones and fuller on desktop (used for the
// honest verified month: "Nov 2026" on phones, "November 2026" on desktop).
function TrustCaption({ caption, captionFull }: { caption: string; captionFull?: string }) {
  if (!captionFull) return <>{caption}</>;
  return (
    <>
      <span className="sm:hidden">{caption}</span>
      <span className="hidden sm:inline">{captionFull}</span>
    </>
  );
}

// Pick which treatment ships. "A" = three icon tiles with hairline rules,
// "B" = inline strip with vertical dividers. The operator chooses; both are
// screenshotted for review.
const TRUST_VARIANT: "A" | "B" = "A";

// Option A - three icon-over-label tiles, brand-accent icons, thin top/bottom
// hairline rules and slim column dividers. No filled box; reads as a designed
// stats row that's part of the hero.
function HomeTrustRowA() {
  return (
    <div className="mx-auto mt-5 grid max-w-[360px] grid-cols-3 divide-x divide-gray-200 border-y border-gray-200 py-3 sm:mt-7 sm:max-w-[560px] sm:py-3.5">
      {TRUST_SIGNALS.map(({ icon: Icon, label, caption, captionFull }) => (
        <div key={label} className="flex flex-col items-center gap-1 px-1.5 text-center sm:px-3">
          <Icon className="h-[18px] w-[18px] text-[#0C4B75] sm:h-5 sm:w-5" strokeWidth={2} aria-hidden />
          <span className="text-[11.5px] font-semibold leading-tight text-[#191919] sm:text-[13px]">{label}</span>
          <span className="text-[10.5px] leading-tight text-gray-500 sm:text-[11.5px]">
            <TrustCaption caption={caption} captionFull={captionFull} />
          </span>
        </div>
      ))}
    </div>
  );
}

// Option B - lightweight inline strip, icon+label inline, separated by thin
// vertical divider rules. No filled box; reads like a premium stats bar.
function HomeTrustRowB() {
  return (
    <div className="mx-auto mt-5 flex w-fit max-w-full items-center justify-center divide-x divide-gray-300/80 sm:mt-7">
      {TRUST_SIGNALS.map(({ icon: Icon, label, caption, captionFull }) => (
        <span key={label} className="inline-flex items-baseline gap-1.5 px-3 first:pl-0 last:pr-0 sm:px-4">
          <Icon className="h-3.5 w-3.5 shrink-0 translate-y-[2px] text-[#0C4B75] sm:h-4 sm:w-4" strokeWidth={2} aria-hidden />
          <span className="text-[12px] font-semibold text-[#191919] sm:text-[13.5px]">
            {label}
            <span className="ml-1 font-normal text-gray-500">
              <TrustCaption caption={caption} captionFull={captionFull} />
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}

function HomeTrustRow() {
  return TRUST_VARIANT === "A" ? <HomeTrustRowA /> : <HomeTrustRowB />;
}

// ───── Press-release syndication bar ─────
// The GLP-1 Price Tracker release was distributed via GlobeNewswire (Dec 2026)
// and carried on each outlet's press-release feed. These are NOT editorial
// coverage, so the eyebrow keeps "distributed via GlobeNewswire" and the verb
// "appeared on" - never "featured in" / "as seen in". The full "not editorial
// coverage" disclosure lives on the About card (left untouched). Logos are the
// operator-approved monochrome wordmarks (uniform neutral gray, transparent,
// de-iconed) rendered at a uniform display height, muted by default and lifting
// to full opacity on hover. Links are nofollow and open in a new tab (not
// endorsements). URLs are operator-provided and live; do not alter the list.
// No awards/review/NewsArticle schema - this is a quiet credibility strip.
// Each logo is 120px tall intrinsically, rendered at a fixed height with
// `w-auto object-contain`. Benzinga's wordmark is ~7x wide (849x120) vs the
// others (~3x), so at equal pixel-height it optically dominated the row. `h`
// is an optional per-logo height override (in px) that drops an over-wide
// wordmark so all five read at roughly equal optical weight. Aspect ratio is
// never distorted - only the height is tuned.
const PRESS_PLACEMENTS: { src: string; alt: string; href: string; h?: number }[] = [
  { src: "/press-logos/yahoo-finance.png", alt: "Yahoo Finance", href: "https://finance.yahoo.com/healthcare/articles/treatments-hub-launches-glp-1-114000305.html" },
  { src: "/press-logos/ap-news.png", alt: "AP News (Associated Press)", href: "https://apnews.com/press-release/globenewswire-mobile/press-release-84bc61b44b089c529310316aadd563f4" },
  { src: "/press-logos/fox.png", alt: "FOX", href: "https://www.fox8.com/business/press-releases/globenewswire/9898030/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers" },
  { src: "/press-logos/business-insider.png", alt: "Business Insider", href: "https://markets.businessinsider.com/news-release/2026/12/17/3423343/0/en/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers-hn34gb" },
  { src: "/press-logos/benzinga.png", alt: "Benzinga", href: "https://www.benzinga.com/pressreleases/26/12/g64238631/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers", h: 18 },
];

function HomePressLine() {
  return (
    <div className="mx-auto mt-6 max-w-[760px] text-center">
      <p className="text-[12px] leading-relaxed text-gray-400">
        Our{" "}
        <Link href="/weight-loss/glp1-price-changes" className="text-gray-500 hover:underline">
          GLP-1 price tracker
        </Link>
        , distributed via GlobeNewswire, appeared on
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-0 gap-y-4 sm:gap-x-10">
        {PRESS_PLACEMENTS.map((p) => (
          <a
            key={p.src}
            href={p.href}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-flex basis-1/3 items-center justify-center opacity-60 transition-opacity duration-200 hover:opacity-100 sm:basis-auto"
          >
            <Image
              src={p.src}
              {...imgDims(p.src)}
              alt={p.alt}
              className={`max-w-full w-auto object-contain ${p.h ? "" : "h-[28px]"}`}
              style={p.h ? { height: `${p.h}px` } : undefined}
            />
          </a>
        ))}
      </div>
    </div>
  );
}

// ───── Homepage FAQ (AEO / FAQPage schema + visible trust reinforcement) ─────
// Honest, site-level answers: how we rank, how prices are verified (tied to the
// real PRICE_INDEX_VERIFIED month), how we make money, who reviews content (a
// site-level credit, NOT a page-level "medically reviewed by" claim), what we
// cover, and that nothing here is medical advice. `a` is the plain-text answer
// that goes into FAQPage JSON-LD; `body` is an optional richer render with
// internal links. No efficacy/safety claims, no Trustpilot, no invented numbers.
const HUB_FAQS: { q: string; a: string; body?: React.ReactNode }[] = [
  {
    q: "How does Treatments Hub rank providers?",
    a: "We score providers on what matters when you buy treatment online: published price, what is included, access to medical support, treatment options, cancellation terms and real customer experience. Rankings are editorial and independent, and a partnership never buys a higher placement. Our full method is published on our how-we-rank page.",
    body: (
      <>
        We score providers on what matters when you buy treatment online: published price, what is
        included, access to medical support, treatment options, cancellation terms and real
        customer experience. Rankings are editorial and independent, and a partnership never buys a
        higher placement. Our full method is published on{" "}
        <Link href="/weight-loss/how-we-rank" className="font-medium text-[#0C4B75] hover:underline">
          how we rank providers
        </Link>
        .
      </>
    ),
  },
  {
    q: "Are the prices on Treatments Hub verified?",
    a: `Yes. Each price is read from the provider's own website and dated, not taken from memory or a third party. Our GLP-1 price index was last verified in ${PRICES_VERIFIED_MONTH}, and we log price changes as they happen, and our GLP-1 cost calculator totals any of those verified prices into a year-one cost. Where we cannot confirm a figure, we say so instead of estimating it.`,
    body: (
      <>
        Yes. Each price is read from the provider&rsquo;s own website and dated, not taken from
        memory or a third party. Our GLP-1 price index was last verified in {PRICES_VERIFIED_MONTH},
        and we log{" "}
        <Link href="/weight-loss/glp1-price-changes" className="font-medium text-[#0C4B75] hover:underline">
          price changes
        </Link>{" "}
        as they happen, and our{" "}
        <Link href="/weight-loss/glp1-cost-calculator" className="font-medium text-[#0C4B75] hover:underline">
          GLP-1 cost calculator
        </Link>{" "}
        totals any of those verified prices into a year-one cost. Where we cannot confirm a figure, we say so instead of estimating it.
      </>
    ),
  },
  {
    q: "Does Treatments Hub earn money from these links?",
    a: "We may earn a commission when you click or buy through some provider links, and that is how the site is funded. It never changes our scores, the prices we publish, or our editorial verdicts, and we do not sell placement in our rankings.",
  },
  {
    q: "Who reviews the content on Treatments Hub?",
    a: "Our content is written by the Treatments Hub Research Team, and our medical reviewer is Dr. B. Dolapihilla, MBBS. This is a site-level credit: a named clinician reviews our medical content as part of our editorial process. An individual page shows a dated \u201Cmedically reviewed\u201D note only where a review has actually been logged.",
    body: (
      <>
        Our content is written by the Treatments Hub Research Team, and our medical reviewer is Dr.
        B. Dolapihilla, MBBS. This is a site-level credit: a named clinician reviews our medical
        content as part of our{" "}
        <Link href="/medical-review-policy" className="font-medium text-[#0C4B75] hover:underline">
          editorial process
        </Link>
        . An individual page shows a dated &ldquo;medically reviewed&rdquo; note only where a review
        has actually been logged.
      </>
    ),
  },
  {
    q: "Which treatment categories does Treatments Hub cover?",
    a: "We cover weight loss and GLP-1 medication, hair loss, TRT, HRT, online therapy, and erectile dysfunction (ED). Each category has its own comparison hub, provider reviews and guides.",
    body: (
      <>
        We cover{" "}
        <Link href="/weight-loss" className="font-medium text-[#0C4B75] hover:underline">weight loss and GLP-1 medication</Link>,{" "}
        <Link href="/hair-loss" className="font-medium text-[#0C4B75] hover:underline">hair loss</Link>,{" "}
        <Link href="/trt" className="font-medium text-[#0C4B75] hover:underline">TRT</Link>,{" "}
        <Link href="/hrt" className="font-medium text-[#0C4B75] hover:underline">HRT</Link>,{" "}
        <Link href="/online-therapy" className="font-medium text-[#0C4B75] hover:underline">online therapy</Link>, and{" "}
        <Link href="/ed" className="font-medium text-[#0C4B75] hover:underline">erectile dysfunction (ED)</Link>. Each
        category has its own comparison hub, provider reviews and guides.
      </>
    ),
  },
  {
    q: "Is the information on Treatments Hub medical advice?",
    a: "No. Everything here is general information to help you compare providers, not medical advice. Treatments differ from person to person, and only a licensed clinician can tell you what is right for you. Talk to a qualified healthcare professional before starting, stopping or changing any treatment.",
  },
  {
    q: "Are the providers listed on Treatments Hub legitimate?",
    a: "We check each provider's licensing and pharmacy credentials where that information is available, and we publish dedicated \u201Cis it legit\u201D reviews for the brands people ask about most. Where something cannot be confirmed, we note the gap instead of filling it with a guess.",
  },
];

const HUB_FAQ_SCHEMA = {
  "@type": "FAQPage",
  "@id": "https://www.treatmentshub.com/#faq",
  mainEntity: HUB_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function HomeFaq() {
  return (
    <section className="border-t border-gray-200 bg-white" aria-labelledby="hub-faq-heading">
      {/* Shares the same max-w-[1100px] container and px-5/sm:px-8 padding as the
          "How Treatments Hub compares providers" section above, so both sit on
          one consistent left edge. Content is held to max-w-[820px] for readable
          line length, without shifting the left margin. */}
      <div className="mx-auto max-w-[1100px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="max-w-[820px]">
        <h2 id="hub-faq-heading" className="text-[26px] font-bold tracking-[-0.015em] text-[#191919] sm:text-[32px]">
          Frequently asked questions
        </h2>
        <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed text-gray-500">
          How we rank, how we verify prices, how we make money and who reviews our content - answered plainly.
        </p>
        <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
          {HUB_FAQS.map((f) => (
            <div key={f.q} className="py-5">
              <h3 className="text-[16.5px] font-bold leading-snug text-[#191919] sm:text-[18px]">{f.q}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.75] text-gray-600 sm:text-[15px]">{f.body ?? f.a}</p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

// Hub landing (treatmentshub.com). An editorial front door for the umbrella
// brand, styled as a real comparison publisher: a clear hero, a category grid,
// a shelf of trusted providers, top-rated picks and editorial guides. Every
// provider, score, review count and article is pulled from config - nothing is
// fabricated, and unpublished categories are shown as "coming soon".
export async function HubHome() {
  const wl = await getConfig(DEFAULT_VERTICAL);
  const providerCount = (wl.providers ?? []).length;
  const order = wl.ranking?.providerOrder ?? [];
  const positions = wl.ranking?.positions ?? [];
  const reviews = wl.reviews ?? [];

  const topProviders = order
    .map((id, i) => {
      const provider = wl.providers.find((p) => p.id === id);
      if (!provider) return null;
      const position = positions[i] ?? positions[positions.length - 1];
      return { provider, position, review: reviews.find((r) => r.providerId === id), rank: i + 1 };
    })
    .filter(Boolean)
    .slice(0, 3) as { provider: Provider; position: RankingPosition; review?: ReviewData; rank: number }[];

  const shelfProviders = order
    .map((id) => wl.providers.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 12) as Provider[];

  // Editor's picks: the two buyer guides Google has been slow to index on the
  // new domain lead (the hub home IS indexed, so this is the shortest crawl
  // path to them), then the rest in config order.
  const FEATURED_FIRST = ["stopping-glp1-weight-regain-complete-guide", "glp1-weight-loss-online-complete-guide", "glp1-true-cost-month-1-vs-year-one", "best-tirzepatide-online"];
  // Then the newest guides from every published vertical, dated - so the front
  // door shows dated, attributed editorial across the whole hub, not only
  // weight loss.
  const otherVerticals = VERTICALS.filter((v) => isPublishedVertical(v.id) && v.id !== DEFAULT_VERTICAL);
  const otherConfigs = await Promise.all(otherVerticals.map((v) => getConfig(v.id)));
  const guidesByVertical: Record<string, typeof wl.articles> = { [DEFAULT_VERTICAL]: wl.articles ?? [] };
  otherVerticals.forEach((v, i) => {
    guidesByVertical[v.id] = otherConfigs[i].articles ?? [];
  });
  // Three rows: the pinned weight-loss guides, the newest guide from each of
  // the other verticals (so every category is represented, whatever the
  // dates), then the newest remaining guides hub-wide to fill nine.
  const pinnedGuides = newestGuides({ [DEFAULT_VERTICAL]: wl.articles ?? [] }, FEATURED_FIRST.length, FEATURED_FIRST);
  const perVertical = otherVerticals.flatMap((v) => newestGuides({ [v.id]: guidesByVertical[v.id] ?? [] }, 1));
  const shown = new Set([...pinnedGuides, ...perVertical].map((g) => `${g.vertical}/${g.article.slug}`));
  const fill = newestGuides(guidesByVertical, 9).filter((g) => !shown.has(`${g.vertical}/${g.article.slug}`));
  const guides = [...pinnedGuides, ...perVertical, ...fill].slice(0, 9);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://www.treatmentshub.com/#webpage",
                url: "https://www.treatmentshub.com/",
                name: "Compare Online Treatment Providers on Verified Prices",
                isPartOf: { "@id": "https://www.treatmentshub.com/#organization" },
                // Real freshness: the newest of the verified price indexes and
                // the newest guide shown on this page (not a render timestamp).
                dateModified: [PRICE_DATA_UPDATED, ED_PRICE_DATA_UPDATED, ...pinnedGuides.map((g) => g.article.updatedAt || g.article.publishedAt || "")].sort().at(-1),
                ...pageReviewSchema("/"),
              },
              // Brand entity for the apex, with knowsAbout across our six
              // verticals. Same @id/identity as the sitewide Organization in
              // the root layout (so engines treat it as one entity); sameAs is
              // the operator-supplied real profile list only - never invented.
              {
                "@type": "Organization",
                "@id": "https://www.treatmentshub.com/#organization",
                name: "Treatments Hub",
                url: "https://www.treatmentshub.com",
                logo: "https://www.treatmentshub.com/treatmentshub.png",
                description:
                  "Independent comparisons of online treatment providers across weight loss, hair loss, TRT, HRT, online therapy and ED, with prices verified against each provider's own published rate.",
                knowsAbout: [
                  "Weight loss treatment",
                  "Hair loss treatment",
                  "Testosterone replacement therapy",
                  "Hormone replacement therapy",
                  "Online therapy",
                  "Erectile dysfunction treatment",
                ],
                sameAs: ORG_SAME_AS,
              },
              // Homepage FAQ for AEO / rich results. Plain-text answers mirror
              // the visible Q&A rendered by <HomeFaq /> below.
              HUB_FAQ_SCHEMA,
            ],
          }),
        }}
      />
      {/* ───── HERO ───── */}
      <section className="bg-gradient-to-b from-[#E8F3FB] via-[#F3F9FD] to-white">
        <div className="mx-auto max-w-[1100px] px-5 pb-12 pt-10 text-center sm:px-8 sm:pb-20 sm:pt-20">
          <h1 className="mx-auto max-w-[950px] text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#111] sm:text-[62px] sm:leading-[1.07]">
            Compare Online Treatment Providers on Verified Prices
          </h1>
          {/* One short value line on phones (the trust band carries the wedge,
              the grid below names the verticals); full list on desktop. */}
          <p className="mx-auto mt-3 max-w-[760px] text-[15px] leading-relaxed text-gray-700 sm:mt-6 sm:text-[19px]">
            <span className="sm:hidden">
              Independent rankings across six treatment categories.
            </span>
            <span className="hidden sm:inline">
              Independent rankings across weight loss, hair growth, TRT, HRT, online therapy
              and ED - with prices verified on each provider&rsquo;s own site and independent
              editorial verdicts.
            </span>
          </p>
          <HomeTrustRow />
          <HomeReviewerLine />
          {/* Tiny footnote cluster. The sitewide top bar carries the full
              Advertising Disclosure popup, so the hero keeps just one light
              honest line, tucked under the reviewer credit - not a second heavy
              legal block above the fold. */}
          <p className="mx-auto mt-1.5 max-w-[560px] text-center text-[11px] leading-snug text-gray-400">
            We may earn a commission from some provider links, never for a better score or price.
          </p>

          {/* Category cards - a balanced bento (desktop): `wide` verticals span
              two columns with up to two sub-links; the rest are compact,
              name-only tiles. Mobile stacks to a single column, tablet to 2-up,
              both as compact icon+name tiles (no sub-link clutter on small
              screens). */}
          <div className="mx-auto mt-8 grid max-w-[1080px] grid-cols-2 gap-3 text-left sm:mt-12 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4">
            {BENTO.filter((b) => isPublishedVertical(b.id) && !isHiddenVertical(b.id)).map((b) => {
              const v = VERTICALS.find((x) => x.id === b.id);
              if (!v) return null;
              const Icon = VERTICAL_ICON[v.id] ?? WeightLossIcon;
              const name = CATEGORY_NAME[v.id] ?? v.name;
              const links = b.wide ? (CATEGORY_LINKS[v.id] ?? []).slice(0, 2) : [];
              const span = b.wide ? "lg:col-span-2" : "lg:col-span-1";

              return (
                <Fragment key={v.id}>
                  {/* ── Mobile + tablet: compact tile, whole card taps through ── */}
                  <Link
                    href={`/${v.id}`}
                    className="flex items-center gap-2.5 rounded-xl border border-gray-200/80 bg-white px-3.5 py-4 shadow-[0_1px_3px_rgba(16,42,67,0.06)] active:bg-gray-50 lg:hidden"
                  >
                    <Icon className="h-[34px] w-[34px] shrink-0" />
                    <span className="text-[15px] font-bold leading-[1.15] text-[#191919]">{name}</span>
                  </Link>

                  {/* ── Desktop (lg+): bento tile - wide with links, or compact ── */}
                  <div
                    className={`hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_1px_3px_rgba(16,42,67,0.06)] transition-shadow hover:shadow-[0_5px_18px_rgba(16,42,67,0.10)] lg:flex ${span}`}
                  >
                    {links.length === 0 ? (
                      <Link href={`/${v.id}`} className="flex flex-1 items-center justify-center gap-3 px-5 py-8">
                        <Icon className="h-[42px] w-[42px] shrink-0" />
                        <span className="text-[18px] font-bold leading-snug text-[#191919]">{name}</span>
                      </Link>
                    ) : (
                      <div className="flex flex-1 items-stretch gap-5 px-6 py-6">
                        <div className="flex w-[112px] shrink-0 flex-col items-center justify-center gap-2.5 text-center">
                          <Icon className="h-[44px] w-[44px]" />
                          <Link
                            href={`/${v.id}`}
                            className="text-[16px] font-bold leading-[1.2] text-[#191919] hover:text-[#0C4B75]"
                          >
                            {name}
                          </Link>
                        </div>
                        <div className="w-px self-stretch bg-gray-200" />
                        <div className="flex flex-1 flex-col justify-center gap-3">
                          {links.map((l) => (
                            <Link
                              key={l.href}
                              href={l.href}
                              className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium leading-snug text-gray-800 hover:text-[#0C4B75]"
                            >
                              {l.label}
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0C4B75]"
                                strokeWidth={2.2}
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───── PROVIDER SHELF ───── */}
      {shelfProviders.length > 0 && (
        <section className="border-y border-gray-200 bg-white">
          <div className="mx-auto max-w-[1100px] px-5 py-12 sm:px-8">
            <h2 className="text-center text-[22px] font-bold tracking-[-0.015em] text-[#191919] sm:text-[26px]">
              Compare trusted online providers
            </h2>
            <p className="mx-auto mt-2 max-w-[560px] text-center text-[15px] leading-relaxed text-gray-500">
              Independent reviews of licensed telehealth brands across our categories.
            </p>
            {/* Single-row logo marquee: the logos stream past in one endless
                line (like the big comparison sites) instead of a static grid.
                The track renders the set twice and animates -50% for a seamless
                CSS-only loop; the container masks both edges to a soft fade. */}
            <div
              className="logo-marquee relative mt-8 overflow-hidden"
              style={{
                maskImage: "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
              }}
            >
              <div className="logo-marquee-track flex items-center">
                {[...shelfProviders, ...shelfProviders].map((p, i) => (
                  <div
                    key={`${p.id}-${i}`}
                    aria-hidden={i >= shelfProviders.length}
                    className="mr-6 flex h-[26px] w-[84px] shrink-0 items-center justify-center opacity-55 grayscale sm:mr-16 sm:h-[28px] sm:w-[104px]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.logo} {...imgDims(p.logo)} alt={`${p.name} logo`} className="max-h-full max-w-full object-contain" />
                  </div>
                ))}
              </div>
            </div>
            {/* Quiet press-release credibility line, directly below the logo
                strip. Understated muted text, honest "appeared on" wording. */}
            <HomePressLine />
          </div>
        </section>
      )}

      {/* ───── TOP-RATED PROVIDERS ───── */}
      {topProviders.length > 0 && (
        <section className="bg-[#FAFAFA]">
          <div className="mx-auto max-w-[1100px] px-5 py-14 sm:px-8 sm:py-16">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0C4B75]">Weight loss</p>
                <h2 className="mt-1.5 text-[26px] font-bold leading-tight tracking-[-0.015em] text-[#191919] sm:text-[32px]">
                  Top-rated providers
                </h2>
              </div>
              <Link
                href={`/${DEFAULT_VERTICAL}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0C4B75] hover:underline underline-offset-4"
              >
                See all {providerCount} providers
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </div>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {topProviders.map((t) => (
                <ProviderMiniCard key={t.provider.id} provider={t.provider} position={t.position} review={t.review} rank={t.rank} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───── LATEST GUIDES ───── */}
      {guides.length > 0 && (
        <section className="border-t border-gray-200 bg-white">
          <div className="mx-auto max-w-[1100px] px-5 py-14 sm:px-8 sm:py-16">
            <LatestGuides
              items={guides}
              title="Latest guides from Treatments Hub"
              subtitle="Independent, dated guides and research from our editorial team, across every category we cover."
              allHref={`/${DEFAULT_VERTICAL}/articles`}
              allLabel="All guides"
              showVertical
            />
          </div>
        </section>
      )}

      {/* ───── METHODOLOGY ───── */}
      <section className="border-t border-gray-200 bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-[720px]">
            <h2 className="text-[26px] font-bold tracking-[-0.015em] text-[#191919] sm:text-[32px]">
              How Treatments Hub compares providers
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-gray-600">
              We look at what actually matters when choosing treatment online - price, what&rsquo;s
              included, access to medical support, treatment options, cancellation terms, and
              customer experience. Rankings are editorial and independent; partnerships never buy a
              higher placement.
            </p>
            <Link
              href="/weight-loss/how-we-rank"
              className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-bold text-[#0C4B75] hover:underline underline-offset-4"
            >
              See how we rank providers
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ───── FAQ ───── */}
      <HomeFaq />
    </div>
  );
}
