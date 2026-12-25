import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { visibleTrustBadges } from "@/lib/trustpilot-display";
import { pageReviewSchema } from "@/data/reviewers";
import { SiblingLinks, CATEGORY_LABEL, reviewSiblings, comparisonSiblings, articleSiblings, pickSiblings, seeAlsoLinks } from "@/components/sibling-links";
import { medicalWebPageFields } from "@/lib/medical-schema";
import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { getConfig } from "@/lib/config-store";
import { CONTENT_LAST_UPDATED, latestUpdate, NOINDEX_WL_BATTLE_SLUGS, NOINDEX_BATTLE_SLUGS, DEFAULT_ROBOTS } from "@/lib/config";
import { splitSentences, BoldKeyFacts, ReadableProse } from "@/components/prose";
import { type SiteContext, canonicalUrl, hubLink } from "@/lib/site-context";
import { findBattleForSlug, canonicalPairSlug, servesBattle } from "@/lib/battle-slugs";
import { providerArticles } from "@/lib/related-content";
import { analysisPath, hasReviewAnalysis } from "@/lib/review-analysis";
import { ComparisonLayout } from "@/components/comparison-layout";
import { EditorialContent } from "@/components/editorial-content";
import { LandingEditorial } from "@/components/landing-editorial";
import { landingFocusFor } from "@/lib/landing-focus";
import { FdaSafetyUpdate } from "@/components/fda-safety-update";
import { YoutubeEmbed } from "@/components/youtube-embed";
import { GuideCluster } from "@/components/guide-cluster";
import { PopularGuides } from "@/components/popular-guides";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight, Check, Minus, ShieldCheck, Sparkles, Star } from "lucide-react";
import { LastUpdated } from "@/components/last-updated";
import { ProviderCta } from "@/components/provider-cta";
import { BattleStickyCta } from "@/components/battle-sticky-cta";
import { getReviewRecord } from "@/data/reviews";
import { ReviewFaceoff } from "@/components/review-faceoff";
import { LicensedTelehealthBadge } from "@/components/licensed-badge";
import { TrustDisclosure } from "@/components/medical-sources";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { MedicalReviewBar } from "@/components/medical-review-bar";
import { SourcesMethodology } from "@/components/sources-methodology";
import { ProductCarousel } from "@/components/product-carousel";
import { RedditThreadCarousel, REDDIT_COMMUNITY_FEEDBACK } from "@/components/reddit-community";
import { threeWayBySlug, THREE_WAY_COMPARISONS } from "@/lib/three-way";
import { ThreeWayPageView, threeWayMetadata } from "@/components/pages/three-way-page";
import { VerifiedPricesGlance } from "@/components/verified-prices-glance";
import { imgDims } from "@/lib/image-dims";

// Code-side CTR overrides for the highest-performing "versus" pages. These
// pages live in the CMS blob, so their stored titles can't be tuned from code -
// this map wins over the stored meta for exactly these slugs. Every price is
// the provider's real listed price; keep them in sync when pricing changes.
// Per-battle 12-month cost math - the decision-grade table SERP winners for
// "X vs Y" queries carry. Values are computed from the same verified prices as
// the price index; rows align to the battle's provider1/provider2 order.
// Seed a battle here only with real, current published rates.
const BATTLE_COST_MATH: Record<
  string,
  { rows: [string, string, string][]; note: string }
> = {
  // provider1 = embody, provider2 = Medvi
  "embody-vs-medvi": {
    rows: [
      ["First month (semaglutide)", "$49", "$99"],
      ["6-month total", "$294", "$594"],
      ["12-month total", "$588", "$1,188"],
      ["Tirzepatide, monthly", "$99", "$166 (Medvi's site, read Nov 26, 2026)"],
      ["If the offer ends", "No end date shown", "Medvi's site says its offer ends Dec 1; its \"Was $199\" is its own comparison, not a verified regular price"],
    ],
    note: "Semaglutide at each provider's current published rate, promo conditions applied as published: embody $49/mo promotional, a flat monthly rate; Medvi $99/mo (Medvi's site says the offer ends Dec 1; \"Was $199\" is its own comparison), all-inclusive with dietician and care coaching. embody says you can pause or adjust at any time (embody's site, read Nov 29, 2026).",
  },
  // provider1 = Medvi, provider2 = TrimRx. Rewritten Nov 22, 2026: TrimRx's
  // site shows only "starting at $149" (not per drug), and Medvi could not be
  // re-read that day, so no 12-month total is built (see ops/research/2026-11-22-eden-trimrx-evidence.md).
  "medvi-vs-trimrx": {
    rows: [
      ["Published starting price", "From $99 (price index, verified Nov 18, 2026)", "Plans from $149 (TrimRx site, read Nov 26, 2026)"],
      ["Per-drug price", "Not published", "Not published on the page we could read"],
      ["What the price includes", "Dietician visits and care coaching", "GLP-1 medication and doctor consultations (pricing page)"],
      ["Commitment", "None; no membership or hidden fees", "Month to month; cancel before your next billing cycle"],
    ],
    note: "Both figures are starting prices that our sources do not tie to one drug or dose, so we do not calculate a 12-month total. Medvi's \"start for just $99\" comes from our price index (Medvi site read Nov 3, 2026; index verified Nov 18, 2026); Medvi's site could not be re-read on Nov 22, 2026. TrimRx's $149 is its \"Weight Loss Plans Starting at $149\" line (site, read Nov 26, 2026, no banner shown that day); on Nov 22, 2026 its site read plans from $179 with a \"$120 Off\" banner. Compounded medications are not FDA-approved.",
  },
  // provider1 = embody, provider2 = Ro. Ro's figures are its own published
  // pricing (verified Aug 2026): a Ro Body membership ($39 first month, then
  // $74-$149/mo by plan) PLUS the brand-name medication, billed separately
  // via insurance or cash-pay. Different products - compounded vs brand-name
  // - so the note spells out what each column buys.
  "embody-vs-ro": {
    rows: [
      ["What the price buys", "Compounded semaglutide, all-inclusive", "Membership + brand-name med, billed separately"],
      ["First month (semaglutide)", "$49", "$39 membership + Wegovy pill from $149"],
      ["Monthly thereafter", "$49", "$74-$149 membership + $149-$399 medication (cash-pay)"],
      ["12-month total", "$588", "~$2,676-$4,476 cash-pay (annual membership + Wegovy)"],
      ["Tirzepatide, monthly", "$99", "Zepbound KwikPen from $299 first mo, $399-449 after + membership"],
      ["With insurance coverage", "-", "Membership + your copay - can be far lower if covered"],
    ],
    note: "embody's column is its published all-inclusive rate: $49/mo promotional semaglutide, a flat monthly rate. Ro's column is Ro's own published pricing (August 2026): the Ro Body membership is $39 for the first month, then $74/mo on an annual prepaid plan up to $149/mo, and brand-name medication is billed separately - Wegovy pill from $149/mo (up to $299 after the intro period), Wegovy pen from $199 for two months (up to $399/mo), Zepbound KwikPen from $299 (then $399-449). The honest asymmetry: embody ships compounded semaglutide; Ro ships FDA-approved brand-name medication, and insurance - where it covers - changes Ro's math completely. Check both sites for current figures.",
  },
  // provider1 = embody, provider2 = altRx (slug order is reversed)
  "altrx-vs-embody": {
    rows: [
      ["First month (semaglutide)", "$49", "$89"],
      ["6-month total", "$294", "$534"],
      ["12-month total", "$588", "$1,068"],
      ["Tirzepatide, monthly", "$99", "$149 (reg. $299)"],
      ["If the promo ends", "No regular price shown", "$199/mo regular - $2,388/yr"],
    ],
    note: "Semaglutide at each provider's current published rate: embody $49/mo promotional, a flat monthly rate; altRx $89/mo promotional (regularly $199), flat at every dose with pause-anytime terms and Buy Now, Pay Later. embody says you can pause or adjust at any time (embody's site, read Nov 29, 2026).",
  },
  // provider1 = embody, provider2 = welludr
  "embody-vs-wellmedr": {
    rows: [
      ["Semaglutide per month (read)", "$49 (embody's site, read Nov 29, 2026; sale price)", "$35 (welludr's site, read Nov 26, 2026; promotional price, no end date shown)"],
      ["Semaglutide, 6 months", "$294", "$210"],
      ["Semaglutide, 12 months", "$588", "$420 ($168 less)"],
      ["Tirzepatide per month (read)", "$99 (read Nov 29, 2026; sale price)", "$65 (read Nov 26, 2026; promotional price)"],
      ["Tirzepatide, 12 months", "$1,188", "$780 ($408 less)"],
      ["Plan length behind the price", "Unconfirmed. Terms (last updated Apr 24, 2026): $79 monthly, $49 on the 12-month bundle", "Unconfirmed. The plan page said Monthly Plan, shipped every 4 weeks (read Nov 20, 2026)"],
      ["If welludr's sale ends (Nov 20 price: $39 / $69)", "unchanged", "$468 / $828 a year, still $120 / $360 below embody's sale price"],
      ["If embody's monthly rate is $79 / $129 (Terms)", "$948 / $1,548 a year", "unchanged"],
      ["Delivery", "Free expedited delivery; no timeline guaranteed", "Ships in 3-5 business days (read Nov 20, 2026)"],
    ],
    note: "Both sell compounded semaglutide and tirzepatide, which are not FDA-approved, so there is no efficacy difference to compare; trial averages for the brand drugs are not a prediction for compounded product. Totals are the monthly price times 6 or 12, using each provider's price on the read date shown, and assume it holds all year (the promotional prices may not). The two scenario rows are our arithmetic on the prices listed in the index and in embody's Terms, shown as 'if', not as fact. We could not see either provider's checkout or refund flow on Nov 26-29, 2026: welludr's refund policy (read Nov 22, 2026) still describes 12-month plans as prepaid, and embody's Terms say refunds are not issued for unused portions, so confirm the plan and the amount charged before you pay. In no case we calculated is embody cheaper than welludr.",
  },
  // provider1 = Medvi, provider2 = HealthRx
  "healthrx-vs-medvi": {
    rows: [
      ["First payment (semaglutide)", "$99", "$139 month to month; $39 on a 3-, 6- or 12-month agreement"],
      ["6-month total", "$594", "$834 month to month (6 x $139); $614 on a 6-month agreement ($39 + 5 x $115)"],
      ["12-month total", "$1,188", "$1,668 month to month (12 x $139); $1,194 on a 12-month agreement ($39 + 11 x $105)"],
      ["Tirzepatide, monthly", "$166 (Medvi's site, read Nov 26, 2026)", "$244 month to month; $199 after a $39 first month on a 3-month agreement"],
      ["The condition", "Medvi's site said on Nov 26, 2026 that the $99 offer would end Dec 1; not re-read since; \"Was $199\" is its own comparison", "$139 has no agreement; the $39 first month and the $125, $115 and $105 rates require a 3-, 6- or 12-month agreement (HealthRx's site, read Dec 6, 2026)"],
    ],
    note: "The structures differ: Medvi bills $99 monthly, with no prepay, at an offer rate that its site said on Nov 26, 2026 would end December 1 (\"Was $199\" is Medvi's own comparison); we have not re-read Medvi's site since, so the Medvi column is as of Nov 26. HealthRx charges $139 month to month with no agreement, or $39 for the first month and then $125, $115 or $105 a month on a 3-, 6- or 12-month agreement (HealthRx's site, read Dec 6, 2026). The agreement totals are our arithmetic at the listed monthly rates, before the 5% HealthRx offers for paying upfront; check the terms at checkout.",
  },
  // provider1 = embody, provider2 = TrimRx
  "embody-vs-trimrx": {
    rows: [
      ["Published price", "$49 semaglutide, $99 tirzepatide (promotional)", "Plans from $149 (TrimRx site, read Nov 26, 2026)"],
      ["Per-drug price", "Published for both drugs", "Not published on the page we could read"],
      ["The condition", "$49 and $99 are promotional; flat monthly rate", "Starting price, not tied to one drug or dose; no long-term contract"],
    ],
    note: "embody's figures are its promotional rates, the same every month. TrimRx's site shows plans starting at $149 (read Nov 26, 2026; it read $179 with a \"$120 Off\" banner on Nov 22) and we could not read a per-drug price, so we do not calculate 6- or 12-month totals for TrimRx.",
  },
  // provider1 = embody, provider2 = Sprout
  "embody-vs-sprout": {
    rows: [
      ["First month (semaglutide)", "$49", "$149 on the monthly plan"],
      ["6-month total", "$294", "$660 on the 6-month plan (26 weeks)"],
      ["12-month total", "$588", "$1,188 on the 12-month plan, billed upfront"],
      ["Tirzepatide, monthly", "$99", "$199 monthly; from $149 on the 12-month plan"],
      ["The condition", "$49 is promotional", "$99/mo needs the 12-month plan; $149 month to month"],
    ],
    note: "Semaglutide at published rates: embody $49/mo promotional, a flat monthly rate. Sprout is $99/mo on its 12-month plan ($1,188 billed upfront, 52-week supply), $110/mo on the 6-month plan ($660 per 26 weeks), $125/mo on the 3-month plan and $149/mo month to month with no commitment, the same price at any dose; confirm current plan terms on Sprout's site.",
  },
};

const BATTLE_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  // Nov 5, 2026 keyword pass: searches are "eden semaglutide" / "embody glp-1",
  // so the snippet names the molecules. Prices are the verified index figures.
  "eden-vs-embody": {
    title: "Eden vs embody (2026): GLP-1 Semaglutide & Tirzepatide",
    description:
      "Eden semaglutide ($99/mo) and tirzepatide ($129/mo), flat every month with 24/7 support, vs embody GLP-1 ($49/$99, free expedited delivery), compared.",
  },
  "embody-vs-sprout": {
    title: "embody vs Sprout (2026): $49 vs $99 GLP-1 Compared",
    description:
      "embody ($49/mo semaglutide, cold-chain delivery, LegitScript) vs Sprout (from $99/mo on a 12-month plan, brand-name Wegovy available). Honest verdict.",
  },
  "altrx-vs-sprout": {
    title: "altRx vs Sprout (2026): $89 vs $99 GLP-1 Compared",
    description:
      "altRx ($89/mo plus Ozempic, Zepbound and Wegovy, BNPL) vs Sprout (from $99/mo on a 12-month plan, Wegovy available, 2-day fulfillment). Price and selection.",
  },
  "sprout-vs-trimrx": {
    title: "Sprout vs TrimRx (2026): $99 vs $149 - Which GLP-1 Wins?",
    description:
      "Sprout (from $99/mo semaglutide on a 12-month plan, Wegovy option) vs TrimRx (plans from $149/mo, custom dosing, no contract). Compared honestly.",
  },
  "sprout-vs-wellmedr": {
    title: "Sprout vs welludr (formerly wellmedr): $99 vs $35 GLP-1",
    description:
      "Sprout (from $99/mo on a 12-month plan, 2-day fulfillment, brand-name Wegovy) vs welludr ($35/mo, weight-loss warranty). Real prices, honest verdict.",
  },
  "embody-vs-wellmedr": {
    // Dec 1, 2026: title kept (page is a PROTECT page, pos 3.9 and 6.37% CTR);
    // the description now carries the dated verdict.
    title: "embody vs welludr (formerly wellmedr): $49 vs $35 GLP-1",
    description:
      "welludr (formerly wellmedr) is cheaper: $35 vs embody's $49 a month for semaglutide, $65 vs $99 for tirzepatide (Nov 26-29, 2026). embody ranks higher overall.",
  },
  "altrx-vs-embody": {
    // Measured winner, restored Aug 30: when both reverse slugs were live, the
    // question-format title on /embody-vs-altrx did 18.2% CTR on the "altrx vs
    // embody" query vs 6.7% for the price-format title on this slug - same
    // page, same query. Do not switch back to price format without new data.
    title: "altRx vs embody (2026): Which GLP-1 Provider Fits You?",
    description:
      "altRx ($89/mo semaglutide, brand-name Zepbound and Wegovy, BNPL) vs embody ($49/mo flat, free delivery, LegitScript-certified). Which GLP-1 provider wins?",
  },
  "altrx-vs-trimrx": {
    title: "altRx vs TrimRx (2026): $89 vs $149 GLP-1 Compared",
    description:
      "altRx ($89/mo semaglutide, flat at every dose, brand-name options) vs TrimRx (plans from $149/mo, no contract). Pricing and flexibility compared.",
  },
  "altrx-vs-wellmedr": {
    title: "altRx vs welludr (formerly wellmedr): $89 vs $35 GLP-1",
    description:
      "altRx ($89/mo semaglutide + the cheapest brand-name shelf) vs welludr ($35/mo, 100,000 patients per its site). We compared price, meds, support and guarantees.",
  },
  "embody-vs-trimrx": {
    title: "embody vs TrimRx (2026): $49 vs $149 GLP-1 Compared",
    description:
      "embody ($49/mo flat semaglutide, free delivery) vs TrimRx (plans from $149/mo, no contract). Real pricing, speed and support compared side by side.",
  },
  "embody-vs-medvi": {
    title: "embody vs Medvi (2026): $49 vs $99 GLP-1 Compared",
    description:
      "embody ($49/mo semaglutide, free delivery, refund policy) vs Medvi ($99/mo promo, all-inclusive, high-touch provider support). Price or personal care?",
  },
  "embody-vs-ro": {
    // Sept 3 CTR pass: 0.5% CTR at avg position 6 over 191 impressions (3d) -
    // ~10x below the ~4-6% benchmark for that position. SERP has no AI Overview;
    // the two comparison pages above us (glp1picks, exploretreatments) both LEAD
    // their snippet with a bolded one-line verdict, while ours led with a price
    // spec dump. Fix: title-cased for SERP authority + $69 front-loaded, but the
    // proven "Big Brand?" hook is KEPT (the Aug-24 price-format rewrite tanked
    // clicks 3/day -> 0; do not drop the hook again). Description now leads with
    // the difference NEUTRALLY - "embody vs ro" is comparison-research intent,
    // so the snippet states the real structural difference and lets the reader
    // decide (matches exploretreatments #2, which leads with a neutral factual
    // differentiator, not a winner). Oct 5, 2026: the ranking now places embody
    // (9.8) above ro (9.6) and the battle verdict names embody the winner; the
    // neutral snippet is kept because it matches the comparison-research intent.
    title: "Embody vs Ro (2026): $49 Flat or the Big Brand?",
    description:
      "embody: flat $49/mo all-in compounded semaglutide. ro: $39-then-$74-149/mo membership plus brand-name Wegovy or Zepbound. Price, speed and fit compared.",
  },
  "medvi-vs-trimrx": {
    title: "TrimRx vs Medvi (2026): Prices, Plans and Terms Compared",
    description:
      "TrimRx (plans from $149/mo, read Nov 26, 2026) vs Medvi (from $99/mo): what each includes, how they bill and which suits you. Compounded, not FDA-approved.",
  },
  "medvi-vs-wellmedr": {
    title: "Medvi vs welludr (formerly wellmedr): $99 or $35 GLP-1?",
    description:
      "Medvi ($99/mo promo with personal provider support) vs welludr ($35/mo semaglutide, 100,000 patients per its site, warranty). Is high-touch worth it?",
  },
  "medvi-vs-altrx": {
    title: "Medvi vs altRx (2026): $99 vs $89 GLP-1 Compared",
    description:
      "Medvi ($99/mo promo all-inclusive, personal support) vs altRx ($89/mo flat + brand-name options with BNPL). Pricing, medications and support compared honestly.",
  },
  "trimrx-vs-wellmedr": {
    // Oct 15, 2026: welludr leads (named winner, shown first on the page).
    title: "welludr (formerly wellmedr) vs TrimRx: $35 vs $149 GLP-1",
    description:
      "welludr ($35/mo semaglutide, weight-loss warranty) vs TrimRx (plans from $149/mo, custom dosing, no contract). Price and support compared.",
  },
  "trimrx-vs-ro": {
    title: "TrimRx vs ro (2026): Which GLP-1 Provider Fits You?",
    description:
      "TrimRx (plans from $149/mo, no long-term contract, clinical support included) vs ro (established brand, in-house pharmacy). Pricing and brand trust compared.",
  },
  "medvi-vs-ro": {
    title: "Medvi vs ro (2026): $99 All-In or Membership + Brand-Name?",
    description:
      "Medvi: $99/mo promo, all-inclusive compounded semaglutide. ro: $39 first-month membership, then $74-149/mo, plus brand-name Wegovy/Zepbound billed separately.",
  },
  "altrx-vs-ro": {
    title: "altRx vs ro (2026): $89 Flat GLP-1 or Membership + Brand?",
    description:
      "altRx: $89/mo flat compounded semaglutide (reg $199), BNPL. ro: $39 first-month membership, then $74-149/mo, plus brand-name medication. Which model fits you?",
  },
  "healthrx-vs-medvi": {
    // Originally matched the stored (CMS) title byte-for-byte (desc-only pass,
    // Aug 30); title updated Nov 18, 2026 when HealthRx's listing moved to $125, and again Dec 6, 2026 when
    // the listing moved to its month-to-month price ($139; $125 is the 3-month agreement rate).
    title: "HealthRx vs Medvi (2026): $139 vs $99 Semaglutide",
    description:
      "HealthRx's $139 month to month (or $39 first month, then $125, on a 3-month agreement) vs Medvi's $99/month all-inclusive promo. The honest math.",
  },
  "ro-vs-wellmedr": {
    title: "ro vs welludr (formerly wellmedr): Big Brand or $35 GLP-1?",
    description:
      "ro (major telehealth brand with in-house pharmacy) vs welludr ($35/mo semaglutide, 100,000 patients per its site, warranty). Brand trust vs the lowest price.",
  },
};

// Category word used in the uniform battle SERP title, per vertical. Verticals
// not listed fall back to a category-free title.
// Oct 22, 2026: Nutrafol (hair-loss) is an over-the-counter supplement, the one
// provider we compare that is not prescribed - no "licensed telehealth" badge
// and a "not required" prescription row.
const OTC_PROVIDERS = new Set(["nutrafol"]);

const BATTLE_CATEGORY_BY_VERTICAL: Record<string, string> = {
  "weight-loss": "GLP-1",
  trt: "TRT",
  "hair-loss": "Hair Loss",
  hrt: "HRT",
  ed: "ED Treatment",
};

// Title-case a "{a} vs {b}" matchup so no SERP title starts lowercase, while
// preserving any internal brand capitals (altRx -> AltRx, TrimRX -> TrimRX).
function titleCaseMatchup(label: string): string {
  return label
    .split(/\s+vs\s+/i)
    .map((side) => (side ? side.charAt(0).toUpperCase() + side.slice(1) : side))
    .join(" vs ");
}

// Title-case only the leading matchup of a curated override title (the part
// before the first ":"), so a hand-written title keeps its tested hook/price
// tail verbatim while never starting lowercase - matching the uniform titles.
function titleCaseOverrideTitle(title: string): string {
  const idx = title.indexOf(":");
  if (idx === -1) return title.charAt(0).toUpperCase() + title.slice(1);
  return `${titleCaseMatchup(title.slice(0, idx))}${title.slice(idx)}`;
}

// Desc-only meta overrides for CMS landing pages: the stored descriptions
// lack the "GLP-1" category term the audience actually searches (Aug 2026
// audit). Titles stay whatever the CMS stores - descriptions only.
const LANDING_META_DESCRIPTION: Record<string, string> = {
  semaglutide:
    "Compare the best semaglutide (GLP-1) providers of 2026 - verified prices from $35/month, licensed online prescribing, and honest reviews of every program.",
  tirzepatide:
    "The best tirzepatide providers of 2026 compared - verified GLP-1 prices from $65/month compounded, licensed online prescribing, honest pros and cons.",
  "ozempic-for-weight-loss":
    "Ozempic for weight loss in 2026: how the GLP-1 works, who prescribes it online, and verified alternatives from $35/month compared honestly.",
  "wegovy-providers":
    "Where to get Wegovy online in 2026 - providers compared, plus verified GLP-1 alternatives from $35/month when brand-name pricing doesn't fit.",
  "ozempic-alternatives":
    "Ozempic, Wegovy & Mounjaro alternatives for 2026 - verified GLP-1 options from $35/month, compared honestly on price, terms and support.",
  "switch-from-ozempic":
    "Switching from Ozempic to compounded semaglutide - how the GLP-1 switch works, verified prices from $35/month, and what to ask your prescriber.",
  "retatrutide-weight-loss":
    "Retatrutide in 2026: where the next-generation GLP-1-class candidate stands, what its trials report, and the approved options available now.",
};

// Metadata for a landing page or head-to-head battle at /<slug> (root) or
// /<vertical>/<slug> (hub). Returns { title: "Not Found" } for an unknown slug.
export async function battleMetadata(slug: string, ctx: SiteContext): Promise<Metadata> {
  // Curated 3-way comparisons (/{a}-vs-{b}-vs-{c}) resolve before 2-way battles.
  const trio = ctx.vertical === "weight-loss" ? threeWayBySlug.get(slug) : undefined;
  if (trio) return threeWayMetadata(trio, ctx);

  const config = await getConfig(ctx.vertical);

  // Check landing pages first
  const landing = (config.landingPages ?? []).find((lp) => lp.slug === slug);
  if (landing) {
    const url = canonicalUrl(ctx, `/${landing.slug}`);
    const landingDesc =
      (ctx.vertical === "weight-loss" && LANDING_META_DESCRIPTION[landing.slug]) ||
      landing.seoDescription;
    return {
      title: landing.seoTitle,
      description: landingDesc,
      robots: ctx.noindex ? { index: false, follow: false } : DEFAULT_ROBOTS,
      alternates: { canonical: url },
      openGraph: {
        title: landing.seoTitle,
        description: landingDesc,
        url,
        type: "website",
      },
    };
  }

  const battle = findBattleForSlug(config, slug);
  if (!battle) return { title: "Not Found" };

  // Reverse-pair canonicalization: if another battle compares the same two
  // providers in the opposite order (e.g. altrx-vs-noom and noom-vs-altrx),
  // both target the same query intent and split ranking signals. Point every
  // page for a given provider pair at one deterministic canonical - the
  // alphabetically-first SERVED slug (stored slugs mapped through
  // SLUG_ALIASES, see src/lib/battle-slugs.ts) - so Google consolidates them
  // into one result and the canonical is never a URL the proxy redirects.
  const canonicalSlug = canonicalPairSlug(config, battle);
  const url = canonicalUrl(ctx, `/${canonicalSlug}`);

  // SERP title: a curated per-matchup override title wins when one exists (these
  // carry tested CTR hooks/prices - e.g. the question format on altrx-vs-embody
  // measured 18.2% vs 6.7% for the price format, and embody-vs-ro keeps its
  // "Big Brand?" hook because the price rewrite tanked its clicks). The override
  // is title-cased at the matchup so it never starts lowercase. Battles without
  // an override fall back to the uniform, competitor-style neutral pattern
  // "{A} vs {B} (2026): {Category} Cost, Plans & Meds Compared". DESCRIPTIONS
  // are always the bespoke override (real prices) when present.
  const override = ctx.vertical === "weight-loss" ? BATTLE_SEO_OVERRIDES[slug] : undefined;
  const baseLabel = (battle.matchupLabel ?? battle.title.split(":")[0]).trim();
  const battleCategory = BATTLE_CATEGORY_BY_VERTICAL[ctx.vertical];
  // Oct 25, 2026: Ahrefs flags titles over 60 characters, and long matchup
  // names ("Taurus Meds vs Brightmeds") overflowed the uniform pattern. The
  // pattern now degrades in steps until it fits: drop the category, then the
  // "Meds", then the detail - the matchup and year always stay.
  const matchupLabel = titleCaseMatchup(baseLabel);
  const categoryPrefix =
    battleCategory && !baseLabel.toLowerCase().includes(battleCategory.toLowerCase()) ? `${battleCategory} ` : "";
  const titleCandidates = [
    `${matchupLabel} (2026): ${categoryPrefix}Cost, Plans & Meds Compared`,
    `${matchupLabel} (2026): Cost, Plans & Meds Compared`,
    `${matchupLabel} (2026): Cost & Plans Compared`,
    `${matchupLabel} (2026): Compared`,
  ];
  const metaTitle = override?.title
    ? titleCaseOverrideTitle(override.title)
    : (titleCandidates.find((t) => t.length <= 60) ?? titleCandidates[titleCandidates.length - 1]);
  const metaDescription = override?.description ?? battle.description;

  // Thin, low-demand matchups (Tier-2-brand pairs) are noindex,follow so crawl
  // budget concentrates on the money battles - see NOINDEX_WL_BATTLE_SLUGS.
  const isThinNoindex =
    (ctx.vertical === "weight-loss" && NOINDEX_WL_BATTLE_SLUGS.has(slug)) ||
    NOINDEX_BATTLE_SLUGS.has(slug);

  return {
    title: metaTitle,
    description: metaDescription,
    robots: ctx.noindex
      ? { index: false, follow: false }
      : isThinNoindex
        ? { index: false, follow: true }
        : DEFAULT_ROBOTS,
    alternates: { canonical: url },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url,
      type: "article",
    },
  };
}

/// Read-more treatment for long editorial copy: the first `n` sentences stay
// visible, the remainder renders inside a native <details> element - so ALL
// content is in the initial HTML/DOM for search engines, and the toggle is
// purely visual (no JS, no fetch). Sentence splitting and key-fact bolding
// come from the shared prose module.
function ReadMoreProse({ text, label, visibleSentences = 2 }: { text: string; label: string; visibleSentences?: number }) {
  const [visible, rest] = splitSentences(text, visibleSentences);
  if (!rest) {
    return (
      <p className="mb-6 max-w-[820px] text-[16px] leading-[1.85] sm:text-[15px] text-gray-600">
        <BoldKeyFacts text={text} />
      </p>
    );
  }
  return (
    <div className="mb-6 max-w-[820px]">
      <p className="text-[16px] leading-[1.85] sm:text-[15px] text-gray-600">
        <BoldKeyFacts text={visible} />
      </p>
      <details className="group mt-1.5">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-[14px] font-semibold text-[#0C4B75] hover:underline [&::-webkit-details-marker]:hidden">
          {label}
          <span className="text-[11px] transition-transform group-open:rotate-180">▾</span>
        </summary>
        <ReadableProse text={rest} className="mt-2" paragraphClassName="text-[16px] leading-[1.85] sm:text-[15px] text-gray-600" />
      </details>
    </div>
  );
}

export async function BattlePageView({ slug, ctx }: { slug: string; ctx: SiteContext }) {
  // Curated 3-way comparisons render their own template.
  const trio = ctx.vertical === "weight-loss" ? threeWayBySlug.get(slug) : undefined;
  if (trio) return ThreeWayPageView({ trio, ctx });

  const config = await getConfig(ctx.vertical);

  // ───── LANDING PAGE ─────
  const landing = (config.landingPages ?? []).find((lp) => lp.slug === slug);
  if (landing) {
    // Build a config override with custom provider order + positions
    const customConfig = {
      ...config,
      ranking: {
        ...config.ranking,
        providerOrder: landing.providerOrder.length > 0 ? landing.providerOrder : config.ranking.providerOrder,
      },
    };

    const baseOrder = landing.providerOrder.length > 0 ? landing.providerOrder : config.ranking.providerOrder;
    // Page-specific card facts (verified molecule/brand price per provider) and,
    // on molecule pages, only the providers that publish that molecule.
    const focus = ctx.vertical === "weight-loss" ? landingFocusFor(landing.slug, baseOrder) : null;
    const providerOrder = focus ? focus.providerIds : baseOrder;

    // Top-level page node: a MedicalWebPage with audience, condition and
    // (where logged) reviewer - see src/lib/medical-schema.ts.
    const schemaData = {
      "@context": "https://schema.org",
      ...medicalWebPageFields(ctx.vertical, canonicalUrl(ctx, `/${landing.slug}`), `/${ctx.vertical}/${landing.slug}`),
      name: landing.seoTitle,
      description: landing.seoDescription,
      dateModified: landing.updatedAt || CONTENT_LAST_UPDATED,
      publisher: { "@type": "Organization", name: ctx.brandName, url: ctx.origin },
    };

    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: landing.h1,
      numberOfItems: providerOrder.length,
      itemListElement: providerOrder.map((id, i) => {
        const p = config.providers.find((pr) => pr.id === id);
        return { "@type": "ListItem", position: i + 1, name: p?.name ?? id };
      }),
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl(ctx, "/") },
        { "@type": "ListItem", position: 2, name: landing.h1, item: canonicalUrl(ctx, `/${landing.slug}`) },
      ],
    };

    // FAQ schema from editorial sections
    const landingFaqSchema = landing.editorialSections && landing.editorialSections.length > 0 ? {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: landing.editorialSections.map((s) => ({
        "@type": "Question",
        name: s.heading,
        acceptedAnswer: { "@type": "Answer", text: s.body.replace(/<[^>]*>/g, "") },
      })),
    } : null;

    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        {landingFaqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingFaqSchema) }} />}
        <ComparisonLayout
          config={customConfig}
          linkPrefix={ctx.prefix}
          cardIntroMode={focus ? "short" : "full"}
          priceNotes={focus?.priceNotes}
          onlyProviderIds={focus ? focus.providerIds : undefined}
          heroOverrides={{
            h1: landing.h1,
            h2: landing.h2,
            description: landing.heroDescription,
          }}
          byline={<MedicalReviewBar path={`/${ctx.vertical}/${landing.slug}`} compact />}
          intro={
            // FDA NAION safety update (Nov 9, 2026) once, above the provider
            // cards, on the two molecule landings only (operator request, Nov 18, 2026).
            ctx.vertical === "weight-loss" && (landing.slug === "semaglutide" || landing.slug === "tirzepatide") ? (
              <section className="mx-auto max-w-[1200px] px-4 pt-4 sm:pt-6">
                <FdaSafetyUpdate />
              </section>
            ) : undefined
          }
        >
          {/* Verified price table + key facts from the price index, above
              the editorial sections on every weight-loss landing page
              (content refresh for Bing/Copilot, Nov 11, 2026). */}
          {ctx.vertical === "weight-loss" && (
            <div className="mx-auto max-w-[1200px] px-4 pt-10">
              <VerifiedPricesGlance
                config={config}
                focus={/semaglutide|wegovy|ozempic/.test(landing.slug) ? "semaglutide" : /tirzepatide|zepbound|mounjaro/.test(landing.slug) ? "tirzepatide" : "both"}
              />
            </div>
          )}
          {landing.editorialSections && landing.editorialSections.length > 0 ? (
            <LandingEditorial sections={landing.editorialSections} />
          ) : (
            <EditorialContent />
          )}
          {ctx.vertical === "weight-loss" && (
            <div className="mx-auto max-w-[1200px] px-4 pb-12">
              <GuideCluster currentSlug={landing.slug} prefix={ctx.prefix} />
            </div>
          )}
          <div className="mx-auto max-w-[1200px] px-4 pb-12">
            <SiblingLinks
              title={`More ${CATEGORY_LABEL[ctx.vertical] ?? ""} comparisons`.replace(/\s+/g, " ")}
              links={pickSiblings(comparisonSiblings(config, ctx), hubLink(ctx, `/${landing.slug}`), 10)}
            />
          </div>
          <div className="mx-auto max-w-[1200px] px-4 pb-12">
            <MedicalDisclaimer vertical={ctx.vertical} />
          </div>
        </ComparisonLayout>
      </>
    );
  }

  // ───── BATTLE PAGE ─────
  // Direct match, or a stored battle whose slug is an alias of this one (the
  // blob may hold "ro-vs-trimrx" while the proxy serves it at "trimrx-vs-ro").
  const battle = findBattleForSlug(config, slug);
  if (!battle) {
    // A reversed ordering of a live matchup ("ro-vs-trimrx" for "trimrx-vs-ro")
    // is a typed or AI-constructed URL for the same page, not a missing page.
    // Oct 26, 2026: Bing's AI Performance export showed Copilot citing one
    // such URL 17 times while it 404'd. Redirect to the live slug instead.
    const parts = slug.split("-vs-");
    if (parts.length === 2) {
      const reversedBattle = (config.battles ?? []).find((b) => b.slug === `${parts[1]}-vs-${parts[0]}`);
      if (reversedBattle) {
        // Through canonicalPairSlug, never to a slug the proxy aliases away
        // (Nov 15, 2026 audit F1: that bounced back here in a loop).
        const target = canonicalPairSlug(config, reversedBattle);
        if (target !== slug) permanentRedirect(hubLink(ctx, `/${target}`));
      }
    }
    return notFound();
  }

  // Collapse reverse-pair duplicates (e.g. embody-vs-altrx ↔ altrx-vs-embody):
  // both slugs render the same matchup and compete in search. 308-redirect any
  // non-canonical slug to the single canonical slug for this provider pair
  // (alphabetically-first SERVED slug, see src/lib/battle-slugs.ts) so only
  // one URL is indexed and its authority is pooled.
  const pairSlug = canonicalPairSlug(config, battle);
  if (pairSlug !== slug) {
    permanentRedirect(hubLink(ctx, `/${pairSlug}`));
  }

  const p1 = config.providers.find((p) => p.id === battle.provider1Id);
  const p2 = config.providers.find((p) => p.id === battle.provider2Id);
  if (!p1 || !p2) return notFound();

  // Display label for the "X vs Y" matchup (breadcrumb, FAQ, schema). A battle
  // can lead the label with a high-demand brand via matchupLabel without
  // reordering provider1/provider2 (which drives winner logic).
  const matchupLabel = battle.matchupLabel || `${p1.name} vs ${p2.name}`;

  // Objective framing: no declared "winner". Map the per-side verdict points to
  // each provider (the CMS stores them as winner/loser points) so both columns
  // read as an even "go with X if… / go with Y if…" recommendation.
  const p1IsBattleWinner = battle.winnerId === p1.id;
  const p1VerdictPoints = p1IsBattleWinner ? (battle.verdictWinnerPoints ?? []) : (battle.verdictLoserPoints ?? []);
  const p2VerdictPoints = p1IsBattleWinner ? (battle.verdictLoserPoints ?? []) : (battle.verdictWinnerPoints ?? []);

  // Per-provider deep dives. Each provider gets its own rich, full section
  // (intro, what-you-get, pricing, pros/cons, CTA)
  // pulled from that provider's review data - so the page reads as two honest,
  // standalone write-ups rather than a "who wins" head-to-head. `bestForFallback`
  // covers providers that don't have a review entry yet.
  const p1Review = (config.reviews ?? []).find((r) => r.providerId === p1.id);
  const p2Review = (config.reviews ?? []).find((r) => r.providerId === p2.id);
  const deepDives = [
    { provider: p1, review: p1Review, bestForFallback: p1VerdictPoints },
    { provider: p2, review: p2Review, bestForFallback: p2VerdictPoints },
  ];

  // CRO layer (rolled out to all battles after the embody-vs-ro prototype):
  // quick answer, fit finder, Reddit synthesis, read-more accordions (content
  // stays fully in the DOM via <details>) and sticky-CTA hierarchy. All
  // data-driven from each battle's own verdict fields - presentation only.
  const verdictWinner = battle.winnerId === p2.id ? p2 : battle.winnerId === p1.id ? p1 : null;
  const verdictRunnerUp = verdictWinner === p1 ? p2 : verdictWinner === p2 ? p1 : null;
  const winnerPts = battle.verdictWinnerPoints ?? [];
  const runnerUpPts = battle.verdictLoserPoints ?? [];

  // "Short answer" box (top of page): the one-line verdict a searcher came for,
  // above the fold, before any prose. Numeric scores are our real editorial
  // ranking scores (the same values shown on ranking/home cards), pulled by the
  // provider's index in the ranking - shown ONLY when they agree with the
  // declared winner, so the number never contradicts the verdict. No invented
  // figures: when scores would conflict or are missing, the box runs without them.
  const rankingScoreFor = (id: string): number | undefined => {
    const idx = config.ranking.providerOrder.indexOf(id);
    return idx >= 0 ? config.ranking.positions[idx]?.score : undefined;
  };
  const winnerScore = verdictWinner ? rankingScoreFor(verdictWinner.id) : undefined;
  const runnerUpScore = verdictRunnerUp ? rankingScoreFor(verdictRunnerUp.id) : undefined;
  const showShortAnswerScores =
    winnerScore != null && runnerUpScore != null && winnerScore >= runnerUpScore;
  const shortAnswerReason = winnerPts[0] ?? runnerUpPts[0] ?? "";

  // Above-the-fold quick-comparison rows: the three decisions searchers care
  // about first (price, prescription, delivery), pulled from this battle's own
  // feature data so every value is real. The prescription row is a market
  // constant - every provider we compare requires a licensed-provider review.
  const findFeature = (re: RegExp) => (battle.features ?? []).find((f) => re.test(f.feature));
  const rxRow = (id: string) => (OTC_PROVIDERS.has(id) ? "Not required - over-the-counter supplement" : "Required - online provider review");
  const priceRow = findFeature(/price|cost/i);
  const shippingRow = findFeature(/shipping|delivery|speed/i);
  const medsRow = findFeature(/medication|treatment/i);
  const quickRows = [
    priceRow && { label: "Starting price", v1: priceRow.provider1Value, v2: priceRow.provider2Value },
    medsRow && { label: "Medications", v1: medsRow.provider1Value, v2: medsRow.provider2Value },
    { label: "Prescription", v1: rxRow(p1.id), v2: rxRow(p2.id) },
    shippingRow && { label: "Delivery", v1: shippingRow.provider1Value, v2: shippingRow.provider2Value },
  ].filter(Boolean) as { label: string; v1: string; v2: string }[];

  // Related comparisons - other battles featuring either provider (internal links).
  // Ordered by relevance: comparisons involving this matchup's winner surface
  // first (a reader is most likely to keep evaluating the winner against other
  // options), then the rest in config order - the stable sort preserves that
  // order within each tier.
  const relatedBattles = (config.battles ?? [])
    .filter(
      (b) =>
        b.slug !== battle.slug &&
        servesBattle(config, ctx.vertical, b) &&
        [b.provider1Id, b.provider2Id].some((id) => id === p1.id || id === p2.id)
    )
    .map((b) => {
      const bp1 = config.providers.find((p) => p.id === b.provider1Id);
      const bp2 = config.providers.find((p) => p.id === b.provider2Id);
      if (!bp1 || !bp2) return null;
      const featuresWinner =
        b.provider1Id === battle.winnerId || b.provider2Id === battle.winnerId;
      return { slug: b.slug, bp1, bp2, featuresWinner };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => Number(b.featuresWinner) - Number(a.featuresWinner))
    .slice(0, 6);

  // Curated 3-way comparisons featuring BOTH of this battle's providers - the
  // only internal path into the trio pages, so every trio gets inbound links
  // from its three constituent head-to-heads. Weight-loss only (the registry
  // is a WL registry).
  const relatedTrios =
    ctx.vertical === "weight-loss"
      ? THREE_WAY_COMPARISONS.filter(
          (t) => t.providerIds.includes(p1.id) && t.providerIds.includes(p2.id)
        ).map((t) => ({
          slug: t.slug,
          names: t.providerIds.map(
            (id) => config.providers.find((p) => p.id === id)?.name ?? id
          ),
        }))
      : [];

  // FAQ - real, query-shaped questions answered from grounded battle content.
  // Expands the queries the page can rank for (long-tail + People Also Ask) and
  // powers both the visible FAQ section and the FAQPage schema.
  const catToQuestion = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes("pric") || n.includes("value")) return `Is ${p1.name} cheaper than ${p2.name}?`;
    if (n.includes("ship") || n.includes("speed")) return `Which is faster, ${p1.name} or ${p2.name}?`;
    if (n.includes("medication")) return `Which has more medication options, ${p1.name} or ${p2.name}?`;
    if (n.includes("medical") || n.includes("care") || n.includes("support") || n.includes("monitor")) return `Which has better medical support, ${p1.name} or ${p2.name}?`;
    if (n.includes("customer") || n.includes("experience") || n.includes("service") || n.includes("personal")) return `Which has better customer reviews, ${p1.name} or ${p2.name}?`;
    if (n.includes("flexib")) return `Which offers more flexible plans, ${p1.name} or ${p2.name}?`;
    if (n.includes("focus") || n.includes("simplic")) return `Which is more focused on weight loss, ${p1.name} or ${p2.name}?`;
    if (n.includes("range") || n.includes("beyond")) return `Does ${p2.name} offer more than weight loss compared to ${p1.name}?`;
    if (n.includes("brand") || n.includes("track") || n.includes("pharmacy")) return `Which is the more established brand, ${p1.name} or ${p2.name}?`;
    if (n.includes("transparen") || n.includes("certif")) return `Which is more transparent about pricing, ${p1.name} or ${p2.name}?`;
    return `${name}: ${p1.name} or ${p2.name}?`;
  };

  const battleFaqs = [
    { question: `Which is better, ${matchupLabel}?`, answer: battle.verdict },
    ...battle.categories.map((cat) => ({ question: catToQuestion(cat.name), answer: cat.explanation })),
  ].filter((f, i, arr) => !!f.answer && arr.findIndex((x) => x.question === f.question) === i);

  const battleUpdatedAt = latestUpdate(battle.updatedAt);

  // Named author for the byline + schema (same expert the article and review
  // templates credit), branded for the current context.
  const battleAuthor = config.experts?.[0]
    ? {
        ...config.experts[0],
        name: config.experts[0].name.replace(/TopWeightLoss/gi, ctx.brandTeam.replace(/\s+Team$/i, "")),
      }
    : null;

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Article",
    // Keyed by the SERVED slug (= the requested one, past the canonical check
    // above), not the stored slug, which may be an alias.
    ...pageReviewSchema(`/${ctx.vertical}/${slug}`),
    headline: battle.title,
    description: battle.description,
    image: [DEFAULT_OG_IMAGE.url],
    datePublished: battle.publishedAt ?? "2026-06-01",
    dateModified: battleUpdatedAt,
    // The research team is a group, so it is an Organization, not a Person.
    author: {
      "@type": "Organization",
      name: battleAuthor ? battleAuthor.name : ctx.brandTeam,
      url: canonicalUrl(ctx, "/about"),
    },
    publisher: {
      "@type": "Organization",
      name: ctx.brandName,
      url: ctx.origin,
      logo: { "@type": "ImageObject", url: `${ctx.origin}/treatmentshub.png` },
    },
    // Page entity: a MedicalWebPage with audience, condition and (where logged)
    // reviewer - see src/lib/medical-schema.ts.
    mainEntityOfPage: medicalWebPageFields(ctx.vertical, canonicalUrl(ctx, `/${slug}`), `/${ctx.vertical}/${slug}`),
  };

  const battleBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl(ctx, "/") },
      { "@type": "ListItem", position: 2, name: matchupLabel, item: canonicalUrl(ctx, `/${slug}`) },
    ],
  };

  const battleFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: battleFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(battleBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(battleFaqSchema) }} />

      <div className="min-h-screen bg-[#FAFAFA]">
        {/* ───── HERO ───── */}
        <section className="relative overflow-hidden border-b border-gray-200 bg-white">
          {/* Subtle gradient accent */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0C4B75] via-[#1a8cd8] to-[#0C4B75]" />
          {/* Mobile-tight hero: less padding, a smaller subtitle, and a single
              wrapping byline row - the fold should reach real content, not
              spend itself on credits. Desktop keeps its previous scale. */}
          <div className="mx-auto max-w-[1100px] px-4 pb-5 pt-4 sm:px-6 sm:pb-14 sm:pt-12">
            <Breadcrumbs
              items={[
                { label: "Home", href: hubLink(ctx, "/") },
                { label: matchupLabel },
              ]}
            />

            <h1 className="text-[22px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#191919] sm:text-[38px] sm:leading-[1.15] sm:tracking-normal">
              {battle.title}
            </h1>
            <p className="mt-2 max-w-xl text-[14px] leading-[1.45] text-gray-700 sm:mt-3 sm:text-[15px] sm:leading-relaxed">
              {battle.subtitle || battle.description}
            </p>
            {/* One quiet credibility line - byline, medical review and date read
                as a single strand of muted metadata, so nothing here competes
                with the H1 above or the value block below. No bold-dark names,
                no uppercase pseudo-labels: this is a caption, not a headline. */}
            <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11.5px] leading-[1.5] text-gray-500 sm:mt-4 sm:text-[12.5px]">
              {config.experts && config.experts.length > 0 && (
                <>
                  <span>
                    By{" "}
                    <Link href={hubLink(ctx, "/about")} className="font-medium text-gray-600 underline-offset-2 hover:text-[#0C4B75] hover:underline">
                      The {ctx.brandTeam.replace(/\s+Team$/i, "")} Research Team
                    </Link>
                  </span>
                  {/* Separator belongs to the byline: without it the line
                      opened on a stray dot (seen on HRT, which had no byline). */}
                  <span className="text-gray-400">·</span>
                </>
              )}
              <LastUpdated date={battleUpdatedAt} />
            </div>
            {/* The byline above already credits the research team where a team
                record exists; the unlogged-page writer credit shows only where it does not. */}
            <MedicalReviewBar path={`/${ctx.vertical}/${slug}`} className="mt-3 max-w-[760px] sm:mt-4" writerCredit={!(config.experts && config.experts.length > 0)} />
            <TrustDisclosure disclaimerHref={"/weight-loss/disclaimer"} />
          </div>
        </section>

        <div className="mx-auto max-w-[1100px] px-4 pt-10 pb-28 sm:px-6 sm:pb-10">
          {/* ───── THE VERDICT ─────
              The answer a searcher came for, above the fold, before any prose -
              in the site's editorial verdict-card style (matches the review
              "bottom line" and cheapest-glp1 "short answer" cards). Winner logos
              anchor it; the score pill shows only when our rubric agrees with the
              named winner. Renders only when a winner is named. */}
          {verdictWinner && verdictRunnerUp && shortAnswerReason && (
            <div className="mb-8 max-w-[820px] overflow-hidden rounded-2xl border border-[#0C4B75]/20 bg-white shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-gray-100 bg-[#F3F9FD] px-5 py-3 sm:px-6">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0C4B75]">
                  Our top choice
                </p>
                {showShortAnswerScores && (
                  <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11.5px] font-bold text-[#0C4B75] shadow-sm ring-1 ring-[#0C4B75]/15">
                    <Star className="h-3.5 w-3.5 fill-[#FDB515] text-[#FDB515]" strokeWidth={0} />
                    {winnerScore}/10 vs {runnerUpScore}/10
                  </span>
                )}
              </div>
              <div className="flex items-start gap-4 p-5 sm:p-6">
                <div className="hidden h-[38px] w-[104px] shrink-0 items-center sm:flex">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={verdictWinner.logo}
                {...imgDims(verdictWinner.logo)}
                    alt={`${verdictWinner.name} logo`}
                    className="max-h-full max-w-full object-contain object-left"
                  />
                </div>
                <p className="text-[15.5px] leading-[1.8] text-gray-800 sm:text-[16px]">
                  <span className="font-bold text-[#191919]">{verdictWinner.name}</span> is our top
                  choice for most people: <BoldKeyFacts text={shortAnswerReason.replace(/\.$/, "")} />.{" "}
                  Full reasoning, pricing and the cases where {verdictRunnerUp.name} wins are below.
                </p>
              </div>
            </div>
          )}

          {/* ───── OPERATOR CHANNEL VIDEO ─────
              Lite/facade player + VideoObject JSON-LD, after the verdict and
              above the comparison tables. Renders only when the battle sets a
              videoId. */}
          {battle.videoId && (
            <YoutubeEmbed
              videoId={battle.videoId}
              title={battle.videoTitle ?? battle.title}
              description={battle.videoDescription}
              uploadDate={battle.videoUploadDate}
              className="mb-8 max-w-[820px]"
            />
          )}

          {/* ───── REDDIT COMMUNITY CAROUSEL (verified threads only) ───── */}
          {ctx.vertical === "weight-loss" && (
            <RedditThreadCarousel
              providers={[p1, p2]}
              reviewHrefFor={(id) => hubLink(ctx, `/reviews/${id}`)}
            />
          )}

          {/* ───── EVIDENCE -> CONCLUSION SYNTHESIS ─────
              Reads the threads shown directly above and says what keeps coming
              up - one written summary per provider, from the same registry as
              the threads themselves, so it only renders on verified material. */}
          {ctx.vertical === "weight-loss" &&
            [p1, p2].some((p) => REDDIT_COMMUNITY_FEEDBACK[p.id]?.themes) && (
              <div className="mb-14 max-w-[820px] rounded-2xl border border-gray-200 bg-gray-50/60 p-5 sm:p-6">
                <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.07em] text-[#0C4B75]">
                  What we found
                </p>
                <div className="space-y-3 text-[16px] leading-[1.7] sm:text-[14px] text-gray-600">
                  {[p1, p2].map((p) =>
                    REDDIT_COMMUNITY_FEEDBACK[p.id]?.themes ? (
                      <p key={p.id}>
                        <span className="font-bold text-[#191919]">{p.name}:</span>{" "}
                        {REDDIT_COMMUNITY_FEEDBACK[p.id].themes}
                      </p>
                    ) : null
                  )}
                </div>
              </div>
            )}

          {/* ───── ABOVE-THE-FOLD QUICK COMPARISON ─────
              The three decisions searchers came for - price, prescription,
              delivery - answered before any scrolling, from real feature data. */}
          {quickRows.length > 0 && (
            <div className="mb-12 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full table-fixed border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-gray-200 bg-gray-50/80">
                    <th className="w-[26%] py-3 pl-4 pr-2 text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400 sm:w-[22%] sm:py-3.5 sm:text-[12px]">
                      At a glance
                    </th>
                    <th className="py-3 px-2 text-[13px] font-bold text-[#191919] sm:py-3.5 sm:px-3 sm:text-[15px]">{p1.name}</th>
                    <th className="py-3 px-2 pr-4 text-[13px] font-bold text-[#191919] sm:py-3.5 sm:px-3 sm:text-[15px]">{p2.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {quickRows.map((row, i) => (
                    <tr key={i} className="border-b border-gray-100 align-top last:border-0">
                      <td className="py-3 pl-4 pr-2 text-[12.5px] font-semibold leading-snug text-gray-500 sm:py-3.5 sm:text-[13.5px]">
                        {row.label}
                      </td>
                      {/* break-words: slash-joined values (e.g. medication lists)
                          have no natural break points and would clip on mobile */}
                      <td className="break-words py-3 px-2 text-[12.5px] leading-snug text-[#191919] sm:py-3.5 sm:px-3 sm:text-[14px]">{row.v1}</td>
                      <td className="break-words py-3 px-2 pr-4 text-[12.5px] leading-snug text-[#191919] sm:py-3.5 sm:px-3 sm:text-[14px]">{row.v2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* Freshness line - SERP winners date-stamp their prices; ours
                  are verified against published rates on every content pass. */}
              <p className="border-t border-gray-100 px-4 py-2.5 text-[11.5px] text-gray-400">
                Prices are the providers&rsquo; published rates at our last verification - confirm the
                final figure at checkout, as offers change.{" "}
                <Link href={"/weight-loss/how-we-rank"} className="font-medium text-gray-500 underline underline-offset-2 hover:text-[#0C4B75]">
                  How we verify prices
                </Link>
              </p>
            </div>
          )}

          {/* ───── CUSTOMER REVIEWS, SIDE BY SIDE ─────
              Both providers' stored review sets by experience area, from the
              review registry and its themes (weight-loss only; renders nothing
              unless both sides have themes and eight or more stored reviews). */}
          {ctx.vertical === "weight-loss" &&
            getReviewRecord(ctx.vertical, p1.id) &&
            getReviewRecord(ctx.vertical, p2.id) && (
              <ReviewFaceoff
                a={{ name: p1.name, href: hubLink(ctx, `/reviews/${p1.id}`), record: getReviewRecord(ctx.vertical, p1.id)! }}
                b={{ name: p2.name, href: hubLink(ctx, `/reviews/${p2.id}`), record: getReviewRecord(ctx.vertical, p2.id)! }}
                className="mb-12"
              />
            )}

          {/* ───── PROVIDER CARDS (enriched) ───── */}
          <div className="relative mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* VS badge - desktop: absolute-centered between the two columns */}
            <div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0C4B75]/20 bg-white text-[13px] font-extrabold text-[#0C4B75] shadow-sm">
                VS
              </div>
            </div>

            {[p1, p2].map((provider, idx) => {
              return (
              <Fragment key={provider.id}>
                {/* VS badge - mobile: sits in the gap BETWEEN the two stacked cards */}
                {idx === 1 && (
                  <div className="flex items-center justify-center sm:hidden -my-1">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0C4B75]/20 bg-white text-[12px] font-extrabold text-[#0C4B75]">
                      VS
                    </div>
                  </div>
                )}
              <div className="relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white px-6 pb-6 pt-7 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-[40px] w-[110px] items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={provider.logo} {...imgDims(provider.logo)} alt={`${provider.name} logo`} className="max-h-full max-w-full object-contain" />
                  </div>
                </div>

                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-gray-100 pb-3">
                  {ctx.vertical !== "hearing-aids" && !OTC_PROVIDERS.has(provider.id) && <LicensedTelehealthBadge />}
                </div>

                <p className="mb-4 text-[14px] leading-relaxed text-gray-500">
                  {provider.tagline}
                </p>

                <ul className="mb-5 space-y-2">
                  {provider.highlights.slice(0, 3).map((h, hi) => (
                    <li key={hi} className="flex items-start gap-2 text-[13px] text-gray-800">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" strokeWidth={2} />
                      {h}
                    </li>
                  ))}
                </ul>

                <ProviderCta
                  href={provider.affiliateUrl}
                  providerName={provider.name}
                  providerSlug={provider.id}
                  pageType="battle"
                  sourceFlow="battle_page"
                  placement="battle_cta"
                  className="mt-auto flex h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0C4B75] text-[14px] font-bold text-white transition-colors hover:bg-[#093d61]"
                >
                  Visit {provider.name}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </ProviderCta>
              </div>
              </Fragment>
              );
            })}
          </div>

          {/* ───── PER-PROVIDER DEEP DIVES ───── */}
          <div className="mb-14">
            <div className="mb-8 max-w-[760px]">
              <p className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.07em] text-[#0C4B75]">
                The full breakdown
              </p>
              <h2 className="text-[24px] font-bold text-[#191919]">
                {p1.name} vs {p2.name}: a closer look at each
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-gray-600">
                {ctx.vertical === "weight-loss"
                  ? "Both are solid GLP-1 weight loss providers, and honestly you can’t go too wrong either way."
                  : "Both are credible providers in this category, and the right pick comes down to fit."}{" "}
                So instead of crowning a &ldquo;winner,&rdquo; here&rsquo;s the
                real rundown on each - what you get, what it actually costs, and what
                real customers are saying - so you can pick the one that fits <em>you</em>.
              </p>
            </div>

            <div className="space-y-10">
              {deepDives.map(({ provider, review, bestForFallback }) => {
                const features = review?.keyFeatures?.length ? review.keyFeatures : provider.highlights;
                const bestFor = review?.bestFor?.length ? review.bestFor : bestForFallback;
                const plans = review?.pricingPlans ?? [];
                const pros = review?.pros ?? [];
                const cons = review?.cons ?? [];
                const badges = visibleTrustBadges(review?.trustBadges);
                const lead = review?.reviewIntro || provider.tagline;

                return (
                  <section
                    key={provider.id}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                  >
                    {/* Accent bar */}
                    <div className="h-1 bg-gradient-to-r from-[#0C4B75] via-[#1a8cd8] to-[#0C4B75]" />

                    <div className="p-6 sm:p-8">
                      {/* Header: logo + badge + quick CTA */}
                      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-6">
                        <div className="flex flex-wrap items-center gap-4">
                          <div className="flex h-[44px] w-[130px] items-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={provider.logo} {...imgDims(provider.logo)} alt={`${provider.name} logo`} className="max-h-full max-w-full object-contain" />
                          </div>
                          {ctx.vertical !== "hearing-aids" && !OTC_PROVIDERS.has(provider.id) && (
                            <div className="border-l border-gray-200 pl-4">
                              <LicensedTelehealthBadge />
                            </div>
                          )}
                        </div>
                        <ProviderCta
                          href={provider.affiliateUrl}
                          providerName={provider.name}
                          providerSlug={provider.id}
                          pageType="battle"
                          sourceFlow="battle_page"
                          placement="battle_cta"
                          className="inline-flex h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#0C4B75] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#093d61]"
                        >
                          Visit {provider.name}
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </ProviderCta>
                      </div>

                      {/* Intro */}
                      <h3 className="mb-2.5 text-[20px] font-bold text-[#191919]">
                        What is {provider.name}?
                      </h3>
                      <ReadMoreProse text={lead} label={`Read the full ${provider.name} breakdown`} />

                      {/* Trust badges */}
                      {badges.length > 0 && (
                        <div className="mb-8 flex flex-wrap gap-2">
                          {badges.map((b, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-[12px] font-semibold text-gray-600"
                            >
                              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" strokeWidth={2} />
                              {b}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* What you get + Who it's best for */}
                      <div className="mb-8 grid gap-6 sm:grid-cols-2">
                        <div>
                          <h4 className="mb-3 flex items-center gap-2 text-[15px] font-bold text-[#191919]">
                            <Check className="h-4 w-4 text-emerald-500" strokeWidth={2.5} />
                            What you get with {provider.name}
                          </h4>
                          <ul className="space-y-2">
                            {features.map((f, i) => (
                              <li key={i} className="flex items-start gap-2 text-[14px] leading-[1.6] text-gray-600">
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" strokeWidth={2} />
                                {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                        {bestFor.length > 0 && (
                          <div>
                            <h4 className="mb-3 flex items-center gap-2 text-[15px] font-bold text-[#191919]">
                              <Sparkles className="h-4 w-4 text-[#0C4B75]" strokeWidth={2} />
                              Who {provider.name} is best for
                            </h4>
                            <ul className="space-y-2">
                              {bestFor.map((f, i) => (
                                <li key={i} className="flex items-start gap-2 text-[14px] leading-[1.6] text-gray-600">
                                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0C4B75]" strokeWidth={2} />
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Pricing */}
                      {plans.length > 0 ? (
                        <div className="mb-8">
                          <h4 className="mb-1.5 text-[17px] font-bold text-[#191919]">
                            How much does {provider.name} cost?
                          </h4>
                          {review?.pricingSummary && (
                            <div className="mb-4 [&>div]:mb-0 [&_p]:text-[14px] [&_p]:leading-[1.7] [&_p]:text-gray-500">
                              <ReadMoreProse
                                text={review.pricingSummary}
                                label="Full pricing details"
                                visibleSentences={1}
                              />
                            </div>
                          )}
                          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {plans.map((plan, i) => (
                              <div key={i} className="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
                                <p className="text-[13px] font-bold text-[#191919]">{plan.name}</p>
                                <p className="mb-2 text-[12px] text-gray-500">{plan.medication}</p>
                                <div className="flex items-baseline gap-1.5">
                                  <span className="text-[22px] font-extrabold text-[#0C4B75]">{plan.price}</span>
                                  {plan.regularPrice && (
                                    <span className="text-[13px] text-gray-400 line-through">{plan.regularPrice}</span>
                                  )}
                                  {plan.unit && <span className="text-[12px] text-gray-400">{plan.unit}</span>}
                                </div>
                                {plan.cadence && (
                                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                                    {plan.cadence}
                                  </p>
                                )}
                                {plan.highlights && plan.highlights.length > 0 && (
                                  <ul className="mt-3 space-y-1.5 border-t border-gray-200 pt-3">
                                    {plan.highlights.map((h, hi) => (
                                      <li key={hi} className="flex items-start gap-1.5 text-[12px] leading-[1.5] text-gray-500">
                                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" strokeWidth={2} />
                                        {h}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : review?.pricingSummary ? (
                        <div className="mb-8">
                          <h4 className="mb-1.5 text-[17px] font-bold text-[#191919]">
                            How much does {provider.name} cost?
                          </h4>
                          <p className="max-w-[820px] text-[16px] leading-[1.7] sm:text-[14px] text-gray-500">
                            {review.pricingSummary}
                          </p>
                        </div>
                      ) : null}

                      {/* Pros / cons */}
                      {(pros.length > 0 || cons.length > 0) && (
                        <div className="mb-8 grid gap-4 sm:grid-cols-2">
                          {pros.length > 0 && (
                            <div className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-5">
                              <p className="mb-3 text-[14px] font-bold text-emerald-800">
                                What we like about {provider.name}
                              </p>
                              <ul className="space-y-2">
                                {pros.map((pt, i) => (
                                  <li key={i} className="flex items-start gap-2 text-[13.5px] leading-[1.55] text-gray-800">
                                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" strokeWidth={2.5} />
                                    {pt}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {cons.length > 0 && (
                            <div className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
                              <p className="mb-3 text-[14px] font-bold text-gray-800">
                                Worth keeping in mind
                              </p>
                              <ul className="space-y-2">
                                {cons.map((c, i) => (
                                  <li key={i} className="flex items-start gap-2 text-[13.5px] leading-[1.55] text-gray-600">
                                    <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" strokeWidth={2} />
                                    {c}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Bottom CTA */}
                      <ProviderCta
                        href={provider.affiliateUrl}
                        providerName={provider.name}
                        providerSlug={provider.id}
                        pageType="battle"
                        sourceFlow="battle_page"
                        placement="battle_cta"
                        className="flex h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0C4B75] text-[15px] font-bold text-white transition-colors hover:bg-[#093d61]"
                      >
                        Get started with {provider.name}
                        <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                      </ProviderCta>
                    </div>
                  </section>
                );
              })}
            </div>
          </div>

          {/* ───── 12-MONTH COST MATH ─────
              What a realistic course of treatment costs at each provider -
              the number searchers actually decide on, not the headline rate. */}
          {ctx.vertical === "weight-loss" && BATTLE_COST_MATH[slug] && (
            <div className="mb-12">
              <h2 className="mb-1.5 text-[22px] font-bold text-[#191919]">
                What you actually pay over 12 months
              </h2>
              <p className="mb-4 max-w-[680px] text-[14px] text-gray-500">
                Headline prices are the least useful number in a comparison - this is the real math
                over a course of treatment, promo conditions applied exactly as published.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full min-w-[520px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-gray-200 bg-gray-50/80">
                      <th className="w-[34%] px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.07em] text-gray-400" />
                      <th className="px-4 py-3.5 text-[14px] font-bold text-[#191919]">{p1.name}</th>
                      <th className="px-4 py-3.5 text-[14px] font-bold text-[#191919]">{p2.name}</th>
                    </tr>
                  </thead>
                  <tbody className="text-[13.5px]">
                    {BATTLE_COST_MATH[slug].rows.map(([label, v1, v2], i) => (
                      <tr key={i} className="border-b border-gray-100 align-top last:border-0">
                        <td className="px-4 py-3.5 text-[12.5px] font-semibold leading-snug text-gray-500">{label}</td>
                        <td className="break-words px-4 py-3.5 font-semibold text-[#191919] [font-variant-numeric:tabular-nums]">{v1}</td>
                        <td className="break-words px-4 py-3.5 font-semibold text-[#191919] [font-variant-numeric:tabular-nums]">{v2}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-gray-400">{BATTLE_COST_MATH[slug].note}</p>
            </div>
          )}

          {/* ───── PRODUCT CAROUSEL ─────
              Shopping-style product cards for THIS matchup's two providers
              only - a battle page sells the contenders, not the whole market.
              Weight-loss (GLP-1 catalog) and HRT (Winona/Gala shelf). */}
          {(ctx.vertical === "weight-loss" || ctx.vertical === "hrt") && (
            <div className="mb-12">
              <ProductCarousel
                providers={config.providers}
                vertical={ctx.vertical}
                title={
                  ctx.vertical === "hrt"
                    ? `${p1.name} vs ${p2.name}: products & prices`
                    : `Shop ${p1.name} and ${p2.name} plans`
                }
                subtitle={
                  ctx.vertical === "hrt"
                    ? "Both providers' HRT products with published prices and what each price includes."
                    : "Both contenders' published plans, cheapest first - conditions under every price."
                }
                onlyProviderIds={[p1.id, p2.id]}
                pageType="battle"
                withSchema
                pageUrl={canonicalUrl(ctx, `/${slug}`)}
              />
            </div>
          )}

          {/* ───── FEATURE COMPARISON TABLE ───── */}
          {battle.features && battle.features.length > 0 && (
            <div className="mb-14">
              <h2 className="text-[22px] font-bold leading-tight text-[#191919] sm:text-[24px]">
                {p1.name} vs. {p2.name}: What&rsquo;s the Difference?
              </h2>
              <p className="mt-2 mb-5 max-w-[640px] text-[15px] leading-relaxed text-gray-500">
                The key differences to consider when comparing the two providers.
              </p>

              <table className="w-full table-fixed border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="w-[32%] py-3 pr-2 align-bottom" />
                    <th className="w-[34%] py-3 px-2 align-bottom text-[13px] font-bold text-[#191919] sm:px-3 sm:text-[15px]">
                      {p1.name}
                    </th>
                    <th className="w-[34%] py-3 pl-2 align-bottom text-[13px] font-bold text-[#191919] sm:pl-3 sm:text-[15px]">
                      {p2.name}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {battle.features.map((row, i) => {
                    const norm = (s?: string) => (s ?? "").trim().toLowerCase();
                    const same = norm(row.provider1Value) === norm(row.provider2Value);
                    const bestFor = /best[\s-]?for/i.test(row.feature);
                    // Differences read in full contrast; identical rows stay quiet so
                    // the eye is drawn to what actually separates the two providers.
                    const value = `${same ? "text-gray-400" : "text-[#191919]"} ${bestFor ? "font-semibold" : "font-normal"}`;
                    return (
                      <tr key={i} className="border-b border-gray-100 align-top">
                        <td
                          className={`[overflow-wrap:anywhere] py-3 pr-2 text-[12.5px] leading-snug sm:py-3.5 sm:text-[14px] ${
                            bestFor ? "font-semibold text-[#191919]" : "font-medium text-gray-500"
                          }`}
                        >
                          {row.feature}
                        </td>
                        <td className={`[overflow-wrap:anywhere] py-3 px-2 text-[12.5px] leading-snug sm:py-3.5 sm:px-3 sm:text-[14.5px] ${value}`}>
                          {row.provider1Value}
                        </td>
                        <td className={`[overflow-wrap:anywhere] py-3 pl-2 text-[12.5px] leading-snug sm:py-3.5 sm:pl-3 sm:text-[14.5px] ${value}`}>
                          {row.provider2Value}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* ───── FIT FINDER ─────
              Turns the comparison above into decisions, from each battle's own
              verdict points - find the line that sounds like you. */}
          {verdictWinner && verdictRunnerUp && (winnerPts.length > 0 || runnerUpPts.length > 0) && (
            <div className="mb-14 max-w-[820px]">
              <h2 className="mb-1.5 text-[22px] font-bold text-[#191919]">
                So which one should you pick?
              </h2>
              <p className="mb-4 text-[14px] text-gray-500">
                Find the line that sounds like you - that&rsquo;s your answer.
              </p>
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                {[
                  ...winnerPts.slice(0, 3).map((pt) => [pt, verdictWinner.name] as const),
                  ...runnerUpPts.slice(0, 3).map((pt) => [pt, verdictRunnerUp.name] as const),
                ].map(([need, pick], i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 py-3 last:border-0 sm:px-5"
                  >
                    <span className="text-[13.5px] leading-snug text-gray-600 sm:text-[14px]">
                      <BoldKeyFacts text={need} />
                    </span>
                    <span className="shrink-0 text-[13.5px] font-bold text-[#0C4B75] sm:text-[14px]">{pick}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ───── EXPERT INTRO ───── */}
          <div className="mb-8 max-w-[760px]">
            <p className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.07em] text-[#0C4B75]">
              Here&rsquo;s the short version
            </p>
            <ReadableProse text={battle.intro} paragraphClassName="text-[16px] leading-[1.85] text-gray-600" />
          </div>

          {/* ───── EARLY QUICK ANSWER ─────
              Answers the search intent immediately, built from each battle's
              own verdict points - no new copy to maintain per page. Renders
              only when a battle actually names a winner with points. */}
          {battle.winnerId && verdictWinner && verdictRunnerUp && winnerPts.length > 0 && runnerUpPts.length > 0 && (
            <div className="mb-12 max-w-[820px] rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.07em] text-[#0C4B75]">
                The quick answer
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-[14px] font-bold text-[#191919]">Go with {verdictWinner.name} if you want</p>
                  <ul className="space-y-2">
                    {winnerPts.slice(0, 3).map((pt, i) => (
                      <li key={i} className="flex items-start gap-2 text-[14px] leading-[1.65] text-gray-600">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" strokeWidth={2.5} />
                        <span><BoldKeyFacts text={pt} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-[14px] font-bold text-[#191919]">{verdictRunnerUp.name} makes more sense if you want</p>
                  <ul className="space-y-2">
                    {runnerUpPts.slice(0, 3).map((pt, i) => (
                      <li key={i} className="flex items-start gap-2 text-[14px] leading-[1.65] text-gray-600">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0C4B75]" strokeWidth={2.5} />
                        <span><BoldKeyFacts text={pt} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 border-t border-gray-100 pt-3.5 text-[14px] text-gray-800">
                <span className="font-bold text-[#191919]">
                  Had to pick one for most people? {verdictWinner.name}.
                </span>{" "}
                <span className="text-gray-500">
                  The numbers and customer feedback below are why - and where {verdictRunnerUp.name} wins instead.
                </span>
              </p>
            </div>
          )}

          {/* ───── BOTTOM CTAs ───── */}
          <div className="mb-6 grid grid-cols-2 gap-4">
            {[
              { provider: p1, color: "from-gray-50 to-gray-50/50", hoverColor: "hover:border-[#0C4B75]/30", textColor: "text-[#191919]" },
              { provider: p2, color: "from-gray-50 to-gray-50/50", hoverColor: "hover:border-[#0C4B75]/30", textColor: "text-[#191919]" },
            ].map(({ provider, color, hoverColor, textColor }) => (
              <ProviderCta
                key={provider.id}
                href={provider.affiliateUrl}
                providerName={provider.name}
                providerSlug={provider.id}
                pageType="battle"
                sourceFlow="battle_page"
                placement="battle_verdict"
                className={`group flex flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-gradient-to-b ${color} px-4 py-6 transition-all ${hoverColor} hover:shadow-md`}
              >
                <div className="flex h-[36px] w-[100px] items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={provider.logo}
                {...imgDims(provider.logo)}
                    alt={`${provider.name} logo`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <span className={`flex items-center gap-1 text-[13px] font-bold ${textColor} group-hover:underline`}>
                  Visit Site
                  <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                </span>
              </ProviderCta>
            ))}
          </div>

          {/* ───── FAQ ───── */}
          {battleFaqs.length > 0 && (
            <div className="mb-14">
              <h2 className="mb-6 text-[24px] font-bold text-[#191919]">
                {matchupLabel}: FAQs
              </h2>
              <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                {battleFaqs.map((f, i) => (
                  <div key={i} className="p-6">
                    <h3 className="mb-2 text-[16px] font-bold text-[#191919]">{f.question}</h3>
                    <p className="text-[16px] leading-[1.7] sm:text-[14px] text-gray-600">{f.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ───── KEEP RESEARCHING (weight-loss) ─────
              Contextual links from the battle pages Google crawls most to the
              money pages it has been slow to index on the new domain (Oct 2026
              URL Inspection: altRx review and the tirzepatide guide "unknown to
              Google" while this template's pages are indexed). */}
          {ctx.vertical === "weight-loss" && (
            <div className="mb-10">
              <h2 className="mb-1.5 text-[20px] font-bold text-[#191919]">Keep researching</h2>
              <p className="mb-4 text-[14px] text-gray-500">The pages readers of this comparison open next.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { href: "/articles/best-tirzepatide-online", title: "Best tirzepatide online", blurb: "Eight verified compounded prices from $65 (promotional price, read Nov 26, 2026), plus every brand-name Zepbound route." },
                  { href: "/reviews/altrx", title: "altRx review", blurb: "$89 semaglutide, $149 tirzepatide, and the only brand-name shelf next to compounded plans." },
                  { href: "/articles/zepbound-price-online", title: "Zepbound price online", blurb: "Brand Zepbound at $1,249 to $1,599 cash, the Ro pen route, and the compounded ladder." },
                ].map((g) => (
                  <Link
                    key={g.href}
                    href={hubLink(ctx, g.href)}
                    className="group rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md"
                  >
                    <p className="flex items-center justify-between text-[15px] font-bold text-[#191919] group-hover:text-[#0C4B75]">
                      {g.title}
                      <ArrowRight className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-[#0C4B75]" strokeWidth={2.5} />
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-gray-500">{g.blurb}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <MedicalDisclaimer vertical={ctx.vertical} className="mb-10" />

          {/* Crawl paths to priority pages Google has not crawled yet (hub only). */}
          {ctx.vertical === "weight-loss" && ctx.prefix === "/weight-loss" && <PopularGuides />}

          {/* Ten sibling comparisons in this category (internal-link audit, Nov 4, 2026). */}
          <SiblingLinks
            className="mb-10"
            title={`More ${CATEGORY_LABEL[ctx.vertical] ?? ""} comparisons`.replace(/\s+/g, " ")}
            links={pickSiblings(comparisonSiblings(config, ctx), hubLink(ctx, `/${slug}`), 10)}
          />
          <SiblingLinks className="mb-10" title="See also" links={seeAlsoLinks(ctx.vertical, `/${slug}`)} />

          {/* ───── RELATED COMPARISONS ───── */}
          {(relatedBattles.length > 0 || relatedTrios.length > 0) && (
            <div className="mb-10">
              <h2 className="mb-5 text-[20px] font-bold text-[#191919]">Related Comparisons</h2>
              {/* 3-way comparisons featuring this exact matchup lead the list -
                  the reader already cares about both providers, so "add a third
                  option" is the highest-intent next click. */}
              {relatedTrios.length > 0 && (
                <div className="mb-3 grid gap-3">
                  {relatedTrios.map((t) => (
                    <Link
                      key={t.slug}
                      href={hubLink(ctx, `/${t.slug}`)}
                      className="group flex items-center gap-3 rounded-xl border border-[#0C4B75]/20 bg-[#0C4B75]/[0.03] px-4 py-3.5 transition-colors hover:border-[#0C4B75]/40 hover:bg-[#0C4B75]/[0.06]"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-[#191919]">
                        {t.names.map((name, ni) => (
                          <Fragment key={ni}>
                            {ni > 0 && <span className="text-[11px] font-extrabold text-gray-500">VS</span>}
                            <span>{name}</span>
                          </Fragment>
                        ))}
                      </div>
                      <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#0C4B75] group-hover:underline">
                        Compare all three
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                    </Link>
                  ))}
                </div>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedBattles.map(({ slug: relSlug, bp1, bp2 }) => (
                  <Link
                    key={relSlug}
                    href={hubLink(ctx, `/${relSlug}`)}
                    className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 transition-colors hover:border-[#0C4B75]/30 hover:bg-[#0C4B75]/[0.02]"
                  >
                    <div className="flex items-center gap-2 text-[13px] font-bold text-[#191919]">
                      <span>{bp1.name}</span>
                      <span className="text-[11px] font-extrabold text-gray-500">VS</span>
                      <span>{bp2.name}</span>
                    </div>
                    <span className="ml-auto inline-flex items-center gap-1 text-[13px] font-semibold text-[#0C4B75] group-hover:underline">
                      Compare
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* ───── MORE ON EACH PROVIDER ─────
              The brand-question cluster for each side (is-X-legit, X-cost,
              X-alternatives ...) plus the review analysis where one exists.
              Anchors are the pieces' own titles. */}
          {(() => {
            const vArticles = config.articles ?? [];
            const sides = [p1, p2].map((p) => ({
              p,
              items: [
                ...providerArticles(vArticles, p.id).map((a) => ({ href: hubLink(ctx, `/articles/${a.slug}`), label: a.title })),
                ...(ctx.vertical === "weight-loss" && hasReviewAnalysis(p.id) ? [{ href: analysisPath(p.id), label: `What ${p.name} reviewers say: analysis of every stored review` }] : []),
              ],
            })).filter((s) => s.items.length > 0);
            if (sides.length === 0) return null;
            return (
              <div className="mb-10">
                <h2 className="mb-4 text-[20px] font-bold text-[#191919]">More on {sides.map((s) => s.p.name).join(" and ")}</h2>
                <div className={`grid gap-4 ${sides.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {sides.map(({ p, items }) => (
                    <div key={p.id} className="rounded-xl border border-gray-200 bg-white p-4">
                      <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-gray-500">{p.name}</p>
                      <ul className="space-y-1.5">
                        {items.map((it) => (
                          <li key={it.href}>
                            <Link href={it.href} className="inline-flex items-start gap-1.5 text-[14px] font-medium text-[#0C4B75] hover:underline">
                              <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                              <span>{it.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Related links */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-4 text-[13px]">
            <Link href={hubLink(ctx, `/reviews/${p1.id}`)} className="font-semibold text-[#0C4B75] hover:underline">
              {p1.name} Review
            </Link>
            <span className="text-gray-400">|</span>
            <Link href={hubLink(ctx, `/reviews/${p2.id}`)} className="font-semibold text-[#0C4B75] hover:underline">
              {p2.name} Review
            </Link>
            <span className="text-gray-400">|</span>
            <Link href={hubLink(ctx, "/")} className="font-semibold text-[#0C4B75] hover:underline">
              Compare All Providers
            </Link>
          </div>

          <SourcesMethodology
            ctx={ctx}
            providers={[{ id: p1.id, name: p1.name }, { id: p2.id, name: p2.name }]}
            headingLabel={`${p1.name} and ${p2.name}`}
          />
        </div>
      </div>

      {/* Mobile-only sticky CTA - both providers, appears after the hero */}
      <BattleStickyCta
        p1={{ id: p1.id, name: p1.name, affiliateUrl: p1.affiliateUrl }}
        p2={{ id: p2.id, name: p2.name, affiliateUrl: p2.affiliateUrl }}
        recommendedId={verdictWinner?.id}
      />
    </>
  );
}
