import { RANKING_UPDATED_LABEL } from "../config";
import type {
  SiteConfig,
  Provider,
  ReviewData,
  BattleData,
  FaqItem,
  RankingPosition,
  ArticleData,
} from "../config";
import { HAIR_LOSS_ARTICLES_2026_10 } from "./hair-loss-articles-2026-10";
import { HL_PIPELINE_ARTICLE } from "./hair-loss-articles/new-hair-loss-treatments-pipeline";
import { HL_GLP1_HAIR_LOSS } from "./hair-loss-articles/glp1-hair-loss";
import { HL_ONLINE_TREATMENT_GUIDE } from "./hair-loss-articles/online-hair-loss-treatment-guide";
import {
  HAIR_LOSS_PROVIDERS_PORTED,
  HAIR_LOSS_REVIEWS_PORTED,
  HAIR_LOSS_BATTLES_PORTED,
  HAIR_LOSS_GUIDES_PORTED,
  HAIR_LOSS_FAQS_PORTED,
} from "./hair-loss-ported";

// ─────────────────────────────────────────────────────────────────────────────
// Hair-loss content
//
// Launch set for the hair-loss vertical: the two providers we monetize -
// Maximus and Happy Head - with truthful, general descriptions grounded in
// their public offering. It carries NO invented data:
//   • no Trustpilot rating/count (never fabricate ratings on a health site)
//   • no specific prices         (pricing text points to the provider's site)
//   • affiliateUrl / logo are filled with the real links & brand logos before
//     the vertical is added to PUBLISHED_VERTICALS.
// Oct 22, 2026: code-authoritative like the other ported verticals (a CMS blob
// is ignored); the tophairloss.io leftovers live in ./hair-loss-ported.ts.
// ─────────────────────────────────────────────────────────────────────────────

// Real brand wordmarks + affiliate links for the launch providers.
const MAXIMUS_LOGO = "/maximuslogo.webp";
const HAPPYHEAD_LOGO = "/logos/happyheadlogo.webp";
const MAXIMUS_URL = "https://track.revoffers.com/aff_c?offer_id=1347&aff_id=13399&url_id=10972";

// Real reviews from Maximus' claimed Trustpilot profile (4.4 across 1,050
// reviews) - operator-supplied screenshots, all 5-star "unprompted" reviews,
// transcribed verbatim (the last one trimmed for length only). Never invent
// or paraphrase entries here.
const MAXIMUS_TRUSTPILOT_REVIEWS = [
  {
    title: "Excellent customer service",
    text: "Excellent customer service. Whenever I have had an issue with shipping or a refund, the team has been responsive and eager to solve the problem. The products are also 100% as advertised. It is refreshing to deal with a company that makes customer satisfaction a priority.",
    name: "Ben V.",
    location: "US",
    rating: 5,
    date: "Aug 17, 2026",
  },
  {
    title: "Fast shipping and good customer service",
    text: "Shipping was fast for a year. Left for a few months and ended up waiting after my resubscription. Customer service was able to quickly resolve the issue when I sent an email in, with a real person responding on the weekend.",
    name: "Nathan B.",
    location: "US",
    rating: 5,
    date: "Aug 13, 2026",
  },
  {
    title: "Highly knowledgeable physician",
    text: "Highly knowledgeable physician who prescribed a protocol that works, great products, lots of treatment options not available elsewhere.",
    name: "David E.",
    location: "US",
    rating: 5,
    date: "Jul 26, 2026",
  },
  {
    title: "A very pleasant experience",
    text: "This has been a very pleasant experience with Maximus. They are attentive, professional, and fast!",
    name: "Floyd G.",
    location: "US",
    rating: 5,
    date: "Aug 10, 2026",
  },
  {
    title: "Super positive experience",
    text: "Super positive experience really great doctors very proactive experience super open with their background I get open conversations about doing this what it meant long-term short-term only great things to say.",
    name: "Joshua W.",
    location: "US",
    rating: 5,
    date: "Aug 22, 2026",
  },
];
const HAPPYHEAD_URL = "https://track.revoffers.com/aff_c?offer_id=1389&aff_id=12904";
const UPDATED = "2026-08-18";

const providers: Provider[] = [
  {
    id: "oak",
    name: "Oak",
    tagline: "Telehealth hair-loss treatment for men and women - oral minoxidil, finasteride and a compounded finasteride + minoxidil + tretinoin spray, with a free provider review",
    logo: "/logos/oak.webp",
    smallLogo: "/logos/oak.webp",
    highlights: [
      "Oral minoxidil 2.5mg and oral finasteride from $59/mo; plans from $59/mo",
      "Hair Solution Rx compounded spray (finasteride + minoxidil + tretinoin), plus options for women",
      "Free provider review and free shipping - only charged if a provider prescribes",
      "US-licensed providers and pharmacy; LegitScript certified",
    ],
    affiliateUrl: "https://track.revoffers.com/aff_c?offer_id=1724&aff_id=12904",
    ctaText: "Visit Site",
  },
  {
    id: "maximus",
    name: "Maximus",
    tagline: "Doctor-prescribed oral & topical hair-loss treatment for men - finasteride, minoxidil & dutasteride",
    logo: MAXIMUS_LOGO,
    smallLogo: MAXIMUS_LOGO,
    highlights: [
      "Oral finasteride, minoxidil & dutasteride options",
      "Compounded topical formula (dutasteride, minoxidil, tretinoin, fexofenadine)",
      "Board-certified doctor review; free, discreet delivery",
    ],
    affiliateUrl: MAXIMUS_URL,
    ctaText: "Visit Site",
    // Verified from Maximus' claimed Trustpilot profile (operator-supplied
    // screenshots, Aug 2026).
    trustpilotRating: "4.4",
    trustpilotReviewCount: "1,050",
    trustpilotReviews: MAXIMUS_TRUSTPILOT_REVIEWS,
  },
  {
    id: "happyhead",
    name: "Happy Head",
    tagline: "Dermatologist-founded, personalized prescription hair-loss formulas - topical & oral, for men & women",
    logo: HAPPYHEAD_LOGO,
    smallLogo: HAPPYHEAD_LOGO,
    highlights: [
      "Custom topical & oral prescription formulas",
      "Established actives: minoxidil & finasteride (FDA-approved for hair loss), plus dutasteride & spironolactone off-label",
      "Dermatologist-founded; free online consultation",
    ],
    affiliateUrl: HAPPYHEAD_URL,
    ctaText: "Visit Site",
    // Verified from Happy Head's claimed Trustpilot profile (operator-supplied
    // screenshots, Aug 2026) - transcribed verbatim, never invented.
    trustpilotRating: "4.5",
    trustpilotReviewCount: "1,803",
    trustpilotReviews: [
      {
        title: "Great Super Capsule ED!",
        text: "Love the Super capsule ED! I'm very satisfied with the results. My hair has become much more thicker and fuller plus it has improved my libido.",
        name: "Ron C.",
        location: "US",
        rating: 5,
        date: "Jul 10, 2026",
      },
      {
        title: "Issues resolved quickly",
        text: "The customer service person listen to my complaints and resolved the issues quickly and satisfactorily!",
        name: "Dennis",
        location: "US",
        rating: 5,
        date: "Aug 21, 2026",
      },
      {
        title: "Lenita was a great help",
        text: "Lenita was a great help and explained everything in detail. She sold me on the product. Can't wait to get the program started",
        name: "Everystuff Cajun Seasonings",
        location: "US",
        rating: 5,
        date: "Aug 19, 2026",
      },
    ],
  },
  {
    id: "petermd",
    name: "PeterMD",
    tagline: "Physician-prescribed finasteride and a 3-in-1 topical (minoxidil, finasteride, ketoconazole) for men's hair loss",
    logo: "/logo-petermd.svg",
    smallLogo: "/logo-petermd.svg",
    highlights: [
      "Finasteride 1mg from $60 per 30 tablets (reg $74)",
      "Follicure RX: minoxidil + finasteride + ketoconazole in one spray",
      "Physician-prescribed, discreet, delivered to your door",
    ],
    affiliateUrl: "https://track.revoffers.com/aff_c?offer_id=1344&aff_id=12904",
    ctaText: "Visit Site",
  },
  // Competitor brands (Hims, Keeps, Ro) - included only to power "X vs …"
  // comparisons. They are NOT part of our ranking (see providerOrder below).
  // Their review pages index like everyone else's (Aug 2026 operator policy:
  // impressions everywhere first) but stay honest about unverified data.
  {
    id: "hims",
    name: "Hims",
    tagline: "Prescription finasteride, minoxidil & more for men's hair loss - 100% online",
    logo: "/logos/hims.svg",
    smallLogo: "/logos/hims.svg",
    highlights: [
      "Prescription finasteride & minoxidil",
      "Recognizable mainstream men's telehealth brand",
      "Online consultation & discreet delivery",
    ],
    affiliateUrl: "https://www.hims.com/hair-loss",
    ctaText: "Visit Site",
  },
  {
    id: "keeps",
    name: "Keeps",
    tagline: "Men's hair-loss treatment online - generic finasteride, minoxidil & hair-care essentials",
    logo: "/logo-keeps.svg",
    smallLogo: "/logo-keeps.svg",
    highlights: [
      "Generic finasteride & minoxidil, prescribed online",
      "Budget-focused men's hair-loss specialist",
      "Hair-care add-ons like ketoconazole shampoo",
    ],
    affiliateUrl: "https://www.keeps.com",
    ctaText: "Visit Site",
  },
  {
    id: "ro",
    name: "ro",
    tagline: "Finasteride & minoxidil through a broad telehealth platform covering many areas of care",
    logo: "/logos/ro.svg",
    smallLogo: "/logos/ro-icon.svg",
    highlights: [
      "Prescription finasteride & topical minoxidil",
      "One platform spanning many health categories",
      "Online provider review & home delivery",
    ],
    affiliateUrl: "https://ro.co",
    ctaText: "Visit Site",
  },
];

// Honest placeholder for pricing - no invented numbers.
const PRICING_TBD =
  "Pricing varies by treatment and plan. Check the provider's site for current pricing.";

// Editorial ranking scores for this vertical (independent, disclosed via the
// ranking methodology). Maximus leads the launch set per our review.
const positions: RankingPosition[] = [
  { score: 9.5, starRating: 5, label: "Excellent", badge: "Editor's Choice" },
  { score: 9.4, starRating: 5, label: "Excellent" },
  { score: 9.2, starRating: 5, label: "Excellent" },
  { score: 9.0, starRating: 5, label: "Excellent" },
];

const reviews: ReviewData[] = [
  {
    slug: "oak",
    providerId: "oak",
    shortSummary:
      "Telehealth hair-loss treatment for men and women - oral minoxidil 2.5mg, oral finasteride, a compounded finasteride + minoxidil + tretinoin spray and minoxidil foam, with a free provider review and free shipping; you only pay if a provider prescribes.",
    reviewIntro:
      "Oak (Oak Longevity Holdings) is a telehealth brand that treats hair loss for both men and women, built around a free online intake, a licensed-provider review and medication shipped free from a US pharmacy. Its hair-loss lineup spans oral minoxidil 2.5mg, oral finasteride, a compounded \"Hair Solution Rx\" topical spray (finasteride, minoxidil and tretinoin) for men, a women's oral compound, and minoxidil foam. The model is low-risk to start: the provider review and shipping are free, and you are only charged if a provider prescribes. This review covers what Oak offers, how it works, and the safety points to know.",
    keyFeatures: [
      "Hair-loss treatment for men and women",
      "Oral minoxidil 2.5mg and oral finasteride from $59/mo; plans from $59/mo",
      "Compounded Hair Solution Rx spray: finasteride + minoxidil + tretinoin",
      "Free provider review and free shipping; only charged if prescribed",
      "US-licensed providers and pharmacy; LegitScript certified",
    ],
    pricingSummary:
      "Verified from Oak's own site (oaklovesyou.com, read December 17, 2026): plans start at $59/month. Individual treatments are priced from $59/month for oral minoxidil 2.5mg or oral finasteride, from $89/month for the men's Hair Solution Rx topical spray (finasteride + minoxidil + tretinoin), and from $98/month for the women's oral compound. The provider review and shipping are free, and you are only charged if a provider prescribes - the review is refunded if you are not approved. Confirm current pricing on Oak's site.",
    treatmentOptions: [
      "Oral minoxidil 2.5mg - from $59/mo",
      "Oral finasteride - from $59/mo",
      "Hair Solution Rx topical spray (finasteride + minoxidil + tretinoin, men) - from $89/mo",
      "Women's oral compound - from $98/mo",
      "Minoxidil foam (topical)",
    ],
    pros: [
      "Treats both men and women - fewer providers here do",
      "Free provider review and free shipping; only charged if a provider prescribes",
      "Published prices, with oral treatments and plans from $59/mo",
      "Oral and topical options, including a compounded multi-active spray",
      "US-licensed providers and pharmacy; LegitScript certified",
    ],
    cons: [
      "Oral minoxidil is used off-label for hair loss, and the multi-active spray is compounded (not FDA-approved as a combination) - the provider review matters",
      "Once past intro offers, prices run above the cheapest single-generic options",
      "Requires an online medical review, and ongoing use is needed to keep results",
      "The sign-up flow leans on add-ons and a countdown - stay focused on the hair plan",
    ],
    bestFor: [
      "Men or women who want a doctor-reviewed plan with oral and topical options in one place",
      "People who want to start without paying up front - the review is free and you are only charged if prescribed",
      "Anyone who wants a compounded multi-active topical (finasteride + minoxidil + tretinoin)",
    ],
    finalVerdict:
      "Oak is our top pick for 2026: it treats both men and women, its prices are published (plans and oral treatments from $59/mo), and the provider review and shipping are free, so you are only charged if a provider prescribes. The caveats are the usual ones for this category rather than anything specific to Oak: oral minoxidil is an off-label use for hair loss, and the Hair Solution Rx spray is a compounded combination that is not FDA-approved as a single product, so the licensed-provider review is doing real work. Confirm current pricing and eligibility on Oak's site.",
    trustBadges: ["LegitScript certified", "Free provider review", "US-licensed pharmacy"],
    howItWorks: [
      { timing: "Step 1", title: "Free online intake", detail: "Answer a few questions about your hair and health - no charge to start." },
      { timing: "Step 2", title: "Licensed provider review", detail: "A provider licensed in your state reviews your request, usually within hours, and the review is refunded if you are not approved." },
      { timing: "Step 3", title: "Free, tracked delivery", detail: "If prescribed, your medication ships free from a US-licensed pharmacy, with a care team reachable by call, text or email." },
    ],
    updatedAt: "2026-12-17",
    sections: [
      {
        heading: "What Oak offers for hair loss",
        body: `<p>Oak treats hair loss for <strong>both men and women</strong> and offers oral and topical routes:</p><ul><li><strong>Oral minoxidil 2.5mg</strong> - a low-dose daily tablet (from $59/mo).</li><li><strong>Oral finasteride</strong> - the DHT-blocking tablet for male-pattern hair loss (from $59/mo).</li><li><strong>Hair Solution Rx</strong> - a compounded topical spray combining <strong>finasteride, minoxidil and tretinoin</strong> in one bottle, marketed for men (from $89/mo). Tretinoin is added to help the skin absorb the minoxidil.</li><li><strong>A women's oral compound</strong> (from $98/mo) and <strong>minoxidil foam</strong>.</li></ul><p>Plans start at $59/month, the provider review and shipping are free, and you are only charged if a provider prescribes. Oak is part of a broader telehealth brand that also offers weight-loss and other treatments, but the above is its hair-loss range. For how these actives compare, see our guides to <a href="/hair-loss/articles/finasteride-vs-minoxidil">finasteride vs minoxidil</a> and <a href="/hair-loss/articles/oral-minoxidil-vs-topical-minoxidil">oral vs topical minoxidil</a>.</p>`,
      },
      {
        heading: "Is Oak's hair-loss treatment FDA-approved?",
        body: `<p>It depends on the specific product, and this is worth understanding before you start.</p><ul><li><strong>Finasteride</strong> (oral) is <strong>FDA-approved</strong> for male-pattern hair loss in men. It is not approved for women and must not be taken or handled by anyone who is or may become pregnant, because it can harm a developing male fetus.</li><li><strong>Topical minoxidil</strong> is <strong>FDA-approved</strong> (over the counter) for hair loss. <strong>Oral minoxidil</strong>, which Oak prescribes at 2.5mg, is a blood-pressure medicine used <strong>off-label</strong> for hair loss - common and supported by a growing evidence base, but a use the FDA has not formally approved, which is why a provider should confirm it is appropriate for you.</li><li>The <strong>Hair Solution Rx</strong> spray is a <strong>compounded</strong> combination of finasteride, minoxidil and tretinoin. Compounded formulas are not FDA-approved as a finished combination product, so the licensed-provider assessment is the safeguard.</li></ul><p>Our <a href="/hair-loss/articles/is-happyhead-legit">legitimacy checks</a> explain what a trustworthy online hair-loss provider looks like; Oak runs the standard legitimate flow - online intake, a US-licensed provider who can decline, and a US-licensed pharmacy - and is LegitScript certified.</p>`,
      },
      {
        heading: "Safety and who it's for",
        body: `<p>Oak suits men or women who want a doctor-reviewed plan with oral and topical options in one place, and who like that the review and shipping are free with no charge unless a provider prescribes. The safety points are the ones that apply to these medicines generally:</p><ul><li><strong>Finasteride</strong> can cause sexual side effects in a minority of men (reduced libido or erectile difficulty); these usually resolve on stopping. It is contraindicated in pregnancy (see above).</li><li><strong>Minoxidil</strong> often causes a temporary <a href="/hair-loss/articles/minoxidil-shedding-phase">shedding phase</a> when you start. Oral minoxidil can occasionally affect heart rate, blood pressure or cause fluid retention, so it needs provider oversight.</li><li>As with all hair-loss treatment, results take months and are maintained only while you keep using it.</li></ul><p>A licensed clinician decides whether any of these is appropriate for you - share your full medical history and medications at the intake. Compare Oak against every provider we track on our <a href="/hair-loss">hair-loss comparison</a>. This review is general information, not medical advice.</p>`,
      },
    ],
  },
  {
    slug: "maximus",
    providerId: "maximus",
    shortSummary:
      "Doctor-prescribed hair-loss treatment for men: oral finasteride, minoxidil and dutasteride plus a compounded topical formula, delivered to your door.",
    reviewIntro:
      "Maximus offers personalized, doctor-prescribed hair-loss treatment for men, spanning oral finasteride, oral minoxidil and oral dutasteride, as well as a compounded topical formula (dutasteride, minoxidil, tretinoin and fexofenadine). You complete a short medical questionnaire, a board-certified doctor reviews whether the protocol is appropriate, and approved medication ships free and discreetly. This review covers what Maximus offers, how it works, and who it fits.",
    keyFeatures: [
      "Oral finasteride, oral minoxidil and oral dutasteride options",
      "Compounded topical formula: dutasteride, minoxidil, tretinoin, fexofenadine",
      "Board-certified doctor reviews your medical questionnaire",
      "Free, discreet delivery to your door",
      "Focused on men's hair regrowth",
    ],
    pricingSummary:
      "Verified from Maximus' published pricing (August 2026), billed as a 90-day supply: Oral Minoxidil $24.99/mo (its most affordable option), Oral Finasteride $34.99/mo, Oral Dutasteride $34.99/mo, Minoxidil+ Gel $44.99/mo, Dutasteride+ Gel $54.99/mo, the Oral Minoxidil + Oral Dutasteride combination $59.99/mo, and the All-in-One Gel (dutasteride, minoxidil, tretinoin and fexofenadine) $64.99/mo - about $2 a day for its strongest protocols.",
    treatmentOptions: [
      "Oral minoxidil - $24.99/mo (90-day supply)",
      "Oral finasteride - $34.99/mo",
      "Oral dutasteride - $34.99/mo",
      "Minoxidil+ Gel - $44.99/mo · Dutasteride+ Gel - $54.99/mo",
      "Oral minoxidil + dutasteride combo - $59.99/mo",
      "All-in-One Gel (dutasteride, minoxidil, tretinoin, fexofenadine) - $64.99/mo",
    ],
    pros: [
      "Broad range of prescription options, including dutasteride",
      "Both oral and topical routes available",
      "Entry price of $24.99/mo (oral minoxidil) is genuinely accessible",
      "Board-certified doctor oversight",
      "Free, discreet shipping",
    ],
    cons: [
      "Plans are billed as a 90-day supply, not month-to-month",
      "Men-focused - not formulated for women",
      "Prescription treatments require a medical review",
      "Ongoing use is needed to maintain results",
    ],
    bestFor: [
      "Men who want prescription-strength options beyond finasteride and minoxidil",
      "Those open to oral dutasteride or a compounded topical",
      "People who prefer a fully online, doctor-reviewed process",
    ],
    finalVerdict:
      "Maximus is a strong pick for men who want a broader set of prescription hair-loss options - including dutasteride and a compounded topical - under board-certified doctor oversight, with verified pricing that runs from $24.99/mo for oral minoxidil to $64.99/mo for the All-in-One Gel (billed as a 90-day supply). Confirm current eligibility on their site.",
    trustBadges: ["Board-certified doctors", "Free discreet delivery"],
    updatedAt: UPDATED,
  },
  {
    slug: "happyhead",
    providerId: "happyhead",
    shortSummary:
      "Dermatologist-founded telehealth with personalized prescription hair-loss formulas: custom topical and oral options with proven actives, for men and women.",
    reviewIntro:
      "Happy Head is a dermatologist-founded telehealth service (based in Santa Monica, California) built around personalized prescription hair-loss formulas for men and women. Its customizable topical solutions and oral options combine established hair-loss actives - topical minoxidil and finasteride (FDA-approved for hair loss), plus dutasteride and spironolactone used off-label under medical supervision - and its topical serums go up to 8% minoxidil, above the 5% typical of over-the-counter products. A free online consultation is included, and prescription products are reviewed by Happy Head's dermatologists.",
    keyFeatures: [
      "Personalized topical and oral prescription formulas",
      "Established actives: minoxidil & finasteride (FDA-approved for hair loss), plus dutasteride & spironolactone off-label",
      "Topical minoxidil available up to 8% (vs 5% typical OTC)",
      "Formulas for both men and women",
      "Dermatologist-founded; free online consultation",
    ],
    pricingSummary:
      "Verified from Happy Head's published pricing (August 2026): the Custom Topical (dutasteride 0.3%, minoxidil 8%, retinoic acid 0.001%, hydrocortisone 1%) is $49/month on the current first-order promotion (regularly $89), the 3-in-1 Daily SuperCapsule (dutasteride 0.5mg, minoxidil 1.25mg, vitamin D3) is also $49 (regularly $89), and the Dual Action Bundle combining both is $98 (regularly $178). Subscribing saves 20%, and the company advertises a 6-month growth guarantee - check its terms on their site.",
    treatmentOptions: [
      "Custom Topical (dutasteride 0.3% / minoxidil 8% / retinoic acid / hydrocortisone) - $49 promo, reg $89",
      "3-in-1 Daily SuperCapsule (dutasteride 0.5mg, minoxidil 1.25mg, vitamin D3) - $49 promo, reg $89",
      "Dual Action Bundle (topical + oral) - $98 promo, reg $178",
      "Formulas tailored for men and women; actives adjustable after review",
    ],
    pros: [
      "Highly personalized formulas",
      "$49 first-order pricing on both flagship products (regularly $89)",
      "Options for both men and women",
      "Higher-strength topical minoxidil available (8%)",
      "Dermatologist-founded, with a free online consultation",
    ],
    cons: [
      "The $49 price is promotional - the regular rate is $89/month",
      "Custom prescription formulas can cost more than generics",
      "Prescription requires a medical review",
      "Continued use is needed to maintain results",
    ],
    bestFor: [
      "People who want a tailored topical or oral formula",
      "Women seeking dermatologist-directed options",
      "Anyone wanting higher-strength topical minoxidil under medical guidance",
    ],
    finalVerdict:
      "Happy Head suits people who want a personalized, dermatologist-directed plan - with strong topical options, formulas for both men and women, verified $49 first-order pricing on its flagship topical and SuperCapsule (regularly $89). Confirm current eligibility and the growth-guarantee terms on their site.",
    trustBadges: ["Dermatologist-founded", "Personalized formulas"],
    updatedAt: UPDATED,
  },
  {
    slug: "petermd",
    providerId: "petermd",
    shortSummary:
      "Physician-prescribed men's hair-loss treatment: finasteride 1mg from $60 per 30 tablets and Follicure RX, a 3-in-1 topical with minoxidil and finasteride.",
    reviewIntro:
      "PeterMD is a men's telehealth clinic whose hair-loss line centers on two things: oral finasteride 1mg, and Follicure RX - a prescription topical spray that combines minoxidil, finasteride and ketoconazole in one daily formula. Treatment is physician-prescribed, shipped discreetly to your door, and priced openly: finasteride from $60 per 30 tablets (regularly $74) and the Follicure RX spray at $70 per 50mL bottle (regularly $80). This review covers the lineup, the verified prices and who it fits.",
    keyFeatures: [
      "Oral finasteride 1mg, physician-prescribed",
      "Follicure RX: minoxidil + finasteride + ketoconazole in one topical spray",
      "Published pricing with regular rates shown",
      "Discreet delivery to your door",
    ],
    pricingSummary:
      "Verified from PeterMD's published pricing (August 2026): finasteride 1mg is $60 for 30 tablets (regularly $74) or $90 for 60 tablets (regularly $110) - about $45/month at the 60-count rate, taken one a day. The ReGenX Bundle is $130 (regularly $160; confirm current bundle contents on their site). The Follicure RX topical spray (minoxidil, finasteride, ketoconazole) is $70 per 50mL bottle (regularly $80), or $140 for two (regularly $160).",
    treatmentOptions: [
      "Finasteride 1mg, 30 tablets - $60 (reg $74)",
      "Finasteride 1mg, 60 tablets - $90 (reg $110), about $45/month",
      "ReGenX Bundle - $130 (reg $160)",
      "Follicure RX 3-in-1 topical spray - $70/50mL (reg $80), 2 for $140 (reg $160)",
    ],
    pros: [
      "The only topical in our ranking that adds ketoconazole to minoxidil + finasteride",
      "Clear published pricing with regular rates shown",
      "60-count finasteride works out to about $45/month",
      "Physician-prescribed with discreet delivery",
    ],
    cons: [
      "Third-party review footprint is still small and early - too thin to weigh either way",
      "Men-focused - not formulated for women",
      "Narrower treatment menu than Maximus (no dutasteride or oral minoxidil published)",
      "Prices shown are current promotions - regular rates are higher and shown alongside",
    ],
    bestFor: [
      "Men who want straightforward finasteride at a published price",
      "Those interested in a ketoconazole-containing 3-in-1 topical",
      "People who prefer a simple two-product lineup over a big menu",
    ],
    finalVerdict:
      "PeterMD earns its place with a focused lineup and honest sticker prices: finasteride from $60/30 tablets and the 3-in-1 Follicure RX spray at $70 - the only topical here that includes ketoconazole. Men wanting a broader prescription menu (dutasteride, oral minoxidil) should compare Maximus; those wanting personalized formulas or options for women should look at Happy Head. Confirm current pricing and eligibility on PeterMD's site.",
    trustBadges: ["Physician-prescribed", "Published pricing", "Discreet delivery"],
    updatedAt: "2026-08-24",
  },
  {
    slug: "hims",
    providerId: "hims",
    shortSummary:
      "A well-known men's telehealth brand offering prescription finasteride, minoxidil and other hair-loss treatments online.",
    reviewIntro:
      "Hims is one of the most recognizable men's telehealth brands, offering prescription finasteride and minoxidil (alongside a broad range of other men's-health products) after an online provider review, delivered discreetly. This review outlines what it offers and how it compares to more treatment-focused providers.",
    keyFeatures: [
      "Prescription finasteride and minoxidil",
      "Online consultation with a licensed provider",
      "Discreet, recurring home delivery",
      "Broad men's-health product range",
    ],
    pricingSummary: PRICING_TBD,
    treatmentOptions: [
      "Oral finasteride",
      "Topical minoxidil",
      "Combination and other hair products",
    ],
    pros: [
      "Recognizable, widely used brand",
      "Simple, fully online process",
      "Broad product range beyond hair loss",
    ],
    cons: [
      "A more standard treatment set than compounding-focused providers",
      "Less personalization than custom-formula services",
      "Men's-focused",
    ],
    bestFor: [
      "Men who want a simple, mainstream online option",
      "Those comparing well-known telehealth brands",
    ],
    finalVerdict:
      "Hims is a solid, recognizable mainstream option for men starting finasteride or minoxidil online. If you want broader prescription options or a personalized formula, it's worth comparing against our top-ranked providers. Confirm current pricing on their site.",
    trustBadges: ["Licensed US providers", "Discreet shipping"],
    updatedAt: UPDATED,
  },
  {
    slug: "keeps",
    providerId: "keeps",
    shortSummary:
      "A men's hair-loss specialist known for affordable generic finasteride and minoxidil, prescribed online with recurring delivery.",
    reviewIntro:
      "Keeps built its name on making the two proven hair-loss basics - generic finasteride and minoxidil - simple and affordable for men, with an online provider review and subscription delivery. This review covers what it offers and how it compares to providers with a broader or more personalized treatment set.",
    keyFeatures: [
      "Generic finasteride and minoxidil, prescribed online",
      "Hair-loss-focused men's brand",
      "Hair-care products like ketoconazole shampoo",
      "Recurring subscription delivery",
    ],
    pricingSummary: PRICING_TBD,
    treatmentOptions: [
      "Oral finasteride",
      "Topical minoxidil",
      "Hair-care shampoos and thickening products",
    ],
    pros: [
      "Affordable, generics-first positioning",
      "Focused specifically on men's hair loss",
      "Simple online process with recurring delivery",
    ],
    cons: [
      "Centers on the standard finasteride/minoxidil toolkit",
      "No personalized compounded formulas",
      "Men's-focused",
    ],
    bestFor: [
      "Men who want the proven basics at a budget price",
      "Those comfortable with generic medication",
    ],
    finalVerdict:
      "Keeps is a sensible budget route to the two proven basics - generic finasteride and minoxidil. If you want a wider prescription toolkit (like dutasteride or oral minoxidil) or a custom-compounded formula, compare it against our top-ranked providers. Confirm current pricing on their site.",
    trustBadges: ["Licensed US providers", "Discreet shipping"],
    updatedAt: UPDATED,
  },
  {
    slug: "ro",
    providerId: "ro",
    shortSummary:
      "A large telehealth platform offering prescription finasteride and minoxidil for hair loss alongside care across many other categories.",
    reviewIntro:
      "Ro is one of the largest telehealth platforms in the US, covering everything from weight loss to fertility - with men's hair loss served through prescription finasteride and topical minoxidil after an online provider review. This review covers its hair-loss offering and how it compares to dedicated hair-loss specialists.",
    keyFeatures: [
      "Prescription finasteride and topical minoxidil",
      "One account across many health categories",
      "Online provider review and home delivery",
      "Established, well-funded telehealth platform",
    ],
    pricingSummary: PRICING_TBD,
    treatmentOptions: [
      "Oral finasteride",
      "Topical minoxidil",
      "Other men's-health treatments on the same platform",
    ],
    pros: [
      "Broad platform if you want more than hair care",
      "Established brand with a large clinical network",
      "Simple, fully online process",
    ],
    cons: [
      "Hair loss is one category among many, not a specialty",
      "Standard treatment set rather than custom formulas",
      "Less hair-specific guidance than dedicated providers",
    ],
    bestFor: [
      "Men already using Ro for other care",
      "Those who value one platform for multiple needs",
    ],
    finalVerdict:
      "Ro is a credible generalist: the proven basics from a large, established platform - convenient if you want several kinds of care in one place. For hair loss specifically, dedicated providers offer deeper toolkits and personalization worth comparing. Confirm current pricing on their site.",
    trustBadges: ["Licensed US providers", "Discreet shipping"],
    updatedAt: UPDATED,
  },
];

const battles: BattleData[] = [
  {
    slug: "maximus-vs-happy-head",
    provider1Id: "maximus",
    provider2Id: "happyhead",
    title: "Maximus vs Happy Head: Which Hair-Loss Provider Is Right for You?",
    subtitle: "Two personalized prescription hair-loss services, compared",
    description:
      "Compare Maximus and Happy Head for online hair-loss treatment - treatment options, who each serves, and which fits you best.",
    intro:
      "Maximus and Happy Head both offer personalized, doctor-directed hair-loss treatment online, with oral and topical prescription options. Maximus is men-focused and leans into prescription breadth (including oral dutasteride and a compounded topical), while Happy Head is dermatologist-founded and serves both men and women with highly customizable formulas. Here's how they compare.",
    verdict:
      "Both are strong, doctor-directed options. Maximus is our top pick for men who want the broadest prescription toolkit under board-certified oversight, while Happy Head is the better fit for women or anyone who wants a highly personalized topical formula. Confirm current pricing and eligibility on each provider's site.",
    verdictWinnerPoints: [
      "Broad prescription options, including oral dutasteride",
      "Compounded topical plus multiple oral routes",
      "Board-certified doctor oversight",
    ],
    verdictLoserPoints: [
      "Dermatologist-founded, serves men and women",
      "Highly customizable topical and oral formulas",
      "Higher-strength topical minoxidil available",
    ],
    winnerId: "maximus",
    categories: [
      {
        name: "Who it serves",
        winner: "provider2",
        explanation:
          "Happy Head formulates for both men and women, while Maximus is focused on men.",
        supportingPoints: [
          "Happy Head offers formulas for women, including options like spironolactone",
          "Maximus concentrates on men's hair regrowth",
        ],
      },
      {
        name: "Treatment breadth",
        winner: "provider1",
        explanation:
          "Maximus offers a wide prescription toolkit - oral finasteride, minoxidil and dutasteride plus a compounded topical.",
        supportingPoints: [
          "Oral dutasteride available alongside finasteride and minoxidil",
          "Compounded topical combining several actives",
        ],
      },
      {
        name: "Personalization",
        winner: "provider2",
        explanation:
          "Happy Head is built around customizable formulas you can tailor by adding or removing actives.",
        supportingPoints: [
          "Add or remove active ingredients to personalize",
          "Topical minoxidil available up to 8%",
        ],
      },
    ],
    features: [
      { feature: "Oral finasteride", provider1Value: "Available", provider2Value: "Available", highlight: "both" },
      { feature: "Oral dutasteride", provider1Value: "Available", provider2Value: "Available", highlight: "both" },
      { feature: "Topical formula", provider1Value: "Compounded topical", provider2Value: "Custom topical (up to 8% minoxidil)", highlight: "none" },
      { feature: "For women", provider1Value: "No", provider2Value: "Yes", highlight: "provider2" },
      { feature: "Pricing", provider1Value: "From $24.99/mo (90-day supply)", provider2Value: "$49 first order (reg $89)", highlight: "both" },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: "hims-vs-maximus",
    provider1Id: "maximus",
    provider2Id: "hims",
    title: "Hims vs Maximus: Which Is Better for Hair Loss?",
    subtitle: "A mainstream men's brand vs a broader prescription toolkit",
    description:
      "Compare Hims and Maximus for men's hair loss - treatment options, personalization, and which is the better fit.",
    intro:
      "Hims is one of the best-known men's telehealth brands, while Maximus offers a broader prescription toolkit for hair loss - including oral dutasteride and a compounded topical. Both prescribe online after a provider review; here's how they compare so you can pick the one that fits you.",
    verdict:
      "Both are legitimate online options. Maximus is our pick for men who want the widest prescription toolkit and physician-guided options beyond the basics, while Hims is a fine mainstream choice if brand familiarity matters most. Confirm current pricing on each provider's site.",
    verdictWinnerPoints: [
      "Broader options - oral finasteride, minoxidil and dutasteride",
      "Compounded topical formula",
      "Board-certified doctor oversight",
    ],
    verdictLoserPoints: [
      "Recognizable, mainstream brand",
      "Broad men's-health product range",
      "Simple, familiar online experience",
    ],
    winnerId: "maximus",
    categories: [
      {
        name: "Treatment breadth",
        winner: "provider1",
        explanation:
          "Maximus offers a wider prescription set - including oral dutasteride and a compounded topical - while Hims focuses on the standard finasteride and minoxidil.",
        supportingPoints: [
          "Oral dutasteride available at Maximus",
          "Compounded topical combining several actives",
        ],
      },
      {
        name: "Brand recognition",
        winner: "provider2",
        explanation:
          "Hims is one of the most recognizable men's telehealth brands, with a broad product range beyond hair loss.",
        supportingPoints: [
          "Widely known mainstream brand",
          "Products beyond hair loss",
        ],
      },
      {
        name: "Medical oversight",
        winner: "tie",
        explanation:
          "Both prescribe only after a licensed-provider review, dispensed through licensed pharmacies.",
        supportingPoints: [
          "Provider review at both",
          "Licensed US pharmacies",
        ],
      },
    ],
    features: [
      { feature: "Oral finasteride", provider1Value: "Available", provider2Value: "Available", highlight: "both" },
      { feature: "Dutasteride option", provider1Value: "Yes", provider2Value: "See site", highlight: "provider1" },
      { feature: "Compounded topical", provider1Value: "Yes", provider2Value: "See site", highlight: "provider1" },
      { feature: "Pricing", provider1Value: "From $24.99/mo (90-day supply)", provider2Value: "See site", highlight: "provider1" },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: "hims-vs-happy-head",
    provider1Id: "happyhead",
    provider2Id: "hims",
    title: "Hims vs Happy Head: Which Is Better for Hair Loss?",
    subtitle: "A mainstream brand vs dermatologist-founded, personalized formulas",
    description:
      "Compare Hims and Happy Head for hair loss - personalization, who they serve, and which is the better fit.",
    intro:
      "Hims is a recognizable mainstream men's brand, while Happy Head is dermatologist-founded and builds personalized prescription formulas for both men and women. Both prescribe online after a provider review; here's how they compare.",
    verdict:
      "Both are legitimate online options. Happy Head is our pick for anyone who wants a personalized, dermatologist-directed formula - or who needs options for women - while Hims is a simple, familiar mainstream choice for men. Confirm current pricing on each provider's site.",
    verdictWinnerPoints: [
      "Dermatologist-founded, personalized formulas",
      "Serves both men and women",
      "Higher-strength topical minoxidil available",
    ],
    verdictLoserPoints: [
      "Recognizable, mainstream brand",
      "Simple, familiar online experience",
      "Broad men's-health product range",
    ],
    winnerId: "happyhead",
    categories: [
      {
        name: "Personalization",
        winner: "provider1",
        explanation:
          "Happy Head builds customizable formulas you can tailor by adding or removing actives, while Hims offers a more standard set.",
        supportingPoints: [
          "Custom topical and oral formulas",
          "Add or remove active ingredients",
        ],
      },
      {
        name: "Who it serves",
        winner: "provider1",
        explanation:
          "Happy Head formulates for both men and women, while Hims focuses on men (its sister brand serves women separately).",
        supportingPoints: [
          "Happy Head offers formulas for women",
          "Hims is men-focused",
        ],
      },
      {
        name: "Brand recognition",
        winner: "provider2",
        explanation:
          "Hims is one of the most recognizable telehealth brands, with a broad product range.",
        supportingPoints: [
          "Widely known brand",
          "Broad men's-health range",
        ],
      },
    ],
    features: [
      { feature: "Personalized formulas", provider1Value: "Yes", provider2Value: "Standard set", highlight: "provider1" },
      { feature: "For women", provider1Value: "Yes", provider2Value: "No", highlight: "provider1" },
      { feature: "Higher-strength topical", provider1Value: "Up to 8% minoxidil", provider2Value: "See site", highlight: "provider1" },
      { feature: "Pricing", provider1Value: "$49 first order (reg $89)", provider2Value: "See site", highlight: "provider1" },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: "keeps-vs-maximus",
    provider1Id: "maximus",
    provider2Id: "keeps",
    title: "Keeps vs Maximus: Which Hair Loss Treatment Is Better?",
    subtitle: "Budget generics vs a broader physician-guided toolkit",
    description:
      "Compare Keeps and Maximus for men's hair loss - treatment options, pricing approach, and which provider fits your situation better.",
    intro:
      "Keeps and Maximus sit at two ends of the online hair-loss spectrum. Keeps built its reputation on making generic finasteride and minoxidil cheap and simple; Maximus offers a wider prescription toolkit - including oral dutasteride and a compounded topical - with physician oversight. Both are legitimate; here's how to choose between them.",
    verdict:
      "Maximus is our pick for men who want options beyond the basics - dutasteride, oral minoxidil and a compounded topical give you somewhere to go if first-line treatment underdelivers. Keeps is a fair budget choice if you only want generic finasteride or minoxidil and price is the deciding factor. Confirm current pricing on each provider's site.",
    verdictWinnerPoints: [
      "Wider prescription toolkit - finasteride, dutasteride & minoxidil",
      "Compounded topical combining several actives",
      "Board-certified doctor review and follow-up",
    ],
    verdictLoserPoints: [
      "Generics-first, budget-friendly positioning",
      "Simple, focused men's hair-loss offering",
      "Hair-care add-ons like ketoconazole shampoo",
    ],
    winnerId: "maximus",
    categories: [
      {
        name: "Treatment breadth",
        winner: "provider1",
        explanation:
          "Maximus prescribes a wider set - oral finasteride, dutasteride and minoxidil plus a compounded topical - while Keeps centers on generic finasteride and topical minoxidil.",
        supportingPoints: [
          "Dutasteride and oral minoxidil available at Maximus",
          "Compounded topical with several actives",
        ],
      },
      {
        name: "Price positioning",
        winner: "provider2",
        explanation:
          "Keeps has built its brand on affordable generics, and for men who only want basic finasteride or minoxidil it's typically one of the most budget-friendly routes online.",
        supportingPoints: [
          "Generics-first product line",
          "Simple subscription model",
        ],
      },
      {
        name: "Medical oversight",
        winner: "tie",
        explanation:
          "Both prescribe only after review by a licensed clinician, with medication dispensed through licensed US pharmacies.",
        supportingPoints: [
          "Licensed-provider review at both",
          "Ongoing online support at both",
        ],
      },
    ],
    features: [
      { feature: "Oral finasteride", provider1Value: "Available", provider2Value: "Available", highlight: "both" },
      { feature: "Dutasteride option", provider1Value: "Yes", provider2Value: "See site", highlight: "provider1" },
      { feature: "Oral minoxidil", provider1Value: "Yes", provider2Value: "See site", highlight: "provider1" },
      { feature: "Pricing", provider1Value: "From $24.99/mo (90-day supply)", provider2Value: "See site", highlight: "provider1" },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: "keeps-vs-happy-head",
    provider1Id: "happyhead",
    provider2Id: "keeps",
    title: "Keeps vs Happy Head: Custom Formulas or Budget Basics?",
    subtitle: "Personalized dermatologist-designed treatment vs affordable generics",
    description:
      "Compare Keeps and Happy Head for hair loss - custom compounded formulas vs budget generics, who each serves, and which is right for you.",
    intro:
      "Keeps and Happy Head answer different questions. Keeps asks: how cheaply and simply can men get the proven basics? Happy Head asks: what's the strongest personalized formula a dermatologist can design for your specific hair? One is budget generics, the other custom compounding - for men and women. Here's how they compare.",
    verdict:
      "Happy Head is our pick for anyone who wants treatment tailored to them - custom-compounded topicals combining multiple actives, designed by dermatologists, for both men and women. Keeps remains a reasonable budget route for men happy with standard generic finasteride or minoxidil. Confirm current pricing on each provider's site.",
    verdictWinnerPoints: [
      "Custom compounded formulas with multiple actives",
      "Dermatologist-founded, serves men and women",
      "Higher-strength topical options (up to 8% minoxidil)",
    ],
    verdictLoserPoints: [
      "Budget-friendly generic basics",
      "Simple, focused subscription",
      "Hair-care add-ons like shampoo",
    ],
    winnerId: "happyhead",
    categories: [
      {
        name: "Personalization",
        winner: "provider1",
        explanation:
          "Happy Head compounds custom topical formulas - combining actives like finasteride, minoxidil and more at prescription strengths - while Keeps offers the standard generic set.",
        supportingPoints: [
          "Formulas tailored by dermatologists",
          "Multiple actives in one topical",
        ],
      },
      {
        name: "Who it serves",
        winner: "provider1",
        explanation:
          "Happy Head formulates for both men and women, including options like spironolactone for women; Keeps is a men's brand.",
        supportingPoints: [
          "Men's and women's formulations",
          "Women-specific actives available",
        ],
      },
      {
        name: "Budget basics",
        winner: "provider2",
        explanation:
          "If all you want is generic finasteride or minoxidil at a low price, Keeps' generics-first model is hard to argue with.",
        supportingPoints: [
          "Generics-first pricing approach",
          "No-frills subscription",
        ],
      },
    ],
    features: [
      { feature: "Personalized formulas", provider1Value: "Yes", provider2Value: "Standard set", highlight: "provider1" },
      { feature: "For women", provider1Value: "Yes", provider2Value: "No", highlight: "provider1" },
      { feature: "Higher-strength topical", provider1Value: "Up to 8% minoxidil", provider2Value: "See site", highlight: "provider1" },
      { feature: "Pricing", provider1Value: "$49 first order (reg $89)", provider2Value: "See site", highlight: "provider1" },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: "ro-vs-maximus",
    provider1Id: "maximus",
    provider2Id: "ro",
    title: "Ro vs Maximus for Hair Loss: Generalist or Specialist?",
    subtitle: "A broad telehealth platform vs a dedicated hair-loss toolkit",
    description:
      "Compare Ro and Maximus for men's hair loss - a large multi-category telehealth platform vs a specialist with a deeper prescription toolkit.",
    intro:
      "Ro is one of the biggest names in telehealth, treating everything from weight loss to fertility - with hair loss served through prescription finasteride and minoxidil. Maximus comes at it as a specialist, with a deeper hair-specific toolkit including dutasteride, oral minoxidil and a compounded topical. Here's how the generalist and the specialist compare.",
    verdict:
      "For hair loss specifically, Maximus is our pick: the wider prescription toolkit gives you meaningful next steps if the basics underdeliver, with physician oversight throughout. Ro makes sense if you're already on its platform for other care and want everything under one roof. Confirm current pricing on each provider's site.",
    verdictWinnerPoints: [
      "Hair-specific toolkit - finasteride, dutasteride, oral minoxidil",
      "Compounded topical formula",
      "Board-certified doctor review and follow-up",
    ],
    verdictLoserPoints: [
      "One platform for many kinds of care",
      "Large, established clinical network",
      "Simple, familiar online experience",
    ],
    winnerId: "maximus",
    categories: [
      {
        name: "Treatment breadth for hair",
        winner: "provider1",
        explanation:
          "Maximus offers a deeper hair-loss set - dutasteride, oral minoxidil and a compounded topical beyond standard finasteride - while Ro's hair offering centers on the proven basics.",
        supportingPoints: [
          "Dutasteride and oral minoxidil at Maximus",
          "Compounded multi-active topical",
        ],
      },
      {
        name: "Beyond hair loss",
        winner: "provider2",
        explanation:
          "Ro spans many health categories, so one account can cover multiple needs - convenient if hair is just one thing on your list.",
        supportingPoints: [
          "Weight loss, men's health and more on one platform",
          "Established multi-category brand",
        ],
      },
      {
        name: "Medical oversight",
        winner: "tie",
        explanation:
          "Both prescribe only after a licensed clinician reviews your intake, with medication from licensed US pharmacies.",
        supportingPoints: [
          "Licensed-provider review at both",
          "Ongoing online follow-up at both",
        ],
      },
    ],
    features: [
      { feature: "Oral finasteride", provider1Value: "Available", provider2Value: "Available", highlight: "both" },
      { feature: "Dutasteride option", provider1Value: "Yes", provider2Value: "See site", highlight: "provider1" },
      { feature: "Multi-category platform", provider1Value: "Hair-focused", provider2Value: "Yes", highlight: "provider2" },
      { feature: "Pricing", provider1Value: "From $24.99/mo (90-day supply)", provider2Value: "See site", highlight: "provider1" },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: "ro-vs-happy-head",
    provider1Id: "happyhead",
    provider2Id: "ro",
    title: "Ro vs Happy Head: Which Is Better for Hair Loss?",
    subtitle: "A multi-category telehealth giant vs custom compounded formulas",
    description:
      "Compare Ro and Happy Head for hair loss - standard finasteride and minoxidil from a big platform vs personalized dermatologist-designed formulas.",
    intro:
      "Ro brings hair-loss treatment to its large telehealth platform through standard prescription finasteride and minoxidil. Happy Head was built by dermatologists to do one thing: compound personalized prescription formulas - topical and oral, for men and women. Here's how a generalist platform compares with a compounding specialist.",
    verdict:
      "Happy Head is our pick for treatment depth: custom-compounded, multi-active formulas at prescription strengths, designed for your specific situation - including options for women. Ro is a convenient choice if you're consolidating several kinds of care on one platform and want the proven basics. Confirm current pricing on each provider's site.",
    verdictWinnerPoints: [
      "Custom compounded formulas with multiple actives",
      "Dermatologist-founded, serves men and women",
      "Higher-strength options (up to 8% minoxidil)",
    ],
    verdictLoserPoints: [
      "One account for many health categories",
      "Large, established telehealth brand",
      "Simple standard treatment set",
    ],
    winnerId: "happyhead",
    categories: [
      {
        name: "Formula depth",
        winner: "provider1",
        explanation:
          "Happy Head's custom compounds combine several prescription actives in one topical or oral plan; Ro's hair-loss line centers on standard finasteride and minoxidil.",
        supportingPoints: [
          "Multi-active compounded prescriptions",
          "Formulas adjusted to your response",
        ],
      },
      {
        name: "Who it serves",
        winner: "provider1",
        explanation:
          "Happy Head treats both men and women with dedicated formulations; Ro's hair-loss offering is centered on men's treatment.",
        supportingPoints: [
          "Men's and women's programs",
          "Women-specific actives like spironolactone",
        ],
      },
      {
        name: "Platform convenience",
        winner: "provider2",
        explanation:
          "Ro can handle much more than hair - if you want weight-loss, men's-health and other care in one account, the generalist model is genuinely convenient.",
        supportingPoints: [
          "Multiple health categories in one place",
          "Established national platform",
        ],
      },
    ],
    features: [
      { feature: "Personalized formulas", provider1Value: "Yes", provider2Value: "Standard set", highlight: "provider1" },
      { feature: "For women", provider1Value: "Yes", provider2Value: "See site", highlight: "provider1" },
      { feature: "Multi-category platform", provider1Value: "Hair-focused", provider2Value: "Yes", highlight: "provider2" },
      { feature: "Pricing", provider1Value: "$49 first order (reg $89)", provider2Value: "See site", highlight: "provider1" },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: "maximus-vs-petermd",
    provider1Id: "maximus",
    provider2Id: "petermd",
    title: "Maximus vs PeterMD: Which Men's Hair Loss Treatment in 2026?",
    matchupLabel: "Maximus vs PeterMD",
    subtitle: "The broadest prescription toolkit vs a focused finasteride + 3-in-1 topical lineup - both with verified prices.",
    description:
      "Maximus (oral minoxidil $24.99/mo, finasteride $34.99) vs PeterMD (finasteride from $60/30 tablets). A verified price-for-price comparison.",
    intro:
      "This is one of the few hair-loss matchups where we've verified published pricing on both sides, so it can be a real price-for-price comparison. Maximus brings the widest prescription toolkit in our ranking - oral minoxidil ($24.99/mo), finasteride and dutasteride ($34.99/mo each) up to the four-active All-in-One Gel ($64.99/mo), billed as 90-day supplies. PeterMD keeps it focused: finasteride 1mg from $60 per 30 tablets (about $45/month at the 60-count rate) and Follicure RX, a 3-in-1 topical spray that pairs minoxidil and finasteride with ketoconazole - the only ketoconazole-containing topical in our ranking - at $70 per bottle.",
    verdict:
      "Maximus takes it for most men: its single-active treatments are cheaper month to month ($24.99-$34.99 vs about $45-$60 for PeterMD's finasteride), and its menu gives you somewhere to go - dutasteride, oral minoxidil, a four-active topical - if first-line treatment underdelivers. PeterMD's genuine edge is Follicure RX: if you specifically want ketoconazole in a prescription topical alongside minoxidil and finasteride, nobody else in our ranking publishes that combination. Confirm current pricing and eligibility on both sites.",
    verdictWinnerPoints: [
      "Cheaper verified single-active pricing ($24.99-$34.99/mo)",
      "Broadest menu: dutasteride, oral minoxidil, multi-active topicals",
    ],
    verdictLoserPoints: [
      "Follicure RX: the only minoxidil + finasteride + ketoconazole topical here",
      "Simple, published two-product lineup",
      "60-count finasteride at about $45/month",
    ],
    winnerId: "maximus",
    categories: [
      {
        name: "Verified Pricing",
        winner: "provider1",
        explanation:
          "Both publish real prices - rare in this space - but Maximus is cheaper at the treatment level: oral minoxidil $24.99/month and finasteride $34.99/month vs PeterMD's finasteride at $60 per 30 tablets ($90 per 60, about $45/month). At the top end the gap narrows: Maximus' All-in-One Gel is $64.99/month vs Follicure RX at $70 per bottle.",
        supportingPoints: [
          "Finasteride: $34.99/mo (Maximus) vs ~$45-$60/mo (PeterMD)",
          "Both show regular prices next to promos",
        ],
      },
      {
        name: "Treatment Range",
        winner: "provider1",
        explanation:
          "Maximus publishes seven treatments across oral and topical routes, including dutasteride and oral minoxidil that PeterMD's hair line doesn't list. PeterMD counters with focus - two products, easy to choose between.",
        supportingPoints: [
          "Dutasteride and oral minoxidil (Maximus only)",
          "Two-product simplicity (PeterMD)",
        ],
      },
      {
        name: "Topical Formula",
        winner: "provider2",
        explanation:
          "PeterMD's Follicure RX is the only topical in our ranking combining minoxidil, finasteride and ketoconazole - the antifungal often used alongside hair-loss treatment for scalp health. Maximus' All-in-One Gel counters with dutasteride, tretinoin and fexofenadine. Different four-way bets; if ketoconazole specifically matters to you, PeterMD is the one that publishes it.",
        supportingPoints: [
          "Ketoconazole in the formula (PeterMD only)",
          "Dutasteride + tretinoin route (Maximus)",
        ],
      },
    ],
    features: [
      { feature: "Oral finasteride", provider1Value: "$34.99/mo (90-day supply)", provider2Value: "$60/30 tablets (reg $74)", highlight: "provider1" },
      { feature: "Oral minoxidil", provider1Value: "$24.99/mo", provider2Value: "Not published", highlight: "provider1" },
      { feature: "Dutasteride option", provider1Value: "Yes ($34.99/mo)", provider2Value: "Not published", highlight: "provider1" },
      { feature: "Flagship topical", provider1Value: "All-in-One Gel $64.99/mo", provider2Value: "Follicure RX $70 (reg $80)", highlight: "both" },
      { feature: "Ketoconazole in topical", provider1Value: "No", provider2Value: "Yes", highlight: "provider2" },
      { feature: "Delivery", provider1Value: "Free, discreet", provider2Value: "Discreet, to your door", highlight: "both" },
    ],
    updatedAt: "2026-08-24",
  },
  {
    slug: "happyhead-vs-petermd",
    provider1Id: "happyhead",
    provider2Id: "petermd",
    title: "Happy Head vs PeterMD (2026): Which Wins?",
    matchupLabel: "Happy Head vs PeterMD",
    subtitle: "Dermatologist-personalized compounds vs a focused finasteride + 3-in-1 topical lineup.",
    description:
      "Happy Head (custom topical and SuperCapsule, $49 first order, reg $89/mo) vs PeterMD (finasteride from $60 per 30 tablets, Follicure RX $70). Verified prices.",
    intro:
      "Happy Head and PeterMD sell opposite philosophies at similar sticker prices. Happy Head compounds personalized formulas after a dermatologist-directed review - its Custom Topical runs dutasteride 0.3% with 8% minoxidil, its SuperCapsule pairs dutasteride with oral minoxidil, and both are $49 on the first order (regularly $89/month). PeterMD keeps it off the shelf: standard finasteride 1mg from $60 per 30 tablets, and the Follicure RX spray combining minoxidil, finasteride and ketoconazole at $70 per bottle. Both publish real prices, which is exactly why this comparison can be honest.",
    verdict:
      "Happy Head wins for anyone who wants treatment built for them - stronger actives (8% minoxidil, dutasteride) tuned after a dermatologist-directed review, and formulas for women as well as men. PeterMD is the simpler buy: standard finasteride at a clear price and the only ketoconazole 3-in-1 topical in our ranking, without a personalization layer. If budget beyond month one drives the decision, note Happy Head's regular rate is $89/month while PeterMD's 60-count finasteride runs about $45/month. Confirm current details on both sites.",
    verdictWinnerPoints: [
      "Personalized formulas after dermatologist-directed review",
      "Serves both men and women",
      "8% minoxidil and dutasteride options",
    ],
    verdictLoserPoints: [
      "Simple published pricing: finasteride from $60/30 tablets",
      "Follicure RX adds ketoconazole - unique in our ranking",
      "About $45/month at the 60-count finasteride rate",
    ],
    winnerId: "happyhead",
    categories: [
      {
        name: "Personalization",
        winner: "provider1",
        explanation:
          "Happy Head's entire model is compounding a formula to your case - actives, strengths and format adjusted after a dermatologist-directed review, remade fresh monthly. PeterMD prescribes standard products; simpler, but one-size.",
        supportingPoints: [
          "Custom-compounded, adjusted formulas (Happy Head)",
          "Standard finasteride and a fixed topical (PeterMD)",
        ],
      },
      {
        name: "Price Over Time",
        winner: "provider2",
        explanation:
          "First order favors Happy Head ($49 vs $60), but from month two its regular rate is $89/month per product, while PeterMD's 60-count finasteride works out to about $45/month. If you just need standard finasteride, PeterMD is the cheaper long-run route; Happy Head's price buys the custom multi-active formula.",
        supportingPoints: [
          "$49 first order, then $89/mo (Happy Head)",
          "~$45/mo at 60-count finasteride (PeterMD)",
        ],
      },
      {
        name: "Who It Serves",
        winner: "provider1",
        explanation:
          "Happy Head treats both men and women - one of the few in our ranking that does. PeterMD's hair line is built for men.",
        supportingPoints: [
          "Men and women (Happy Head)",
          "Men-focused (PeterMD)",
        ],
      },
    ],
    features: [
      { feature: "Flagship price", provider1Value: "$49 first order (reg $89/mo)", provider2Value: "$60/30 tablets (reg $74)", highlight: "both" },
      { feature: "Personalized formula", provider1Value: "Yes - compounded to you", provider2Value: "Standard products", highlight: "provider1" },
      { feature: "For women", provider1Value: "Yes", provider2Value: "No", highlight: "provider1" },
      { feature: "Topical strength", provider1Value: "Up to 8% minoxidil + dutasteride", provider2Value: "Minoxidil + finasteride + ketoconazole", highlight: "both" },
      { feature: "Long-run monthly cost", provider1Value: "$89/mo regular", provider2Value: "~$45/mo (60-count finasteride)", highlight: "provider2" },
    ],
    updatedAt: "2026-08-24",
  },
  // The two biggest mainstream brands in the niche - the highest-volume "vs"
  // query in hair loss. Neither is monetized and neither publishes pricing we
  // have verified, so the comparison is strictly qualitative ("See site" for
  // prices) and steers readers toward the verified-price alternatives.
  {
    slug: "hims-vs-keeps",
    provider1Id: "keeps",
    provider2Id: "hims",
    title: "Hims vs Keeps (2026): Which Hair Loss Service Is Better?",
    matchupLabel: "Hims vs Keeps",
    subtitle: "The two best-known names in online hair loss, compared honestly",
    description:
      "Hims vs Keeps for hair loss: how the two best-known telehealth brands compare on focus, treatment range and experience, plus verified-price alternatives.",
    intro:
      "Hims and Keeps are the two names most men run into first when they look for hair loss treatment online. They share the same backbone - an online visit, a licensed provider review, and the standard prescriptions (finasteride and minoxidil) shipped to your door. The real difference is focus: Keeps does hair and only hair, while Hims is a broad men's health platform where hair is one product line among many. Neither publishes pricing we have verified on our pages, so this comparison sticks to what's structural - and points you to the providers whose prices we have checked.",
    verdict:
      "Keeps is our pick between the two for a hair-only decision: the whole service is built around hair loss, which keeps the experience simple and focused. Hims makes sense if you want one familiar brand for several men's health needs beyond hair. Both prescribe through licensed providers and pharmacies - and both sell the same core medicines, so the deciding factors are focus, experience and price. On price we only compare what we've verified: Maximus publishes treatments from $24.99/month and Happy Head from $49 for the first order - see the comparisons below before you decide. Confirm current pricing on each provider's site.",
    verdictWinnerPoints: [
      "Built entirely around hair loss - focused, simple experience",
      "Core prescriptions covered: finasteride and minoxidil",
      "Licensed-provider review before any prescription",
    ],
    verdictLoserPoints: [
      "One familiar brand across many men's health needs",
      "Wider product range beyond hair loss",
      "Recognizable mainstream experience",
    ],
    winnerId: "keeps",
    categories: [
      {
        name: "Focus",
        winner: "provider1",
        explanation:
          "Keeps is a hair-loss company end to end - the product line, the visit flow and the follow-up all center on hair. Hims covers hair as one category within a much broader men's health platform.",
        supportingPoints: [
          "Hair-only product line (Keeps)",
          "Hair as one of many categories (Hims)",
        ],
      },
      {
        name: "Treatment range",
        winner: "provider2",
        explanation:
          "Both cover the standard prescriptions - finasteride and minoxidil. Hims' broader platform gives it more adjacent products around them; neither matches the wider prescription toolkits (oral dutasteride, compounded topicals) at Maximus or Happy Head.",
        supportingPoints: [
          "Standard finasteride + minoxidil at both",
          "Broader adjacent range (Hims)",
        ],
      },
      {
        name: "Medical oversight",
        winner: "tie",
        explanation:
          "Both prescribe only after a licensed-provider review and dispense through licensed pharmacies - the legitimate telehealth backbone.",
        supportingPoints: [
          "Provider review at both",
          "Licensed US pharmacies",
        ],
      },
    ],
    features: [
      { feature: "Focus", provider1Value: "Hair loss only", provider2Value: "Broad men's health", highlight: "provider1" },
      { feature: "Oral finasteride", provider1Value: "Available", provider2Value: "Available", highlight: "both" },
      { feature: "Minoxidil", provider1Value: "Available", provider2Value: "Available", highlight: "both" },
      { feature: "Dutasteride option", provider1Value: "See site", provider2Value: "See site" },
      { feature: "Pricing", provider1Value: "See site", provider2Value: "See site" },
    ],
    updatedAt: "2026-08-28",
  },
];

const faqs: FaqItem[] = [
  {
    question: "Does finasteride regrow hair?",
    answer:
      "Finasteride is a prescription treatment shown in studies to slow hair loss and, for many men, help regrow some hair over time. Results vary by person and continued use is generally needed to maintain them. Talk to a licensed provider about whether it's right for you.",
  },
  {
    question: "Finasteride vs minoxidil vs dutasteride - what's the difference?",
    answer:
      "Finasteride and dutasteride are prescription medicines that reduce DHT, a hormone linked to hair loss (dutasteride blocks it more broadly). Minoxidil is a topical - and sometimes oral - treatment that supports hair growth through a different mechanism. They're often combined under medical guidance; a provider can advise what's appropriate for you.",
  },
  {
    question: "Topical or oral - which is better for hair loss?",
    answer:
      "Both routes can be effective. Oral medication is simple and consistent, while topical formulas are applied to the scalp and may limit systemic exposure. Some people use a combination. The right choice depends on your goals, tolerance and a provider's assessment.",
  },
  {
    question: "How long until hair-loss treatment works?",
    answer:
      "Most hair-loss treatments take several months of consistent use before visible changes appear - often around 3 to 6 months, with fuller results later. Individual timelines vary, and stopping treatment generally reverses the gains over time.",
  },
  {
    question: "Can women use these treatments?",
    answer:
      "Some options are formulated for women - for example certain minoxidil and spironolactone formulas - while others, such as finasteride and dutasteride, are generally not recommended for women, especially during pregnancy. Women should use options approved for them under medical guidance. Happy Head offers formulas for women; Maximus is focused on men.",
  },
  {
    question: "Which online hair-loss provider is the most trusted?",
    answer:
      "Trust on this site is measured on published, checkable records rather than asserted. Of the providers we compare, Happy Head and Maximus publish their prices openly, and both run every prescription through a licensed medical review with FDA-approved actives (finasteride, minoxidil) at the core of their plans. For every provider, judge on the structural markers: a licensed clinician reviewing your intake, a licensed pharmacy, and prices stated before you check out.",
  },
  {
    question: "Are online hair-loss treatments legitimate?",
    answer:
      "Reputable telehealth providers connect you with licensed clinicians who review your information before prescribing, and dispense medication through licensed pharmacies. Always confirm a provider's licensing and details before starting.",
  },
];

// SEO-focused hair-loss guides. Content is general and appropriately hedged -
// no fabricated statistics or provider-specific numbers - with internal links to
// the provider reviews, the comparison, and between articles.
const articles: ArticleData[] = [
  // ───── Trend-riding coverage (Google Trends, Aug 30 2026) ─────
  // Three rising query clusters: the iron/anemia trio (+90% to +150%), the
  // shampoo head terms (top-1 and top-5 by volume), and the Veradermics
  // VDPHL01 news wave (+300%). Facts are qualitative general knowledge or
  // attributed to the company's own announcements - no invented figures,
  // and no supplement recommendations (house rule).
  {
    slug: "iron-deficiency-hair-loss",
    title: "Does Iron Deficiency Cause Hair Loss? The Ferritin Test",
    description:
      "Low iron can drive shedding, mostly in women, but the evidence is limited. The ferritin blood test to ask for, what it shows and why regrowth lags by months.",
    category: "Science",
    readTime: "7 min read",
    publishedAt: "2026-08-30",
    updatedAt: "2026-08-30",
    heroColor: "#F7F0EC",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Iron deficiency is a commonly discussed factor in diffuse hair shedding - though the evidence (especially without anemia) is mixed - and where it is the cause, shedding is usually reversible once iron is corrected.",
      "The tell is the pattern: all-over thinning and more hair in the brush or drain, rather than a receding hairline or a widening part alone.",
      "A blood test (including ferritin, your iron stores) settles the question - guessing and self-supplementing without one is the mistake to avoid.",
      "Hair recovers on its own slow clock: cycles take months, so regrowth follows correction with a lag - patience is part of the treatment.",
    ],
    sections: [
      {
        heading: "Does iron deficiency cause hair loss?",
        body: `<div class="qa"><strong>The short answer</strong>Iron deficiency can contribute to diffuse hair shedding, though the evidence is mixed, especially without anemia. The tell is all-over thinning rather than a receding hairline, a blood test that includes ferritin settles the question, and where low iron is the cause, shedding usually reverses once it is corrected, with regrowth lagging by months.</div>It is one of the more commonly discussed non-genetic factors in hair shedding, especially in women - though the evidence linking low iron to hair loss, particularly without anemia, is genuinely mixed rather than settled. Hair follicles are among the fastest-dividing cells in the body, which makes them early casualties when a key raw material runs short. When iron stores drop low enough, the body triages: it protects essential organs and lets "optional" projects like hair growth slide. Follicles shift out of their growth phase early and shed weeks later - a pattern called telogen effluvium. The practical upside of this diagnosis, compared to genetic pattern loss: fix the deficiency and the shedding typically stops, with regrowth following.`,
      },
      {
        heading: "Can anemia cause hair loss even if I feel fine?",
        body: `This is the part most people miss: you do not need full-blown anemia to shed hair. Iron depletion is a spectrum - hair shedding can begin when your <strong>ferritin</strong> (stored iron) runs low, before red blood cells are affected enough to cause the classic fatigue, paleness and breathlessness. That is why "my energy is fine, so it can't be iron" is unreliable reasoning, and why the shedding is sometimes the first visible sign that stores are low. The reverse is also true: if you do have diagnosed anemia and new hair shedding, the two are very plausibly connected - which is worth raising with the clinician managing it.`,
      },
      {
        heading: "Who is most at risk?",
        body: `The risk concentrates where iron losses outrun intake: people with heavy menstrual periods (the single biggest group), pregnancy and the postpartum months, frequent blood donors, people with digestive conditions that impair absorption, and people on diets with little or no red meat, where iron is less absorbable. If several of those describe you and your shedding is diffuse - coming out evenly all over rather than receding at the temples - iron moves to the top of the suspect list. Stress and crash dieting pile onto the same mechanism; our <a href="/hair-loss/articles/can-stress-cause-hair-loss">stress and hair loss guide</a> covers that side, and <a href="/hair-loss/articles/glp1-hair-loss">hair loss on GLP-1 medications</a> covers rapid weight loss.`,
      },
      {
        heading: "How do I find out - and what's the fix?",
        body: `One blood test settles it: ask a clinician for an iron panel that includes <strong>ferritin</strong>, not just a standard blood count - ferritin is the stores measure that correlates with hair shedding, and it can be low while everything else looks normal. If the test confirms a deficiency, treatment is straightforward and handled by your clinician: correcting the deficiency and, importantly, finding <em>why</em> it happened, because untreated causes refill the problem. We deliberately do not recommend self-prescribing iron supplements: excess iron is genuinely harmful, the dose and duration depend on your numbers, and "hair vitamins" marketed without a diagnosis are exactly the product category we do not endorse. Test first, treat what the test shows, under someone licensed.`,
      },
      {
        heading: "How long until hair grows back?",
        body: `Slower than anyone wants, and knowing this in advance prevents despair. Hair operates in long cycles: once the deficiency is corrected, shedding typically settles first, and visible regrowth follows over the months after that - new hairs also start short and take time to add length. The honest checkpoint: if shedding has not settled months after your numbers are corrected, or the pattern looks like a receding hairline or widening part rather than diffuse loss, you may be looking at <a href="/hair-loss/articles/hair-loss-treatment-for-women">pattern hair loss</a> instead of - or alongside - the iron story. That has real, evidence-backed treatments too: see <a href="/hair-loss">our provider comparison</a>, the <a href="/hair-loss/articles/how-to-stop-hair-loss">how to stop hair loss guide</a> and <a href="/hair-loss/articles/does-minoxidil-work">what to expect from minoxidil</a>. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "do-hair-loss-shampoos-work",
    title: "Do Hair Loss Shampoos Actually Work? An Honest Answer (2026)",
    description:
      "Shampoo spends seconds on your scalp. What that can and can't do for hair loss, which ingredient has real evidence, and where regrowth actually comes from.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-08-30",
    updatedAt: "2026-08-30",
    heroColor: "#EDF3F0",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "No shampoo regrows hair on its own - washing something off seconds after applying it is the wrong delivery system for treating follicles.",
      "One ingredient has meaningful supporting evidence as an add-on: ketoconazole, an antifungal that helps scalp conditions and may modestly help alongside real treatment.",
      "\"DHT-blocking\" shampoo claims borrow the language of finasteride - a prescription pill - without its evidence; thickening shampoos are cosmetics that coat the strand.",
      "The evidence-backed regrowth tools remain minoxidil and finasteride; a shampoo can support that plan, not replace it.",
    ],
    sections: [
      {
        heading: "Can a shampoo really stop hair loss?",
        body: `<div class="qa"><strong>The short answer</strong>No shampoo regrows hair on its own: something rinsed off seconds after applying is the wrong delivery system for treating follicles. Ketoconazole shampoo has modest supporting evidence as an add-on for scalp health, 'DHT-blocking' shampoos borrow finasteride's language without its evidence, and the proven regrowth tools remain minoxidil and finasteride.</div>Here is the physics problem no shampoo marketing mentions: a shampoo touches your scalp for seconds, diluted in water, and is then rinsed away. Treatments that actually change what follicles do - <a href="/hair-loss/articles/finasteride-vs-minoxidil">minoxidil and finasteride</a> - work because they stay in contact with the follicle or circulate through it continuously. That contact time gap is why no shampoo has ever demonstrated the kind of regrowth that the real treatments show, and why "shampoo for hair loss" is mostly a category of hope. Mostly - because there is one honest exception worth knowing about.`,
      },
      {
        heading: "The one ingredient with real evidence: ketoconazole",
        body: `<strong>Ketoconazole</strong> is an antifungal, available in shampoos, with two honest things going for it. First, it treats scalp conditions - dandruff and the inflammation that comes with them - and an inflamed scalp is a worse place to grow hair, so fixing that helps at the margins. Second, there is supporting evidence suggesting a modest benefit for hair retention when it is used <em>alongside</em> standard treatment - the operative words being modest and alongside. Used a few times a week as the supporting act in a real plan, it is the one shampoo choice we can describe as evidence-informed rather than wishful.`,
      },
      {
        heading: "What about \"DHT-blocking\" and thickening shampoos?",
        body: `"DHT-blocking" shampoos borrow their vocabulary from <a href="/hair-loss/articles/does-finasteride-work">finasteride</a> - the prescription pill that actually lowers DHT, the hormone that shrinks genetically susceptible follicles - without borrowing its evidence. Saw palmetto and similar botanical ingredients in a rinse-off product have not shown meaningful regrowth. Thickening and volumizing shampoos are a different, more honest product: they are cosmetics that coat the strand so existing hair looks fuller for a day. Nothing wrong with that - as long as you know you are buying a styling effect, not a treatment, and priced accordingly.`,
      },
      {
        heading: "So where should the money actually go?",
        body: `If your goal is keeping and regrowing hair, the order of operations is clear: the budget belongs first to treatments with real evidence - <a href="/hair-loss/articles/finasteride-vs-minoxidil">minoxidil and/or finasteride</a>, prescribed online in minutes through the <a href="/hair-loss">providers we compare</a>, with plans from $24.99/month at Maximus - and only after that to a supporting ketoconazole shampoo if scalp condition is part of your picture. A $30 "hair growth" shampoo instead of treatment is the expensive choice, not the cheap one: it costs less per bottle and more per hair. Our <a href="/hair-loss/articles/how-to-stop-hair-loss">how to stop hair loss guide</a> lays out the full plan. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "veradermics-vdphl01",
    title: "VDPHL01 Phase 3 Results and FDA Timeline (2026)",
    description:
      "Veradermics' extended-release oral minoxidil met its phase 3 goals in 536 men (Oct 19, 2026). The results, the safety signal and when it could reach the FDA.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-08-30",
    updatedAt: "2026-11-02",
    heroColor: "#EEF1F8",
    author: "Treatments Hub Staff",
    expertCommentary: { name: "Anup Patel", credentials: ["MD"], slug: "anup-patel" },
    keyTakeaways: [
      "VDPHL01 is Veradermics' extended-release oral minoxidil, aiming to become the first FDA-approved oral minoxidil for pattern hair loss - and the first oral hair-loss drug approved for women (oral finasteride is approved only for men).",
      "On October 19, 2026 the company reported that its phase 3 Study 304 in 536 men met both co-primary endpoints: an average gain of 28.6 hairs/cm² once daily and 36.4 twice daily at six months, against 6.6 on placebo.",
      "No FDA submission date has been given: Medscape reported on October 22, 2026 that the company did not share its filing plans.",
      "It is not approved and not available yet - trial success so far is the company's own reporting, and late-stage trials can still surprise.",
      "The active ingredient, minoxidil, is already prescribable today: oral minoxidil is available off-label through hair-loss telehealth providers.",
    ],
    sections: [
      {
        heading: "What is VDPHL01?",
        body: `<div class="qa"><strong>The short answer</strong>VDPHL01 is Veradermics' extended-release oral minoxidil, aiming to be the first FDA-approved oral minoxidil for pattern hair loss. On October 19, 2026 the company reported a positive phase 3 trial in 536 men (Study 304), after positive phase 2/3 results in April. No FDA filing date has been announced, so it is not approved or available yet; oral minoxidil is already prescribable off-label through hair-loss telehealth providers.</div>VDPHL01 is an <strong>extended-release oral minoxidil</strong> tablet developed by Veradermics, a clinical-stage dermatology company - and the reason searches for it are spiking is its run of trial news. Minoxidil itself is the most familiar name in hair loss, but today's approved products are topical; oral minoxidil is widely prescribed for hair loss only off-label. VDPHL01 is the attempt to change that: run the full FDA trial program and become the <strong>first FDA-approved oral minoxidil for pattern hair loss</strong> - and the first oral hair-loss drug cleared for women as well as men (today's approved oral option, finasteride, is for men only), a market the company estimates at 50 million men and 30 million women in the US alone.`,
      },
      {
        heading: "What did the phase 3 trial show?",
        body: `<p>On October 19, 2026, Veradermics announced topline results from Part A of Study 304, a phase 3 trial in 536 men with mild-to-moderate male pattern hair loss randomised to VDPHL01 8.5 mg once daily, 8.5 mg twice daily, or placebo. Both doses beat placebo on the two co-primary endpoints, target-area non-vellus hair count and a patient-reported outcome, with p&lt;0.0001. At six months the once-daily arm had gained an average of 28.6 hairs per square centimetre and the twice-daily arm 36.4, against 6.6 for placebo. The company reported no treatment-related serious adverse events and no cardiac adverse events of special interest. Sources: <a href="https://www.businesswire.com/news/home/20261019684103/en/Veradermics-Oral-VDPHL01-Achieved-Early-Consistent-and-Robust-Hair-Growth-in-Positive-Phase-3-304-Clinical-Trial-in-Male-Pattern-Hair-Loss" target="_blank" rel="noopener noreferrer">Veradermics release, Business Wire, October 19, 2026</a>; <a href="https://www.sec.gov/Archives/edgar/data/1827635/000182763526000036/exhibit991datarelease101926.htm" target="_blank" rel="noopener noreferrer">the same data filed with the SEC</a>; <a href="https://www.medscape.com/viewarticle/male-pattern-baldness-extended-release-minoxidil-regrows-2026a10013pk" target="_blank" rel="noopener noreferrer">Medscape, October 22, 2026</a>.</p><table><thead><tr><th>Arm (Study 304, six months)</th><th>Average hair-count gain</th></tr></thead><tbody><tr><td>VDPHL01 8.5 mg once daily</td><td>+28.6 hairs/cm²</td></tr><tr><td>VDPHL01 8.5 mg twice daily</td><td>+36.4 hairs/cm²</td></tr><tr><td>Placebo</td><td>+6.6 hairs/cm²</td></tr></tbody></table><p>These are company-reported topline figures, not yet peer-reviewed. Every new hair-loss development we track, including this one, is set out with its sources in our <a href="/hair-loss/articles/new-hair-loss-treatments-pipeline">new hair-loss treatments pipeline</a> guide.</p>`,
      },
      {
        heading: "What did the earlier trials show?",
        body: `Per the company's own announcements - the honest framing, since peer review and FDA review are still ahead: the Phase 2/3 "302" trial in male pattern hair loss reported positive results in April 2026, described as early, consistent and robust hair growth, and its CEO has claimed faster, stronger growth versus standard minoxidil. On the women's side, an open-label Phase 2 study reported rapid-onset growth, and enrollment is complete in a 556-participant registration-directed Phase 2/3 trial. The catch to keep in view: these are company-reported topline results, and late-stage programs can and do surprise - which is exactly what the remaining readouts are for.`,
      },
      {
        heading: "When could VDPHL01 get FDA approval?",
        body: `Not soon enough for anyone shedding hair today. The October 2026 phase 3 result is a step toward an FDA submission, but the company has not given a submission date: <a href="https://www.medscape.com/viewarticle/male-pattern-baldness-extended-release-minoxidil-regrows-2026a10013pk" target="_blank" rel="noopener noreferrer">Medscape reported on October 22, 2026</a> that Veradermics did not provide information on its filing plans. The women's registration trial was due to read out in the first half of 2027 on the company's earlier timeline, and approval can only follow a submission and the FDA's review. Realistically, that still puts any approval well down the road. Treat VDPHL01 as a genuinely promising pipeline story to watch, not a reason to wait: untreated pattern loss progresses, and follicles that spend years miniaturizing are harder to rescue later.`,
      },
      {
        heading: "What can you do today instead of waiting?",
        body: `<p>The ingredient at the center of this story is already prescribable. <strong>Oral minoxidil is available off-label right now</strong> through licensed telehealth providers - our <a href="/hair-loss/articles/oral-minoxidil-online">guide to getting oral minoxidil online</a> covers exactly how, and <a href="/hair-loss/articles/oral-minoxidil-vs-topical-minoxidil">oral vs topical</a> lays out the trade-offs a prescriber weighs. Combined with finasteride where appropriate, that is the evidence-backed toolkit that exists today - compare the <a href="/hair-loss">providers we rank</a>, with plans from $24.99/month.</p><p>If VDPHL01 clears its remaining trials, it will join that toolkit with an FDA label; until then, the treatment conversation belongs with a licensed provider. This article is general information, not medical advice.</p><blockquote><p>"Topical minoxidil is an appropriate starting option for many patients with pattern hair loss because it avoids much of the systemic exposure. Low-dose oral minoxidil is an off-label alternative when topical treatment is poorly tolerated, impractical or insufficient. Before prescribing, I would assess blood pressure, heart rate, cardiovascular and renal history, and concurrent medications; monitoring should be individualized, particularly after starting or increasing the dose. Dizziness, palpitations, swelling or shortness of breath warrant reassessment."</p><p>&mdash; <a href="/contributors/anup-patel">Anup Patel, MD</a>, internal medicine physician and founder of Apricove</p></blockquote>`,
      },
    ],
  },
  // ───── Switch-intent articles (alternatives to the mainstream brands) ─────
  // Target the "hims alternatives" / "keeps alternatives" query cluster: people
  // already shopping to leave the big brands. Hims/Keeps are described only
  // qualitatively (no verified pricing for them); every number belongs to our
  // verified providers.
  {
    slug: "hims-alternatives",
    title: "Best Hims Alternatives for Hair Loss in 2026",
    description:
      "The best Hims alternatives for hair loss in 2026: Maximus from $24.99/month, Happy Head's custom formulas from $49, PeterMD's flat pricing - verified.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-08-28",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Why look for a Hims alternative for hair loss?",
        body: `<div class="qa"><strong>The short answer</strong>The best Hims alternatives for hair loss, at prices we verified in August 2026, are Maximus (oral minoxidil from $24.99/month, plus dutasteride and compounded gels), Happy Head (custom-compounded formulas at $49 for the first order, then $89/month, and it serves women) and PeterMD (finasteride from $60 per 30 tablets). The medicines are the same prescriptions wherever you buy them; what changes is the toolkit, the personalization and the published price.</div>Hims is a legitimate, well-known men's health platform - but hair loss is one product line among many there, and its lineup centers on the two standard prescriptions (finasteride and minoxidil). The usual reasons men shop for an alternative: wanting a wider prescription toolkit (oral dutasteride, stronger compounded topicals), wanting a formula personalized to their case, or simply wanting clearly published pricing they can compare before signing up. All three exist in this market - at providers whose prices we have verified against their own sites.`,
      },
      {
        heading: "What is the best alternative to Hims for hair loss?",
        body: `<a href="/hair-loss/reviews/maximus">Maximus</a> is our top-ranked alternative: a men's health clinic whose hair program goes well beyond the standard pair - oral finasteride ($34.99), oral minoxidil ($24.99), oral dutasteride ($34.99), and compounded gels up to an All-in-One combining four actives ($64.99), all covering a 90-day supply, prescribed after a board-certified doctor's review. The direct matchup is in <a href="/hair-loss/hims-vs-maximus">Hims vs Maximus</a>.`,
      },
      {
        heading: "What if you want a personalized formula?",
        body: `<a href="/hair-loss/reviews/happyhead">Happy Head</a> compounds treatment to your case after a dermatologist-directed review - its Custom Topical runs up to 8% minoxidil with dutasteride 0.3%, and the SuperCapsule pairs dutasteride with oral minoxidil. First order is $49 (regularly $89/month), there's a 6-month satisfaction guarantee per its published terms, and it serves women as well as men. See <a href="/hair-loss/hims-vs-happy-head">Hims vs Happy Head</a> for the head-to-head.`,
      },
      {
        heading: "What's the simplest low-cost option?",
        body: `<a href="/hair-loss/reviews/petermd">PeterMD</a> keeps it minimal: standard finasteride 1mg at $60 per 30 tablets (regularly $74), or $90 for 60 - about $45/month - plus Follicure RX, a 3-in-1 topical spray combining minoxidil, finasteride and ketoconazole at $70 per bottle. No personalization layer, just published prices and a licensed-provider review.`,
      },
      {
        heading: "How do the Hims alternatives compare at a glance?",
        body: `<table><tr><th>Provider</th><th>Published price</th><th>What stands out</th></tr><tr><td>Maximus</td><td>From $24.99/mo (90-day supply)</td><td>Widest toolkit: oral dutasteride + compounded gels</td></tr><tr><td>Happy Head</td><td>$49 first order (reg $89/mo)</td><td>Custom-compounded formulas; serves women too</td></tr><tr><td>PeterMD</td><td>Finasteride from $60/30 tablets</td><td>Simple pricing, ketoconazole 3-in-1 topical</td></tr></table>Prices as published in August 2026 and verified against each provider's site. Hims doesn't appear in the table because we haven't verified its pricing - we don't list numbers we haven't checked. The full ranking is on our <a href="/hair-loss">hair loss providers comparison</a>.`,
      },
      {
        heading: "How do you switch hair loss providers safely?",
        body: `The core medicines are the same regulated prescriptions wherever you buy them - what changes is the formula options, the support and the price. Complete the new provider's medical intake honestly (including what you're currently taking), let its licensed provider decide the appropriate treatment, and don't double up on DHT blockers from two services at once. Treatment continuity matters: gaps generally cost progress, so time the switch to your current supply. Start with our <a href="/hair-loss">hair loss ranking</a> or jump to the <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a> head-to-head.`,
      },
    ],
  },
  {
    slug: "keeps-alternatives",
    title: "Best Keeps Alternatives for Hair Loss in 2026",
    description:
      "The best Keeps alternatives in 2026: Maximus from $24.99/month, Happy Head's personalized formulas from $49, PeterMD's flat finasteride - verified.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-08-28",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Why look for a Keeps alternative?",
        body: `<div class="qa"><strong>The short answer</strong>The best Keeps alternatives, at prices we verified in August 2026, are Maximus (oral minoxidil from $24.99/month, plus oral dutasteride and compounded gels), Happy Head (personalized formulas at $49 for the first order, then $89/month, and it treats women) and PeterMD (finasteride from $60 per 30 tablets). Switching is mostly about continuity: time the new order to your remaining supply and never stack DHT blockers from two services.</div>Keeps does one thing - men's hair loss - and its focused, simple experience is exactly why many men start there. It's also why some outgrow it: the lineup centers on the two standard prescriptions (finasteride and minoxidil), so men who want oral dutasteride, stronger compounded topicals, or a formula personalized to their case end up looking at providers built around a wider toolkit. Here are the alternatives whose prices we have verified against their own published pages.`,
      },
      {
        heading: "What is the best alternative to Keeps?",
        body: `<a href="/hair-loss/reviews/maximus">Maximus</a> - the top-ranked provider in our comparison - covers everything Keeps does and the next tier up: oral finasteride ($34.99), oral minoxidil ($24.99), oral dutasteride ($34.99) and compounded gels up to a four-active All-in-One ($64.99), each price covering a 90-day supply, with a board-certified doctor reviewing every case. The direct matchup is in <a href="/hair-loss/keeps-vs-maximus">Keeps vs Maximus</a>.`,
      },
      {
        heading: "What if you want treatment built for you?",
        body: `<a href="/hair-loss/reviews/happyhead">Happy Head</a> is the personalization play: custom-compounded formulas (topicals up to 8% minoxidil with dutasteride 0.3%; a SuperCapsule pairing dutasteride with oral minoxidil) adjusted after a dermatologist-directed review. First order $49, regularly $89/month, with a 6-month satisfaction guarantee per its published terms - and it's one of the few services here that also treats women. Head-to-head: <a href="/hair-loss/keeps-vs-happy-head">Keeps vs Happy Head</a>.`,
      },
      {
        heading: "What's the simplest switch?",
        body: `If Keeps' appeal was simplicity, <a href="/hair-loss/reviews/petermd">PeterMD</a> keeps that spirit at published prices: standard finasteride 1mg from $60 per 30 tablets (about $45/month at the 60-count rate), plus the Follicure RX 3-in-1 topical (minoxidil + finasteride + ketoconazole) at $70. No subscription theater - pick a product, pass the licensed-provider review, done.`,
      },
      {
        heading: "How do the Keeps alternatives compare at a glance?",
        body: `<table><tr><th>Provider</th><th>Published price</th><th>What stands out</th></tr><tr><td>Maximus</td><td>From $24.99/mo (90-day supply)</td><td>Dutasteride + compounded gels beyond the standard pair</td></tr><tr><td>Happy Head</td><td>$49 first order (reg $89/mo)</td><td>Personalized formulas; treats women too</td></tr><tr><td>PeterMD</td><td>Finasteride from $60/30 tablets</td><td>Flat published pricing, 3-in-1 topical</td></tr></table>Prices as published in August 2026, verified against each provider's site. Keeps isn't in the table because we haven't verified its pricing - we only list numbers we've checked. Full picture on the <a href="/hair-loss">hair loss providers ranking</a>.`,
      },
      {
        heading: "How do you switch from Keeps without losing progress?",
        body: `The active ingredients are identical prescriptions across providers, so switching is mostly about continuity: time the new order to your remaining supply, disclose current treatment in the new provider's intake, and let its licensed clinician set the plan - never stack DHT blockers from two services. If you're weighing the jump, start from <a href="/hair-loss/hims-vs-keeps">Hims vs Keeps</a> to see how the mainstream pair compare, then check <a href="/hair-loss/keeps-vs-maximus">Keeps vs Maximus</a> for the upgrade path. The Ro matchup is in <a href="/hair-loss/keeps-vs-ro">Keeps vs Ro</a>.`,
      },
    ],
  },
  // ───── Commercial long-tail guides (medication + how-to-get-online) ─────
  // Target the medication-level query clusters (oral minoxidil, topical
  // finasteride, dutasteride, combo, cost). Medical claims stay hedged and
  // general; every price is operator-verified. Question headings feed the
  // FAQPage schema.
  {
    slug: "oral-minoxidil-online",
    title: "Oral Minoxidil for Hair Loss: How to Get It Online in 2026",
    description:
      "Oral minoxidil for hair loss: how low-dose pills are prescribed online, how they differ from the topical, and verified pricing from $24.99/month at Maximus.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-08-28",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What is oral minoxidil for hair loss?",
        body: `<div class="qa"><strong>The short answer</strong>Yes, oral minoxidil can be prescribed online: a licensed provider reviews your intake, including your blood-pressure history, and the pills ship if appropriate. It is a once-daily low-dose tablet used off-label, which many men find easier to stick with than a twice-daily topical. Maximus lists it at $24.99/month as a 90-day supply, verified August 2026.</div>Minoxidil started as a blood-pressure medication, and dermatologists have increasingly prescribed it off-label at much lower doses as a once-daily pill for hair loss. The appeal over the topical version is practical: no twice-daily application, no residue, no scalp irritation from the solution - you just take a tablet. Because it's a prescription used off-label, a licensed provider has to evaluate whether it's appropriate for you, including your blood-pressure history. For how the two formats compare in practice, see our <a href="/hair-loss/articles/oral-minoxidil-vs-topical-minoxidil">oral vs topical minoxidil breakdown</a>.`,
      },
      {
        heading: "Can you get oral minoxidil prescribed online?",
        body: `Yes - the standard telehealth route: an online medical intake, a licensed provider who reviews it (and declines when it isn't appropriate), and medication shipped if prescribed. <a href="/hair-loss/reviews/maximus">Maximus</a> is the verified option in our ranking: oral minoxidil at $24.99/month, shipped as a 90-day supply, with a board-certified doctor reviewing every case - and it can be combined with a DHT blocker in its oral combo ($59.99/month).`,
      },
      {
        heading: "How much does oral minoxidil cost?",
        body: `At verified published prices: <a href="/hair-loss/reviews/maximus">Maximus</a> lists oral minoxidil at <strong>$24.99/month</strong> (90-day supply shipments) - the lowest published entry point in our ranking - and the finasteride + minoxidil oral combo at $59.99/month. <a href="/hair-loss/reviews/happyhead">Happy Head</a> takes the personalized route: its SuperCapsule pairs oral minoxidil with dutasteride in one custom capsule, at $49 for the first order (regularly $89/month). Prices as published in August 2026; confirm current pricing on each provider's site.`,
      },
      {
        heading: "Is oral minoxidil safe?",
        body: `That's a clinician's call, not a checkout page's. At hair-loss doses it's generally far lower than blood-pressure doses, but it still affects the whole body - which is why legitimate providers screen your health history first and why anyone selling minoxidil pills without a prescription review is a red flag. Common early effects reported with minoxidil generally include temporary shedding as hair cycles reset (see <a href="/hair-loss/articles/minoxidil-shedding-phase">why shedding happens</a>); discuss anything beyond that with your prescriber.`,
      },
      {
        heading: "Oral minoxidil or the standard route - how do you choose?",
        body: `If consistency is your weak point, a once-daily pill beats a twice-daily topical you'll skip. If you'd rather avoid systemic medication entirely, the topical remains the classic choice. Many treatment plans combine minoxidil with a DHT blocker (finasteride or dutasteride) - the mechanisms are different and complementary; see <a href="/hair-loss/articles/finasteride-and-minoxidil-together">can you take finasteride and minoxidil together</a>. Compare all verified providers on our <a href="/hair-loss">hair loss ranking</a>, or start with the <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a> head-to-head.`,
      },
    ],
  },
  {
    slug: "topical-finasteride",
    title: "Topical Finasteride (2026): What It Is & Who Sells It",
    description:
      "Topical finasteride: how the compounded scalp version differs from the pill, what's known, and the verified option online, PeterMD's Follicure RX at $70.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-08-28",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What is topical finasteride?",
        body: `<div class="qa"><strong>The short answer</strong>Topical finasteride is the same DHT blocker as the pill, compounded into a scalp solution or spray to deliver it locally and potentially limit how much circulates through the body. It is prescription-only and not a separate FDA-approved product. The verified option online is PeterMD's Follicure RX, a minoxidil, finasteride and ketoconazole spray at $70 per bottle (August 2026).</div>Topical finasteride is the same DHT-blocking active as the familiar pill, compounded into a solution or spray applied to the scalp. The idea behind it: deliver the medicine where the hair is and potentially limit how much circulates through the rest of the body. It's a compounded, prescription-only formulation - not a separate FDA-approved product - so quality depends on the pharmacy and the provider prescribing it. Background on the oral version is in <a href="/hair-loss/articles/does-finasteride-work">does finasteride work</a>.`,
      },
      {
        heading: "Topical finasteride vs the pill: what's the difference?",
        body: `The pill has decades of use and the deepest evidence base; the topical is the newer route, typically chosen by men who want a DHT blocker but prefer applying it locally - often after discussing side-effect concerns with a provider (see our <a href="/hair-loss/articles/finasteride-side-effects">finasteride side effects guide</a>). Effectiveness and side-effect trade-offs are individual, and this is exactly the conversation to have with the licensed provider who evaluates you - not a decision to make from marketing pages.`,
      },
      {
        heading: "Who sells topical finasteride online?",
        body: `The verified option in our ranking is <a href="/hair-loss/reviews/petermd">PeterMD's Follicure RX</a>: a 3-in-1 topical spray combining minoxidil, finasteride and ketoconazole at <strong>$70 per 50mL bottle</strong> (regularly $80; a two-pack runs $140), prescribed after a licensed-provider review. If you want a stronger compounded topical without finasteride specifically, <a href="/hair-loss/reviews/happyhead">Happy Head's Custom Topical</a> runs up to 8% minoxidil with dutasteride 0.3% at $49 for the first order (regularly $89/month). Prices as published in August 2026.`,
      },
      {
        heading: "Is topical finasteride right for you?",
        body: `Reasonable candidates: men who want a DHT blocker in their plan but prefer a scalp-applied route, and men already using a topical who'd rather combine actives in one application than add a pill. The wrong reason: expecting it to be a side-effect-free version of the pill - it's still finasteride, and a licensed provider should walk you through what's known. Compare the delivery formats in <a href="/hair-loss/articles/finasteride-vs-minoxidil">finasteride vs minoxidil</a>, or see every verified option on the <a href="/hair-loss">hair loss providers ranking</a>.`,
      },
    ],
  },
  {
    slug: "how-to-get-finasteride-online",
    title: "How to Get Finasteride Online in 2026 (Verified Prices)",
    description:
      "How to get finasteride prescribed online in 2026: the legitimate 3-step telehealth route and verified prices, $34.99/month at Maximus, $60 per 30 at PeterMD.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-08-28",
    heroColor: "#FBF5EE",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Can you get finasteride online without seeing a doctor?",
        body: `<div class="qa"><strong>The short answer</strong>You can get finasteride online without an office visit, but not without a doctor: it is prescription-only, so a licensed provider reviews your intake before a licensed pharmacy ships it. The route is intake, provider review, delivery. Verified prices (August 2026): $34.99/month at Maximus as a 90-day supply, or $60 per 30 tablets at PeterMD.</div>Without an office visit - yes. Without a doctor - no, and that's the line that separates legitimate telehealth from sketchy pill sites. Finasteride is prescription-only in the US: a licensed provider must review your health information before prescribing, and reputable services dispense through licensed pharmacies. The whole process is online and usually takes minutes to complete on your side.`,
      },
      {
        heading: "How do you get finasteride prescribed online?",
        body: `Step one: complete a medical intake on the provider's site - health history, medications, what you've tried. Step two: a licensed provider reviews it and decides whether finasteride is appropriate (a legitimate service sometimes says no). Step three: if prescribed, medication ships to your door with ongoing access to the provider for questions and adjustments. That's the entire route at every verified provider in our <a href="/hair-loss">hair loss ranking</a>.`,
      },
      {
        heading: "How much does finasteride cost online?",
        body: `<table><tr><th>Provider</th><th>Published price</th><th>Notes</th></tr><tr><td><a href="/hair-loss/reviews/maximus">Maximus</a></td><td><strong>$34.99/mo</strong> (90-day supply)</td><td>Doctor-led; oral combo with minoxidil $59.99</td></tr><tr><td><a href="/hair-loss/reviews/petermd">PeterMD</a></td><td>$60/30 tablets (reg. $74); $90/60 - about $45/mo</td><td>Simple flat pricing</td></tr></table>Mainstream brands like Hims and Keeps also prescribe finasteride, but we haven't verified their pricing - and we don't list numbers we haven't checked. Prices as published in August 2026; confirm on each provider's site.`,
      },
      {
        heading: "What should you know before starting finasteride?",
        body: `Three honest basics: results take months and reverse if you stop (see <a href="/hair-loss/articles/how-long-hair-loss-treatment-works">how long treatment takes</a>); it's a DHT blocker, so the side-effect conversation belongs with your prescriber (our <a href="/hair-loss/articles/finasteride-side-effects">side effects guide</a> covers what's commonly discussed); and it's frequently combined with minoxidil for complementary mechanisms - see <a href="/hair-loss/articles/finasteride-and-minoxidil-together">taking finasteride and minoxidil together</a>. If a stronger blocker is on your mind, read <a href="/hair-loss/articles/dutasteride-vs-finasteride">dutasteride vs finasteride</a>.`,
      },
    ],
  },
  {
    slug: "dutasteride-online",
    title: "Dutasteride for Hair Loss: How to Get It Online in 2026",
    description:
      "Dutasteride for hair loss: how the stronger DHT blocker is prescribed off-label online, and verified prices, $34.99/month at Maximus and from $49 at Happy Head.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-08-28",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What is dutasteride and why do men switch to it?",
        body: `<div class="qa"><strong>The short answer</strong>Dutasteride blocks both forms of the DHT-converting enzyme, where finasteride targets one, and is prescribed off-label for hair loss. You can get it online through the standard telehealth route, but not every service offers it. Verified options (August 2026): oral dutasteride at Maximus for $34.99/month, or Happy Head's custom formulas built around dutasteride at $49 for the first order, then $89/month.</div>Dutasteride blocks DHT more broadly than finasteride - it inhibits both types of the converting enzyme, where finasteride targets one. It's FDA-approved for enlarged prostate and prescribed off-label for hair loss, typically for men who plateaued on finasteride or want the stronger blocker from the start under medical guidance. The full comparison is in <a href="/hair-loss/articles/dutasteride-vs-finasteride">dutasteride vs finasteride</a>.`,
      },
      {
        heading: "Can you get dutasteride prescribed online?",
        body: `Yes, through the same legitimate telehealth route as any prescription: online intake, licensed-provider review (off-label prescribing is specifically a clinical judgment call, so the review matters), medication shipped if appropriate. Not every hair-loss service offers it - dutasteride is exactly where the mainstream two-drug menus end and the wider prescription toolkits begin.`,
      },
      {
        heading: "Who offers dutasteride online?",
        body: `Two verified routes in our ranking. <a href="/hair-loss/reviews/maximus">Maximus</a> offers oral dutasteride at <strong>$34.99/month</strong> (90-day supply shipments) plus a Dut+ compounded gel at $54.99 - with a board-certified doctor reviewing every case. <a href="/hair-loss/reviews/happyhead">Happy Head</a> builds dutasteride into its personalized formulas: the Custom Topical (dutasteride 0.3% with up to 8% minoxidil) and the SuperCapsule (dutasteride + oral minoxidil), each $49 on the first order and regularly $89/month. Head-to-head: <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>. Prices as published in August 2026.`,
      },
      {
        heading: "Is dutasteride right for you?",
        body: `The honest framing: stronger DHT suppression is a bigger hammer, and whether that's right depends on your case, your history with finasteride, and a licensed provider's judgment - especially since hair-loss use is off-label. Men planning a family should raise that specifically with their prescriber. If you're earlier in the journey, start with <a href="/hair-loss/articles/does-finasteride-work">does finasteride work</a> and the full <a href="/hair-loss">provider ranking</a>.`,
      },
    ],
  },
  {
    slug: "hair-loss-treatment-cost",
    title: "Hair Loss Treatment Cost in 2026 (Verified Prices)",
    description:
      "What hair loss treatment costs online in 2026: verified published prices from $24.99/month, every plan at Maximus, Happy Head and PeterMD, compared honestly.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-08-28",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "How much does hair loss treatment cost per month?",
        body: `<div class="qa"><strong>The short answer</strong>At verified published prices (August 2026), prescription hair-loss treatment online runs about $24.99 to $89 per month. The floor is single-medication oral treatment, such as Maximus oral minoxidil at $24.99/month; the top is custom-compounded multi-active formulas, such as Happy Head at $89/month after a $49 first order. Over a year that is roughly $300 to $1,017.</div>At verified published prices, prescription hair-loss treatment online runs <strong>$24.99 to $89 per month</strong> depending on the medication and how personalized the formula is - a fraction of what most men assume. The floor is single-medication oral treatment (Maximus oral minoxidil, $24.99/month); the top is custom-compounded multi-active formulas (Happy Head, $89/month regular rate after a $49 first order). Every number on this page was checked against the provider's own published pricing in August 2026.`,
      },
      {
        heading: "What does every verified provider charge?",
        body: `<table><tr><th>Treatment</th><th>Provider</th><th>Published price</th></tr><tr><td>Oral minoxidil</td><td><a href="/hair-loss/reviews/maximus">Maximus</a></td><td><strong>$24.99/mo</strong> (90-day supply)</td></tr><tr><td>Oral finasteride</td><td><a href="/hair-loss/reviews/maximus">Maximus</a></td><td>$34.99/mo</td></tr><tr><td>Oral dutasteride</td><td><a href="/hair-loss/reviews/maximus">Maximus</a></td><td>$34.99/mo</td></tr><tr><td>Finasteride tablets</td><td><a href="/hair-loss/reviews/petermd">PeterMD</a></td><td>$60/30 (reg. $74); $90/60 - ~$45/mo</td></tr><tr><td>Minox+ compounded gel</td><td><a href="/hair-loss/reviews/maximus">Maximus</a></td><td>$44.99/mo</td></tr><tr><td>Dut+ compounded gel</td><td><a href="/hair-loss/reviews/maximus">Maximus</a></td><td>$54.99/mo</td></tr><tr><td>Oral combo (fin + minox)</td><td><a href="/hair-loss/reviews/maximus">Maximus</a></td><td>$59.99/mo</td></tr><tr><td>All-in-One Gel (4 actives)</td><td><a href="/hair-loss/reviews/maximus">Maximus</a></td><td>$64.99/mo</td></tr><tr><td>Follicure RX 3-in-1 spray</td><td><a href="/hair-loss/reviews/petermd">PeterMD</a></td><td>$70/bottle (reg. $80)</td></tr><tr><td>Custom Topical / SuperCapsule</td><td><a href="/hair-loss/reviews/happyhead">Happy Head</a></td><td>$49 first order (reg. $89/mo)</td></tr><tr><td>Dual Action set</td><td><a href="/hair-loss/reviews/happyhead">Happy Head</a></td><td>$98 first order (reg. $178)</td></tr><tr><td>ReGenX growth serum</td><td><a href="/hair-loss/reviews/petermd">PeterMD</a></td><td>$130 (reg. $160)</td></tr></table>Prices as published in August 2026 - confirm current pricing on each provider's site.`,
      },
      {
        heading: "What drives the price differences?",
        body: `Three things. Medication format: standard oral generics are the budget tier; compounded gels and custom formulas cost more because a pharmacy builds them per prescription. Personalization: <a href="/hair-loss/reviews/happyhead">Happy Head's</a> premium buys a dermatologist-directed custom formula, remade monthly. And bundling: combos like Maximus' oral combo ($59.99) or PeterMD's 3-in-1 spray ($70) cost less than buying the actives separately. What you're NOT paying for at any verified provider: office visits - the provider review is included.`,
      },
      {
        heading: "What does a year of treatment cost?",
        body: `Because hair-loss treatment is measured in months (and reverses when you stop), annual math is the honest unit: Maximus oral minoxidil runs about <strong>$300/year</strong>, its finasteride or dutasteride about $420/year, PeterMD's 60-count finasteride about $540/year, and Happy Head's custom formulas about $1,017 in year one ($49 first month + $89 thereafter, before its 20% subscription discount). Set expectations with <a href="/hair-loss/articles/how-long-hair-loss-treatment-works">how long treatment takes to work</a>, and compare everything on the <a href="/hair-loss">full ranking</a>.`,
      },
    ],
  },
  {
    slug: "finasteride-and-minoxidil-together",
    title: "Can You Take Finasteride and Minoxidil Together?",
    description:
      "Finasteride and minoxidil work through different mechanisms and are often combined under medical guidance. How the combo works, and options from $59.99.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-08-28",
    heroColor: "#FBF5EE",
    author: "Treatments Hub Staff",
    expertCommentary: { name: "Anup Patel", credentials: ["MD"], slug: "anup-patel" },
    sections: [
      {
        heading: "Can you use finasteride and minoxidil at the same time?",
        body: `<div class="qa"><strong>The short answer</strong>Yes. Under medical guidance, combining finasteride and minoxidil is one of the most common approaches in hair-loss treatment, because they work through different, complementary mechanisms: finasteride lowers DHT and minoxidil supports the growth phase. Verified combo options (August 2026) include Maximus' oral combo at $59.99/month, PeterMD's Follicure RX spray at $70 and Happy Head's custom formulas from $49.</div>Yes - under medical guidance, combining them is one of the most common approaches in hair-loss treatment, because the two work through different, complementary mechanisms: finasteride reduces DHT (the hormone driving follicle miniaturization), while minoxidil supports the growth phase of the hair cycle. One defends, one builds. A licensed provider should confirm the combination fits your health profile - that's part of every legitimate telehealth intake.<blockquote><p>"I would discuss possible changes in libido, erectile function and ejaculation before treatment. These effects were uncommon in clinical trials and often improved, but persistent symptoms after stopping have been reported, and their true frequency is uncertain. Patients should feel comfortable reporting symptoms promptly so we can reassess the medication, consider other contributing factors and discuss alternatives."</p><p>&mdash; <a href="/contributors/anup-patel">Anup Patel, MD</a>, internal medicine physician and founder of Apricove</p></blockquote>`,
      },
      {
        heading: "Is the combination better than either alone?",
        body: `The mechanisms don't overlap, which is exactly why providers so often prescribe them together rather than choosing one - each covers what the other doesn't. Individual results vary, and the deciding factors are your pattern, stage and consistency (both treatments reverse when stopped). The single-medication comparison is in <a href="/hair-loss/articles/finasteride-vs-minoxidil">finasteride vs minoxidil</a>, and timelines in <a href="/hair-loss/articles/how-long-hair-loss-treatment-works">how long treatment takes</a>.`,
      },
      {
        heading: "What are the verified combo options online?",
        body: `Three routes, all prescription, all with published prices. One pill: <a href="/hair-loss/reviews/maximus">Maximus'</a> oral combo puts finasteride and minoxidil in a single daily capsule at <strong>$59.99/month</strong> (90-day supply shipments). One spray: <a href="/hair-loss/reviews/petermd">PeterMD's Follicure RX</a> combines minoxidil, finasteride and ketoconazole in one topical at $70 per bottle. Custom: <a href="/hair-loss/reviews/happyhead">Happy Head</a> compounds multi-active formulas to your case (its versions pair dutasteride - the stronger DHT blocker - with minoxidil) from $49 for the first order. Prices as published in August 2026.`,
      },
      {
        heading: "Pill, topical, or both - how do you decide?",
        body: `Consistency wins over theoretical perfection: the best regimen is the one you'll actually follow daily for months. Men who forget twice-daily applications do better with oral routes; men who prefer localized treatment lean topical (see <a href="/hair-loss/articles/oral-minoxidil-vs-topical-minoxidil">oral vs topical minoxidil</a>). Expect an adjustment phase either way - including possible early shedding (<a href="/hair-loss/articles/minoxidil-shedding-phase">why that happens</a>). Compare all verified providers on the <a href="/hair-loss">hair loss ranking</a>, or take the head-to-head route: <a href="/hair-loss/maximus-vs-petermd">Maximus vs PeterMD</a>.`,
      },
    ],
  },
  // ───── Brand-cluster articles (is-X-legit / X-cost / X-alternatives) ─────
  // Every price below is operator-verified (Aug 2026 screenshots). Review
  // pages auto-link these via the cluster-slug pattern.
  {
    slug: "is-oak-legit",
    title: "Is Oak Legit for Hair Loss? An Honest Review (2026)",
    description:
      "Is Oak legit for hair loss? LegitScript certified, licensed US providers, a free review you pay for only if approved, and verified December 2026 prices.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What is Oak hair loss treatment?",
        body: `<div class="qa"><strong>The short answer</strong>Yes. Oak runs a legitimate telehealth flow: it displays LegitScript certification on its site, treatment is prescription-only behind a US-licensed provider who can decline, and medication ships from a licensed US pharmacy. The provider review is free and you are charged only if a doctor approves you - $0 if not. Verified plans start at $59/month (Oak's own site, read December 17, 2026).</div>Oak is a multi-category telehealth brand that treats hair loss for <strong>both men and women</strong>. Its hair-loss line covers oral minoxidil 2.5mg, oral finasteride, a compounded "Hair Solution Rx" spray combining finasteride, minoxidil and tretinoin, a women's oral compound, and minoxidil foam. You complete an online intake, a licensed provider reviews it, and approved medication ships to your door. For the full program, see our <a href="/hair-loss/reviews/oak">in-depth Oak review</a>.`,
      },
      {
        heading: "Is Oak legit and safe?",
        body: `By the signals that can be checked, yes. Oak displays <strong>LegitScript certification</strong> on its site - we saw the badge in three places (the hero, the checkout header and the footer) when we read it on December 17, 2026. Treatment is prescription-only: a provider "licensed in your state" reviews your intake and can decline it, and medication ships from a <strong>licensed US pharmacy</strong>. The review itself is free, and Oak states you are "only charged if a doctor approves" - "$0 if not approved". Contact details are published in plain sight (care@oaklovesyou.com and (435) 244-7757), alongside Terms, a Telehealth consent and a Privacy page - the governance documents a real telehealth service carries. Oak also advertises "4.8 stars" and "150,000+ patients"; those are Oak's own figures rather than an independent rating, so read them as marketing, not proof.`,
      },
      {
        heading: "Is Oak's hair loss treatment FDA-approved?",
        body: `<p>It depends on the product, which is the part worth understanding before you start.</p><ul><li><strong>Oral finasteride</strong> is <strong>FDA-approved</strong> for male pattern hair loss in men only, and it is contraindicated in pregnancy - women who are or may become pregnant must not take or even handle crushed or broken tablets, because it can harm a developing male fetus (Propecia label, revised 8/2022, read December 17, 2026; NDA 020788, first approved 1997).</li><li><strong>Topical minoxidil</strong> is <strong>FDA-approved</strong> over the counter to regrow scalp hair (DailyMed minoxidil 2% label, updated December 3, 2026, read December 17, 2026).</li><li><strong>Oral minoxidil 2.5mg</strong>, which Oak prescribes, is a blood-pressure tablet used <strong>off-label</strong> for hair loss. The approved oral product (Loniten, NDA 018154, approved 1979) is a hypertension drug with no hair-loss indication, and the brand is discontinued. The off-label use is common and provider-supervised, but it is not FDA-approved, and oral minoxidil can affect heart rate, blood pressure or fluid balance.</li><li>The <strong>Hair Solution Rx</strong> spray is a <strong>compounded</strong> mix of finasteride, minoxidil and tretinoin, and the women's oral compound is also compounded. Compounded formulas are <strong>not FDA-approved</strong> as finished combination products, which is exactly why the licensed-provider review matters.</li></ul><p>For how these actives differ, see <a href="/hair-loss/articles/finasteride-vs-minoxidil">finasteride vs minoxidil</a> and <a href="/hair-loss/articles/oral-minoxidil-vs-topical-minoxidil">oral vs topical minoxidil</a>.</p>`,
      },
      {
        heading: "How much does Oak cost?",
        body: `<p>Verified from Oak's own site (oaklovesyou.com), read December 17, 2026, with the lowest plan tier shown:</p><table><thead><tr><th>Treatment</th><th>Price (from)</th><th>FDA status</th></tr></thead><tbody><tr><td>Oral minoxidil 2.5mg</td><td><strong>$59/mo</strong></td><td>Off-label for hair loss</td></tr><tr><td>Oral finasteride</td><td><strong>$59/mo</strong></td><td>FDA-approved (men only)</td></tr><tr><td>Topical Hair Spray (Hair Solution Rx)</td><td><strong>$89/mo</strong></td><td>Compounded - not FDA-approved as a combination</td></tr><tr><td>Oral compound (women)</td><td><strong>$98/mo</strong></td><td>Compounded - not FDA-approved</td></tr></tbody></table><p>Plans start at $59/month, which works out to about <strong>$708 over a first year</strong> on the entry plan. The provider review and shipping are free, and you are charged only if a provider prescribes. The monthly prices sit above the cheapest single-generic routes elsewhere, so if the lowest sticker matters most, compare the single-active plans at <a href="/hair-loss/articles/is-maximus-legit">Maximus</a>. Confirm current pricing on Oak's site before you check out.</p>`,
      },
      {
        heading: "What couldn't we verify about Oak?",
        body: `Being specific about the gaps is part of an honest check. We read Oak's public pages, not its back office, so a few things stay unconfirmed. Oak names "a licensed US pharmacy" but does <strong>not publish the pharmacy's name or state license</strong>, so we cannot independently confirm which pharmacy dispenses. Its refund promise is clear in principle ("refunded if not approved"), but we did not see a stated refund window, cancellation terms or auto-renewal detail on the pages we read. We are also not quoting any third-party rating or complaint site here, by policy. None of these gaps points to a problem; they are simply things Oak does not put on its public pages, and they are worth asking its care team before you subscribe.`,
      },
      {
        heading: "What are Oak's pros and cons?",
        body: `<strong>Pros:</strong> it treats both men and women, which many hair clinics do not; the provider review and shipping are free, so there is no up-front cost if you are not approved; prices are published; and the legitimacy signals (LegitScript certification, licensed providers, a licensed US pharmacy, transparent contact details and published Terms) are all present. <strong>Cons:</strong> oral minoxidil is an off-label use, and the Hair Solution Rx spray and women's compound are compounded rather than FDA-approved combinations, so the medical review is doing real work; once past any intro rate the monthly prices sit above the cheapest single-generic options; and, like all hair-loss treatment, results take months and hold only while you keep using it. A temporary <a href="/hair-loss/articles/minoxidil-shedding-phase">shedding phase</a> is common when starting minoxidil.`,
      },
      {
        heading: "The verdict: is Oak legit and worth it?",
        body: `Oak is a legitimate telehealth provider: LegitScript certified, prescription-only behind a US-licensed provider who can decline, dispensing through a licensed US pharmacy, with a free review you pay for only if approved and real contact and consent pages behind it. It is a strong fit if you want one doctor-reviewed plan covering both oral and topical options, and it is one of the few that treats women as well as men. The caveats are the category's, not Oak's alone: oral minoxidil is off-label and the multi-active spray is compounded. If the lowest price per active matters more than breadth, compare <a href="/hair-loss/articles/is-happyhead-legit">Happy Head</a> and the rest of our <a href="/hair-loss">hair-loss ranking</a> first. General information, not medical advice - a licensed clinician decides what is appropriate for you.`,
      },
    ],
  },
  {
    slug: "is-maximus-legit",
    title: "Is Maximus Legit? An Honest Maximus Hair Loss Review (2026)",
    description:
      "Is Maximus legit for hair loss? Its doctor-prescribed oral and topical treatments, published prices from $24.99/mo, and the verdict.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-08-24",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What is Maximus hair treatment?",
        body: `<div class="qa"><strong>The short answer</strong>Yes. Maximus is a legitimate online men's health clinic: every hair treatment is prescription-only behind a board-certified doctor's review, its actives are established hair-loss medications, and it publishes its prices openly. Verified plans start at $24.99/month for oral minoxidil, billed as a 90-day supply.</div>Maximus is an online men's health clinic whose hair-loss program covers a wider prescription toolkit than most telehealth services: oral finasteride, oral minoxidil and oral dutasteride, plus compounded topical gels - up to an All-in-One Gel that combines dutasteride, minoxidil, tretinoin and fexofenadine in a single application. You complete a medical questionnaire online, a board-certified doctor reviews it, and approved treatment ships free and discreetly. For the full breakdown, see our <a href="/hair-loss/reviews/maximus">in-depth Maximus review</a>.`,
      },
      {
        heading: "Is Maximus legit and safe?",
        body: `By the signals that matter, yes - Maximus is a legitimate telehealth provider. Every treatment is prescription-only and gated behind a review by a <strong>board-certified doctor</strong>, its actives are established hair-loss medications (finasteride is FDA-approved for male pattern hair loss, topical minoxidil is FDA-approved, and oral minoxidil and dutasteride are prescribed off-label under medical supervision), and it publishes its prices openly - a transparency signal plenty of competitors avoid. Safety still depends on the medication fitting you personally, which is exactly what the doctor review is for.`,
      },
      {
        heading: "How much does Maximus cost?",
        body: `Verified from Maximus' published pricing (August 2026), billed as a 90-day supply: oral minoxidil is <strong>$24.99/month</strong> - its most affordable entry point - oral finasteride and oral dutasteride are $34.99/month each, the topical gels run $44.99-$54.99/month, the oral minoxidil + dutasteride combination is $59.99/month, and the flagship All-in-One Gel is $64.99/month, which works out to about $2 a day. The full price list, and how it compares to other providers, is in our <a href="/hair-loss/articles/maximus-cost">Maximus cost guide</a>.`,
      },
      {
        heading: "What are Maximus' pros and cons?",
        body: `<strong>Pros:</strong> the broadest prescription toolkit in our ranking (including dutasteride and oral minoxidil), a genuinely accessible $24.99/month entry price, board-certified doctor oversight, and free discreet shipping. <strong>Cons:</strong> plans are billed as a 90-day supply rather than month-to-month, it's built for men only, and - like all hair-loss treatment - results require ongoing use. If you're a woman looking for treatment, see <a href="/hair-loss/articles/hair-loss-treatment-for-women">hair-loss treatment for women</a> or <a href="/hair-loss/reviews/happyhead">Happy Head</a>, which serves both.`,
      },
      {
        heading: "The verdict: is Maximus worth it?",
        body: `For men who want prescription-strength options beyond the basics - especially dutasteride or a multi-active topical - Maximus is one of the strongest choices online, at prices that undercut much of the field. Start with our <a href="/hair-loss/reviews/maximus">full Maximus review</a>, or see how it stacks up head to head in <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>. This article is general information, not medical advice - a licensed clinician determines what's appropriate for you.`,
      },
    ],
  },
  {
    slug: "maximus-cost",
    title: "Maximus Hair Loss Cost: 2026 Price List From $24.99/mo",
    description:
      "Maximus cost, verified for 2026: oral minoxidil $24.99/mo, finasteride $34.99, dutasteride $34.99, All-in-One Gel $64.99 - plus how 90-day billing works.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-08-24",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What does Maximus charge? (price list verified August 2026)",
        body: `<div class="qa"><strong>The short answer</strong>Maximus' hair-loss plans, verified from its published pricing in August 2026 and billed as 90-day supplies, run from $24.99/month for oral minoxidil to $64.99/month for the All-in-One Gel. Oral finasteride and oral dutasteride are $34.99/month each, the topical gels $44.99 to $54.99, and the oral combo $59.99. The price includes the doctor review and free discreet shipping.</div>Every price below comes from Maximus' own published pricing, and all plans are billed as a 90-day supply:<table><thead><tr><th>Treatment</th><th>Price</th><th>Actives</th></tr></thead><tbody><tr><td>Oral Minoxidil</td><td><strong>$24.99/mo</strong></td><td>Minoxidil (its most affordable option)</td></tr><tr><td>Oral Finasteride</td><td>$34.99/mo</td><td>Finasteride</td></tr><tr><td>Oral Dutasteride</td><td>$34.99/mo</td><td>Dutasteride</td></tr><tr><td>Minoxidil+ Gel</td><td>$44.99/mo</td><td>Minoxidil, tretinoin, fexofenadine</td></tr><tr><td>Dutasteride+ Gel</td><td>$54.99/mo</td><td>Dutasteride, tretinoin, fexofenadine</td></tr><tr><td>Oral Minoxidil + Dutasteride</td><td>$59.99/mo</td><td>Both orals combined</td></tr><tr><td>All-in-One Gel</td><td>$64.99/mo</td><td>Dutasteride, minoxidil, tretinoin, fexofenadine</td></tr></tbody></table>`,
      },
      {
        heading: "What's included in the price?",
        body: `The monthly rate covers the medication, the board-certified doctor review of your questionnaire, and free discreet shipping - there's no separate consultation or membership fee in the published pricing. Prescription treatments still require the doctor to approve you as a candidate.`,
      },
      {
        heading: "How does the 90-day billing work?",
        body: `Maximus quotes prices per month but supplies and bills in 90-day cycles - so the $24.99/month oral minoxidil arrives as a three-month supply. The per-month math is honest, but plan for the larger upfront charge rather than a small monthly one. That structure is common for prescription subscriptions and cuts down shipping churn; it's just worth knowing before checkout.`,
      },
      {
        heading: "What is the cheapest way to start with Maximus?",
        body: `At <strong>$24.99/month, oral minoxidil is the lowest-cost entry point</strong> - and for many men a reasonable first step, since minoxidil promotes regrowth without affecting hormones. If DHT is the driver of your loss, finasteride or dutasteride at $34.99/month targets the cause directly - our <a href="/hair-loss/articles/dutasteride-vs-finasteride">dutasteride vs finasteride guide</a> explains the difference. The doctor review determines which route fits your case.`,
      },
      {
        heading: "How does Maximus pricing compare?",
        body: `Against the field: <a href="/hair-loss/reviews/happyhead">Happy Head</a>'s flagship products are $49 on the first order and $89/month at the regular rate - so Maximus' single-active treatments ($24.99-$34.99) undercut it, while Happy Head competes on personalized multi-active formulas. Mainstream options like Hims and Keeps don't publish comparable verified pricing on our pages yet - we list prices only after verifying them. Head-to-heads: <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>, <a href="/hair-loss/hims-vs-maximus">Hims vs Maximus</a>, <a href="/hair-loss/keeps-vs-maximus">Keeps vs Maximus</a>.`,
      },
      {
        heading: "Is the $64.99 All-in-One Gel worth it?",
        body: `The All-in-One Gel is Maximus' strongest topical: dutasteride, minoxidil, tretinoin and fexofenadine in one application, at about $2 a day. Whether it's worth 2.6x the oral minoxidil price depends on your case - a multi-active topical targets several mechanisms at once while minimizing systemic exposure, which is exactly the argument for compounded topicals generally. It's a question worth putting to the reviewing doctor rather than deciding from a pricing page. Full program details in our <a href="/hair-loss/reviews/maximus">Maximus review</a>.`,
      },
    ],
  },
  {
    slug: "maximus-alternatives",
    title: "Best Maximus Alternatives for Hair Loss in 2026 (Compared)",
    description:
      "Looking for a Maximus alternative? Compare Happy Head, Hims, Keeps and Ro on treatments, verified pricing and who each fits - including options for women.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-08-24",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Why look for a Maximus alternative?",
        body: `<div class="qa"><strong>The short answer</strong>The strongest Maximus alternative is Happy Head if you want a personalized compounded formula or you are a woman, since Maximus treats men only: $49 on the first order, regularly $89/month. Hims, Keeps and Ro cover the basics (finasteride and minoxidil) with a narrower toolkit, and we have not verified their current pricing.</div>Maximus tops our <a href="/hair-loss">hair-loss ranking</a> for men who want a broad prescription toolkit at verified prices from $24.99/month. But it isn't built for everyone: it's men-only, its plans bill as 90-day supplies, and some people specifically want a personalized compounded formula or a familiar mainstream brand. Here's how the real alternatives compare.`,
      },
      {
        heading: "Is Happy Head the best Maximus alternative for personalized formulas, and for women?",
        body: `<a href="/hair-loss/reviews/happyhead">Happy Head</a> is dermatologist-founded and builds custom prescription formulas - its Custom Topical combines dutasteride 0.3%, minoxidil 8%, retinoic acid and hydrocortisone, and its 3-in-1 SuperCapsule pairs dutasteride 0.5mg with minoxidil 1.25mg and vitamin D3. Verified pricing: <strong>$49 first order</strong> on either flagship (regularly $89/month), or both bundled at $98 (regularly $178). Crucially, it serves <strong>both men and women</strong> - the single biggest gap in Maximus' offer. Head to head: <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>.`,
      },
      {
        heading: "Is Hims a good Maximus alternative for mainstream familiarity?",
        body: `<a href="/hair-loss/reviews/hims">Hims</a> is the most recognizable name in men's telehealth, offering prescription finasteride and minoxidil through a simple online flow. The toolkit is narrower than Maximus' - dutasteride and compounded topicals aren't its core offer - and we haven't verified its current hair pricing, so check its site. Comparison: <a href="/hair-loss/hims-vs-maximus">Hims vs Maximus</a>.`,
      },
      {
        heading: "Is Keeps a good Maximus alternative if you only want the generic basics?",
        body: `Keeps focuses on generic finasteride and minoxidil at budget positioning, plus hair-care add-ons like ketoconazole shampoo. If all you want is the two proven basics and the lowest sticker, it's a fair route - just know there's nowhere to go inside Keeps if first-line treatment underdelivers. We haven't verified its current pricing. Comparison: <a href="/hair-loss/keeps-vs-maximus">Keeps vs Maximus</a>.`,
      },
      {
        heading: "Is Ro a good Maximus alternative if you want one platform for many things?",
        body: `Ro offers finasteride and minoxidil inside a large multi-category telehealth platform - convenient if you already use it for other care. For hair specifically, dedicated providers offer deeper toolkits. Comparison: <a href="/hair-loss/ro-vs-maximus">Ro vs Maximus</a>.`,
      },
      {
        heading: "Which Maximus alternative should you pick?",
        body: `<table><thead><tr><th>Provider</th><th>Best for</th><th>Verified pricing</th></tr></thead><tbody><tr><td>Maximus</td><td>Men wanting the widest prescription toolkit</td><td>From $24.99/mo (90-day supply)</td></tr><tr><td>Happy Head</td><td>Personalized formulas; men and women</td><td>$49 first order, reg $89/mo</td></tr><tr><td>Hims</td><td>Mainstream basics</td><td>Not yet verified</td></tr><tr><td>Keeps</td><td>Budget generics</td><td>Not yet verified</td></tr><tr><td>Ro</td><td>Multi-category convenience</td><td>Not yet verified</td></tr></tbody></table>If personalization or treatment for women is the priority, Happy Head is the strongest alternative; if you just want the basics cheaper, compare Keeps. Start from our <a href="/hair-loss">full ranking</a>. General information, not medical advice.`,
      },
    ],
  },
  {
    slug: "is-petermd-legit",
    title: "Is PeterMD Legit for Hair Loss? An Honest Review (2026)",
    description:
      "Is PeterMD legit? Its physician-prescribed hair-loss line: finasteride from $60 per 30 tablets and the Follicure RX 3-in-1 topical. Verified prices and verdict.",
    category: "Advice",
    readTime: "5 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-08-24",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What is PeterMD's hair loss treatment?",
        body: `<div class="qa"><strong>The short answer</strong>Yes. PeterMD is a legitimate men's telehealth clinic: its hair treatments are prescription-only behind a physician review, the actives are established hair-loss medications, and it publishes real prices with the regular rate shown next to promotions. Finasteride 1mg is $60 per 30 tablets (regularly $74) and the Follicure RX 3-in-1 spray is $70, verified August 2026. Its third-party review footprint is still too small to weigh.</div>PeterMD is a men's telehealth clinic whose hair-loss line is deliberately simple: oral finasteride 1mg, and Follicure RX - a prescription topical spray combining minoxidil, finasteride and ketoconazole in one daily formula. Everything is physician-prescribed and shipped discreetly to your door. Full details in our <a href="/hair-loss/reviews/petermd">PeterMD hair review</a>.`,
      },
      {
        heading: "Is PeterMD legit and safe?",
        body: `By the checkable signals, yes: treatment is prescription-only behind a physician review, its actives are established hair-loss medications (finasteride is FDA-approved for male pattern hair loss; topical minoxidil is FDA-approved; ketoconazole is a widely used antifungal often added for scalp health), and it publishes real prices with the regular rate shown next to promotions - a transparency signal we weight heavily. Its third-party review footprint is still small and early, so we don't weigh it either way yet. As with any prescription treatment, suitability depends on your case - that's what the physician review is for.`,
      },
      {
        heading: "How much does PeterMD hair treatment cost?",
        body: `Verified from PeterMD's published pricing (August 2026): finasteride 1mg is <strong>$60 for 30 tablets</strong> (regularly $74) or $90 for 60 (regularly $110) - about $45/month at the 60-count rate. The Follicure RX 3-in-1 spray is <strong>$70 per 50mL bottle</strong> (regularly $80), or $140 for two. The full breakdown: <a href="/hair-loss/articles/petermd-cost">PeterMD cost guide</a>.`,
      },
      {
        heading: "What are PeterMD's pros and cons?",
        body: `<strong>Pros:</strong> clear published pricing, the only ketoconazole-containing 3-in-1 topical in our ranking, physician-prescribed process, discreet delivery. <strong>Cons:</strong> a narrower menu than the leaders (no dutasteride or oral minoxidil published), men-only, and a review footprint too thin to weigh. For the head-to-heads, see <a href="/hair-loss/maximus-vs-petermd">Maximus vs PeterMD</a> and <a href="/hair-loss/happyhead-vs-petermd">Happy Head vs PeterMD</a>.`,
      },
      {
        heading: "The verdict: is PeterMD worth it?",
        body: `PeterMD is a legitimate, simple route to standard finasteride and a distinctive 3-in-1 topical at honest prices. Men wanting more treatment options should compare <a href="/hair-loss/reviews/maximus">Maximus</a>; anyone wanting a personalized formula - or treatment for women - should look at <a href="/hair-loss/reviews/happyhead">Happy Head</a>. General information, not medical advice.`,
      },
    ],
  },
  {
    slug: "petermd-cost",
    title: "PeterMD Hair Loss Cost: 2026 Prices (Finasteride From $60)",
    description:
      "How much does PeterMD cost for hair loss? Verified 2026 prices: finasteride 1mg $60 per 30 tablets (reg $74), $90 per 60, Follicure RX spray $70 (reg $80).",
    category: "Advice",
    readTime: "4 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-08-24",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What does PeterMD charge for hair loss? (price list verified August 2026)",
        body: `<div class="qa"><strong>The short answer</strong>PeterMD's hair-loss prices, verified in August 2026: finasteride 1mg is $60 for 30 tablets (regularly $74) or $90 for 60 (regularly $110), about $45/month at the 60-count rate, and the Follicure RX 3-in-1 spray is $70 per 50mL bottle (regularly $80) or $140 for two. Prices are per supply rather than a monthly subscription.</div><table><thead><tr><th>Product</th><th>Price</th><th>Regular</th><th>Notes</th></tr></thead><tbody><tr><td>Finasteride 1mg, 30 tablets</td><td><strong>$60</strong></td><td>$74</td><td>About a month at one a day</td></tr><tr><td>Finasteride 1mg, 60 tablets</td><td><strong>$90</strong></td><td>$110</td><td>About $45/month - the better rate</td></tr><tr><td>ReGenX Bundle</td><td><strong>$130</strong></td><td>$160</td><td>Confirm current bundle contents on site</td></tr><tr><td>Follicure RX 3-in-1 spray, 50mL</td><td><strong>$70</strong></td><td>$80</td><td>Minoxidil + finasteride + ketoconazole</td></tr><tr><td>Follicure RX, 2 x 50mL</td><td><strong>$140</strong></td><td>$160</td><td></td></tr></tbody></table>Prices are per supply rather than a monthly subscription quote - the 60-count finasteride is the cheapest per-tablet route.`,
      },
      {
        heading: "How does PeterMD pricing compare?",
        body: `On standard finasteride, <a href="/hair-loss/reviews/maximus">Maximus</a> is cheaper month to month ($34.99/mo, billed as 90-day supplies) vs PeterMD's ~$45-$60/month equivalent. On flagship topicals the field converges: PeterMD's Follicure RX $70, Maximus' All-in-One Gel $64.99/mo, <a href="/hair-loss/reviews/happyhead">Happy Head</a>'s Custom Topical $49 first order then $89/mo. What PeterMD uniquely publishes is ketoconazole in the topical formula. Head to head: <a href="/hair-loss/maximus-vs-petermd">Maximus vs PeterMD</a>.`,
      },
      {
        heading: "Is PeterMD worth the cost?",
        body: `Worth it if you want standard finasteride with a clear sticker price, or specifically the minoxidil + finasteride + ketoconazole combination in one spray. If treatment breadth or the lowest single-active price is the goal, compare <a href="/hair-loss/articles/petermd-alternatives">the alternatives</a>. General information, not medical advice.`,
      },
    ],
  },
  {
    slug: "petermd-alternatives",
    title: "Best PeterMD Alternatives for Hair Loss in 2026 (Compared)",
    description:
      "Looking for a PeterMD alternative? Compare Maximus, Happy Head, Hims and Keeps on verified pricing, treatment range and fit - including options for women.",
    category: "Advice",
    readTime: "4 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-08-24",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Why look for a PeterMD alternative?",
        body: `<div class="qa"><strong>The short answer</strong>The main PeterMD alternatives are Maximus, with the broadest menu and the lowest single-active prices (oral minoxidil $24.99/month, finasteride or dutasteride $34.99/month, verified August 2026), and Happy Head, which compounds personalized formulas and treats women ($49 first order, then $89/month). Hims and Keeps cover the mainstream basics, but we have not verified their pricing.</div>PeterMD's hair line is simple and honestly priced - finasteride from $60/30 tablets and the Follicure RX 3-in-1 spray at $70 - but its menu is narrow (no dutasteride or oral minoxidil published), it's men-only, and some people want a personalized formula. Here's how the field compares, using verified prices wherever we have them.`,
      },
      {
        heading: "Is Maximus the best PeterMD alternative for treatment range and price?",
        body: `<a href="/hair-loss/reviews/maximus">Maximus</a> tops our ranking: oral minoxidil $24.99/month, finasteride or dutasteride $34.99/month, topical gels up to the four-active All-in-One at $64.99 - all verified. If PeterMD's two-product lineup feels limiting, this is the upgrade path. Head to head: <a href="/hair-loss/maximus-vs-petermd">Maximus vs PeterMD</a>.`,
      },
      {
        heading: "Is Happy Head the best PeterMD alternative for personalization, and for women?",
        body: `<a href="/hair-loss/reviews/happyhead">Happy Head</a> compounds custom formulas (8% minoxidil, dutasteride options) after a dermatologist-directed review, and serves both men and women - $49 on the first order, regularly $89/month. Head to head: <a href="/hair-loss/happyhead-vs-petermd">Happy Head vs PeterMD</a>.`,
      },
      {
        heading: "Which PeterMD alternative should you pick?",
        body: `<table><thead><tr><th>If you want...</th><th>Pick</th><th>Verified pricing</th></tr></thead><tbody><tr><td>Simple finasteride + a ketoconazole topical</td><td>PeterMD</td><td>From $60/30 tablets</td></tr><tr><td>Lowest single-active prices, widest menu</td><td>Maximus</td><td>From $24.99/mo</td></tr><tr><td>Personalized formula, or you're a woman</td><td>Happy Head</td><td>$49 first order, reg $89/mo</td></tr><tr><td>Mainstream basics</td><td>Hims / Keeps</td><td>Not yet verified</td></tr></tbody></table>Start from our <a href="/hair-loss">full hair-loss ranking</a>. General information, not medical advice.`,
      },
    ],
  },
  {
    slug: "is-happyhead-legit",
    title: "Is Happy Head Legit? An Honest Happy Head Review (2026)",
    description:
      "Is Happy Head legit? The dermatologist-founded service examined - custom formulas, verified $49 first-order pricing, and the verdict.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-08-24",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What is Happy Head?",
        body: `<div class="qa"><strong>The short answer</strong>Yes. Happy Head is a legitimate, dermatologist-founded telehealth service: prescriptions go through a licensed medical review, its actives are established hair-loss medications, and it serves both men and women. Verified pricing (August 2026) is $49 on the first order and $89/month at the regular rate.</div>Happy Head is a dermatologist-founded telehealth service (based in Santa Monica, California) built around personalized prescription hair-loss formulas for <strong>both men and women</strong>. Its flagship products are the Custom Topical - dutasteride 0.3%, minoxidil 8%, retinoic acid 0.001% and hydrocortisone 1% in one solution - and the 3-in-1 Daily SuperCapsule combining dutasteride 0.5mg, minoxidil 1.25mg and vitamin D3. Formulas are compounded fresh and delivered monthly. Full details in our <a href="/hair-loss/reviews/happyhead">in-depth Happy Head review</a>.`,
      },
      {
        heading: "Is Happy Head legit and safe?",
        body: `Yes - by the checkable signals, Happy Head is a legitimate provider. It's founded by dermatologists, prescriptions go through a licensed medical review with a free online consultation, its actives are established hair-loss medications (finasteride and topical minoxidil are FDA-approved; dutasteride and oral minoxidil are prescribed off-label under supervision), and it publishes real prices. It also advertises a 6-month growth guarantee, whose terms you should read on their site before counting on it.`,
      },
      {
        heading: "Is Happy Head a scam?",
        body: `No. The markers that separate a real provider from a scam are all present and checkable: dermatologist founders, a licensed medical review before any prescription, established actives (FDA-approved finasteride and topical minoxidil, with dutasteride and oral minoxidil prescribed off-label under supervision), and published prices. The sensible precautions are the same as for any subscription telehealth service: read the 6-month growth guarantee's terms on its site before counting on it, and note the regular price that applies after the $49 first-order rate - both are covered in <a href="/hair-loss/articles/happyhead-cost">how much Happy Head costs</a>.`,
      },
      {
        heading: "How much does Happy Head cost?",
        body: `Verified from Happy Head's published pricing (August 2026): the Custom Topical and the SuperCapsule are each <strong>$49 on the first order</strong> and <strong>$89/month at the regular rate</strong>; the Dual Action Bundle (both together) is $98 first order, regularly $178. Subscribing saves 20%. The full breakdown - including how it compares to Maximus - is in our <a href="/hair-loss/articles/happyhead-cost">Happy Head cost guide</a>.`,
      },
      {
        heading: "What are Happy Head's pros and cons?",
        body: `<strong>Pros:</strong> genuinely personalized prescription formulas, treatment for both men and women, high-strength 8% topical minoxidil, dermatologist-founded, and clear published pricing. <strong>Cons:</strong> the $49 price is a first-order promotion - the regular rate is $89/month, roughly double Maximus' single-active treatments - and, like all prescription hair-loss care, it requires a medical review and ongoing use. For the male-focused budget comparison, see <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>.`,
      },
      {
        heading: "The verdict: is Happy Head worth it?",
        body: `If you want a formula built for you - or you're a woman, whom most men's hair clinics simply don't serve - Happy Head is one of the strongest options online, and the $49 first order is a low-risk way to start. If budget over the long run matters more than personalization, compare Maximus' $24.99-$34.99 single-active plans first. General information, not medical advice.`,
      },
    ],
  },
  {
    slug: "happyhead-cost",
    title: "Happy Head Cost 2026: $49 First Order, $89 After",
    description:
      "Happy Head cost, verified for 2026: Custom Topical and SuperCapsule $49 first order (reg $89/mo), Dual Action Bundle $98 (reg $178), 20% off when you subscribe.",
    category: "Advice",
    readTime: "5 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-08-24",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What does Happy Head charge? (price list verified August 2026)",
        body: `<div class="qa"><strong>The short answer</strong>Happy Head's Custom Topical and SuperCapsule are each $49 on the first order and $89/month at the regular rate; the Dual Action Bundle of both is $98 on the first order, regularly $178. Subscribing saves 20%. Verified from Happy Head's published pricing in August 2026; the number to budget for is the $89/month regular rate.</div><table><thead><tr><th>Product</th><th>First order</th><th>Regular</th><th>What's in it</th></tr></thead><tbody><tr><td>Custom Topical</td><td><strong>$49</strong></td><td>$89/mo</td><td>Dutasteride 0.3%, minoxidil 8%, retinoic acid 0.001%, hydrocortisone 1%</td></tr><tr><td>3-in-1 Daily SuperCapsule</td><td><strong>$49</strong></td><td>$89/mo</td><td>Dutasteride 0.5mg, minoxidil 1.25mg, vitamin D3</td></tr><tr><td>Dual Action Bundle (both)</td><td><strong>$98</strong></td><td>$178/mo</td><td>Topical + oral together - "Dr. Ben's Pick"</td></tr></tbody></table>Subscribing saves 20%, and the company advertises a 6-month growth guarantee - read its terms on their site.`,
      },
      {
        heading: "What is the honest math on the promo vs the regular price?",
        body: `The $49 first-order price is real, but the number to budget for is the <strong>$89/month regular rate</strong> - that's what month two onward costs on a single product. Over a first year on one flagship product, that's roughly $49 + 11 x $89 with monthly delivery, before the 20% subscription savings. We always show promotional prices next to the regular rate so there are no surprises - the same standard we hold every provider to.`,
      },
      {
        heading: "What do you get for the price?",
        body: `Unlike generic one-size products, Happy Head's formulas are compounded fresh monthly and personalized after a dermatologist-directed review - the free online consultation is included. The topical's 8% minoxidil concentration is notably above the 5% typical of over-the-counter products, and the multi-active approach (DHT blocker + growth stimulant + absorption support) is the core of what you're paying for.`,
      },
      {
        heading: "How does Happy Head compare with Maximus on price?",
        body: `<a href="/hair-loss/reviews/maximus">Maximus</a> undercuts Happy Head on single actives - oral minoxidil $24.99/month and finasteride or dutasteride $34.99/month (billed as 90-day supplies) - while Happy Head's argument is the personalized multi-active formula and its coverage of women. At the bundle level they converge: Happy Head's Dual Action at $98 first order vs Maximus' oral combo at $59.99 or All-in-One Gel at $64.99. The full matchup: <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>.`,
      },
      {
        heading: "Is Happy Head worth the cost?",
        body: `Worth it if personalization, the 8% topical strength, or treatment for women is what you need - those are things the budget options genuinely don't offer. If you just want standard finasteride or minoxidil as cheaply as possible, compare <a href="/hair-loss/articles/maximus-alternatives">the alternatives</a> first. Our <a href="/hair-loss/reviews/happyhead">full Happy Head review</a> has the complete picture. General information, not medical advice.`,
      },
    ],
  },
  {
    slug: "happyhead-alternatives",
    title: "Best Happy Head Alternatives in 2026 (Compared Honestly)",
    description:
      "Looking for a Happy Head alternative? Compare Maximus, Hims, Keeps and Ro on treatments, verified pricing and fit, including the honest answer for women.",
    category: "Advice",
    readTime: "5 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-08-24",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Why look for a Happy Head alternative?",
        body: `<div class="qa"><strong>The short answer</strong>For men, Maximus is the strongest Happy Head alternative on price and treatment range: oral minoxidil $24.99/month and finasteride or dutasteride $34.99/month, verified August 2026. Hims, Keeps and Ro cover the basics without personalization. For women the honest answer is that most online hair-loss clinics treat men only, so the real alternatives are few.</div>Happy Head earns its place in our <a href="/hair-loss">ranking</a> on personalization - but its $89/month regular rate (after the $49 first order) is roughly double what single-active treatment costs elsewhere, and some people simply don't need a custom formula. Here's the honest field.`,
      },
      {
        heading: "Is Maximus the best Happy Head alternative for men?",
        body: `<a href="/hair-loss/reviews/maximus">Maximus</a> is our top-ranked provider for men: oral minoxidil at a verified <strong>$24.99/month</strong>, finasteride or dutasteride at $34.99, up to an All-in-One topical (dutasteride, minoxidil, tretinoin, fexofenadine) at $64.99 - all doctor-prescribed with free discreet shipping. What it doesn't do: treat women, or compound a formula personalized to you. Head to head: <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>.`,
      },
      {
        heading: "How do Hims, Keeps and Ro compare as Happy Head alternatives?",
        body: `All three offer the proven basics (finasteride, minoxidil) through simple online flows: <a href="/hair-loss/reviews/hims">Hims</a> with the biggest brand, Keeps with budget generics, Ro inside a multi-category platform. None matches Happy Head's personalization or women's coverage, and we haven't verified current pricing at any of the three - check their sites. Comparisons: <a href="/hair-loss/hims-vs-happy-head">Hims vs Happy Head</a>, <a href="/hair-loss/keeps-vs-happy-head">Keeps vs Happy Head</a>, <a href="/hair-loss/ro-vs-happy-head">Ro vs Happy Head</a>.`,
      },
      {
        heading: "What is the honest answer for women?",
        body: `Here's the uncomfortable truth about "alternatives": most online hair-loss clinics - Maximus included - treat men only. If you're a woman, Happy Head's dermatologist-directed formulas (which can include actives like spironolactone) make it one of the few full-service prescription options in this ranking, and the real alternatives are fewer than the listicles suggest. Start with <a href="/hair-loss/articles/hair-loss-treatment-for-women">hair-loss treatment for women</a> for the medication-level picture.`,
      },
      {
        heading: "Which Happy Head alternative should you pick?",
        body: `<table><thead><tr><th>If you want...</th><th>Pick</th><th>Verified pricing</th></tr></thead><tbody><tr><td>Lowest price on single actives (men)</td><td>Maximus</td><td>From $24.99/mo</td></tr><tr><td>Personalized formula, or you're a woman</td><td>Happy Head</td><td>$49 first order, reg $89/mo</td></tr><tr><td>A familiar mainstream brand</td><td>Hims</td><td>Not yet verified</td></tr><tr><td>Cheapest generics, nothing more</td><td>Keeps</td><td>Not yet verified</td></tr></tbody></table>Our <a href="/hair-loss">full ranking</a> has the complete picture. General information, not medical advice.`,
      },
    ],
  },
  {
    slug: "how-to-stop-hair-loss",
    title: "How to Stop Hair Loss: Treatments That Actually Work in 2026",
    description:
      "A practical guide to slowing and reversing hair loss - the proven treatments (finasteride, minoxidil, dutasteride), how they work, and how to start online.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-07-20",
    updatedAt: UPDATED,
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Why does hair loss happen?",
        body: `<div class="qa"><strong>The short answer</strong>The treatments with real evidence for pattern hair loss are finasteride and dutasteride, prescription medicines that lower DHT, and minoxidil, which supports the growth phase; they are often combined under medical guidance. Starting early protects the most hair, results typically take 3 to 6 months, and stopping generally reverses the gains. You can start through a telehealth provider after a licensed clinician reviews your intake.</div>The most common cause of hair loss in men - and a frequent cause in women - is androgenetic alopecia, better known as male- or female-pattern hair loss. It's driven largely by DHT (dihydrotestosterone), a hormone that gradually shrinks hair follicles over time, leading to thinning, a receding hairline, or a widening part. Genetics play a big role, which is why pattern hair loss often runs in families. The good news: because the process is gradual, starting treatment early gives you the best chance to keep the hair you have.`,
      },
      {
        heading: "Which treatments are proven to help?",
        body: `Most evidence-based hair-loss treatment comes down to a few actives. <strong>Finasteride</strong> and <strong>dutasteride</strong> are prescription medicines that lower DHT to slow loss and help regrow hair. <strong>Minoxidil</strong> is a topical (and sometimes oral) treatment that supports growth through a separate mechanism, and is the active many people know from over-the-counter products. These are often combined under medical guidance. For a side-by-side look, read <a href="/hair-loss/articles/finasteride-vs-minoxidil">finasteride vs minoxidil</a>.`,
      },
      {
        heading: "How do you start treatment online?",
        body: `You no longer need an in-person visit to get started. Telehealth providers let you complete a short medical intake, have a licensed clinician review it, and - if appropriate - ship prescription treatment to your door. Providers differ in what they offer and who they serve: see our ranked <a href="/hair-loss">best hair-loss providers</a>, or compare two directly in <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>.`,
      },
      {
        heading: "What should you realistically expect?",
        body: `Hair-loss treatment rewards patience. It typically takes several months of consistent use - often 3 to 6 - before visible changes appear, and it's normal to see some early shedding as new growth cycles begin. Because these treatments work by maintaining an active growth environment, stopping them generally reverses the gains. For the full timeline, read <a href="/hair-loss/articles/how-long-hair-loss-treatment-works">how long hair-loss treatment takes to work</a>.`,
      },
      {
        heading: "When should you talk to a professional?",
        body: `Sudden, patchy, or unusual hair loss - or loss with other symptoms - can have causes beyond pattern baldness and is worth discussing with a clinician. A licensed provider can confirm what's going on and recommend a treatment plan that fits you. This guide is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "finasteride-vs-minoxidil",
    title: "Finasteride vs Minoxidil: Which Is Right for You?",
    description:
      "How finasteride and minoxidil differ, whether to use them together, side effects to know, and how to choose the right hair-loss treatment for you.",
    category: "Comparison",
    readTime: "6 min read",
    publishedAt: "2026-07-14",
    updatedAt: UPDATED,
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "How does each one work?",
        body: `<div class="qa"><strong>The short answer</strong>Finasteride is an oral prescription that lowers DHT, the hormone behind pattern hair loss; minoxidil supports the growth phase of the hair cycle and is available over the counter as a topical. Because they work through different mechanisms, many plans use both. Finasteride is generally for men, while certain minoxidil formulas are used by women.</div>Finasteride is an oral prescription that lowers DHT, the hormone behind pattern hair loss, tackling the root cause. Minoxidil works differently - applied to the scalp (or taken orally by prescription), it supports the growth phase of the hair cycle. Because they act through separate mechanisms, they're frequently used together.`,
      },
      {
        heading: "What are the key differences?",
        body: `Finasteride is prescription-only and generally used by men (it isn't recommended for most women, especially during pregnancy). Minoxidil is available over the counter at 5% and, by prescription, at higher strengths or combined with other actives - and certain minoxidil formulas are used by women. Finasteride is a daily tablet; minoxidil is usually a topical you apply to the scalp.`,
      },
      {
        heading: "Can you use them together?",
        body: `Yes - many effective plans combine finasteride and minoxidil, and some providers offer formulas that blend multiple actives into a single topical. A clinician can advise whether a combination is right for you and at what strengths. See how leading providers approach this in our <a href="/hair-loss">provider rankings</a>.`,
      },
      {
        heading: "What side effects should you know about?",
        body: `Both treatments are generally well tolerated, but each can have side effects. Finasteride can, in a minority of men, cause sexual side effects; minoxidil can cause scalp irritation or unwanted facial hair with topical use. A licensed provider reviews your history and helps weigh the benefits and risks for your situation.`,
      },
      {
        heading: "Which should you choose?",
        body: `There's no single right answer - it depends on your goals, whether you prefer oral or topical, and a clinician's assessment. Many people start with both. If you want a tailored plan, providers like <a href="/hair-loss/reviews/happyhead">Happy Head</a> build personalized topical formulas, while <a href="/hair-loss/reviews/maximus">Maximus</a> offers a broad set of oral and topical prescription options.`,
      },
    ],
  },
  {
    slug: "does-finasteride-work",
    title: "Does Finasteride Really Work for Hair Loss?",
    description:
      "What finasteride does, what to realistically expect, how long it takes, who it's for, and the difference between oral and topical finasteride.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-07-08",
    updatedAt: UPDATED,
    heroColor: "#FBF3EE",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "What does finasteride do?",
        body: `<div class="qa"><strong>The short answer</strong>Yes, for many men. Finasteride lowers DHT, the hormone that shrinks follicles in pattern hair loss, which slows or stops the loss and helps some men regrow hair. It works best when started early, takes roughly 3 to 6 months to show changes, and is a maintenance treatment: the benefits fade if you stop.</div>Finasteride reduces the body's production of DHT, the hormone that gradually shrinks hair follicles in pattern hair loss. By lowering DHT, it slows the loss and, for many men, helps regrow some hair over time. It targets the underlying hormonal driver rather than just supporting growth.`,
      },
      {
        heading: "What should you realistically expect?",
        body: `For many men, finasteride helps slow or stop hair loss and can lead to some regrowth, though results vary from person to person. It tends to work best when started early, before significant loss. It's a maintenance treatment: benefits are sustained with continued use and generally fade if you stop.`,
      },
      {
        heading: "How long does finasteride take to work?",
        body: `Finasteride isn't an overnight fix. Most people need several months of daily use - commonly 3 to 6 months - before noticing changes, with fuller results developing over a year. Some early shedding as the hair cycle resets is normal. Read more on the <a href="/hair-loss/articles/how-long-hair-loss-treatment-works">hair-loss treatment timeline</a>.`,
      },
      {
        heading: "Oral or topical finasteride: what is the difference?",
        body: `Finasteride comes as an oral tablet and, increasingly, as a topical applied to the scalp - sometimes blended with minoxidil. Topical formulas aim to limit how much of the medicine reaches the rest of the body. Providers like <a href="/hair-loss/reviews/happyhead">Happy Head</a> offer customizable topical options, while <a href="/hair-loss/reviews/maximus">Maximus</a> offers oral finasteride and dutasteride plus a compounded topical.`,
      },
      {
        heading: "Is it right for you?",
        body: `Finasteride is generally used by men and isn't recommended for most women, especially during pregnancy. A licensed clinician can confirm whether it fits your situation and monitor you over time. This article is general information, not medical advice.<p>New to the condition itself? Start with <a href="/hair-loss/articles/male-pattern-baldness-explained">male pattern baldness explained</a>.</p>`,
      },
    ],
  },
  {
    slug: "how-long-hair-loss-treatment-works",
    title: "How Long Until Hair Loss Treatment Works?",
    description:
      "A realistic month-by-month timeline for finasteride and minoxidil - including early shedding, when to expect results, and why consistency matters.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-07-02",
    updatedAt: UPDATED,
    heroColor: "#F3EEFB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "How long does hair loss treatment take to work?",
        body: `<div class="qa"><strong>The short answer</strong>Most hair-loss treatments take several months of consistent use before you see visible changes, commonly around 3 to 6 months, with fuller results developing over 12 months. Some early shedding in the first weeks is normal, and the gains generally reverse within months of stopping.</div>Most hair-loss treatments take several months of consistent use before you see visible changes - commonly around 3 to 6 months, with fuller results developing over 12 months. Hair grows slowly, and treatments work by gradually shifting more follicles into an active growth phase, so patience is essential.`,
      },
      {
        heading: "What does early shedding mean?",
        body: `In the first weeks to months, some people notice increased shedding. This can be unsettling, but it's often a normal part of the process as resting hairs are pushed out and replaced by new growth. It typically settles as treatment continues. If you're concerned, check in with your provider.`,
      },
      {
        heading: "What does a month-by-month timeline look like?",
        body: `Months 1-3: little visible change; early shedding possible. Months 3-6: reduced loss and the first signs of regrowth for many people. Months 6-12: thicker, fuller results become more apparent. Individual timelines vary based on the treatment, your hair, and how consistently you use it.`,
      },
      {
        heading: "Why is consistency everything?",
        body: `These treatments only work while you use them - the gains generally reverse within months of stopping. Building a simple daily routine (and choosing a provider that makes refills easy) is one of the biggest predictors of success. Compare providers on our <a href="/hair-loss">best hair-loss providers</a> page.`,
      },
    ],
  },
  {
    slug: "best-online-hair-loss-treatment",
    title: "Best Online Hair Loss Treatment: How to Choose (2026)",
    description:
      "How online hair-loss treatment works, what to look for in a telehealth provider, and how the top options compare on treatments, personalization and fit.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-06-26",
    updatedAt: UPDATED,
    heroColor: "#EEF7FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Why treat hair loss online?",
        body: `<div class="qa"><strong>The short answer</strong>The best online hair-loss treatment is prescription care with real medical oversight: a licensed clinician reviews your intake and the right medicines (finasteride, minoxidil or dutasteride, oral or topical) ship to your door. In our rankings, Maximus stands out for men who want a broad prescription toolkit, and Happy Head, dermatologist-founded, serves both men and women with customizable formulas.</div>Online hair-loss treatment has made getting started far simpler: complete a short intake, have a licensed clinician review it, and receive prescription treatment at your door - usually for less hassle than an in-person visit. The trade-off is choosing wisely, since providers vary widely in what they offer.`,
      },
      {
        heading: "What should you look for in a provider?",
        body: `Prioritize real medical oversight (a licensed clinician who reviews your intake), the right treatments for you (finasteride, minoxidil, dutasteride; topical or oral), personalization, and transparent terms - pricing, what's included, and how easy it is to pause or cancel. Beware anything that prescribes without a proper review.`,
      },
      {
        heading: "How do the top providers compare?",
        body: `In our rankings, <a href="/hair-loss/reviews/maximus">Maximus</a> stands out for men wanting a broad prescription toolkit - oral finasteride, minoxidil and dutasteride plus a compounded topical - while <a href="/hair-loss/reviews/happyhead">Happy Head</a> is dermatologist-founded and serves both men and women with highly customizable formulas. See them head to head in <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>. Browse <a href="/hair-loss/reviews">all hair loss reviews</a> for the other providers.`,
      },
      {
        heading: "Does the provider treat men, women or both?",
        body: `Not every provider treats everyone. Some, like Maximus, focus on men; others, like Happy Head, formulate for both men and women. If you're a woman, make sure a provider offers options appropriate for you - see our guide to <a href="/hair-loss/articles/hair-loss-treatment-for-women">hair loss treatment for women</a>. Providers suited to women are on our <a href="/hair-loss/women">hair loss treatment for women providers</a> page.`,
      },
      {
        heading: "What about cost?",
        body: `Pricing depends on the provider, the treatment, and whether it's oral or a custom topical, so check current pricing on each provider's site before you commit. Factor in what's included - the consultation, medication, and shipping - rather than the headline number alone.`,
      },
    ],
  },
  {
    slug: "hair-loss-treatment-for-women",
    title: "Hair Loss Treatment for Women: Options That Actually Work",
    description:
      "How female hair loss differs, which treatments are used for women (minoxidil, spironolactone and more), what to avoid, and how to start online.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-06-18",
    updatedAt: UPDATED,
    heroColor: "#FBEEF4",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "How is female hair loss different?",
        body: `<div class="qa"><strong>The short answer</strong>Women's hair loss usually shows as diffuse thinning or a widening part rather than a receding hairline, and the causes range from female-pattern hair loss to hormonal changes, thyroid issues, stress and nutrition. Minoxidil is the most common treatment, and some women are prescribed spironolactone with reliable contraception and monitoring. Finasteride and dutasteride are generally not recommended for most women, especially in pregnancy.</div>Women more often experience diffuse thinning across the top of the scalp or a widening part, rather than the receding hairline typical in men. Causes can include female-pattern hair loss, hormonal changes, thyroid issues, stress, and nutritional factors - so an accurate assessment matters before choosing a treatment.`,
      },
      {
        heading: "Which treatments are used for women?",
        body: `Minoxidil is one of the most common options for women and is used topically (and sometimes orally by prescription). Some women are prescribed spironolactone, which addresses hormonal drivers of hair loss; because it can harm a developing fetus, it requires reliable contraception and clinician monitoring in anyone who could become pregnant. Treatment should always be guided by a clinician who can tailor it to your situation.`,
      },
      {
        heading: "What should women avoid?",
        body: `Finasteride and dutasteride are generally not recommended for most women - especially during pregnancy or if you may become pregnant - because of the risk to a developing baby. This is why it's important to use options that are formulated and approved for women under medical guidance.`,
      },
      {
        heading: "How do you start treatment online?",
        body: `Some telehealth providers formulate specifically for women. In our rankings, <a href="/hair-loss/reviews/happyhead">Happy Head</a> is dermatologist-founded and offers personalized formulas for both men and women, including options like spironolactone. Compare your choices on our <a href="/hair-loss">best hair-loss providers</a> page. The provider list for women is on our <a href="/hair-loss/women">hair loss treatment for women</a> page. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "dutasteride-vs-finasteride",
    title: "Dutasteride vs Finasteride for Hair Loss: The Difference",
    description:
      "Dutasteride blocks more DHT than finasteride - but is stronger better? How the two compare on effectiveness, side effects, and who each is right for.",
    category: "Comparison",
    readTime: "6 min read",
    publishedAt: "2026-07-26",
    updatedAt: UPDATED,
    heroColor: "#F3EEFB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "How do dutasteride and finasteride work?",
        body: `<div class="qa"><strong>The short answer</strong>Both block the enzyme that turns testosterone into DHT. Finasteride targets mainly the type II form and cuts serum DHT by roughly 70%; dutasteride blocks both types and cuts it by around 90% or more, so it is generally at least as effective. Finasteride 1 mg is FDA-approved for hair loss and clears in days; dutasteride is off-label for hair and lingers for months. A common path is finasteride first, then dutasteride if results plateau.</div>Both dutasteride and finasteride treat pattern hair loss the same fundamental way: they block 5-alpha-reductase, the enzyme that converts testosterone into DHT - the hormone that shrinks hair follicles. The difference is coverage. Finasteride blocks mainly the type II form of the enzyme, cutting serum DHT by roughly 70%. Dutasteride blocks both type I and type II, reducing serum DHT by around 90% or more. If you're new to how these medicines work, start with <a href="/hair-loss/articles/does-finasteride-work">does finasteride really work</a>.`,
      },
      {
        heading: "Effectiveness: is stronger better?",
        body: `Because it suppresses more DHT, dutasteride is generally considered at least as effective as finasteride for hair, and head-to-head studies have tended to favor it on measures like hair count. That doesn't automatically make it the right first choice: finasteride has decades of use at the 1&nbsp;mg hair-loss dose and a deep safety record, which is why many clinicians start there and consider dutasteride when response is limited.`,
      },
      {
        heading: "Which one is FDA-approved, and how do you get each?",
        body: `Here's a practical difference: in the United States, finasteride 1&nbsp;mg is FDA-approved specifically for male pattern hair loss. Dutasteride is FDA-approved for enlarged prostate (BPH) and is prescribed off-label for hair loss - a common, legal practice when a clinician judges it appropriate (it is approved for hair loss in countries like Japan and South Korea). Telehealth providers such as <a href="/hair-loss/reviews/maximus">Maximus</a> prescribe both, when suitable, after a medical intake.`,
      },
      {
        heading: "How do side effects and half-life differ?",
        body: `Both medicines are generally well tolerated, with a small minority of men reporting sexual side effects. One meaningful difference is how long they stay in your system: finasteride clears within days, while dutasteride has a very long half-life and lingers for months. That matters if you experience side effects and stop - finasteride leaves your body much faster. Neither should be handled or used by women who are or may become pregnant.`,
      },
      {
        heading: "Which one should you choose?",
        body: `A common, sensible path is starting with finasteride - the approved, well-studied option - and discussing dutasteride with your clinician if results plateau after a year or more of consistent use. Some providers also combine a DHT blocker with minoxidil for a two-mechanism plan; see <a href="/hair-loss/articles/finasteride-vs-minoxidil">finasteride vs minoxidil</a>. Compare who offers what on our <a href="/hair-loss">best hair-loss providers</a> page. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "does-creatine-cause-hair-loss",
    title: "Does Creatine Cause Hair Loss? What the Science Says",
    description:
      "The creatine-hair loss fear traces back to a single small study. What that study found, what's been shown since, and what actually drives thinning.",
    category: "Science",
    readTime: "5 min read",
    publishedAt: "2026-08-01",
    updatedAt: UPDATED,
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Where does the creatine hair-loss fear come from?",
        body: `<div class="qa"><strong>The short answer</strong>No study has shown that creatine causes hair loss. The fear traces back to one small 2009 study of rugby players that reported higher DHT after a loading protocol, did not measure hair loss at all, and has not been convincingly replicated. If your hairline is receding, genetics and DHT are the likely cause, and the proven responses are finasteride, dutasteride and minoxidil.</div>The entire creatine-hair loss worry traces back largely to one small 2009 study of college rugby players, which reported that a creatine loading protocol raised levels of DHT - the hormone that drives pattern hair loss. The study didn't measure hair loss at all, only hormone levels, and it involved a small group over a few weeks. From that single data point, a decade and a half of gym-floor folklore was born.`,
      },
      {
        heading: "What does the evidence actually show?",
        body: `No study to date has directly shown that creatine causes hair loss, and the DHT finding from 2009 has not been convincingly replicated. Reviews of creatine research - one of the most-studied sports supplements in existence - have not identified hair loss as an established side effect. That's not the same as absolute proof of safety, but it means the claim rests on far weaker ground than most people assume.`,
      },
      {
        heading: "What if baldness runs in your family?",
        body: `Pattern hair loss is driven by how sensitive your follicles are to DHT, and that sensitivity is genetic. In theory, anything that nudged DHT upward could matter slightly more for someone strongly predisposed. If you're already noticing thinning and it runs in your family, the meaningful move isn't dropping creatine - it's addressing the actual mechanism. Read <a href="/hair-loss/articles/how-to-stop-hair-loss">how to stop hair loss</a> for the treatments with real evidence.`,
      },
      {
        heading: "What actually drives thinning?",
        body: `If your hairline is receding, the cause is almost certainly genetics and DHT - not your post-workout shake. Proven responses target that mechanism directly: finasteride and dutasteride lower DHT, and minoxidil supports the growth phase of the follicle. See how the main options compare in <a href="/hair-loss/articles/finasteride-vs-minoxidil">finasteride vs minoxidil</a>.`,
      },
      {
        heading: "So does creatine cause hair loss?",
        body: `Creatine is not an established cause of hair loss; the concern comes from one small, unreplicated hormone study. If you're seeing genuine thinning, get ahead of it early - pattern loss is progressive, and treatment works best before follicles miniaturize. Our ranked <a href="/hair-loss">best hair-loss providers</a> page shows where to start with a licensed clinician online. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "oral-minoxidil-vs-topical-minoxidil",
    title: "Oral Minoxidil vs Topical Minoxidil: Which Works Better?",
    description:
      "Low-dose oral minoxidil is having a moment. How it compares to the classic topical on convenience, effectiveness, side effects, and who should use each.",
    category: "Comparison",
    readTime: "6 min read",
    publishedAt: "2026-08-05",
    updatedAt: UPDATED,
    heroColor: "#EEF7FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "How do oral and topical minoxidil differ?",
        body: `<div class="qa"><strong>The short answer</strong>Both routes grow hair. Topical minoxidil (the 5% solution or foam) is FDA-approved, sold over the counter and stays mostly local, but it takes daily discipline and can irritate the scalp. Low-dose oral minoxidil is a prescription used off-label, easier to stick with and comparable in the studies so far, but it circulates through the whole body, so a clinician monitors it. Pick the format you will actually use every day.</div>Minoxidil started life decades ago as an oral blood-pressure medication; hair growth was a side effect so consistent it was turned into a product. Topical minoxidil (the classic 5% solution or foam) is FDA-approved for hair loss and available over the counter. Oral minoxidil for hair is different: it's prescribed off-label at low doses - a fraction of the old blood-pressure dosing - and has surged in popularity among dermatologists in recent years.`,
      },
      {
        heading: "What is the case for topical minoxidil?",
        body: `Topical minoxidil delivers the medicine where you want it with minimal absorption into the rest of the body, which keeps systemic side effects rare. It's accessible, doesn't require a prescription at standard strengths, and has decades of safety data. The trade-offs are practical: daily application takes discipline, it can leave residue in styled hair, and some people develop scalp irritation - often from propylene glycol in solutions rather than the minoxidil itself.`,
      },
      {
        heading: "What is the case for low-dose oral minoxidil?",
        body: `The appeal of oral minoxidil is consistency and convenience: swallowing a small tablet daily is easier to sustain than coating your scalp, and adherence is most of the battle in hair-loss treatment. Some people who respond poorly to topical do better on oral. The trade-off is that the medicine circulates through your whole body, so effects like unwanted hair growth elsewhere (face, arms), fluid retention, or a faster heartbeat are possible - which is why it's prescription-only and clinician-monitored.`,
      },
      {
        heading: "Which is more effective?",
        body: `Both routes grow hair. Head-to-head evidence is still limited, but studies so far suggest low-dose oral minoxidil performs comparably to 5% topical, and dermatologists often reach for oral when topical hasn't delivered or isn't practical. Remember that minoxidil addresses growth, not the hormonal cause - many plans pair it with a DHT blocker; see <a href="/hair-loss/articles/dutasteride-vs-finasteride">dutasteride vs finasteride</a>.`,
      },
      {
        heading: "How do you decide?",
        body: `Start with the format you'll actually use every day for years. If that's a topical, the OTC route or a prescription formula works; if you know you'll skip applications, ask a clinician about low-dose oral. Telehealth providers like <a href="/hair-loss/reviews/maximus">Maximus</a> and <a href="/hair-loss/reviews/happyhead">Happy Head</a> offer minoxidil in multiple formats, often combined with other actives. Expect the usual timeline either way - see <a href="/hair-loss/articles/how-long-hair-loss-treatment-works">how long treatment takes</a>. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "finasteride-side-effects",
    title: "Finasteride Side Effects: What's Common & What's Rare",
    description:
      "An honest look at finasteride's side effects: how often sexual side effects occur in studies, what usually happens if you stop, and who should avoid it.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-08-09",
    updatedAt: UPDATED,
    heroColor: "#FBF3EE",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "How common are finasteride side effects?",
        body: `<div class="qa"><strong>The short answer</strong>Most men take finasteride without noticeable side effects. In the trials behind the 1 mg dose, sexual side effects were reported by a small minority, on the order of a few percent, with placebo not far behind, and they usually resolve after stopping because finasteride clears the body within days. Persistent symptoms after stopping are reported but appear rare and are not well understood. Women who are or may become pregnant should not take or handle broken tablets.</div>Finasteride is one of the most-prescribed hair-loss medicines in the world, and most men take it without noticeable side effects. But "most" isn't "all," and the internet fills that gap with extremes - either dismissing side effects entirely or treating them as inevitable. The reality documented in clinical studies sits in between, and knowing it helps you make a calm, informed decision with your clinician.`,
      },
      {
        heading: "What are the real numbers on sexual side effects?",
        body: `In the clinical trials behind the 1&nbsp;mg hair-loss dose, sexual side effects - reduced libido, erectile difficulties, or reduced ejaculate volume - were reported by a small minority of men, on the order of a few percent, and notably, men taking placebo reported similar issues at rates not far behind. For most men who do experience them, symptoms resolve after stopping the medicine, and in studies many resolved even with continued use.`,
      },
      {
        heading: "Can finasteride side effects persist after stopping?",
        body: `You may have read about men reporting symptoms that persist after stopping - sometimes called post-finasteride syndrome. It's a real patient community and the reports deserve to be taken seriously; it's also an area where the science is genuinely unsettled, and regulators have responded mainly with label updates rather than restrictions. A fair summary: persistent problems appear to be rare, they're not well understood, and they're worth discussing openly with a clinician rather than discovering in a forum at 2am.`,
      },
      {
        heading: "What else should you know?",
        body: `Finasteride can lower PSA (a prostate blood marker) - something your doctor should know when interpreting future tests. Women who are or may become pregnant should not take or handle crushed or broken tablets, because DHT suppression can harm a developing male fetus. And because finasteride clears the body within days, side effects that do appear typically fade quickly after stopping - one practical difference from the longer-acting <a href="/hair-loss/articles/dutasteride-vs-finasteride">dutasteride</a>.`,
      },
      {
        heading: "How do you make the decision?",
        body: `The question isn't "does finasteride have side effects" - every effective medicine does - but whether the realistic risk profile is acceptable to you for the realistic benefit: keeping your hair. A licensed clinician can walk through your history, and topical formulations aim to limit systemic exposure for those who prefer it; providers like <a href="/hair-loss/reviews/happyhead">Happy Head</a> and <a href="/hair-loss/reviews/maximus">Maximus</a> offer both routes. Start with <a href="/hair-loss/articles/does-finasteride-work">what finasteride actually does</a>. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "receding-hairline-treatment",
    title: "Receding Hairline: Early Signs, Stages & How to Stop It",
    description:
      "Maturing hairline or early Norwood? How to tell, why the temples go first, and the treatments with real evidence for stopping a receding hairline.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-08-12",
    updatedAt: UPDATED,
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Maturing hairline or receding?",
        body: `<div class="qa"><strong>The short answer</strong>A maturing hairline settles slightly higher and stops; a receding hairline keeps pulling back at the temples into an M-shape, with the edge hairs growing finer. The temples go first because those follicles are the most sensitive to DHT. The evidence-based treatment is a DHT blocker (finasteride, sometimes dutasteride), often paired with minoxidil, and acting early matters because treatment keeps hair far better than it regrows it.</div>Almost every man's hairline shifts back somewhat from its teenage position - a "maturing" hairline that settles slightly higher and is not balding. A receding hairline is different: the temples pull back progressively, the corners deepen into an M-shape, and the change continues year over year. Useful tells: compare photos a year apart, watch the temple corners rather than the middle, and note whether hairs at the edge are becoming finer and shorter - miniaturization is the signature of pattern loss.`,
      },
      {
        heading: "What is the Norwood scale?",
        body: `Clinicians grade male pattern loss with the Norwood scale, from stage 1 (no meaningful recession) through stage 7 (a horseshoe of remaining hair). Early recession at the temples is typically stage 2-3 - and that early window matters enormously, because treatment is far better at keeping hair than regrowing it. A follicle that has fully miniaturized rarely comes back with medication alone.`,
      },
      {
        heading: "Why do the temples go first?",
        body: `The follicles along the temples and crown are genetically the most sensitive to DHT, the hormone that gradually shrinks follicles in pattern loss. That's why recession usually starts there while the sides and back - largely DHT-resistant - hang on for life (and why those areas supply grafts for transplants). The mechanism also explains the treatment logic: lower DHT, and you slow or stop the retreat.`,
      },
      {
        heading: "What actually works for a receding hairline?",
        body: `The evidence-based playbook for a receding hairline is the same as for pattern loss generally: a DHT blocker (finasteride, or sometimes dutasteride) to address the cause, often paired with minoxidil to support growth. Hairline regrowth tends to be harder to achieve than crown regrowth, which makes early action the single highest-leverage move. See the full breakdown in <a href="/hair-loss/articles/how-to-stop-hair-loss">how to stop hair loss</a> and <a href="/hair-loss/articles/finasteride-vs-minoxidil">finasteride vs minoxidil</a>.`,
      },
      {
        heading: "How do you get started without a waiting room?",
        body: `If your temples are moving, the cost of waiting a year is real and mostly one-directional. Telehealth makes starting simple: a medical intake, a licensed clinician's review, and treatment shipped to you. Compare the leading options on our <a href="/hair-loss">best hair-loss providers</a> ranking, or see how the top two stack up in <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "minoxidil-shedding-phase",
    title: "Minoxidil Shedding: Why Hair Falls Out Before It Grows Back",
    description:
      "Started minoxidil and losing more hair? The dread shed explained - why it happens, how long it lasts, and why it usually means the treatment is working.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-08-15",
    updatedAt: UPDATED,
    heroColor: "#FBEEF4",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Is the minoxidil shed normal?",
        body: `<div class="qa"><strong>The short answer</strong>Shedding a few weeks into minoxidil is usually a sign it is working. Minoxidil pushes resting follicles back into the growth phase, and the old resting hairs have to fall out first. The shed typically appears in the first several weeks and settles within a couple of months, with visible results commonly around months 3 to 6. Do not quit mid-shed: the gains reverse when you stop.</div>A few weeks into minoxidil, many people see more hair in the drain, not less. It's alarming enough to have a nickname - the "dread shed" - and it's the single most common reason people quit right before the treatment starts paying off. Counterintuitively, this shedding is usually a sign the medicine is doing exactly what it's supposed to do.`,
      },
      {
        heading: "Why does minoxidil shedding happen?",
        body: `Hair grows in cycles: a long growth phase (anagen), a short transition, and a resting phase (telogen) that ends with the hair being released. Minoxidil pushes resting follicles to re-enter the growth phase early - and to do that, the old resting hair has to be shed first. The hairs you're losing were already at the end of their cycle; minoxidil is evicting them to make room for new, hopefully thicker growth underneath.`,
      },
      {
        heading: "How long does minoxidil shedding last?",
        body: `Shedding typically shows up in the first several weeks of treatment and settles down within a couple of months as follicles synchronize into their new growth phase. It's temporary. The visible payoff comes later - commonly around months 3 to 6, with fuller results over a year. For the full arc, see our <a href="/hair-loss/articles/how-long-hair-loss-treatment-works">month-by-month treatment timeline</a>.`,
      },
      {
        heading: "When is shedding not the minoxidil shed?",
        body: `Shedding that starts months into treatment, keeps worsening past the early window, or comes with scalp symptoms like itching, burning or patches is a different story and worth a clinician's look. Diffuse shedding can also follow illness, major stress or medication changes - see <a href="/hair-loss/articles/can-stress-cause-hair-loss">can stress cause hair loss</a> - so context matters before blaming the minoxidil.`,
      },
      {
        heading: "Should you stop minoxidil during the shed?",
        body: `Stopping minoxidil during the shed gets you the worst of both worlds - you've paid the shedding cost and walked away before the growth arrives (and treatment gains reverse when you stop). If the shed worries you, talk to your provider rather than going cold turkey. Providers on our <a href="/hair-loss">best hair-loss providers</a> ranking include clinician follow-up, which is exactly what this phase is for. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "can-stress-cause-hair-loss",
    title: "Can Stress Cause Hair Loss? Telogen Effluvium Explained",
    description:
      "Yes - stress can trigger real, measurable hair shedding. How telogen effluvium works, why it shows up months late, and how to tell it from pattern loss.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-08-18",
    updatedAt: UPDATED,
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Can stress really cause hair loss?",
        body: `<div class="qa"><strong>The short answer</strong>Yes. Significant stress can trigger telogen effluvium, where a major stressor pushes a large share of follicles into the resting phase at once and they shed together two to three months later. It is diffuse, all-over thinning rather than the temple and crown pattern of male-pattern loss, and it is usually temporary, with regrowth over about six months once the trigger resolves.</div>Significant stress can absolutely cause hair loss. The most common form is telogen effluvium: a major stressor - serious illness, surgery, high fever, crash dieting, childbirth, or an intensely stressful life period - shocks a large share of follicles out of their growth phase and into the resting phase at once. When those resting hairs release together, you get sudden, diffuse shedding that can be genuinely dramatic.`,
      },
      {
        heading: "Why does stress shedding start months later?",
        body: `Here's the part that trips people up: the shedding doesn't start during the stressful event. Follicles pushed into the resting phase hold their hair for roughly two to three months before releasing it - so the hair falls out after things have calmed down, and the trigger is easy to miss. If you're shedding heavily now, think back a season, not a week.`,
      },
      {
        heading: "How does it differ from pattern hair loss?",
        body: `Telogen effluvium is diffuse - thinning all over, often noticed as a smaller ponytail or more hair on the pillow - while pattern loss is regional: temples, hairline, crown. The other big difference is trajectory. Stress shedding is usually temporary, with regrowth over about six months once the trigger resolves; pattern loss is progressive. The two can also overlap, with a stress shed unmasking underlying pattern loss earlier than it would have appeared. See <a href="/hair-loss/articles/receding-hairline-treatment">receding hairline signs</a> for what pattern loss looks like.`,
      },
      {
        heading: "What helps stress-related hair loss?",
        body: `For classic telogen effluvium, the honest answer is: resolve the trigger, support the basics (adequate protein, iron and general nutrition - deficiencies are common contributors), and give it time; follicles recover on their own. Minoxidil is sometimes used to speed regrowth. Persistent shedding beyond six months, patchy loss, or loss with other symptoms deserves a clinician's evaluation - causes like thyroid issues and iron deficiency are checkable and treatable.`,
      },
      {
        heading: "When is it not just stress?",
        body: `If the shedding settles but your hairline keeps moving, you're likely looking at pattern loss - which, unlike stress shedding, won't resolve on its own but responds well to treatment, especially early. Read <a href="/hair-loss/articles/how-to-stop-hair-loss">how to stop hair loss</a>, and for women navigating this territory, <a href="/hair-loss/articles/hair-loss-treatment-for-women">hair-loss treatment for women</a> covers the options formulated for you. Our <a href="/hair-loss">provider rankings</a> show where to get a proper evaluation online. This article is general information, not medical advice.`,
      },
    ],
  },
  // ───── Depth expansion (Sep 8 2026): foundational-science and adjacent-decision
  // gaps - the Norwood scale, DHT, transplant-vs-medication, microneedling, saw
  // palmetto (honest evidence, no supplement rec), menopausal hair loss (cross-
  // linked to HRT) and finasteride-vs-testosterone (cross-linked to TRT).
  // Qualitative established knowledge only; no invented figures; treat-the-cause
  // framing throughout.
  {
    slug: "norwood-scale",
    title: "The Norwood Scale: Stages of Male Pattern Baldness (2026)",
    description:
      "The Norwood scale is how clinicians describe male pattern hair loss, from a maturing hairline to advanced balding. Each stage, and why earlier is easier.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-09-08",
    updatedAt: "2026-09-08",
    heroColor: "#F3EFEA",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "The Norwood scale is the standard 7-stage map clinicians use to describe how far male pattern baldness has progressed.",
      "It usually moves along two fronts: a receding hairline (especially at the temples) and thinning at the crown, which eventually meet.",
      "Where you sit on the scale guides what treatment is realistic - medication is most effective at holding and partially reversing earlier stages.",
      "The single most useful takeaway: the earlier you act, the more there is to save. Treatment protects existing hair better than it regrows lost hair.",
    ],
    sections: [
      {
        heading: "What is the Norwood scale?",
        body: `<div class="qa"><strong>The short answer</strong>The Norwood scale is the standard 7-stage map clinicians use to describe how far male pattern baldness has progressed, usually along two fronts: a receding hairline at the temples and thinning at the crown, which eventually meet. Your stage guides what treatment is realistic. Medication is most effective at holding and partially reversing the earlier stages, so the earlier you act, the more there is to save.</div>The <strong>Norwood scale</strong> (sometimes Hamilton-Norwood) is the seven-stage system clinicians use to classify male pattern baldness - a shared vocabulary for how far it has progressed. Stage 1 is a full, juvenile hairline; the middle stages describe a receding hairline and a developing thin spot at the crown; the later stages describe those two areas enlarging and merging until only a band of hair remains around the back and sides. It exists because "I'm losing my hair" is too vague to plan treatment around - the stage makes the conversation precise.`,
      },
      {
        heading: "How do the stages actually progress?",
        body: `Male pattern loss typically advances on two fronts at once. The <strong>hairline recedes</strong>, usually starting at the temples to form an "M" shape, while the <strong>crown</strong> thins from a small spot outward. For many men these two zones expand toward each other over years until they connect. A maturing hairline in your twenties is common and not necessarily "balding" in the Norwood sense - which is exactly the kind of distinction worth getting a clinician's read on rather than diagnosing from a mirror at midnight. If a receding hairline specifically is your concern, <a href="/hair-loss/articles/receding-hairline-treatment">receding hairline treatment</a> goes deeper.`,
      },
      {
        heading: "Why does your Norwood stage matter for treatment?",
        body: `Because it sets realistic expectations. Medication - the finasteride-and-minoxidil backbone covered in <a href="/hair-loss/articles/finasteride-and-minoxidil-together">using them together</a> - is at its best <em>holding the line</em> and partially thickening thinning-but-living follicles, which is why it works better at earlier stages when there is more to protect. Once follicles are long dormant, medication has less to work with, and that is where procedural options enter the conversation - see <a href="/hair-loss/articles/hair-transplant-vs-medication">hair transplant vs medication</a>. Knowing your stage keeps you from expecting regrowth medication cannot deliver, or from writing off treatment that still could.`,
      },
      {
        heading: "What should you do with this?",
        body: `Use it as a prompt to act sooner rather than as a label to despair over. The recurring theme in hair loss is that <strong>earlier intervention preserves more</strong> - treatment defends existing hair far more reliably than it resurrects lost hair. A telehealth evaluation can assess where you are and what is realistic; providers like <a href="/hair-loss/reviews/maximus">Maximus</a> and <a href="/hair-loss/reviews/hims">Hims</a> run that assessment online, and our <a href="/hair-loss">hair-loss treatment comparison</a> maps the options. For the fuller playbook, <a href="/hair-loss/articles/how-to-stop-hair-loss">how to stop hair loss</a> is the guide. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "dht-and-hair-loss",
    title: "DHT and Hair Loss: The Hormone Behind Male Balding",
    description:
      "Male pattern hair loss is driven by DHT, a testosterone byproduct that shrinks sensitive follicles. What DHT is, why it thins hair, and why treatments block it.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-09-08",
    updatedAt: "2026-09-08",
    heroColor: "#F0EDE8",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "DHT (dihydrotestosterone) is a potent androgen made from testosterone by an enzyme called 5-alpha-reductase.",
      "In genetically sensitive follicles, DHT gradually miniaturizes the hair - thinner, shorter, weaker - until it stops growing.",
      "This is why the cornerstone treatment, finasteride, works by blocking the enzyme that makes DHT.",
      "It's not about having 'too much' testosterone - it's about follicle sensitivity to DHT, which is largely genetic.",
    ],
    sections: [
      {
        heading: "What is DHT?",
        body: `<div class="qa"><strong>The short answer</strong>DHT (dihydrotestosterone) is a potent androgen made from testosterone by the enzyme 5-alpha-reductase. In genetically sensitive follicles it gradually miniaturizes the hair until it stops growing, which is why finasteride, which blocks that enzyme, is the cornerstone treatment. Pattern baldness is not about having too much testosterone; it is about follicle sensitivity to DHT, which is largely genetic.</div><strong>DHT (dihydrotestosterone)</strong> is a hormone your body makes from testosterone via an enzyme called <strong>5-alpha-reductase</strong>. It is a normal, useful androgen with real jobs in the body - but in the scalp, for men who are genetically susceptible, it is also the main driver of pattern hair loss. The key idea is that DHT is more potent than testosterone at the receptors it acts on, and certain follicles are exquisitely sensitive to it. That sensitivity, not the raw amount of hormone floating around, is what decides whether you lose hair.`,
      },
      {
        heading: "How does DHT cause hair loss?",
        body: `Through a slow process called <strong>miniaturization</strong>. In susceptible follicles, DHT progressively shortens the growth phase and shrinks the follicle, so each cycle produces a finer, shorter, weaker hair than the last - until the follicle effectively gives up. This is why pattern loss is gradual and why the hair thins before it disappears: you are watching miniaturization play out over years. It also explains the pattern itself - the follicles at the hairline and crown are the DHT-sensitive ones, while the band at the back and sides is largely resistant, which is the whole basis of transplant surgery.`,
      },
      {
        heading: "Why does this make finasteride the cornerstone treatment?",
        body: `Because if DHT drives the loss, reducing DHT addresses the cause rather than the symptom. <strong>Finasteride</strong> blocks 5-alpha-reductase, cutting the conversion of testosterone into DHT and lowering scalp DHT substantially - which is why it is the most established medical treatment for male pattern loss, covered in <a href="/hair-loss/articles/does-finasteride-work">does finasteride work</a>. <strong>Dutasteride</strong> blocks the enzyme more completely (see <a href="/hair-loss/articles/dutasteride-vs-finasteride">dutasteride vs finasteride</a>). Minoxidil, by contrast, works on the follicle directly rather than on DHT, which is why the two are so often paired in <a href="/hair-loss/articles/finasteride-and-minoxidil-together">combination</a>.`,
      },
      {
        heading: "Does this mean I have too much testosterone?",
        body: `No - and this is the myth worth killing. Men with pattern hair loss do not generally have abnormally high testosterone or DHT; they have follicles that are genetically <em>sensitive</em> to normal DHT levels. That distinction matters because it means the goal is not to tank your hormones but to reduce DHT's effect at the scalp. It is also why lowering DHT for hair does not have to mean gutting your testosterone - a fear addressed head-on in <a href="/hair-loss/articles/does-finasteride-lower-testosterone">does finasteride lower testosterone</a>. To act on any of this, a clinician evaluation is the start; our <a href="/hair-loss">provider comparison</a> maps the options. This article is general information, not medical advice.<p>For how DHT sensitivity turns into the receding hairline and crown thinning most men recognize, read <a href="/hair-loss/articles/male-pattern-baldness-explained">male pattern baldness explained</a>.</p>`,
      },
    ],
  },
  {
    slug: "hair-transplant-vs-medication",
    title: "Hair Transplant vs Medication: Which Comes First? (2026)",
    description:
      "A transplant moves hair; medication protects it. Why they solve different problems, why medication comes first, and why a transplant alone often disappoints.",
    category: "Comparison",
    readTime: "7 min read",
    publishedAt: "2026-09-08",
    updatedAt: "2026-09-08",
    heroColor: "#F3EFEA",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Medication (finasteride/minoxidil) slows loss and protects the hair you have; a transplant redistributes hair you already have to where it's thin.",
      "They're not competitors - most people who get a transplant still need medication to protect the non-transplanted hair from continuing to thin.",
      "Medication is almost always the sensible first step: it's lower-cost, non-surgical, and preserves the most before anything permanent is decided.",
      "A transplant done while untreated hair keeps falling can end up looking patchy as the surrounding hair recedes around the grafts.",
    ],
    sections: [
      {
        heading: "What does each one actually do?",
        body: `<div class="qa"><strong>The short answer</strong>Medication almost always comes first. Finasteride and minoxidil slow loss and protect the hair you have; a transplant redistributes hair you already have to where it is thin. Most people who get a transplant still need medication to protect the non-transplanted hair, and a transplant done while untreated hair keeps falling can end up looking patchy as the surrounding hair recedes.</div>They solve different problems. <strong>Medication</strong> - finasteride to reduce DHT, minoxidil to stimulate follicles - slows or halts ongoing loss and can partially thicken thinning hair, protecting what you still have (the mechanism is in <a href="/hair-loss/articles/dht-and-hair-loss">DHT and hair loss</a>). A <strong>hair transplant</strong> creates nothing new: it relocates DHT-resistant follicles from the back and sides to the thinning areas. So medication is defense and preservation; a transplant is redistribution. Framing them as rivals is the first mistake - they answer different questions.`,
      },
      {
        heading: "Why does medication almost always come first?",
        body: `Because it is the lower-risk, lower-cost, non-permanent move that preserves the most optionality. Starting treatment early can hold the line well enough that a transplant is never needed, or needed less; it is reversible in a way surgery is not; and it protects the native hair a transplant does not touch. Given that pattern loss is progressive, the sooner you defend existing follicles the better - the recurring theme of <a href="/hair-loss/articles/how-to-stop-hair-loss">how to stop hair loss</a>. Jumping to surgery while skipping the medical basics is usually the expensive way round.`,
      },
      {
        heading: "Why do you still need medication after a transplant?",
        body: `This is the point that catches people out. A transplant moves resistant follicles into thinning zones, but it does nothing to protect the <em>native, non-transplanted</em> hair around them - and that hair can keep miniaturizing under DHT. The result is a well-known failure mode: transplanted hair sitting amid surrounding hair that continues to recede, leaving an unnatural, patchy look within a few years. That is why reputable surgeons expect patients to stay on medication to protect the rest. A transplant is not an exit from treatment; for most men it is treatment plus a procedure.`,
      },
      {
        heading: "So how should you sequence this?",
        body: `For most men: start medication, give it the months it needs to show what it can hold (see <a href="/hair-loss/articles/how-long-hair-loss-treatment-works">how long treatment takes</a>), and only then, with a clear-eyed view, consider whether a transplant adds something medication cannot. Get on the medical basics through a telehealth provider - <a href="/hair-loss/reviews/maximus">Maximus</a>, <a href="/hair-loss/reviews/hims">Hims</a> and others in our <a href="/hair-loss">comparison</a> - and treat surgery as a later, separate, in-person decision with a specialist, not an alternative to ever taking treatment. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "microneedling-for-hair-loss",
    title: "Microneedling for Hair Loss: Does a Derma Roller Work?",
    description:
      "What the evidence genuinely supports for microneedling, why it is an add-on rather than a standalone fix, and the safety caveats before you start.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-09-08",
    updatedAt: "2026-09-08",
    heroColor: "#F0EDE8",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Microneedling shows the most promise as an add-on to minoxidil - the interesting evidence is for the combination, not microneedling alone.",
      "It is not a replacement for the proven medical treatments; think of it as a possible amplifier, not a foundation.",
      "Technique matters: needle depth, frequency and hygiene are easy to get wrong at home, and doing so risks irritation or infection.",
      "Worth raising with your provider before starting - especially how it fits with topical treatments you already use.",
    ],
    sections: [
      {
        heading: "What is microneedling supposed to do for hair?",
        body: `<div class="qa"><strong>The short answer</strong>Microneedling shows the most promise as an add-on to minoxidil; the interesting evidence is for the combination, not microneedling alone. It is not a replacement for proven medical treatment. Needle depth, frequency and hygiene are easy to get wrong at home, which risks irritation or infection, so raise it with your provider before starting.</div>Microneedling uses a roller or pen of fine needles to create controlled micro-injuries in the scalp, on the theory that the healing response - growth factors, increased blood flow, better absorption of topical treatments - can support hair growth. It is the same broad idea used for skin, applied to the scalp. The concept is plausible and there is genuine research interest, which is why it keeps trending. But "plausible and trending" is not the same as "proven standalone treatment," and the honest read of the evidence is more specific than the hype.`,
      },
      {
        heading: "Does it actually work?",
        body: `The most interesting evidence is for microneedling <strong>combined with minoxidil</strong> - studies exploring the pairing have been more encouraging than microneedling by itself, which fits the "amplifier" framing: the needling may help the follicle-stimulating topical do more. As a solo treatment, the case is much weaker. So the fair conclusion is that it is a reasonable potential <em>add-on</em> to a proven regimen, not a substitute for one. If you are not already on the basics, that is the higher priority - start with <a href="/hair-loss/articles/finasteride-and-minoxidil-together">finasteride and minoxidil together</a>.`,
      },
      {
        heading: "What are the risks of doing it at home?",
        body: `Real, and mostly about technique. Needle depth that is too aggressive can damage skin; poor hygiene can cause infection; and rolling over an irritated or actively treated scalp can make things worse. There is also the question of timing with topicals - applying certain products immediately onto freshly needled skin is not always advisable. None of this makes microneedling reckless, but it does mean it is not a "grab a roller off the internet and go" situation, and getting the details wrong can set you back rather than forward.`,
      },
      {
        heading: "Should you try it?",
        body: `If your proven treatments are in place and you want to consider adding microneedling, raise it with your provider first - particularly how to sequence it with your topicals and what depth and frequency make sense. It is an adjunct to discuss, not a foundation to build on, and it should never crowd out the treatments with the strongest evidence. A telehealth clinician can tell you whether it is sensible for your situation; our <a href="/hair-loss">provider comparison</a> and <a href="/hair-loss/articles/how-to-stop-hair-loss">how to stop hair loss</a> cover the core plan it would sit on top of. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "saw-palmetto-hair-loss",
    title: "Saw Palmetto for Hair Loss: What the Evidence Shows",
    description:
      "Saw palmetto is marketed as a natural DHT blocker. The evidence is weaker and less consistent than finasteride's, and why we don't recommend it as a substitute.",
    category: "Advice",
    readTime: "6 min read",
    publishedAt: "2026-09-08",
    updatedAt: "2026-09-08",
    heroColor: "#F0EDE8",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Saw palmetto is a plant extract promoted as a 'natural' DHT blocker - the same mechanism finasteride targets, but far weaker and less consistent.",
      "The evidence is limited and mixed; it is not established as equivalent to proven prescription treatment.",
      "'Natural' doesn't mean risk-free or interaction-free, and supplements are loosely regulated - potency and purity vary between products.",
      "We don't recommend it as a substitute for proven treatment - if you're drawn to it, discuss it with a clinician rather than self-swapping.",
    ],
    sections: [
      {
        heading: "What's the claim behind saw palmetto?",
        body: `<div class="qa"><strong>The short answer</strong>Saw palmetto is a plant extract promoted as a natural DHT blocker, the same mechanism finasteride targets but far weaker and less consistent. The evidence is limited and mixed, it is not established as equivalent to prescription treatment, and supplements are loosely regulated, so potency varies. We do not recommend it as a substitute for proven treatment; discuss it with a clinician rather than self-swapping.</div>Saw palmetto is an extract from a palm plant, and the hair-loss pitch is that it acts as a <strong>natural DHT blocker</strong> - inhibiting the same 5-alpha-reductase enzyme finasteride targets (the mechanism is explained in <a href="/hair-loss/articles/dht-and-hair-loss">DHT and hair loss</a>). On paper that sounds like a gentle, over-the-counter version of the real thing, which is exactly why it sells. The question is not whether the theory is coherent - it is whether the effect is strong and reliable enough to matter, and that is where the story gets less flattering.`,
      },
      {
        heading: "What does the evidence actually say?",
        body: `Limited and inconsistent. There is some research suggesting a modest effect, but it is far weaker and less robust than the large, long-standing body of evidence behind finasteride, and it is not established as an equivalent. The honest translation: saw palmetto is not a proven stand-in for prescription treatment, and treating it as one means trading a well-evidenced option for a poorly-evidenced one. If your goal is to actually hold onto your hair, the proven backbone - covered in <a href="/hair-loss/articles/does-finasteride-work">does finasteride work</a> and <a href="/hair-loss/articles/finasteride-vs-minoxidil">finasteride vs minoxidil</a> - is where the evidence is.`,
      },
      {
        heading: "Is 'natural' actually safer?",
        body: `Not automatically, and this is where "natural" marketing misleads. Supplements are loosely regulated compared with prescription medicine, so potency and purity vary from product to product, and "natural" says nothing about side effects or interactions with other things you take. A DHT-affecting compound is not inherently harmless just because it came from a plant. That does not make saw palmetto dangerous - it makes "natural equals safe" a false shortcut, and it is why any supplement is worth running past a clinician who knows your medications.`,
      },
      {
        heading: "So should you take it?",
        body: `We will be straight with you, the same way we are about supplements across the site: <strong>we do not recommend saw palmetto as a substitute for proven treatment.</strong> If you are drawn to it - because prescription treatment is off the table for you, or you want to layer it in - the right move is to discuss it with a clinician rather than quietly swapping it for finasteride and hoping. A telehealth provider can lay out what actually has the evidence for your situation; our <a href="/hair-loss">provider comparison</a> and <a href="/hair-loss/articles/how-to-stop-hair-loss">how to stop hair loss</a> map the proven plan. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "menopause-hair-loss",
    title: "Menopause and Hair Loss: Why It Happens and What Helps",
    description:
      "Why the menopause hormone shift thins women's hair, how it differs from male pattern loss, and the hormonal and hair-specific treatments that help.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-09-08",
    updatedAt: "2026-09-08",
    heroColor: "#F3EDEF",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Menopausal hair thinning is common and driven largely by the shift in the estrogen-to-androgen balance as estrogen declines.",
      "It usually shows as diffuse thinning across the crown and part line - not the receding hairline men get.",
      "There are two tracks: menopause-focused care (HRT) for the hormonal side, and dedicated hair-loss treatments that act on the hair directly.",
      "Because thinning can also stem from iron or thyroid issues, getting the cause identified matters before assuming it's 'just menopause'.",
    ],
    sections: [
      {
        heading: "Why does hair thin in menopause?",
        body: `<div class="qa"><strong>The short answer</strong>Menopausal hair thinning is common and driven largely by the shift in the estrogen-to-androgen balance as estrogen declines. It usually shows as diffuse thinning across the crown and part line, not the receding hairline men get. Two tracks help: menopause-focused care such as HRT for the hormonal side, and dedicated hair-loss treatments that act on the hair directly. Iron and thyroid issues should be ruled out first.</div>As estrogen falls through the transition, the balance between estrogen and androgens shifts, and for many women that shows up as gradual hair thinning. Estrogen is broadly hair-friendly - it is part of why hair can feel fuller in some life stages - so its decline, combined with the relatively greater androgen influence that follows, tends to work against the hair. This is genuinely common and genuinely under-discussed, which is why so many women are blindsided by it. The companion read from the menopause side is <a href="/hrt/articles/hrt-and-hair-thinning">HRT and hair thinning</a>.`,
      },
      {
        heading: "How is it different from men's hair loss?",
        body: `The pattern differs. Where male pattern loss recedes at the hairline and balds the crown (the <a href="/hair-loss/articles/norwood-scale">Norwood stages</a>), female thinning is usually <strong>diffuse</strong> - a widening part and reduced density across the top, with the frontal hairline often preserved. Women rarely go bald in the male sense. That difference matters for treatment and expectations, and it is why women's hair loss deserves its own approach rather than being treated as a lighter version of the male condition - covered more fully in <a href="/hair-loss/articles/hair-loss-treatment-for-women">hair-loss treatment for women</a>.`,
      },
      {
        heading: "What actually helps?",
        body: `Think in two tracks. The <strong>hormonal track</strong>: menopause-focused care can address the broader transition, and for some women that may support hair indirectly - though HRT is not a hair-loss treatment and should not be started primarily for hair (the honest limits are in <a href="/hrt/articles/hrt-and-hair-thinning">HRT and hair thinning</a>, and the whole decision in <a href="/hrt/articles/hrt-pros-and-cons">the pros and cons of HRT</a>). The <strong>hair track</strong>: dedicated treatments that act on the follicle directly are better established for the hair itself, and they can run alongside menopause care under clinical guidance.`,
      },
      {
        heading: "What else could be causing it?",
        body: `Before chalking it all up to menopause, rule out the common, treatable culprits that peak at the same age: <strong>iron deficiency</strong> (see <a href="/hair-loss/articles/iron-deficiency-hair-loss">iron deficiency and hair loss</a>) and <strong>thyroid problems</strong>, either of which can thin hair on its own and both of which are very fixable once found. Sudden, heavy shedding a few months after a stressful event can also be telogen-related rather than hormonal. The sensible first step is getting the cause identified - our <a href="/hair-loss">hair-loss comparison</a> covers the hair track and the <a href="/hrt">HRT comparison</a> the menopause track. This article is general information, not medical advice.`,
      },
    ],
  },
  {
    slug: "does-finasteride-lower-testosterone",
    title: "Does Finasteride Lower Testosterone? (2026 Evidence Review)",
    description:
      "The most common finasteride fear, answered: it lowers DHT, not testosterone, and can nudge testosterone slightly up. Where the real side-effect questions lie.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-09-08",
    updatedAt: "2026-09-08",
    heroColor: "#F0EDE8",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Finasteride lowers DHT, not testosterone - by blocking the enzyme that converts one into the other.",
      "Because that conversion is blocked, testosterone can actually tick slightly upward, not down.",
      "So the popular idea that finasteride 'tanks your testosterone' or 'lowers T' is a misunderstanding of the mechanism.",
      "The real side-effect conversation is about DHT's other roles - not about low testosterone - and it's an individual, clinician-guided discussion.",
    ],
    sections: [
      {
        heading: "What does finasteride actually do to your hormones?",
        body: `<div class="qa"><strong>The short answer</strong>No. Finasteride lowers DHT, not testosterone, by blocking the enzyme that converts one into the other; because that conversion is blocked, testosterone can tick slightly upward. The popular idea that finasteride tanks your testosterone is a misunderstanding of the mechanism. The real side-effect conversation is about DHT's other roles, and it is an individual, clinician-guided discussion.</div>Finasteride blocks <strong>5-alpha-reductase</strong>, the enzyme that converts testosterone into DHT. So the direct hormonal effect is a large drop in <strong>DHT</strong> - which is the entire point, since DHT drives pattern hair loss (see <a href="/hair-loss/articles/dht-and-hair-loss">DHT and hair loss</a>). Crucially, the thing it lowers is DHT, not testosterone. This distinction is the whole answer to the question, and it gets lost because people hear "hormone treatment for hair" and assume it must be suppressing the main male hormone. It is not.`,
      },
      {
        heading: "Does it lower testosterone or raise it?",
        body: `If anything, finasteride tends to nudge <strong>testosterone slightly up</strong>, not down. The logic follows directly from the mechanism: if less testosterone is being converted into DHT, a little more testosterone remains in circulation. The change is generally modest and not the point of the drug, but the direction matters for dispelling the myth - the popular claim that finasteride "tanks your T" or leaves you low has the mechanism backwards. Low testosterone is not the expected hormonal result of taking it.`,
      },
      {
        heading: "So where do the side-effect worries come from?",
        body: `From DHT's <em>other</em> roles, not from testosterone. DHT is active in more than the scalp, and lowering it is what underlies the sexual and other side effects some men are concerned about - a real, if uncommon and individual, conversation covered honestly in <a href="/hair-loss/articles/finasteride-side-effects">finasteride side effects</a>. Conflating that with "low testosterone" muddies things: the questions worth asking your clinician are about DHT reduction and how your body responds, not about testosterone deficiency, which finasteride does not cause.`,
      },
      {
        heading: "What if you're on - or considering - TRT?",
        body: `This is where the two topics genuinely meet. If you are on testosterone therapy, more testosterone can mean more raw material for DHT, and the interaction of TRT and hair loss is its own subject - laid out in <a href="/trt/articles/does-trt-cause-hair-loss">does TRT cause hair loss</a>. Managing hair while on TRT, or weighing finasteride alongside it, is a coordinated clinical decision, not a DIY stack. If testosterone therapy itself is on your radar, our <a href="/trt">TRT provider comparison</a> covers it; for the hair side, the <a href="/hair-loss">hair-loss comparison</a> maps the options. This article is general information, not medical advice.`,
      },
    ],
  },
];

export function hairLossSeed(base: SiteConfig): SiteConfig {
  return {
    ...base,
    siteName: "treatmentshub.com",
    hero: {
      ...base.hero,
      // Dec 19, 2026: hero image removed from the hair-loss vertical at the
      // operator's request. With no backgroundImageUrl the HeroSection and the
      // article masthead both degrade to a clean full-width text hero (the
      // image wrappers are gated on a truthy URL). Other verticals keep theirs.
      backgroundImageUrl: "",
      imageAlt: "",
      updatedLabel: RANKING_UPDATED_LABEL,
      h1: "Best Hair Loss Treatments & Providers of 2026",
      h2: "Compare the top hair-loss telehealth providers, side by side",
      description:
        "Compare the best online hair-loss providers (finasteride, minoxidil, dutasteride and doctor-led regrowth programs) on treatments, medical support and value.",
    },
    // Oct 22, 2026: Nutrafol joins (unranked) from the tophairloss.io port, for
    // the Nutrafol comparisons and the women's hub.
    providers: [...providers, ...HAIR_LOSS_PROVIDERS_PORTED],
    sidebar: {
      ...base.sidebar,
      blockOrder: ["secureBadge", "editorialReviews", "rankingMethodology", "disclosure"],
    },
    ranking: {
      // Only our two monetized providers are ranked. Hims exists as a provider
      // solely to power the "Hims vs …" comparisons and is deliberately excluded.
      providerOrder: ["oak", "maximus", "happyhead", "petermd"],
      positions,
    },
    reviews: [...reviews, ...HAIR_LOSS_REVIEWS_PORTED],
    battles: [...battles, ...HAIR_LOSS_BATTLES_PORTED],
    faqs: [...faqs, ...HAIR_LOSS_FAQS_PORTED],
    articles: [...articles, ...HAIR_LOSS_GUIDES_PORTED, ...HAIR_LOSS_ARTICLES_2026_10, HL_PIPELINE_ARTICLE, HL_GLP1_HAIR_LOSS, HL_ONLINE_TREATMENT_GUIDE],
  };
}
