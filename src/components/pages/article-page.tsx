import { DEFAULT_OG_IMAGE } from "@/lib/og";
import type { Metadata } from "next";
import { readableHeroColor } from "@/lib/hero-color";
import { SiblingLinks, CATEGORY_LABEL, reviewSiblings, comparisonSiblings, articleSiblings, pickSiblings } from "@/components/sibling-links";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getConfig } from "@/lib/config-store";
import { NOINDEX_ARTICLE_SLUGS, latestUpdate, AFFILIATE_PROVIDER_IDS, DEFAULT_ROBOTS } from "@/lib/config";
import { PRODUCT_CATALOG } from "@/lib/product-catalog";
import { enhanceArticleHtml } from "@/components/prose";
import { type SiteContext, canonicalUrl, hubLink } from "@/lib/site-context";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MedicalReviewBar } from "@/components/medical-review-bar";
import { pageReviewSchema } from "@/data/reviewers";
import { getContributor, contributorPersonSchema } from "@/data/contributors";
import { medicalWebPageFields } from "@/lib/medical-schema";
import { MedicalSources } from "@/components/medical-sources";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { ProductCarousel } from "@/components/product-carousel";
import { TOP_TWO_PICK_IDS, TopProvidersBlock, TopThreePicks } from "@/components/top-providers-block";
import { TirzepatidePriceTable } from "@/components/tirzepatide-price-table";
import { PRICE_INDEX_VERIFIED } from "@/lib/price-index";
import { LEGIT_PAGES, LegitChecklist, LegitInlineCta, LegitVerdictCta, PricingCapture, ProviderPeek } from "@/components/legit-page-blocks";
import { ProviderCta } from "@/components/provider-cta";
import { PRICE_INDEX } from "@/lib/price-index";
import { RedditThreadCarousel, REDDIT_COMMUNITY_FEEDBACK } from "@/components/reddit-community";
import { FacebookCommunityBlock, FACEBOOK_COMMUNITY_FEEDBACK } from "@/components/facebook-community";
import { notFound, permanentRedirect } from "next/navigation";
import { relatedArticles as pickRelatedArticles } from "@/lib/related-content";
import { GuideCluster, ED_GUIDES } from "@/components/guide-cluster";
import { imgDims } from "@/lib/image-dims";
import { ProviderGallery } from "@/components/provider-gallery";
import { getGallery } from "@/data/provider-gallery";
import { YoutubeEmbed } from "@/components/youtube-embed";

// Funnel walkthrough carousels keyed by article slug: the ordered sign-up
// screenshots render after the named section on one page only (no duplication
// across review/cost pages). The heading is matched exactly so the slide set
// sits with its lead-in prose.
const FUNNEL_WALKTHROUGH: Record<string, { galleryId: string; providerName: string; afterHeading: string }> = {
  "is-embody-legit": {
    galleryId: "embody-signup",
    providerName: "Embody",
    afterHeading: "What signing up for Embody looks like",
  },
};

// Guides whose top-3 provider cards sit in the middle of the article rather
// than after the second section (operator request, Nov 6, 2026: the
// trend articles, one per category). On weight loss the block replaces the
// "top 2 picks" opener and the product carousel moves down to make room.
const MID_TOP_THREE_SLUGS = new Set<string>([
  "glp1-and-alcohol",
  "glp1-hair-loss",
  "online-trt-dea-deadline-2026",
  "estrogen-patch-shortage",
  "does-medicare-cover-online-therapy",
  "fastest-acting-ed-treatments",
  // Nov 9, 2026 pillar guides: top 3 at the midpoint, after a written lead-in.
  "glp1-weight-loss-medications-guide",
  "online-hair-loss-treatment-guide",
  "ed-treatment-options-compared",
  "online-trt-guide",
  "hrt-for-menopause-guide",
  "online-therapy-psychiatry-guide",
  "embody-vs-ro-weight-loss",
]);

// Pages whose "What To Know Before Starting GLP-1 Treatment" callout carries the
// nutritionist-reviewed "Eating well during GLP-1 treatment" guidance in place
// of the generic "basic lifestyle habits" sentence. Scoped to the two pages
// María Belén Riselli Pesci reviewed on Dec 26, 2026, so the nutrition detail
// never appears on pages she did not review.
const NUTRITION_EATING_SLUGS = new Set<string>(["is-wellmedr-legit", "is-altrx-legit"]);

// Code-side CTR overrides for high-impression articles whose stored meta lives
// in the CMS blob (so it can't be tuned from the content files). Applied only
// on the weight-loss vertical. Prices cited are the providers' real listed
// prices - keep in sync when pricing changes.
const ARTICLE_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  // Oct 2026, Bing 30-day export: the "legit or scam" phrasings convert at
  // 50-100% ("is embody legit or scam" 2/2, "embody weight loss scam" 2/1,
  // "is welludr a scam" 2/2, "welludr scam" 1/1), so the titles name the
  // question the searcher is actually typing. The pages answer it directly.
  "is-embody-legit": {
    title: "Is embody Legit or a Scam? We Checked the Pharmacy & Refunds",
    description:
      "Is embody legit or a scam? Its LegitScript seal, 503A pharmacies, a licensed prescriber and a partial refund if you're not approved. Plus the complaints.",
  },
  "is-wellmedr-legit": {
    title: "Is welludr (wellmedr) Legit or a Scam? Reviews Checked",
    description:
      "Is welludr (wellmedr) legit or a scam? We checked the prescriber, the US pharmacy and the refund and cancellation terms. What to read before you pay.",
  },
  "is-altrx-legit": {
    // Keeps the keyword-rich SERP snippet (prices, flat-dose) even though the
    // visible on-page dek was shortened to a clean editorial line.
    // Nov 27, 2026 CTR pass: the review page (reviews/altrx) owns "reviews,
    // complaints, price"; this page owns "legit / scam", so no price or
    // complaints promise here (the page has no complaints section).
    // Dec 24, 2026 Bing title pass (321 imp @ 0.3% CTR, pos 7.9): keeps the
    // converting "Legit or a Scam?" phrasing, swaps "Catches" for "Price" in
    // the title so the cost angle shows, and replaces the stale altRx Ozempic
    // $1,149 figure (last read Dec 3, 2026 and deliberately kept out of
    // BRAND_SHELF.figures as not-current) with the verified altRx brand
    // Zepbound $1,249 (figures, readOn 2026-12-09). $89/mo compounded verified.
    title: "Is altRx Legit or a Scam? Prescribers, Pharmacy & Price",
    description:
      "Is altRx legit? A licensed prescriber reviews every order, $89/mo compounded plans (not FDA-approved) and brand Zepbound at $1,249. The catches to know first.",
  },
  // Nov 27, 2026 CTR pass. The H1 is article.title and stays as is; only the
  // meta title and description change. $39 is ro's first-month membership
  // (the page's own table), not the medication, so the title says so.
  // Dec 24, 2026 Bing title pass (365 imp @ 0.5% CTR, pos 5.6): the position
  // is strong but the click rate is not, so the title now states the page's
  // core insight - the membership is not the whole cost - and the description
  // lands the computed ~$4,300 cash year-one total (article keyTakeaways). All
  // figures are the article's own verified published ro prices.
  "ro-cost": {
    title: "ro Weight Loss Cost 2026: $39 Membership + Drug on Top",
    description:
      "ro's real cost: a $39 first-month membership, then $74-$149, plus medication on top (Wegovy pill $149 then $299). Year-one total worked out, around $4,300.",
  },
  "tirzepatide-vs-semaglutide": {
    title: "Tirzepatide vs Semaglutide (2026): Results & Prices",
    description:
      "Tirzepatide vs semaglutide: 20.2% vs 13.7% weight loss in the head-to-head SURMOUNT-5 trial, plus side effects, dosing and compounded prices.",
  },
  "best-mounjaro-alternatives": {
    title: "7 Best Mounjaro Alternatives in 2026 (From $89/Month)",
    description:
      "Compounded tirzepatide - Mounjaro's active ingredient - from a verified $89/month at licensed providers, vs $1,000+ brand pens. Prices checked Aug 2026.",
  },
  "best-wegovy-alternatives": {
    title: "7 Best Wegovy Alternatives in 2026 (From $49/Month)",
    description:
      "Compounded semaglutide, Wegovy's active ingredient, through licensed online providers. Real prices, what's included and how to choose. Not FDA-approved.",
  },
  "best-ro-alternatives": {
    title: "Best ro Weight Loss Alternatives in 2026 (From $49/mo)",
    description:
      "Flat-priced GLP-1 providers that compete with ro: welludr, embody ($49/mo), altRx ($89/mo) and more, compared on price, speed and support.",
  },
  "can-you-get-ozempic-without-doctor": {
    title: "Can You Get Ozempic Without Seeing a Doctor? (2026)",
    description:
      "No. GLP-1s legally require a prescription, but you don't need an office visit: licensed telehealth providers evaluate you online and prescribe if appropriate.",
  },
  "weight-loss-medication-that-works-fast": {
    title: "Weight Loss Medication That Actually Works Fast (2026)",
    description:
      "GLP-1s are the fastest evidence-backed option: appetite changes in weeks, meaningful loss over months. What to realistically expect - and where to start online.",
  },
  "how-to-get-ozempic-online": {
    title: "How to Get Ozempic Online in 2026: 3 Steps (Legally)",
    description:
      "The legitimate route: online intake, licensed-provider review, medication shipped. Brand-name and compounded semaglutide options, explained. Not FDA-approved.",
  },
  "semaglutide-cost-per-month": {
    // Dec 6, 2026 CTR pass (ops/briefs/2026-12-06-embody-altrx-reviews-ctr.md):
    // the three index prices as read Dec 6, 2026; no brand-name list price in
    // the meta until it is re-read from a primary source.
    // Dec 24, 2026 Bing title pass (211 imp @ 0% CTR, pos 5 - zero clicks): the
    // title now leads with the compounded-vs-brand value gap ($35-$89 vs brand
    // pens) that is this page's whole point. The description names a verified
    // brand floor ($1,299+, Luvo's Ozempic/semaglutide, BRAND_SHELF figures
    // readOn 2026-12-09) - NOT the stale altRx Ozempic $1,149, which is kept
    // out of BRAND_SHELF.figures as not-current. Named compounded prices keep
    // their Dec 6, 2026 read (matches the on-page quick answer and stamp).
    title: "Semaglutide Cost Per Month 2026: $35-$89 vs Brand Pens",
    description:
      "Compounded semaglutide per month: welludr $35, embody $49, altRx $89 (read Dec 6, 2026; $35 and $49 are promos), vs $1,299+ brand. Not FDA-approved.",
  },
  // Nov 5, 2026 keyword pass: the searcher types "GLP-1" / "semaglutide"
  // with "without insurance" / "no insurance", so the title names both.
  "weight-loss-medication-without-insurance": {
    title: "GLP-1 Without Insurance (2026): Semaglutide & Tirzepatide",
    description:
      "No insurance? Self-pay compounded semaglutide and tirzepatide plans include the provider visit. Verified prices. Compounded drugs are not FDA-approved.",
  },
  // Nov 28, 2026 rebuild: the page now carries the label rate tables for
  // Wegovy and Zepbound, so the meta says so (same words as the H1 and dek).
  "semaglutide-side-effects-guide": {
    title: "Semaglutide & Tirzepatide Side Effects: FDA Label Rates",
    description:
      "Wegovy and Zepbound side-effect rates against placebo from the FDA labels, plus warnings, the pills, compounded risks and when to call a doctor.",
  },
  "compounded-semaglutide-vs-brand-name": {
    title: "Compounded Semaglutide vs Brand Name: Real Differences",
    description:
      "Same active ingredient, 503A-pharmacy preparation, and a large gap against $1,150+/mo brand-name. What the FDA says, the real trade-offs and how to stay safe.",
  },
  // Nov 25, 2026 CTR pass (ops: Cleo, 2026-11-25-ctr-titles). Meta only; the
  // stored article titles and bodies are untouched.
  "wellmedr-cost": {
    // Dec 6, 2026 CTR pass (same brief): the number is back in the title and
    // the old name leads; $35 and $65 as read Dec 6, 2026 (price-index).
    title: "wellmedr (now welludr) Cost 2026: $35/mo Price & Billing",
    description:
      "What wellmedr, now welludr, costs: $35/mo semaglutide and $65 tirzepatide on its site Dec 6, 2026 (promo prices), plus billing terms. Not FDA-approved.",
  },
  "wellmedr-alternatives": {
    title: "welludr (formerly wellmedr) Alternatives 2026, Compared",
    description:
      "Six alternatives to welludr (formerly wellmedr) compared on price, plan terms, shipping and support, so you can pick the one that fixes what bothers you.",
  },
  "embody-cost": {
    title: "embody Cost: How Much Is embody Weight Loss in 2026?",
    description:
      "embody pricing explained: what its compounded semaglutide and tirzepatide plans include, how billing works and how it compares to other GLP-1 providers.",
  },
  // Dec 1, 2026 verdict-led pass: title and description carry the dated finding.
  "trimrx-alternatives": {
    title: "TrimRx Alternatives: 4 Priced Below Its $149 Floor (2026)",
    description:
      "TrimRx's floor is $149 a month (site, read Nov 26, 2026). welludr $35, embody $49, Collective $59 and altRx $89 publish lower semaglutide prices.",
  },
  "glp1-with-insurance": {
    title: "Tirzepatide With Insurance Online (2026): Coverage & PA",
    description:
      "How GLP-1 and tirzepatide insurance coverage works: formularies, prior authorization, why denials happen, and the self-pay backup when coverage falls through.",
  },
  // Dec 1, 2026: verdict-led. Wegovy pill first because it is the larger result.
  "foundayo-vs-wegovy-pill": {
    title: "Foundayo vs Wegovy Pill: 13.6% vs 11.1% in Separate Trials",
    description:
      "The Wegovy pill lost 13.6% at 64 weeks and Foundayo 11.1% at 72 weeks, in separate trials. Foundayo has no food rules; the Wegovy pill needs a 30-minute wait.",
  },
  // Dec 24, 2026 Bing title pass (201 imp @ 0.5% CTR, pos 7.8): the stored
  // title "Full Comparison" is a flat adjective. This override (meta only; the
  // H1 stays the stored article.title) leads with the verified SURMOUNT-5
  // head-to-head numbers (20.2% vs 13.7%). Brand Zepbound $1,249 is altRx's
  // verified figure (BRAND_SHELF, readOn 2026-12-09); compounded from $35 is
  // welludr semaglutide (price-index). Mirrors the tirzepatide-vs-semaglutide
  // override's number-led pattern.
  "zepbound-vs-wegovy": {
    title: "Zepbound vs Wegovy 2026: 20.2% vs 13.7% Weight Loss",
    description:
      "Zepbound vs Wegovy: 20.2% vs 13.7% weight loss in the head-to-head SURMOUNT-5 trial, plus dosing and side effects. Brand from $1,249; compounded from $35.",
  },
};

// Direct-answer boxes injected at the top of key articles (featured-snippet
// targets). Code-rendered, so they work for articles whose body lives in the
// blob. Every figure is a real, listed price - no invented numbers.
const ARTICLE_QUICK_ANSWERS: Record<string, string> = {
  // Oct 24, 2026 pillar on stopping. Trial figures are the dated reports cited
  // inside the article; the dollar figures are the verified price index.
  "stopping-glp1-weight-regain-complete-guide":
    "When you stop semaglutide or tirzepatide, appetite returns over three to five weeks as the drug clears, and in every randomized withdrawal trial most of the lost weight came back within a year: about two-thirds in the STEP 1 extension, 6.9 points of a 10.6% loss in STEP 4, 14.0 points of a 20.9% loss in SURMOUNT-4. A January 2026 BMJ meta-analysis of 37 studies put regain at about 0.4 kg a month, roughly 0.8 kg for the newer drugs. Real-world regain is smaller mainly because people restart or switch. The tested ways to keep it off are a maintenance dose (tirzepatide 5 mg held 16.6% of a 22% loss in SURMOUNT-MAINTAIN, May 2026), switching rather than stopping, and protecting muscle. Staying on compounded semaglutide costs a verified $35-$199 a month (the $35 is a promotional price, read Nov 26, 2026).",
  // Oct 20, 2026 pillar. Figures are the verified price index and the two
  // pivotal trials cited inside the article.
  "glp1-weight-loss-online-complete-guide":
    "You can get a GLP-1 online three ways, each needing a licensed clinician's prescription: brand-name Wegovy or Zepbound (pens or the new pills) through a telehealth prescriber or your insurance, or compounded semaglutide or tirzepatide from a state-licensed pharmacy through a telehealth provider. Verified compounded prices run $35-$199/month for semaglutide and $65-$299/month (the $35 and $65 are promotional prices, read Nov 26, 2026) for tirzepatide; brand-name cash starts around $1,249/month. The pivotal trials showed about 15% mean weight loss on semaglutide and up to 21% on tirzepatide after 15-17 months, with most of it regained within a year of stopping.",
  // Oct 8, 2026 research-driven cluster. Figures derive from the verified
  // price index (see src/lib/true-cost.ts) and dated external sources cited
  // inside each article; the dollar stamp below carries the index date.
  "glp1-true-cost-month-1-vs-year-one":
    "The price that matters is the one you keep paying, not month 1. At verified prices, year one of compounded semaglutide runs from $420 on welludr's $35 promotional price (read Nov 26, 2026) to roughly $1,800-$2,400 at month-to-month providers; tirzepatide about $500-$1,200 more. The month-2 jump comes from promos with no published end date, 30%-off-month-one offers, and memberships billed next to the drug - all visible before you pay.",
  "before-you-prepay-glp1":
    "Pay monthly for the first two or three cycles, then prepay only if the provider has shipped on time and answered when you wrote. Before any prepaid or 12-month plan, get written answers to five questions: when you're charged and for what, what is refunded if shipments stop, how you cancel and whether you get confirmation, whether the plan auto-renews and with how much notice, and whether a financing company bills you separately.",
  "what-100-to-200-a-month-gets-you-glp1":
    "At verified published prices, under $100 a month buys compounded semaglutide from welludr ($35, promotional price, read Nov 26, 2026), embody ($49, flat monthly rate), altRx ($89) and Medvi ($99 promo); $100-$150 buys compounded tirzepatide from embody ($99) and altRx ($149); $150-$200 buys the all-inclusive and coaching-led programs. Above $200 the choice becomes brand-name: Foundayo from $149 a month, brand injections from $1,149.",
  "lost-insurance-coverage-zepbound-wegovy":
    "Five routes: appeal if the drug is still on your formulary; use the manufacturer's savings card or direct price (Foundayo lists $149-$349 a month self-pay, $25 with commercial insurance); if you're on Medicare, the GLP-1 Bridge pilot charges a flat $50 a month for Wegovy, the Zepbound KwikPen and Foundayo through December 2027; buy brand-name for cash through telehealth ($1,149-$1,799 a month); or switch to a compounded version at $35-$299 a month (the $35 is a promotional price, read Nov 26, 2026). A licensed clinician decides whether your dose transfers.",
  "503a-vs-503b-pharmacy-28-day-rule":
    "A 503A pharmacy compounds for a named patient on a prescription and answers to its state board; a 503B outsourcing facility is FDA-registered and makes larger batches under manufacturing standards. Since semaglutide and tirzepatide left the FDA shortage list, a legitimate compounded GLP-1 comes from a licensed pharmacy filling a patient-specific prescription. The 28-day rule is the standard use period for an opened multi-dose vial - which is why plans ship monthly and a 90-day vial is a warning sign. Ask the pharmacy's name, its state licence, and the beyond-use date.",
  "glp1-after-65-medicare":
    "Since July 1, 2026, the Medicare GLP-1 Bridge pilot lets eligible beneficiaries get the Wegovy pill and injection, the Zepbound KwikPen and Foundayo for a flat $50 copay a month, unchanged as the dose rises, through December 31, 2027. Eligibility runs through clinical criteria and an approval step via your Part D plan. Medicare never covers compounded GLP-1s; if you don't qualify, the cash routes are brand-name ($149-$349 a month for Foundayo, $1,149+ for injections) or compounded ($35-$299, the $35 is a promotional price, read Nov 26, 2026).",
  "is-wellmedr-legit":
    "Yes - by every marker we can verify: licensed-provider review before prescribing, a regulated US pharmacy, and published cancellation and refund terms. The honest caveats: the refund policy describes its 12-month plans as prepaid in full while the plan page shows only a Monthly Plan at a promotional price (read Nov 29, 2026), the complaints that exist are about shipping delays and support response time, and results vary by person regardless of service quality.",
  // Oct 9, 2026 oral GLP-1 pair. Ro figures are its verified published
  // prices; manufacturer figures are as reported by sources dated inside the
  // articles, so these two carry their own stamp (QUICK_ANSWER_STAMPS).
  "wegovy-pill-price-online":
    "The Wegovy pill costs $149 for the first month, then $299 a month, plus a $39-then-$74-149 membership at Ro - the one telehealth price we have verified. Novo Nordisk's direct-pay tiers are reported at $149 for the starting dose up to $299 at the maintenance dose. With commercial insurance that covers Wegovy, the manufacturer's savings offer is reported to bring it to as low as $25 a month; on Medicare, the GLP-1 Bridge pilot charges a flat $50 through December 2027. Every route requires a prescription.",
  // Dec 1, 2026: verdict-led. No dollar figure here on purpose (neither pill is
  // in the price index), so no price stamp renders under it.
  "foundayo-vs-wegovy-pill":
    "The Wegovy pill has the larger published result, in separate trials: 13.6% mean weight loss at 64 weeks (25 mg daily, OASIS 4, 307 adults) against Foundayo's 11.1% at 72 weeks (17.2 mg daily, ATTAIN-1, 3,127 adults), a 2.5-point difference that is not a head-to-head result. Foundayo has no food or water rules; the Wegovy pill needs an empty stomach and a 30-minute wait (FDA labels, read Dec 1, 2026).",
  "zepbound-price-online":
    "Brand-name Zepbound online runs $1,249/month cash at altRx and $1,599 at welludr, or Zepbound KwikPens from $299 for the first month (then $399-449) plus a $39-then-$74-149 monthly membership at Ro, where insurance can apply. Compounded tirzepatide, the same active ingredient, runs $65-$299/month (the $65 is a promotional price, read Nov 26, 2026) through licensed telehealth providers. Every route requires a prescription.",
  "best-tirzepatide-online":
    "Nine providers list compounded tirzepatide in our price index (verified Nov 18, 2026), from $65 to $299 a month with a median of $149. Compounded tirzepatide is not FDA-approved. Brand-name Zepbound: $1,249/month cash at altRx. Every legitimate source requires a prescription after a licensed-provider review.",
  "ozempic-face":
    "Ozempic face is facial volume loss caused by losing weight quickly - not a chemical side effect of the drug. It can happen with any GLP-1 or any rapid weight loss. The levers that soften it: a moderate pace of loss, adequate protein, resistance training and hydration - and facial volume often partially recovers as weight stabilizes.",
  "zepbound-vs-wegovy-vs-ozempic":
    "In the head-to-head SURMOUNT-5 trial (open-label, 751 adults with obesity, 72 weeks, funded by Eli Lilly), tirzepatide (Zepbound) produced 20.2% mean weight loss and semaglutide (Wegovy) 13.7%; Ozempic is semaglutide under its type 2 diabetes label. Verified prices: brand Zepbound $1,249/month and Wegovy $1,579 at altRx, versus compounded semaglutide from $35 and tirzepatide from $65 (promotional prices, read Nov 26, 2026) through licensed telehealth.",
  "glp1-with-insurance":
    "Many plans cover GLP-1s for diabetes, far fewer for weight loss alone - your formulary is the only real answer, and prior authorization (BMI thresholds, documented conditions) is the usual gate. If coverage falls through, verified self-pay compounded semaglutide runs $35-$99/month (the $35 is a promotional price, read Nov 26, 2026) through licensed telehealth providers.",
  "ozempic-vs-wegovy-differences":
    "Ozempic and Wegovy contain the same active ingredient (semaglutide) but are not the same drug: Ozempic is FDA-approved for type 2 diabetes, Wegovy for chronic weight management at a higher maximum dose (2.4 mg vs 2 mg). For self-pay weight loss, compounded semaglutide runs a verified $35-$99/month (the $35 is a promotional price, read Nov 26, 2026) versus $1,149+ for either brand.",
  "zepbound-vs-wegovy":
    "Both are FDA-approved for weight loss, but they are different drugs: Zepbound (tirzepatide) targets two hormone receptors. In the head-to-head SURMOUNT-5 trial (open-label, 751 adults with obesity, 72 weeks, funded by Eli Lilly), tirzepatide produced 20.2% mean weight loss and semaglutide 13.7%. At verified prices, brand Zepbound runs $1,249/month at altRx (pens from $299 first month at ro); compounded routes start at $35-$99/month (the $35 is a promotional price, read Nov 26, 2026).",
  "mounjaro-vs-ozempic":
    "They are not the same drug: Mounjaro (tirzepatide) targets two hormone receptors, and both Mounjaro and Ozempic are approved for type 2 diabetes, not weight loss. In the head-to-head SURMOUNT-5 weight-loss trial (open-label, 751 adults with obesity, 72 weeks), tirzepatide produced 20.2% and semaglutide 13.7%. Ozempic's compounded version is cheaper - verified from $35/month versus $65 (promotional prices, read Nov 26, 2026) for tirzepatide - and both require a prescription from a licensed provider.",
  "best-mounjaro-alternatives":
    "The closest Mounjaro alternatives are compounded tirzepatide plans - the same active ingredient - from licensed telehealth providers: $65/month (promotional price, read Nov 26, 2026) at welludr, $99 at embody, $149 at altRx, versus roughly $1,000+ for brand-name. Prescription required, shipped to your door.",
  "best-wegovy-alternatives":
    "The closest Wegovy alternatives are compounded semaglutide plans - the same active ingredient - starting at $35/month (welludr, promotional price, read Nov 26, 2026), $49 (embody) and $89 (altRx) through licensed online providers, versus $1,150+ for brand-name without insurance.",
  "best-ro-alternatives":
    "The strongest ro alternatives are flat-priced compounded GLP-1 providers: welludr from $35/month (promotional price, read Nov 26, 2026), embody at $49 with free expedited delivery, and altRx at $89 with brand-name options too. All require an online licensed-provider review.",
  "can-you-get-ozempic-without-doctor":
    "No - Ozempic and every GLP-1 medication legally require a prescription in the US. What you don't need is an in-person visit: licensed telehealth providers evaluate you online and, if appropriate, prescribe treatment starting around $35-$89/month (the $35 is a promotional price, read Nov 26, 2026).",
  "weight-loss-medication-that-works-fast":
    "GLP-1 medications (semaglutide, tirzepatide) are the fastest evidence-backed option: most people notice appetite changes within the first weeks, with meaningful weight loss building over 3-6 months. No pill or program works overnight - anyone promising that is selling something.",
  "how-to-get-ozempic-online":
    "Three steps: complete an online health intake, have a licensed provider review it (required by law), and receive medication by mail if prescribed. Brand-name Ozempic runs $1,150+/month; compounded semaglutide with the same active ingredient starts at $35-$89 (the $35 is a promotional price, read Nov 26, 2026).",
  "semaglutide-cost-per-month":
    "Compounded semaglutide costs $35-$199 per month all-in through licensed telehealth providers (welludr $35, embody $49, altRx $89, each read on the provider's own site Dec 6, 2026; the $35 and $49 are shown as promotional prices). Brand-name Ozempic or Wegovy runs roughly $1,150-$1,600 per month without insurance coverage.",
  "weight-loss-medication-without-insurance":
    "You don't need insurance: self-pay compounded GLP-1 plans include the provider visit and medication from $35/month (welludr, promotional price, read Nov 26, 2026), $49 (embody) or $89 (altRx). Brand-name without coverage runs $1,150+ - which is exactly why the compounded route exists.",
  "compounded-semaglutide-vs-brand-name":
    "Compounded semaglutide contains the same active ingredient as Ozempic and Wegovy, prepared by state-licensed 503A compounding pharmacies, at $35-$199/month (the $35 is a promotional price, read Nov 26, 2026) versus $1,150+ for brand-name. The trade-off: compounded versions are not FDA-approved products, so provider and pharmacy quality matter most.",
};

// Per-article override of the dated price stamp under the quick answer, for
// articles whose dollar figures are not (only) from the verified price index.
const QUICK_ANSWER_STAMPS: Record<string, string> = {
  "wegovy-pill-price-online":
    "Ro's prices are its own published figures, verified August 2026. Manufacturer prices are as reported by the dated sources linked in the article and are not verified by us.",
  "foundayo-vs-wegovy-pill":
    "Ro's prices are its own published figures, verified August 2026. Manufacturer prices are as reported by the dated sources linked in the article and are not verified by us.",
  // Dec 6, 2026 (QA of the CTR pass): the quick answer dates its three named
  // prices to the Dec 6 read, so the default stamp ("Prices verified ... as of"
  // the index date) read as a second, conflicting date for the same prices.
  // The index date is built from PRICE_INDEX_VERIFIED and moves with it; the
  // Dec 6 date must be edited together with the quick answer above.
  "semaglutide-cost-per-month": `The three named prices were read on each provider's site on December 6, 2026. The rest of our price index was last verified on ${new Date(PRICE_INDEX_VERIFIED).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}.`,
};

// Same idea for the hair-loss vertical (code-authoritative, so no stored copy
// to shadow it). Kept separate so the weight-loss map above never applies here.
const HAIR_LOSS_ARTICLE_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  // Nov 27, 2026 CTR pass: meta title only; the H1 stays "Does Iron Deficiency
  // Cause Hair Loss? The Ferritin Test". Description unchanged.
  "iron-deficiency-hair-loss": {
    title: "Can Iron Deficiency Cause Hair Loss? Ferritin Test Guide",
    description:
      "Low iron can drive shedding, mostly in women, but the evidence is limited. The ferritin blood test to ask for, what it shows and why regrowth lags by months.",
  },
};

export async function articleMetadata(slug: string, ctx: SiteContext): Promise<Metadata> {
  const config = await getConfig(ctx.vertical);
  const article = (config.articles ?? []).find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  const url = canonicalUrl(ctx, `/articles/${slug}`);

  // CTR override (code-controlled) wins over stored meta for target articles.
  const override =
    ctx.vertical === "weight-loss"
      ? ARTICLE_SEO_OVERRIDES[slug]
      : ctx.vertical === "hair-loss"
        ? HAIR_LOSS_ARTICLE_SEO_OVERRIDES[slug]
        : undefined;

  return {
    title: override?.title ?? article.title,
    description: override?.description ?? article.description,
    robots: ctx.noindex
      ? { index: false, follow: false }
      : NOINDEX_ARTICLE_SLUGS.includes(slug)
        ? { index: false, follow: true }
        : DEFAULT_ROBOTS,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: override?.title ?? article.title,
      description: override?.description ?? article.description,
      url,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: latestUpdate(article.updatedAt),
      // Older articles store the pre-migration team name; brand it for the hub.
      authors: [(article.author || ctx.brandName).replace(/TopWeightLoss/gi, ctx.brandTeam.replace(/\s+Team$/i, ""))],
    },
  };
}

const categoryColors: Record<string, string> = {
  Science: "bg-blue-50 text-blue-700",
  Guide: "bg-emerald-50 text-emerald-700",
  Advice: "bg-amber-50 text-amber-700",
  Wellness: "bg-purple-50 text-purple-700",
};

function slugifyHeading(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function ArticlePageView({ slug, ctx }: { slug: string; ctx: SiteContext }) {
  const config = await getConfig(ctx.vertical);
  const articles = config.articles ?? [];
  const experts = config.experts ?? [];

  // Head-to-head provider comparisons are canonical at the root battle URL.
  // If a battle owns this slug, consolidate /articles/<slug> → /<slug> (301/308)
  // so a duplicate or stale /articles/ URL doesn't compete with the battle page.
  if ((config.battles ?? []).some((b) => b.slug === slug)) {
    permanentRedirect(hubLink(ctx, `/${slug}`));
  }

  // Cannibalization consolidation: the generic "best telehealth providers"
  // article competed with the ranking homepage for the exact query cluster the
  // homepage should own ("best telehealth weight loss", "best online weight
  // loss clinic"). Its equity 301s to the homepage instead.
  if (slug === "best-weight-loss-telehealth-providers") {
    permanentRedirect(hubLink(ctx, "/"));
  }

  const article = articles.find((a) => a.slug === slug);
  if (!article) return notFound();

  const currentIndex = articles.findIndex((a) => a.slug === slug);
  const nextArticle = articles[currentIndex + 1] || null;
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;

  // Brand-cluster articles (is-embody-legit, happyhead-cost, ...) carry the
  // provider id as a slug segment. On those, surface the provider's real
  // social proof - the Reddit carousel - high on the page.
  // Exact segment match so "ro" never fires inside "sprout". The Reddit
  // registry is weight-loss-researched and stays gated (a shared provider id
  // like directmeds must not inherit those threads).
  const slugParts = slug.split("-");
  const subjectProvider = config.providers.find((p) => slugParts.includes(p.id));

  // On a single-brand legitimacy article ("is-<brand>-legit"), the product
  // carousel should showcase THAT brand only - competitors' products don't
  // belong on a page about whether this one provider is legit. Guarded so we
  // only restrict when the subject actually has affiliate catalog products
  // (otherwise fall back to the full catalog rather than an empty carousel).
  const isLegitArticle = /^is-.+-legit$/.test(slug);
  // HRT (Oct 2026): the brand cost/products/legit guides are provider pages
  // too, so they show their own provider's shelf - and nothing at all when
  // that provider has no products (Midi prescribes to your pharmacy), rather
  // than competitors' products on a page about one brand.
  const isHrtArticle = ctx.vertical === "hrt";
  const isProviderGuide = isLegitArticle || (isHrtArticle && article.category === "Provider Guide");
  const subjectHasProducts =
    !!subjectProvider &&
    PRODUCT_CATALOG.some(
      (p) =>
        p.providerId === subjectProvider.id &&
        (p.vertical ?? "weight-loss") === ctx.vertical &&
        AFFILIATE_PROVIDER_IDS.includes(p.providerId),
    );
  const restrictCarouselToSubject = isProviderGuide && subjectHasProducts;
  const hideCarouselForSubject = isHrtArticle && isProviderGuide && !!subjectProvider && !subjectHasProducts;
  const subjectReddit =
    ctx.vertical === "weight-loss" && subjectProvider && REDDIT_COMMUNITY_FEEDBACK[subjectProvider.id]
      ? subjectProvider
      : undefined;

  // Conversion block: on select high-intent buyer guides that are otherwise all
  // prose, surface the site's top-ranked providers with the same ranked cards +
  // CTAs the comparison page uses, high on the page. Gated to specific slugs so
  // it never leaks onto informational articles.
  const TOP_PROVIDERS_CRO_SLUGS = new Set(["best-tirzepatide-online"]);
  // The tirzepatide guide compares these four providers only (cheapest first).
  const TIRZ_GUIDE_PROVIDER_IDS = ["wellmedr", "embody", "eden", "altrx"];
  // Head-to-head links on the tirzepatide guide: only comparisons among those four.
  const TIRZ_COMPARISON_HREFS = new Set([
    "/weight-loss/embody-vs-wellmedr",
    "/weight-loss/altrx-vs-embody",
    "/weight-loss/eden-vs-embody",
    "/weight-loss/altrx-vs-eden",
    "/weight-loss/embody-vs-altrx-vs-wellmedr",
  ]);
  // Articles that carry the subject provider's own ranking card (operator picks),
  // and which on-page component the card sits directly below.
  const SUBJECT_CARD_PLACEMENT: Record<string, "afterReddit" | "afterCarousel"> =
    ctx.vertical === "weight-loss"
      ? { "wellmedr-cost": "afterReddit", "is-embody-legit": "afterReddit" /* operator: higher up, Nov 12, 2026 */, "is-wellmedr-legit": "afterReddit" /* operator: higher up, Nov 11, 2026 */ }
      : {};
  // Every "is-<provider>-legit" page carries its provider's own ranking card
  // (operator request, Nov 2, 2026): below the provider's plans carousel where
  // that renders, otherwise after the second section. Only for providers in
  // this vertical's ranking - an unranked provider has no score or rank to
  // show, so it gets no card rather than an invented one.
  const subjectRanked = !!subjectProvider && config.ranking.providerOrder.includes(subjectProvider.id);
  const carouselRenders = (ctx.vertical === "weight-loss" || isHrtArticle) && !hideCarouselForSubject;
  const legitCardPlacement: "afterReddit" | "afterCarousel" | undefined =
    isLegitArticle && subjectRanked ? (carouselRenders ? "afterCarousel" : "afterReddit") : undefined;
  const subjectCardPlacement = SUBJECT_CARD_PLACEMENT[slug] ?? legitCardPlacement;
  const isWeightLoss = ctx.vertical === "weight-loss";
  // Top-3 provider cards on every non-weight-loss guide (weight-loss guides
  // carry their own picks blocks). Placed after the second section; moved to
  // the first when the HRT product carousel already takes that slot.
  const TOP_THREE_LABEL: Record<string, string> = {
    "hair-loss": "hair loss",
    trt: "TRT",
    hrt: "HRT",
    "online-therapy": "online therapy",
    ed: "ED",
  };
  // Operator request (Nov 15, 2026): the two-card block on selected
  // non-weight-loss guides, in place of the vertical's top-3 block.
  const TOP_TWO_SLUGS_BY_VERTICAL: Record<string, Set<string>> = { ed: new Set(["sildenafil-not-working"]) };
  const showVerticalTopTwo = !!TOP_TWO_SLUGS_BY_VERTICAL[ctx.vertical]?.has(slug);
  const topThreeVertical = showVerticalTopTwo ? undefined : TOP_THREE_LABEL[ctx.vertical];
  // Product carousel slot: after roughly the halfway section by default;
  // per-slug overrides move it higher (operator request, Nov 5, 2026: the
  // welludr plans carousel - and the provider card that follows it - right
  // after "Is welludr legit?" on its legit page).
  const CAROUSEL_AT: Record<string, number> = { "is-wellmedr-legit": 1 };
  const midTopThree = MID_TOP_THREE_SLUGS.has(slug);
  const midIndex = Math.max(0, Math.ceil(article.sections.length / 2) - 1);
  const carouselAt = Math.min(
    CAROUSEL_AT[slug] ?? (midTopThree ? Math.max(0, article.sections.length - 2) : midIndex),
    Math.max(0, article.sections.length - 1),
  );
  // (The old `topThreeAt` section-index slot is gone: the top-picks cards no
  // longer render between sections but above the article body - see
  // topPicksBlock below. The product carousel slot is unchanged.)
  const showTopProvidersCro = isWeightLoss && TOP_PROVIDERS_CRO_SLUGS.has(slug);
  // welludr vs Collective cost comparison (Dec 15, 2026): both subject providers
  // get their own ranked card + live CTA, in the page's own order (welludr =
  // our wellmedr provider, then collective), instead of the generic top-2 block.
  const isWelludrVsCollective = isWeightLoss && slug === "welludr-vs-collective";

  // The tirzepatide buyer guide is tuned as a topic page (Oct 2026 CRO pass):
  // the top-3 block shows only providers with a verified tirzepatide price and
  // prints that price on the card; the price table is code-rendered with CTAs;
  // the product carousel is tirzepatide-only; and the generic mid-page blocks (duplicate provider list, stock-photo callout) are
  // dropped so the page stays on topic.
  const isTirzGuide = isWeightLoss && slug === "best-tirzepatide-online";
  // Mid-article product carousel: topic-matched and capped (Oct 2026). The full
  // 29-card catalog on every article put ~550 identical words on 80 pages; an
  // article about tirzepatide now shows tirzepatide plans, a semaglutide or
  // Ozempic/Wegovy article shows semaglutide plans, an oral-GLP-1 article shows
  // tablets, and everything else shows the eight cheapest plans.
  const topicText = `${slug} ${article.title}`.toLowerCase();
  const tirzTopic = /tirzepatide|zepbound|mounjaro/.test(topicText);
  const semaTopic = /semaglutide|ozempic|wegovy/.test(topicText);
  // The catalog has no oral products yet, so pill articles fall back to the
  // medication rule (the Wegovy pill is semaglutide) rather than an empty strip.
  // The side-effects guide names both drugs in its title since the Nov 28,
  // 2026 rebuild; keep its existing semaglutide plans strip unchanged.
  const carouselMedication: "tirzepatide" | "semaglutide" | undefined = isTirzGuide
    ? "tirzepatide"
    : slug === "semaglutide-side-effects-guide"
      ? "semaglutide"
      : tirzTopic && !semaTopic
      ? "tirzepatide"
      : semaTopic && !tirzTopic
        ? "semaglutide"
        : undefined;
  const carouselTitle = isTirzGuide
    ? "Shop tirzepatide plans by provider"
    : carouselMedication
      ? `Shop ${carouselMedication} plans by provider`
      : "Shop GLP-1 plans by product";
  const carouselSubtitle = isTirzGuide
    ? "Every provider's published tirzepatide plan - cheapest first, conditions under each price."
    : carouselMedication
      ? `Published ${carouselMedication} plans - cheapest first, conditions under each price.`
      : "The lowest published plans - cheapest first, conditions under each price.";
  const tirzNote = (id: string): string | undefined => {
    const cell = PRICE_INDEX.find((r) => r.providerId === id)?.tirzepatide;
    if (!cell) return undefined;
    const reg = cell.note.match(/reg\.\s*(\$[\d,]+)/i);
    return `Tirzepatide ${cell.price}/mo${reg ? ` (reg. ${reg[1]})` : ""}`;
  };
  // Editorial order for the tirzepatide top three: Eden, embody, welludr.
  const TIRZ_TOP_IDS = ["eden", "embody", "wellmedr"];
  const tirzPriceNotes = Object.fromEntries(
    TIRZ_TOP_IDS.map((id) => [id, tirzNote(id)]).filter((e): e is [string, string] => typeof e[1] === "string"),
  );
  const tirzEmbody = isTirzGuide ? config.providers.find((p) => p.id === "embody") : undefined;
  const tirzWellmedr = isTirzGuide ? config.providers.find((p) => p.id === "wellmedr") : undefined;

  // "is <brand> legit" pages with operator-verified trust blocks (see
  // LEGIT_PAGES): checklist under the quick answer, dated pricing capture
  // after the cost section, verdict CTA after the last section.
  // Community blocks on legitimacy pages (operator-verified Reddit threads,
  // anonymised Facebook group voices). Dec 3, 2026: moved below the verdict;
  // they render after the opening section instead of above everything.
  const legitCommunityBlocks = (
    <>
      {isLegitArticle && subjectReddit && (
        <div className="mb-8">
          <RedditThreadCarousel
            providers={[subjectReddit]}
            reviewHrefFor={(id) => hubLink(ctx, `/reviews/${id}`)}
          />
        </div>
      )}
      {isLegitArticle && subjectProvider && FACEBOOK_COMMUNITY_FEEDBACK[subjectProvider.id] && (
        <FacebookCommunityBlock providerId={subjectProvider.id} providerName={subjectProvider.name} vertical={ctx.vertical} className="mb-8" cta={subjectProvider} />
      )}
    </>
  );
  // Lift the opening short-answer box out of section 0 on weight-loss
  // legitimacy pages (pages with a code-injected quick answer already lead with one).
  const openingQaMatch =
    isLegitArticle && ctx.vertical === "weight-loss" && !ARTICLE_QUICK_ANSWERS[slug]
      ? article.sections[0]?.body.match(/^\s*<div class="qa">(?:(?!<\/?div)[\s\S])*<\/div>/)
      : null;
  const liftedQa = openingQaMatch ? openingQaMatch[0] : null;
  const legitData = isWeightLoss ? LEGIT_PAGES[slug] : undefined;
  const legitProvider = legitData ? config.providers.find((p) => p.id === legitData.providerId) : undefined;
  // Sign-up funnel walkthrough carousel for this slug, if any (e.g. the embody
  // funnel on is-embody-legit). Price slides self-hide against the price index.
  const funnelWalkthrough = FUNNEL_WALKTHROUGH[slug];
  const funnelGallery = funnelWalkthrough ? getGallery(funnelWalkthrough.galleryId) : null;
  const legitCaptureAfter = legitData ? article.sections.findIndex((s) => /^how much does/i.test(s.heading)) : -1;
  // Text-link CTAs on every "is <brand> legit" page whose subject is a ranked
  // provider with an outbound link (operator request, Nov 12, 2026), whether or
  // not the page has a LEGIT_PAGES entry.
  const legitCtaProvider = isLegitArticle && subjectProvider?.affiliateUrl ? subjectProvider : undefined;
  const legitCostAt = legitCtaProvider ? article.sections.findIndex((s) => /^how much does/i.test(s.heading)) : -1;
  // Every provider-"alternatives" guide (altrx-alternatives, best-ozempic-
  // alternatives, etc.) gets a CRO block featuring our three GLP-1 partners
  // (embody, altRx, TrimRx) with the same comparison-page cards.
  const showPartnerCro = isWeightLoss && slug.endsWith("-alternatives");
  // "Our top 3 picks" (the hub ranking's top three) after the intro on every other weight-loss
  // article. Skipped where a provider block already renders (the two above) and
  // on "is X legit" trust-check pages, for the same reason as the inline CTA.
  // Also skipped on every "<provider>-cost" guide (Oct 11, 2026): a block
  // ranking two other providers made no sense on a page about what one
  // provider costs.
  const showTopTwo =
    isWeightLoss && !midTopThree && !showTopProvidersCro && !showPartnerCro && !isWelludrVsCollective && !/^is-.+-legit$/.test(slug) && !/-cost$/.test(slug);

  // Provider top-picks cards block, hoisted (operator request, Dec 4, 2026):
  // the ranked top-picks cards now render ONCE, directly under the opening
  // answer-first / short-answer box and above the article body, for maximum
  // above-the-fold prominence - instead of between body sections. The variants
  // below are mutually exclusive (a page fires at most one), so this is the
  // single provider top-picks block on the page. The subject-provider "at a
  // glance" single-provider card, the Reddit/Facebook community blocks, the
  // tirzepatide price table and the sticky CTA bars are separate and stay where
  // they are. On pages with none of these gates this is null (e.g. "is X legit"
  // and "<provider>-cost" pages carry a different, contextual block).
  const topPicksBlock = showTopProvidersCro ? (
    // Tirzepatide buyer guide: the three top-ranked providers with a verified
    // compounded tirzepatide price, that price printed on each card.
    <TopProvidersBlock
      config={config}
      linkPrefix={ctx.prefix}
      limit={3}
      providerIds={TIRZ_TOP_IDS}
      order="given"
      priceNotes={tirzPriceNotes}
      introMode="short"
      title="Our top 3 tirzepatide providers"
      subtitle="Our highest-ranked providers with a verified compounded tirzepatide price - the same cards as our full comparison, with the tirzepatide rate shown under each starting price."
    />
  ) : slug === "ro-cost" ? (
    <TopProvidersBlock
      config={config}
      linkPrefix={ctx.prefix}
      limit={2}
      providerIds={[...TOP_TWO_PICK_IDS]}
      order="given"
      introMode="short"
      title="Paying cash? Our top 2 picks"
      subtitle="Two all-inclusive compounded semaglutide plans (compounded medication is not FDA-approved) at a fraction of Ro's cash price - the same cards, verified pricing and ratings as our full comparison."
    />
  ) : slug === "zepbound-vs-wegovy-cost" ? (
    // Dec 29, 2026: the "-cost" slug suppresses the default top-2 block, but a
    // cost+coverage page benefits from the cash-price providers. Same ranked
    // cards, verified prices and scores as the full comparison; no ranking
    // change. Compounded medication is not FDA-approved - and is not Zepbound
    // or Wegovy.
    <TopProvidersBlock
      config={config}
      linkPrefix={ctx.prefix}
      limit={2}
      providerIds={[...TOP_TWO_PICK_IDS]}
      order="given"
      introMode="short"
      title="Paying cash? Our top 2 picks"
      subtitle="Two all-inclusive compounded GLP-1 plans (compounded semaglutide and tirzepatide are not FDA-approved and are not Zepbound or Wegovy) at a fraction of brand cash price - the same cards, verified pricing and ratings as our full comparison."
    />
  ) : isWelludrVsCollective ? (
    <TopProvidersBlock
      config={config}
      linkPrefix={ctx.prefix}
      limit={2}
      providerIds={["wellmedr", "collective"]}
      order="given"
      introMode="short"
      title="Compare welludr and Collective"
      subtitle="The two providers on this page, with the same verified pricing, scores and live CTAs as our full comparison. Compounded medication is not FDA-approved."
    />
  ) : showTopTwo ? (
    <TopThreePicks config={config} linkPrefix={ctx.prefix} />
  ) : isWeightLoss && midTopThree ? (
    <TopProvidersBlock
      config={config}
      linkPrefix={ctx.prefix}
      limit={3}
      introMode="short"
      title="Our top 3 GLP-1 providers"
      subtitle="Our highest-ranked providers - the same cards, scores and verified prices as our full comparison."
    />
  ) : showVerticalTopTwo ? (
    <TopProvidersBlock
      config={config}
      linkPrefix={ctx.prefix}
      limit={2}
      introMode="short"
      title={`Our top 2 ${TOP_THREE_LABEL[ctx.vertical]} providers`}
      subtitle="Our two highest-ranked providers - the same cards, scores and verified details as our full comparison."
    />
  ) : topThreeVertical ? (
    <TopProvidersBlock
      config={config}
      linkPrefix={ctx.prefix}
      limit={3}
      introMode="short"
      title={`Our top 3 ${topThreeVertical} providers`}
      subtitle="Our highest-ranked providers - the same cards, scores and verified details as our full comparison."
    />
  ) : showPartnerCro ? (
    <TopProvidersBlock
      config={config}
      linkPrefix={ctx.prefix}
      limit={3}
      providerIds={["embody", "altrx", "trimrx"]}
      introMode="short"
      title="Our top-rated GLP-1 providers"
      subtitle="Our recommended telehealth providers - the same cards from our full comparison."
    />
  ) : null;

  // Byline author: match the article's author to a team member, else the lead
  const author = experts.find((e) => e.name === article.author) ?? experts[0];

  // Schema author. Default: the research team as an Organization. When the
  // article declares an individual contributor author (the writer), emit that
  // contributor's Person node instead, with an @id consistent with the
  // ProfilePage/Person on their /contributors profile, so Google links the
  // byline to the profile. A non-clinical contributor's Person node carries no
  // Physician type and no medical-reviewer framing (see contributorPersonSchema).
  const contributorAuthorRecord = article.contributorAuthor
    ? getContributor(article.contributorAuthor.slug)
    : undefined;
  const schemaAuthor: Record<string, unknown> = contributorAuthorRecord
    ? contributorPersonSchema(contributorAuthorRecord)
    : {
        "@type": "Organization",
        name: author ? author.name.replace(/TopWeightLoss/gi, ctx.brandTeam.replace(/\s+Team$/i, "")) : article.author || ctx.brandName,
        url: canonicalUrl(ctx, "/about"),
      };

  // Related articles: the three whose title, slug and description share the
  // most words with this one (category as a tie-break), so every article is
  // linked from its closest siblings rather than the same three every time.
  // A retired CMS record links to its final URL (hubLink); over-pick, then drop
  // any card that now points at this page or repeats another card's URL.
  const relatedSeen = new Set<string>([hubLink(ctx, `/articles/${slug}`)]);
  const relatedArticles = pickRelatedArticles(articles, article, 8)
    .filter((a) => {
      const href = hubLink(ctx, `/articles/${a.slug}`);
      if (relatedSeen.has(href)) return false;
      relatedSeen.add(href);
      return true;
    })
    .slice(0, 3);

  const formattedDate = new Date(latestUpdate(article.updatedAt)).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  );

  // Word count for schema
  const wordCount = article.sections.reduce(
    (sum, s) =>
      sum + s.body.replace(/<[^>]*>/g, "").split(/\s+/).length,
    0
  );

  // JSON-LD Article schema (enhanced)
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    // Only a real image: the un-hashed /opengraph-image path is not a served
    // route (Next hashes the file-convention URL), so pointing schema at it
    // emitted a 404 image on every article.
    image: [article.image ? `${ctx.origin}${article.image}` : DEFAULT_OG_IMAGE.url],
    datePublished: article.publishedAt,
    dateModified: latestUpdate(article.updatedAt),
    wordCount,
    articleSection: article.category,
    ...pageReviewSchema(`/${ctx.vertical}/articles/${slug}`),
    // Organization (research team) by default; an individual contributor author
    // (Person) when the article declares one. See schemaAuthor above.
    author: schemaAuthor,
    publisher: {
      "@type": "Organization",
      name: ctx.brandName,
      url: ctx.origin,
      logo: {
        "@type": "ImageObject",
        url: `${ctx.origin}/logo-mark.png`,
      },
    },
    // Every article's page entity is a MedicalWebPage (Oct 27, 2026: was
    // Science/Guide/Wellness only) with its audience, the condition the
    // vertical addresses, and reviewedBy / lastReviewed where the log has an
    // entry - the page entity Google expects those signals on.
    mainEntityOfPage: medicalWebPageFields(ctx.vertical, canonicalUrl(ctx, `/articles/${slug}`), `/${ctx.vertical}/articles/${slug}`),
    keywords: [
      "weight loss",
      "GLP-1",
      "semaglutide",
      "tirzepatide",
      article.category.toLowerCase(),
      ...article.sections.map((s) => s.heading),
    ],
  };

  // JSON-LD Breadcrumb
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: canonicalUrl(ctx, "/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Articles",
        item: canonicalUrl(ctx, "/articles"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: canonicalUrl(ctx, `/articles/${slug}`),
      },
    ],
  };

  // FAQ schema - ONLY from sections that are genuinely question-shaped (heading
  // ends with "?"). Marking narrative section headings as FAQ questions is
  // non-compliant structured data (risk of a Google structured-data flag, and no
  // upside since FAQ rich results are gated to authoritative health/gov sites),
  // so we emit FAQPage only when there are at least two real questions.
  const faqEntries = article.sections.filter((s) => s.heading.trim().endsWith("?"));
  const faqSchema =
    faqEntries.length >= 2
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqEntries.map((s) => ({
            "@type": "Question",
            name: s.heading,
            acceptedAnswer: {
              "@type": "Answer",
              text: s.body.replace(/<\/?[a-zA-Z][^>]*>/g, ""),
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="min-h-screen bg-gray-50">
        {/* Hero band */}
        <div
          className="relative w-full overflow-hidden"
          style={{ backgroundColor: readableHeroColor(article.heroColor) }}
        >
          {/* The vertical's hero image, in the same spot and at the same size as
              on the ranking page (desktop only; the wrapper is display:none
              below the sm breakpoint). Verticals without a hero image render
              nothing here, exactly like their ranking pages. Oct 17, 2026. */}
          <div className="relative z-10 mx-auto max-w-[1100px] px-4 pt-4 pb-5 sm:px-6 sm:py-10">
            {/* Nov 5, 2026: the image now sits at the right edge of the text
                container and only from xl (1280px), so it can never cover the
                title, intro or review line (it overlapped them at 640-1440px). */}
            {config.hero?.backgroundImageUrl && (
              <div className="pointer-events-none absolute right-6 top-1/2 hidden h-[280px] w-[380px] -translate-y-1/2 xl:block">
                <Image
                  src={config.hero.backgroundImageUrl}
                  alt={config.hero.imageAlt || ""}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1280px) 380px, 1px"
                  className="object-contain object-right"
                />
              </div>
            )}
            <Breadcrumbs
              items={[
                { label: "Home", href: hubLink(ctx, "/") },
                { label: "Articles", href: hubLink(ctx, "/articles") },
                { label: article.title },
              ]}
            />

            {/* Tight editorial masthead: eyebrow (category + read time) → H1 →
                short dek → low-weight byline/date. Spacing kept deliberately
                compact so the first mobile viewport reads like a publication,
                not a long SEO intro. */}
            <div className="mb-2 flex items-center gap-3">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${categoryColors[article.category] || "bg-gray-100 text-gray-600"}`}
              >
                {article.category}
              </span>
              <span className="flex items-center gap-1 text-[12px] text-gray-600">
                <Clock className="h-3 w-3" strokeWidth={1.5} />
                {article.readTime}
              </span>
            </div>

            {/* Mobile sizes chosen so a typical title wraps to two lines and
                the dek to three on a 390px viewport (Oct 18, 2026); desktop
                sizes unchanged. */}
            <h1 className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em] text-[#191919] sm:max-w-[640px] sm:text-[32px] sm:leading-tight sm:tracking-normal">
              {article.title}
            </h1>
            <p className="mt-2 max-w-[640px] text-[14px] leading-[1.45] text-gray-600 sm:text-[16px] sm:leading-[1.55]">
              {article.description}
            </p>
            {/* Individual contributor author byline ("Written by ..."). This is
                the article's writer, linked to the /contributors profile and
                emitted as the schema author (Person). Distinct from the default
                research-team Organization author and from the "With expert
                commentary by" quoted-expert line below. */}
            {article.contributorAuthor && (
              <p className="mt-2 text-[12px] text-gray-600">
                Written by{" "}
                <Link
                  href={`/contributors/${article.contributorAuthor.slug}`}
                  className="font-semibold text-gray-700 hover:text-[#0C4B75] hover:underline"
                >
                  {article.contributorAuthor.name}
                  {article.contributorAuthor.credentials && article.contributorAuthor.credentials.length > 0 && (
                    <span className="whitespace-nowrap">, {article.contributorAuthor.credentials.join(", ")}</span>
                  )}
                </Link>
              </p>
            )}
            <p className="mt-2 text-[12px] text-gray-600">Updated {formattedDate}</p>
            {/* When the article has its own contributor-author byline above, the
                review bar must not also print the default "Written by Treatments
                Hub Research Team" line (it would contradict the real author). Any
                logged medical reviewer still renders. */}
            <MedicalReviewBar path={`/${ctx.vertical}/articles/${slug}`} writerCredit={!article.contributorAuthor} className={`mt-3 max-w-[760px] ${config.hero?.backgroundImageUrl ? "xl:max-w-[640px]" : ""}`} />
            {/* Quoted expert contributor credit - a distinct byline line, never
                the author (Organization) and never a "Medically reviewed by"
                reviewer. Links to the contributor's /contributors profile. */}
            {article.expertCommentary && (
              <p
                className="mt-2 border-t border-gray-100 pt-2 text-[12px] leading-[1.45] text-gray-500"
                data-expert-commentary
              >
                With expert commentary by{" "}
                <Link
                  href={`/contributors/${article.expertCommentary.slug}`}
                  className="font-semibold text-gray-700 hover:text-[#0C4B75] hover:underline"
                >
                  {article.expertCommentary.name}
                  {article.expertCommentary.credentials && article.expertCommentary.credentials.length > 0 && (
                    <span className="whitespace-nowrap">, {article.expertCommentary.credentials.join(", ")}</span>
                  )}
                </Link>
              </p>
            )}
          </div>
        </div>

        {/* Article body */}
        <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6">
          <div>
          {/* Answer-first on "is-<brand>-legit" pages (Dec 3, 2026): the direct
              verdict (the opening section's short-answer box, lifted out of
              that section and rendered here, not duplicated) is the first
              content under the H1. The Reddit and Facebook community blocks
              now follow the opening section (see below). */}
          {liftedQa && (
            <div className="article-body mb-8 text-[16px] leading-[1.75] text-gray-800" dangerouslySetInnerHTML={{ __html: enhanceArticleHtml(liftedQa) }} />
          )}
          {/* Direct answer up top (featured-snippet target) - code-injected so
              it also covers articles whose body lives in the CMS blob. */}
          {ctx.vertical === "weight-loss" && ARTICLE_QUICK_ANSWERS[slug] && (
            <div className="article-body mb-8 text-[16px] leading-[1.75] text-gray-800">
              <div className="qa">
                <strong>The quick answer</strong>
                {ARTICLE_QUICK_ANSWERS[slug]}
                {/* Dated price stamp: answer engines prefer a figure with an
                    explicit "as of" date; the date is the price index's own
                    verification date, so it moves only when prices are re-checked. */}
                {/\$\d/.test(ARTICLE_QUICK_ANSWERS[slug]) && (
                  <span className="mt-2 block text-[13px] text-gray-500">
                    {QUICK_ANSWER_STAMPS[slug] ?? (
                      <>
                        Prices verified on each provider&rsquo;s site as of{" "}
                        {new Date(PRICE_INDEX_VERIFIED).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}.
                      </>
                    )}
                  </span>
                )}
              </div>
            </div>
          )}
          {legitData && legitProvider && (
            <LegitChecklist data={legitData} provider={legitProvider} linkPrefix={ctx.prefix} />
          )}
          {/* Key takeaways - 3-4 verified bullets, scannable and quotable
              (featured snippets / AI overviews lift lists like this whole). */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="mb-8 rounded-xl border border-[#0C4B75]/15 bg-[#F4F8FB] p-5 sm:p-6">
              <p className="mb-3 text-[12px] font-bold uppercase tracking-wider text-[#0C4B75]">Key takeaways</p>
              <ul className="space-y-2">
                {article.keyTakeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-gray-800">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {/* Provider top-picks cards: rendered after the full answer-first
              region - i.e. after BOTH the lifted short-answer box AND the Key
              Takeaways box - and before the TOC/body (operator request, Dec 4,
              2026, SEO-safe placement). The cards must never precede the
              answer-first content, so on pages that LEAD WITH a Key Takeaways
              box (no lifted short-answer, e.g. do-glp1-pens-need-refrigeration)
              they sit below it, not above. Exactly one block renders (see
              topPicksBlock); null on pages whose provider block is contextual
              (e.g. "is X legit" and "<provider>-cost"). */}
          {topPicksBlock && <div className="mb-8">{topPicksBlock}</div>}
          {/* Table of contents - anchor jump-links. Signals structure to Google
              (eligible for "jump to" sitelinks) and improves navigation on long
              articles. Rendered only when there are enough sections to warrant it. */}
          {article.sections.length >= 4 && (
            <nav aria-label="Table of contents" className="mb-8 rounded-xl border border-gray-200 bg-white p-5">
              <p className="mb-3 text-[12px] font-bold uppercase tracking-wider text-gray-400">
                In this article
              </p>
              <ol className="space-y-1.5">
                {article.sections.map((s, i) => (
                  <li key={i} className="flex gap-2 text-[14px] leading-snug">
                    <span className="shrink-0 font-semibold text-gray-400">{i + 1}.</span>
                    <a href={`#${slugifyHeading(s.heading)}`} className="text-[#0C4B75] hover:underline">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <article className="space-y-8">
            {article.sections.map((section, i) => (
              <div key={i}>
                <section id={slugifyHeading(section.heading)} className="flow-root">
                  <h2 className="mb-3 text-[20px] font-bold text-[#191919] scroll-mt-24">
                    {section.heading}
                  </h2>
                  {/* Article image (the same file as the grid card and the Article
                      schema) sits beside the first section's text rather than in
                      the masthead: floated right from sm, full width on phones.
                      The 1600px file keeps the page eligible for Discover. Nov 10, 2026. */}
                  {i === 0 && article.image && (
                    <figure className="mb-4 overflow-hidden rounded-xl border border-gray-200 bg-white sm:float-right sm:ml-6 sm:w-[44%] sm:max-w-[420px]">
                      <Image
                        src={article.image}
                        alt={article.imageAlt || article.title}
                        width={1600}
                        height={900}
                        sizes="(min-width: 640px) 420px, 100vw"
                        className="h-auto w-full object-cover"
                      />
                    </figure>
                  )}
                  {/* div (not p) so author HTML can include block elements -
                      lists, tables, callouts - styled via .article-body css */}
                  <div
                    className="article-body text-[16px] leading-[1.75] text-gray-800 [&_a]:text-[#0C4B75] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-[#093d61]"
                    dangerouslySetInnerHTML={{ __html: enhanceArticleHtml(i === 0 && openingQaMatch ? section.body.slice(openingQaMatch[0].length) : section.body) }}
                  />
                </section>

                {/* Sign-up funnel walkthrough carousel: the ordered screenshot
                    gallery renders right after its lead-in section, on this page
                    only. Price slides self-hide against the verified price. */}
                {funnelWalkthrough && funnelGallery && section.heading.toLowerCase() === funnelWalkthrough.afterHeading.toLowerCase() && (
                  <ProviderGallery
                    providerName={funnelWalkthrough.providerName}
                    gallery={funnelGallery}
                    pageUrl={canonicalUrl(ctx, `/articles/${slug}`)}
                  />
                )}

                {/* Tirzepatide guide: code-rendered price table (CTAs, review
                    links) right under the "cheapest" section. */}
                {/* The tirzepatide top-picks cards moved above the article body
                    (operator request, Dec 4, 2026; see topPicksBlock). The
                    price table stays here under the "cheapest" section. */}
                {isTirzGuide && i === 1 && (
                  <TirzepatidePriceTable providers={config.providers} linkPrefix={ctx.prefix} />
                )}

                {/* "A peek at the provider's own site" right after the opening
                    "What is <brand>?" section, before the legitimacy analysis. */}
                {legitData && legitProvider && i === 0 && <ProviderPeek data={legitData} provider={legitProvider} />}
                {/* Operator's channel video for this page: lite/facade player +
                    VideoObject JSON-LD, after the opening section. Renders only
                    when the article sets a videoId. */}
                {i === 0 && article.videoId && (
                  <YoutubeEmbed
                    videoId={article.videoId}
                    title={article.videoTitle ?? article.title}
                    description={article.videoDescription}
                    uploadDate={article.videoUploadDate}
                    className="my-8"
                  />
                )}
                {i === 0 && legitCommunityBlocks}
                {legitData && legitProvider && i === legitCaptureAfter && (
                  <PricingCapture data={legitData} provider={legitProvider} />
                )}
                {/* Text-link ways out to the provider's site between sections
                    (operator request, Nov 12, 2026): after the company-structure
                    section, after the price capture, and after pros and cons. */}
                {legitCtaProvider && i === 2 && (
                  <LegitInlineCta
                    provider={legitCtaProvider}
                    text={`Prefer to see ${legitCtaProvider.name} for yourself before reading on?`}
                    linkText={`Open ${legitCtaProvider.name}'s eligibility check`}
                  />
                )}
                {legitCtaProvider && i === legitCostAt && legitCostAt > 0 && (
                  <LegitInlineCta
                    provider={legitCtaProvider}
                    text="Prices and promotions move; the provider's checkout is the final word."
                    linkText={`Check ${legitCtaProvider.name}'s current price`}
                    position={2}
                  />
                )}
                {legitCtaProvider && i === article.sections.length - 2 && (
                  <LegitInlineCta
                    provider={legitCtaProvider}
                    text="If the pros outweigh the cons for you, the intake is the next step."
                    linkText={`Start ${legitCtaProvider.name}'s online intake`}
                    position={3}
                  />
                )}
                {legitData && legitProvider && i === article.sections.length - 1 && (
                  <LegitVerdictCta data={legitData} provider={legitProvider} linkPrefix={ctx.prefix} />
                )}

                {/* Tirzepatide guide: the verdict gets a CTA - the flat-monthly-rate
                    pick and the 12-month floor, both at their verified rates. */}
                {isTirzGuide && i === article.sections.length - 1 && tirzEmbody && (
                  <div className="my-8 rounded-xl border border-[#0C4B75]/15 bg-[#F4F8FB] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
                    <div>
                      <p className="text-[15px] font-bold text-[#191919]">Flat monthly rate: {tirzEmbody.name}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-gray-600">
                        {tirzNote("embody")?.replace("Tirzepatide ", "Compounded tirzepatide ")}, flat monthly rate (embody says you can pause or adjust at any time), free expedited delivery (no timeline guaranteed), partial refund if not approved (unused portion less services rendered).
                        {tirzWellmedr && tirzNote("wellmedr") && (
                          <>
                            {" "}Willing to commit a year?{" "}
                            <ProviderCta
                              href={tirzWellmedr.affiliateUrl}
                              providerName={tirzWellmedr.name}
                              providerSlug={tirzWellmedr.id}
                              position={2}
                              pageType="listing"
                              sourceFlow="main_comparison"
                              placement="inline"
                              className="font-semibold text-[#0C4B75] hover:underline"
                            >
                              {tirzWellmedr.name} at {PRICE_INDEX.find((r) => r.providerId === "wellmedr")?.tirzepatide?.price}/mo →
                            </ProviderCta>
                          </>
                        )}
                      </p>
                    </div>
                    <ProviderCta
                      href={tirzEmbody.affiliateUrl}
                      providerName={tirzEmbody.name}
                      providerSlug={tirzEmbody.id}
                      position={1}
                      pageType="listing"
                      sourceFlow="main_comparison"
                      placement="inline"
                      className="mt-4 inline-flex h-[46px] w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0C4B75] px-6 text-[14.5px] font-bold text-white transition-colors hover:bg-[#093d61] sm:mt-0 sm:w-auto"
                    >
                      Check availability at {tirzEmbody.name}
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                    </ProviderCta>
                  </div>
                )}

                {/* The provider top-picks cards (standard top-3, ro-cost top-2,
                    mid-guide top-3, per-vertical top-2/top-3, and the
                    alternatives partner block) were hoisted above the article
                    body on Dec 4, 2026 (operator request; see topPicksBlock),
                    so they no longer render between sections here. */}

                {/* Subject-provider social proof, high on the page: Reddit
                    carousel after the second section (or first, on very short
                    articles). Verified data only - providers without it simply
                    render nothing. */}
                {!isLegitArticle && i === Math.min(1, article.sections.length - 1) && subjectReddit && (
                  <div className="my-10">
                    <RedditThreadCarousel
                      providers={[subjectReddit]}
                      reviewHrefFor={(id) => hubLink(ctx, `/reviews/${id}`)}
                    />
                  </div>
                )}

                {/* Subject provider's own ranking card after its Reddit block
                    (operator request, Oct 31, 2026). No ordinal badge on these
                    single-provider cards (operator request, Nov 7, 2026); the
                    true rank still goes to click tracking. */}
                {subjectCardPlacement === "afterReddit" && subjectProvider && i === Math.min(1, article.sections.length - 1) && (
                  <TopProvidersBlock
                    config={config}
                    linkPrefix={ctx.prefix}
                    limit={1}
                    providerIds={[subjectProvider.id]}
                    keepRankingNumbers
                    hideRankNumbers
                    introMode="short"
                    title={`${subjectProvider.name} at a glance`}
                    subtitle="The same card, verified pricing and ratings as our full comparison."
                  />
                )}

                {/* Product carousel mid-article (weight-loss catalog, or the
                    HRT shelf) - after roughly the halfway section, never at
                    the bottom. */}
                {(ctx.vertical === "weight-loss" || isHrtArticle) &&
                  !hideCarouselForSubject &&
                  i === carouselAt && (
                    <div className="my-10">
                      <ProductCarousel
                        providers={config.providers}
                        vertical={isHrtArticle ? "hrt" : "weight-loss"}
                        onlyProviderIds={
                          restrictCarouselToSubject && subjectProvider
                            ? [subjectProvider.id]
                            : isTirzGuide
                              ? TIRZ_GUIDE_PROVIDER_IDS
                              : undefined
                        }
                        onlyMedication={
                          isHrtArticle || (restrictCarouselToSubject && subjectProvider) ? undefined : carouselMedication
                        }
                        limit={restrictCarouselToSubject && subjectProvider ? undefined : isTirzGuide ? undefined : 8}
                        title={
                          restrictCarouselToSubject && subjectProvider
                            ? isHrtArticle
                              ? `${subjectProvider.name} products & prices`
                              : `Shop ${subjectProvider.name}'s GLP-1 plans`
                            : isHrtArticle
                              ? "HRT products from top online providers"
                              : carouselTitle
                        }
                        subtitle={
                          restrictCarouselToSubject && subjectProvider
                            ? isHrtArticle
                              ? `${subjectProvider.name}'s HRT products with published prices and what each price includes.`
                              : `${subjectProvider.name}'s published plans - conditions shown under each price.`
                            : isHrtArticle
                              ? "Real HRT products and published prices from the online providers we rank."
                              : carouselSubtitle
                        }
                        withSchema
                        pageUrl={canonicalUrl(ctx, `/articles/${slug}`)}
                      />
                    </div>
                  )}

                {/* Subject provider's ranking card directly below its plans
                    carousel (operator request, Nov 1, 2026). Same render
                    condition as the carousel, so it never floats alone. */}
                {subjectCardPlacement === "afterCarousel" &&
                  subjectProvider &&
                  (ctx.vertical === "weight-loss" || isHrtArticle) &&
                  !hideCarouselForSubject &&
                  i === carouselAt && (
                    <TopProvidersBlock
                      config={config}
                      linkPrefix={ctx.prefix}
                      limit={1}
                      providerIds={[subjectProvider.id]}
                      keepRankingNumbers
                      hideRankNumbers
                      introMode="short"
                      title={`${subjectProvider.name} at a glance`}
                      subtitle="The same card, verified pricing and ratings as our full comparison."
                    />
                  )}

                {/* Editorial callout after 4th section - GLP-1 copy, so
                    weight-loss articles only (it was leaking onto every
                    vertical's articles before this gate). */}
                {ctx.vertical === "weight-loss" && !isTirzGuide && i === 3 && article.sections.length > 4 && (
                  <div className="my-10 overflow-hidden rounded-xl bg-transparent">
                    <div className="flex flex-col sm:flex-row">
                      <div className="flex-1 py-6 pr-6 sm:py-8 sm:pr-8">
                        <h3 className="mb-3 text-[18px] font-bold leading-tight text-[#0C4B75] sm:text-[20px]">
                          What To Know Before Starting GLP-1 Treatment
                        </h3>
                        <p className="mb-3 text-[16px] leading-[1.75] text-gray-800">
                          Before starting GLP-1 treatment, it&apos;s important to understand a few key things. These medications require a prescription from a licensed clinician and aren&apos;t suitable for everyone. Some people may experience side effects,{" "}
                          {slug === "is-altrx-legit"
                            ? "especially during the first weeks and after each dose increase."
                            : "especially during the first few weeks as the body adjusts."}
                        </p>
                        {NUTRITION_EATING_SLUGS.has(slug) ? (
                          <div className="mb-3">
                            <p className="mb-2 text-[16px] font-bold leading-[1.75] text-[#191919]">
                              Eating well during GLP-1 treatment
                            </p>
                            <p className="mb-2 text-[16px] leading-[1.75] text-gray-800">
                              These medicines reduce appetite, so it is easy to eat too little protein, fluid and key nutrients. Some of the weight lost is also lean mass, not only fat. These habits can help:
                            </p>
                            <ul className="mb-2 list-disc space-y-1 pl-6 text-[16px] leading-[1.7] text-gray-800">
                              <li>
                                <strong>Protein:</strong> include a source at every meal. Proposed targets during active weight loss are about 1.2 to 1.6 g per kg of body weight a day, but the right amount is individual. Ask your clinician first if you have kidney disease.
                              </li>
                              <li>
                                <strong>Nausea:</strong> choose small, frequent meals and avoid large or high-fat ones.
                              </li>
                              <li>
                                <strong>Constipation:</strong> drink enough fluid and increase fiber gradually.
                              </li>
                              <li>
                                <strong>Muscle:</strong> aim for strength training about three times a week, plus 150 minutes of moderate aerobic activity, if your clinician agrees.
                              </li>
                              <li>
                                <strong>Nutrients:</strong> ask whether you need checks or supplements for nutrients such as vitamin D, vitamin B12, iron and calcium.
                              </li>
                              <li>
                                <strong>Eating disorders:</strong> tell your clinician about any current or past eating disorder before starting.
                              </li>
                            </ul>
                            <p className="mb-2 text-[16px] leading-[1.75] text-gray-800">
                              A registered dietitian can adapt this to your health history, medicines and food preferences.
                            </p>
                            <p className="text-[13px] leading-[1.6] text-gray-500">
                              Source: 2025 joint advisory on nutrition and GLP-1 therapy from four US obesity, nutrition and lifestyle-medicine societies. The kidney-disease caution is the reviewer&apos;s addition.
                            </p>
                          </div>
                        ) : (
                          <p className="mb-3 text-[16px] leading-[1.75] text-gray-800">
                            GLP-1s also tend to work best when combined with basic lifestyle habits like balanced nutrition and regular physical activity.
                          </p>
                        )}
                        <p className="text-[16px] leading-[1.75] text-gray-800">
                          That&apos;s why choosing a provider that offers proper medical screening and ongoing follow-up support is essential for both safety and long-term success.
                        </p>
                      </div>
                      <div className="flex items-center justify-center sm:w-[260px] sm:shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/editorial-injection.webp" {...imgDims("/editorial-injection.webp")}
                          alt="Woman preparing GLP-1 weight loss injection"
                          className="h-[200px] w-full object-cover sm:h-full sm:rounded-r-xl"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Inline newsletter signup, once, after a mid-article section
                    (never above the H1/answer). Static form, no JS, no modal.
                    ESP pending: see newsletter-signup.tsx. Dec 3, 2026. */}
                {article.sections.length >= 4 && i === Math.min(2, article.sections.length - 2) && (
                  <NewsletterSignup id="newsletter-article" className="my-8" />
                )}

                {/* The inline "Top-Rated Providers" strip that sat here after
                    the 2nd section (three logo rows with taglines) was removed
                    Oct 8, 2026 at the operator's request. The TopProvidersBlock
                    and the end-of-article CTA remain. */}
              </div>
            ))}
          </article>

          {/* CTA box */}
          <div className="mt-12 rounded-xl border border-gray-200 bg-white p-6 text-center sm:p-8">
            <p className="text-[18px] font-bold text-[#191919]">
              {isTirzGuide ? "Compare tirzepatide providers side by side" : "Ready to compare weight loss providers?"}
            </p>
            <p className="mt-1 text-[14px] text-gray-500">
              {isTirzGuide
                ? "Every provider with a verified compounded tirzepatide price, ranked - pricing, plans, shipping and reviews."
                : "See how top providers stack up on pricing, medical support, and treatment options."}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href={hubLink(ctx, isTirzGuide ? "/tirzepatide" : "/")}
                className="inline-flex h-[44px] items-center justify-center rounded-lg bg-[#0C4B75] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#093d61]"
              >
                {isTirzGuide ? "Compare tirzepatide providers" : "Compare Providers"}
              </Link>
            </div>
          </div>

          {/* Eight sibling guides in this category (internal-link audit, Nov 4, 2026). */}
          <SiblingLinks
            className="mt-12"
            title={`More ${CATEGORY_LABEL[ctx.vertical] ?? ""} guides`.replace(/\s+/g, " ")}
            links={pickSiblings(articleSiblings(config, ctx), hubLink(ctx, `/articles/${slug}`), 8)}
          />

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-12">
              <h2 className="mb-5 text-[18px] font-bold text-[#191919]">
                Related Articles
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {relatedArticles.map((ra) => (
                  <Link
                    key={ra.slug}
                    href={hubLink(ctx, `/articles/${ra.slug}`)}
                    className="group rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md"
                  >
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold mb-2 ${categoryColors[ra.category] || "bg-gray-100 text-gray-600"}`}
                    >
                      {ra.category}
                    </span>
                    <p className="text-[14px] font-semibold leading-snug text-[#191919] group-hover:text-[#0C4B75] transition-colors">
                      {ra.title}
                    </p>
                    <p className="mt-1.5 text-[12px] text-gray-400 line-clamp-2">
                      {ra.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* ED guide cluster: every ED guide links the cost index and the
              core treatment guides, so each is reachable from all the others. */}
          {ctx.vertical === "ed" && (
            <GuideCluster
              currentSlug={`articles/${slug}`}
              prefix="/ed"
              guides={ED_GUIDES}
              heading="More erectile dysfunction (ED) guides"
              intro="The rest of our ED treatment guides, from the same research team and the same sourcing standard."
              className="mt-12"
            />
          )}

          {/* Prev / Next navigation */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {prevArticle ? (
              <Link
                href={hubLink(ctx, `/articles/${prevArticle.slug}`)}
                className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md"
              >
                <ArrowLeft className="mt-0.5 h-4 w-4 shrink-0 text-gray-400 group-hover:text-[#0C4B75] transition-colors" strokeWidth={2} />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Previous
                  </span>
                  <p className="mt-0.5 text-[14px] font-semibold leading-snug text-[#191919] group-hover:text-[#0C4B75] transition-colors">
                    {prevArticle.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextArticle && (
              <Link
                href={hubLink(ctx, `/articles/${nextArticle.slug}`)}
                className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md sm:text-right sm:flex-row-reverse"
              >
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-gray-400 group-hover:text-[#0C4B75] transition-colors" strokeWidth={2} />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Next
                  </span>
                  <p className="mt-0.5 text-[14px] font-semibold leading-snug text-[#191919] group-hover:text-[#0C4B75] transition-colors">
                    {nextArticle.title}
                  </p>
                </div>
              </Link>
            )}
          </div>

          {/* Contextual comparison hub (weight-loss): routes informational
              readers into the highest-intent comparison pages. Code-injected,
              so it also renders on articles whose bodies live in the CMS blob. */}
          {ctx.vertical === "weight-loss" && (
            <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
              <h2 className="mb-1 text-[17px] font-bold text-[#191919]">Compare providers head-to-head</h2>
              <p className="mb-4 text-[13.5px] text-gray-500">
                Real prices, real trade-offs - the comparisons readers use to decide.
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {[
                  { href: "/weight-loss/embody-vs-wellmedr", label: "embody vs welludr - $49 vs $35 (promotional price, read Nov 26, 2026)" },
                  { href: "/weight-loss/altrx-vs-embody", label: "altRx vs embody - $89 vs $49" },
                  { href: "/weight-loss/eden-vs-embody", label: "Eden vs embody - $129 vs $99 flat" },
                  { href: "/weight-loss/altrx-vs-eden", label: "altRx vs Eden - $149 vs $129" },
                  { href: "/weight-loss/embody-vs-altrx-vs-wellmedr", label: "The budget trio: embody vs altRx vs welludr" },
                ]
                  .filter((c) => !isTirzGuide || TIRZ_COMPARISON_HREFS.has(c.href))
                  .map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="flex min-w-0 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-[14px] font-semibold text-[#0C4B75] transition-colors hover:border-[#0C4B75]/30 hover:bg-[#0C4B75]/[0.02]"
                  >
                    <span className="truncate">{c.label}</span>
                    <ArrowRight className="ml-auto h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <MedicalDisclaimer vertical={ctx.vertical} className="mb-8" />

          <MedicalSources vertical={ctx.vertical} />

          </div>
        </div>
      </div>
    </>
  );
}
