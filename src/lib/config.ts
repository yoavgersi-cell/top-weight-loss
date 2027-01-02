export interface TrustpilotReview {
  title: string;
  text: string;
  name: string;
  location: string;
  rating: number;
  date?: string; // e.g. "Aug 3, 2026" - shown on the review card when present
}

// Reusable expert-team member for the site's credibility (E-E-A-T) layer.
// Populate with REAL team members; only attach medical credentials to people
// who actually hold them.
export interface Expert {
  id: string;
  name: string;
  role: string;          // e.g. "Lead Health Researcher"
  credentials?: string;  // e.g. "PharmD", "MPH" - real credentials only
  bio: string;
  avatar?: string;       // image URL; falls back to initials when empty
  specialties?: string[];
}

// CMS-editable promo-popup control for a provider. When `enabled`, the
// provider's creative shows (mobile) on its comparison and review pages. This
// overrides the code-side default in @/lib/promo-popups; leaving it undefined
// falls back to that default (so Embody/TrimRx keep working with no CMS entry).
// The live countdown timer, when a creative has one, stays code-defined.
export interface ProviderPromoPopup {
  enabled: boolean;
  image?: string;
  alt?: string;
  priority?: number;
}

export interface Provider {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  smallLogo: string;
  sidebarImage?: string;
  highlights: string[];
  affiliateUrl: string;
  /**
   * Explicit affiliate-partner flag, set once from an operator check of this
   * provider's tracked affiliate link (not inferred at render time). `true`
   * only when the provider has a real tracked affiliate link we earn from;
   * `false`/absent means we have no affiliate relationship and earn nothing.
   * The GLP-1 price tracker reads this field to show a "Partner" / "Not a
   * partner" badge and to suppress every affiliate link on a non-partner row.
   */
  partner?: boolean;
  ctaText: string;
  excludedStates?: string[];
  trustpilotRating?: string;
  trustpilotReviewCount?: string;
  trustpilotReviews?: TrustpilotReview[];
  promoPopup?: ProviderPromoPopup;
}

export interface RankingPosition {
  score: number;
  starRating: number;
  label: string;
  badge?: string;
}

export interface RankingPageConfig {
  providerOrder: string[];
  positions: RankingPosition[];
}

// A single priced plan on a review page. `regularPrice` (optional) renders
// struck-through next to `price` to show an active discount.
export interface ReviewPricingPlan {
  name: string;
  medication: string;
  price: string;
  regularPrice?: string;
  unit?: string;
  cadence?: string;
  highlights?: string[];
  /** Short sale-end label, e.g. "Sep 20". Shows a "Sale ends" badge when set. */
  saleEnds?: string;
}

// A step in the "How <provider> works" timeline on a review page.
export interface ReviewHowItWorksStep {
  timing?: string;
  title: string;
  detail?: string;
}

export interface ReviewData {
  /** Optional long-form review body (see ReviewSection). */
  sections?: ReviewSection[];
  slug: string;
  providerId: string;
  shortSummary: string;
  reviewIntro: string;
  keyFeatures: string[];
  pricingSummary: string;
  treatmentOptions: string[];
  pros: string[];
  cons: string[];
  bestFor: string[];
  finalVerdict: string;
  updatedAt?: string;
  // Optional richer content, rendered only when present (back-compatible).
  pricingPlans?: ReviewPricingPlan[];
  howItWorks?: ReviewHowItWorksStep[];
  trustBadges?: string[];
  // Optional YouTube embed (lite/facade player + VideoObject JSON-LD). Renders
  // after the review intro only when videoId is set. videoTitle is the
  // operator's own channel title; videoDescription is a short, page-derived,
  // factual line. videoUploadDate is the verified ISO 8601 upload date
  // (required by Google for a valid VideoObject); the JSON-LD is emitted only
  // when it is set, and it is never fabricated.
  videoId?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoUploadDate?: string;
}

// Long-form editorial deep-dive on a review: hand-written HTML section bodies
// (same authoring model as articles), rendered as the in-depth review body
// when present. Ported with the ED vertical, Oct 21, 2026.
export interface ReviewSection {
  heading: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HeroConfig {
  backgroundImageUrl: string;
  imageAlt: string;
  updatedLabel: string;
  h1: string;
  h2: string;
  description: string;
}

export interface SidebarConfig {
  socialProofNumber: string;
  socialProofText: string;
  secureTitle: string;
  secureText: string;
  featuredImageUrl: string;
  featuredImageAlt: string;
  featuredImageLink: string;
  blockOrder?: string[];
}

export interface QuizOption {
  label: string;
  value: string;
}

export interface QuizQuestion {
  id: string;
  title: string;
  subtitle: string;
  type: "cards" | "dropdown";
  options: QuizOption[];
}

export interface QuizProviderProfile {
  providerId: string;
  priceLevel: "low" | "mid" | "high";
  strengths: string[];
  matchReasons: Record<string, string>;
}

export interface QuizConfig {
  panelType?: "classic" | "chat";
  chatIntroMessage?: string;
  providerOrder?: string[];
  welcomeTitle: string;
  welcomeSubtitle: string;
  welcomeTrustPoints: string[];
  welcomeCta: string;
  midFlowMessage: string;
  pageTitle: string;
  pageSubtitle: string;
  questions: QuizQuestion[];
  providerProfiles: QuizProviderProfile[];
  resultsTitle: string;
  resultsSubtitle: string;
  resultsOthersTitle: string;
  trustStrip: string[];
  loadingMessages: string[];
  resultOverrides?: Record<string, string[]>;
  testimonials?: { text: string; name: string; state: string }[];
  loadingScreen?: {
    headline: string;
    supportingTexts: string[];
    providerLogos: string[];
    durationMs: number;
  };
}

export interface ArticleSection {
  heading: string;
  body: string;
}

// A quoted expert contributor credited on an article. This is NOT a medical
// reviewer and NOT the author: it renders a distinct "With expert commentary by"
// byline line, separate from the author (Organization) and from any
// "Medically reviewed by" reviewer line. `slug` links to /contributors/<slug>.
export interface ExpertCommentaryCredit {
  name: string;
  credentials?: string[];
  slug: string;
}

// A contributor who WROTE the article (the author), as opposed to a quoted
// commenter. Renders a "Written by <name>" byline linking to the contributor's
// /contributors profile, and is emitted as the article's schema `author`
// (Person), with an @id consistent with that contributor's ProfilePage/Person.
// This is an INDIVIDUAL author and is distinct from the default research-team
// author (an Organization) and from `expertCommentary` (a quoted expert, not
// the writer). For a non-clinical contributor the Person schema carries NO
// Physician type and no medical-reviewer framing. `slug` must match a record
// in src/data/contributors.ts.
export interface ContributorAuthorCredit {
  name: string;
  credentials?: string[];
  slug: string;
}

export interface ArticleData {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  heroColor: string;
  // Optional 16:9 hero/card image (e.g. "/article-images/how-glp1-work.webp").
  // When absent, cards and the article masthead fall back to the heroColor
  // gradient - so adding images is purely additive and never breaks a card.
  image?: string;
  // Alt text for that image - required for SEO (Google Images + context) and
  // accessibility. Falls back to the article title when omitted, but a
  // descriptive, keyword-relevant alt is strongly preferred.
  imageAlt?: string;
  author?: string;
  // 3-4 scannable takeaway bullets rendered in a box above the body -
  // verified facts only, written per-article (never auto-generated).
  keyTakeaways?: string[];
  sections: ArticleSection[];
  // Optional quoted-expert credit, rendered as a "With expert commentary by"
  // byline line. Never a reviewer or author; see ExpertCommentaryCredit.
  expertCommentary?: ExpertCommentaryCredit;
  // Optional individual contributor AUTHOR (the writer). Renders a "Written by"
  // byline and is emitted as the schema author (Person). See
  // ContributorAuthorCredit; the slug must match src/data/contributors.ts.
  contributorAuthor?: ContributorAuthorCredit;
  sidebarId?: string;
  // Optional YouTube embed (lite/facade player + VideoObject JSON-LD). Renders
  // after the opening section only when videoId is set. videoTitle is the
  // operator's own channel title; videoDescription is a short, page-derived,
  // factual line. videoUploadDate is the verified ISO 8601 upload date
  // (required by Google for a valid VideoObject); the JSON-LD is emitted only
  // when it is set. No fabricated dates/durations/view counts.
  videoId?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoUploadDate?: string;
}

export interface BattleCategory {
  name: string;
  winner: "provider1" | "provider2" | "tie";
  explanation: string;
  supportingPoints: string[];
  // Legacy fields kept for backwards compat
  provider1Score?: number;
  provider2Score?: number;
  description?: string;
}

export interface BattleFeatureRow {
  feature: string;
  provider1Value: string;
  provider2Value: string;
  highlight?: "provider1" | "provider2" | "both" | "none";
}

export interface BattleData {
  slug: string;
  provider1Id: string;
  provider2Id: string;
  title: string;
  // Optional display order for the "X vs Y" label (breadcrumb, FAQ heading,
  // schema). Lets the visible matchup lead with a high-demand brand without
  // reordering provider1/provider2 (which drives the winner logic). Falls back
  // to `${p1.name} vs ${p2.name}` when unset.
  matchupLabel?: string;
  subtitle: string;
  description: string;
  intro: string;
  verdict: string;
  verdictWinnerPoints: string[];
  verdictLoserPoints: string[];
  winnerId: string;
  categories: BattleCategory[];
  features: BattleFeatureRow[];
  updatedAt?: string;
  // Set only when the real creation date is known; older battles fall back
  // to the template's long-standing default.
  publishedAt?: string;
  // Optional YouTube embed (lite/facade player + VideoObject JSON-LD). Renders
  // above the comparison table only when videoId is set. videoTitle is the
  // operator's own channel title; videoDescription is a short, page-derived,
  // factual line. videoUploadDate is the verified ISO 8601 upload date
  // (required by Google for a valid VideoObject); the JSON-LD is emitted only
  // when it is set, and it is never fabricated.
  videoId?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoUploadDate?: string;
}

export interface SidebarBlock {
  type: "providers" | "quizCta" | "relatedArticles";
  enabled: boolean;
}

export interface SidebarQuizCta {
  headline: string;
  description: string;
  ctaText: string;
  ctaUrl: string;
}

export interface SidebarConfigData {
  id: string;
  name: string;
  area: "homepage" | "articles" | "reviews" | "comparisons" | "custom";
  active: boolean;
  blocks: SidebarBlock[];
  providerIds: string[];
  quizCta: SidebarQuizCta;
  articleSlugs: string[];
}

export interface LandingEditorialSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface LandingPageData {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  h2: string;
  heroDescription: string;
  providerOrder: string[];
  editorialSections?: LandingEditorialSection[];
  updatedAt?: string;
}

// Stable fallback "last updated" date for schema when an item has no CMS
// updatedAt. Avoids emitting today's date on every request (fake freshness).
export const CONTENT_LAST_UPDATED = "2026-09-01";

// Floor date for battle, review and article pages: the shared page templates
// were last reworked on this date (quick answer, fit finder, accordions,
// Trustpilot/Reddit carousels, schema enrichment), so no page built from them
// can honestly claim an older "last updated". A per-item updatedAt still wins
// when it is newer. Bumped 2026-08-28: sources & methodology blocks, prose
// readability pass, licensed-badge rollout and the index-everything policy all
// landed site-wide since the previous floor.
export const TEMPLATES_LAST_UPDATED = "2026-09-01";

// An item's own last-modified date, or the stable fallback when it has none.
// The template-wide floor is deliberately NOT applied any more (Sept 2026):
// it stamped one identical date on ~240 sitemap entries, on-page "Last
// updated" lines and schema dateModified, which Google treats as an untrusted
// lastmod signal (and, on a young domain, as date manipulation). Every review,
// battle and article now carries a real per-item updatedAt.
export const latestUpdate = (updatedAt?: string) => updatedAt || CONTENT_LAST_UPDATED;

// Human-readable month when the operator last verified provider-published
// pricing, plans and policies against each provider's own site. Shown in the
// "Sources & methodology" block ("Checked August 2026"). Bump this only when
// the data behind the comparisons is actually re-verified - it is a claim, not
// a render timestamp.
export const PROVIDER_DATA_CHECKED = "September 2026";

// ── Verticals ────────────────────────────────────────────────────────────────
// The hub (treatmentshub.com) is split into fully-separated verticals. Each one
// is an independent bundle: its own providers, reviews, comparisons, articles,
// ranking, and affiliate links, edited on its own tab in the CMS and stored in
// its own blob. Adding a vertical later is a single entry here - nothing else
// in the routing or CMS is hard-coded to a specific vertical.
//
// `id` doubles as the URL segment (treatmentshub.com/<id>/…) and the storage
// suffix. "weight-loss" is the default and stays on the original blob key for
// full back-compatibility with the existing (live) site.
export interface Vertical {
  id: string;
  name: string;
  tagline: string;
  accent: string;
}

export const VERTICALS: Vertical[] = [
  { id: "weight-loss", name: "Weight Loss", tagline: "GLP-1 injections, pills & telehealth weight-loss programs", accent: "#0C4B75" },
  { id: "hair-loss", name: "Hair Loss", tagline: "Finasteride, minoxidil & doctor-led hair regrowth", accent: "#6D4C2F" },
  { id: "trt", name: "TRT", tagline: "Testosterone replacement therapy, online", accent: "#1F5F5B" },
  { id: "hrt", name: "HRT", tagline: "Hormone replacement therapy for menopause & more", accent: "#7A3B6B" },
  { id: "hearing-aids", name: "Hearing Aids", tagline: "OTC hearing devices you can order online, compared", accent: "#1673B9" },
  { id: "online-therapy", name: "Online Therapy", tagline: "Therapy, psychiatry & mental-health platforms, compared", accent: "#5C55A6" },
  // Oct 21, 2026: ported from the standalone edtreatmenthub.com site.
  { id: "ed", name: "Erectile Dysfunction (ED) Treatment", tagline: "Online erectile dysfunction treatment - pills, compounded options & clinics, compared", accent: "#1E3A5F" },
];

export const DEFAULT_VERTICAL = "weight-loss";
export const VERTICAL_IDS = VERTICALS.map((v) => v.id);
export const isVertical = (id: string): boolean => VERTICAL_IDS.includes(id);

// Verticals that are publicly launched: advertised as "live" on the hub, listed
// in the sitemap, and indexable. A vertical can have a full content skeleton
// (providers, comparisons, etc.) while still being unpublished - it renders for
// preview but stays out of the hub card, the sitemap, and the index until its
// affiliate data is filled in and it's added here. Add a vertical id to launch it.
export const PUBLISHED_VERTICALS = ["weight-loss", "hair-loss", "trt", "hrt", "online-therapy", "ed"];
export const isPublishedVertical = (id: string): boolean => PUBLISHED_VERTICALS.includes(id);

// Retired verticals: off-theme categories we've pulled from the hub (Sep 2026:
// hearing-aids - OTC devices, off-topic from the GLP-1 / hormone / telehealth-
// medicine cluster, diluting topical focus). They stay in VERTICAL_IDS so their
// URLs keep resolving (served noindex, no 404s / no lost link equity), but they
// are hidden everywhere a user or crawler would discover them: the hub grid, the
// footer/nav, the sitemap and llms.txt. Being absent from PUBLISHED_VERTICALS
// already makes their pages noindex and drops them from the sitemap; this list
// additionally suppresses the "coming soon" placeholder so they vanish entirely.
export const HIDDEN_VERTICALS = ["hearing-aids"];
export const isHiddenVertical = (id: string): boolean => HIDDEN_VERTICALS.includes(id);

// Providers we have an affiliate relationship with. Used to gate the product
// carousel/catalog and affiliate-only landing pages. NOTE: since Aug 2026 this
// list no longer gates indexing - all provider reviews are indexable
// (operator policy: impressions everywhere first, optimize what earns clicks).
// Default robots directive for every indexable page. The root layout sets
// this, but a page-level `robots: undefined` wipes it in the metadata merge,
// so most pages emitted no robots meta at all. max-snippet:-1 and
// max-image-preview:large tell Google (Search and AI Overviews) it may use
// full-length text and large images from the page.
export const DEFAULT_ROBOTS = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large" as const,
    "max-snippet": -1,
  },
};

export const AFFILIATE_PROVIDER_IDS = [
  "altrx",
  "embody",
  "trimrx",
  "medvi",
  "wellmedr",
  "shed",
  "directmeds",
  "healthrx",
  "sprout",
  "bmimd",
  "ro",
  // wellorithm: operator-supplied tracking link, Oct 9, 2026
  "wellorithm",
  // eden: operator-supplied tracking link, Oct 13, 2026
  "eden",
  // collective: operator-supplied tracking link, Nov 11, 2026
  "collective",
  // luvo, medgm: operator-supplied tracking links, Oct 25, 2026
  "luvo",
  "medgm",
  // hair-loss
  "oak",
  "maximus",
  "happyhead",
  // trt (maximus already listed above)
  "hims",
  "dudemeds",
  "petermd",
  "maleexcel",
  // ed (Oct 21, 2026; directmeds, shed, hims, dudemeds, petermd already listed)
  "quad",
  "braverx",
  // hrt (operator-supplied tracking links, Oct 8, 2026)
  "winona",
  "midi",
  "gala",
];

// Operator policy (Aug 2026): index everything that can honestly be indexed -
// impressions across all verticals first, optimize the pages that earn clicks.
// Only two kinds of pages stay in this list:
//   1. Pages whose numbers we never verified (the honesty rule beats the
//      index-everything rule) - flip them the day the data is verified.
//   2. Slugs that 301 away, kept here only so a blob-saved copy never
//      re-enters the sitemap.
export const NOINDEX_ARTICLE_SLUGS = [
  // Both carry detailed Noom plan prices ($17.42-$279/mo tiers) that were
  // never operator-verified - the only reason they're still parked. The other
  // Noom articles (best-noom-alternatives, noom-vs-glp1-providers) contain no
  // price claims and were indexed under the Aug 2026 index-everything policy.
  "noom-weight-loss-review",
  "noom-subscription-cost",
  // Consolidated: the generic "best telehealth providers" article 301s to the
  // ranking homepage, which owns that intent; the slug stays here so a
  // blob-saved copy never re-enters the sitemap.
  "best-weight-loss-telehealth-providers",
  // best-ozempic-alternatives was re-indexed (Aug 2026) under the same policy;
  // if /ozempic-alternatives (the landing page) slips for its query, suspect
  // cannibalization between the two and consider re-parking this article.
];

// Weight-loss review and comparison pages were kept out of the index from
// Sep 2026 to concentrate crawl budget on the money pages. Operator decision,
// Oct 12, 2026: index everything that renders. Both sets are kept (empty) so
// a slug can be parked again without touching the page templates or sitemap.
export const NOINDEX_WL_REVIEW_SLUGS = new Set<string>([
  // Nov 30, 2026, operator-approved: thin reviews with no traffic (GA4: 1-2
  // views each at ~2s; Bing ~1 impression each). Pages stay live and linked;
  // noindex,follow and out of the sitemap. sunlight and wellorithm are
  // undecided and deliberately not listed.
  "bodybuildinghealth",
  "livbody",
  "skinnyrx",
  "yucca",
]);

export const NOINDEX_WL_BATTLE_SLUGS = new Set<string>([]);

// Dec 1, 2026, operator-approved "Quality Phase 1": the dead, templated 2-way
// provider-vs clusters in TRT, hair-loss and ED (near-zero Bing traffic, ~80-93%
// duplicate between siblings, no first-hand data). Served noindex,follow and
// dropped from the sitemap so crawl budget and the site-quality signal concentrate
// on the money pages; pages stay live and internally linked (no 404s, no lost
// equity). Vertical-agnostic (slug strings are unique across verticals; checked no
// collision with weight-loss battles). /hair-loss/hims-vs-keeps was EXCLUDED (24
// Bing impressions, >5 threshold). Editorial /{vertical}/articles/*-vs-* pages are
// NOT here - they are real articles, not provider-vs doorways.
export const NOINDEX_BATTLE_SLUGS = new Set<string>([
  // TRT (27)
  "dudemeds-vs-brightmeds", "dudemeds-vs-fridays", "dudemeds-vs-petermd",
  "fountain-trt-vs-petermd", "fridays-vs-brightmeds", "hims-vs-male-excel",
  "hone-health-vs-maximus", "hone-vs-brightmeds", "hone-vs-dudemeds",
  "hone-vs-fridays", "hone-vs-maleexcel", "hone-vs-taurus", "hone-vs-tmates",
  "maleexcel-vs-brightmeds", "maleexcel-vs-dudemeds", "maleexcel-vs-fridays",
  "maleexcel-vs-taurus", "marek-health-vs-dudemeds", "maximus-vs-hims",
  "taurus-vs-brightmeds", "taurus-vs-dudemeds", "taurus-vs-fridays",
  "tmates-vs-brightmeds", "tmates-vs-dudemeds", "tmates-vs-fridays",
  "tmates-vs-maleexcel", "tmates-vs-taurus",
  // Hair-loss (13; hims-vs-keeps excluded, it has Bing traffic)
  "happyhead-vs-petermd", "hims-vs-happy-head", "hims-vs-maximus",
  "hims-vs-nutrafol", "hims-vs-ro", "keeps-vs-happy-head", "keeps-vs-maximus",
  "keeps-vs-ro", "maximus-vs-happy-head", "maximus-vs-nutrafol",
  "maximus-vs-petermd", "ro-vs-happy-head", "ro-vs-maximus",
  // ED (8)
  "directmeds-vs-rexmd", "dudemeds-vs-braverx", "hims-vs-braverx",
  "hims-vs-dudemeds", "quad-vs-braverx", "quad-vs-directmeds",
  "quad-vs-dudemeds", "quad-vs-hims",
]);

export interface SiteConfig {
  providers: Provider[];
  faqs: FaqItem[];
  reviews: ReviewData[];
  articles: ArticleData[];
  battles: BattleData[];
  landingPages: LandingPageData[];
  sidebars: SidebarConfigData[];
  quiz: QuizConfig;
  hero: HeroConfig;
  sidebar: SidebarConfig;
  ranking: RankingPageConfig;
  siteName: string;
  disclosureText: string;
  cardSocialProof?: {
    number: string;
    text: string;
  };
  reviewTestimonials?: { text: string; name: string; state: string }[];
  battleWinnerBannerImageDesktop?: string;
  battleWinnerBannerImageMobile?: string;
  experts?: Expert[];
}

// Code-authoritative hero text for the weight-loss homepage. Lives here (not
// only in the blob) because the h1 doubles as the page's meta title - it is
// the main lever for the "best telehealth weight loss / online GLP-1
// providers" query cluster, which GSC shows getting zero impressions on this
// page. The blob merge in config-store applies this over any CMS-saved hero.
// The "Last Updated" line on every category's ranking page, in one place.
// Operator-set when the rankings are reviewed (Nov 8, 2026); not computed
// from the clock, so it only moves when someone actually updates it.
export const RANKING_UPDATED_LABEL = "Last Updated: November 2026";

export const WEIGHT_LOSS_HERO_TEXT = {
  updatedLabel: RANKING_UPDATED_LABEL,
  h1: "Best GLP-1 Weight Loss Providers of 2027",
  h2: "The top online GLP-1 weight loss programs, ranked and verified",
  description:
    "Licensed GLP-1 clinics compared on verified prices - semaglutide from $35/mo and tirzepatide from $65/mo.",
};

export const defaultConfig: SiteConfig = {
  siteName: "topweightloss.io",
  disclosureText:
    "Some providers featured on this site may compensate us. This may affect the order and placement of listings but does not influence our editorial ratings or reviews.",
  hero: {
    backgroundImageUrl: "/hero.webp",
    imageAlt: "Weight loss medications",
    ...WEIGHT_LOSS_HERO_TEXT,
  },
  sidebar: {
    socialProofNumber: "18,400+",
    socialProofText:
      "people compared weight loss programs on our platform this month.",
    secureTitle: "Secure & Confidential",
    secureText:
      "All providers featured on our platform use secure systems to protect your personal information.",
    featuredImageUrl: "/sidebar-featured.webp",
    featuredImageAlt:
      "ALT RX - Physician-guided GLP-1 weight loss treatment",
    featuredImageLink: "#",
  },
  ranking: {
    providerOrder: [],
    positions: [
      { score: 9.8, starRating: 5, label: "Exceptional", badge: "Our Most Popular" },
      { score: 9.6, starRating: 5, label: "Excellent" },
      { score: 9.5, starRating: 5, label: "Excellent" },
      { score: 9.4, starRating: 5, label: "Excellent" },
      { score: 9.3, starRating: 5, label: "Excellent" },
      { score: 9.1, starRating: 4, label: "Excellent" },
      { score: 8.9, starRating: 4, label: "Very Good" },
      { score: 8.7, starRating: 4, label: "Very Good" },
      { score: 8.5, starRating: 4, label: "Very Good" },
      { score: 8.4, starRating: 4, label: "Very Good" },
    ],
  },
  providers: [],
  faqs: [],
  reviews: [],
  articles: [],
  battles: [],
  landingPages: [],
  sidebars: [],
  quiz: {
    welcomeTitle: "Find Your Best Weight Loss Provider Match",
    welcomeSubtitle: "Answer a few quick questions and we'll compare trusted weight loss providers based on your goals, preferences, and location.",
    welcomeTrustPoints: ["Takes less than 1 minute", "Personalized provider recommendations", "Completely free"],
    welcomeCta: "Find My Match",
    midFlowMessage: "Great, we're narrowing down the best options for you.",
    pageTitle: "Find Your Weight Loss Provider Match",
    pageSubtitle: "Answer a few quick questions to help us compare providers based on your goals, treatment preferences, and availability in your area.",
    resultsTitle: "Your Best Match",
    resultsSubtitle: "Based on your answers, this provider is the strongest fit for your goals and preferences.",
    resultsOthersTitle: "Other Providers You May Want to Consider",
    trustStrip: ["Updated Monthly", "Editorially Reviewed", "Independent Provider Comparison"],
    loadingMessages: ["Comparing trusted providers...", "Reviewing treatment options...", "Finding your best match...", "Preparing your recommendation..."],
    questions: [],
    providerProfiles: [],
  },
};
