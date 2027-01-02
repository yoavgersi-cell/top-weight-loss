import type { ExpertCommentaryCredit, ContributorAuthorCredit } from "@/lib/config";
import { brandClusterArticles } from "./brand-cluster-articles";
import { pillarGlp1Online } from "./pillar-glp1-online";
import { pillarGlp1StoppingWeightRegain } from "./pillar-glp1-stopping-weight-regain";
import { pillarGlp1Microdosing } from "./pillar-glp1-microdosing";
import { glp1MuscleLossArticle } from "./glp1-muscle-loss";
import { nextGenWeightLossDrugsArticle } from "./next-generation-weight-loss-drugs";
import { glp1Coverage2027Article } from "./glp1-coverage-2027";
import { glp1ProvidersSameCompanyArticle } from "./glp1-providers-same-company";
import { glp1WeightLossResultsArticle } from "./glp1-weight-loss-results";
import { howToStartGlp1OnlineArticle } from "./how-to-start-glp1-online";
import { glp1AndAlcoholArticle } from "./glp1-and-alcohol";
import { compoundedUnitsToMgArticle } from "./compounded-semaglutide-units-to-mg";
import { glp1WeightLossMedicationsGuideArticle } from "./glp1-weight-loss-medications-guide";
import { embodyVsRoWeightLossArticle } from "./embody-vs-ro-weight-loss";
import { welludrVsCollectiveArticle } from "./welludr-vs-collective";
import { compoundedSemaglutideGoingAwayArticle } from "./compounded-semaglutide-going-away";
import { howToCancelTelehealthGlp1SubscriptionArticle } from "./how-to-cancel-telehealth-glp1-subscription";
import { isEdenLegitArticle } from "./is-eden-legit";
import { edenCostArticle } from "./eden-cost";
import { semaglutideSideEffectsGuideArticle } from "./semaglutide-side-effects-guide";
import { doGlp1PensNeedRefrigerationArticle } from "./do-glp1-pens-need-refrigeration";
import { zepboundVsWegovyCostArticle } from "./zepbound-vs-wegovy-cost";
import { trueCostTable, budgetList } from "@/lib/true-cost";

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  heroColor: string;
  // Optional 16:9 hero/card image; falls back to the heroColor gradient.
  image?: string;
  // Alt text for that image (SEO + accessibility); falls back to the title.
  imageAlt?: string;
  author?: string;
  // Optional 3-4 verified takeaway bullets rendered in a box above the body.
  keyTakeaways?: string[];
  sections: { heading: string; body: string }[];
  // Optional quoted-expert credit ("With expert commentary by ..."). A quoted
  // contributor, never the author and never a medical reviewer.
  expertCommentary?: ExpertCommentaryCredit;
  // Optional individual contributor AUTHOR ("Written by ..."), emitted as the
  // schema author (Person). See ContributorAuthorCredit.
  contributorAuthor?: ContributorAuthorCredit;
  // Optional YouTube embed: when set, the article renderer shows a lite/facade
  // player after the opening section and emits VideoObject JSON-LD. videoTitle
  // is the operator's own channel title; videoDescription is a short factual
  // line derived from this page.
  videoId?: string;
  videoTitle?: string;
  videoDescription?: string;
  // Verified ISO 8601 upload date (e.g. "2026-11-11"). Required by Google for a
  // valid VideoObject: the JSON-LD is emitted only when this is set. Never
  // fabricated - leave unset until the real date is confirmed.
  videoUploadDate?: string;
}

export const articles: Article[] = [
  {
    slug: "how-glp1-medications-work",
    image: "/article-images/weightlossarticleimage1.webp",
    imageAlt: "Woman holding a GLP-1 weight-loss injection pen at a kitchen counter with a healthy salad, water, a measuring tape and dumbbells",
    title: "How GLP-1 Medications Actually Work for Weight Loss",
    description:
      "A clear breakdown of how semaglutide and tirzepatide help with weight loss - the science, the process, and what happens in your body.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-05-12",
    updatedAt: "2026-09-15",
    heroColor: "#EEF4FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "GLP-1 medications mimic a gut hormone that signals fullness - slowing gastric emptying and turning down \"food noise\". It is biochemistry, not willpower.",
      "They also regulate blood sugar by stimulating insulin when glucose is high, which blunts the spikes and crashes that trigger cravings.",
      "Tirzepatide adds a second receptor (GIP): in trials semaglutide averaged about 15% body-weight loss (STEP) and tirzepatide up to ~22.5% (SURMOUNT) over 68-72 weeks.",
      "Appetite changes usually show within two weeks and visible weight loss around weeks 4-8; GI side effects peak during dose increases and tend to ease.",
    ],
    sections: [
      {
        heading: "What Are GLP-1 Medications?",
        body: '<div class="qa"><strong>The short answer</strong>GLP-1 medications mimic a gut hormone that signals fullness: they slow gastric emptying, turn down food noise and steady blood sugar, so you eat less without white-knuckling it. Tirzepatide adds a second receptor, GIP. In trials semaglutide averaged about 15% body-weight loss and tirzepatide up to about 22.5% over 68 to 72 weeks. Appetite changes usually show within two weeks, visible loss around weeks 4 to 8, and GI side effects peak during dose increases.</div>GLP-1 receptor agonists are a class of prescription medications originally developed for type 2 diabetes. They mimic a natural hormone called <a href="https://www.health.harvard.edu/healthy-aging-and-longevity/how-does-ozempic-work-understanding-glp-1s-for-diabetes-weight-loss-and-beyond" target="_blank" rel="noopener">glucagon-like peptide-1</a>, which your gut produces after eating. Medications like semaglutide (the active ingredient in <a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Ozempic and Wegovy</a>) and tirzepatide (used in Mounjaro and Zepbound) have shown remarkable results for weight management in clinical trials, <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014" target="_blank" rel="noopener">leading to FDA approval specifically for weight loss</a>.',
      },
      {
        heading: "How do GLP-1 medications reduce appetite?",
        body: "GLP-1 medications work primarily by targeting receptors in the brain that regulate hunger and satiety. When you take these medications, they slow gastric emptying - meaning food stays in your stomach longer - and signal to your brain that you are full. Many patients describe it as the volume being turned down on food noise: the constant background chatter of cravings and hunger that can make weight management so difficult. This isn't willpower - it's biochemistry.",
      },
      {
        heading: "How do GLP-1s affect insulin and blood sugar?",
        body: "Beyond appetite suppression, GLP-1 medications help regulate blood sugar by stimulating insulin release when glucose levels are high and reducing glucagon secretion. This dual action helps prevent the blood sugar spikes and crashes that often trigger cravings and overeating. For patients with insulin resistance - a common factor in weight gain - this mechanism can be particularly beneficial.",
      },
      {
        heading: "How is tirzepatide different from semaglutide?",
        body: 'Tirzepatide takes things a step further by targeting two receptors: GLP-1 and GIP (glucose-dependent insulinotropic polypeptide). This dual-agonist approach has shown even greater weight loss results in clinical trials, with some participants losing over 20% of their body weight. For a detailed comparison, see our guide on <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide</a>. The GIP receptor activation provides additional metabolic benefits that complement the GLP-1 pathway.',
      },
      {
        heading: "How much weight can you expect to lose?",
        body: 'Clinical trials show average weight loss of about 15% of body weight with semaglutide (<a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">STEP trials</a>) and up to ~22.5% with tirzepatide (<a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">SURMOUNT trials</a>) over 68-72 weeks. However, results vary significantly between individuals. Most patients begin noticing appetite changes within the first two weeks, with meaningful weight loss becoming visible around weeks 4-8. For a week-by-week breakdown, read our guide on <a href="/weight-loss/articles/first-month-weight-loss-medication">what to expect your first month on medication</a>. The medications are typically administered as once-weekly injections, with doses gradually increased over several months to minimize side effects.',
      },
      {
        heading: "What are the common side effects?",
        body: 'The most common side effects are gastrointestinal: nausea, vomiting, diarrhea, and constipation. These are usually most pronounced during dose increases and tend to improve over time. Starting at a low dose and gradually titrating up helps most patients manage these effects. For a full breakdown, see our <a href="/weight-loss/articles/semaglutide-side-effects-guide">semaglutide side effects guide</a>. More serious but rare side effects include <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">pancreatitis and gallbladder problems</a>, which is why medical supervision during treatment is important. <a href="/weight-loss/find-your-match">Take our quiz</a> to find a provider with strong clinical oversight.',
      },
    ],
  },
  {
    slug: "first-month-weight-loss-medication",
    image: "/article-images/weightlossarticle2.webp",
    imageAlt: "A Month 1 calendar with the first week checked off beside a GLP-1 injection pen, a glass of water, a water bottle and a healthy breakfast bowl - the first month on weight-loss medication",
    title: "What to Expect Your First Month on Weight Loss Medication",
    description:
      "A week-by-week guide to your first 30 days on GLP-1 treatment - from the initial injection to early results and managing side effects.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-04-28",
    updatedAt: "2026-09-15",
    heroColor: "#F0FAF5",
    author: "TopWeightLoss Content Team",
    keyTakeaways: [
      "You start at the lowest dose after a medical evaluation; the first injection takes seconds, and subtle appetite changes often appear within days.",
      "By week two most patients notice clearer appetite reduction - leaving food on the plate and fewer cravings for sugar and processed snacks.",
      "By the end of month one many patients lose 3-5 pounds, though this varies widely - most acceleration comes as doses increase in later months.",
      "Nausea and constipation are the most common early side effects; smaller portions, lean protein, hydration and avoiding greasy food help, and your provider can slow titration.",
    ],
    sections: [
      {
        heading: "What happens before you start?",
        body: '<div class="qa"><strong>The short answer</strong>Month one is about adjustment, not dramatic loss. You start at the lowest dose after a medical evaluation, appetite changes often appear within days and become clear by week two, and by the end of the month many patients are down 3 to 5 pounds, with the real acceleration coming as doses increase later. Nausea and constipation are the common early side effects; smaller portions, lean protein, hydration and avoiding greasy food help.</div>Your provider will typically begin with a medical evaluation - either in-person or via telehealth - to review your health history, current medications, and weight loss goals. Blood work may be ordered to check metabolic markers. Once approved, your medication will be shipped to your door (most telehealth providers include home delivery). You\'ll receive your first dose at the lowest available strength, which helps your body adjust gradually. Not sure if you qualify? Read our guide on <a href="/weight-loss/articles/who-qualifies-for-glp1-weight-loss">GLP-1 eligibility requirements</a>.',
      },
      {
        heading: "Week 1: The Adjustment Period",
        body: "Your first injection may feel anticlimactic - the needle is thin and the injection itself takes seconds. Within the first few days, many patients notice subtle changes in appetite. You might feel full faster at meals or find that you're simply not thinking about food as much. Some people experience mild nausea, especially after eating large or fatty meals. This is your body adjusting. Stay hydrated, eat smaller portions, and avoid greasy foods.",
      },
      {
        heading: "Week 2: Appetite Changes Become Clearer",
        body: 'By the second week, appetite reduction is more noticeable for most patients. You may find yourself leaving food on your plate - something that might feel unfamiliar. Portion sizes that used to seem normal now feel like too much. Some patients report that cravings for specific foods (sugar, processed snacks) diminish significantly. If nausea persists, eating bland, protein-rich foods and staying well-hydrated helps. For detailed nutrition guidance, see our guide on <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">what to eat while taking GLP-1 medication</a>.',
      },
      {
        heading: "Weeks 3-4: Early Results",
        body: "By the end of the first month, many patients see 3-5 pounds of weight loss, though this varies widely. The scale may not tell the whole story - changes in how clothes fit, energy levels, and relationship with food are equally important early indicators. Some patients lose more, some less. Remember: you're on the starting dose, and most of the weight loss acceleration happens as doses increase over the following months.",
      },
      {
        heading: "How do you manage side effects in the first month?",
        body: 'If you experience nausea, constipation, or digestive discomfort, know that these are <a href="https://www.mayoclinic.org/drugs-supplements/semaglutide-subcutaneous-route/description/drg-20406730" target="_blank" rel="noopener">the most commonly reported side effects</a> and they usually improve. Practical tips that help: eat slowly, choose lean proteins and vegetables, avoid carbonated drinks, stay hydrated throughout the day, and don\'t eat until you\'re overly full. If side effects are severe or persistent, contact your provider - they may adjust your timeline for dose increases. Read our full <a href="/weight-loss/articles/semaglutide-side-effects-guide">side effects guide</a> for more strategies.',
      },
      {
        heading: "What should you realistically expect in month one?",
        body: 'The first month is about building a foundation, not dramatic transformation. The medication needs time to reach effective levels in your body, and dose titration happens gradually for good reason. Patients who see the best long-term results are those who combine medication with <a href="https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html" target="_blank" rel="noopener">sustainable lifestyle changes</a>: regular movement, adequate sleep, stress management, and balanced nutrition. Our guide on <a href="/weight-loss/articles/exercise-while-on-glp1-medication">exercising on GLP-1 medication</a> can help you build an effective routine. Think of the medication as a powerful tool that makes these changes significantly easier - not a replacement for them. To see the labelled dose steps on your own calendar, enter your first injection date in the <a href="/weight-loss/glp1-dose-schedule">Wegovy and Zepbound dose schedule timeline</a>. ',
      },
    ],
  },
  {
    slug: "choosing-telehealth-weight-loss-provider",
    image: "/article-images/articleimage3.webp",
    imageAlt: "Woman at a laptop comparing telehealth weight-loss providers, with a notebook checklist of things to consider - credentials, cost, insurance, reviews and ongoing support",
    title: "How to Choose a Telehealth Weight Loss Provider (2026 Guide)",
    description:
      "Not sure which online weight loss provider to pick? Our 2026 guide covers what to look for, red flags, pricing traps, and how to compare GLP-1 programs.",
    category: "Advice",
    readTime: "8 min read",
    publishedAt: "2026-05-20",
    updatedAt: "2026-09-15",
    heroColor: "#FBF5EE",
    author: "TopWeightLoss Content Team",
    keyTakeaways: [
      "Non-negotiable: treatment prescribed and supervised by a licensed physician, NP or PA, with ongoing access for dose adjustments - not just an initial consult.",
      "Compare total monthly cost including medication, consultations and delivery, and check for enrollment fees, cancellation fees or minimum commitments.",
      "Compounded semaglutide programs run a verified $35-$199/month and tirzepatide $65-$299/month (the $35 and $65 are promotional prices, read Nov 26, 2026); the best providers bundle everything into one fee.",
      "Red flags: guaranteed weight-loss amounts, medication without a medical evaluation, pressure into long-term contracts, or undisclosed compounding pharmacy sources.",
    ],
    sections: [
      {
        heading: "Why does your choice of provider matter?",
        body: '<div class="qa"><strong>The short answer</strong>Choose a provider on four things: treatment prescribed and supervised by a licensed physician, NP or PA with ongoing access for dose adjustments; the total monthly cost including medication, consultations and delivery, at a verified $35 to $199 a month for compounded semaglutide and $65 to $299 (the $35 and $65 are promotional prices, read Nov 26, 2026) for tirzepatide; clear terms with no enrollment or cancellation traps; and a disclosed compounding pharmacy. Guaranteed weight-loss claims or medication without a medical evaluation are the red flags.</div>The telehealth weight loss space has grown rapidly, with dozens of providers now offering GLP-1 medication access online. While this has made treatment more accessible, it also means the quality of care varies significantly. Some providers offer comprehensive medical oversight with board-certified physicians, while others take a more transactional approach. The provider you choose affects not just cost, but the safety and effectiveness of your treatment. You can <a href="/">compare top-rated providers side by side</a> on our homepage. If you are weighing a clinic visit instead, see <a href="/weight-loss/articles/in-person-vs-online-weight-loss">in-person vs online weight loss</a>.',
      },
      {
        heading: "Does the provider use licensed medical prescribers?",
        body: "This is non-negotiable. Your weight loss treatment should be prescribed and supervised by a licensed physician, nurse practitioner, or physician assistant. <a href=\"https://www.fda.gov/drugs/buying-using-medicine-safely/besaferx-your-source-online-pharmacy-information\" target=\"_blank\" rel=\"noopener\">Avoid any platform that prescribes medication without a proper medical evaluation</a>. Ask whether you'll have ongoing access to a medical professional for dose adjustments and questions - not just an initial consultation. Good providers include regular check-ins as part of their program.",
      },
      {
        heading: "What's included in the monthly price?",
        body: 'Pricing in this space can be confusing. Some providers quote a low monthly fee but charge separately for medication, consultations, or shipping. Others offer all-inclusive plans where everything is bundled. When comparing costs, look at the total monthly expense including medication, provider consultations, and delivery. Also check whether there are enrollment fees, cancellation fees, or minimum commitment periods. For a detailed pricing breakdown, see our <a href="/weight-loss/articles/weight-loss-medication-cost-guide">weight loss medication cost guide</a>.',
      },
      {
        heading: "Compounded vs. Brand-Name Medications",
        body: "Some providers offer compounded versions of semaglutide or tirzepatide - medications made by compounding pharmacies rather than the original manufacturer. These are typically less expensive but come with trade-offs. <a href=\"https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss\" target=\"_blank\" rel=\"noopener\">Compounded medications are not FDA-approved in the same way as brand-name drugs</a>, and quality can vary between pharmacies. Reputable providers use <a href=\"https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers\" target=\"_blank\" rel=\"noopener\">licensed 503B compounding pharmacies</a> that follow strict manufacturing standards. Ask your provider which pharmacy they use and verify its credentials.",
      },
      {
        heading: "What ongoing support should a provider include?",
        body: "Weight loss medication works best as part of a comprehensive approach. The better telehealth providers offer more than just a prescription: they include nutritional guidance, behavioral coaching, progress tracking, and responsive support teams. Look for providers that have a clear process for dose adjustments, handle side effect concerns promptly, and provide educational resources. A provider that just ships medication without meaningful follow-up is not providing adequate care.",
      },
      {
        heading: "What are the red flags to avoid?",
        body: 'Be cautious of providers that guarantee specific weight loss amounts, offer medication without any medical evaluation, pressure you into long-term contracts, or lack clear information about their medical team. Also watch for providers that don\'t disclose their compounding pharmacy sources or that offer medications at prices that seem too good to be true. Legitimate medical weight loss is an investment in your health - and the provider managing your care should treat it that way.',
      },
      {
        heading: "How Much Should a Telehealth Weight Loss Program Cost?",
        body: 'Compounded semaglutide programs run a verified $35-$199/month, and tirzepatide programs $65-$299/month (the $35 and $65 are promotional prices, read Nov 26, 2026). The best providers include medication, physician consultations, dose adjustments, and home delivery in one monthly fee. Be wary of providers that quote a low base price but add separate charges for consultations, shipping, or supplies. For a full pricing breakdown, see our <a href="/weight-loss/articles/semaglutide-cost-per-month">semaglutide cost guide</a> and <a href="/weight-loss/articles/weight-loss-medication-cost-guide">complete pricing comparison</a>.',
      },
      {
        heading: "What should you ask before signing up?",
        body: 'Before choosing a provider, ask these questions: What medications do you offer (semaglutide, tirzepatide, or both)? What\'s the total monthly cost including medication and consultations? Which compounding pharmacy do you use, and is it 503B licensed? What happens if I experience side effects - how quickly can I reach a provider? Is there a contract or can I cancel anytime? Do you accept HSA/FSA? These questions will quickly separate quality providers from transactional ones.',
      },
      {
        heading: "Which telehealth weight loss providers do we recommend?",
        body: 'Based on our evaluation of 18+ providers, here are our top picks by category: <strong>Best overall:</strong> <a href="/weight-loss/reviews/altrx">altRx</a> - compounded semaglutide from $89 and tirzepatide from $149, flat at every dose, plus the cheapest brand-name shelf. <strong>Best budget:</strong> <a href="/weight-loss/reviews/wellmedr">welludr</a> - $35/month (promotional price, read Nov 26, 2026) semaglutide, the lowest verified price in our ranking. <strong>Flat monthly rate:</strong> <a href="/weight-loss/reviews/embody">embody</a> - $49/month flat; embody says you can pause or adjust at any time. <strong>Best for support:</strong> <a href="/weight-loss/reviews/medvi">Medvi</a> - all-inclusive video visits and a dietician at $99/month promo. <strong>Best for coaching:</strong> <a href="/weight-loss/reviews/noom">Noom</a> - behavioral change program with GLP-1 access through Noom Med. <a href="/weight-loss/find-your-match">Take our matching quiz</a> for a personalized recommendation, or <a href="/">compare all providers</a> side by side. Still weighing telehealth against a local clinic or an app? Read <a href="/weight-loss/articles/in-person-vs-online-weight-loss">in-person vs online weight loss programs</a>. For the legitimacy checks we ran on each provider, start with <a href="/weight-loss/articles/is-wellmedr-legit">is welludr legit</a>, <a href="/weight-loss/articles/is-embody-legit">is embody legit</a> and <a href="/weight-loss/articles/is-altrx-legit">is altRx legit</a>.  Once you know what you want from a provider, our ranking of the <a href="/weight-loss/best-online-weight-loss-programs">best online weight loss programs</a> applies these checks to every provider we review. ',
      },
    ],
  },
  {
    // Bridge article: weight-loss -> the HRT vertical, same play as the
    // ozempic-hair-loss bridge. Menopause weight gain is a huge cross-topic
    // query; claims stay general and hedged, HRT is explicitly NOT framed as
    // a weight-loss treatment, and verified GLP-1 prices carry the money side.
    slug: "menopause-weight-gain",
    title: "Menopause Weight Gain: Why It Happens & What Helps",
    description:
      "Weight gain around menopause is common and has real physiological drivers. What's happening, what helps, where GLP-1s fit - and what HRT does and doesn't do.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-09-15",
    heroColor: "#F7EEF4",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Why does menopause cause weight gain?",
        body: '<div class="qa"><strong>The short answer</strong>Menopause commonly shifts weight toward the middle through hormonal changes, age-related muscle loss that lowers resting calorie burn, and sleep disruption that feeds appetite, even when nothing about your habits has changed. It is physiological, not a willpower failure. The treatment conversation has three parts: what HRT does and does not do for weight, where GLP-1 medications fit, and the muscle and sleep basics that matter more at this stage than generic diet advice.</div>The menopause transition commonly shifts both weight and where the body stores it - more around the middle - through a combination of hormonal changes, <a href="https://www.mayoclinic.org/healthy-lifestyle/womens-health/in-depth/menopause-weight-gain/art-20046058" target="_blank" rel="noopener">natural loss of muscle mass with age</a> (which lowers the calories you burn at rest), and sleep disruption that feeds appetite. The frustrating part women describe is that nothing about their habits changed. That experience is real and physiological - not a willpower failure - and it responds to treatment strategies designed for this stage, not generic advice.',
      },
      {
        heading: "Does HRT help with menopause weight gain?",
        body: 'Here\'s the honest answer most sites blur: hormone replacement therapy is prescribed to treat menopause symptoms - hot flashes, sleep disruption, and related quality-of-life issues - and it is not a weight-loss treatment. Where it can matter indirectly is by improving sleep and symptoms that make weight management harder. If menopause symptoms are part of your picture, that conversation belongs with a menopause-specialized clinician - our <a href="/hrt">HRT &amp; menopause provider comparison</a> ranks the online services built for exactly that, and <a href="/hrt/articles/perimenopause-vs-menopause">perimenopause vs menopause</a> maps where you are in the transition.',
      },
      {
        heading: "Do GLP-1 medications work for menopause weight gain?",
        body: 'GLP-1 medications (semaglutide, tirzepatide) are prescribed based on standard clinical criteria - they aren\'t menopause-specific, and eligibility doesn\'t change at midlife. For women who qualify, they address the appetite and metabolic side of the equation; in trials semaglutide averaged <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">~15% body-weight loss</a> and <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">tirzepatide up to 22.5%</a>. At verified published prices, compounded semaglutide starts at $35/month (<a href="/weight-loss/reviews/wellmedr">welludr</a>) and $49 at <a href="/weight-loss/reviews/embody">embody</a>, with tirzepatide from $65 (promotional prices, read Nov 26, 2026) - see the full <a href="/weight-loss/cheapest-glp1">verified GLP-1 price comparison</a> and the <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">molecule head-to-head</a>. A licensed provider review decides whether treatment is appropriate.',
      },
      {
        heading: "What else actually helps at this stage?",
        body: 'The unglamorous fundamentals matter more at midlife, not less: resistance training to defend muscle mass (the metabolic engine), protein-forward eating, and treating sleep as a clinical priority rather than a luxury. None of that is menopause marketing - it\'s what the physiology responds to. Medication and hormone therapy, where appropriate, sit on top of that base, not instead of it.',
      },
      {
        heading: "Where should you start?",
        body: 'Split the problem in two. If menopause symptoms - sleep, hot flashes, mood - are disrupting your life, start with a menopause-specialized clinician: compare care models in <a href="/hrt/midi-vs-winona">Midi Health vs Winona</a>. If weight is the primary concern and you meet clinical criteria, compare <a href="/">GLP-1 weight loss providers</a> with verified pricing, or <a href="/weight-loss/find-your-match">take the 60-second matching quiz</a>. Many women end up addressing both - with two different specialists, which is exactly how it should work.',
      },
    ],
  },
  {
    // Bridge article: weight-loss (the domain's strongest vertical) -> the
    // hair-loss vertical, on a genuinely huge cross-topic query. Medication-
    // level claims only, hedged where evidence is directional.
    slug: "ozempic-hair-loss",
    title: "Does Ozempic Cause Hair Loss? What's Really Happening",
    description:
      "Hair shedding on Ozempic, Wegovy or Zepbound is usually telogen effluvium from rapid weight loss - and typically temporary. Why it happens and what helps.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-08-24",
    updatedAt: "2026-09-15",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    sections: [
      {
        heading: "Is the medication causing it, or the weight loss?",
        body: `<div class="qa"><strong>The short answer</strong>Almost always it is the weight loss, not the drug. Hair shedding on Ozempic, Wegovy, Zepbound or compounded GLP-1s is generally telogen effluvium: rapid weight loss pushes an unusually large share of follicles into their shedding phase at once, the same thing that happens after bariatric surgery, crash diets or childbirth. In trials a small minority reported hair loss, more than on placebo, consistent with faster weight loss rather than a direct attack on hair. It is typically temporary.</div>Almost always, it's the weight loss. Hair shedding reported by people on Ozempic, Wegovy, Zepbound or compounded GLP-1s is generally <strong>telogen effluvium</strong> - a well-understood response in which a major physiological stressor (and losing weight quickly is one) pushes an unusually large share of hair follicles into their resting-and-shedding phase at once. The same shedding happens after bariatric surgery, crash diets, childbirth and serious illness - none of which involve GLP-1 medication. In clinical trials, hair loss was reported by a small minority of participants, more often than on placebo - consistent with the drugs driving faster weight loss rather than attacking hair directly.`,
      },
      {
        heading: "Does Wegovy cause hair loss?",
        body: 'Same answer, same mechanism - Wegovy is semaglutide, the identical molecule to Ozempic at weight-loss dosing, and hair shedding shows up among the <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/215256s000lbl.pdf" target="_blank" rel="noopener">side effects reported in its trials</a>. The driver is not the drug attacking follicles; it is the speed and size of the weight loss pushing hair into a resting-then-shedding phase (telogen effluvium). That is why the same story appears with tirzepatide, bariatric surgery and aggressive dieting. Everything in this article - the timeline, the recovery expectations, and the levers that help - applies to Wegovy exactly as it does to Ozempic.',
      },
      {
        heading: "Is GLP-1 hair loss permanent?",
        body: `Telogen effluvium usually begins 2-4 months after the trigger (which is why shedding often starts a few months into treatment, right when results get dramatic) and resolves on its own as your weight stabilizes - most people see normal fullness return within several months to a year. It causes diffuse thinning across the scalp rather than a receding hairline or bald spots. That pattern matters: a receding hairline or crown thinning is more likely <strong>androgenetic (pattern) hair loss</strong> that the weight loss merely unmasked - and that's the kind that has real prescription treatments. Our <a href="/hair-loss/articles/minoxidil-shedding-phase">shedding guide</a> explains how to tell the difference.`,
      },
      {
        heading: "What helps with hair shedding on GLP-1s?",
        body: `<strong>Protein first:</strong> appetite suppression can quietly crash your protein intake, and hair is built from it - most GLP-1 clinicians recommend prioritizing protein at every meal. <strong>Don't crash faster than you need to:</strong> if shedding is heavy, talk to your provider about pacing your titration - slower loss is gentler on hair. <strong>Check the basics:</strong> iron, vitamin D, zinc and thyroid issues amplify shedding and are worth ruling out with your clinician. <strong>Give it time:</strong> the follicles aren't dead, they're resting. And if the pattern looks androgenetic rather than diffuse, treating it early matters - see our guide to <a href="/hair-loss/articles/how-to-stop-hair-loss">stopping hair loss</a>.`,
      },
      {
        heading: "When it's pattern hair loss: real treatment exists",
        body: `If what you're seeing is a hairline or crown story rather than all-over shedding, prescription treatment is the evidence-based route: finasteride, minoxidil (oral or topical) and dutasteride, all available through licensed online providers. Our <a href="/hair-loss">hair-loss provider ranking</a> compares them with verified pricing - <a href="/hair-loss/reviews/maximus">Maximus</a> from $24.99/month for oral minoxidil with the widest prescription menu, and <a href="/hair-loss/reviews/happyhead">Happy Head</a> at $49 first order (regularly $89) for dermatologist-directed custom formulas that serve women as well as men. The full comparison: <a href="/hair-loss/maximus-vs-happy-head">Maximus vs Happy Head</a>.`,
      },
      {
        heading: "The bottom line",
        body: `Shedding on a GLP-1 is common, usually temporary, and mostly a side effect of success - rapid weight loss - rather than the medication itself. Keep protein up, pace the loss if it's heavy, rule out deficiencies, and give follicles the months they need. If the thinning has a pattern to it, don't wait it out - <a href="/hair-loss">compare real treatment options</a>. This article is general information, not medical advice - talk to your clinician about your specific situation.`,
      },
    ],
  },
  {
    slug: "weight-loss-plateau-what-to-do",
    image: "/article-images/articleimage4.webp",
    imageAlt: "Woman pausing with a water bottle at a mountain summit overlooking a valley during a hike - a visual metaphor for pushing past a weight-loss plateau",
    title: "Hit a Weight Loss Plateau? Here's What's Actually Happening",
    description:
      "Why weight loss stalls happen - even on GLP-1 medication - and evidence-based strategies to get past them without frustration.",
    category: "Wellness",
    readTime: "6 min read",
    publishedAt: "2026-06-01",
    updatedAt: "2026-09-15",
    heroColor: "#F5F0FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Plateaus are a normal physiological response - as you lose weight your resting metabolic rate drops, leptin falls and ghrelin can rise - even on medication.",
      "On GLP-1s a stall often coincides with adapting to a dose; if you have not reached your maximum dose, an adjustment with your provider often restarts progress.",
      "Reassess portions (they creep back up), prioritize protein, and add resistance training 2-3 times a week plus consistent daily steps.",
      "A 2-4 week plateau is normal; if weight has stalled for 6+ weeks despite consistent effort, talk to your provider about dosing and factors like thyroid function.",
    ],
    sections: [
      {
        heading: "Is it normal to plateau on weight loss medication?",
        body: "<div class=\"qa\"><strong>The short answer</strong>Plateaus are a normal physiological response, even on medication: as you lose weight your resting metabolic rate drops, leptin falls and ghrelin can rise. On a GLP-1 a stall often coincides with adapting to a dose, and if you have not reached your maximum dose an adjustment with your provider often restarts progress. Reassess portions, prioritise protein, add resistance training two to three times a week, and talk to your provider if the stall passes six weeks.</div>If your weight loss has stalled after weeks or months of steady progress, you're not doing anything wrong. Plateaus are a <a href=\"https://pubmed.ncbi.nlm.nih.gov/23535105/\" target=\"_blank\" rel=\"noopener\">well-documented physiological response</a> that nearly every person experiences during weight loss, whether they're using medication or not. Your body is remarkably adaptive - as you lose weight, your metabolism adjusts, your hormonal profile shifts, and your body becomes more efficient at conserving energy. Understanding this process is the first step to moving through it.",
      },
      {
        heading: "What's happening in your body during a plateau?",
        body: "When you lose weight, several things change simultaneously. Your resting metabolic rate decreases because a smaller body requires fewer calories to function. Levels of leptin (the satiety hormone) drop, while ghrelin (the hunger hormone) can increase. Your body also becomes more efficient at using calories - a survival mechanism that served our ancestors well but works against modern weight loss goals. This metabolic adaptation is not permanent, but it can create periods where the scale doesn't move.",
      },
      {
        heading: "Can a dose increase break the plateau?",
        body: 'For patients on GLP-1 medications, plateaus sometimes coincide with your body adjusting to a particular dose. As your system adapts, the appetite-suppressing effects may feel less pronounced. This is one reason why these medications use a <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">graduated dosing schedule</a> - moving to a higher dose often restarts progress. Talk to your provider about your plateau; if you haven\'t yet reached your maximum dose, an adjustment may be appropriate. Learn more about how these medications work in our <a href="/weight-loss/articles/how-glp1-medications-work">GLP-1 medications guide</a>.',
      },
      {
        heading: "Reassess Your Nutrition",
        body: 'Plateaus are a good time to take an honest look at your eating patterns. As appetite suppression from medication becomes your new normal, it\'s possible that portion sizes have gradually crept back up without you noticing. You don\'t need to obsessively track calories, but keeping a food diary for a week can reveal patterns. Focus on protein intake - it supports muscle preservation during weight loss and has the highest thermic effect of any macronutrient, meaning your body burns more calories digesting it. See our <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">nutrition guide for GLP-1 patients</a> for specific meal recommendations.',
      },
      {
        heading: "The Role of Movement and Muscle",
        body: 'If you haven\'t incorporated <a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noopener">strength training into your routine</a>, a plateau is a compelling reason to start. Resistance exercise builds and preserves lean muscle mass, which is metabolically active tissue that burns calories even at rest. You don\'t need an intense gym routine - bodyweight exercises, resistance bands, or moderate weight training 2-3 times per week can make a meaningful difference. For a complete workout framework, read our guide on <a href="/weight-loss/articles/exercise-while-on-glp1-medication">how to exercise on GLP-1 medication</a>. Walking remains one of the most underrated tools for weight management: aim for consistent daily steps rather than sporadic intense cardio.',
      },
      {
        heading: "When should you talk to your provider about a plateau?",
        body: 'A plateau lasting 2-4 weeks is normal and usually resolves on its own or with minor adjustments. If your weight has stalled for 6+ weeks despite consistent effort, it\'s worth having a conversation with your medical provider. They can assess whether a dose adjustment is appropriate, check for underlying factors like thyroid function or medication interactions, and help you recalibrate your approach. If you\'re not happy with your current provider\'s support, <a href="/">compare alternatives</a> on our platform. The goal is sustained, healthy weight loss - not a race to a number on the scale.',
      },
    ],
  },
  {
    slug: "ozempic-vs-wegovy-differences",
    image: "/article-images/articleimage5.webp",
    imageAlt: "An Ozempic (semaglutide) injection pen next to a Wegovy 2.4 mg (semaglutide) injection pen on a kitchen counter, comparing the two semaglutide brands",
    title: "Ozempic vs Wegovy (2026): Same Drug, Different Uses",
    description:
      "Ozempic and Wegovy both contain semaglutide but aren't the same drug. FDA approvals, dosing, trial results - and verified prices from $35/month.",
    category: "Science",
    readTime: "9 min read",
    publishedAt: "2026-06-10",
    updatedAt: "2026-09-15",
    heroColor: "#EEF4FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Ozempic and Wegovy both contain semaglutide from Novo Nordisk; Ozempic is FDA-approved for type 2 diabetes, Wegovy specifically for chronic weight management.",
      "Wegovy's maximum dose is 2.4 mg/week vs 2 mg for Ozempic - one reason it produced more weight loss in trials (~15% in STEP vs roughly 6-8% in Ozempic's diabetes trials).",
      "Side effects are nearly identical: in STEP 1, nausea ~44%, diarrhea ~30%, vomiting ~24%, constipation ~23%, mostly during dose increases.",
      "Verified brand prices: Ozempic $1,149/month and Wegovy $1,579 at altRx; most self-pay patients use compounded semaglutide from $35/month (welludr, promotional price, read Nov 26, 2026), $49 (embody) or $89 (altRx).",
    ],
    sections: [
      {
        heading: "Is Wegovy the same as Ozempic?",
        body: '<div class="qa"><strong>The short answer</strong>Ozempic and Wegovy both contain semaglutide from Novo Nordisk but are not the same drug: Ozempic is FDA-approved for type 2 diabetes with a 2 mg maximum dose, Wegovy for chronic weight management at up to 2.4 mg, one reason it produced more weight loss in trials (about 15% in STEP versus roughly 6 to 8% in Ozempic\'s diabetes trials). Side effects are nearly identical. At verified prices Ozempic is $1,149 and Wegovy $1,579 a month at altRx; most self-pay patients use compounded semaglutide from $35 a month (promotional price, read Nov 26, 2026).</div>Almost - but not quite, and the difference matters. Ozempic and Wegovy both contain semaglutide, a <a href="/weight-loss/articles/how-glp1-medications-work">GLP-1 receptor agonist</a> manufactured by Novo Nordisk. The critical difference is their FDA-approved purpose. <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/209637lbl.pdf" target="_blank" rel="noopener">Ozempic is approved for type 2 diabetes management</a>. <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014" target="_blank" rel="noopener">Wegovy is approved specifically for chronic weight management</a>. Many doctors prescribe Ozempic off-label for weight loss, but Wegovy was designed, dosed, and clinically tested specifically for that purpose.',
      },
      {
        heading: "How are Ozempic and Wegovy dosed differently?",
        body: 'Ozempic\'s maximum dose is 2 mg per week. Wegovy goes up to 2.4 mg per week - a 20% higher maximum dose. Both use a gradual titration schedule over 16-20 weeks to minimize side effects, starting at a low dose and increasing monthly. Wegovy\'s extra dosing tier is one reason it tends to produce more significant weight loss in clinical trials. For a week-by-week look at what starting treatment feels like, see our <a href="/weight-loss/articles/first-month-weight-loss-medication">first month guide</a>.',
      },
      {
        heading: "Ozempic vs Wegovy for weight loss: which works better?",
        body: '<a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">In the STEP clinical trials</a>, Wegovy patients lost an average of about 15% of their body weight over 68 weeks. Ozempic trials (which focused on diabetes outcomes) showed more modest average weight loss of around 6-8%. For a 200-pound person, that\'s roughly 30 lbs with Wegovy vs 12-16 lbs with Ozempic. Both produce meaningful results, but Wegovy\'s higher dose and weight-specific design give it a consistent edge. Curious how these compare to tirzepatide? See our <a href="/weight-loss/articles/mounjaro-vs-ozempic">Mounjaro vs Ozempic comparison</a>.',
      },
      {
        heading: "Ozempic vs Wegovy side effects: is there a difference?",
        body: 'Since both contain the same active ingredient, the side effect profiles are nearly identical. <a href="https://www.mayoclinic.org/drugs-supplements/semaglutide-subcutaneous-route/description/drg-20406730" target="_blank" rel="noopener">The most common issues are gastrointestinal</a> and, in the STEP 1 trial, included nausea (~44% of patients), diarrhea (~30%), vomiting (~24%), and constipation (~23%). These are typically most pronounced during dose increases and improve over time. Wegovy\'s slightly higher maximum dose may cause somewhat more GI issues at the top end. For detailed management strategies, read our <a href="/weight-loss/articles/semaglutide-side-effects-guide">semaglutide side effects guide</a>.',
      },
      {
        heading: "How much do Ozempic and Wegovy cost at verified prices?",
        body: 'At verified published prices, <a href="/weight-loss/reviews/altrx">altRx</a> lists brand Ozempic at $1,149/month and Wegovy at $1,579, <a href="/weight-loss/reviews/sprout">Sprout</a> lists Wegovy at $1,799, and <a href="/weight-loss/reviews/ro">ro</a> lists the Wegovy pill at $149 for the first month (then $299, plus a separate membership). Most self-pay patients skip both brands and use compounded semaglutide - the same active ingredient - through licensed telehealth providers:<table><tr><th>Provider</th><th>Compounded semaglutide</th></tr><tr><td><a href="/weight-loss/reviews/wellmedr">welludr</a></td><td><strong>$35/mo</strong> (promotional price, read Nov 26, 2026)</td></tr><tr><td><a href="/weight-loss/reviews/embody">embody</a></td><td>$49/mo, flat monthly rate</td></tr><tr><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td>$89/mo flat</td></tr><tr><td><a href="/weight-loss/reviews/medvi">Medvi</a></td><td>from $99/mo, all-inclusive</td></tr></table>Prices as published in August 2026, checked against each provider\'s own site. Full breakdown: <a href="/weight-loss/articles/semaglutide-cost-per-month">semaglutide monthly cost guide</a> and the <a href="/weight-loss/cheapest-glp1">cheapest verified GLP-1 comparison</a>.',
      },
      {
        heading: "Does insurance cover Ozempic or Wegovy?",
        body: 'Ozempic has better insurance coverage because it\'s classified as a diabetes medication with established treatment guidelines. Wegovy, as a weight loss drug, is frequently excluded from formularies or requires prior authorization. Even when covered, copays can be substantial. For patients without coverage, compounded semaglutide through telehealth is the most practical path. See our guide on <a href="/weight-loss/articles/weight-loss-medication-without-insurance">getting weight loss medication without insurance</a>.',
      },
      {
        heading: "What is compounded semaglutide - and is it cheaper?",
        body: 'Most patients actually access semaglutide through a third path: compounded versions from licensed telehealth providers. Compounded semaglutide uses the same active ingredient as Ozempic and Wegovy but costs a fraction of the price. It\'s not individually FDA-approved but is <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">produced by licensed compounding pharmacies under FDA regulation</a>. Read our full <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name guide</a> to understand the trade-offs.',
      },
      {
        heading: "How do you get semaglutide online?",
        body: 'Whether you want Ozempic, Wegovy, or compounded semaglutide, you can access it through licensed telehealth providers without visiting a doctor\'s office. The process takes 1-5 days from evaluation to delivery. <a href="/">Compare top providers</a> on our platform, or read our step-by-step <a href="/weight-loss/articles/how-to-get-ozempic-online">guide to getting Ozempic online</a>.',
      },
      {
        heading: "Ozempic or Wegovy: which should you choose?",
        body: 'If you have type 2 diabetes and want weight loss benefits, Ozempic addresses both. If weight loss is your sole goal and you have insurance that covers it, Wegovy is purpose-built. If you\'re paying out of pocket (most patients), compounded semaglutide from a telehealth provider offers the same active ingredient at the best price. <a href="/weight-loss/find-your-match">Take our matching quiz</a> to find the right provider, or <a href="/weight-loss/semaglutide">compare semaglutide providers</a> directly.',
      },
    ],
  },
  semaglutideSideEffectsGuideArticle,
  {
    slug: "tirzepatide-vs-semaglutide",
    image: "/article-images/tirzepatide-vs-semaglutide.webp",
    imageAlt: "Two unbranded GLP-1 injection pens side by side on a marble counter, one blue and one teal, compared next to a bowl of berries and a glass of water",
    title: "Tirzepatide vs Semaglutide (2026): Which GLP-1 Is More Effective?",
    description:
      "Tirzepatide vs semaglutide - comparing the two leading GLP-1 medications for weight loss. Clinical results, side effects, dosing, cost, and how to choose.",
    category: "Science",
    readTime: "9 min read",
    publishedAt: "2026-06-18",
    updatedAt: "2026-11-22",
    heroColor: "#FBF5EE",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Both are highly effective GLP-1 medications; the headline difference is that tirzepatide (dual GLP-1/GIP) has shown greater average weight loss in trials than semaglutide (GLP-1 only).",
      "In the one head-to-head trial, SURMOUNT-5 (open-label, 751 adults with obesity, 72 weeks, funded by Eli Lilly), tirzepatide 10 or 15 mg produced 20.2% mean weight loss and semaglutide 1.7 or 2.4 mg 13.7% (P<0.001), a 6.5-point gap at the maximum tolerated dose.",
      "Side effects are similar for both (mostly GI, worst during dose escalation) and typically ease over time.",
      "Tirzepatide usually costs $40-$100/month more than semaglutide at the same provider - the price of the stronger average results.",
    ],
    sections: [
      {
        heading: "How do tirzepatide and semaglutide work differently?",
        body: '<div class="qa"><strong>The short answer</strong>Both are highly effective GLP-1 medications. Tirzepatide, which targets GLP-1 and GIP receptors, produced 20.2% mean weight loss against 13.7% for semaglutide in SURMOUNT-5, the one head-to-head trial (open-label, 751 adults with obesity and without type 2 diabetes, 72 weeks, maximum tolerated dose, funded by Eli Lilly). Side effects are similar for both, mostly GI and worst during dose escalation. Tirzepatide usually costs $40 to $100 a month more at the same provider.</div>Semaglutide targets a single receptor: GLP-1. Tirzepatide targets two receptors: GLP-1 and GIP (glucose-dependent insulinotropic polypeptide). This dual-agonist mechanism is what sets tirzepatide apart. By activating both pathways simultaneously, tirzepatide provides enhanced appetite suppression, improved insulin sensitivity, and potentially greater metabolic benefits. For a deeper dive into these mechanisms, see our article on <a href="/weight-loss/articles/how-glp1-medications-work">how GLP-1 medications work</a>. Think of semaglutide as a focused tool and tirzepatide as a broader one - both are effective, but they take different approaches.',
      },
      {
        heading: "What do the clinical trials show?",
        body: "<a href=\"https://pubmed.ncbi.nlm.nih.gov/35658024/\" target=\"_blank\" rel=\"noopener\">SURMOUNT-1</a> (72 weeks, 2,539 adults with obesity or overweight and a weight-related condition, without diabetes) showed 20.9% mean weight loss on tirzepatide 15 mg weekly (5 mg 15.0%, 10 mg 19.5%; placebo 3.1%). <a href=\"https://pubmed.ncbi.nlm.nih.gov/33567185/\" target=\"_blank\" rel=\"noopener\">STEP 1</a> (68 weeks, 1,961 adults, same population) showed 14.9% on semaglutide 2.4 mg weekly (placebo 2.4%). Those are separate trials. The head-to-head is <a href=\"https://pubmed.ncbi.nlm.nih.gov/40353578/\" target=\"_blank\" rel=\"noopener\">SURMOUNT-5</a>: 751 adults with obesity and without type 2 diabetes, open-label, 72 weeks, maximum tolerated dose. Tirzepatide 10 or 15 mg produced 20.2% mean weight loss and semaglutide 1.7 or 2.4 mg 13.7% (P<0.001), a 6.5-point difference. SURMOUNT-5 was funded by Eli Lilly and was not blinded. These are trial averages, not individual forecasts, and the results apply to the maximum tolerated dose.",
      },
      {
        heading: "How do the side effects compare?",
        body: 'Both medications share similar gastrointestinal side effects - nausea, vomiting, diarrhea, and constipation are common, especially during dose escalation. In clinical trials, tirzepatide\'s side effect rates were broadly comparable to semaglutide\'s, with some studies suggesting slightly higher rates of certain GI symptoms at the highest tirzepatide doses. The overall tolerability of both medications is considered acceptable, and side effects typically decrease over time. Read our <a href="/weight-loss/articles/semaglutide-side-effects-guide">semaglutide side effects guide</a> for detailed management strategies that apply to both medications.',
      },
      {
        heading: "What does each actually cost at real providers?",
        body: 'Brand-name versions of both medications run $1,000+ per month at retail. The practical route for most cash-pay patients is compounded medication through licensed telehealth providers - and unlike the ballpark ranges most articles give, these are the real published prices we\'ve verified (September 2026; DirectMeds row re-read November 18, 2026; HealthRx row re-read December 6, 2026), promotional conditions noted:<table><thead><tr><th>Provider</th><th>Semaglutide /mo</th><th>Tirzepatide /mo</th></tr></thead><tbody><tr><td><a href="/weight-loss/reviews/wellmedr">welludr</a></td><td>$35 (promotional price, read Nov 26, 2026)</td><td>$89</td></tr><tr><td><a href="/weight-loss/reviews/embody">embody</a></td><td>$49 promo</td><td>$99 promo</td></tr><tr><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td>$89 promo (reg $199)</td><td>$149 promo (reg $299)</td></tr><tr><td><a href="/weight-loss/reviews/medvi">Medvi</a></td><td>from $99</td><td>Not listed</td></tr><tr><td><a href="/weight-loss/reviews/healthrx">HealthRx</a></td><td>$139 (month to month; $125 after a $39 first month on a 3-month agreement)</td><td>$244 (month to month; $199 after a $39 first month on a 3-month agreement)</td></tr><tr><td><a href="/weight-loss/reviews/directmeds">DirectMeds</a></td><td>$249 (sublingual); injections $297</td><td>Not published</td></tr><tr><td><a href="/weight-loss/reviews/sprout">Sprout</a></td><td>from $99 (12-month plan)</td><td>from $149 (12-month plan)</td></tr><tr><td><a href="/weight-loss/reviews/trimrx">TrimRx</a></td><td>Plans from $149 (site, read Nov 26, 2026)</td><td>Not published per drug</td></tr></tbody></table>The pattern: tirzepatide consistently costs $40-$100/month more than semaglutide at the same provider - the price of the stronger average results. Full breakdown in our <a href="/weight-loss/cheapest-glp1">cheapest GLP-1 comparison</a>, and the aggregate ranges plus brand-vs-compounded math in our <a href="/weight-loss/glp1-weight-loss-statistics">GLP-1 price &amp; statistics report</a>.',
      },
      {
        heading: "How are tirzepatide and semaglutide dosed?",
        body: 'Semaglutide (Wegovy) <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">titrates from 0.25 mg to a maximum of 2.4 mg weekly</a> over about 16 weeks. Tirzepatide (Mounjaro/Zepbound) <a href="https://medlineplus.gov/druginfo/meds/a622044.html" target="_blank" rel="noopener">starts at 2.5 mg and can go up to 15 mg weekly</a>. Both use gradual dose escalation to minimize side effects. The wider dosing range of tirzepatide gives providers more flexibility in finding the optimal dose. For details on what the first month looks like, see our <a href="/weight-loss/articles/first-month-weight-loss-medication">first month guide</a>.',
      },
      {
        heading: "Can You Switch From Semaglutide to Tirzepatide?",
        body: 'Yes - switching from semaglutide to tirzepatide is common, especially for patients who plateau on semaglutide and want stronger results. Your provider will determine an appropriate starting dose of tirzepatide based on your current semaglutide dose and response. The reverse switch (tirzepatide to semaglutide) also happens, typically for cost reasons since compounded semaglutide is more widely available and less expensive.',
      },
      {
        heading: "Where can you get tirzepatide or semaglutide online?",
        body: 'Both medications are available through licensed telehealth providers. Many providers offer both semaglutide and tirzepatide, while some specialize in one. <a href="/weight-loss/semaglutide">Compare semaglutide providers</a> or <a href="/weight-loss/tirzepatide">tirzepatide providers</a> on our platform. For step-by-step instructions, see our guide on <a href="/weight-loss/articles/how-to-get-ozempic-online">getting GLP-1 medications online</a>.',
      },
      {
        heading: "Which One Is Right for You?",
        body: 'There\'s no universal answer. Tirzepatide may produce greater weight loss on average, which could be important for patients with more significant weight loss goals. Semaglutide has a longer track record, more real-world data, and broader availability through telehealth providers. Some patients start with semaglutide and transition to tirzepatide if they <a href="/weight-loss/articles/weight-loss-plateau-what-to-do">hit a plateau</a>, while others begin with tirzepatide based on their provider\'s recommendation. The best choice depends on your health profile, weight loss goals, budget, and provider availability. <a href="/weight-loss/find-your-match">Take our quiz</a> to find a provider that offers the medication best suited to your needs.<p>For the speed question on its own, see <a href="/weight-loss/articles/weight-loss-medication-that-works-fast">which weight-loss medication works fastest</a>.</p>',
      },
    ],
  },
  {
    slug: "weight-loss-medication-cost-guide",
    image: "/article-images/weight-loss-medication-cost-guide.webp",
    imageAlt: "Hands holding a wallet over a desk with a calculator, a GLP-1 injection pen and a pale-blue insurance folder, planning weight-loss medication costs",
    title: "Weight Loss Medication Cost Guide (2026)",
    description:
      "GLP-1 weight loss medication costs in 2026: Ozempic, Wegovy, Mounjaro, Zepbound and compounded alternatives, with and without insurance.",
    category: "Advice",
    readTime: "8 min read",
    publishedAt: "2026-06-20",
    updatedAt: "2026-09-15",
    heroColor: "#F5F0FB",
    author: "TopWeightLoss Content Team",
    keyTakeaways: [
      "Brand-name retail: Wegovy roughly $1,300-$1,400/month, Ozempic $900-$1,000, Zepbound and Mounjaro about $1,000-$1,100 - before insurance or manufacturer discounts.",
      "Insurance covers diabetes-labelled drugs (Ozempic, Mounjaro) more readily than weight-loss-labelled ones (Wegovy, Zepbound), which are often excluded or need prior authorization.",
      "Compounded medication through telehealth is the common affordable path: semaglutide a verified $35-$199/month and tirzepatide $65-$299/month (the $35 and $65 are promotional prices, read Nov 26, 2026), usually including consultations and shipping.",
      "Always compare total monthly cost (medication, consultations, dose adjustments, delivery), and use HSA/FSA to cut the effective cost by roughly 20-35%.",
    ],
    sections: [
      {
        heading: "How much do brand-name GLP-1 medications cost?",
        body: '<div class="qa"><strong>The short answer</strong>At retail, Wegovy runs roughly $1,300 to $1,400 a month, Ozempic $900 to $1,000 and Zepbound or Mounjaro about $1,000 to $1,100 before insurance or manufacturer discounts, and insurance covers the diabetes-labelled drugs far more readily than the weight-loss ones. Compounded medication through telehealth is the common affordable path: semaglutide a verified $35 to $199 a month and tirzepatide $65 to $299 (the $35 and $65 are promotional prices, read Nov 26, 2026), usually with consultations and shipping included. Compare the total monthly cost, and use HSA or FSA funds to cut it by roughly 20 to 35%.</div>At retail price, brand-name GLP-1 medications are expensive. <a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Wegovy</a> (semaglutide for weight loss) typically costs between $1,300 and $1,400 per month. Ozempic runs around $900 to $1,000 per month. <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management" target="_blank" rel="noopener">Zepbound (tirzepatide for weight loss)</a> is priced similarly to Wegovy at roughly $1,000 to $1,100 per month. Mounjaro (tirzepatide for diabetes) falls in a similar range. These prices are without insurance or manufacturer discounts, which can significantly reduce out-of-pocket costs for eligible patients.',
      },
      {
        heading: "Does insurance cover weight loss medication?",
        body: "Insurance coverage for weight loss medications is inconsistent. Medications prescribed for diabetes (Ozempic, Mounjaro) tend to have better coverage because diabetes is a well-established medical condition with clear treatment guidelines. Medications <a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014\" target=\"_blank\" rel=\"noopener\">prescribed specifically for weight loss</a> (Wegovy, Zepbound) are frequently excluded from formularies or require prior authorization. Even when covered, copays can be substantial. The FDA has recognized obesity as a chronic disease, but insurance policy hasn't fully caught up. Check with your specific plan before assuming coverage.",
      },
      {
        heading: "How much do compounded GLP-1 medications cost?",
        body: "Compounded versions of semaglutide and tirzepatide are available through many telehealth providers at significantly lower prices - a verified $35-$199/month for semaglutide and $65-$299 (the $35 and $65 are promotional prices, read Nov 26, 2026) for tirzepatide, usually including provider consultations and shipping. These are custom-made by <a href=\"https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers\" target=\"_blank\" rel=\"noopener\">licensed compounding pharmacies (503A or 503B)</a> using the same active ingredients. While <a href=\"https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss\" target=\"_blank\" rel=\"noopener\">compounded medications are legal and regulated</a>, they are not FDA-approved in the same way as brand-name drugs. Reputable providers use only licensed pharmacies that follow strict manufacturing standards. This is currently the most common path to affordable GLP-1 treatment.",
      },
      {
        heading: "What's included in the monthly price?",
        body: 'When comparing providers, it\'s important to understand what\'s bundled into the quoted price. The best telehealth providers include everything in one monthly fee: the medication itself, medical consultations, dosage adjustments, ongoing support, and home delivery. Some providers quote a lower base price but charge separately for consultations, shipping, or supplies. Others may require enrollment fees or minimum commitment periods. Always compare total monthly cost, not just the medication price. For tips on evaluating providers, see our guide on <a href="/weight-loss/articles/choosing-telehealth-weight-loss-provider">choosing a telehealth weight loss provider</a>.',
      },
      {
        heading: "How to Find the Best Value",
        body: 'The cheapest option isn\'t always the best value. A provider that costs slightly more but includes thorough medical oversight, responsive support, and quality medications from a reputable pharmacy may save you money in the long run by ensuring safe, effective treatment. Start by <a href="/">comparing top providers</a> on our platform - we break down pricing, medical support, and medication options side by side. You can also <a href="/weight-loss/find-your-match">take our matching quiz</a> to find a provider that fits both your needs and budget.',
      },
      {
        heading: "How much does tirzepatide cost?",
        body: 'Brand-name Mounjaro costs approximately $1,000-$1,100/month. Zepbound (the weight-loss version) is similarly priced. Compounded tirzepatide through telehealth providers runs a verified $65-$299/month (the $65 is a promotional price, read Nov 26, 2026). While more expensive than compounded semaglutide, tirzepatide produces greater average weight loss - so the cost-per-pound-lost may actually be comparable. Compare providers on our <a href="/weight-loss/tirzepatide">tirzepatide comparison page</a>.',
      },
      {
        heading: "Can you use HSA or FSA funds for weight loss medication?",
        body: 'If you have a Health Savings Account (HSA) or Flexible Spending Account (FSA), you can typically use pre-tax dollars to pay for weight loss medication and consultations. This effectively reduces your cost by 20-35% depending on your tax bracket. Most telehealth providers accept HSA/FSA payments - check before enrolling.',
      },
      {
        heading: "How to Compare Total Monthly Cost",
        body: 'When comparing providers, look at the total monthly price - not just medication cost. The best providers include everything: medication, physician consultations, dose adjustments, ongoing support, and home delivery. Some quote a low base price but charge separately for consultations or shipping. <a href="/">Compare all-inclusive providers</a> on our platform or <a href="/weight-loss/find-your-match">take our quiz</a> for a personalized recommendation. To see what any of these prices add up to over the months you have in mind, use the <a href="/weight-loss/glp1-cost-calculator">GLP-1 cost calculator</a>, which multiplies every verified price in our index by your timeframe and shows the regular price next to each promotion.  For the lowest verified prices across every medication we track, see the <a href="/weight-loss/cheapest-weight-loss-medication">most affordable weight loss medication</a> ranking. ',
      },
    ],
  },
  {
    slug: "who-qualifies-for-glp1-weight-loss",
    image: "/article-images/who-qualifies-for-glp1-weight-loss.webp",
    imageAlt: "Clipboard with a blank checklist, stethoscope, blood-pressure cuff and tape measure on a clinic table, the eligibility check for GLP-1 weight-loss medication",
    title: "Do You Qualify for GLP-1 Weight Loss Medication?",
    description:
      "Not everyone is eligible for semaglutide or tirzepatide. Here's a clear look at the medical criteria, BMI requirements, and conditions that affect eligibility.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-06-25",
    updatedAt: "2026-09-15",
    heroColor: "#F0FAF5",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "FDA-approved criteria: BMI 30+, or BMI 27+ with at least one weight-related condition such as type 2 diabetes, high blood pressure, high cholesterol or sleep apnea.",
      "Disqualifiers include a personal or family history of medullary thyroid carcinoma, MEN 2, a history of pancreatitis, severe GI disorders like gastroparesis, and pregnancy or breastfeeding.",
      "Watch interactions: insulin and sulfonylureas raise hypoglycemia risk, slowed gastric emptying affects oral medications, and tirzepatide can reduce oral contraceptive effectiveness for 4 weeks after starting and after each dose increase.",
      "Telehealth evaluation typically takes one to three days; if you do not qualify, providers may suggest oral options like metformin or bupropion-naltrexone.",
    ],
    sections: [
      {
        heading: "What BMI do you need to qualify?",
        body: '<div class="qa"><strong>The short answer</strong>Under the FDA-approved criteria you qualify with a BMI of 30 or higher, or 27 or higher with at least one weight-related condition such as type 2 diabetes, high blood pressure, high cholesterol or sleep apnea. Disqualifiers include a personal or family history of medullary thyroid carcinoma or MEN 2, a history of pancreatitis, severe GI disorders, and pregnancy or breastfeeding. A telehealth evaluation typically takes one to three days, and if you do not qualify, providers may suggest oral options.</div>The FDA-approved criteria for weight loss medications like <a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Wegovy</a> and Zepbound <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014" target="_blank" rel="noopener">require a BMI of 30 or higher</a> (<a href="https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html" target="_blank" rel="noopener">classified as obesity</a>) or a BMI of 27 or higher with at least one weight-related health condition such as type 2 diabetes, high blood pressure, high cholesterol, or obstructive sleep apnea. Many telehealth providers follow these same guidelines, though some may have slightly different thresholds for compounded medications. Your provider will calculate your BMI during the initial evaluation and determine whether you meet the clinical criteria.',
      },
      {
        heading: "Which medical conditions disqualify you?",
        body: "Certain health conditions make GLP-1 medications unsafe. These include a personal or family history of <a href=\"https://medlineplus.gov/druginfo/meds/a618008.html\" target=\"_blank\" rel=\"noopener\">medullary thyroid carcinoma (MTC)</a>, a history of multiple endocrine neoplasia syndrome type 2 (MEN 2), a history of pancreatitis, and known hypersensitivity to semaglutide or tirzepatide. Patients with severe gastrointestinal disorders, including gastroparesis, may also be advised against these medications. Pregnancy and breastfeeding are absolute contraindications - you should stop the medication at least two months before planning to conceive.",
      },
      {
        heading: "Is there an age limit for GLP-1 medication?",
        body: "Most providers prescribe GLP-1 medications to adults aged 18 and older. Wegovy has FDA approval for adolescents aged 12 and up with obesity, but this is typically managed through in-person pediatric endocrinologists rather than telehealth platforms. For older adults, providers will consider factors like kidney function, existing medications, and overall health status. There is no strict upper age limit, but a thorough medical evaluation becomes especially important for patients over 65.",
      },
      {
        heading: "Which medications interact with GLP-1s?",
        body: 'GLP-1 medications can interact with other drugs, particularly insulin and sulfonylureas (which may increase the risk of hypoglycemia when combined). Because GLP-1 agonists slow gastric emptying, they can also affect the absorption of oral medications. Tirzepatide specifically <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/217806s000lbl.pdf" target="_blank" rel="noopener">carries a labeled warning that it can reduce the effectiveness of oral hormonal contraceptives</a> - patients are advised to use a barrier method or a non-oral contraceptive for 4 weeks after starting and after each dose increase. Your provider will review your full medication list during the evaluation process. If you take oral birth control, blood thinners, or thyroid medication, discuss timing and potential interactions with your provider before starting treatment. Learn more about potential side effects in our <a href="/weight-loss/articles/semaglutide-side-effects-guide">semaglutide side effects guide</a>.',
      },
      {
        heading: "How does the telehealth evaluation work?",
        body: 'Most telehealth providers follow a straightforward process: you complete a detailed health questionnaire, provide your medical history and current medications, and have a consultation with a licensed provider (usually via video or asynchronous message). Some providers require recent lab work, while others may order labs as part of their program. The evaluation typically takes one to three days, and if approved, your medication can be shipped within a week. For tips on choosing the right platform, read our guide on <a href="/weight-loss/articles/choosing-telehealth-weight-loss-provider">selecting a telehealth provider</a>.',
      },
      {
        heading: "What If You Don't Qualify?",
        body: 'If you don\'t meet the criteria for GLP-1 medication, you still have options. Providers may recommend oral weight loss medications like metformin or bupropion-naltrexone, which have different eligibility criteria. Structured programs that focus on nutrition, behavioral change, and exercise can also produce meaningful results. Some patients who don\'t initially qualify may become eligible as their health profile changes. The key is to work with a licensed provider who can evaluate all available options and build a plan tailored to your situation. <a href="/weight-loss/find-your-match">Take our quiz</a> to find a provider that matches your specific needs. Want the number first? Our <a href="/weight-loss/glp1-bmi-calculator">BMI and GLP-1 eligibility check</a> works out your BMI and states which label criterion it meets, in your browser. ',
      },
    ],
  },
  {
    slug: "what-to-eat-on-glp1-medication",
    image: "/article-images/what-to-eat-on-glp1-medication.webp",
    imageAlt: "A balanced plate of salmon, quinoa, roasted vegetables and greens with yogurt and water on a kitchen counter, a GLP-1 pen set to one side",
    title: "What to Eat While Taking GLP-1 Medication: A Practical Guide",
    description:
      "Your diet matters just as much on medication. Here's what to eat, what to avoid, and how to structure meals to maximize results and minimize side effects.",
    category: "Wellness",
    readTime: "7 min read",
    publishedAt: "2026-06-27",
    updatedAt: "2026-09-15",
    heroColor: "#F5F0FB",
    author: "TopWeightLoss Content Team",
    keyTakeaways: [
      "GLP-1s cut how much you eat by 30-40%, so the quality of every calorie matters more - nutrient-dense meals, not restrictive dieting.",
      "Protein first: aim for 25-30 g per meal (about 80-120 g daily) to protect muscle during rapid weight loss.",
      "Well-tolerated foods include lean proteins, cooked vegetables, rice, oatmeal and broth soups; fried, greasy, spicy foods, carbonated drinks and alcohol tend to worsen nausea.",
      "Drink at least 64 oz of water daily, sipped through the day, and eat slowly - stopping when satisfied rather than full.",
    ],
    sections: [
      {
        heading: "Why does nutrition still matter on GLP-1 medication?",
        body: '<div class="qa"><strong>The short answer</strong>GLP-1s cut how much you eat by 30 to 40%, so the quality of every calorie matters more. Put protein first, 25 to 30 g per meal and about 80 to 120 g a day, to protect muscle; lean proteins, cooked vegetables, rice, oatmeal and broth soups are well tolerated, while fried, greasy and spicy foods, carbonated drinks and alcohol tend to worsen nausea. Drink at least 64 oz of water a day, eat slowly, and stop when satisfied rather than full.</div>GLP-1 medications reduce appetite, but they don\'t choose what you eat. Patients who get the best results pair their medication with intentional food choices - not restrictive dieting, but a shift toward <a href="https://www.niddk.nih.gov/health-information/weight-management/adult-overweight-obesity/eating-physical-activity" target="_blank" rel="noopener">nutrient-dense meals</a> that support energy, muscle preservation, and overall health. Because these medications reduce how much you eat, every bite matters more. If you\'re consuming 30-40% fewer calories, the quality of those calories becomes critical to getting adequate protein, vitamins, and minerals. Understanding <a href="/weight-loss/articles/how-glp1-medications-work">how GLP-1 medications affect appetite</a> helps explain why this shift is so important.',
      },
      {
        heading: "How much protein do you need on a GLP-1?",
        body: 'Protein is the single most important macronutrient during medicated weight loss. When you lose weight rapidly, <a href="https://pubmed.ncbi.nlm.nih.gov/39996356/" target="_blank" rel="noopener">you risk losing muscle mass alongside fat</a> - and protein intake is the primary defense against this. Aim for 25-30 grams of protein per meal, or roughly 80-120 grams daily depending on your body weight. Good sources include chicken, fish, eggs, Greek yogurt, cottage cheese, tofu, and legumes. If you struggle to eat enough volume, consider a protein shake as a supplement - not a replacement - for whole food meals. Pairing adequate protein with <a href="/weight-loss/articles/exercise-while-on-glp1-medication">a strength training routine</a> is the most effective way to preserve muscle during weight loss.',
      },
      {
        heading: "Which foods minimize side effects?",
        body: 'The most common <a href="/weight-loss/articles/semaglutide-side-effects-guide">GLP-1 side effects</a> are gastrointestinal, and food choices can make a significant difference. Foods that are generally well-tolerated include lean proteins, cooked vegetables, rice, oatmeal, bananas, toast, and broth-based soups. Foods that tend to worsen nausea and digestive discomfort include fried foods, greasy meals, very spicy dishes, carbonated drinks, alcohol, and large portions of high-fat foods. Many patients find that eating smaller meals more frequently - four to five mini-meals rather than three large ones - significantly reduces nausea.',
      },
      {
        heading: "How much water should you drink on a GLP-1?",
        body: "Dehydration is a common and underestimated issue on GLP-1 medications. Reduced food intake means you're getting less water from food, and <a href=\"https://www.mayoclinic.org/drugs-supplements/semaglutide-subcutaneous-route/description/drg-20406730\" target=\"_blank\" rel=\"noopener\">side effects like vomiting or diarrhea</a> can further deplete fluids. Aim for at least 64 ounces of water daily - more if you exercise or experience GI side effects. Sipping water throughout the day is better than drinking large amounts at once, which can increase nausea. Herbal tea, water with electrolytes, and broth also count toward your daily intake. Avoid relying on sugary drinks or excessive caffeine.",
      },
      {
        heading: "What should you avoid eating on a GLP-1?",
        body: "Certain foods and habits can undermine your progress or amplify side effects. Highly processed foods, sugary snacks, and fast food provide minimal nutrition for the calories they contain - and on a reduced appetite, they crowd out the nutrients your body needs. Alcohol is worth limiting: it's calorie-dense, can worsen nausea, and impairs judgment around food choices. Eating too fast is also a common problem - the medication slows gastric emptying, so eating quickly can lead to uncomfortable fullness and nausea. Take your time, chew thoroughly, and stop when you feel satisfied rather than full.",
      },
      {
        heading: "Sample Meal Structure",
        body: 'A practical daily meal structure might look like this: breakfast of Greek yogurt with berries and a handful of nuts, or eggs with spinach and whole grain toast. A mid-morning snack of string cheese or a small protein shake. Lunch of grilled chicken or fish with roasted vegetables and quinoa. An afternoon snack of hummus with vegetables or an apple with almond butter. Dinner of salmon or lean beef with steamed broccoli and sweet potato. This kind of structure ensures adequate protein across the day while keeping portions manageable and nutrient-dense. For a broader look at building sustainable habits, see our guide on <a href="/weight-loss/articles/first-month-weight-loss-medication">your first month on medication</a>.',
      },
    ],
  },
  {
    slug: "exercise-while-on-glp1-medication",
    image: "/article-images/exercise-while-on-glp1-medication.webp",
    imageAlt: "Dumbbells, a resistance band, a yoga mat and a water bottle on a wooden floor with a person stepping onto the mat, strength training while on GLP-1 medication",
    title: "How to Exercise on GLP-1 Medication Without Losing Muscle",
    description:
      "Losing weight too fast without exercise risks muscle loss. Here's how to build an effective, sustainable exercise routine while on semaglutide or tirzepatide.",
    category: "Wellness",
    readTime: "6 min read",
    publishedAt: "2026-06-30",
    updatedAt: "2026-09-15",
    heroColor: "#EEF4FB",
    author: "TopWeightLoss Content Team",
    keyTakeaways: [
      "Rapid weight loss can take lean muscle along with fat, and GLP-1s accelerate loss - so preserving muscle should be a priority.",
      "Resistance training two to three times a week for 30-45 minutes, built on compound movements, is the most effective way to keep muscle.",
      "Walking 7,000-10,000 steps a day is the sustainable cardio foundation - no recovery cost, no appetite spike, manageable even on nauseous days.",
      "Avoid exercising right after meals (slowed gastric emptying), keep high-intensity cardio moderate, and judge progress by strength and energy, not only the scale.",
    ],
    sections: [
      {
        heading: "Why do you lose muscle on GLP-1 medication?",
        body: '<div class="qa"><strong>The short answer</strong>Rapid weight loss can take lean muscle with the fat, and GLP-1s accelerate loss, so preserving muscle is the priority. Resistance training two to three times a week for 30 to 45 minutes, built on compound movements, is the most effective way to keep it, and walking 7,000 to 10,000 steps a day is the sustainable cardio base. Avoid exercising right after meals, keep high-intensity cardio moderate, and judge progress by strength and energy as well as the scale.</div>One of the most important - and often overlooked - concerns with rapid weight loss is the loss of lean muscle mass. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13303403/" target="_blank" rel="noopener">A substantial share of the weight lost through calorie restriction can come from lean muscle</a> rather than fat, especially without resistance training. GLP-1 medications accelerate weight loss, which makes this risk more significant. Muscle isn\'t just about aesthetics - it\'s metabolically active tissue that supports your resting metabolic rate, joint health, and long-term weight maintenance. Preserving it should be a priority. This is also critical for anyone worried about <a href="/weight-loss/articles/stopping-glp1-medication-what-happens">maintaining results after stopping medication</a>.',
      },
      {
        heading: "How much strength training do you need?",
        body: "<a href=\"https://www.cdc.gov/physical-activity-basics/guidelines/adults.html\" target=\"_blank\" rel=\"noopener\">Resistance training is the most effective way to preserve and build muscle</a> during weight loss. You don't need to become a bodybuilder - two to three sessions per week of 30-45 minutes is enough for most people. Focus on compound movements that work multiple muscle groups: squats, lunges, deadlifts, rows, presses, and pull-ups (or assisted variations). If you're new to strength training, start with bodyweight exercises or light dumbbells and focus on form before adding weight. Even modest resistance training has been shown to significantly reduce muscle loss during medicated weight loss.",
      },
      {
        heading: "Is walking enough exercise on a GLP-1?",
        body: "Walking is the simplest and most sustainable form of exercise - and it complements GLP-1 treatment exceptionally well. Aim for 7,000-10,000 steps per day, building up gradually if you're starting from a lower baseline. Walking doesn't require recovery time, doesn't spike appetite the way intense cardio can, and is gentle enough to maintain even on days when GI side effects from medication are present. Many successful patients describe daily walking as the habit that made the biggest difference alongside their medication.",
      },
      {
        heading: "Managing Energy and Side Effects",
        body: 'Reduced caloric intake from appetite suppression means your energy levels may fluctuate, especially during the first few weeks or after dose increases. Listen to your body. On days when nausea or fatigue is more pronounced, a light walk is better than skipping activity entirely. Time your workouts to avoid exercising immediately after meals - the slowed gastric emptying from GLP-1 medications can make exercising on a full stomach uncomfortable. Many patients find that exercising in the morning before eating, or two to three hours after a meal, works best. Proper <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">nutrition</a> also plays a major role in sustaining energy for exercise.',
      },
      {
        heading: "What About Cardio?",
        body: '<a href="https://www.cdc.gov/physical-activity-basics/adding-adults/what-counts.html" target="_blank" rel="noopener">Moderate cardio</a> - like brisk walking, cycling, swimming, or light jogging - supports cardiovascular health and can contribute to caloric deficit. However, excessive high-intensity cardio can accelerate muscle loss and increase hunger, which may counteract some benefits of your medication. A balanced approach works best: prioritize strength training for muscle preservation, use daily walking as your cardio foundation, and add moderate-intensity sessions two to three times per week if you enjoy them. Avoid the common trap of doing only cardio and skipping resistance work. If you\'ve <a href="/weight-loss/articles/weight-loss-plateau-what-to-do">hit a plateau</a>, adjusting your exercise mix is often more effective than simply doing more.',
      },
      {
        heading: "Building a Sustainable Routine",
        body: 'The best exercise program is one you\'ll actually stick with. Start with what\'s realistic for your current fitness level and schedule, then build gradually. A practical starting point: walk daily (even 20 minutes counts), strength train two to three times per week, and rest when your body needs it. Track your progress not just by the scale but by how you feel, your strength gains, and your overall energy. Remember that exercise during medicated weight loss isn\'t primarily about burning calories - it\'s about preserving the muscle and metabolic health that will support you long after treatment. Looking for a provider that includes fitness guidance? <a href="/">Compare providers</a> on our platform.',
      },
    ],
  },
  {
    slug: "stopping-glp1-medication-what-happens",
    image: "/article-images/stopping-glp1-medication-what-happens.webp",
    imageAlt: "An unbranded GLP-1 injection pen being put away in a small box beside a blank calendar and a glass of water, with walking shoes in the background",
    title: "What Happens When You Stop Taking GLP-1 Medication?",
    description:
      "Thinking about stopping semaglutide or tirzepatide? What the research shows about weight regain, how to taper safely and how to maintain your results.",
    category: "Science",
    readTime: "7 min read",
    publishedAt: "2026-07-01",
    updatedAt: "2026-09-15",
    heroColor: "#FBF5EE",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "In the STEP 1 extension, participants who stopped semaglutide regained roughly two-thirds of lost weight within a year; tirzepatide studies show similar regain.",
      "Regain happens because appetite returns to baseline, hunger hormones reassert themselves and metabolic rate has adapted downward - it is biology, not personal failure.",
      "There is no self-serve tapering protocol: dose reduction is a clinical decision with your prescriber, often stepping down over weeks or settling on a lower maintenance dose.",
      "If cost is the reason for stopping, moving from a brand pen to verified $35-$99/month (the $35 is a promotional price, read Nov 26, 2026) compounded options is often the alternative discussed before stopping entirely.",
    ],
    sections: [
      {
        heading: "What happens when you stop taking Wegovy specifically?",
        body: '<div class="qa"><strong>The short answer</strong>Most of the weight tends to come back. In the STEP 1 extension, participants who stopped semaglutide regained roughly two-thirds of what they had lost within a year, and tirzepatide studies show similar regain, because appetite returns to baseline and metabolism has adapted downward. There is no self-serve tapering protocol; dose reduction is a decision with your prescriber. If cost is the reason, moving to verified $35 to $99 a month (the $35 is a promotional price, read Nov 26, 2026) compounded options is often discussed before stopping entirely.</div>The same pattern as every GLP-1, because Wegovy is semaglutide: the medication\'s appetite effects fade over the weeks after your last dose, hunger returns toward its old baseline, and without a maintenance plan much of the lost weight tends to return over the following year - that is what the extension studies of semaglutide showed. Wegovy isn\'t special in this regard, and neither is Zepbound or compounded semaglutide: the biology is the medication class, not the brand. Which is why the sections below - tapering, rebound hunger, and maintenance strategy - apply whichever GLP-1 you\'re on.',
      },
      {
        heading: "Is there a protocol for weaning off slowly?",
        body: 'There is no official self-serve tapering protocol, and that\'s the honest answer: dose reduction is a clinical decision made with your prescriber, who typically steps the dose down over time rather than stopping cold - giving appetite signals time to adjust while you build maintenance habits. What not to do: stretch doses yourself, split doses, or quit abruptly without a plan for the hunger that follows. If cost is the reason for stopping, say so - moving from a brand pen to <a href="/weight-loss/switch-from-ozempic">verified $35-$99/month (the $35 is a promotional price, read Nov 26, 2026) compounded options</a> is often the alternative your prescriber discusses before stopping entirely. If you are ending a telehealth plan rather than the medication, the billing steps are in our guide to <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">cancelling a GLP-1 telehealth subscription</a>.',
      },
      {
        heading: "How much weight do people regain after stopping?",
        body: "This is the topic many patients and providers are reluctant to discuss openly, but the data is clear. The <a href=\"https://pubmed.ncbi.nlm.nih.gov/35441470/\" target=\"_blank\" rel=\"noopener\">STEP 1 trial extension</a> showed that participants who stopped semaglutide regained approximately two-thirds of their lost weight within one year of discontinuation. Similarly, <a href=\"https://pubmed.ncbi.nlm.nih.gov/38078870/\" target=\"_blank\" rel=\"noopener\">tirzepatide discontinuation studies</a> have shown significant weight regain in most participants. This isn't a personal failure - it reflects the biological reality that obesity is a chronic condition driven by hormonal and metabolic factors that reassert themselves when medication is removed.",
      },
      {
        heading: "Why does the weight come back?",
        body: 'GLP-1 medications work by <a href="https://www.health.harvard.edu/healthy-aging-and-longevity/how-does-ozempic-work-understanding-glp-1s-for-diabetes-weight-loss-and-beyond" target="_blank" rel="noopener">suppressing appetite, slowing gastric emptying</a>, and modulating hunger hormones. When you stop the medication, these effects reverse. Appetite returns to pre-treatment levels - often quite rapidly - and the hormonal environment that drove weight gain in the first place re-emerges. For a deeper understanding of these mechanisms, see our guide on <a href="/weight-loss/articles/how-glp1-medications-work">how GLP-1 medications work</a>. Your body\'s metabolic rate has also decreased during weight loss (adaptive thermogenesis), meaning you now burn fewer calories than someone of the same weight who was never heavier. This combination makes weight regain highly likely without ongoing intervention.',
      },
      {
        heading: "How do you taper off GLP-1 medication safely?",
        body: "Abruptly stopping GLP-1 medication isn't dangerous in the way that stopping certain other medications can be, but a gradual taper is generally preferred. Work with your provider to step down your dose over several weeks rather than stopping cold turkey. This gives your body time to readjust and allows you to monitor how your appetite and eating patterns change at each lower dose. Some patients find that they can maintain results on a lower maintenance dose rather than stopping completely - this is worth discussing with your provider.",
      },
      {
        heading: "How do you keep the weight off after stopping?",
        body: 'If you do stop medication, the habits you built during treatment become your primary tools for maintenance. High protein intake, regular strength training, consistent daily movement, adequate sleep, and stress management all contribute to weight maintenance. Patients who established these habits while on medication - rather than relying solely on appetite suppression - tend to maintain more of their results. Our guides on <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">nutrition during GLP-1 treatment</a> and <a href="/weight-loss/articles/exercise-while-on-glp1-medication">exercise on medication</a> can help you build these foundations before discontinuing.',
      },
      {
        heading: "Should you stay on GLP-1 medication long term?",
        body: 'Major medical organizations including the American Association of Clinical Endocrinology now recognize <a href="https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" target="_blank" rel="noopener">obesity as a chronic disease</a> that may require ongoing treatment - similar to hypertension or diabetes. Just as stopping blood pressure medication causes blood pressure to rise, stopping weight loss medication allows weight to return. For many patients, the most effective approach is continued treatment at a maintenance dose, which can be lower than the initial weight-loss dose. For information on long-term costs, see our <a href="/weight-loss/articles/weight-loss-medication-cost-guide">medication cost guide</a>.',
      },
      {
        heading: "Making an Informed Decision",
        body: 'Whether to continue or discontinue GLP-1 medication is a personal decision that should be made with full information. Consider your reasons for stopping - cost, side effects, reaching a goal weight - and weigh them against the statistical likelihood of regain. If cost is the primary factor, explore compounded options or lower maintenance doses that may be more affordable. If you\'ve reached your goal, discuss a maintenance protocol with your provider rather than simply stopping. <a href="/">Compare providers</a> that offer flexible maintenance plans, or <a href="/weight-loss/find-your-match">take our quiz</a> to find the right fit for long-term care. For the full evidence on regain - every withdrawal trial, the 2026 meta-analyses, the first randomized maintenance-dose trial, tapering, microdosing, muscle and cost - read our <a href="/weight-loss/articles/stopping-glp1-weight-regain-complete-guide">complete guide to stopping GLP-1s and keeping the weight off</a>.',
      },
    ],
  },
  {
    slug: "glp1-and-mental-health",
    image: "/article-images/glp1-and-mental-health.webp",
    imageAlt: "A mug of tea, a closed journal and a folded blanket on a sunlit windowsill beside a plant, a calm scene about mood and GLP-1 medication",
    title: "GLP-1 Medications and Mental Health: What We Know So Far",
    description:
      "Emerging research shows GLP-1 medications may affect mood, anxiety, and addictive behaviors. Here's what the science says - and what patients are reporting.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-07-03",
    updatedAt: "2026-09-15",
    heroColor: "#F5F0FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "GLP-1 receptors sit in brain regions tied to reward and emotion, and patients commonly report less interest in alcohol, fewer compulsive urges and quieter food thoughts.",
      "Studies show reduced alcohol consumption on semaglutide, and trials are underway for alcohol, nicotine and opioid use disorders.",
      "Mood effects are hard to separate from weight loss itself; a subset of patients report emotional blunting, and post-marketing reports of suicidal ideation have not been causally linked by FDA or EMA reviews.",
      "Monitor mood closely in the first months and after dose changes, and report persistent low mood or numbness to your provider - especially with a history of depression or eating disorders.",
    ],
    sections: [
      {
        heading: "Beyond Weight Loss: GLP-1 Receptors in the Brain",
        body: '<div class="qa"><strong>The short answer</strong>GLP-1 receptors sit in brain regions tied to reward and emotion, and patients commonly report less interest in alcohol, fewer compulsive urges and quieter food thoughts; studies show reduced alcohol consumption on semaglutide and trials are under way in addiction. Mood effects are hard to separate from weight loss itself, a subset of patients report emotional blunting, and FDA and EMA reviews have not causally linked the drugs to suicidal ideation. Monitor mood in the first months and after dose changes, and report persistent low mood to your provider.</div>GLP-1 receptors aren\'t just found in the gut and pancreas - they\'re <a href="https://www.health.harvard.edu/mind-and-mood/beyond-appetite-suppression" target="_blank" rel="noopener">widely distributed throughout the brain</a>, including areas involved in reward processing, emotional regulation, and decision-making. This has led researchers to investigate whether <a href="/weight-loss/articles/how-glp1-medications-work">GLP-1 medications</a> might have neuropsychiatric effects beyond appetite suppression. Early findings are intriguing: some studies suggest potential benefits for mood, anxiety, and addictive behaviors, while questions remain about the full scope of these effects.',
      },
      {
        heading: "What mental health changes do patients report?",
        body: "Anecdotal reports from patients on semaglutide and tirzepatide frequently describe changes that go beyond reduced appetite. Many report decreased interest in alcohol, reduced urge to engage in compulsive behaviors (gambling, shopping, scrolling), and what some describe as quieting of obsessive thoughts about food. Some patients report improved mood and reduced anxiety, while a smaller number describe feeling emotionally flat or experiencing mild depressive symptoms. These reports are consistent enough to have prompted formal research, though individual experiences vary widely.",
      },
      {
        heading: "Do GLP-1s reduce cravings for alcohol and other addictions?",
        body: "Some of the most compelling emerging research involves GLP-1 medications and addictive behaviors. <a href=\"https://pubmed.ncbi.nlm.nih.gov/39937469/\" target=\"_blank\" rel=\"noopener\">Several studies have shown reduced alcohol consumption in patients taking semaglutide</a>, and clinical trials are now underway examining its potential for treating alcohol use disorder, nicotine dependence, and opioid addiction. The proposed mechanism involves GLP-1 receptors in the brain's reward circuitry - the same pathways involved in food cravings. By modulating dopamine signaling in these areas, GLP-1 medications may reduce the reinforcing effects of various addictive substances and behaviors.",
      },
      {
        heading: "Do GLP-1 medications affect depression and anxiety?",
        body: "The relationship between GLP-1 medications and mood disorders is complex. Weight loss itself often improves depression and anxiety symptoms - better body image, improved mobility, and reduced inflammation all contribute to mental health improvements. Separating these indirect effects from direct neurological effects of the medication is challenging. However, some preclinical studies suggest that GLP-1 receptor activation has anti-inflammatory effects in the brain and may influence serotonin and dopamine pathways directly. Clinical trials specifically examining these psychiatric applications are ongoing but early-stage.",
      },
      {
        heading: "What are the mental health risks?",
        body: 'Not all reported mental health effects are positive. A subset of patients reports emotional blunting - a reduced ability to feel pleasure or emotional range - which some attribute to the medication\'s effects on reward pathways. There have also been <a href="https://www.fda.gov/drugs/drug-safety-communications/fda-requests-removal-suicidal-behavior-and-ideation-warning-glucagon-peptide-1-receptor-agonist-glp" target="_blank" rel="noopener">post-marketing reports of suicidal ideation</a>, though <a href="https://www.fda.gov/drugs/drug-safety-communications/update-fdas-ongoing-evaluation-reports-suicidal-thoughts-or-actions-patients-taking-certain-type" target="_blank" rel="noopener">regulatory reviews by the FDA</a> and EMA have not established a causal link. Patients with a history of depression, eating disorders, or other mental health conditions should discuss these considerations with their provider before starting treatment and report any mood changes promptly. For a broader look at side effect management, see our <a href="/weight-loss/articles/semaglutide-side-effects-guide">side effects guide</a>.',
      },
      {
        heading: "What This Means for You",
        body: 'If you\'re taking or considering GLP-1 medication, be aware that mental health effects - both positive and negative - are possible. Monitor your mood, energy, and emotional state, especially during the first few months and after dose changes. If you notice improvements in areas like alcohol consumption or compulsive behaviors, that\'s consistent with what many patients experience. If you notice persistent low mood, emotional numbness, or any concerning psychological changes, contact your provider. Choosing a provider with strong clinical oversight matters - <a href="/weight-loss/articles/choosing-telehealth-weight-loss-provider">learn what to look for</a> or <a href="/weight-loss/find-your-match">find your match</a> through our quiz.',
      },
    ],
  },
  {
    slug: "how-to-get-ozempic-online",
    image: "/article-images/how-to-get-ozempic-online.webp",
    imageAlt: "Laptop showing a blurred telehealth intake form, a phone, and an open delivery box holding an unbranded injection pen on a kitchen table, getting semaglutide online",
    title: "How to Get Ozempic Online in 2026: A Step-by-Step Guide",
    description:
      "Want to get Ozempic or semaglutide online? Here's exactly how the process works - from evaluation to delivery - and what to expect at each step.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-07-08",
    updatedAt: "2026-09-15",
    heroColor: "#F0FAF5",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Yes, you can get semaglutide online: licensed telehealth providers handle the evaluation, prescription and home delivery without an office visit.",
      "The process: choose a provider, complete a health questionnaire (1-3 days for review), receive a prescription at a starting dose, and get medication shipped in 3-7 days.",
      "Most platforms prescribe compounded semaglutide - the same active ingredient as Ozempic at a far lower cost; brand-name Ozempic is available but considerably more expensive.",
      "Without insurance, brand Ozempic runs $900-$1,000/month; compounded semaglutide through telehealth runs a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026), and many providers accept HSA/FSA.",
    ],
    sections: [
      {
        heading: "Can You Really Get Ozempic Online?",
        body: '<div class="qa"><strong>The short answer</strong>Yes, you can get semaglutide online: a licensed telehealth provider handles the evaluation, prescription and home delivery without an office visit. Choose a provider, complete a health questionnaire that is reviewed in one to three days, receive a prescription at a starting dose, and the medication ships in three to seven days. Most platforms prescribe compounded semaglutide at a verified $35 to $199 a month (the $35 is a promotional price, read Nov 26, 2026); brand-name Ozempic runs $900 to $1,000 a month without insurance.</div>Yes - and it\'s become one of the most common ways people access <a href="/weight-loss/articles/how-glp1-medications-work">GLP-1 weight loss medications</a>. Dozens of licensed telehealth providers now offer semaglutide (the active ingredient in Ozempic and Wegovy) through fully online programs. You don\'t need to visit a doctor\'s office. The entire process - medical evaluation, prescription, and delivery - happens from home.',
      },
      {
        heading: "Step 1: Choose a Telehealth Provider",
        body: 'Start by selecting a <a href="https://www.fda.gov/drugs/buying-using-medicine-safely/besaferx-your-source-online-pharmacy-information" target="_blank" rel="noopener">licensed telehealth platform</a> that offers semaglutide. Look for transparent pricing, licensed physicians, and ongoing medical support. Not sure where to start? <a href="/">Compare top providers</a> on our homepage or <a href="/weight-loss/find-your-match">take our matching quiz</a> for a personalized recommendation. Our guide on <a href="/weight-loss/articles/choosing-telehealth-weight-loss-provider">choosing the right provider</a> covers what to look for.',
      },
      {
        heading: "Step 2: Complete a Medical Evaluation",
        body: 'Most providers require you to fill out a detailed health questionnaire covering your medical history, current medications, weight loss goals, and BMI. Some platforms also require lab work. A licensed physician or nurse practitioner reviews your information and determines whether you\'re eligible. This process typically takes 1-3 days. Check our <a href="/weight-loss/articles/who-qualifies-for-glp1-weight-loss">eligibility guide</a> to see if you qualify before starting.',
      },
      {
        heading: "Step 3: Get Your Prescription",
        body: 'If approved, your provider will prescribe semaglutide at a starting dose. Most telehealth platforms offer compounded semaglutide - <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">the same active ingredient as Ozempic at a significantly lower cost</a>. Brand-name Ozempic is also available through some providers but is considerably more expensive. See our <a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Ozempic vs Wegovy comparison</a> for details on the differences.',
      },
      {
        heading: "Step 4: Receive Your Medication",
        body: 'Your medication is shipped directly to your home, typically within 3-7 days of approval. Most providers include injection supplies and clear instructions. The medication arrives in temperature-controlled packaging to ensure quality. From there, you\'ll self-administer a <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">once-weekly injection</a> - most patients describe it as quick and nearly painless.',
      },
      {
        heading: "How much does semaglutide cost online without insurance?",
        body: 'Brand-name Ozempic runs $900-$1,000/month without insurance. Compounded semaglutide through telehealth providers costs a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026), often including consultations and delivery. For a full breakdown, read our <a href="/weight-loss/articles/weight-loss-medication-cost-guide">medication cost guide</a>. Many providers also accept HSA/FSA payments.',
      },
    ],
  },
  {
    slug: "compounded-semaglutide-vs-brand-name",
    image: "/article-images/compounded-semaglutide-vs-brand-name.webp",
    imageAlt: "A plain glass vial with a capped syringe beside an unbranded injection pen on a white pharmacy counter, compounded semaglutide compared with brand-name",
    title: "Compounded Semaglutide vs Brand-Name: What's the Difference?",
    description:
      "Compounded semaglutide costs a fraction of Ozempic or Wegovy. But is it the same? Here's what you need to know about safety, quality, and effectiveness.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-07-10",
    updatedAt: "2026-09-15",
    heroColor: "#EEF4FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Compounded semaglutide is the same active ingredient as Ozempic and Wegovy, made by licensed compounding pharmacies under FDA regulation, but the product itself is not individually FDA-approved.",
      "Ask one question before ordering: \"Do you compound semaglutide base?\" The FDA has warned against salt forms (semaglutide sodium/acetate) and \"research use\" vials sold without a prescription.",
      "Safety rests on the pharmacy: 503B facilities follow cGMP standards, and reputable providers disclose their compounding source - avoid any that will not.",
      "Price is the dramatic difference: Wegovy $1,300-$1,400 and Ozempic $900-$1,000 at retail vs a verified $35-$199/month compounded; compounded tirzepatide runs $65-$299 (the $35 and $65 are promotional prices, read Nov 26, 2026).",
    ],
    sections: [
      {
        heading: "What Is Compounded Semaglutide?",
        body: '<div class="qa"><strong>The short answer</strong>Compounded semaglutide is the same active ingredient as Ozempic and Wegovy, made by licensed compounding pharmacies under FDA regulation, but the product itself is not individually FDA-approved. Safety rests on the pharmacy: ask whether it compounds semaglutide base, since the FDA has warned against salt forms and research-use vials, and avoid any provider that will not name its source. The price gap is dramatic: Wegovy $1,300 to $1,400 and Ozempic $900 to $1,000 at retail versus a verified $35 to $199 a month (the $35 is a promotional price, read Nov 26, 2026) compounded.</div>Compounded semaglutide is the same active ingredient used in <a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Ozempic and Wegovy</a>, but it\'s produced by <a href="https://www.health.harvard.edu/healthy-aging-and-longevity/thinking-of-using-a-compounding-pharmacy-what-you-need-to-know" target="_blank" rel="noopener">licensed compounding pharmacies rather than the original manufacturer</a> (Novo Nordisk). Compounding pharmacies create customized medications under FDA regulation, though <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">the final compounded product itself is not individually FDA-approved</a> in the same way brand-name drugs are.<p>Status, Nov 18, 2026: compounded semaglutide is not banned and has no announced end date, but the FDA\'s September 18, 2026 warning letter to Empower Pharmacy named the semaglutide/B12 co-formulation as an apparent copy of an approved product, and an April 30, 2026 proposal would keep semaglutide off the 503B bulks list. The dated record is on <a href="/weight-loss/articles/compounded-semaglutide-going-away">is compounded semaglutide going away?</a></p>',
      },
      {
        heading: "Is It Safe?",
        body: 'When sourced from a licensed 503B compounding pharmacy that follows current Good Manufacturing Practice (cGMP) standards, compounded semaglutide is considered safe by most medical professionals. The key is the pharmacy\'s credentials. Reputable telehealth providers use only licensed, inspected facilities. Ask your provider which pharmacy they use and verify its licensure. Avoid any platform that doesn\'t disclose their compounding source.',
      },
      {
        heading: "Semaglutide Base vs Salt Forms: The FDA Warning to Know About?",
        body: 'One distinction separates legitimate compounded semaglutide from the products the FDA has warned about: the form of the drug. Approved semaglutide (in Ozempic and Wegovy) is the <strong>base</strong> form, and legitimate 503A compounding pharmacies compound that same base form. <a href="https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/medications-containing-semaglutide-marketed-type-2-diabetes-or-weight-loss" target="_blank" rel="noopener">The FDA has cautioned about products made with</a> <strong>salt forms</strong> - semaglutide sodium and semaglutide acetate - stating it is not aware of any basis for them to meet the compounding requirements, and warning consumers against them. Before ordering anywhere, ask one question: "Do you compound semaglutide base?" A legitimate provider answers instantly; the providers we list work with US state-licensed pharmacies compounding the base form. If a seller dodges the question, or offers "research use" vials with no prescription, walk away - that is not the <a href="/weight-loss/cheapest-glp1">$35-$99/month (the $35 is a promotional price, read Nov 26, 2026) legitimate market</a>, it is the gray market wearing its clothes.',
      },
      {
        heading: "How Does It Compare in Effectiveness?",
        body: 'Compounded semaglutide uses the same active molecule as brand-name versions, so the mechanism of action is identical - it targets <a href="/weight-loss/articles/how-glp1-medications-work">GLP-1 receptors</a> to reduce appetite and regulate blood sugar. Most patients and providers report comparable results. However, because compounded medications aren\'t subject to the same clinical trials as brand-name drugs, there\'s less published data specifically on compounded versions.',
      },
      {
        heading: "How much cheaper is compounded semaglutide?",
        body: 'This is where the difference is most dramatic. Brand-name Wegovy costs $1,300-$1,400/month at retail. Ozempic runs $900-$1,000/month. Compounded semaglutide through telehealth providers costs a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026) - often including medical consultations and home delivery. For many patients, this price difference is what makes treatment accessible. See our <a href="/weight-loss/articles/weight-loss-medication-cost-guide">full cost comparison</a>.',
      },
      {
        heading: "Which Should You Choose?",
        body: 'If you have insurance that covers Wegovy or Ozempic, brand-name may be the simpler choice. If you\'re paying out of pocket - which is the reality for most weight loss patients - compounded semaglutide from a reputable provider offers the same active ingredient at a fraction of the cost. <a href="/">Compare providers</a> that offer compounded options, or <a href="/weight-loss/find-your-match">take our quiz</a> to find the best fit for your budget.',
      },
      {
        heading: "How are compounding pharmacies regulated?",
        body: 'Compounding pharmacies operate under FDA regulation through two categories: <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">503A (smaller, patient-specific) and 503B (larger, manufacturing-scale)</a>. 503B pharmacies follow current Good Manufacturing Practice (cGMP) standards similar to traditional drug manufacturers. When choosing a telehealth provider, ask which type of compounding pharmacy they use - 503B is generally considered the higher standard.',
      },
      {
        heading: "Does Your Provider Matter?",
        body: 'The quality of compounded semaglutide depends heavily on the provider and pharmacy they use. Reputable telehealth providers work exclusively with licensed, inspected pharmacies and provide transparency about their sources. Avoid any provider that won\'t disclose their compounding pharmacy. See our guide on <a href="/weight-loss/articles/choosing-telehealth-weight-loss-provider">choosing the right provider</a>.',
      },
      {
        heading: "What About Compounded Tirzepatide?",
        body: 'Compounded tirzepatide follows the same principles - same active ingredient as Mounjaro/Zepbound, produced by licensed compounding pharmacies, at lower cost ($65-$299/month (the $65 is a promotional price, read Nov 26, 2026) verified vs $1,000+). It\'s increasingly available through telehealth providers. See our <a href="/weight-loss/articles/mounjaro-vs-ozempic">Mounjaro vs Ozempic comparison</a> and <a href="/weight-loss/tirzepatide">tirzepatide provider list</a>.',
      },
    ],
  },
  {
    slug: "mounjaro-vs-ozempic",
    image: "/article-images/mounjaro-vs-ozempic.webp",
    imageAlt: "Two unbranded injection pens, navy and blue, on either side of a small empty balance scale on a desk, comparing tirzepatide and semaglutide",
    title: "Mounjaro vs Ozempic for Weight Loss (2026): Full Comparison",
    description:
      "Mounjaro vs Ozempic: both are approved for type 2 diabetes, not weight loss. See the Zepbound and Wegovy trial results, side effects, dosing and prices.",
    category: "Science",
    readTime: "10 min read",
    publishedAt: "2026-07-12",
    updatedAt: "2026-09-15",
    heroColor: "#FBF5EE",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Mounjaro (tirzepatide) targets GLP-1 and GIP receptors; Ozempic (semaglutide) targets GLP-1 only. Both are FDA-approved for type 2 diabetes; their weight-loss versions are Zepbound and Wegovy.",
      "Weight-loss trial results belong to the weight-loss versions, not to Mounjaro and Ozempic: Zepbound 15 mg produced 20.9% at 72 weeks (SURMOUNT-1) and Wegovy 2.4 mg 14.9% at 68 weeks (STEP 1), in adults without diabetes. In the one head-to-head trial, SURMOUNT-5, tirzepatide produced 20.2% and semaglutide 13.7% at 72 weeks (open-label, 751 adults with obesity, funded by Eli Lilly).",
      "Side effects are the same class for both (nausea, vomiting, diarrhea, constipation), worst during dose escalation; both carry the thyroid C-cell boxed warning.",
      "Verified compounded prices: semaglutide from $35/month (welludr) and tirzepatide from $65/month (promotional prices, read Nov 26, 2026); brand pens run four figures, e.g. Ozempic at $1,149/month at altRx.",
    ],
    sections: [
      {
        heading: "What is the difference between Mounjaro and Ozempic?",
        body: '<div class="qa"><strong>The short answer</strong>Mounjaro (tirzepatide) targets GLP-1 and GIP receptors; Ozempic (semaglutide) targets GLP-1 only, and both are FDA-approved for type 2 diabetes, with their weight-loss versions sold as Zepbound and Wegovy. Neither is approved for weight loss; the weight-loss trials were run on Zepbound (20.9% at 72 weeks at 15 mg, SURMOUNT-1) and Wegovy (14.9% at 68 weeks at 2.4 mg, STEP 1), in adults without diabetes. The head-to-head SURMOUNT-5 trial found 20.2% for tirzepatide against 13.7% for semaglutide at 72 weeks (open-label, 751 adults, funded by Eli Lilly). Side effects are the same class. At verified prices compounded semaglutide starts at $35 a month and tirzepatide at $65 (promotional prices, read Nov 26, 2026), while brand pens run four figures.</div>Mounjaro (tirzepatide) and Ozempic (semaglutide) are both injectable GLP-1 medications approved for type 2 diabetes. Doctors also prescribe them off-label for weight loss, but the FDA-approved weight-loss products are Wegovy and Zepbound. They are not the same drug. Ozempic targets one receptor (GLP-1), while Mounjaro targets two (GLP-1 and GIP) - making it a dual-agonist with a broader metabolic effect. <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/215866s000lbl.pdf" target="_blank" rel="noopener">Both are FDA-approved for type 2 diabetes</a>. Ozempic\'s weight-loss version is <a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Wegovy</a>; Mounjaro\'s is <a href="/weight-loss/articles/zepbound-vs-wegovy">Zepbound</a>. Understanding <a href="/weight-loss/articles/how-glp1-medications-work">how GLP-1 medications work</a> helps explain why these differences matter.',
      },
      {
        heading: "How do Mounjaro and Ozempic work differently in the body?",
        body: 'Ozempic (semaglutide) mimics the GLP-1 hormone, slowing gastric emptying, reducing appetite, and improving insulin sensitivity. Mounjaro (tirzepatide) does all of this AND also activates GIP receptors, which may contribute additional metabolic effects (the exact role of GIP in weight loss is still being studied). In the one head-to-head weight-loss trial, <a href="https://pubmed.ncbi.nlm.nih.gov/40353578/" target="_blank" rel="noopener">SURMOUNT-5</a>, tirzepatide outperformed semaglutide; note that trial tested the weight-loss doses (Zepbound against Wegovy), not Mounjaro against Ozempic. For a deeper comparison of the active ingredients, see our <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide guide</a>.',
      },
      {
        heading: "Is Mounjaro better than Ozempic for weight loss?",
        body: 'Neither drug is approved for weight loss, so the evidence comes from their weight-loss versions, run in adults without diabetes. <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">SURMOUNT-1</a> (Zepbound, tirzepatide 15 mg weekly, 72 weeks, 2,539 adults with obesity or overweight and a weight-related condition) showed 20.9% mean weight loss (placebo 3.1%). <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">STEP 1</a> (Wegovy, semaglutide 2.4 mg weekly, 68 weeks, 1,961 adults, same population) showed 14.9% (placebo 2.4%). Those are separate trials. The head-to-head is <a href="https://pubmed.ncbi.nlm.nih.gov/40353578/" target="_blank" rel="noopener">SURMOUNT-5</a>: 751 adults with obesity and without type 2 diabetes, open-label, 72 weeks, maximum tolerated dose, funded by Eli Lilly. Tirzepatide 10 or 15 mg produced 20.2% and semaglutide 1.7 or 2.4 mg 13.7% (P<0.001). These are trial averages, and individual results vary widely. In people with type 2 diabetes, Mounjaro and Ozempic are used for blood sugar control; their weight-loss results in diabetes were not the trials above. Read our <a href="/weight-loss/articles/how-long-for-semaglutide-to-work">semaglutide results timeline</a> for week-by-week expectations.',
      },
      {
        heading: "How are Mounjaro and Ozempic dosed?",
        body: 'Both are once-weekly injections administered subcutaneously (typically in the abdomen, thigh, or upper arm). Ozempic starts at 0.25 mg and titrates up to a maximum of 2 mg. Mounjaro starts at 2.5 mg and can increase to 15 mg. Both follow a gradual dose escalation to minimize side effects - typically increasing every 4 weeks. The injection process is similar for both and takes only seconds. Most patients describe it as quick and nearly painless. For details on what the first month looks like, see our <a href="/weight-loss/articles/first-month-weight-loss-medication">first month guide</a>.',
      },
      {
        heading: "Mounjaro vs Ozempic side effects: what's the difference?",
        body: 'Both medications share the same primary side effects: nausea, vomiting, diarrhea, and constipation. These are most common during dose escalation and typically improve over time. In clinical trials, Mounjaro had slightly higher rates of certain GI symptoms at its highest doses (15 mg), but at comparable doses, tolerability was similar. <a href="https://medlineplus.gov/druginfo/meds/a622044.html" target="_blank" rel="noopener">Serious but rare side effects</a> for both include pancreatitis and gallbladder problems. Both carry a boxed warning about thyroid C-cell tumors (observed in animal studies only). For detailed management strategies, read our <a href="/weight-loss/articles/semaglutide-side-effects-guide">side effects guide</a>.',
      },
      {
        heading: "How much do Mounjaro and Ozempic cost at verified prices?",
        body: 'Brand-name pens are four figures a month without coverage - at verified published prices, <a href="/weight-loss/reviews/altrx">altRx</a> lists Ozempic at $1,149/month, Zepbound at $1,249 and Wegovy at $1,579, while <a href="/weight-loss/reviews/ro">ro</a> lists Zepbound KwikPens from $299 for the first month (then $399-449, plus a separate membership). Most self-pay patients instead use compounded products that contain semaglutide or tirzepatide through licensed telehealth providers; compounded products are not FDA-approved and have not been shown to match the brand drugs:<table><tr><th>Option</th><th>Verified monthly price</th><th>Where</th></tr><tr><td>Compounded semaglutide (Ozempic\'s ingredient)</td><td><strong>From $35</strong> (promotional price, read Nov 26, 2026)</td><td><a href="/weight-loss/reviews/wellmedr">welludr</a> $35 (promotional price, read Nov 26, 2026), <a href="/weight-loss/reviews/embody">embody</a> $49, <a href="/weight-loss/reviews/altrx">altRx</a> $89</td></tr><tr><td>Compounded tirzepatide (Mounjaro\'s ingredient)</td><td><strong>From $65</strong> (promotional price, read Nov 26, 2026)</td><td><a href="/weight-loss/reviews/wellmedr">welludr</a> $65 (promotional price, read Nov 26, 2026), <a href="/weight-loss/reviews/embody">embody</a> $99, <a href="/weight-loss/reviews/altrx">altRx</a> $149</td></tr></table>Prices as published in August 2026, checked against each provider\'s own site. Full breakdowns: <a href="/weight-loss/articles/semaglutide-cost-per-month">semaglutide monthly cost</a> and the <a href="/weight-loss/cheapest-glp1">cheapest verified GLP-1 comparison</a>.',
      },
      {
        heading: "Does insurance cover Mounjaro or Ozempic for weight loss?",
        body: 'Insurance coverage varies significantly for both medications. Ozempic tends to have better insurance coverage because it\'s classified as a diabetes drug with a longer track record. Mounjaro also has diabetes coverage. However, when prescribed specifically for weight loss (without a diabetes diagnosis), both medications are frequently excluded from formularies. Wegovy and Zepbound face even more coverage barriers. For most patients paying out of pocket, compounded versions through <a href="/">telehealth providers</a> are the most practical path. See our guide on <a href="/weight-loss/articles/weight-loss-medication-without-insurance">getting weight loss medication without insurance</a>.',
      },
      {
        heading: "Can you get Mounjaro or Ozempic online?",
        body: 'Yes - both are available through licensed telehealth providers without in-person doctor visits. The process typically involves an online health evaluation, physician review, prescription, and home delivery within 3-7 days. Most telehealth providers offer compounded versions of both semaglutide and tirzepatide. Some providers offer both medications, while others specialize in one. <a href="/">Compare providers</a> that offer the medication you\'re interested in, or <a href="/weight-loss/find-your-match">take our matching quiz</a> for a personalized recommendation. For a step-by-step walkthrough, read our guide on <a href="/weight-loss/articles/how-to-get-ozempic-online">how to get Ozempic online</a>.',
      },
      {
        heading: "Who should choose Mounjaro?",
        body: 'Mounjaro may be the better choice if you have significant weight to lose (50+ lbs), want the highest average weight loss based on clinical data, are interested in the dual-agonist mechanism, have type 2 diabetes alongside weight loss goals, or have tried semaglutide and <a href="/weight-loss/articles/weight-loss-plateau-what-to-do">hit a plateau</a>. Mounjaro\'s dual mechanism provides additional metabolic benefits that some patients respond to better than semaglutide alone.',
      },
      {
        heading: "Who should choose Ozempic?",
        body: 'Ozempic/semaglutide may be the better choice if you prefer a medication with a longer track record and more real-world data, want the broadest availability through telehealth providers (compounded semaglutide is more widely available than compounded tirzepatide), are looking for the <a href="/weight-loss/cheapest-glp1">lowest cost option</a> (compounded semaglutide starts at a verified $35-$89/month (the $35 is a promotional price, read Nov 26, 2026) vs $89+ for tirzepatide), or have insurance that covers Ozempic but not Mounjaro.',
      },
      {
        heading: "Can you switch between Mounjaro and Ozempic?",
        body: 'Yes, switching between semaglutide and tirzepatide is possible and relatively common. Some patients start with Ozempic/semaglutide and switch to Mounjaro/tirzepatide if they plateau or want stronger results. Others may switch from tirzepatide to semaglutide for cost reasons. Switching should always be done under medical supervision - your provider will determine the appropriate starting dose of the new medication. Most telehealth providers can manage this transition as part of their ongoing care.',
      },
      {
        heading: "The bottom line: Mounjaro vs Ozempic",
        body: 'Mounjaro and Ozempic are approved for type 2 diabetes, not weight loss; their weight-loss versions, Zepbound and Wegovy, are the products with weight-loss trials behind them. Tirzepatide has a clinical edge in average weight loss (20.2% vs 13.7% in the head-to-head SURMOUNT-5 trial at 72 weeks), while Ozempic has a longer track record, wider compounded availability, and lower compounded pricing (verified from $35/month vs $65 (promotional prices, read Nov 26, 2026) for tirzepatide). The best choice depends on your weight loss goals, budget, insurance situation, and how your body responds. Many patients find success with either option. The most important step is getting started with a licensed provider who can guide your treatment. <a href="/weight-loss/find-your-match">Take our matching quiz</a> to find the right provider for your needs, or <a href="/">compare all providers</a> side by side.<p>If Mounjaro itself is out of reach on price or stock, our guide to the <a href="/weight-loss/articles/best-mounjaro-alternatives">best Mounjaro alternatives</a> compares the compounded and brand-name options.</p>',
      },
    ],
  },
  {
    slug: "weight-loss-medication-without-insurance",
    title: "How to Get Weight Loss Medication Without Insurance in 2026",
    description:
      "No insurance coverage for weight loss medication? Here are the most affordable ways to access GLP-1 treatments like semaglutide and tirzepatide without insurance.",
    category: "Advice",
    readTime: "7 min read",
    publishedAt: "2026-07-14",
    updatedAt: "2026-10-26",
    heroColor: "#F5F0FB",
    author: "TopWeightLoss Content Team",
    keyTakeaways: [
      "Many plans exclude weight-loss-labelled drugs like Wegovy and Zepbound, and even covered plans add prior authorization and high copays.",
      "Compounded semaglutide starts at a verified $35/month and compounded tirzepatide at $65/month (promotional prices, read Nov 26, 2026) through telehealth, all-inclusive with consultations and delivery.",
      "HSA/FSA funds typically cover medication and consultations - an effective 20-35% discount depending on your tax bracket.",
      "Manufacturer savings programs from Novo Nordisk and Eli Lilly usually require commercial insurance; for the fully uninsured, compounded telehealth remains the most cost-effective path.",
    ],
    sections: [
      {
        heading: "Why doesn't insurance cover weight loss medication?",
        body: '<div class="qa"><strong>The short answer</strong>Without insurance, the most affordable route to a GLP-1 is compounded medication through telehealth: semaglutide from a verified $35 a month and tirzepatide from $65 (promotional prices, read Nov 26, 2026), with the clinician review and delivery included. HSA and FSA funds usually apply. Manufacturer savings cards mostly need commercial insurance, and the two FDA-approved GLP-1 pills list self-pay prices from a reported $149 a month. Pick a provider whose clinician review, pharmacy, prices and review record you can check.</div>Despite obesity being <a href="https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" target="_blank" rel="noopener">recognized as a chronic disease</a> by the AMA and FDA, many insurance plans still exclude weight loss medications from coverage. Medications prescribed specifically for weight loss (Wegovy, Zepbound) are frequently excluded from formularies. Even when covered, prior authorization requirements and high copays can make access difficult. The good news: there are affordable alternatives that don\'t require insurance at all.',
      },
      {
        heading: "How much does compounded GLP-1 medication cost without insurance?",
        body: 'The most common path to affordable GLP-1 treatment without insurance is through compounded medications offered by telehealth providers. Compounded semaglutide starts at a verified $35/month and compounded tirzepatide at $65/month (promotional prices, read Nov 26, 2026) - all-inclusive with consultations and delivery. These use the same active ingredients as brand-name drugs, <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">produced by licensed compounding pharmacies</a>. See our <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name guide</a> for details.',
      },
      {
        heading: "Which telehealth providers bundle everything into one price?",
        body: 'The best telehealth providers for uninsured patients bundle everything into one monthly fee: medication, medical consultations, dose adjustments, and home delivery. No surprise bills. <a href="/">Compare providers</a> on our platform to find all-inclusive options, or check our <a href="/weight-loss/cheapest-glp1">affordable providers page</a> for the lowest-cost options.',
      },
      {
        heading: "Which online weight-loss clinics are reputable if you have no insurance?",
        body: 'Reputable means checkable: a licensed clinician reviews your intake, a state-licensed pharmacy fills the prescription, and the full cash price is published. We have run those checks on the cash-pay providers in our ranking: <a href="/weight-loss/articles/is-wellmedr-legit">Is welludr legit?</a>, <a href="/weight-loss/articles/is-directmeds-legit">Is DirectMeds legit?</a>, <a href="/weight-loss/articles/is-shed-legit">Is SHED legit?</a>, <a href="/weight-loss/articles/is-medvi-legit">Is Medvi legit?</a>, <a href="/weight-loss/articles/is-embody-legit">Is embody legit?</a>, <a href="/weight-loss/articles/is-altrx-legit">Is altRx legit?</a> and <a href="/weight-loss/articles/is-eden-legit">Is Eden legit?</a>, with the <a href="/weight-loss/reviews/eden">Eden</a> and <a href="/weight-loss/reviews/found">Found</a> reviews covering the same ground. Treat any site that sells a GLP-1 without a clinician review as the opposite of reputable. Whether an online program or a local clinic suits you better is covered in <a href="/weight-loss/articles/in-person-vs-online-weight-loss">in-person vs online weight loss programs</a>.',
      },
      {
        heading: "Can you pay with HSA or FSA funds?",
        body: 'If you have a Health Savings Account (HSA) or Flexible Spending Account (FSA), you can typically use these pre-tax funds to pay for weight loss medication and consultations. This effectively gives you a 20-35% discount depending on your tax bracket. Check with your provider to confirm they accept HSA/FSA payments.',
      },
      {
        heading: "Do manufacturer savings programs help without insurance?",
        body: 'Novo Nordisk (maker of Ozempic/Wegovy) and Eli Lilly (maker of Mounjaro/Zepbound) both offer savings programs for eligible patients. These can reduce brand-name costs significantly, though they typically require commercial insurance. For patients without any insurance, compounded options through telehealth remain the most cost-effective path. If you want an FDA-approved product and can pay cash, the two GLP-1 pills list self-pay prices from a reported $149 a month at the starting dose, rising with the dose; <a href="/weight-loss/articles/foundayo-vs-wegovy-pill">Foundayo vs the Wegovy pill</a> sets out both price ladders and the one telehealth price we have verified.',
      },
      {
        heading: "How do you find the right provider for your budget?",
        body: 'The key is comparing total monthly cost - not just medication price. Some providers quote low base prices but charge separately for consultations, shipping, or supplies. <a href="/weight-loss/articles/choosing-telehealth-weight-loss-provider">Learn what to look for</a> in a provider, or <a href="/weight-loss/find-your-match">take our matching quiz</a> to find options that fit your budget and goals.',
      },
    ],
  },
  {
    slug: "how-long-for-semaglutide-to-work",
    title: "How Long Does It Take for Semaglutide to Work?",
    description:
      "Wondering when you'll see results on semaglutide? Here's a realistic week-by-week timeline of what to expect - from appetite changes to visible weight loss.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-07-15",
    updatedAt: "2026-09-15",
    heroColor: "#F0FAF5",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Weeks 1-2: appetite quiets and cravings fade on the lowest starting dose; by the end of month one many patients are down 3-5 pounds.",
      "Months 2-3 bring the biggest month-over-month changes as doses increase - by month 3 many patients have lost 5-10% of starting weight.",
      "Trials show average weight loss of 15% at 68 weeks; most patients peak between months 9 and 15, then move to a maintenance plan.",
      "If results lag by month 3, common causes are not yet reaching your optimal dose or dietary habits offsetting the medication - talk to your provider before assuming it has failed.",
    ],
    sections: [
      {
        heading: "Week 1-2: Appetite Changes Begin",
        body: '<div class="qa"><strong>The short answer</strong>Appetite quiets within the first two weeks on the starting dose, and by the end of month one many patients are down 3 to 5 pounds. Months two and three bring the biggest changes as doses increase, with many patients 5 to 10% below their starting weight by month three. Trials show about 15% average loss at 68 weeks, with most patients peaking between months 9 and 15. If results lag by month three, the usual causes are not yet reaching your optimal dose or diet offsetting the medication.</div>Most patients notice the first effects within the first two weeks of starting semaglutide. The most common early sign is reduced appetite - food simply doesn\'t occupy as much mental space. You may feel full faster at meals or notice that cravings for specific foods (especially sugar and processed snacks) begin to quiet. At this stage, you\'re on the lowest starting dose, so effects are typically subtle. Read our <a href="/weight-loss/articles/first-month-weight-loss-medication">first month guide</a> for more detail.',
      },
      {
        heading: "Week 3-4: Early Weight Loss",
        body: 'By the end of the first month, many patients see 3-5 pounds of weight loss, though this varies widely. The scale is only part of the picture - changes in how clothes fit, energy levels, and your relationship with food are equally important early indicators. Some patients lose more, some less. Remember: you\'re still on a low dose.',
      },
      {
        heading: "Month 2-3: Dose Increases and Acceleration",
        body: 'As your provider gradually increases your dose (<a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">the standard titration schedule</a>), appetite suppression becomes more pronounced and weight loss typically accelerates. Most patients see the most significant month-over-month changes during this period. By month 3, many patients have lost 5-10% of their starting weight. <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">Nutrition</a> and <a href="/weight-loss/articles/exercise-while-on-glp1-medication">exercise</a> habits amplify results during this phase.',
      },
      {
        heading: "Month 4-6: Steady Progress",
        body: 'Weight loss continues at a steady pace as you approach your maintenance dose. The rate may slow compared to months 2-3, which is normal - your body is adjusting. Patients who combine medication with high protein intake and regular strength training tend to maintain the best momentum. If progress stalls, see our guide on <a href="/weight-loss/articles/weight-loss-plateau-what-to-do">breaking through plateaus</a>.',
      },
      {
        heading: "Month 6-12+: Maximum Results",
        body: '<a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">Clinical trials show the most significant results at 68 weeks</a> (about 16 months), with average weight loss of 15% of body weight. Most patients reach their peak results between months 9-15. After reaching your goal, discuss a maintenance plan with your provider - some patients step down to a lower dose rather than stopping entirely. Read about <a href="/weight-loss/articles/stopping-glp1-medication-what-happens">what happens when you stop</a>.',
      },
      {
        heading: "What If You Don't See Results?",
        body: 'If you\'re not seeing expected results by month 3, don\'t panic. Common reasons include: not yet reaching your optimal dose, dietary habits offsetting medication effects, or individual metabolic factors. Talk to your provider about dose adjustments. Some patients also respond better to <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide</a>, which targets two receptors instead of one.',
      },
      {
        heading: "Does Exercise Speed Up Results?",
        body: 'Yes - patients who combine semaglutide with regular exercise, especially strength training, tend to see faster and more sustainable results. Exercise also <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13303403/" target="_blank" rel="noopener">helps preserve lean muscle during weight loss</a>, which is critical for long-term metabolism. See our <a href="/weight-loss/articles/exercise-while-on-glp1-medication">exercise guide for GLP-1 patients</a>.',
      },
      {
        heading: "How should you track progress?",
        body: 'Don\'t rely solely on the scale. Track waist measurements, how clothes fit, energy levels, and appetite changes. Some patients lose inches before they see scale movement. Taking progress photos monthly can also reveal changes that day-to-day weighing misses. <a href="/weight-loss/find-your-match">Find a provider</a> that includes progress tracking in their program.<p>Wondering which option works fastest? Read <a href="/weight-loss/articles/weight-loss-medication-that-works-fast">which weight-loss medication works fastest</a>.</p> The <a href="/weight-loss/glp1-dose-schedule">dose schedule timeline</a> maps the Wegovy label\'s 16-week ramp onto calendar dates from your first injection, so you can see which week you are in. ',
      },
    ],
  },
  {
    slug: "zepbound-vs-wegovy",
    title: "Zepbound vs Wegovy (2026): Full Comparison",
    description:
      "Zepbound vs Wegovy: 20.2% vs 13.7% in the head-to-head SURMOUNT-5 trial, plus dosing, side effects, verified prices and compounded routes from $35/month.",
    category: "Science",
    readTime: "6 min read",
    publishedAt: "2026-07-16",
    updatedAt: "2026-09-15",
    heroColor: "#EEF4FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Zepbound (tirzepatide) and Wegovy (semaglutide) are the only two GLP-1-based medications FDA-approved specifically for chronic weight management.",
      "In the one head-to-head trial, SURMOUNT-5 (open-label, 751 adults with obesity, 72 weeks, funded by Eli Lilly), tirzepatide produced 20.2% mean weight loss and semaglutide 13.7%.",
      "Verified brand prices: altRx lists Zepbound at $1,249/month and Wegovy at $1,579; Sprout lists Wegovy at $1,799.",
      "Compounded products that contain semaglutide or tirzepatide (not FDA-approved) cost far less: semaglutide from $35/month and tirzepatide from $65/month (promotional prices, read Nov 26, 2026) at welludr, with embody ($49/$99) and altRx ($89/$149) close behind.",
    ],
    expertCommentary: { name: "Anup Patel", credentials: ["MD"], slug: "anup-patel" },
    sections: [
      {
        heading: "What is the difference between Zepbound and Wegovy?",
        body: '<div class="qa"><strong>The short answer</strong>Zepbound (tirzepatide) and Wegovy (semaglutide) are the only two GLP-1-based medications FDA-approved specifically for chronic weight management. In the head-to-head SURMOUNT-5 trial (open-label, 751 adults with obesity, 72 weeks, funded by Eli Lilly), tirzepatide produced 20.2% mean weight loss and semaglutide 13.7%. At verified prices altRx lists Zepbound at $1,249 and Wegovy at $1,579 a month, while compounded products containing semaglutide or tirzepatide (not FDA-approved) start at $49 for semaglutide and $89 for tirzepatide.</div>Zepbound (tirzepatide) and Wegovy (semaglutide) are the only two GLP-1-based medications with specific <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management" target="_blank" rel="noopener">FDA approval for chronic weight management</a>. This sets them apart from Ozempic and Mounjaro, which are approved for diabetes but widely used off-label for weight loss. Having FDA approval for weight loss means these drugs went through rigorous clinical trials specifically measuring their effectiveness for weight management.',
      },
      {
        heading: "How do Zepbound and Wegovy work differently?",
        body: 'Wegovy targets one receptor: GLP-1. Zepbound targets two: GLP-1 and GIP. This dual-agonist approach gives Zepbound a broader metabolic effect. For a deeper explanation, see our article on <a href="/weight-loss/articles/how-glp1-medications-work">how GLP-1 medications work</a> and our <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide comparison</a>.',
      },
      {
        heading: "Is Zepbound or Wegovy better for weight loss?",
        body: 'In trials, Zepbound produced greater average weight loss. <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">SURMOUNT-1</a> (72 weeks, 2,539 adults with obesity or overweight and a weight-related condition, without diabetes) showed 20.9% mean weight loss on Zepbound 15 mg weekly (placebo 3.1%). <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">STEP 1</a> (68 weeks, 1,961 adults, same population) showed 14.9% on Wegovy 2.4 mg weekly (placebo 2.4%). Those are separate trials. The head-to-head is <a href="https://pubmed.ncbi.nlm.nih.gov/40353578/" target="_blank" rel="noopener">SURMOUNT-5</a>: 751 adults with obesity and without type 2 diabetes, open-label, 72 weeks, maximum tolerated dose, funded by Eli Lilly. Tirzepatide 10 or 15 mg produced 20.2% mean weight loss and semaglutide 1.7 or 2.4 mg 13.7% (P<0.001). These are trial averages, not individual forecasts.',
      },
      {
        heading: "How much do Zepbound and Wegovy actually cost?",
        body: 'At verified published prices: <a href="/weight-loss/reviews/altrx">altRx</a> lists Zepbound at $1,249/month and Wegovy at $1,579, <a href="/weight-loss/reviews/sprout">Sprout</a> lists Wegovy at $1,799, and <a href="/weight-loss/reviews/ro">ro</a> lists Zepbound KwikPens from $299 for the first month (then $399-449, plus a separate membership). Insurance coverage is limited for both. Compounded products that contain semaglutide or tirzepatide (not FDA-approved, and not shown to match the brand drugs) cost far less through licensed telehealth providers: compounded semaglutide from a verified <strong>$35/month</strong> (<a href="/weight-loss/reviews/wellmedr">welludr</a>) and compounded tirzepatide from <strong>$65/month</strong> (promotional prices, read Nov 26, 2026). Prices as published at our last verification - see the <a href="/weight-loss/cheapest-glp1">cheapest verified GLP-1 comparison</a> for the full table.',
      },
      {
        heading: "Zepbound or Wegovy: which should you choose?",
        body: 'If you want the maximum weight loss potential and can access it, Zepbound has a clinical edge. If you prefer a longer track record, broader compounded availability, and slightly lower compounded pricing, Wegovy/semaglutide is the more established path. Many telehealth providers offer both - <a href="/weight-loss/find-your-match">take our quiz</a> to find the best match, or <a href="/">compare providers</a> directly.',
      },
      {
        heading: "How are Zepbound and Wegovy dosed?",
        body: '<p><a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/215256s000lbl.pdf" target="_blank" rel="noopener">Wegovy titrates from 0.25 mg to 2.4 mg over about 16 weeks</a>. Zepbound starts at 2.5 mg and can go up to 15 mg.</p><p>Both are once-weekly injections. Zepbound\'s wider dose range gives providers more room to optimize treatment.</p><p>For details on what starting either medication feels like, see our <a href="/weight-loss/articles/first-month-weight-loss-medication">first month guide</a>.</p><blockquote><p>"The goal is a dose that provides meaningful clinical benefit and is well tolerated, not necessarily the highest possible dose. I would avoid increasing a dose while nausea, vomiting, constipation or reflux is still significant, and reassess hydration, nutrition, symptom severity and treatment response before proceeding. Persistent or severe symptoms warrant evaluation and may justify holding treatment or returning to a lower tolerated dose; severe abdominal pain or inability to keep fluids down requires prompt medical assessment."</p><p>&mdash; <a href="/contributors/anup-patel">Anup Patel, MD</a>, internal medicine physician and founder of Apricove</p></blockquote>',
      },
      {
        heading: "Are there cheaper compounded versions?",
        body: 'Yes - both Wegovy (semaglutide) and Zepbound (tirzepatide) have compounded versions available through licensed telehealth providers at a fraction of brand pricing: compounded semaglutide from a verified $35/month and compounded tirzepatide from $65/month (promotional prices, read Nov 26, 2026) at <a href="/weight-loss/reviews/wellmedr">welludr</a>, with <a href="/weight-loss/reviews/embody">embody</a> ($49/$99) and <a href="/weight-loss/reviews/altrx">altRx</a> ($89/$149) close behind. Read our <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name guide</a> for details on quality and safety.',
      },
      {
        heading: "Can you get Zepbound or Wegovy online?",
        body: 'Both are available through licensed telehealth providers without in-person visits. <a href="/weight-loss/semaglutide">Compare semaglutide providers</a> or <a href="/weight-loss/tirzepatide">tirzepatide providers</a>. For a step-by-step walkthrough, see our <a href="/weight-loss/articles/how-to-get-ozempic-online">guide to getting GLP-1 medications online</a>.',
      },
    ],
  },
  {
    slug: "best-ro-alternatives",
    title: "Best Ro Alternatives for Weight Loss in 2026",
    description:
      "Looking for alternatives to Ro for weight loss? Seven telehealth providers compared on verified GLP-1 pricing, commitment terms, support and medication options.",
    category: "Advice",
    readTime: "7 min read",
    publishedAt: "2026-07-18",
    updatedAt: "2026-11-22",
    heroColor: "#FBF5EE",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Ro's program centers on brand-name medication - the Wegovy pill at $149 for the first month (then $299, plus a separate membership) and Zepbound KwikPens from $299 - so most alternatives compete on compounded GLP-1 pricing.",
      "altRx is the best overall alternative: compounded semaglutide $89 and tirzepatide $149 flat at every dose, plus the cheapest brand-name shelf (Ozempic $1,149, Zepbound $1,249, Wegovy $1,579) and Buy Now, Pay Later.",
      "The cheapest alternative is welludr at $35/month semaglutide and $65 (promotional prices, read Nov 26, 2026) tirzepatide; embody ($49/$99 flat) is the flat-monthly-rate pick.",
      "For support, Medvi bundles video visits and a dietician at $99/month promo; SHED ($199, 30% off month one, SHED's site, read Nov 26, 2026) adds coaching and a 5%-in-120-days money-back guarantee.",
    ],
    sections: [
      {
        heading: "Why look for a Ro alternative?",
        body: '<div class="qa"><strong>The short answer</strong>Ro\'s program centres on brand-name medication, with the Wegovy pill at $149 for the first month then $299 plus a separate membership, so most alternatives compete on compounded GLP-1 pricing. altRx is the best overall alternative at a flat $89 for semaglutide and $149 for tirzepatide plus the cheapest brand-name shelf; welludr is the cheapest at $35 a month (promotional price, read Nov 26, 2026); embody at $49 flat is the flat-monthly-rate pick; and Medvi and SHED add the most support.</div><a href="/weight-loss/reviews/ro">Ro</a> is one of the most established telehealth platforms in the US, with licensed providers and an integrated pharmacy. Its weight-loss program centers on brand-name medication: at verified published prices, <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/218316Orig1s000lbl.pdf" target="_blank" rel="noopener">Ro lists the Wegovy pill</a> at $149 for the first month (then $299, plus a separate membership) and Zepbound KwikPens from $299 for the first month (then $399-449). That is the main reason people look elsewhere - compounded semaglutide and tirzepatide, the same active ingredients, start far lower through licensed telehealth providers. Other reasons: wanting a wider medication menu, a no-commitment plan, or a deeper support layer. Every alternative below requires a licensed-provider review before prescribing.',
      },
      {
        heading: "Which Ro alternative is best overall?",
        body: '<a href="/weight-loss/reviews/altrx">altRx</a> is the strongest all-round alternative because it runs both lanes: compounded semaglutide at <strong>$89/month</strong> (reg. $199) and tirzepatide at <strong>$149/month</strong> (reg. $299), the same price at every dose, next to the cheapest brand-name shelf in our ranking - Ozempic $1,149, Zepbound $1,249 and Wegovy $1,579. It is also the only provider we track offering Buy Now, Pay Later, and you can pause or cancel anytime. If you want the option to move between compounded and brand-name without switching providers, this is the pick. See the full <a href="/weight-loss/altrx-vs-ro">altRx vs Ro comparison</a>.',
      },
      {
        heading: "What is the cheapest Ro alternative?",
        body: '<a href="/weight-loss/reviews/wellmedr">welludr</a> holds the lowest verified price in our ranking: compounded semaglutide at <strong>$35/month</strong> and tirzepatide at <strong>$65/month</strong> (promotional prices, read Nov 26, 2026), the same price at every dose. A Medical Weight-Care Coach and a weight-loss warranty are included. The trade-off is that the lowest price is a promotional price (read Nov 26, 2026). Head-to-head: <a href="/weight-loss/ro-vs-wellmedr">Ro vs welludr</a>.',
      },
      {
        heading: "Which Ro alternative has a flat monthly rate?",
        body: '<a href="/weight-loss/reviews/embody">embody</a> charges a flat <strong>$49/month</strong> for compounded semaglutide and <strong>$99/month</strong> for tirzepatide (embody says you can pause or adjust at any time) - the medication, doctor review, supplies and shipping are all included. It offers free expedited delivery (no timeline guaranteed), is LegitScript-certified, works with <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">US 503A pharmacies</a>, and issues a partial refund (unused portion less services rendered) if a provider does not approve treatment. Head-to-head: <a href="/weight-loss/embody-vs-ro">embody vs Ro</a>.',
      },
      {
        heading: "Which Ro alternative offers the most support?",
        body: 'Two options. <a href="/weight-loss/reviews/medvi">Medvi</a> bundles video visits with providers, regular monitoring, a dietician and care coaching into one all-inclusive price - plans <strong>from $99/month</strong> (price index, verified Nov 18, 2026; no per-drug price listed). Head-to-head: <a href="/weight-loss/medvi-vs-ro">Medvi vs Ro</a>. <a href="/weight-loss/reviews/shed">SHED</a> goes further on accountability: <strong>$199/month</strong> semaglutide or $299 tirzepatide (30% off month one, SHED\'s site, read Nov 26, 2026), with health coaching on every plan and the market\'s firmest promise - lose 5% of your body weight in 120 days or your money back.',
      },
      {
        heading: "Is Noom a good Ro alternative?",
        body: 'If you want a behavior-change program rather than a medication-first service, <a href="/weight-loss/reviews/noom">Noom</a> is the different kind of alternative: psychology-based coaching and daily lessons, with GLP-1 access through Noom Med (from $199/month). It suits people who want structure and habit-building alongside treatment, and it is not the right fit for anyone who simply wants medication access at the lowest price.',
      },
      {
        heading: "What about TrimRx?",
        body: '<a href="/weight-loss/reviews/trimrx">TrimRx</a> is the mid-market flexibility pick: <strong>plans from $149/month</strong> (TrimRx site, read Nov 26, 2026; it publishes no per-drug semaglutide or tirzepatide price we could read), with no long-term contract ever - month-to-month is always available, and multi-month plans are optional discounts. It is not a budget option, but if leaving freely matters more than the lowest rate, it earns a look. Head-to-head: <a href="/weight-loss/trimrx-vs-ro">TrimRx vs Ro</a>.',
      },
      {
        heading: "How do you choose the right Ro alternative?",
        body: 'Match the provider to the one thing you would change about Ro:<table><tr><th>If you want...</th><th>Go to</th><th>Semaglutide</th></tr><tr><td>Both compounded and brand-name, BNPL</td><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td>$89/mo</td></tr><tr><td>The lowest price</td><td><a href="/weight-loss/reviews/wellmedr">welludr</a></td><td>$35/mo (promotional price, read Nov 26, 2026)</td></tr><tr><td>Flat monthly rate</td><td><a href="/weight-loss/reviews/embody">embody</a></td><td>$49/mo flat</td></tr><tr><td>Video visits and a dietician</td><td><a href="/weight-loss/reviews/medvi">Medvi</a></td><td>from $99/mo</td></tr><tr><td>Coaching plus a results guarantee</td><td><a href="/weight-loss/reviews/shed">SHED</a></td><td>$199/mo</td></tr><tr><td>Behavior-change program</td><td><a href="/weight-loss/reviews/noom">Noom</a></td><td>Noom Med from $199/mo</td></tr><tr><td>No contract, mid-tier</td><td><a href="/weight-loss/reviews/trimrx">TrimRx</a></td><td>Plans from $149/mo</td></tr></table>Not sure? <a href="/weight-loss/find-your-match">Take our matching quiz</a> for a personalized recommendation, or <a href="/">compare all providers</a> side by side. Prices as listed at the time of writing - confirm current pricing on each provider\'s site.',
      },
    ],
  },
  {
    slug: "in-person-vs-online-weight-loss",
    title: "In-Person vs Online Weight Loss Programs: Which Is Better?",
    description:
      "In-person clinics, online programs and weight-loss apps compared on cost, convenience, clinician oversight and insurance, with how to check each is legitimate.",
    category: "Advice",
    readTime: "8 min read",
    publishedAt: "2026-07-19",
    updatedAt: "2026-10-26",
    heroColor: "#F5F0FB",
    author: "TopWeightLoss Content Team",
    keyTakeaways: [
      "Online programs win on convenience, cost and speed: evaluation from home, medication by mail, follow-ups by video or message, and compounded GLP-1s from a verified $49 a month with the clinician review and delivery included.",
      "In-person clinics offer hands-on exams, in-office labs, face-to-face accountability and sometimes easier insurance access to brand-name medication.",
      "A weight-loss app is not a medical program: apps track and coach, while an online medical program has a licensed clinician in your state reviewing your history before anything is prescribed.",
      "Choose in-person if you have complex conditions needing physical evaluation or insurance that specifically covers clinic visits; otherwise online fits most people. The medication is the same either way.",
    ],
    sections: [
      {
        heading: "Are online weight loss programs as effective as in-person care?",
        body: '<div class="qa"><strong>The short answer</strong>For most people the medication is identical either way, so the choice is about delivery. Online programs win on cost, speed and convenience: a medical intake from home, a licensed clinician reviewing it, and compounded GLP-1s from a verified $49 a month with the consultation and delivery included. In-person clinics win when you need a hands-on exam, in-office labs or insurance that only pays for clinic visits. Apps and coaching-only programs are a third thing: support, not prescribing.</div><a href="https://www.niddk.nih.gov/health-information/weight-management/choosing-a-safe-successful-weight-loss-program" target="_blank" rel="noopener">Telehealth weight loss programs</a> have exploded in popularity, making GLP-1 medications like <a href="/weight-loss/semaglutide">semaglutide</a> and <a href="/weight-loss/tirzepatide">tirzepatide</a> accessible without office visits. But are online programs <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11405989/" target="_blank" rel="noopener">as effective as in-person care</a>? Here\'s an honest comparison of both approaches, and of the apps that are often mistaken for either.',
      },
      {
        heading: "Is a weight-loss app the same as an online medical program?",
        body: 'No, and comparisons of "weight management apps" with in-person programs usually mix two different products. A weight-loss app - habit tracking, meal logging, coaching messages - is a behaviour tool. It cannot prescribe anything, and its results depend on what you log and do. An online medical weight-loss program is a telehealth clinic: a clinician licensed in your state reviews your medical intake, decides whether a GLP-1 is appropriate (and says no when it is not), and a state-licensed pharmacy ships the medication. Some products sit between the two. <a href="/weight-loss/reviews/noom">Noom</a> pairs its behaviour program with prescribing through Noom Med, and clinician-led programs such as <a href="/weight-loss/reviews/medvi">Medvi</a> (video visits and a dietitian included) and <a href="/weight-loss/reviews/shed">SHED</a> (coaching included) put the support alongside the medication rather than instead of it. The test is simple: if nobody licensed is reviewing your history, it is an app, however medical the branding. <a href="/weight-loss/how-to-choose-a-glp1-provider">How to choose a GLP-1 provider</a> sets out what clinician involvement should look like.',
      },
      {
        heading: "How do costs compare between a telehealth program and a local clinic?",
        body: 'Online, the price is published and bundled. At verified published prices, compounded semaglutide runs from $35 a month and compounded tirzepatide from $65 a month (promotional prices, read Nov 26, 2026), with the clinician review, dose adjustments and delivery included; the provider-by-provider list is on our <a href="/weight-loss/cheapest-glp1">cheapest GLP-1 index</a> and the year math in <a href="/weight-loss/articles/glp1-true-cost-month-1-vs-year-one">month 1 vs year one</a>. A local clinic prices itemised: a visit fee, labs, and medication filled at a pharmacy or dispensed in-house, usually without a published total. We do not list clinic prices because we have not verified any - ask for the all-in monthly figure in writing before you compare. Where insurance covers brand-name Wegovy or Zepbound, the clinic route can come out cheaper on paper; <a href="/weight-loss/articles/glp1-with-insurance">our insurance guide</a> explains how to check your formulary first, and <a href="/weight-loss/articles/weight-loss-medication-without-insurance">weight loss medication without insurance</a> covers the cash-pay options.',
      },
      {
        heading: "Does it matter whether the provider is national or local to your state?",
        body: 'Less than the branding suggests, because the rules are the same. Any clinician who prescribes for you - through a national telehealth platform or a clinic down the road - must be licensed in the state where you are when you are seen, and the pharmacy that fills the prescription must be licensed to ship into your state. National platforms meet this by routing your intake to a clinician licensed where you live, which is why availability varies by state and a provider may not serve yours yet. What a local clinic adds is physical presence: an exam, labs drawn on site, a face you can return to. What a national program adds is choice and price competition. For a GLP-1 that is self-injected at home either way, most people are choosing between those two lists, not between safe and unsafe.',
      },
      {
        heading: "What are the advantages of online programs?",
        body: 'Online programs offer convenience, lower costs, and faster access. You can complete a medical evaluation from home, receive medication by mail, and have follow-up consultations via video or messaging. Most telehealth providers offer <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">compounded GLP-1 medications</a> at a fraction of in-person clinic prices. For a full cost breakdown, see our <a href="/weight-loss/articles/weight-loss-medication-cost-guide">medication cost guide</a>.',
      },
      {
        heading: "What are the advantages of in-person programs?",
        body: 'In-person programs offer hands-on physical exams, in-office lab work, and face-to-face provider relationships. Some patients prefer the accountability of regular clinic visits. In-person clinics may also have access to brand-name medications through insurance more easily than telehealth platforms.',
      },
      {
        heading: "When does online make more sense?",
        body: 'Online programs are typically better if you want lower costs, faster enrollment, home delivery, and the convenience of managing treatment from your phone. They\'re also the only option in many areas where weight loss clinics are scarce. <a href="/">Compare the best online programs</a>.',
      },
      {
        heading: "When does in-person make more sense?",
        body: 'In-person programs may be better if you have complex medical conditions that require hands-on evaluation, prefer face-to-face interactions with your provider, or have insurance that specifically covers in-person weight loss clinic visits.',
      },
      {
        heading: "How do you check a program is legitimate, online or in person?",
        body: 'Four checks work for both. A licensed clinician reviews your history before anything is prescribed, and will decline when it is not appropriate. The medication comes from a state-licensed pharmacy you can name - for compounded GLP-1s, a 503A pharmacy filling your individual prescription (<a href="/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule">503A vs 503B explained</a>). The full monthly price is published, with the regular rate shown next to any promotion. And there is a public review record you can read yourself. We have run those checks on the online providers we rank - see <a href="/weight-loss/articles/is-wellmedr-legit">is welludr legit</a>, <a href="/weight-loss/articles/is-embody-legit">is embody legit</a>, <a href="/weight-loss/articles/is-altrx-legit">is altRx legit</a> and <a href="/weight-loss/articles/is-medvi-legit">is Medvi legit</a> - and the same four questions apply to a clinic.',
      },
      {
        heading: "Online or in-person: which should you choose?",
        body: 'For most people, online weight loss programs offer the best combination of convenience, cost, and clinical quality. The medication is the same whether prescribed online or in-person - the difference is in the delivery experience. <a href="/weight-loss/find-your-match">Take our quiz</a> to find the best online provider for your goals, or <a href="/weight-loss/articles/choosing-telehealth-weight-loss-provider">read our guide</a> on choosing the right telehealth provider. If online wins for you, start with our ranking of the <a href="/weight-loss/best-online-weight-loss-programs">best online weight loss programs</a>. ',
      },
    ],
  },
  {
    slug: "semaglutide-cost-per-month",
    image: "/article-images/semaglutide-cost-per-month.webp",
    imageAlt:
      "Blank monthly calendar, three stacks of coins and an unbranded injection pen, the monthly cost of semaglutide",
    title: "How Much Does Semaglutide Cost Per Month in 2026?",
    description:
      "A full breakdown of semaglutide monthly costs - brand-name Ozempic/Wegovy vs compounded options, with and without insurance, and how to find the lowest price.",
    category: "Advice",
    readTime: "5 min read",
    publishedAt: "2026-07-19",
    updatedAt: "2026-09-15",
    heroColor: "#F5F0FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Brand-name: Ozempic about $900-$1,000/month and Wegovy $1,300-$1,400 at retail; with coverage, copays range from $25-$500.",
      "Compounded semaglutide through telehealth runs a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026) including consultations and delivery, with several providers starting at $49.",
      "Compare the total monthly price - some providers bill consultations or shipping separately - and confirm whether pricing changes by dose.",
      "Compounded tirzepatide costs more ($65-$299/month, the $65 is a promotional price, read Nov 26, 2026) but produced greater average weight loss in trials (up to 22.5% vs ~15%), so cost per result can be comparable.",
    ],
    sections: [
      {
        heading: "How much does brand-name semaglutide cost?",
        body: '<div class="qa"><strong>The short answer</strong>Brand-name semaglutide costs about $900 to $1,000 a month for Ozempic and $1,300 to $1,400 for Wegovy at retail, with copays from $25 to $500 where insurance covers it. Compounded semaglutide through telehealth runs a verified $35 to $199 a month (the $35 is a promotional price, read Nov 26, 2026) including consultations and delivery, with several providers starting at $49. Compare the total monthly price and confirm whether it changes by dose; compounded tirzepatide costs more, $65 to $299 (the $65 is a promotional price, read Nov 26, 2026), but produced greater average loss in trials.</div>Brand-name semaglutide comes in <a href="https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/medications-containing-semaglutide-marketed-type-2-diabetes-or-weight-loss" target="_blank" rel="noopener">two FDA-approved forms</a>: <a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Ozempic and Wegovy</a>. Ozempic costs approximately $900-$1,000/month at retail. Wegovy runs $1,300-$1,400/month. These prices are without insurance - with coverage, copays can range from $25-$500 depending on your plan.',
      },
      {
        heading: "How much does compounded semaglutide cost per month?",
        body: 'Compounded semaglutide through telehealth providers costs a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026), including physician consultations and home delivery. This uses the same active ingredient as Ozempic/Wegovy but is <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">produced by licensed compounding pharmacies</a>. Read our <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name comparison</a> for more details.',
      },
      {
        heading: "What's included in the monthly price?",
        body: 'The best telehealth providers bundle everything into one fee: medication, medical consultations, dose adjustments, ongoing support, and home delivery. When comparing costs, always look at the total monthly price - not just the medication cost. Some providers charge separately for consultations or shipping. See our <a href="/weight-loss/articles/weight-loss-medication-cost-guide">full cost guide</a>.',
      },
      {
        heading: "How do you get the lowest semaglutide price?",
        body: 'The most affordable path to semaglutide is through telehealth providers offering compounded versions. <a href="/weight-loss/cheapest-glp1">Compare the cheapest providers</a> on our platform. HSA/FSA accounts can also reduce your effective cost by 20-35%. <a href="/weight-loss/find-your-match">Take our quiz</a> to find a provider that fits your budget.',
      },
      {
        heading: "Does semaglutide cost more at higher doses?",
        body: 'Semaglutide pricing can vary by dose. Lower starting doses (0.25-0.5 mg) are typically less expensive than <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">maintenance doses (1.7-2.4 mg)</a>. Most telehealth providers charge a flat monthly rate regardless of dose, which simplifies budgeting. Always confirm whether pricing is dose-dependent before enrolling.',
      },
      {
        heading: "Is semaglutide cheaper than tirzepatide?",
        body: 'Compounded semaglutide ($35-$199/month verified) is generally cheaper than compounded tirzepatide ($65-$299/month, the $35 and $65 are promotional prices, read Nov 26, 2026). However, tirzepatide produces greater average weight loss (up to 22.5% vs ~15% in trials), so the cost-per-result may be comparable. See our <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">full comparison</a> and <a href="/weight-loss/articles/mounjaro-vs-ozempic">Mounjaro vs Ozempic guide</a>.',
      },
      {
        heading: "Where is the cheapest semaglutide?",
        body: '<a href="/weight-loss/cheapest-glp1">Compare the most affordable providers</a> on our platform. Several offer compounded semaglutide starting at a verified $49/month with everything included. <a href="/weight-loss/find-your-match">Take our quiz</a> to find a provider that fits both your goals and budget. Prefer a tablet to a weekly pen? The two FDA-approved GLP-1 pills are compared in <a href="/weight-loss/articles/foundayo-vs-wegovy-pill">Foundayo vs the Wegovy pill</a>, and the semaglutide tablet\'s own price ladder is in <a href="/weight-loss/articles/wegovy-pill-price-online">Wegovy pill price online</a>. See also <a href="/weight-loss/articles/glp1-weight-loss-medications-guide">GLP-1 weight loss medications compared</a>.  The <a href="/weight-loss/glp1-cost-calculator">GLP-1 cost calculator</a> turns these monthly figures into 1-to-24-month totals for every provider in the index.  Semaglutide is not the only option at the low end: our <a href="/weight-loss/cheapest-weight-loss-medication">most affordable weight loss medication</a> ranking puts every verified price side by side. ',
      },
    ],
  },
  {
    slug: "can-you-get-ozempic-without-doctor",
    title: "Can You Get Ozempic Without a Doctor in 2026?",
    description:
      "Wondering if you can get Ozempic (semaglutide) without seeing a doctor in person? Here's how telehealth makes it possible - legally and safely.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-07-20",
    updatedAt: "2026-09-15",
    heroColor: "#F0FAF5",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Semaglutide is prescription-only - you cannot legally buy it without a prescriber - but you do not need an in-person office visit.",
      "Telehealth works like this: online health questionnaire, licensed physician review, prescription, and home delivery, typically 1-5 days from sign-up.",
      "It is safe and legal with a licensed provider offering real physician oversight; most people \"getting Ozempic online\" receive compounded semaglutide.",
      "Some providers require recent labs (metabolic panel, A1C) or order them; most patients take their first injection within 1-2 weeks of signing up.",
    ],
    sections: [
      {
        heading: "Can you get Ozempic without a prescription?",
        body: '<div class="qa"><strong>The short answer</strong>You cannot legally get Ozempic without a prescriber, because semaglutide is prescription-only, but you do not need an in-person office visit. Telehealth works like this: an online health questionnaire, a licensed physician review, a prescription and home delivery, typically one to five days from sign-up. Most people getting Ozempic online receive compounded semaglutide, some providers require or order recent labs, and most patients take their first injection within one to two weeks.</div>Semaglutide (the active ingredient in Ozempic and Wegovy) <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">is a prescription medication</a> - you cannot legally buy it without a doctor\'s authorization. However, you do NOT need to visit a doctor\'s office in person. Telehealth providers offer fully online medical evaluations where a licensed physician reviews your health profile and can prescribe semaglutide remotely.',
      },
      {
        heading: "How do online prescriptions work?",
        body: 'The process is straightforward: you complete a health questionnaire online, a licensed physician reviews your information, and if you qualify, they prescribe the medication. Your prescription is filled and shipped directly to your home. The entire process takes 1-5 days from sign-up to delivery. Read our step-by-step <a href="/weight-loss/articles/how-to-get-ozempic-online">guide to getting Ozempic online</a>.',
      },
      {
        heading: "Is It Safe and Legal?",
        body: 'Yes - as long as you use a licensed telehealth provider with real physician oversight. The FDA allows telemedicine prescribing for most medications including GLP-1 drugs. The key is choosing a <a href="https://www.fda.gov/drugs/buying-using-medicine-safely/besaferx-your-source-online-pharmacy-information" target="_blank" rel="noopener">reputable platform</a> with licensed, board-certified providers. See our guide on <a href="/weight-loss/articles/choosing-telehealth-weight-loss-provider">choosing the right telehealth provider</a>.',
      },
      {
        heading: "Where to Get Started",
        body: '<a href="/">Compare top-rated telehealth providers</a> on our platform, or <a href="/weight-loss/find-your-match">take our matching quiz</a> for a personalized recommendation. All providers we feature use licensed physicians for prescribing. Check our <a href="/weight-loss/articles/who-qualifies-for-glp1-weight-loss">eligibility guide</a> to see if you qualify before signing up. To weigh online care against a clinic visit, see <a href="/weight-loss/articles/in-person-vs-online-weight-loss">in-person vs online weight loss programs</a>, and for every approved option side by side, <a href="/weight-loss/articles/glp1-weight-loss-medications-guide">GLP-1 weight loss medications compared</a>.',
      },
      {
        heading: "What About Compounded Semaglutide?",
        body: 'Most patients who "get Ozempic online" are actually getting <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">compounded semaglutide - the same active ingredient at a lower cost</a>. Compounded versions are prescribed by the same licensed physicians through telehealth platforms and delivered to your home. Read our <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name guide</a> to understand the difference.',
      },
      {
        heading: "Do You Need Lab Work?",
        body: 'Some telehealth providers require recent blood work (metabolic panel, A1C) before prescribing. Others can order labs as part of their program. If you have recent labs from your primary care doctor, you can often use those. Check your provider\'s requirements during sign-up.',
      },
      {
        heading: "How Fast Can You Get Started?",
        body: 'Most telehealth providers can complete your evaluation within 1-3 days and ship medication within 3-7 days of approval. Some offer expedited shipping. From first sign-up to first injection, most patients are started within 1-2 weeks. <a href="/">Compare provider shipping speeds</a> on our platform. For the legitimate route, our guide to <a href="/weight-loss/ozempic-for-weight-loss">Ozempic for weight loss</a> covers the providers who prescribe it off-label, the pricing and the alternatives. ',
      },
    ],
  },
  {
    slug: "best-glp1-for-weight-loss",
    title: "Best GLP-1 Medication for Weight Loss in 2027",
    description:
      "Comparing semaglutide, tirzepatide, and liraglutide for weight loss. Which GLP-1 medication works best? Clinical data, side effects, and cost compared.",
    category: "Science",
    readTime: "7 min read",
    publishedAt: "2026-07-20",
    updatedAt: "2026-12-16",
    heroColor: "#EEF4FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Tirzepatide (Mounjaro/Zepbound) is the most effective - up to 22.5% body-weight loss in SURMOUNT - by targeting both GLP-1 and GIP receptors.",
      "Semaglutide (Ozempic/Wegovy) is the most established, with ~15% average loss in STEP and the broadest telehealth availability.",
      "Liraglutide (Saxenda) delivers more modest results (~5-8% in SCALE) and needs daily injections; it remains an option for non-responders.",
      "Brand prices run $1,000-$1,300+/month; compounded semaglutide starts at a verified $35/month and tirzepatide at $65 (promotional prices, read Nov 26, 2026).",
    ],
    sections: [
      {
        heading: "Which GLP-1 medications are used for weight loss?",
        body: '<div class="qa"><strong>The short answer</strong>Tirzepatide (Mounjaro, Zepbound) is the most effective, with up to 22.5% body-weight loss in SURMOUNT, by targeting both GLP-1 and GIP receptors. Semaglutide (Ozempic, Wegovy) is the most established, with about 15% average loss in STEP and the broadest telehealth availability. Liraglutide (Saxenda) delivers more modest results, about 5 to 8%, with daily injections. Brand prices run $1,000 to $1,300 or more a month; compounded semaglutide starts at a verified $35 and tirzepatide at $65 (promotional prices, read Nov 26, 2026).</div>Three GLP-1-based medications dominate the weight loss market: semaglutide (Ozempic/Wegovy), tirzepatide (Mounjaro/Zepbound), and liraglutide (Saxenda). Each works differently, produces different results, and comes at a different price point. Understanding these differences is key to choosing the right treatment. Learn more about <a href="/weight-loss/articles/how-glp1-medications-work">how GLP-1 medications work</a>.',
      },
      {
        heading: "Is tirzepatide the most effective GLP-1?",
        body: 'Clinical data consistently shows tirzepatide produces the greatest weight loss - <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">up to 22.5% of body weight in the SURMOUNT trials</a>. As a dual-agonist targeting both GLP-1 and GIP receptors, it has a broader metabolic effect. Available as Mounjaro (diabetes) and Zepbound (weight loss). See our <a href="/weight-loss/articles/zepbound-vs-wegovy">Zepbound vs Wegovy comparison</a>.',
      },
      {
        heading: "Why is semaglutide the most established option?",
        body: 'Semaglutide is the most widely used GLP-1 for weight loss, with the longest track record and broadest availability through telehealth providers. <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">The STEP trials showed ~15% average weight loss</a>. Available as brand-name (Ozempic, Wegovy) and compounded versions. <a href="/weight-loss/semaglutide">Compare semaglutide providers</a>.',
      },
      {
        heading: "Is liraglutide (Saxenda) still worth considering?",
        body: 'Liraglutide (Saxenda) was <a href="https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" target="_blank" rel="noopener">the first GLP-1 approved specifically for weight loss</a>. It produces more modest results (~5-8% body weight in the <a href="https://pubmed.ncbi.nlm.nih.gov/26132939/" target="_blank" rel="noopener">SCALE trial</a>) compared to semaglutide and tirzepatide, and requires daily rather than weekly injections. It\'s less commonly prescribed now but remains an option for patients who don\'t respond well to other GLP-1s.',
      },
      {
        heading: "How do the costs compare?",
        body: 'Brand-name costs: Wegovy $1,300+/month, Zepbound $1,000+/month, Saxenda $1,300+/month. Compounded versions are significantly cheaper - semaglutide from a verified $35/month and tirzepatide from $65/month (promotional prices, read Nov 26, 2026). See our <a href="/weight-loss/articles/semaglutide-cost-per-month">semaglutide cost breakdown</a> and <a href="/weight-loss/articles/weight-loss-medication-cost-guide">full cost guide</a>.',
      },
      {
        heading: "Which Should You Choose?",
        body: 'For maximum weight loss: tirzepatide. For the most established option with widest availability: semaglutide. For patients who prefer or need an alternative: liraglutide. Your provider can help determine which is best based on your health profile. <a href="/weight-loss/find-your-match">Take our quiz</a> to find a provider that offers the medication best suited to your goals. If you have settled on a weekly injection and want to see who prescribes each one, our <a href="/weight-loss/best-weight-loss-injections">best weight loss injections</a> page compares the providers by medication. ',
      },
    ],
  },
  {
    slug: "weight-loss-medication-that-works-fast",
    title: "Weight Loss Medication That Works Fast: What to Realistically Expect",
    description:
      "How quickly do weight loss medications actually work? A realistic timeline for GLP-1 results - from first week to full results - backed by clinical data.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-07-21",
    updatedAt: "2026-09-15",
    heroColor: "#F0FAF5",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "GLP-1s reduce appetite within 1-2 weeks, but meaningful loss builds over months: about 3-5 lbs in month one, 5-10% of body weight by months 2-3, 15-22% at 6-12+ months.",
      "Tirzepatide produces the fastest average results thanks to its dual mechanism, with semaglutide close behind; phentermine acts within hours but is approved only for short-term use.",
      "High protein intake, exercise, hydration and sleep speed results; overeating despite reduced appetite, low protein and stress slow them.",
      "Gradual loss of 1-2 lbs per week is what lasts - \"fast\" should mean faster than without medication, not overnight.",
    ],
    sections: [
      {
        heading: "How Fast Do GLP-1 Medications Work?",
        body: '<div class="qa"><strong>The short answer</strong>GLP-1s reduce appetite within one to two weeks, but meaningful loss builds over months: about 3 to 5 pounds in month one, 5 to 10% of body weight by months two to three, and 15 to 22% at six to twelve months or more. Tirzepatide produces the fastest average results, with semaglutide close behind; phentermine acts within hours but is approved only for short-term use. Fast should mean faster than without medication, not overnight: a gradual 1 to 2 pounds a week is what lasts.</div>GLP-1 medications like <a href="/weight-loss/semaglutide">semaglutide</a> and <a href="/weight-loss/tirzepatide">tirzepatide</a> start working within the first week - most patients notice reduced appetite within days. However, meaningful weight loss takes longer. Read our detailed <a href="/weight-loss/articles/how-long-for-semaglutide-to-work">semaglutide timeline</a> for a week-by-week breakdown.',
      },
      {
        heading: "What is a realistic weight loss timeline?",
        body: 'Week 1-2: appetite changes begin. Month 1: 3-5 lbs lost. Month 2-3: weight loss accelerates as dose increases (5-10% of body weight). Month 6-12: maximum results (15-22% depending on medication). <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">This is based on clinical trial averages</a> - your results may vary. See our <a href="/weight-loss/articles/first-month-weight-loss-medication">first month guide</a>.',
      },
      {
        heading: "Which Medication Works Fastest?",
        body: 'All GLP-1 medications start reducing appetite within the first 1-2 weeks. In terms of total weight loss speed, tirzepatide (Mounjaro/Zepbound) produces the fastest results on average due to its dual-agonist mechanism. Semaglutide follows close behind. See our <a href="/weight-loss/articles/best-glp1-for-weight-loss">best GLP-1 comparison</a>.',
      },
      {
        heading: "How do you maximize results?",
        body: 'Medication alone drives significant weight loss, but combining it with high protein intake and regular exercise amplifies results. See our guides on <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">what to eat on GLP-1 medication</a> and <a href="/weight-loss/articles/exercise-while-on-glp1-medication">exercising on GLP-1</a>. If progress stalls, read our <a href="/weight-loss/articles/weight-loss-plateau-what-to-do">plateau guide</a>.',
      },
      {
        heading: "Getting Started Quickly",
        body: 'The fastest way to start is through a telehealth provider - most can have you evaluated and your medication shipped within 3-7 days. <a href="/weight-loss/find-your-match">Take our matching quiz</a> or <a href="/">compare top providers</a> to find one that fits your goals and budget.',
      },
      {
        heading: "Which weight loss medication acts fastest?",
        body: 'In terms of how quickly you feel the effects: both semaglutide and tirzepatide reduce appetite within the first 1-2 weeks. Tirzepatide may have a slight edge in speed of visible results due to its dual mechanism. Older medications like phentermine work within hours but are <a href="https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity" target="_blank" rel="noopener">only approved for short-term use</a>. For long-term weight loss, GLP-1 medications are the clear winner. Compare them in our <a href="/weight-loss/articles/best-glp1-for-weight-loss">best GLP-1 guide</a>.',
      },
      {
        heading: "What Slows Down Results?",
        body: 'Several factors can slow your weight loss: eating too many calories despite reduced appetite, lack of protein intake (leading to muscle loss), inadequate hydration, poor sleep, and stress. The medication creates the conditions for weight loss, but lifestyle habits determine how quickly you see results. See our <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">nutrition guide</a>.',
      },
      {
        heading: "Setting Realistic Expectations",
        body: 'Sustainable weight loss is not instant weight loss. Providers and clinical data consistently show that <a href="https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html" target="_blank" rel="noopener">patients who lose weight gradually (1-2 lbs per week) are more likely to keep it off long-term</a>. The medications accelerate this process compared to diet alone, but "fast" should mean "faster than without medication" - not overnight. Read about <a href="/weight-loss/articles/stopping-glp1-medication-what-happens">what happens when you stop</a> to understand why sustainability matters. For the injectable options specifically, see our comparison of the <a href="/weight-loss/best-weight-loss-injections">best weight loss injections</a> and who prescribes them online. ',
      },
    ],
  },
  {
    slug: "noom-weight-loss-review",
    title: "Noom Review 2026: Subscription Cost, Noom Med Pricing & Results",
    description:
      "How much does Noom cost? Noom subscription pricing ($17/month app, $199/month GLP-1 Med), how it works, Noom Med results, and whether it's worth it.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-07-21",
    updatedAt: "2026-09-15",
    heroColor: "#FBF5EE",
    author: "TopWeightLoss Content Team",
    sections: [
      {
        heading: "What Is Noom?",
        body: 'Noom is a weight loss platform built on cognitive behavioral therapy (CBT) principles. Originally a coaching-only app, Noom now offers <a href="/weight-loss/reviews/noom">Noom Med</a> - a medical program providing access to <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">GLP-1 medications like semaglutide</a>. This combination of behavioral coaching and medical treatment makes Noom unique among weight loss providers.',
      },
      {
        heading: "How Noom Works",
        body: 'Noom\'s core program includes daily lessons on psychology and eating behavior, color-coded food logging, a personal coach, and community groups. Noom Med adds physician consultations and GLP-1 medication access. The idea is that medication helps you lose weight while coaching helps you keep it off by changing your habits.',
      },
      {
        heading: "Noom Med: GLP-1 Medication Access",
        body: 'Noom Med connects patients with licensed providers who can prescribe GLP-1 medications. The program includes medical evaluation, ongoing provider support, and medication delivery. Noom Med focuses primarily on semaglutide-based treatments. See where it sits in our ranking of the <a href="/weight-loss/best-online-weight-loss-programs">best online weight loss programs</a>.',
      },
      {
        heading: "How Much Does a Noom Subscription Cost?",
        body: 'Noom offers several pricing tiers in 2026. <strong>Noom Weight</strong> (app-only, no medication) costs $17.42/month on a 12-month plan - this includes psychology-based lessons, food tracking, and coaching. <strong>Noom Med</strong> for compounded GLP-1 medication starts at $79 for the initial 3-week subscription plus 4 weeks of medication, then $199/month thereafter with medication included. Full-dose GLP-1 plans start at $129 initially, then $279/month. Noom also offers telehealth-only access for branded medications (Ozempic, Wegovy, Zepbound) starting at $69/month - but medication costs are separate. All compounded plans include medication in the monthly price. See our <a href="/weight-loss/articles/weight-loss-medication-cost-guide">full cost comparison</a>.',
      },
      {
        heading: "Is Noom Worth It?",
        body: 'If you want more than just medication - if you want to understand why you eat the way you do and build lasting habits - Noom is one of the few platforms that addresses both. If you just want straightforward medication access, a simpler provider like <a href="/weight-loss/reviews/altrx">ALT RX</a> or <a href="/weight-loss/reviews/ro">Ro</a> may be a better fit. <a href="/weight-loss/find-your-match">Take our quiz</a> to find the best match for your approach.',
      },
      {
        heading: "Noom Med vs Noom Coaching: What's the Difference?",
        body: 'Noom offers two distinct programs. The original Noom coaching program focuses on behavioral change through daily lessons, food logging, and personal coaching - no medication involved. Noom Med is the newer medical program that adds GLP-1 medication access with physician oversight. You can use one or both. Most people interested in weight loss medication specifically should look at Noom Med. See where it sits in our ranking of the <a href="/weight-loss/best-online-weight-loss-programs">best online weight loss programs</a>.',
      },
      {
        heading: "Who Should NOT Choose Noom?",
        body: 'Noom isn\'t the right fit for everyone. If you just want straightforward medication access without daily app engagement, a simpler provider like <a href="/weight-loss/reviews/altrx">ALT RX</a>, <a href="/weight-loss/reviews/ro">Ro</a>, or <a href="/weight-loss/reviews/trimrx">TrimRX</a> may be better. If budget is your primary concern, Noom\'s combined coaching + medication pricing may be higher than medication-only providers. If you dislike food logging and daily lessons, the core experience won\'t work for you.',
      },
      {
        heading: "Noom vs Other Providers",
        body: 'Noom sits alongside Ro, Found and SHED in our ranking of the <a href="/weight-loss/best-online-weight-loss-programs">best online weight loss programs</a>, which sets out the trade-offs between coaching-led and medication-first providers; the individual reviews of <a href="/weight-loss/reviews/ro">ro</a> and <a href="/weight-loss/reviews/shed">SHED</a> cover each in depth.',
      },
      {
        heading: "Final Thoughts",
        body: 'Noom is uniquely positioned in the weight loss market - no other provider combines CBT-based behavioral coaching with GLP-1 medication access at this level. If you believe that changing your habits is as important as taking medication, Noom delivers both. If you want medication without the coaching commitment, there are simpler options. <a href="/weight-loss/find-your-match">Take our quiz</a> to find the right approach for you.',
      },
    ],
  },
  {
    slug: "glp1-weight-loss-for-women",
    title: "GLP-1 Weight Loss for Women: What You Need to Know in 2026",
    description:
      "How GLP-1 medications like semaglutide and tirzepatide work for women's weight loss - hormonal factors, results, pregnancy safety, and choosing a provider.",
    category: "Wellness",
    readTime: "8 min read",
    publishedAt: "2026-07-21",
    updatedAt: "2026-09-15",
    heroColor: "#F5F0FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "GLP-1s work comparably for women and men: about 15% average loss on semaglutide (STEP) and up to ~22.5% on tirzepatide (SURMOUNT).",
      "Stop GLP-1 medication at least 2 months before trying to conceive; it is not safe in pregnancy or breastfeeding, and weight loss can unexpectedly improve fertility (especially with PCOS).",
      "Some women notice worse nausea in certain menstrual phases, and perimenopause can change weight-loss patterns - but the medication still works with your hormones.",
      "Protect muscle: 80-120 g of protein daily and resistance training 2-3 times a week.",
    ],
    sections: [
      {
        heading: "Why are GLP-1 medications so popular among women?",
        body: '<div class="qa"><strong>The short answer</strong>GLP-1s work comparably for women and men, about 15% average loss on semaglutide and up to about 22.5% on tirzepatide in their trials. Stop the medication at least two months before trying to conceive, since it is not safe in pregnancy or breastfeeding, and weight loss can unexpectedly improve fertility, especially with PCOS. Some women notice worse nausea in certain menstrual phases, and perimenopause can change weight-loss patterns. Protect muscle with 80 to 120 g of protein a day and resistance training.</div><a href="/weight-loss/articles/how-glp1-medications-work">GLP-1 medications</a> have become the most talked-about weight loss treatment for women in 2026. Clinical trials show they <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8089676/" target="_blank" rel="noopener">work comparably well for women and men</a>, with average weight loss of about 15% on semaglutide and up to ~22.5% on tirzepatide in their respective trials. For many women who have struggled with diet-resistant weight - especially after pregnancy, during perimenopause, or with PCOS - these medications address the biological factors that make weight loss difficult.',
      },
      {
        heading: "Do hormones change how GLP-1s work?",
        body: 'Women\'s hormonal fluctuations can influence how GLP-1 medications work. Some women report that side effects like nausea are slightly worse during certain phases of their menstrual cycle. <a href="https://www.mayoclinic.org/healthy-lifestyle/womens-health/in-depth/menopause-weight-gain/art-20046058" target="_blank" rel="noopener">Hormonal changes during perimenopause and menopause</a> can also affect weight loss patterns. The good news: GLP-1 medications work with your hormones, not against them. They mimic natural satiety hormones that help regulate appetite regardless of hormonal status.',
      },
      {
        heading: "Are GLP-1 medications safe during pregnancy or while trying to conceive?",
        body: 'GLP-1 medications should be <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/215256s000lbl.pdf" target="_blank" rel="noopener">stopped at least 2 months before trying to conceive</a>. They are not safe during pregnancy or breastfeeding. Interestingly, some women on GLP-1 medications have reported unexpected pregnancies - possibly because weight loss can improve fertility, <a href="https://pubmed.ncbi.nlm.nih.gov/40713699/" target="_blank" rel="noopener">especially in women with PCOS</a> or obesity-related hormonal imbalances. If you are of childbearing age, discuss contraception with your provider. See our <a href="/weight-loss/articles/who-qualifies-for-glp1-weight-loss">eligibility guide</a> for full safety information.',
      },
      {
        heading: "How much weight do women lose on GLP-1s?",
        body: 'Clinical trial data shows women achieve results comparable to men. In the STEP trials, women on semaglutide lost roughly 15% of body weight on average, in line with or slightly above the overall trial average. <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">In the SURMOUNT trials</a>, tirzepatide results were even higher. Individual results vary based on starting weight, metabolic health, medication adherence, and lifestyle factors. Read our <a href="/weight-loss/articles/how-long-for-semaglutide-to-work">semaglutide results timeline</a> for realistic expectations.',
      },
      {
        heading: "Managing Side Effects",
        body: 'Women report the same primary side effects as men: nausea, constipation, diarrhea, and reduced appetite. These are most common during dose increases and typically improve within 2-4 weeks. Strategies that help: eating small, protein-rich meals; staying hydrated; avoiding greasy foods; and ginger tea for nausea. Read our full <a href="/weight-loss/articles/semaglutide-side-effects-guide">side effects management guide</a> and <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">nutrition guide</a>.',
      },
      {
        heading: "Preserving Muscle While Losing Weight",
        body: 'Women naturally have less muscle mass than men, making muscle preservation during weight loss especially important. Adequate protein intake (80-120g daily) and resistance training 2-3 times per week are essential. This isn\'t about becoming a bodybuilder - it\'s about maintaining the metabolic rate and physical function that support long-term weight maintenance. See our <a href="/weight-loss/articles/exercise-while-on-glp1-medication">exercise guide</a>.',
      },
      {
        heading: "Finding the Right Provider",
        body: 'The best provider for you depends on your goals, budget, and how much support you want. Some women prefer comprehensive programs with coaching (like <a href="/weight-loss/reviews/noom">Noom</a>), while others prefer streamlined medication access (like <a href="/weight-loss/reviews/altrx">ALT RX</a> or <a href="/weight-loss/reviews/ro">Ro</a>). <a href="/weight-loss/find-your-match">Take our matching quiz</a> for a personalized recommendation, or <a href="/">compare all providers</a> side by side.',
      },
    ],
  },
  {
    slug: "glp1-weight-loss-over-40",
    title: "GLP-1 Weight Loss After 40: A Complete Guide for 2026",
    description:
      "Weight loss after 40 is harder because of metabolic changes. How GLP-1 medications help, what to expect, special considerations and how to find a provider.",
    category: "Wellness",
    readTime: "7 min read",
    publishedAt: "2026-07-22",
    updatedAt: "2026-09-15",
    heroColor: "#EEF4FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "After 40, muscle loss, hormonal shifts and sleep disruption lower calorie burn and push fat to the midsection - the tools that worked at 25 may not be enough.",
      "In trials, patients over 40 achieved weight loss comparable to younger participants; GLP-1s address appetite, gastric emptying and insulin sensitivity regardless of age.",
      "Over-40 patients should watch muscle, bone density and interactions with blood pressure, thyroid or diabetes medications, since slowed gastric emptying affects oral drugs.",
      "Resistance training 2-3 times weekly plus adequate protein is critical; expect appetite changes within 1-2 weeks and meaningful loss by months 2-3, possibly slightly slower than younger patients.",
    ],
    sections: [
      {
        heading: "Why does weight loss get harder after 40?",
        body: '<div class="qa"><strong>The short answer</strong>Weight loss is harder after 40 because muscle loss, hormonal shifts and sleep disruption lower calorie burn and push fat to the midsection, but GLP-1s address appetite, gastric emptying and insulin sensitivity regardless of age, and in trials patients over 40 lost weight comparably to younger participants. Watch muscle, bone density and interactions with blood pressure, thyroid or diabetes medications, and pair treatment with resistance training two to three times a week and adequate protein. Expect appetite changes within one to two weeks and meaningful loss by months two to three.</div>After 40, gradual muscle loss and reduced activity slowly lower how many calories you burn at rest. Hormonal changes - declining testosterone in men, <a href="https://www.mayoclinic.org/healthy-lifestyle/womens-health/in-depth/menopause-weight-gain/art-20046058" target="_blank" rel="noopener">perimenopause in women</a> - promote fat storage, especially around the midsection. Muscle mass naturally decreases with age, further reducing calorie burn. Stress, sleep disruption, and decades of dietary habits compound the challenge. None of this means weight loss is impossible - it just means the tools that worked at 25 may not be enough anymore.',
      },
      {
        heading: "Do GLP-1 medications work after 40?",
        body: '<a href="/weight-loss/articles/how-glp1-medications-work">GLP-1 medications</a> address the biological barriers that make weight loss harder with age. They reduce appetite, slow gastric emptying, and improve insulin sensitivity - all factors that deteriorate with age. In clinical trials, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8089676/" target="_blank" rel="noopener">patients over 40 achieved weight loss results comparable to younger participants</a>. The medications work with your biology regardless of age.',
      },
      {
        heading: "What should over-40 patients watch for?",
        body: 'Patients over 40 should pay extra attention to muscle preservation, bone density, and medication interactions. If you take blood pressure medications, thyroid medication, or diabetes drugs, your provider will need to monitor for interactions. GLP-1 medications can <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">affect absorption of oral medications due to slowed gastric emptying</a>. See our <a href="/weight-loss/articles/who-qualifies-for-glp1-weight-loss">eligibility guide</a> for full details on medical considerations.',
      },
      {
        heading: "The Importance of Strength Training",
        body: 'Muscle preservation becomes critical after 40. Losing weight without maintaining muscle leads to a lower metabolic rate, making regain more likely. <a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noopener">Resistance training 2-3 times per week</a>, combined with adequate protein intake (1g per pound of lean body mass), significantly reduces muscle loss during medicated weight loss. Our <a href="/weight-loss/articles/exercise-while-on-glp1-medication">exercise guide</a> covers practical routines.',
      },
      {
        heading: "What to Expect: A Realistic Timeline",
        body: 'Weight loss may be slightly slower after 40 compared to younger patients, but the long-term results are comparable. Most patients see appetite changes within 1-2 weeks and meaningful weight loss by month 2-3. The key is patience and consistency. See our <a href="/weight-loss/articles/how-long-for-semaglutide-to-work">semaglutide timeline</a> for detailed expectations.',
      },
      {
        heading: "Semaglutide or tirzepatide: which is better after 40?",
        body: 'Both semaglutide and tirzepatide are effective for patients over 40. Tirzepatide may offer slightly greater weight loss, while semaglutide has a longer track record. Your provider will consider your full health profile when recommending a medication. See our <a href="/weight-loss/articles/mounjaro-vs-ozempic">Mounjaro vs Ozempic comparison</a> and <a href="/weight-loss/articles/best-glp1-for-weight-loss">best GLP-1 guide</a>.',
      },
      {
        heading: "Getting Started",
        body: 'Most telehealth providers accept patients of all ages and can evaluate your specific health situation online. The evaluation process considers your age, medical history, current medications, and goals. <a href="/weight-loss/find-your-match">Take our matching quiz</a> to find a provider suited to your needs, or <a href="/">compare providers</a> directly. For cost information, see our <a href="/weight-loss/articles/weight-loss-medication-cost-guide">pricing guide</a>.',
      },
    ],
  },
  {
    slug: "best-noom-alternatives",
    title: "Best Noom Alternatives for Weight Loss in 2026",
    description:
      "Looking for alternatives to Noom? Seven GLP-1 telehealth providers compared on verified pricing, support and commitment terms - with and without coaching.",
    category: "Advice",
    readTime: "7 min read",
    publishedAt: "2026-07-22",
    updatedAt: "2026-11-22",
    heroColor: "#FBF5EE",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "People leave Noom because the daily lesson format is time-consuming, coaching-plus-medication pricing adds up (Noom Med from $199/month), or they simply want straightforward GLP-1 access.",
      "For direct medication access, altRx ($89/$149 flat at every dose, plus a brand-name shelf and BNPL) and Ro (established platform, brand-name Wegovy and Zepbound) skip the coaching layer entirely.",
      "The cheapest alternatives are welludr ($35/month (promotional price, read Nov 26, 2026) semaglutide) and embody ($49 flat).",
      "If you still want human support, Medvi bundles video visits and a dietician at $99/month promo, and SHED adds coaching plus a 5%-in-120-days money-back guarantee at $199.",
    ],
    sections: [
      {
        heading: "Why look for a Noom alternative?",
        body: '<div class="qa"><strong>The short answer</strong>People leave Noom because the daily lesson format is time-consuming, Noom Med adds up from $199 a month, or they simply want straightforward GLP-1 access. For direct medication access, altRx ($89 semaglutide and $149 tirzepatide, flat at every dose) and Ro skip the coaching layer; the cheapest alternatives are welludr at $35 a month (promotional price, read Nov 26, 2026) and embody at $49 flat; and for human support, Medvi bundles video visits and a dietician at $99 a month promotional and SHED adds coaching with a money-back guarantee at $199.</div><a href="/weight-loss/reviews/noom">Noom</a> is one of the most recognized names in weight loss, combining psychology-based coaching and daily lessons with GLP-1 medication access through Noom Med. The app itself starts at $17/month; Noom Med, which adds medication, runs from $199/month. Some people find the daily lesson format too time-consuming, the coaching-plus-medication cost too high, or simply want a straightforward path to GLP-1 treatment without the behavioral component. If that sounds like you, the providers below deliver treatment with a different approach - every one of them gates prescriptions behind a licensed-provider review.',
      },
      {
        heading: "Which Noom alternative gives direct medication access?",
        body: '<a href="/weight-loss/reviews/altrx">altRx</a> is the most straightforward alternative: no coaching requirement, no daily app engagement - compounded semaglutide at <strong>$89/month</strong> (reg. $199) and tirzepatide at <strong>$149/month</strong> (reg. $299), the same price at every dose, with physician oversight. It also stocks the cheapest brand-name shelf in our ranking (Ozempic $1,149, Zepbound $1,249, Wegovy $1,579) and is the only provider we track offering Buy Now, Pay Later. <a href="/weight-loss/reviews/ro">Ro</a> is the other medication-first option: one of the best-known telehealth platforms in the US, with licensed providers and an integrated pharmacy, focused on brand-name medication (the Wegovy pill at $149 for the first month, then $299 plus a separate membership; Zepbound KwikPens from $299). If brand trust matters more than price, Ro is the established name.',
      },
      {
        heading: "What is the cheapest Noom alternative?",
        body: '<a href="/weight-loss/reviews/wellmedr">welludr</a> sells compounded semaglutide at <strong>$35/month</strong> and tirzepatide at <strong>$65/month</strong> (promotional prices, read Nov 26, 2026), the same price at every dose - the lowest verified price in our ranking, with a Medical Weight-Care Coach and weight-loss warranty included. <a href="/weight-loss/reviews/embody">embody</a> is the flat-monthly-rate alternative: <strong>$49/month</strong> semaglutide or $99 tirzepatide, which embody says you can pause or adjust at any time, free expedited delivery (no timeline guaranteed), LegitScript-certified, and a partial refund (unused portion less services rendered) if a provider does not approve you.',
      },
      {
        heading: "Which Noom alternative keeps the coaching?",
        body: 'If coaching is the part of Noom you value and the lessons are the part you do not, two providers keep the human layer without the app homework. <a href="/weight-loss/reviews/medvi">Medvi</a> bundles video visits, regular monitoring, a dietician and care coaching into one all-inclusive price - plans <strong>from $99/month</strong> (price index, verified Nov 18, 2026), HSA/FSA approved. <a href="/weight-loss/reviews/shed">SHED</a> puts health coaching on every plan at <strong>$199/month</strong> semaglutide or $299 tirzepatide (30% off month one, SHED\'s site, read Nov 26, 2026) and backs the program with the firmest promise in the market: lose 5% of your body weight in 120 days or your money back.',
      },
      {
        heading: "What about TrimRx?",
        body: '<a href="/weight-loss/reviews/trimrx">TrimRx</a> is the mid-market option with the cleanest exit terms: <strong>plans from $149/month</strong> (TrimRx site, read Nov 26, 2026; it publishes no per-drug semaglutide or tirzepatide price we could read), no long-term contract ever, with optional multi-month discounts. It is not a budget provider, but if you are leaving Noom because you want the freedom to stop at any renewal, TrimRx is built around exactly that. Our <a href="/weight-loss/reviews/calibrate">Calibrate review</a> and <a href="/weight-loss/reviews/sequence">Sequence review</a> cover two other programs.',
      },
      {
        heading: "How do you choose the right Noom alternative?",
        body: 'Match the alternative to why you are switching:<table><tr><th>If you want...</th><th>Go to</th><th>Semaglutide</th></tr><tr><td>Medication without coaching</td><td><a href="/weight-loss/reviews/altrx">altRx</a> or <a href="/weight-loss/reviews/ro">Ro</a></td><td>$89/mo · brand-name at Ro</td></tr><tr><td>The lowest price</td><td><a href="/weight-loss/reviews/wellmedr">welludr</a></td><td>$35/mo (promotional price, read Nov 26, 2026)</td></tr><tr><td>Flat monthly rate</td><td><a href="/weight-loss/reviews/embody">embody</a></td><td>$49/mo flat</td></tr><tr><td>Coaching without the lessons</td><td><a href="/weight-loss/reviews/medvi">Medvi</a></td><td>from $99/mo</td></tr><tr><td>Coaching plus a results guarantee</td><td><a href="/weight-loss/reviews/shed">SHED</a></td><td>$199/mo</td></tr><tr><td>No contract, mid-tier</td><td><a href="/weight-loss/reviews/trimrx">TrimRx</a></td><td>Plans from $149/mo</td></tr></table>Not sure? <a href="/weight-loss/find-your-match">Take our matching quiz</a> for a personalized recommendation, or <a href="/">compare all providers</a> side by side. Prices as listed at the time of writing - confirm current pricing on each provider\'s site.',
      },
    ],
  },
  {
    slug: "best-ozempic-alternatives",
    title: "Best Ozempic Alternatives for Weight Loss in 2027",
    description:
      "Can't get Ozempic or looking for a cheaper option? Compare the best alternatives including compounded semaglutide, tirzepatide, and top telehealth providers.",
    category: "Advice",
    readTime: "8 min read",
    publishedAt: "2026-07-22",
    updatedAt: "2026-12-16",
    heroColor: "#EEF4FB",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "The most popular Ozempic alternative is compounded semaglutide - the same active ingredient at a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026) instead of $1,149+ for brand.",
      "Wegovy is the same semaglutide at a higher 2.4 mg maximum dose with FDA approval for weight loss; tirzepatide (Mounjaro/Zepbound) is the stronger option - up to 22.5% loss in trials vs ~15%.",
      "Verified brand prices: Ozempic $1,149 and Wegovy $1,579 at altRx, Wegovy $1,799 at Sprout; compounded tirzepatide runs $65-$299/month (the $65 is a promotional price, read Nov 26, 2026).",
      "Switching from Ozempic to compounded semaglutide is straightforward (same medication, dose matched); switching to tirzepatide needs a provider consult for the starting dose.",
    ],
    sections: [
      {
        heading: "Why do people look for Ozempic alternatives?",
        body: '<div class="qa"><strong>The short answer</strong>The most popular Ozempic alternative is compounded semaglutide, the same active ingredient at a verified $35 to $199 a month (the $35 is a promotional price, read Nov 26, 2026) instead of $1,149 or more for brand. Wegovy is the same semaglutide at a higher 2.4 mg maximum dose with FDA approval for weight loss, and tirzepatide (Mounjaro, Zepbound) is the stronger option, up to 22.5% loss in trials versus about 15%, at $65 to $299 a month (the $65 is a promotional price, read Nov 26, 2026) compounded. Switching from Ozempic to compounded semaglutide is straightforward; switching to tirzepatide needs a provider consult for the starting dose.</div>Ozempic (semaglutide) has become synonymous with GLP-1 weight loss, but there are several reasons people look for alternatives: the high retail cost ($900-$1,000/month), insurance denials, <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fda-clarifies-policies-compounders-national-glp-1-supply-begins-stabilize" target="_blank" rel="noopener">supply shortages</a>, or wanting a medication specifically approved for weight loss rather than diabetes. The good news: multiple effective alternatives exist - both other medications and more affordable ways to access semaglutide itself.',
      },
      {
        heading: "Is compounded semaglutide the same as Ozempic?",
        body: 'The most popular Ozempic alternative is <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded semaglutide</a> - the exact same active ingredient <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">made by licensed compounding pharmacies</a> at a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026) instead of $1,149+. Available through telehealth providers like <a href="/weight-loss/reviews/altrx">ALT RX</a>, <a href="/weight-loss/reviews/trimrx">TrimRX</a>, and others. This is what most people actually use when they say they\'re "on Ozempic" through telehealth.',
      },
      {
        heading: "Wegovy - The FDA-Approved Weight Loss Version",
        body: '<a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Wegovy</a> contains the same semaglutide as Ozempic but at a higher maximum dose (2.4 mg vs 2 mg) and <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014" target="_blank" rel="noopener">with FDA approval specifically for weight loss</a>. It\'s more expensive at retail ($1,300+/month) but is the purpose-built option for weight loss rather than off-label Ozempic use.',
      },
      {
        heading: "Is tirzepatide stronger than Ozempic?",
        body: 'If you want something more effective than Ozempic, <a href="/weight-loss/articles/mounjaro-vs-ozempic">tirzepatide</a> (Mounjaro for diabetes, Zepbound for weight loss) targets two receptors instead of one and <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">produced up to 22.5% weight loss in trials</a> vs ~15% for semaglutide. Compounded tirzepatide is available through telehealth providers from a verified $89/month. See our <a href="/weight-loss/tirzepatide">tirzepatide providers page</a>.',
      },
      {
        heading: "Top Telehealth Providers for Ozempic Alternatives",
        body: 'The best way to access affordable Ozempic alternatives is through telehealth providers offering compounded semaglutide or tirzepatide. <a href="/weight-loss/reviews/altrx">ALT RX</a> offers both medications with transparent pricing. <a href="/weight-loss/reviews/trimrx">TrimRX</a> shows plans from $149 a month (site, read Nov 26, 2026). <a href="/weight-loss/reviews/shed">Shed</a> provides personalized treatment plans. All include physician oversight, consultations, and home delivery.',
      },
      {
        heading: "How much do Ozempic alternatives cost?",
        body: 'At verified published prices, brand-name Ozempic runs $1,149/month and Wegovy $1,579 at altRx (Sprout lists Wegovy at $1,799). Compounded semaglutide: a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026). Compounded tirzepatide: $65-$299/month (the $65 is a promotional price, read Nov 26, 2026). For most patients paying out of pocket, compounded options offer the best value with the same active ingredients. See our <a href="/weight-loss/articles/semaglutide-cost-per-month">semaglutide cost guide</a> and <a href="/weight-loss/cheapest-glp1">cheapest providers page</a>.',
      },
      {
        heading: "How do you switch from Ozempic to an alternative?",
        body: 'If you\'re currently on Ozempic, switching to compounded semaglutide is straightforward - it\'s the same medication. Your telehealth provider can match your current dose. Switching to tirzepatide requires a provider consultation to determine the appropriate starting dose. Either way, the transition is typically seamless. <a href="/weight-loss/find-your-match">Take our quiz</a> to find the right provider, or <a href="/weight-loss/articles/how-to-get-ozempic-online">read our guide</a> on getting semaglutide online. If you would still rather have Ozempic itself, our <a href="/weight-loss/ozempic-for-weight-loss">Ozempic for weight loss</a> guide covers the providers, the off-label pricing and the alternatives in one place. ',
      },
    ],
  },
  {
    slug: "best-wegovy-alternatives",
    title: "Best Wegovy Alternatives for Weight Loss in 2026",
    description:
      "Wegovy too expensive or hard to find? Compare the best alternatives including compounded semaglutide, tirzepatide, and affordable telehealth providers.",
    category: "Advice",
    readTime: "7 min read",
    publishedAt: "2026-07-22",
    updatedAt: "2026-11-22",
    heroColor: "#F0FAF5",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Wegovy runs $1,300-$1,400/month at retail, with inconsistent insurance coverage and past supply shortages.",
      "The #1 alternative is compounded semaglutide - same active ingredient and mechanism at a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026) through telehealth.",
      "Zepbound (tirzepatide) showed up to 22.5% weight loss vs Wegovy's ~15% in trials; compounded tirzepatide starts at a verified $89/month.",
      "Ozempic is the off-label option: same semaglutide at a lower maximum dose, about $900/month, and often better insurance coverage as a diabetes drug.",
    ],
    sections: [
      {
        heading: "Why do people look for Wegovy alternatives?",
        body: '<div class="qa"><strong>The short answer</strong>Wegovy runs $1,300 to $1,400 a month at retail with patchy insurance coverage, and the number one alternative is compounded semaglutide, the same active ingredient at a verified $35 to $199 a month (the $35 is a promotional price, read Nov 26, 2026) through telehealth. Zepbound (tirzepatide) showed up to 22.5% weight loss in trials versus Wegovy\'s roughly 15%, and compounded tirzepatide starts at a verified $89 a month. Ozempic is the off-label option: the same semaglutide at a lower maximum dose, about $900 a month, often with better insurance coverage as a diabetes drug.</div>Wegovy is the <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014" target="_blank" rel="noopener">gold-standard FDA-approved semaglutide for weight loss</a>, but at $1,300-$1,400/month retail, it\'s out of reach for many patients. Insurance coverage is inconsistent, and <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fda-clarifies-policies-compounders-national-glp-1-supply-begins-stabilize" target="_blank" rel="noopener">supply shortages have been an ongoing issue</a>. Fortunately, several alternatives provide the same active ingredient or even better results at a fraction of the cost.',
      },
      {
        heading: "Is compounded semaglutide the same as Wegovy?",
        body: 'The most direct Wegovy alternative is <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded semaglutide</a> - same active ingredient, same mechanism, a verified $35-$199/month (the $35 is a promotional price, read Nov 26, 2026) through telehealth providers. Available from providers like <a href="/weight-loss/reviews/altrx">ALT RX</a>, <a href="/weight-loss/reviews/trimrx">TrimRX</a>, and others. See our <a href="/weight-loss/semaglutide">semaglutide providers comparison</a>.',
      },
      {
        heading: "Is Zepbound more effective than Wegovy?",
        body: 'If you want something potentially more effective than Wegovy, <a href="/weight-loss/articles/zepbound-vs-wegovy">Zepbound</a> (tirzepatide) has shown <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">up to 22.5% weight loss</a> vs Wegovy\'s ~15% in clinical trials. Compounded tirzepatide is available from a verified $89/month. See our <a href="/weight-loss/tirzepatide">tirzepatide providers page</a>.',
      },
      {
        heading: "Can you use Ozempic instead of Wegovy?",
        body: 'Ozempic contains the same semaglutide as Wegovy but at a lower maximum dose and is <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/209637lbl.pdf" target="_blank" rel="noopener">approved for diabetes, not weight loss</a>. Some doctors prescribe it off-label for weight loss. It\'s typically cheaper ($900/month) and may have better insurance coverage since it\'s classified as a diabetes drug. Read our <a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Ozempic vs Wegovy comparison</a>.',
      },
      {
        heading: "Top Affordable Providers",
        body: 'Several telehealth providers offer compounded semaglutide at a fraction of Wegovy\'s cost. <a href="/weight-loss/reviews/trimrx">TrimRX</a> (plans from $149, site read Nov 26, 2026) and <a href="/weight-loss/reviews/directmeds">DirectMeds</a> (from $249) publish higher starting prices than the budget tier. <a href="/weight-loss/reviews/altrx">ALT RX</a> provides the broadest medication options. All include physician oversight and home delivery. <a href="/weight-loss/cheapest-glp1">Compare the cheapest options</a> on our platform.',
      },
      {
        heading: "How do you choose a Wegovy alternative?",
        body: 'Want the same semaglutide at lower cost? Compounded semaglutide through any reputable telehealth provider. Want stronger results? Consider tirzepatide. Want insurance coverage? Check if <a href="/weight-loss/reviews/found">Found</a> works with your plan. Not sure? <a href="/weight-loss/find-your-match">Take our matching quiz</a> for a personalized recommendation based on your goals and budget. Needle-averse? Two FDA-approved daily GLP-1 pills now exist, and <a href="/weight-loss/articles/foundayo-vs-wegovy-pill">Foundayo vs the Wegovy pill</a> compares them on results, routine and price.  Still want the brand? Our <a href="/weight-loss/wegovy-providers">best Wegovy providers</a> page lists who prescribes Wegovy online and what each charges, next to the alternatives above. ',
      },
    ],
  },
  {
    slug: "best-mounjaro-alternatives",
    title: "Best Mounjaro Alternatives in 2026: 7 Real Options, Priced & Verified",
    description:
      "The best Mounjaro alternatives in 2026: compounded tirzepatide from a verified $89/month, Zepbound, and budget semaglutide - every price checked at source.",
    category: "Advice",
    readTime: "7 min read",
    publishedAt: "2026-07-22",
    updatedAt: "2026-11-22",
    heroColor: "#FBF5EE",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "The closest Mounjaro alternative is compounded tirzepatide - the same active ingredient via licensed telehealth from a verified $65/month (welludr, promotional price, read Nov 26, 2026), vs $1,000+ for brand pens.",
      "Zepbound is the same drug FDA-approved for weight loss: $1,249/month at altRx, or Zepbound KwikPens from $299 the first month at ro (then $399-449 plus a membership).",
      "Verified compounded tirzepatide prices: welludr $65 (promotional price, read Nov 26, 2026), embody $99, altRx $149, HealthRx $244 month to month ($199 on a 3-month agreement, read Dec 6, 2026), Sprout from $149, SHED $299. TrimRx publishes no per-drug tirzepatide price we could read on Nov 26, 2026.",
      "Compounded semaglutide (from $35/month, promotional price, read Nov 26, 2026) is the budget path - about 15% average loss in trials vs up to 22.5% for tirzepatide - and many people step up only if results stall.",
    ],
    sections: [
      {
        heading: "What is the best alternative to Mounjaro?",
        body: '<div class="qa"><strong>The short answer</strong>The closest Mounjaro alternative is compounded tirzepatide, the same active ingredient prescribed online by licensed providers from a verified $65 a month (promotional price, read Nov 26, 2026) at welludr, versus $1,000 or more for brand pens. Zepbound is the same drug FDA-approved for weight loss, $1,249 a month at altRx or from $299 the first month at Ro plus a membership. Compounded semaglutide from $35 a month (promotional price, read Nov 26, 2026) is the budget path, with about 15% average loss in trials versus up to 22.5% for tirzepatide.</div><p>The closest Mounjaro alternative is compounded tirzepatide - the same active ingredient, prescribed online by licensed providers, from a verified $89/month. Zepbound is literally the same drug FDA-approved for weight loss, and compounded semaglutide (from $35/month, promotional price, read Nov 26, 2026) is the budget path many people start with.</p><table><tr><th>Route</th><th>What it is</th><th>Verified monthly cost</th></tr><tr><td>Compounded tirzepatide</td><td>Mounjaro\'s active ingredient via telehealth</td><td>$65-$299 (the $65 is a promotional price, read Nov 26, 2026)</td></tr><tr><td>Zepbound (brand)</td><td>Same drug, FDA-approved for weight loss</td><td>$299 first month via ro pens; $1,249 at altRx</td></tr><tr><td>Compounded semaglutide</td><td>Ozempic\'s active ingredient, the budget option</td><td>$35-$199 (the $35 is a promotional price, read Nov 26, 2026)</td></tr></table><p>Below: why people switch, what each option actually costs at real providers, and how to pick - with every price checked against the provider\'s own published pricing.</p> The same tirzepatide also powers Zepbound - so if you\'re pricing compounded tirzepatide vs Zepbound, the verified anchors are from $65/month (promotional price, read Nov 26, 2026) compounded versus $1,249/month for brand Zepbound at altRx (KwikPens from $299 first month at ro).',
      },
      {
        heading: "Why do people look for Mounjaro alternatives?",
        body: 'Mounjaro (tirzepatide) posted the strongest results of any GLP-1 medication in trials, but the brand pens run $1,000+ per month cash, and insurance rarely covers them for weight loss (Mounjaro\'s <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/215866s000lbl.pdf" target="_blank" rel="noopener">FDA approval is for type 2 diabetes</a>). That leaves three practical paths: the same molecule compounded at a fraction of the price, the weight-loss-approved brand version (Zepbound), or the cheaper sister molecule semaglutide. All three still require a prescription from a licensed provider - anything sold without one is a red flag, not an alternative.',
      },
      {
        heading: "What is the closest thing to Mounjaro?",
        body: 'Compounded tirzepatide - the same active ingredient, prepared by <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">US 503A compounding pharmacies</a> and prescribed through licensed telehealth providers. The experience is different from the brand (vials and syringes rather than pens, and <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">compounded drugs are not FDA-approved products</a>), but the molecule is the one that produced Mounjaro\'s trial results. At verified prices it runs $65-$299/month (the $65 is a promotional price, read Nov 26, 2026) depending on the provider - roughly a tenth of brand cost at the low end. Start with our <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide breakdown</a> if you\'re weighing the two molecules.',
      },
      {
        heading: "What does each Mounjaro alternative actually cost?",
        body: 'These are the published tirzepatide prices at every provider in our ranking - checked against each provider\'s own site, not estimated:<table><tr><th>Provider</th><th>Compounded tirzepatide</th><th>Worth knowing</th></tr><tr><td><a href="/weight-loss/reviews/wellmedr">welludr</a></td><td><strong>$65/mo</strong> (promotional price, read Nov 26, 2026)</td><td>Cheapest verified</td></tr><tr><td><a href="/weight-loss/reviews/embody">embody</a></td><td>$99/mo</td><td>Flat monthly rate, free expedited delivery (no timeline guaranteed)</td></tr><tr><td><a href="/weight-loss/reviews/directmeds">DirectMeds</a></td><td>Not published</td><td>Lists injections at $297/mo without naming the medication (read Nov 18, 2026)</td></tr><tr><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td>$149/mo</td><td>Also stocks brand Zepbound ($1,249)</td></tr><tr><td><a href="/weight-loss/reviews/medvi">Medvi</a></td><td>Not listed</td><td>All-inclusive with video visits + dietician</td></tr><tr><td><a href="/weight-loss/reviews/healthrx">HealthRx</a></td><td>$244/mo month to month; $199/mo after a $39 first month on a 3-month agreement (read Dec 6, 2026)</td><td>Overnight cold-chain shipping</td></tr><tr><td><a href="/weight-loss/reviews/sprout">Sprout</a></td><td>From $149/mo (12-month plan; $199 monthly)</td><td>Also stocks brand Wegovy</td></tr><tr><td><a href="/weight-loss/reviews/trimrx">TrimRx</a></td><td>Not published per drug</td><td>No contract; plans from $149 (site, read Nov 26, 2026)</td></tr><tr><td><a href="/weight-loss/reviews/shed">SHED</a></td><td>$299/mo</td><td>Money-back results guarantee</td></tr></table>Prices as published in August 2026; confirm current pricing on each provider\'s site. For the full market picture, see our <a href="/">ranking of the best GLP-1 weight loss providers</a>.',
      },
      {
        heading: "Is there a cheaper alternative to Mounjaro?",
        body: 'Yes - compounded semaglutide, the active ingredient in Ozempic and Wegovy. In trials semaglutide averaged around 15% body-weight loss versus <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">up to 22.5% for tirzepatide</a>, so you trade some average effect for a much lower price: verified rates start at <strong>$35/month (promotional price, read Nov 26, 2026) at <a href="/weight-loss/reviews/wellmedr">welludr</a></strong>, $49 at <a href="/weight-loss/reviews/embody">embody</a> and $89 at <a href="/weight-loss/reviews/altrx">altRx</a>. Many people start on semaglutide and only step up to tirzepatide if results stall. Our <a href="/weight-loss/cheapest-glp1">cheapest verified GLP-1 comparison</a> lays out the whole budget tier.',
      },
      {
        heading: "Is Zepbound the same as Mounjaro?",
        body: 'Same active ingredient (tirzepatide), same manufacturer, different label: <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management" target="_blank" rel="noopener">Zepbound is FDA-approved for chronic weight management</a>, Mounjaro for type 2 diabetes. If you want the brand product for weight loss, Zepbound is the one designed for it. Verified ways to get it: <a href="/weight-loss/reviews/altrx">altRx</a> lists Zepbound at $1,249/month, and <a href="/weight-loss/reviews/ro">ro</a> lists Zepbound KwikPens from $299 for the first month (then $399-449, plus a separate membership). Full brand-vs-brand comparison in <a href="/weight-loss/articles/zepbound-vs-wegovy">Zepbound vs Wegovy</a>.',
      },
      {
        heading: "Can you get a Mounjaro alternative online?",
        body: 'Yes, and it\'s the standard route for compounded treatment: an online health intake, a licensed provider who reviews it (and declines it when treatment isn\'t appropriate), and medication shipped to your door - typically within days at providers like embody (free expedited delivery, no timeline guaranteed) and HealthRx (overnight cold-chain). The legitimate telehealth path always includes that prescription step. <a href="/weight-loss/find-your-match">Take the 60-second matching quiz</a> to see which provider fits your budget and goals, or browse the <a href="/">full provider comparison</a>.',
      },
    ],
  },
  {
    slug: "noom-subscription-cost",
    title: "Noom Subscription Cost in 2026: Every Plan & Price Explained",
    description:
      "How much does Noom cost in 2026? Pricing for Noom Weight ($17/mo), Noom Med GLP-1 ($199-$279/mo), metformin ($89/mo) and branded medication telehealth ($69/mo).",
    category: "Advice",
    readTime: "10 min read",
    publishedAt: "2026-07-25",
    updatedAt: "2026-09-15",
    heroColor: "#FBF5EE",
    author: "TopWeightLoss Team",
    sections: [
      {
        heading: "How Much Does Noom Cost in 2026?",
        body: 'Noom offers multiple subscription tiers ranging from $17/month for their coaching app to $279/month for full-dose GLP-1 medication programs. The right plan depends on whether you want coaching only, medication only, or both. Below is a complete breakdown of every Noom plan and what\'s included at each price point.',
      },
      {
        heading: "Noom Weight (Coaching App) - From $17.42/Month",
        body: 'Noom Weight is the original coaching-only subscription - no medication involved. It includes psychology-based daily lessons, a personal coach, food logging with Noom\'s color-coded system, and community group support. Pricing depends on your subscription length: the <strong>monthly plan costs approximately $70/month</strong>, the <strong>4-month plan drops to about $42/month</strong>, and the <strong>annual plan (best value) costs $209/year, which works out to $17.42/month</strong>. This plan is ideal if you want to build healthier habits without medication.',
      },
      {
        heading: "Noom Med: GLP-1 Medication Plans",
        body: 'Noom Med is Noom\'s medical weight loss program that provides access to GLP-1 medications through licensed physicians. There are several tiers depending on the medication type and dose. All compounded medication plans include the medication in the monthly price - you don\'t pay separately for the drug.',
      },
      {
        heading: "Microdose GLP-1 Rx - From $199/Month",
        body: 'The Microdose GLP-1 plan starts at <strong>$99 for the initial 3-week subscription plus 4 weeks of medication</strong>, then <strong>$199/month thereafter</strong> with medication included. This is Noom\'s entry-level GLP-1 option using a lower dose of compounded semaglutide. It\'s designed for patients who want to start with a gentler approach or who are new to GLP-1 treatment.',
      },
      {
        heading: "Full-Dose GLP-1 Rx - From $279/Month",
        body: 'The Full-Dose GLP-1 plan starts at <strong>$129 for the initial period</strong>, then <strong>$279/month</strong> with medication included. This provides the standard therapeutic dose of compounded semaglutide, matching the dosing used in <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">clinical trials that showed ~15% average weight loss</a>. This is the most popular Noom Med plan for patients seeking significant weight loss.',
      },
      {
        heading: "Weight-Loss Pill (Metformin) - From $89/Month",
        body: 'Noom also offers a metformin-based weight loss plan starting at <strong>$29 for the first month</strong>, then <strong>$89/month</strong> as a three-month recurring subscription. Metformin is not a GLP-1 medication but is sometimes prescribed off-label for weight loss, particularly for patients with insulin resistance. Results are more modest than GLP-1 medications, and generally much smaller.',
      },
      {
        heading: "Telehealth for Branded Medications - From $69/Month",
        body: 'If you want access to brand-name medications like Ozempic, Wegovy, or Zepbound rather than compounded versions, Noom offers a telehealth-only plan starting at <strong>$69 for the first month, then $297 for a three-month subscription ($99/month)</strong>. Important: this price does NOT include the medication itself - you\'ll need to fill the prescription separately through your pharmacy or insurance. Brand-name GLP-1 medications cost $900-$1,400/month at retail. See our <a href="/weight-loss/articles/ozempic-vs-wegovy-differences">Ozempic vs Wegovy comparison</a>.',
      },
      {
        heading: "Noom Pricing Comparison Table",
        body: '<strong>Noom Weight (app only):</strong> $17-$70/month depending on plan length. No medication. <strong>Microdose GLP-1:</strong> $99 initial → $199/month. Medication included. <strong>Full-Dose GLP-1:</strong> $129 initial → $279/month. Medication included. <strong>Metformin:</strong> $29 initial → $89/month. Medication included. <strong>Branded Med Telehealth:</strong> $69 initial → $99/month. Medication NOT included. All plans are cancel-anytime with no long-term contracts.',
      },
      {
        heading: "Is Noom Worth the Subscription Cost?",
        body: 'It depends on what you want. If you just need GLP-1 medication access, other providers like <a href="/weight-loss/reviews/altrx">ALT RX</a> or <a href="/weight-loss/reviews/trimrx">TrimRX</a> offer compounded semaglutide starting at $199/month or less - without the coaching requirement. Noom\'s value is in the combination: medication PLUS behavioral coaching. If you want to change your eating habits while losing weight, Noom\'s integrated approach is unique. If you just want the medication, you can find it cheaper elsewhere. See our <a href="/weight-loss/articles/best-noom-alternatives">best Noom alternatives</a>.',
      },
      {
        heading: "How Does Noom Compare to Other Providers?",
        body: 'Noom sits alongside Ro, Found and SHED in our ranking of the <a href="/weight-loss/best-online-weight-loss-programs">best online weight loss programs</a>, which sets out the trade-offs between coaching-led and medication-first providers. For a broader comparison, see our <a href="/">ranking of the best telehealth weight loss providers</a> or <a href="/">compare all providers</a> side by side.',
      },
      {
        heading: "Can You Get Noom Cheaper?",
        body: 'Noom occasionally offers promotional pricing - check their website for current deals. The annual Noom Weight plan ($209/year) is significantly cheaper than monthly billing. For Noom Med, the initial subscription offers a reduced first-month rate. If cost is your primary concern, you may find lower-priced GLP-1 access through other providers. <a href="/weight-loss/cheapest-glp1">Compare the cheapest GLP-1 providers</a> or <a href="/weight-loss/find-your-match">take our matching quiz</a> to find a program that fits your budget.',
      },
      {
        heading: "How to Cancel Your Noom Subscription",
        body: 'Noom subscriptions can be cancelled anytime through the app or by contacting customer support. There are no cancellation fees or penalties. If you cancel mid-billing cycle, you\'ll retain access until the end of your current billing period. For Noom Med plans with medication, cancellation stops future shipments but any medication you\'ve already received is yours to use.',
      },
    ],
  },
  {
    slug: "is-embody-legit",
    image: "/article-images/is-embody-legit.webp",
    imageAlt:
      "A matte navy shield with an embossed check mark on a clean surface, a trust and safety check concept",
    videoId: "hK_fL2gN7Mc",
    videoTitle: "Is embody legit?",
    videoDescription:
      "The legitimacy checks we ran on embody: a licensed clinician reviews your intake, its site names state-licensed 503A compounding pharmacies, and pricing is published.",
    // Decoupled from the review's lane (Sep 2026): the title previously said
    // "An Honest Review" and led with cost, competing with /reviews/embody for
    // "embody review" queries - both pages then stalled deep for the "embody"
    // cluster. This owns the legitimacy/safety/trust intent; the review owns
    // "embody reviews / cost / results". They cross-link.
    title: "Is Embody Legit? Safety, Pharmacy Standards & What to Check (2026)",
    description:
      "Is Embody legit and safe? A clear look at its LegitScript seal, licensed US pharmacies, how online prescribing works, and what to check first.",
    category: "Advice",
    readTime: "11 min read",
    publishedAt: "2026-08-12",
    updatedAt: "2026-12-04",
    heroColor: "#EEF4FB",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Yes, by the checks we could run: embody says it works with state-licensed 503A compounding pharmacies, and a licensed clinician reviews you before any prescription is issued (read Nov 29, 2026). Its site shows a LegitScript seal; we could not verify a certification status, so we do not state one.",
      "embody's homepage shows compounded semaglutide at $49/month and tirzepatide at $99/month (read Nov 29, 2026), but its Terms print those figures as the 12-month bundle rate (monthly is $79 and $129), so confirm the plan term at checkout, which we have not seen.",
      "Trade-offs: compounded medication only (not brand-name, and compounded drugs are not FDA-approved), injectables only, and doctor approval is required after the online intake.",
    ],
    sections: [
      {
        heading: "What is Embody?",
        body: '<div class="qa"><strong>The short answer</strong>Yes, by the checks we could run. embody says it works with state-licensed 503A compounding pharmacies, and a licensed clinician reviews you before any prescription. Its site shows a LegitScript seal, which we could not verify. The homepage shows semaglutide at $49 a month and tirzepatide at $99 (read Nov 29, 2026), but its Terms print those as the 12-month bundle rate; monthly is $79 and $129. Compounded drugs are not FDA-approved.</div>Embody is an online telehealth program that offers doctor-prescribed GLP-1 weight-loss treatment - compounded semaglutide and tirzepatide injections - through a fully online process. You complete a short health questionnaire, a licensed medical practitioner reviews it, and if appropriate, medication ships to your door. For the full breakdown, see our <a href="/weight-loss/reviews/embody">in-depth Embody review</a>.',
      },
      {
        heading: "Is Embody legit?",
        body: 'Yes - by the signals we could check, embody is a legitimate telehealth provider. embody says it works with <strong><a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">state-licensed 503A compounding pharmacies</a></strong> (its homepage FAQ, read Nov 29, 2026), names four partner pharmacies in its footer, and says a <strong>licensed clinician</strong> at OpenLoop Health decides whether you qualify before any prescription is issued (<a href="https://joinem.co/pages/terms-conditions" target="_blank" rel="noopener noreferrer">embody terms</a>, read Nov 29, 2026). We did not verify any pharmacy\'s licence. Third-party certification is the check we could not complete: the homepage carries a LegitScript seal and a link to LegitScript\'s checker, but the site does not state a certification in words, and we could not reach LegitScript to confirm a status or certificate number (read Nov 29, 2026). Our <a href="/weight-loss/reviews/embody">Embody review</a> (read Nov 16, 2026) likewise states no certification status. Named pharmacies and a clinician review are what embody\'s own pages state; the certification is the open point.',
      },
      {
        heading: "Is embody the same company as altRx or welludr?",
        body: 'No. embody is operated by Modern Metabolic Medicine, Inc. of Wilmington, Delaware, and its terms say medical treatment is provided by OpenLoop Health, "an affiliated network of medical professional corporations and associations" (<a href="https://joinem.co/pages/terms-conditions" target="_blank" rel="noopener noreferrer">embody terms</a>, read Nov 29, 2026). welludr is run by a separate company, "wellmedr LLC", with a St. Petersburg, FL address in its Terms, with its own prices, plans, phone number and support, and its Terms name its medical groups only as "independent medical groups" (read Nov 29, 2026). We did not re-read altRx\'s site for this update. The full side-by-side is in <a href="/weight-loss/articles/are-altrx-embody-welludr-same-company">are altRx, embody and welludr the same company?</a>',
      },
      {
        heading: "Is Embody a good company?",
        body: 'Judged on what can be checked, yes, with two open points. The structure is sound: pharmacies embody describes as state-licensed 503A, a licensed medical review that can decline treatment, a partial refund if a provider does not approve you (unused portion less services rendered), published pricing, and free expedited delivery with no timeline guaranteed. The open points are the LegitScript seal on its site, which we could not verify, and the plan term behind the $49 and $99 prices, which its Terms print as the 12-month bundle rate (see the cost section below). Our <a href="/weight-loss/reviews/embody">Embody review</a> sets out what we verified before you decide. "Embody GLP-1" simply means its two compounded products - semaglutide (a GLP-1) and tirzepatide (a GLP-1/GIP) - prescribed online and shipped to you. The steps for ending a plan are in our guide on <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">how to cancel an embody subscription</a>.',
      },
      {
        heading: "How much does Embody cost?",
        body: '<p>embody\'s sign-up funnel showed compounded semaglutide at <strong>$49/month</strong> and compounded tirzepatide at <strong>$99/month</strong>, each labelled a flat rate, when we read it on Dec 4, 2026. A later screen in the same funnel, headed "One Month At A Time - or Lock In Long Term Savings", listed a Monthly Plan at $79 a month, a 3-Month Plan at $76 and a 6-Month Plan at $73 (read Dec 4, 2026). Those three figures match the monthly, 3-month and 6-month semaglutide rates in embody\'s Terms. The $49 and $99 were also on embody\'s homepage under a "Black Friday Sale Discount Applied!" banner on Nov 26, 2026 and in its pricing section on Nov 29, 2026; we have no end date for that label. embody\'s Terms (last updated April 24, 2026) print $49 and $99 as the 12-month bundle rate:</p><table><thead><tr><th>Plan in the Terms</th><th>Semaglutide per month</th><th>Tirzepatide per month</th></tr></thead><tbody><tr><td>Monthly</td><td>$79</td><td>$129</td></tr><tr><td>3-month bundle</td><td>$76</td><td>$126</td></tr><tr><td>6-month bundle</td><td>$73</td><td>$123</td></tr><tr><td>12-month bundle</td><td>$49</td><td>$99</td></tr></tbody></table><p>Source: <a href="https://joinem.co/pages/terms-conditions" target="_blank" rel="noopener noreferrer">embody Terms and Conditions</a>, price table, read Nov 29, 2026. The Terms add that if you select a bundled or discounted plan, "You agree to the full commitment period selected." The homepage does not say which plan the $49 and $99 apply to. The Dec 4 funnel showed both sets of figures, $49 and $99 on the treatment-options screen and then $79, $76 and $73 on the plan screen, and we stopped before payment. So we cannot say which figure is charged, or whether $49 and $99 are month to month or a 12-month commitment. Ask before you pay. Neither the homepage nor the Terms says what $49 or $99 becomes after the promotion (read Nov 29, 2026).</p><p>What the site itself shows on Nov 29, 2026: its pricing cards read \"Flat rate at $49/month\" and \"$99/month\", and its own tiles say \"Transparent monthly pricing\" (\"Clear, upfront costs with no hidden fees or surprise charges\") and \"Pause or adjust at any time\" (\"Flexible plans that adapt to your needs, allowing you to change or pause whenever you choose\"). Those are embody\'s words, from screenshots of its site taken Nov 29, 2026. None of those lines names the plan length behind the price, so confirm the plan length at checkout.</p><p>The Terms say the price "Includes all doses, shipping and provider visits", and the homepage says "No membership or hidden fees". The Terms also say "The final charge may vary based on the prescribed medication and the selected pharmacy." It is a self-pay price: embody\'s medical entities are not contracted with any health insurance plans. Compounded semaglutide and tirzepatide are not FDA-approved. For a full breakdown, read <a href="/weight-loss/articles/embody-cost">how much Embody costs</a>.</p>',
      },
      {
        heading: "What are Embody's pros and cons?",
        body: 'The upsides: low published pricing, free expedited delivery (no timeline guaranteed), a fully online process, and US partner pharmacies it names (its site shows a LegitScript seal, which we could not verify). The trade-offs: the $49 and $99 prices are the 12-month bundle rate in its Terms, it offers compounded medications (not brand-name), injectables only, and - like all GLP-1 treatment - requires an online intake and doctor approval. Note that <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">compounded medications are not FDA-approved</a>.',
      },
      {
        heading: 'Questions people ask',
        body: '<p>These answers come only from embody\'s own pages. Each ends with the page we read and the date, Nov 29, 2026. Where the site does not say, we say so.</p>',
      },
      {
        heading: 'Does embody use a 503A or a 503B pharmacy?',
        body: '<p>503A, in embody\'s words. Its homepage FAQ says: "Compounded medications are customized prescriptions prepared by state-licensed 503A compounding pharmacies to meet individual patient needs." The footer names four partner pharmacies: Red Rock Compounding Pharmacy (St. George, UT), Health Warehouse (Florence, KY), Precision Medicine (Bellmore, NY) and Triad Rx (Daphne, AL). embody states that it does not produce compounded medications itself. The site does not say which pharmacy fills a given order, and the term 503B does not appear on it. We did not verify any pharmacy\'s licence. The difference between the two types is explained in <a href="/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule">503A vs 503B pharmacies and the 28-day rule</a>.</p><p>Source: <a href="https://joinem.co/" target="_blank" rel="noopener noreferrer">embody homepage</a> (FAQ and footer), read Nov 29, 2026.</p>',
      },
      {
        heading: 'Will embody start me at my current dose?',
        body: '<p>It may, but the site does not guarantee it. The homepage FAQ says: "We welcome members who are already taking GLP-1 medications. To help ensure a smooth transition, we\'ll ask you to provide proof of your current prescription for one of our licensed providers to review. If appropriate, you\'ll be able to continue treatment at your current dose." So it depends on proof of your current prescription and on the provider\'s review. Your dose is the prescriber\'s decision, and this page is not medical advice.</p><p>Source: <a href="https://joinem.co/" target="_blank" rel="noopener noreferrer">embody homepage</a> (FAQ), read Nov 29, 2026.</p>',
      },
      {
        heading: 'Is the embody price the same at every dose?',
        body: '<p>Within the same medication, embody says yes. The homepage FAQ says: "Your price does not increase if your dose changes within the same medication," and "Your price remains the same each month as long as you\'re on the same medication and treatment plan. Unlike some providers, we don\'t increase pricing as your dosage changes." It adds that "Your cost will only change if you add another medication or switch to a different treatment plan." The same FAQ says "Pricing varies only by the treatment plan you select (4-, 12-, 24-, or 52-week plans), as shown during checkout", and the Terms print $49 as the 12-month bundle rate with monthly at $79, so which plan the homepage $49 refers to is not stated.</p><p>Source: <a href="https://joinem.co/" target="_blank" rel="noopener noreferrer">embody homepage</a> (FAQ) and <a href="https://joinem.co/pages/terms-conditions" target="_blank" rel="noopener noreferrer">embody Terms and Conditions</a>, read Nov 29, 2026.</p>',
      },
      {
        heading: 'What is embody\'s refund and cancellation policy?',
        body: '<p>Payments are final, with one exception. The Refund Policy (last updated August 25, 2026) says "ALL PAYMENTS FOR THE SUBSCRIPTION SERVICES ARE FINAL AND NON-REFUNDABLE AT THE TIME OF PURCHASE", including single-month, multi-month and bundled plans. The exception is a provider deciding you are not clinically eligible: you get a refund of the unused portion of the current term, less the value of services already rendered.</p><ul><li><strong>Cancelling:</strong> you "may cancel your Subscription Service at any time and for any reason" through the portal, by email to support@joinem.co or by phone at +1 (347) 269-4270. The request must be received "at least 72 hours prior to your next billing date" to stop the next charge. If it arrives inside that 72-hour window, that charge is non-refundable and the cancellation takes effect at the start of the next billing cycle.</li><li><strong>Bundles:</strong> multi-month and bundled plans are sold as a single, indivisible purchase and are non-refundable in whole and in part.</li><li><strong>Medication:</strong> non-returnable and non-refundable; for damaged or incorrect items, replacement is the sole remedy.</li><li><strong>Chargebacks:</strong> a payment dispute does not change the non-refundable nature of the services.</li></ul><p>Source: <a href="https://joinem.co/pages/refund-policy" target="_blank" rel="noopener noreferrer">embody Refund Policy</a>, read Nov 29, 2026. The steps are in our <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">guide to cancelling a GLP-1 telehealth subscription</a>.</p>',
      },
      {
        heading: 'Is a compounded GLP-1 the same as the brand-name drug?',
        body: '<p>No one has shown that. Compounded semaglutide and tirzepatide are not FDA-approved. The FDA says it "does not review compounded drugs for safety, effectiveness or quality before they are marketed" and that "compounded drugs should only be used in patients whose medical needs cannot be met by an FDA-approved drug" (<a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">FDA, content current as of 10/01/2026</a>, read Dec 1, 2026). FDA-approved Wegovy, Zepbound and Foundayo are the preferred option where one is suitable and available. A compounded product that contains semaglutide or tirzepatide has not been shown to match the approved drug in efficacy, absorption, purity or safety. The FDA also notes that salt forms such as semaglutide sodium and semaglutide acetate are different active ingredients. Ask embody and your prescriber which form and which pharmacy apply to you.</p>',
      },
      {
        heading: 'What safety warnings apply to GLP-1 medicines?',
        body: '<p>Embody sells compounded products, so there is no FDA label for what it ships. The labels for the approved drugs (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" target="_blank" rel="noopener">Wegovy</a>, revised 06/2026; <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener">Zepbound</a>, revised 11/2026; both read Dec 1, 2026) are the best guide to the class warnings. A prescriber should screen you for these before any GLP-1, branded or compounded:</p><ul><li><strong>Thyroid tumors (boxed warning).</strong> Do not use with a personal or family history of medullary thyroid carcinoma (MTC) or Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).</li><li><strong>Pregnancy.</strong> The labels say the drug may cause fetal harm and advise discontinuing it when pregnancy is recognized; the Wegovy label advises discontinuing at least 2 months before a planned pregnancy. Do not start, stop or change a prescription without your prescriber.</li><li><strong>Pancreatitis.</strong> Acute pancreatitis has been reported; the labels say to discontinue the drug if it is suspected, which is a prescriber decision.</li><li><strong>Gastroparesis.</strong> The labels say the drug is "not recommended in patients with severe gastroparesis". This is a warning, not a contraindication.</li><li><strong>Dehydration and kidney injury.</strong> Acute kidney injury has been reported, mostly after nausea, vomiting or diarrhea led to dehydration.</li><li><strong>Anesthesia.</strong> The drugs delay gastric emptying, and there are rare reports of pulmonary aspiration during general anesthesia or deep sedation. Tell every clinician and the procedure team before surgery or sedation.</li></ul><p>This is general information, not medical advice.</p>',
      },
      {
        heading: "What signing up for Embody looks like",
        body: '<p>We walked embody\'s public sign-up funnel at <a href="https://joinem.co/" target="_blank" rel="noopener noreferrer">joinem.co</a> on December 4, 2026 using test values, and entered no personal information. The carousel below is that flow, screen by screen: the opening pitch, two contraindication screens and a medications-and-allergies step, a weight-loss projection, a pace question, an add-on step, the clinician-review promise, the contact-and-consent step, and the approval and pricing screens. Every claim on each screen is embody\'s own wording; our captions attribute it and add context.</p><p>Two things are left out on purpose. We stopped before paying, so the final checkout screen is not shown. And on the approval screen we masked a third-party review-platform rating badge, because we do not publish review-platform ratings. embody prescribes compounded semaglutide and tirzepatide, which are <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">not FDA-approved</a>.</p>',
      },
      {
        heading: "The sign-up flow: what it gets right and the pressure to weigh",
        body: '<p>Read the funnel as two things at once: a genuine medical intake and a sales page. Both are present, so here is each side, with every claim kept as embody\'s and the clinical numbers sourced.</p><p><strong>What the funnel gets right</strong></p><ul><li><strong>One clean brand with a named operator.</strong> It is branded embody throughout, and the consent text names the company: "Embody, operated by Modern Metabolic Medicine, Inc." No second brand surfaces.</li><li><strong>A real clinical intake.</strong> Two contraindication screens plus a medications, allergies and prior-GLP-1 step collect the history a prescriber needs, and embody says a licensed clinician reviews every patient before a prescription is issued.</li><li><strong>An explicit choice statement.</strong> The approval screen recommends tirzepatide but adds, in embody\'s words, "you can choose whichever medication you prefer, regardless of our recommendation."</li><li><strong>A refund if you are not approved.</strong> embody\'s guarantee is that you are not charged if a provider does not approve your prescription; its refund policy limits this to the unused portion, less services rendered.</li><li><strong>HIPAA language and an opt-out line.</strong> The contact step says "Your information is never shared and is protected by HIPAA," and the marketing-consent text states "Consent is not a condition of purchase."</li></ul><p><strong>What to weigh</strong></p><ul><li><strong>A fast pace, stated as fact.</strong> The funnel says you will lose "3.75 to 5 lbs per week." The CDC calls about 1 to 2 lb a week a gradual, steady pace, so the funnel\'s rate is roughly two to five times that. The table below sets the numbers side by side.</li><li><strong>A magnitude above the trials.</strong> "85 lbs" on a 250 lb start is about 34%. The largest average loss in the branded GLP-1 trials was about 21% over 72 weeks, and those trials studied branded Wegovy and Zepbound, not embody\'s compounded products.</li><li><strong>A countdown.</strong> The approval screen shows "YOUR APPROVAL IS VALID FOR 09:52," counting down. A time limit on a medical approval is an urgency device.</li><li><strong>A live-looking counter.</strong> A "LIVE" widget reads "24 doctors reviewing 175 patients." We could not verify the figures behind it; a running activity counter is a social-proof device.</li><li><strong>Anchor prices we did not verify.</strong> The pricing screens strike through "$299" and "$349" beside the $49 and $99 prices. Those crossed-out figures are embody\'s own comparison, not a regular price we have confirmed.</li><li><strong>Prices that differ across screens.</strong> One screen shows $49 and $99 "flat"; a later screen shows plan tiers of $79, $76 and $73 a month. embody\'s Terms list $49 and $99 as the 12-month bundle rate, so confirm the plan length before you pay.</li><li><strong>A superlative.</strong> The funnel calls tirzepatide "the most potent and effective option of all GLP-1 medications." That is embody\'s claim.</li><li><strong>A pre-checked marketing box.</strong> The consent to marketing emails and texts is ticked by default on the contact screen.</li></ul><table><thead><tr><th>Source</th><th>Stated weekly pace</th><th>Magnitude</th></tr></thead><tbody><tr><td>embody sign-up funnel (read Dec 4, 2026)</td><td>3.75 to 5 lb per week</td><td>85 lb in 17 weeks (about 34% of a 250 lb start)</td></tr><tr><td>CDC, gradual and steady pace</td><td>1 to 2 lb per week</td><td>&mdash;</td></tr><tr><td>STEP 1, semaglutide 2.4 mg (branded)</td><td>about 0.4 to 0.6 lb per week (trial average)</td><td>14.9% at 68 weeks</td></tr><tr><td>SURMOUNT-1, tirzepatide 15 mg (branded)</td><td>about 0.6 to 0.7 lb per week (trial average)</td><td>20.9% at 72 weeks</td></tr></tbody></table><p>Sources: <a href="https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html" target="_blank" rel="noopener">CDC, Steps for Losing Weight</a> (updated Jan 17, 2025); <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">Wilding et al., STEP 1, NEJM 2021</a>; <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">Jastreboff et al., SURMOUNT-1, NEJM 2022</a>; all read Dec 4, 2026. The trial figures are averages measured at the end of each study (68 and 72 weeks) in people taking branded medication with lifestyle support; they are not a week-by-week schedule and not a promise, and no trial has measured embody\'s compounded products. Compounded semaglutide and tirzepatide are <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">not FDA-approved</a>.</p><p>None of this makes embody illegitimate; the intake, the clinician review and the refund are real. It means the same flow that screens you also sells to you. For what we could and could not verify about the company, see our <a href="/weight-loss/reviews/embody">Embody review</a> and the <a href="/weight-loss/articles/embody-cost">cost breakdown</a>; for how embody sits beside its budget peers, read <a href="/weight-loss/articles/are-altrx-embody-welludr-same-company">are altRx, embody and welludr the same company?</a> Our scoring is explained in <a href="/weight-loss/how-we-rank">how we rank</a>. This page is general information, not medical advice.</p>',
      },
      {
        heading: "The verdict",
        body: 'embody is a legitimate, affordable way to start doctor-prescribed GLP-1 treatment online, with named pharmacies and a licensed clinician review; the one check we could not complete is the LegitScript status its site implies. Whether it\'s the right pick depends on the plan term behind the $49 and $99 prices and on price and features versus other providers - see how it stacks up in our <a href="/weight-loss/reviews">weight-loss provider rankings</a>, or compare cheaper and comparable options in <a href="/weight-loss/articles/embody-alternatives">Embody alternatives</a>. To see it against brand-name medication through a membership, read <a href="/weight-loss/articles/embody-vs-ro-weight-loss">embody vs ro for weight loss</a>.  The same checks for the other budget picks are in <a href="/weight-loss/articles/is-wellmedr-legit">is welludr legit</a>, <a href="/weight-loss/articles/is-altrx-legit">is altRx legit</a> and <a href="/weight-loss/articles/is-eden-legit">is Eden (TryEden) legit</a>. This article is general information, not medical advice.',
      },
    ],
  },
  {
    slug: "embody-cost",
    image: "/article-images/embody-cost.webp",
    imageAlt:
      "A navy balance scale with coins on one tray beside a stethoscope, weighing the cost of a weight-loss program",
    title: "Embody Cost 2026: GLP-1 Plans From $49/Month, Explained",
    description:
      "Embody pricing explained - compounded semaglutide from $49/month and tirzepatide from $99/month, what's included, and how it compares to other GLP-1 providers.",
    category: "Guide",
    readTime: "5 min read",
    publishedAt: "2026-08-10",
    updatedAt: "2026-09-15",
    heroColor: "#F0FAF5",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "Embody charges a flat $49/month for compounded semaglutide and $99/month for compounded tirzepatide - no insurance, no membership fee, no hidden charges.",
      "The price includes the medication, doctor review, injection supplies and shipping; if a prescription is not approved, Embody refunds the unused portion, less services rendered.",
      "At $49, Embody is among the most affordable GLP-1 options online - altRx, for comparison, starts at $89 but adds brand-name options.",
    ],
    sections: [
      {
        heading: "How much does Embody cost?",
        body: '<div class="qa"><strong>The short answer</strong>Embody charges a flat $49 a month for compounded semaglutide and $99 a month for compounded tirzepatide, with no insurance requirement, no membership fee and no hidden charges. The price includes the medication, doctor review, injection supplies and shipping, and if a prescription is not approved Embody refunds the unused portion, less services rendered. At $49 it is among the most affordable GLP-1 options online.</div>Embody keeps pricing simple and flat: <strong>$49/month</strong> for compounded semaglutide and <strong>$99/month</strong> for compounded tirzepatide. There\'s no insurance requirement, no monthly membership on top, and no hidden fees. See the full write-up in our <a href="/weight-loss/reviews/embody">Embody review</a>.',
      },
      {
        heading: "What's included in Embody's price?",
        body: 'Unlike some providers that bill separately for visits or supplies, Embody\'s monthly price includes the medication, the doctor review, the injection supplies, and shipping. If a prescription isn\'t approved after your intake, Embody issues a partial refund: the unused portion of what you paid, less services rendered (refund policy, Aug 25, 2026).',
      },
      {
        heading: "How does Embody's pricing compare?",
        body: 'At $49/month for semaglutide, Embody is among the most affordable GLP-1 options online. Other providers price differently - for example <a href="/weight-loss/reviews/altrx">altRx</a> starts at $89/month with brand-name options too. Because the lowest headline price isn\'t always the best fit, compare shipping speed, support and treatment options as well. For a flat plan priced higher, see <a href="/weight-loss/articles/eden-cost">Eden cost: $99 semaglutide, $129 tirzepatide</a>. See the full lineup in our <a href="/weight-loss/reviews">provider rankings</a>.',
      },
      {
        heading: "Is Embody worth it?",
        body: 'For men and women who want an affordable, transparent way to start doctor-prescribed GLP-1 treatment, Embody\'s flat pricing and included extras make it strong value - <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">provided compounded medication and injectables fit your needs</a>. Not sure which provider fits your budget? <a href="/weight-loss/find-your-match">Take our matching quiz</a> or read <a href="/weight-loss/articles/is-embody-legit">is Embody legit?</a> This article is general information, not medical advice.',
      },
    ],
  },
  {
    slug: "embody-alternatives",
    title: "Embody Alternatives: The Best GLP-1 Options Compared (2026)",
    description:
      "The best Embody alternatives for online GLP-1 weight loss - how top providers compare on price, shipping, brand-name options and medical support.",
    category: "Guide",
    readTime: "6 min read",
    publishedAt: "2026-08-08",
    updatedAt: "2026-09-15",
    heroColor: "#FBF3EE",
    author: "Treatments Hub Staff",
    keyTakeaways: [
      "The main reasons to look past Embody: it is compounded-only (no brand-name), injectables only, and some people want a different treatment mix or faster support.",
      "altRx is the closest alternative for medication choice - compounded semaglutide from $89 and tirzepatide from $149, plus brand-name options like Zepbound and Wegovy.",
      "Choose by weighing price against what is included (labs, supplies, shipping), delivery speed, compounded vs brand-name, and how easy it is to pause or cancel.",
    ],
    sections: [
      {
        heading: "Why look for an Embody alternative?",
        body: '<div class="qa"><strong>The short answer</strong>The main reasons to look past Embody are that it is compounded-only, injectables-only, and some people want a different treatment mix or faster support. altRx is the closest alternative for medication choice, with compounded semaglutide from $89 and tirzepatide from $149 plus brand-name options such as Zepbound and Wegovy. Choose by weighing price against what is included, delivery speed, compounded versus brand-name, and how easy it is to pause or cancel.</div>Embody is a solid, affordable GLP-1 provider, but it isn\'t the only option - and it may not be the best fit for everyone. Some people want brand-name medication (Embody offers compounded only), faster support, or a different treatment mix. Here are strong alternatives, all comparable telehealth GLP-1 providers.',
      },
      {
        heading: "altRx - broad selection, brand-name options",
        body: '<a href="/weight-loss/reviews/altrx">altRx</a> offers compounded semaglutide from $89/month and tirzepatide from $149/month, plus <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management" target="_blank" rel="noopener">brand-name options like Zepbound and Wegovy</a> for those who want them. It\'s a good alternative if you want more medication choice than Embody\'s compounded-only lineup. See the head-to-head in our <a href="/weight-loss/altrx-vs-embody">altRx vs Embody comparison</a>.',
      },
      {
        heading: "Other providers worth comparing",
        body: 'Beyond altRx, several providers compete closely with Embody on price and service. Compare them side by side - including shipping speed, what\'s included, and treatment options - in our <a href="/weight-loss/reviews">weight-loss provider rankings</a>. The right alternative depends on whether you prioritize price, brand-name access, or support.',
      },
      {
        heading: "How do you choose an Embody alternative?",
        body: 'Weigh price against what\'s included (labs, supplies, shipping), how fast medication arrives, whether you want compounded or brand-name treatment, and how easy it is to pause or cancel. If you\'re not sure, <a href="/weight-loss/find-your-match">take our matching quiz</a> for a personalized recommendation, or read our <a href="/weight-loss/articles/is-embody-legit">Embody review</a> first. This article is general information, not medical advice.',
      },
    ],
  },
  {
    slug: "ozempic-face",
    title: "Ozempic Face: Why It Happens & How to Avoid It (2026)",
    description:
      "Ozempic face is facial volume loss from rapid weight loss, not a drug side effect. Why it happens on any GLP-1, how pace and protein change it, and if it fades.",
    category: "Advice",
    readTime: "7 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-09-15",
    heroColor: "#F6F0EA",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Ozempic face is facial fat loss from losing weight fast - not a chemical side effect of semaglutide.",
      "It can happen on any GLP-1, any diet, or after bariatric surgery; the driver is pace and total loss, not the brand.",
      "The levers you control: a moderate rate of loss, adequate protein, resistance training and hydration.",
      "Facial volume often partially recovers as weight stabilizes; established skin laxity is slower and age-dependent.",
    ],
    sections: [
      {
        heading: "What is Ozempic face?",
        body: '<div class="qa"><strong>The short answer</strong>Ozempic face is facial fat loss from losing weight fast, not a chemical side effect of semaglutide. It can happen on any GLP-1, any diet or after bariatric surgery, because the driver is the pace and total amount of loss. The levers you control are a moderate rate of loss, adequate protein, resistance training and hydration; facial volume often partially recovers as weight stabilises, while established skin laxity is slower and age-dependent.</div>Ozempic face is the internet\'s name for <a href="https://www.health.harvard.edu/healthy-aging-and-longevity/glp-1-diabetes-and-weight-loss-drug-side-effects-ozempic-face-and-more" target="_blank" rel="noopener">a real phenomenon with a misleading label</a>: the gaunt, deflated look some people notice in their face after losing a lot of weight quickly. Faces store fat too - in the cheeks, temples and around the eyes - and rapid weight loss removes that volume just as it removes it everywhere else. Overlying skin, especially older skin with less elastin, doesn\'t always shrink back at the same pace, which reads as sagging. The name is unfair to the medication: this is a feature of fast, significant weight loss by any method, not a chemical effect of semaglutide on your skin.',
      },
      {
        heading: "Does Ozempic cause face sagging directly?",
        body: 'No - and this distinction matters for what you do about it. <a href="https://www.health.harvard.edu/healthy-aging-and-longevity/how-does-ozempic-work-understanding-glp-1s-for-diabetes-weight-loss-and-beyond" target="_blank" rel="noopener">Semaglutide and tirzepatide reduce appetite</a>; the weight loss that follows is what changes your face. The same look shows up after bariatric surgery, aggressive dieting, and endurance-training transformations - anywhere large amounts of fat leave quickly. GLP-1s get the blame because they made significant weight loss common enough for the pattern to earn a nickname. The practical upside of the correct explanation: the levers that soften it are about how you lose, not which medication you take.',
      },
      {
        heading: "How do you avoid Ozempic face?",
        body: 'Four levers, all in your control. <strong>Pace:</strong> the face effect tracks speed - a moderate, steady rate of loss gives skin time to adapt, and your prescriber can titrate dosing with that in mind; losing slower is a legitimate clinical choice, not a failure. <strong>Protein:</strong> <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13303403/" target="_blank" rel="noopener">adequate protein protects lean tissue</a> everywhere, face included - our <a href="/weight-loss/articles/what-to-eat-on-glp1-medication">GLP-1 nutrition guide</a> covers targets when appetite is suppressed. <strong>Resistance training:</strong> preserving muscle keeps overall composition - and the structural support under skin - in better shape; see <a href="/weight-loss/articles/exercise-while-on-glp1-medication">how to train on a GLP-1 without losing muscle</a>. <strong>Hydration and basics:</strong> dehydrated skin exaggerates every hollow. What we deliberately do not recommend: collagen supplements and "skin elasticity" products marketed at GLP-1 users - the evidence doesn\'t support specific claims, and we don\'t sell hope we can\'t verify.',
      },
      {
        heading: "Does Ozempic face go away after stopping?",
        body: 'Partially, and it depends what caused which part. The fat-volume component often softens as weight stabilizes - and if weight is regained, facial volume returns with it (usually not the trade anyone wants). The skin-laxity component is slower and honest expectations depend heavily on age: younger skin retracts substantially over months; older skin retracts less. What stabilizing does reliably stop is progression. For established laxity that bothers you, the realistic conversation is with a dermatologist - about proven options, not supplement stacks.',
      },
      {
        heading: "Should fear of Ozempic face stop you from treating obesity?",
        body: 'Framed honestly: the trade is between facial volume and the <a href="https://www.niddk.nih.gov/health-information/weight-management/adult-overweight-obesity/health-risks" target="_blank" rel="noopener">metabolic consequences of the weight itself</a> - and that\'s rarely a close call medically. The better response to the concern isn\'t avoiding treatment; it\'s structuring it - moderate pace, protein, training - with a provider who monitors you. That provider matters: our <a href="/weight-loss">ranked telehealth providers</a> include clinician follow-up in verified $35-$99/month (the $35 is a promotional price, read Nov 26, 2026) plans, and pace-of-loss is exactly the kind of thing to raise at check-ins. Not medical advice - your clinician\'s guidance comes first.',
      },
    ],
  },
  {
    slug: "zepbound-vs-wegovy-vs-ozempic",
    title: "Zepbound vs Wegovy vs Ozempic (2026): Full Comparison",
    description:
      "Zepbound beat Wegovy-dose semaglutide, 20.2% to 13.7%, in the head-to-head SURMOUNT-5 trial; Ozempic is the diabetes sibling. Verified prices from $35/month.",
    category: "Comparison",
    readTime: "8 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-09-15",
    heroColor: "#EAF1F6",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Zepbound (tirzepatide) targets two hormone receptors. In the one head-to-head trial, SURMOUNT-5 (open-label, 751 adults with obesity, 72 weeks, funded by Eli Lilly), tirzepatide produced 20.2% mean weight loss and semaglutide 13.7%.",
      "Ozempic contains Wegovy's ingredient at diabetes-approved dosing - it's the same semaglutide, different label.",
      "Verified brand prices: Zepbound $1,249/mo and Wegovy $1,579 at altRx; compounded routes run $35-$99/month (the $35 is a promotional price, read Nov 26, 2026).",
      "There is no DIY dose conversion between them - switching means restarting titration with your prescriber.",
    ],
    sections: [
      {
        heading: "What's the difference between Zepbound, Wegovy and Ozempic?",
        body: '<div class="qa"><strong>The short answer</strong>Three names, two drugs, three FDA labels. Zepbound is tirzepatide, approved for chronic weight management; Wegovy is semaglutide at weight-management dosing; Ozempic is semaglutide approved for type 2 diabetes, not weight loss. In the head-to-head SURMOUNT-5 trial (open-label, 751 adults with obesity, 72 weeks, funded by Eli Lilly), tirzepatide produced 20.2% mean weight loss and semaglutide 13.7%. At verified prices Zepbound is $1,249 and Wegovy $1,579 a month at altRx, while compounded routes run $35 to $99 a month (the $35 is a promotional price, read Nov 26, 2026). There is no DIY dose conversion between them.</div>Three names, two drugs, three FDA labels. <strong>Zepbound</strong> is tirzepatide, <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management" target="_blank" rel="noopener">FDA-approved for chronic weight management</a> - it targets two hormone receptors (GIP and GLP-1). <strong>Wegovy</strong> is semaglutide at weight-management dosing (up to 2.4 mg). <strong>Ozempic</strong> is the same semaglutide <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/209637lbl.pdf" target="_blank" rel="noopener">approved for type 2 diabetes at up to 2 mg</a> - widely used off-label for weight loss, but the weight-loss approval belongs to Wegovy. So the real comparison is tirzepatide vs semaglutide, with Ozempic as semaglutide\'s diabetes-label sibling - our <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">molecule-level comparison</a> goes deeper.',
      },
      {
        heading: "Which is stronger - Zepbound or Wegovy?",
        body: 'On the one head-to-head trial, Zepbound\'s tirzepatide is stronger. In <a href="https://pubmed.ncbi.nlm.nih.gov/40353578/" target="_blank" rel="noopener">SURMOUNT-5</a> (open-label, 751 adults with obesity and without type 2 diabetes, 72 weeks, maximum tolerated dose, funded by Eli Lilly), tirzepatide 10 or 15 mg produced 20.2% mean weight loss and semaglutide 1.7 or 2.4 mg 13.7% (P<0.001), a 6.5-point gap. The separate pivotal trials point the same way: <a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">SURMOUNT-1</a> showed 20.9% at 72 weeks on Zepbound 15 mg (2,539 adults without diabetes; placebo 3.1%) and <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">STEP 1</a> showed 14.9% at 68 weeks on Wegovy 2.4 mg (1,961 adults without diabetes; placebo 2.4%). The honest caveats: these are averages, the head-to-head was open-label and Lilly-funded, and tolerability differs person to person. Plenty of people respond excellently to semaglutide; some tolerate one and not the other. "Stronger on average" is true; "stronger for you" is what titration under a clinician discovers.',
      },
      {
        heading: "What do they cost out of pocket?",
        body: 'The verified numbers, not estimates: brand <strong>Zepbound runs $1,249/month</strong> and brand <strong>Wegovy $1,579</strong> at altRx (Ozempic $1,149; Zepbound KwikPens from $299 first month at ro, then $399-$449 plus membership). The compounded route changes the math entirely: <strong>compounded semaglutide from a verified $35/month</strong> (welludr) and <strong>compounded tirzepatide from $65</strong> (promotional prices, read Nov 26, 2026) - products that contain semaglutide or tirzepatide, prepared by US state-licensed pharmacies through licensed telehealth. Compounded products are not FDA-approved and have not been shown to match the brand drugs. Full ladder on our <a href="/weight-loss/cheapest-glp1">cheapest GLP-1 page</a>, checked against every provider\'s own site.',
      },
      {
        heading: "How do the side effects compare?",
        body: 'Same family, same character: GI effects dominate all three - nausea, constipation, diarrhea, especially during dose increases - because that\'s how this medication class works. Trial discontinuation rates were broadly similar, and the practical differences are individual: some people tolerate tirzepatide\'s dual mechanism better, some semaglutide. Management is identical across them - slow titration, eating patterns, hydration - covered in our <a href="/weight-loss/articles/semaglutide-side-effects-guide">side-effects guide</a>. Serious-but-rare warnings (pancreatitis, thyroid C-cell warnings) apply across the class.',
      },
      {
        heading: "Can you switch from Ozempic to Zepbound?",
        body: 'Yes, people do - and here\'s the part the search results get dangerously wrong: <strong>there is no mg-to-mg dose conversion</strong> between semaglutide and tirzepatide. They\'re different molecules with different dose ladders; a prescriber typically starts the new medication at or near its own starting dose and titrates from there, judging by response and tolerability. Never attempt a DIY conversion. If the switch you actually want is away from brand pricing rather than between molecules, that\'s a different move - our <a href="/weight-loss/switch-from-ozempic">switching-to-compounded guide</a> covers it.',
      },
      {
        heading: "Which one should you choose?",
        body: 'Decision logic, honestly ordered. Chasing maximum average efficacy with budget for brand: Zepbound leads the trial numbers. Insurance covering one of them: the covered one usually wins the math - check your formulary first. Self-pay: the compounded route\'s $35-$99/month (the $35 is a promotional price, read Nov 26, 2026) changes the entire question, which is why it\'s our default starting point for cash payers - compare on the <a href="/weight-loss">ranking</a>. Diabetes plus weight goals: that\'s an Ozempic/Mounjaro-label conversation with your clinician. Whichever route: prescription required, titration takes months, and the provider\'s follow-up quality matters more than the logo on the pen. If a daily tablet suits you better than any of these pens, <a href="/weight-loss/articles/foundayo-vs-wegovy-pill">Foundayo vs the Wegovy pill</a> compares the two approved GLP-1 pills.  To get any of the three prescribed online, see <a href="/weight-loss/wegovy-providers">where to get Wegovy</a> and our guide to <a href="/weight-loss/ozempic-for-weight-loss">Ozempic for weight loss</a>, which covers the off-label route and its alternatives.  If none of the three fits your budget, see the <a href="/weight-loss/articles/best-wegovy-alternatives">best Wegovy alternatives</a> and the <a href="/weight-loss/articles/best-mounjaro-alternatives">best Mounjaro alternatives</a>. ',
      },
    ],
  },
  {
    slug: "glp1-with-insurance",
    title: "GLP-1 With Insurance (2026): Coverage, PA & the Backup Plan",
    description:
      "How GLP-1 insurance coverage really works - formularies, prior authorization, why denials happen - and the verified $35-$99/month self-pay backup plan.",
    category: "Advice",
    readTime: "7 min read",
    publishedAt: "2026-08-28",
    updatedAt: "2026-09-15",
    heroColor: "#EDF3EE",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Coverage is plan-specific: many plans cover GLP-1s for diabetes, far fewer for weight loss alone - your formulary is the only real answer.",
      "Expect prior authorization: BMI thresholds, documented comorbidities and sometimes step therapy are the usual gates.",
      "Telehealth prescribers can run the insurance route too - coverage applies to the medication, not the visit type.",
      "The backup plan is real: verified self-pay compounded semaglutide from $35/month (promotional price, read Nov 26, 2026) beats many post-deductible brand costs.",
    ],
    sections: [
      {
        heading: "Does insurance cover GLP-1s for weight loss?",
        body: '<div class="qa"><strong>The short answer</strong>Sometimes. Many plans cover GLP-1s for diabetes, far fewer for weight loss alone, and your formulary is the only real answer. Expect prior authorization with BMI thresholds, documented comorbidities and sometimes step therapy. Telehealth prescribers can run the insurance route too, because coverage applies to the medication rather than the visit type. The backup plan is real: verified self-pay compounded semaglutide from $35 a month (promotional price, read Nov 26, 2026) beats many post-deductible brand costs.</div>Sometimes - and the honest structure of that "sometimes": coverage for <strong>diabetes</strong> (Ozempic, Mounjaro) is common; coverage for <strong>weight loss alone</strong> (Wegovy, Zepbound) is much patchier - many employer plans exclude weight-loss medication outright, and Medicare broadly does not cover drugs for weight loss. Nobody can tell you from an article whether yours pays: the answer lives in your plan\'s formulary. Call the number on your card, or search your plan\'s formulary PDF for "Wegovy" and "Zepbound" - twenty minutes that decides your whole strategy.',
      },
      {
        heading: "What is prior authorization and why does it matter?",
        body: 'Even when a GLP-1 is on your formulary, most plans gate it behind <strong>prior authorization (PA)</strong>: your prescriber documents that you meet criteria before the plan pays. Typical gates: <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-drug-treatment-chronic-weight-management-first-2014" target="_blank" rel="noopener">a BMI threshold (commonly 30+, or 27+ with a weight-related condition)</a>, documented comorbidities, sometimes proof you tried other approaches first ("step therapy"). PA is paperwork your prescriber files - a provider experienced with GLP-1 PAs materially changes your odds and your wait. Denied? Appeals exist and succeed often enough to be worth filing, especially with better documentation the second time.',
      },
      {
        heading: "Can telehealth prescribe GLP-1s through insurance?",
        body: 'Yes - the prescription route and the payment route are separate questions. A telehealth clinician\'s prescription for brand Wegovy or Zepbound goes to a regular pharmacy and bills your insurance like any prescription, PA process included. Among providers in our coverage, Found is built around insurance for weight-loss care, and any licensed prescriber - telehealth or office - can initiate a PA. What telehealth adds is speed to the starting line: intake this week instead of a three-month specialist waitlist. How the online route works step by step is in our <a href="/weight-loss/articles/how-to-get-ozempic-online">getting-GLP-1-online guide</a>.',
      },
      {
        heading: "What does covered treatment actually cost?",
        body: 'Coverage is not free: your real number is copay or coinsurance after deductible, and for expensive brands that can still be substantial until deductibles are met. Manufacturer savings cards exist for the commercially insured and can cut copays meaningfully - worth checking the manufacturer\'s site - though they typically exclude government plans. The comparison that matters: your true monthly out-of-pocket under coverage versus the verified <strong>$35-$99/month (the $35 is a promotional price, read Nov 26, 2026) self-pay compounded route</strong>. Plenty of people with technically-covered plans still choose compounded for predictability alone.',
      },
      {
        heading: "What's the backup plan when insurance says no?",
        body: 'The one this site exists to document: <strong><a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">self-pay compounded GLP-1s</a> at verified prices</strong> - semaglutide from $35/month (welludr), $49 (embody), $89 (altRx); tirzepatide from $65 (promotional prices, read Nov 26, 2026) - visit included, no PA, no formulary. Same active ingredients, prescribed after an online evaluation by licensed clinicians, from US state-licensed pharmacies (the <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded-vs-brand trade-offs, honestly</a>). Start at the <a href="/weight-loss/cheapest-glp1">verified price ladder</a> or the full <a href="/weight-loss">ranking</a>. The wrong backup plan: gray-market vials and "research peptides" - denial is not a reason to leave the licensed system. If coverage falls through, the cash prices on our <a href="/weight-loss/cheapest-weight-loss-medication">most affordable weight loss medication</a> page are the fallback.  When a plan excludes Wegovy outright, the <a href="/weight-loss/articles/best-wegovy-alternatives">best Wegovy alternatives</a> guide covers the cash-pay routes. ',
      },
    ],
  },
  {
    slug: "is-wellmedr-legit",
    image: "/article-images/is-wellmedr-legit.webp",
    imageAlt:
      "A magnifying glass beside an embossed check mark on a clean clinical desk, verifying a telehealth provider",
    videoId: "L0l6IRO_6R0",
    videoTitle: "Is welludr legit?",
    videoDescription:
      "The legitimacy checks we ran on welludr (formerly wellmedr): a real prescription process, a named pharmacy, published GLP-1 prices, and written cancellation and refund terms.",
    title: "Is welludr (formerly wellmedr) Legit? Reviews, Prices (2026)",
    description:
      "Is welludr (formerly wellmedr) legit? The clinician, pharmacy and cancellation checks we ran, the real $35-$65 GLP-1 pricing, and our verdict.",
    category: "Advice",
    readTime: "13 min read",
    publishedAt: "2026-08-30",
    updatedAt: "2026-12-27",
    heroColor: "#EEF4EF",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Real pricing: $35/month compounded semaglutide and $65/month tirzepatide (Black Friday promotional prices, read Nov 26, 2026 and again on the plan page Nov 29, 2026). welludr's plan cards say the price is the same at every dose, and no welludr page says what either price becomes when the sale ends. Its refund policy says its 12-month plans are prepaid in full, so check the amount charged at checkout.",
      "Results vary by person (one Reddit account reports 1 pound in 8 weeks), and the plan term and billing interval are the conditions to understand before buying.",
      "Checkable legitimacy markers in place: licensed-provider review, prescription required and a named US pharmacy. The plan page shows a \"MONEY BACK GUARANTEE\" banner for 90 days that welludr's Terms, Refund Policy and FAQ do not describe, and the Refund Policy says lack of a desired result does not qualify for a refund (all read Nov 29, 2026): ask before paying.",
    ],
    sections: [
      {
        heading: "What is welludr?",
        body: '<div class="qa"><strong>The short answer</strong>Yes. welludr requires a licensed-provider review and a prescription, names a US pharmacy and publishes cancellation and refund terms. Real pricing is $35 a month for compounded semaglutide and $65 for tirzepatide (promotional prices, read Nov 26, 2026), with no end date or post-sale price stated; only the tirzepatide card says the price is the same at every dose. Its refund policy describes its 12-month plans as prepaid in full.</div><p><strong>One regulatory note up front:</strong> on November 24, 2026 the FDA issued welludr (Wellmedr LLC) a <a href="https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/wellmedr-llc-dba-wellmedr-736523-11242026" target="_blank" rel="noopener noreferrer">warning letter</a> over labeling and FDA-approval claims for its compounded semaglutide and tirzepatide. The <a href="#regulatory-record-fda-warning-letter-november-24-2026">full record is below</a>.</p>welludr is a telehealth weight-loss provider selling compounded GLP-1 treatment - semaglutide and tirzepatide - with a licensed-clinician review before any prescription and, on its brand-name Ozempic and Zepbound cards only, a Medical Weight-Care Coach (plan page, read Nov 29, 2026). Ozempic is FDA-approved for type 2 diabetes, not for weight loss (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79" target="_blank" rel="noopener noreferrer">Ozempic prescribing information</a>). Its pitch is the price: <strong>$35/month for semaglutide and $65/month (promotional prices, read Nov 26, 2026) for tirzepatide</strong>, with the tirzepatide card adding "Same price regardless of dosage" (plan page, read Nov 29, 2026). That is the lowest published rate ladder in our <a href="/weight-loss/cheapest-glp1">verified price index</a>. welludr\'s plan page says its GLP-1 medications have been used by 100,000 patients across the U.S. (read Nov 29, 2026; the same page also says "tens of thousands"), and it reports board-certified weight-loss specialists on staff - those are the company\'s own figures, so treat them as marketing claims. We track welludr\'s $35/$65 pricing, its billing cadence and its cancellation and refund terms from one dated edition to the next in our <a href="/weight-loss/glp1-price-changes">GLP-1 Price &amp; Trust Index</a>, where you can see how it ranks by true monthly cost against every other provider.',
      },
      {
        heading: "Is welludr legit?",
        body: 'By every marker we can actually check - yes. A licensed provider reviews your medical intake before prescribing, and approval is not automatic; medication is dispensed through a <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">regulated US pharmacy</a> (Reddit commenters independently name its Florida pharmacy); and it publishes cancellation and refund terms (summarized below). "Legit" does not mean the medication works identically for everyone - more on that in the complaints section, because that is where the honest caveat lives.',
      },
      {
        heading: "Is welludr the same company as embody, altRx or Medvi?",
        body: 'No. welludr is its own company with its own prices and plans: its Terms name "wellmedr LLC", with a St. Petersburg, FL address, and embody\'s name Modern Metabolic Medicine, Inc. of Wilmington, Delaware (both read Nov 29, 2026). embody says its medical treatment is provided by OpenLoop Health (<a href="https://joinem.co/pages/terms-conditions" target="_blank" rel="noopener noreferrer">embody terms</a>). welludr\'s <a href="https://www.wellmedr.com/pages/terms-conditions" target="_blank" rel="noopener noreferrer">Terms</a> say only that healthcare services are provided by "independent medical groups", and none of the welludr pages we read on Nov 29, 2026 names OpenLoop Health. An earlier version of this page said welludr\'s privacy policy named it; we could not find that, so we removed it. welludr lists the licensed pharmacies that fill its prescriptions. The full side-by-side, from each company\'s own documents, is in <a href="/weight-loss/articles/are-altrx-embody-welludr-same-company">are altRx, embody and welludr the same company?</a>',
      },
      {
        heading: "Is welludr a scam?",
        body: 'No. The markers that separate a real provider from a scam are all present and checkable: a licensed provider who can decline treatment, a regulated US pharmacy, published prices with the plan condition stated, and written cancellation and refund terms. The company shows up in searches under more than one name. Its web address is <strong>www.wellmedr.com</strong>, the brand shown on its pages is "welludr.", and its Terms name "wellmedr LLC" as the legal entity (read Nov 29, 2026). The site itself does not explain the name change, which is why we write "formerly wellmedr". Other spellings such as <strong>wellmed</strong>, <strong>wellmedoc</strong> or <strong>welludr.com</strong> also appear in searches, so check the web address before you enter any details. If you are checking before you pay, the two things to confirm on its site are the plan term and the amount charged at checkout, and the cancellation and refund terms.',
      },
      {
        heading: "What do welludr customers say on Reddit?",
        body: 'On Reddit, the footprint is comment-level but recent and consistent: "They are legit with their pharmacy in Florida. I did a ton of research and ended up paying for a whole year at 88 a month... going on my 3rd month and so far they are great." Another: "I received it right away. They kept me on the 15mg of Tirz I was already on. Very responsive customer service." The prices commenters say they actually paid on annual plans ($88-$99/month) sit right in the range of the published rates - a small but meaningful consistency check. The full excerpts are on our <a href="/weight-loss/reviews/wellmedr">welludr review</a>.<div class="qa"><strong>A note on that 15 mg comment.</strong> One person being kept on the tirzepatide dose they were already taking does not establish a safe starting or restarting dose for anyone else. The labelled starting dose is 2.5 mg once weekly for four weeks, increased in 2.5 mg steps no faster than every four weeks. If you have paused treatment, missed doses or struggled with side effects, your previous dose, the length of the gap and how you tolerated it all need prescriber review before a dose is set (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener noreferrer">Zepbound prescribing information, revised 11/2026, read Nov 29, 2026</a>, section 2).</div>',
      },
      {
        heading: "What complaints come up about welludr?",
        body: 'Searches for "welludr complaints" deserve a straight answer, so here is everything critical in the material we verified. <strong>On billing cadence:</strong> welludr\'s published cadence is one shipment every 4 weeks; confirm the billing schedule in the plan terms at checkout before you buy. <strong>On results:</strong> one detailed Reddit account describes fast shipping and responsive support - and being down only 1 pound after 8 weeks on tirzepatide, after prepaying $1,143 for six months. Response to GLP-1 treatment varies by person, and no provider\'s service quality can guarantee your results. If progress is slow, review dose, side effects, food intake and activity with your clinician. Do not change the dose yourself. The other condition to understand before buying is the <strong>commitment structure</strong>: welludr\'s plan page shows $35/$65 promotional prices on a Monthly Plan (read Nov 26 and Nov 29, 2026), while its refund policy (read Nov 22, 2026) describes its 12-month plans as prepaid in full (see the billing section below), so confirm the plan term at checkout.',
      },
      {
        heading: "Where does the $35 price really come from?",
        body: 'The price has a structural explanation, not a suspicious one - three ingredients. <strong>Compounding economics:</strong> the active ingredient is not what makes brand-name GLP-1s expensive - the brand premium is. Compounded semaglutide across our entire ranking runs $35-$199/month (the $35 is a promotional price, read Nov 26, 2026), so welludr sits at the aggressive end of a normal range, not outside it. <strong>Scale:</strong> welludr\'s plan page says its GLP-1 medications have been used by 100,000 patients across the U.S. (read Nov 29, 2026); volume can help a telehealth operator run thin margins, and an operation of that size has a lot to lose from regulatory action on shortcuts. <strong>Promotional pricing:</strong> the headline price is a Black Friday promotional price with no end date stated (read Nov 26 and Nov 29, 2026). The arithmetic: $35 x 12 = <strong>$420</strong>, but only if the promotional price lasted a full year, which the site does not say. The plan ships every 4 weeks, which is 13 shipments a year ($455 at $35 each), and no welludr document states how often the Monthly Plan is billed, so treat $420 as arithmetic, not a quote. Compounded semaglutide is not FDA-approved.',
      },
      {
        heading: "Does the price climb as your dose increases?",
        body: 'For tirzepatide, welludr says no - and this is an industry mechanic most first-time buyers miss. <a href="https://medlineplus.gov/druginfo/meds/a618008.html" target="_blank" rel="noopener">GLP-1 treatment starts at a low dose and titrates up over several months</a>; providers that price per-dose advertise the starting-dose price, so your bill climbs exactly when you are most committed. welludr\'s plan cards say the price is the <strong>same at every dose</strong> on both plans: the tirzepatide card ($65, a promotional price read Nov 26, 2026) states "Same price regardless of dosage", and welludr lists the semaglutide plan ($35) at one monthly price as well (plan page). That removes the per-dose markup described above. For your own plan, you can still ask support to confirm in writing that the price holds as the dose rises. Shipments arrive every 4 weeks in discreet packaging, and plan changes go through support.',
      },
      {
        heading: "How much does welludr cost?",
        body: 'Published rates, verified at our last content pass: <strong>compounded semaglutide $35/month and tirzepatide $65/month (promotional prices, read Nov 26, 2026 and on the plan page Nov 29, 2026)</strong>; the tirzepatide card adds "Same price regardless of dosage". Neither the Black Friday banner nor any other welludr page says what $35 or $65 becomes when the sale ends (read Nov 29, 2026). Shipping is free every 4 weeks in discreet packaging, and welludr\'s plan cards state 3-5 day delivery. How each plan is charged is in the billing section below. For context against the market: embody\'s homepage shows $49/month semaglutide (its Terms print $49 only as a 12-month bundle rate; see <a href="/weight-loss/articles/is-embody-legit">is embody legit</a>), altRx $89 with pause-anytime terms, and Medvi $99 all-inclusive with video visits and coaching - the full ladder is in our <a href="/weight-loss/cheapest-glp1">cheapest GLP-1 index</a>, and the direct matchup is <a href="/weight-loss/embody-vs-wellmedr">embody vs welludr</a>. See <a href="/weight-loss/articles/best-tirzepatide-online">how welludr\'s $65 compares with every verified tirzepatide price</a>.',
      },
      {
        heading: "How do I cancel welludr (formerly wellmedr)?",
        body: `<p>You can cancel in your account, by email or by phone at 1-888-397-6905 (both on its terms page), but wellmedr\'s two documents give different deadlines, so send the request early and keep the confirmation.</p><table><thead><tr><th>Document</th><th>Date shown</th><th>Cutoff</th></tr></thead><tbody><tr><td><a href="https://wellmedr.com/pages/terms-conditions" target="_blank" rel="noopener noreferrer">Terms and Conditions</a></td><td>Last updated Oct 16, 2026</td><td>"at least two (2) days before your scheduled renewal date"; cancellation "takes effect at the end of your current billing period"</td></tr><tr><td><a href="https://wellmedr.com/pages/refund-and-cancellation-policy" target="_blank" rel="noopener noreferrer">Refund, Cancellation and Subscription Policy</a></td><td>No date shown</td><td>None stated: "You may cancel automatic renewal at any time," effective "at the timestamp our system receives" the request</td></tr></tbody></table><p>Source: both pages read Nov 22, 2026. Neither says it overrides the other, so we do not pick one; a request sent more than 2 days before the renewal date meets both. Cancelling billing is not the same as stopping treatment: the refund policy says "Do not discontinue prescribed treatment solely because you canceled billing without first obtaining appropriate medical guidance." The full rules, with the other six providers\' cutoffs, are in our <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">guide to cancelling a GLP-1 telehealth subscription</a>; the price side is in <a href="/weight-loss/articles/wellmedr-cost">wellmedr cost</a>.</p>`,
      },
      {
        heading: "How does welludr (formerly wellmedr) billing work?",
        body: `<p>It depends on the plan, and wellmedr\'s refund policy (no date shown, read Nov 22, 2026) describes three. The <strong>21-Day Plan</strong> "renews every 21 calendar days. It is not a calendar-month plan," with up to 18 charges in the first 365 days. The <strong>3-, 6- and 12-Month Plans</strong> "are prepaid in full"; if automatic renewal is on, the full plan price is charged again, generally 10 days before the term ends (3 and 6 months) or 15 days before (12 months), and renewal applies only if you "separately and affirmatively enroll in automatic renewal at checkout." The <strong>"Monthly Plan"</strong> on the plan page ("Shipped every 4 weeks," "Cancel or change anytime") has no charge interval stated in any document we read, so ask for the billing date in writing.</p><p>On "per month" prices, the policy is direct: "If a prepaid plan is advertised using a \'per month\' amount, that figure is only the total prepaid price divided by the number of months. It does not mean the plan is billed monthly." We earlier described the 12-month rate here as billed monthly; wellmedr\'s policy does not say that, and we corrected it on Nov 22, 2026.</p><p>On refunds, the policy says "Lack of a desired result by itself does not qualify an accepted pharmacy order for a refund" (read Nov 29, 2026). The plan page says something different. On <a href="https://www.wellmedr.com/pages/get-started-weight-loss" target="_blank" rel="noopener noreferrer">welludr\'s get-started page</a> (read Nov 29, 2026), a card headed "MONEY BACK GUARANTEE" reads "IF YOU DON\'T LOSE WEIGHT IN 90 DAYS WE WILL REFUND 100% OF YOUR MONEY !". The Terms, Refund Policy and FAQ do not describe that guarantee, and no terms are attached to the card. We earlier wrote that the plan page showed none; that was wrong, and we corrected it on Nov 29, 2026. The banner and the written policy do not match, so ask support in writing how the guarantee works before you pay. Compounded semaglutide and tirzepatide are not FDA-approved.</p>`,
      },
      {
        heading: "What should you know about safety before you order?",
        body: '<p>welludr prescribes compounded semaglutide and tirzepatide. Compounded versions are not FDA-approved and FDA has not reviewed them for safety, effectiveness or quality, so the points below are taken from the FDA labels for the brand-name versions (Wegovy, Zepbound) and from FDA\'s guidance on compounded GLP-1 drugs. None of this replaces the conversation with your prescriber.</p><h3>Side effects, in plain language</h3><p>The most common side effects are <strong>nausea, vomiting, diarrhea and constipation</strong>. Stomach pain, indigestion, bloating, tiredness and headache are also common. They are usually worst in the first weeks and after each dose increase, and often ease with time (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" target="_blank" rel="noopener noreferrer">Wegovy prescribing information, June 2026</a>, section 6). Seek urgent assessment if you have:</p><ul><li><strong>Severe, persistent stomach pain</strong>, with or without vomiting, sometimes spreading to the back. This can be pancreatitis, which has been reported with both medicines.</li><li><strong>Repeated vomiting or diarrhea with signs of dehydration</strong> such as dizziness, a racing heart or passing very little urine. Dehydration can lead to acute kidney injury.</li><li><strong>Pain in the upper right abdomen, fever or yellowing of the skin or eyes</strong>, which can point to gallbladder problems.</li><li><strong>Swelling of the face, lips, tongue or throat, trouble breathing or a spreading rash</strong>. This is an allergic reaction and an emergency.</li></ul><p>These are the warnings in the labels for both molecules (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener noreferrer">Zepbound prescribing information, revised 11/2026, read Nov 29, 2026</a>, sections 5.2 to 5.6).</p><p><strong>Two more label cautions.</strong> Tell your care team you use a GLP-1 before any surgery or procedure with anesthesia or deep sedation: these medicines slow stomach emptying, and the labels note rare reports of pulmonary aspiration during general anesthesia or deep sedation (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener noreferrer">Zepbound prescribing information, revised 11/2026</a>). And seek urgent care for sudden vision loss: FDA has described reports of NAION, a rare eye condition, in people using semaglutide, and the labels also cover diabetic retinopathy, so if you have type 2 diabetes, ask about eye monitoring (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" target="_blank" rel="noopener noreferrer">Wegovy prescribing information, June 2026</a>).</p><h3>Pregnancy planning and contraception</h3><p>Neither medicine is for use in pregnancy. For weight management, <strong>semaglutide should be stopped at least two months before a planned pregnancy</strong>, because it stays in the body for a long time (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" target="_blank" rel="noopener noreferrer">Wegovy prescribing information, June 2026</a>, section 8). <strong>Tirzepatide can make oral hormonal contraception less effective.</strong> The label advises switching to a non-oral method, or adding a barrier method, <strong>for four weeks after starting and for four weeks after each dose increase</strong> (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener noreferrer">Zepbound prescribing information, revised 11/2026</a>, section 7). Tell the prescriber if you are pregnant, breastfeeding or planning a pregnancy.</p><h3>Storage and disposal</h3><p>Compounded GLP-1 medication often arrives in a multidose vial. <strong>FDA recommends discarding a multidose vial within 28 days after first use</strong>, even if medication remains and even if the compounder\'s instructions say it can be used for longer, because the risk of contamination rises after 28 days. Use a new sterile needle and syringe for every dose, never reuse or share them, and follow the pharmacy\'s refrigeration instructions (<a href="https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener noreferrer">FDA, concerns with unapproved GLP-1 drugs (accessed Nov 10, 2026)</a>). Used needles and syringes go in a sharps container, not in the household bin.</p><p><strong>If an injectable GLP-1 arrives warm or without enough refrigeration, do not use it. Contact the pharmacy for a replacement.</strong> And before the first dose, ask the pharmacy or prescriber to confirm how many units on your syringe equal your prescribed dose in mg: FDA has received reports of dosing errors with compounded semaglutide, some needing hospital care (<a href="https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener noreferrer">FDA, concerns with unapproved GLP-1 drugs, current as of Dec 18, 2026</a>).</p><h3>What the clinical screening should cover</h3><p>A proper assessment, by video or by form, should ask about <strong>weight-related conditions</strong> (type 2 diabetes, high blood pressure, sleep apnoea), <strong>every medicine you take</strong>, <strong>pregnancy plans</strong> and your <strong>relevant medical history</strong>. In particular it should pick up:</p><ul><li>A <strong>serious allergic reaction</strong> to a GLP-1 medicine in the past, which rules these medicines out.</li><li><strong>Severe stomach problems such as severe gastroparesis</strong>; tirzepatide is not recommended in that case, and semaglutide has not been studied in it.</li><li><strong>Insulin or a sulfonylurea</strong> for diabetes, which raises the risk of low blood sugar (hypoglycaemia) when combined with a GLP-1 medicine; those doses may need reducing.</li><li>Previous <strong>pancreatitis, gallbladder disease or kidney problems</strong>.</li><li>A <strong>current or past eating disorder</strong>, your usual eating habits and the risk of low nutrient intake.</li><li>A personal or family history of <strong>medullary thyroid carcinoma (MTC) or Multiple Endocrine Neoplasia syndrome type 2 (MEN 2)</strong>. This is the boxed warning on both labels. The underlying finding is that these medicines caused thyroid C-cell tumors <strong>in rats</strong>; whether they cause thyroid tumors, including MTC, in people is unknown, so the warning is precautionary rather than a known human risk (<a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" target="_blank" rel="noopener noreferrer">Zepbound prescribing information, revised 11/2026</a>, boxed warning and section 4; <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" target="_blank" rel="noopener noreferrer">Wegovy prescribing information, June 2026</a>, boxed warning).</li></ul><p>If an intake form lets you through without asking about these, treat that as a red flag whatever the price.</p>',
      },
      {
        heading: "Who is welludr right for?",
        body: 'The fit is specific: <strong>you already know you want GLP-1 treatment for the long haul, and price per month is your deciding factor.</strong> A year or more is the realistic treatment horizon - <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">trials run 68-72 weeks</a> - which is why the plan term and billing interval matter more than the first month\'s price. welludr\'s plan page (read Nov 29, 2026) shows only a Monthly Plan, shipped every 4 weeks, with "Cancel or change anytime", at a promotional price with no end date stated; it no longer shows a 12-month plan price, so we do not quote a committed yearly total. Skip it if you are not sure yet. Under its Terms "The first membership month is non-refundable", though its Refund Policy says that if the initial clinician does not approve treatment, the full initial checkout payment is refunded automatically within seven business days (both read Nov 29, 2026). Read both before you pay.',
      },
      {
        heading: 'Questions people ask',
        body: '<p>These answers come only from welludr\'s own pages. Each ends with the page we read and the date, Nov 29, 2026. Where the site does not say, we say so and suggest what to ask support.</p>',
      },
      {
        heading: 'Does welludr accept CareCredit, HSA or FSA?',
        body: '<p>welludr\'s site does not state this (read Nov 29, 2026). We found no mention of CareCredit, HSA, FSA, financing or installments on its home page, plan page, FAQ, Terms, Refund Policy, contact, about, privacy or consent pages. What the Terms do say: "By using the Service, you choose to pay cash outside of any insurance or government program," and card payments are processed by a third-party processor, Stripe, Inc. The FAQ adds that a monthly-equivalent price "does not mean monthly installments." We have not seen the checkout screen, so ask support (1-888-397-6905) in writing which payment methods it accepts before you pay.</p><p>Source: <a href="https://www.wellmedr.com/pages/terms-conditions" target="_blank" rel="noopener noreferrer">welludr Terms and Conditions</a> and <a href="https://www.wellmedr.com/pages/faq" target="_blank" rel="noopener noreferrer">welludr FAQ</a>, read Nov 29, 2026.</p>',
      },
      {
        heading: 'Is "wellmedr" the same as welludr?',
        body: '<p>The brand shown is welludr, the domain is wellmedr.com and the Terms name Wellmedr LLC as the legal entity; the site itself does not explain the name change (read Nov 29, 2026). Its pages are branded "welludr." (home page title, plan page header, FAQ), its web address is www.wellmedr.com, and every legal page names the same company, "wellmedr LLC", at 7901 4th Street North, Suite 300, St. Petersburg, FL 33702. The Terms say that company "and its affiliates ... operate the website at www.wellmedr.com". If you want to be sure you are on the right site, check that the address is www.wellmedr.com.</p><p>Source: <a href="https://www.wellmedr.com/" target="_blank" rel="noopener noreferrer">welludr home page</a> and <a href="https://www.wellmedr.com/pages/terms-conditions" target="_blank" rel="noopener noreferrer">welludr Terms and Conditions</a>, read Nov 29, 2026.</p>',
      },
      {
        heading: 'Did welludr publish an end date for its Black Friday prices?',
        body: '<p>No, not on any page we read. On Dec 4, 2026, a week after Black Friday (Nov 27, 2026), welludr\'s home page still carried a banner reading "BLACK FRIDAY SALE DISCOUNT APPLIED!" with "$35/mo Semaglutide" and "$65/mo Tirzepatide", and the banner showed no end date and no countdown; the screenshot covers the top of the home page only. On Nov 29, 2026 the same banner was on the plan page, also with no end date, and the home page showed no sale banner or dollar price that day. On Dec 6, 2026 the plan page showed the same $35 and $65 under a banner reading "NEW YEAR. NEW YOU. HOLIDAY SAVINGS!", again with no end date, and the Black Friday banner was no longer shown. We have not read the site since Dec 6, 2026. The Terms also say "We do not guarantee that any membership, Medication Plan, or price will remain available." Ask support what price applies to your first order and your renewals before you pay.</p><p>Source: <a href="https://www.wellmedr.com/pages/get-started-weight-loss" target="_blank" rel="noopener noreferrer">welludr plan page</a> and <a href="https://www.wellmedr.com/pages/terms-conditions" target="_blank" rel="noopener noreferrer">welludr Terms and Conditions</a>, read Nov 29, 2026; welludr home page (operator screenshot), read Dec 4, 2026; welludr plan page, read again Dec 6, 2026.</p>',
      },
      {
        heading: 'Does welludr charge a membership fee on top of the medication price?',
        body: '<p>The site does not settle it (read Nov 29, 2026). The Terms describe a weight loss membership that gives access "for a recurring fee, to clinical services", and say "Unless stated otherwise at checkout, the Membership fee does not include the cost of any medication"; medication is billed separately under a medication plan shown at checkout. The same Terms also say that unless you fill a prescription at an outside pharmacy or the platform shows separate charges, you pay a single total price covering service fees, pharmacy charges and provider fees. The home page says "Affordable pricing with no hidden fees" and the plan page "Transparent pricing". The $35 and $65 plan cards do not say whether a membership fee is included. We have not seen the checkout, so check the amount due today and the renewal amount on that screen, and ask support in writing.</p><p>Source: <a href="https://www.wellmedr.com/pages/terms-conditions" target="_blank" rel="noopener noreferrer">welludr Terms and Conditions</a> (Memberships and Medication Plans; Subscriptions and Automatic Renewal), <a href="https://www.wellmedr.com/" target="_blank" rel="noopener noreferrer">welludr home page</a> and <a href="https://www.wellmedr.com/pages/get-started-weight-loss" target="_blank" rel="noopener noreferrer">welludr plan page</a>, read Nov 29, 2026.</p>',
      },
      {
        heading: 'How much is tirzepatide on each welludr plan?',
        body: '<p>Only one plan is priced on the site (read Nov 29, 2026). The plan page shows tirzepatide on a Monthly Plan, "Starting At $65 a month", shipped every 4 weeks, "Same price regardless of dosage"; its banner says "$65 /mo Tirzepatide" (a Black Friday price, see above). The page shows no 3-month or 6-month plan, and the Refund Policy describes 21-Day, 3-, 6- and 12-Month plans without giving prices. welludr\'s site does not state a tirzepatide price for any other plan. The same page lists brand-name Zepbound at "starting at $1,599", which is the company\'s own comparison. Compounded tirzepatide is not FDA-approved.</p><p>Source: <a href="https://www.wellmedr.com/pages/get-started-weight-loss" target="_blank" rel="noopener noreferrer">welludr plan page</a> and <a href="https://www.wellmedr.com/pages/refund-and-cancellation-policy" target="_blank" rel="noopener noreferrer">Refund, Cancellation and Subscription Policy</a>, read Nov 29, 2026.</p>',
      },
      {
        heading: 'Can I buy just one month of welludr?',
        body: '<p>The site does not say it in those words (read Nov 29, 2026). The plan page offers a "Monthly Plan" with "Cancel or change anytime" and the line "Takes 3 minutes • No commitment • Clinician review required". But auto-renewal applies. The Terms say "Some products and services are sold only as automatically renewing subscriptions", that you must cancel "at least two (2) days before your scheduled renewal date", and that "The first membership month is non-refundable." So the renewal date is what ends a one-month purchase: cancel in time or it renews. Our cancellation table is in the section above.</p><p>Source: <a href="https://www.wellmedr.com/pages/get-started-weight-loss" target="_blank" rel="noopener noreferrer">welludr plan page</a> and <a href="https://www.wellmedr.com/pages/terms-conditions" target="_blank" rel="noopener noreferrer">welludr Terms and Conditions</a>, read Nov 29, 2026.</p>',
      },
      {
        heading: 'Where is the official welludr login, and how do I contact support?',
        body: '<p>The home page Login button and the FAQ\'s portal chat both point to <a href="https://wellmedr.eonpro.io/patient-login" target="_blank" rel="noopener noreferrer">https://wellmedr.eonpro.io/patient-login</a> (read Nov 29, 2026; we did not log in). For account, billing or delivery questions the <a href="https://www.wellmedr.com/pages/contact-us" target="_blank" rel="noopener noreferrer">welludr contact page</a> says to contact support; for treatment questions it says to contact your clinical care team through the patient portal. Support is 1-888-397-6905 (the FAQ says to call for billing, refunds, plan changes, cancellations, orders, delivery or help signing in). The hours do not agree: the Terms say "8 AM to 8 PM ET", the Refund Policy says "Monday-Saturday, 9:00 a.m.-10:00 p.m. Eastern Time", and the FAQ states none. Ask which applies.</p><p>Source: <a href="https://www.wellmedr.com/" target="_blank" rel="noopener noreferrer">welludr home page</a>, <a href="https://www.wellmedr.com/pages/faq" target="_blank" rel="noopener noreferrer">welludr FAQ</a>, <a href="https://www.wellmedr.com/pages/terms-conditions" target="_blank" rel="noopener noreferrer">welludr Terms and Conditions</a> and <a href="https://www.wellmedr.com/pages/refund-and-cancellation-policy" target="_blank" rel="noopener noreferrer">Refund, Cancellation and Subscription Policy</a>, read Nov 29, 2026.</p>',
      },
      {
        heading: "Regulatory record: FDA warning letter (November 24, 2026)",
        body: `<p>On November 24, 2026, the FDA issued Warning Letter MARCS-CMS 736523 to Wellmedr LLC (the FDA page lists the letter as current as of December 8, 2026), after reviewing wellmedr.com in June 2026. FDA said the site's pictured labels suggested Wellmedr compounded its semaglutide and tirzepatide when it does not, and that claims on the site represented compounded products as FDA-approved or evaluated for safety and effectiveness when they have not been. Compounded drug products are not FDA-approved. FDA asked Wellmedr to respond within 15 working days of receipt, identify who produces its compounded products, provide sample labeling, and remove or revise misleading claims.</p><p>A warning letter is a regulatory notice about labeling and marketing claims. It is not a ban on the company and it does not, by itself, mean patients received unsafe medication. We will update this page when FDA publishes a close-out or Wellmedr publishes a response we can verify.</p><p>Source: <a href="https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/wellmedr-llc-dba-wellmedr-736523-11242026" target="_blank" rel="noopener noreferrer">FDA Warning Letter 736523</a>. Checked December 21, 2026.</p>`,
      },
      {
        heading: "Has welludr (Wellmedr) received an FDA warning letter?",
        body: `<p>Yes. FDA issued Warning Letter MARCS-CMS 736523 to Wellmedr LLC on November 24, 2026 (FDA page current as of December 8, 2026) over pictured labels that suggested Wellmedr was the compounder and website claims that represented compounded semaglutide and tirzepatide as FDA-approved. Compounded drugs are not FDA-approved. The letter concerns labeling and marketing claims; it is not a ban.</p>`,
      },
      {
        heading: "The verdict",
        body: 'welludr is legit by every marker we can verify: a real prescription process, a named pharmacy, published prices (our listed $35/$65, read Nov 26 and Nov 29, 2026) and written cancellation and refund terms. Some Reddit commenters report paying more than our listed prices - $88 to $129 a month - which may reflect different plans, dates or outside-pharmacy fees rather than the current promotional rate. The honest caveats are the two above - results vary by person no matter how good the service is, and the headline price is a promotional price with no end date or post-sale price stated (read Nov 26 and Nov 29, 2026). Read the <a href="/weight-loss/reviews/wellmedr">full welludr review</a> for the complete record and <a href="/weight-loss/articles/wellmedr-cost">welludr cost</a> for plan and billing detail, or compare it side by side with embody in <a href="/weight-loss/embody-vs-wellmedr">embody vs welludr</a>.  Comparing the budget trio? The same checks are in <a href="/weight-loss/articles/is-embody-legit">is embody legit</a>, <a href="/weight-loss/articles/is-altrx-legit">is altRx legit</a>, <a href="/weight-loss/articles/is-eden-legit">is Eden (TryEden) legit</a> and <a href="/weight-loss/articles/is-sprout-legit">is Sprout legit</a>. For other flat-price and no-contract plans, see <a href="/weight-loss/articles/eden-cost">what Eden costs</a>, <a href="/weight-loss/reviews/collective">what Collective costs</a> and <a href="/weight-loss/articles/is-trimrx-legit">is TrimRx legit</a>. This article is general information, not medical advice.',
      },
    ],
  },
  {
    slug: "best-tirzepatide-online",
    image: "/article-images/best-tirzepatide-online.webp",
    imageAlt: "A tirzepatide injection pen on a desk with a tape measure, in front of a laptop showing a clinician on a video call",
    title: "Cheapest Tirzepatide Online 2026: 9 Verified Prices From $65",
    description:
      "Nine compounded tirzepatide prices read on provider sites, $65 to $299 a month with a median of $149. Each with its basis and read date. Not FDA-approved.",
    category: "Guide",
    readTime: "9 min read",
    publishedAt: "2026-08-30",
    updatedAt: "2026-11-22",
    heroColor: "#EDF2F8",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Nine providers list a compounded tirzepatide price in our index (rows verified Nov 18, 2026; welludr's $65 read Nov 26, 2026): $65 to $299 a month, median $149. The lowest is welludr's sale price, then Collective at $69 (plus a $199 yearly membership); embody lists $99 at a flat monthly rate.",
      "Brand-name Zepbound online: $1,249/month cash at altRx.",
      "Every legitimate source requires a prescription after a licensed-provider review. A site that sells tirzepatide without one is the red flag, not the bargain.",
      "In trials, tirzepatide produced up to 22.5% average body-weight loss versus roughly 15% for semaglutide - it is the stronger molecule, which is why it costs more.",
    ],
    sections: [
      {
        heading: "What is tirzepatide, and why do people want it specifically?",
        body: '<div class="qa"><strong>The short answer</strong>Nine providers list compounded tirzepatide in our price index (rows verified Nov 18, 2026; welludr\'s read Nov 26, 2026), from $65 to $299 a month with a median of $149; the rows and read dates are further down. Compounded tirzepatide is not FDA-approved. Brand-name Zepbound online is $1,249 a month cash at altRx. Every legitimate source requires a prescription after a licensed-provider review; a site that sells tirzepatide without one is the red flag, not the bargain.</div>Tirzepatide is the dual-action molecule behind Zepbound and Mounjaro - it activates both GLP-1 and GIP receptors, where semaglutide (Wegovy/Ozempic) works on GLP-1 alone. The trial numbers explain the demand: <strong><a href="https://pubmed.ncbi.nlm.nih.gov/35658024/" target="_blank" rel="noopener">up to 22.5% average body-weight loss for tirzepatide</a> versus <a href="https://pubmed.ncbi.nlm.nih.gov/33567185/" target="_blank" rel="noopener">roughly 15% for semaglutide</a></strong>. It is the stronger option on the data, and it prices accordingly - which makes knowing the real market rates the whole game. Below is every price we have verified, cheapest first; our monthly <a href="/weight-loss/glp1-price-changes">GLP-1 Price &amp; Trust Index</a> ranks the same providers by true monthly cost and logs every dated change. (Deciding between the two molecules? Start with <a href="/weight-loss/articles/tirzepatide-vs-semaglutide">tirzepatide vs semaglutide</a>. Asking about speed? See <a href="/weight-loss/articles/weight-loss-medication-that-works-fast">how fast weight loss medication works</a>.)',
      },
      {
        heading: "What's the cheapest tirzepatide online?",
        // The price table itself is code-rendered right under this section
        // (TirzepatidePriceTable): live CTAs and review links per row, with
        // prices from the price index.
        body: 'This table shows four of the nine providers that publish compounded tirzepatide rates, cheapest first; the full nine-provider list with read dates is further down. Every row links to our full review of that provider, and the price shown is the provider\'s own published rate with its condition spelled out - a 12-month lock, a promo, or a flat month-to-month figure.',
      },
      {
        heading: 'Who has the best price for tirzepatide online right now?',
        body:
          'In our price index (rows verified Nov 18, 2026; welludr\'s row read Nov 26, 2026), the lowest listed compounded tirzepatide price is <strong>$65 a month</strong>. <a href="/weight-loss/reviews/wellmedr">welludr</a> lists $65 as a Black Friday sale price (read Nov 26, 2026; no end date shown). On November 20, 2026 it listed $69 on a plan its page labelled "Monthly Plan"; our listing before that was $71 on a 12-month plan, which the page no longer showed. Collective lists $69 plus a $199 yearly membership after a 21-day free trial (read Nov 11, 2026). Next is <a href="/weight-loss/reviews/embody">embody</a> at <strong>$99 a month</strong>, a sale price at a flat monthly rate (read Nov 26, 2026), then <a href="/weight-loss/reviews/eden">Eden</a> at <strong>$129 a month</strong>, flat every month at every dose (read Nov 3, 2026). Compounded tirzepatide is not FDA-approved. One caution on "best price": the price that matters is the one at your maintenance dose in month four, not month one, which is why the table marks every promotion and plan condition. Our <a href="/weight-loss/articles/glp1-true-cost-month-1-vs-year-one">true-cost guide</a> runs the year-one math for each.',
      },
      {
        heading: 'What is the best online pharmacy for tirzepatide?',
        body:
          'A distinction worth knowing first: you do not buy from a pharmacy, you buy from a telehealth provider, and a state-licensed 503A compounding pharmacy fills the prescription that provider\'s clinician writes. The "best pharmacy" question therefore has two parts. First, the provider: licensed-clinician review, published prices and clear cancellation terms. The cancellation steps for seven providers are in our guide on <a href="/weight-loss/articles/how-to-cancel-telehealth-glp1-subscription">how to cancel a telehealth GLP-1 subscription</a>. Second, the pharmacy behind it: ask which pharmacy fills your prescription, confirm it is state-licensed (every state board of pharmacy publishes a licence lookup), and check that the vial arrives labelled with the pharmacy\'s name, your name and a beyond-use date. Providers that name their pharmacy up front, as embody does with its LegitScript-certified partners, make this easy; a provider that will not name the pharmacy is the one to walk away from. Our <a href="/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule">503A vs 503B explainer</a> covers what the licence types mean and why plans ship monthly.',
      },
      {
        heading: "Can I get brand-name Zepbound online?",
        body: 'Two verified routes. <strong>altRx</strong> lists brand-name Zepbound at a flat $1,249/month cash alongside its compounded plans, with Buy Now, Pay Later available - one number, no membership. Every brand-name route with what it includes: <a href="/weight-loss/articles/zepbound-price-online">Zepbound price online</a>.',
      },
      {
        heading: "Is compounded tirzepatide legit?",
        body: 'Compounded tirzepatide from the providers above is prescribed by licensed clinicians after a medical review and prepared by <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">US state-licensed compounding pharmacies</a> - that is a legal, regulated channel, and it is how prices from $65 to $299 a month exist at all. The honest trade-off: <a href="https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss" target="_blank" rel="noopener">compounded preparations are not FDA-approved products</a> the way brand Zepbound is - the FDA does not review each pharmacy\'s output - so the pharmacy\'s standards are what you are trusting. That is exactly why we only list providers with licensed-provider review and named, regulated pharmacies. What is <em>not</em> legit: "research chemical" and no-prescription peptide vendors. No clinician, no pharmacy license, no recourse - the discount is not worth what you are giving up.',
      },
      {
        heading: "Do I need a prescription for tirzepatide?",
        body: 'Yes - everywhere legitimate, including every provider in the table above. You complete a medical intake, a licensed provider decides whether GLP-1 treatment is appropriate for you, and approval is not automatic (embody, for one, refunds the unused portion, less services rendered, if you are not approved). Two safety notes that come up constantly: if you are switching from semaglutide to tirzepatide, there is <strong>no mg-to-mg dose conversion</strong> - your prescriber restarts titration at tirzepatide\'s starting dose; and dose increases go through your provider, not your own math. The prescription requirement is not friction to route around - it is the difference between medicine and gray market.',
      },
      {
        heading: "How do you choose a tirzepatide provider?",
        body: 'Work down your actual constraint. <strong>Lowest listed price:</strong> <a href="/weight-loss/reviews/wellmedr">welludr</a> at $65 (Black Friday sale, read Nov 26, 2026). <strong>Flat monthly rate:</strong> <a href="/weight-loss/reviews/embody">embody</a> at $99 (sale price, read Nov 26, 2026), with free expedited delivery. <strong>Might want brand-name later:</strong> <a href="/weight-loss/reviews/altrx">altRx</a> - $149 compounded with Zepbound on the same shelf. <strong>Want flat pricing with human support:</strong> <a href="/weight-loss/reviews/eden">Eden</a> at $129, the same at every dose (our check: <a href="/weight-loss/articles/is-eden-legit">is Eden legit?</a>). There is no wrong answer on legitimacy in this table - it is a fit decision, not a safety decision.',
      },
      {
        heading: "Am I overpaying for compounded tirzepatide?",
        body: `<p>If you pay more than $149 a month, you are above the middle of the compounded listings we track. Our price index (rows verified Nov 18, 2026; welludr\'s read Nov 26, 2026; HealthRx\'s read Dec 6, 2026) lists nine providers with a compounded tirzepatide price, from $65 to $299 a month, with a median of $149 (the fifth of nine). Compounded tirzepatide is not FDA-approved, and these figures say nothing about whether any product matches Zepbound.</p><table><thead><tr><th>Provider</th><th>Listed price per month</th><th>Basis in the index</th><th>Read</th></tr></thead><tbody><tr><td>wellmedr</td><td>$65</td><td>Black Friday sale, no end date shown; the page labelled it "Monthly Plan" with the same price at every dose when read Nov 20, 2026</td><td>Nov 26, 2026</td></tr><tr><td>Collective</td><td>$69</td><td>Same price at every dose, plus $199 a year membership after a 21-day free trial</td><td>Nov 11, 2026</td></tr><tr><td>embody</td><td>$99</td><td>Sale price, flat monthly rate</td><td>Nov 26, 2026</td></tr><tr><td>Eden</td><td>$129</td><td>Flat every month, same price at every dose</td><td>Nov 3, 2026</td></tr><tr><td>altRx</td><td>from $149</td><td>Starting price; a FRIDAY15 banner is shown, terms not stated</td><td>Nov 20, 2026</td></tr><tr><td>Sprout</td><td>from $149</td><td>12-month plan, $1,788 billed upfront; $199 monthly with no commitment</td><td>Nov 3, 2026</td></tr><tr><td>bmiMD</td><td>$159</td><td>3-month plan ($477), limited-time price</td><td>Nov 3, 2026</td></tr><tr><td>HealthRx</td><td>$244</td><td>Month to month, no agreement; $39 first month, then $199 a month, on a 3-month agreement</td><td>Dec 6, 2026</td></tr><tr><td>Shed</td><td>from $299</td><td>Starting price</td><td>Nov 3, 2026</td></tr></tbody></table><p>Source: our <a href="/weight-loss/glp1-price-changes">verified price index</a>, each row read on the provider\'s own page on the date shown. Arithmetic: the spread is $299 minus $65, or $234 a month, and the high is 4.6 times the low. Twelve months is $780 at the low, $1,788 at the median and $3,588 at the high. Collective\'s $199 membership adds about $16.58 a month ($199 divided by 12), or about $85.58 in all.</p><p>These are listed headline prices, not what an average patient pays. The bases are mixed: sale prices (wellmedr, embody), "from" prices (altRx, Sprout, Shed), prepaid plans (Sprout, bmiMD) and a membership plus drug price (Collective). The index records the same price at every dose for wellmedr, Collective, Eden, Sprout and bmiMD; it does not say either way for the others. The comparison table earlier on this page covers fewer providers than the index. For the full-year view, see <a href="/weight-loss/articles/glp1-true-cost-month-1-vs-year-one">GLP-1 true cost: month one versus year one</a>.</p>`,
      },
      {
        heading: "The verdict",
        body: 'The best tirzepatide online in 2026 is not one provider - it is the short list above, filtered by your commitment appetite and budget. The lowest listed price is <strong>$65/month</strong> (<a href="/weight-loss/reviews/wellmedr">welludr</a>\'s sale price); Collective is next at $69 and adds a $199 yearly membership, <a href="/weight-loss/reviews/embody">embody</a> lists <strong>$99</strong> at a flat monthly rate, and brand-name Zepbound runs <strong>$1,249 cash (<a href="/weight-loss/reviews/altrx">altRx</a>)</strong> or potentially much less through <strong><a href="/weight-loss/reviews/ro">ro</a> with insurance</strong>. Whatever you pick, stay inside the licensed system: real prescription, real pharmacy, published price. For the wider medication picture, see <a href="/weight-loss/articles/glp1-weight-loss-medications-guide">GLP-1 weight loss medications compared</a>, and for drugs still in trials, <a href="/weight-loss/articles/next-generation-weight-loss-drugs">next-generation weight loss drugs</a>. This article is general information, not medical advice - a licensed provider decides whether tirzepatide is appropriate for you.',
      },
    ],
  },
  {
    slug: "zepbound-price-online",
    title: "Zepbound Price Online (2026): $1,249 Brand vs $89 Compounded",
    description:
      "Zepbound online at verified prices: $1,249/month cash at altRx, $1,599 at welludr, KwikPens from $299 first month plus membership at ro, compounded from $89.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-10-05",
    updatedAt: "2026-11-22",
    heroColor: "#EDF2F8",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Brand-name Zepbound online, cash: $1,249/month at altRx (flat, Buy Now, Pay Later available) and $1,599/month at welludr - both the providers' own published prices, verified by us.",
      "Ro sells Zepbound KwikPens from $299 for the first month, then $399-449/month, plus its Body membership ($39 the first month, then $74-$149/month). Because Ro bills the medication separately, insurance can apply where your plan covers Zepbound.",
      "Compounded tirzepatide - the same active ingredient, prepared by a 503A pharmacy - runs a verified $65-$299/month (the $65 is a promotional price, read Nov 26, 2026) across seven licensed providers. It is not an FDA-approved product, which is the trade-off behind the price.",
      "Every route requires a prescription from a licensed provider. Zepbound is FDA-approved for chronic weight management; in the SURMOUNT-1 trial, tirzepatide produced up to 22.5% average body-weight loss.",
    ],
    sections: [
      {
        heading: "What does Zepbound cost online? Verified prices",
        body: '<div class="qa"><strong>The short answer</strong>Brand-name Zepbound online, paid in cash, is $1,249 a month at altRx and $1,599 at welludr, both the providers\' own published prices verified by us. Ro sells Zepbound KwikPens from $299 for the first month, then $399 to $449, plus its Body membership, and because it bills the medication separately insurance can apply where your plan covers Zepbound. Compounded tirzepatide, the same active ingredient from a 503A pharmacy, runs a verified $65 to $299 a month (the $65 is a promotional price, read Nov 26, 2026) and is not an FDA-approved product.</div>Three providers we track sell brand-name Zepbound online, and eight sell compounded tirzepatide. These are their own published prices at our last verification - brand-name rows from the <a href="/weight-loss/glp1-weight-loss-statistics">price index</a> (verified October 16, 2026), Ro\'s from its published pricing in August 2026:<table><thead><tr><th>Route</th><th>Provider</th><th>Monthly price</th><th>What it includes / the condition</th></tr></thead><tbody><tr><td>Brand Zepbound, cash</td><td><a href="/weight-loss/reviews/altrx">altRx</a></td><td><strong>$1,249</strong></td><td>Flat price, no membership; licensed-provider review; Buy Now, Pay Later available</td></tr><tr><td>Brand Zepbound, cash</td><td><a href="/weight-loss/reviews/wellmedr">welludr</a></td><td><strong>$1,599</strong></td><td>Brand-name shelf alongside its $35/$65 (promotional prices, read Nov 26, 2026) compounded plans; also lists Ozempic at $1,399</td></tr><tr><td>Brand Zepbound, pen</td><td><a href="/weight-loss/reviews/ro">Ro</a></td><td><strong>from $299</strong> first month, then $399-449</td><td>Zepbound KwikPen billed separately from the Ro Body membership ($39 first month, then $74-$149/month); insurance can apply to the medication where covered</td></tr><tr><td>Compounded tirzepatide</td><td>welludr</td><td><strong>$65</strong> (promotional price, read Nov 26, 2026)</td><td>Monthly Plan as labeled on its page; same price at every dose</td></tr><tr><td>Compounded tirzepatide</td><td><a href="/weight-loss/reviews/embody">embody</a></td><td><strong>$99</strong></td><td>Flat monthly rate; free expedited delivery; partial refund if not approved</td></tr><tr><td>Compounded tirzepatide</td><td>altRx</td><td><strong>$149</strong></td><td>Flat at every dose, reg. $299 (altRx)</td></tr><tr><td>Compounded tirzepatide</td><td>Sprout · SHED</td><td><strong>from $149 · $299</strong></td><td>12-month plan, $199 monthly (Sprout); 30% off month one (SHED, read Nov 26, 2026)</td></tr></tbody></table>TrimRx is left out of the tirzepatide rows: it publishes no per-drug price we could read on Nov 26, 2026 (plans from $149). Prices change - promotions end and plan terms move - so confirm at checkout. The compounded ladder in full, with conditions, is in our <a href="/weight-loss/articles/best-tirzepatide-online">best tirzepatide online</a> guide.',
      },
      {
        heading: "Why is there such a gap between $1,249 and $89?",
        body: 'Both contain tirzepatide. Zepbound is Eli Lilly\'s FDA-approved product: manufactured, inspected and labelled as a finished drug, which is what <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-new-medication-chronic-weight-management" target="_blank" rel="noopener">FDA approval for chronic weight management</a> means. Compounded tirzepatide is prepared by a <a href="https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" target="_blank" rel="noopener">state-licensed 503A pharmacy</a> for an individual prescription; it is a legal, regulated channel, but the FDA does not review each pharmacy\'s output, so the pharmacy\'s standards are what you are trusting. The brand premium is the finished-product status, the manufacturer\'s quality system and the pen device - not a different molecule. That is why the compounded price sits at roughly a tenth of the brand price, and why the question to ask a compounded provider is which pharmacy fills the vial. Our <a href="/weight-loss/articles/compounded-semaglutide-vs-brand-name">compounded vs brand-name</a> guide covers the trade-offs in depth.',
      },
      {
        heading: "Can insurance bring the Zepbound price down?",
        body: 'Only through a route that bills the medication separately. altRx and welludr sell brand Zepbound as a cash price. Ro sells the Zepbound KwikPen as its own line item next to the membership, which is what lets a plan that covers Zepbound for weight management pay its share - and where it does, Ro\'s route can cost far less than any cash price on this page. Coverage for weight-loss use is plan-specific and usually gated by prior authorization (BMI thresholds, documented conditions), and many plans still exclude it. Check your formulary before choosing a route; our <a href="/weight-loss/articles/glp1-with-insurance">GLP-1 with insurance guide</a> walks through exactly how.',
      },
      {
        heading: "Zepbound vs Wegovy prices online",
        body: 'If you are comparing the two brand-name weight-loss injections, the published ladders run in parallel: altRx lists Wegovy at $1,579/month next to Zepbound at $1,249, Sprout lists Wegovy at $1,799, and Ro sells the Wegovy pill from $149 for the first month (then up to $299) plus membership. In trials, tirzepatide (Zepbound) produced up to 22.5% average body-weight loss versus roughly 15% for semaglutide (Wegovy), which is why Zepbound carries the higher demand. Head-to-head on efficacy, dosing and price: <a href="/weight-loss/articles/zepbound-vs-wegovy">Zepbound vs Wegovy</a>.',
      },
      {
        heading: "Which Zepbound route is cheapest for you?",
        body: 'Work down your situation. <strong>Insurance covers Zepbound for weight management:</strong> Ro, because the pen is billed separately and your plan can pay its share. <strong>Paying cash and you want the brand product:</strong> altRx at $1,249 flat, with Buy Now, Pay Later if you need to spread it. <strong>Paying cash and the molecule matters more than the label:</strong> compounded tirzepatide from $65 (promotional price, read Nov 26, 2026) or $99 flat (embody). <strong>Not sure you will stay on it:</strong> a flat monthly compounded rate is the cheapest way to find out before committing to a brand price. Whatever you pick, stay inside the licensed system - a licensed-provider review, a named pharmacy and a published price.',
      },
      {
        heading: "The verdict",
        body: 'The Zepbound price online in 2026 is <strong>$1,249/month cash at altRx</strong>, <strong>$1,599 at welludr</strong>, or <strong>from $299 the first month plus membership at Ro</strong>, where insurance can apply. The same active ingredient as compounded tirzepatide runs <strong>$65-$299/month</strong> (the $65 is a promotional price, read Nov 26, 2026) through licensed telehealth providers, without FDA-approved product status. All of these are prescription routes; a licensed provider decides whether tirzepatide is appropriate for you. This article is general information, not medical advice.<p>When the price is the obstacle, see the <a href="/weight-loss/articles/best-mounjaro-alternatives">best Mounjaro and Zepbound alternatives</a>.</p>',
      },
    ],
  },
  // Bridge articles: route weight-loss authority into the TRT and
  // online-therapy verticals, mirroring the ozempic-hair-loss bridge that
  // preceded hair-loss becoming the first new vertical to earn impressions.
  {
    slug: "testosterone-and-weight-loss",
    title: "Testosterone and Weight Loss: The Two-Way Link (2026)",
    description:
      "Low testosterone and excess weight feed each other - improving either can improve both. How the link works, what GLP-1 users should know, and when to test.",
    category: "Science",
    readTime: "7 min read",
    publishedAt: "2026-08-31",
    updatedAt: "2026-09-15",
    heroColor: "#EEF2F7",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "The relationship runs both ways: carrying significant excess weight is associated with lower testosterone, and low testosterone makes fat easier to gain and muscle harder to keep.",
      "Meaningful weight loss - by any method, GLP-1s included - can improve testosterone levels for many men; it is one of the most effective non-prescription levers.",
      "Symptoms overlap heavily (low energy, low drive, stubborn weight), which is why testing beats guessing - modern TRT providers start with at-home lab work.",
      "If you are losing weight on a GLP-1, protecting muscle with protein and resistance training matters for hormones too, not just appearance.",
    ],
    sections: [
      {
        heading: "How are testosterone and body weight connected?",
        body: '<div class="qa"><strong>The short answer</strong>The link runs both ways: carrying significant excess weight is associated with lower testosterone, because fat tissue converts testosterone into estrogen, and low testosterone makes fat easier to gain and muscle harder to keep. Meaningful weight loss by any method, GLP-1s included, can improve testosterone for many men. The symptoms overlap heavily, so testing beats guessing, and on a GLP-1 protecting muscle with protein and resistance training matters for hormones too.</div>In both directions, which is what makes the topic confusing. Fat tissue is hormonally active: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11745839/" target="_blank" rel="noopener">it converts testosterone into estrogen</a>, so the more excess fat a man carries, the more downward pressure on his testosterone. And the loop closes from the other side - lower testosterone shifts body composition toward fat and away from muscle, makes training feel harder, and drags energy down, all of which make weight easier to gain. Neither side of the loop is destiny; the practical point is that the two problems are rarely separate, and improving either one tends to help the other.',
      },
      {
        heading: "Does losing weight raise testosterone?",
        body: 'For many men carrying significant excess weight - yes, meaningfully. Weight loss reduces the fat tissue doing the testosterone-to-estrogen conversion, and improvements are commonly seen as weight comes down, whichever method got you there. That makes weight loss one of the most effective things a man can do for his hormones without a prescription. The honest caveat: it is not universal, the size of the effect varies person to person, and men whose levels are low for reasons unrelated to weight will not fix them on the scale alone - which is where testing comes in.',
      },
      {
        heading: "I'm on a GLP-1 - what does this mean for me?",
        body: 'Two things. First, good news: the weight you are losing is likely helping your hormonal picture, not hurting it. Second, a caution we cover in depth in our <a href="/weight-loss/articles/exercise-while-on-glp1-medication">muscle-loss guide</a>: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13303403/" target="_blank" rel="noopener">rapid weight loss takes muscle along with fat</a> unless you defend it, and muscle matters for metabolic and hormonal health. The defense is unglamorous - adequate protein and resistance training through the loss - and it is worth doing for reasons beyond the mirror.',
      },
      {
        heading: "When does testing for low testosterone make sense?",
        body: 'When the symptoms persist after the weight story is moving in the right direction - or when they are severe regardless. The overlap is the trap: low energy, low drive, poor recovery, stubborn fat can be a weight problem, a testosterone problem, or both, and guessing from symptoms alone is unreliable. Testing settles it with a blood panel. The modern route is convenient: telehealth TRT providers like <a href="/trt/reviews/maximus">Maximus</a> start with at-home lab work reviewed by a licensed clinician - our <a href="/trt">TRT provider comparison</a> covers the options, and the <a href="/trt/articles/low-testosterone-symptoms">low-testosterone symptoms guide</a> is the right primer. As always: a licensed provider interprets your numbers and decides whether treatment is appropriate - normal ranges vary by age and lab.',
      },
      {
        heading: "The bottom line",
        body: 'Weight and testosterone are a system, not two separate problems. If you are significantly overweight with low-T symptoms, weight loss is the highest-leverage first move - and GLP-1 treatment from <a href="/weight-loss">verified providers from $35/month (promotional price, read Nov 26, 2026)</a> is the most effective tool most people have for it. If symptoms persist as the weight comes down, test instead of guessing: <a href="/trt">online TRT providers</a> make the lab work and the clinical review straightforward. This article is general information, not medical advice.',
      },
    ],
  },
  {
    slug: "emotional-eating-and-weight-loss",
    title: "Emotional Eating: When Therapy Beats Medication (2026)",
    description:
      "GLP-1s quiet appetite but don't touch why you eat when you're not hungry. How emotional eating works, where medication stops, and when therapy fills the gap.",
    category: "Wellness",
    readTime: "7 min read",
    publishedAt: "2026-08-31",
    updatedAt: "2026-09-15",
    heroColor: "#F2EFF7",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "GLP-1 medications reduce hunger signals - but emotional eating is not driven by hunger, which is why it can persist even on medication.",
      "Stress, boredom and difficult feelings are the common triggers; the eating works as short-term relief, which is exactly what makes the pattern self-reinforcing.",
      "Medication and therapy are not competitors - the medication handles the appetite side while therapy works on the triggers, and many people need both.",
      "Online therapy has made this accessible: platforms like BetterHelp and Talkspace match you with licensed therapists, and insurance now covers more of it than most people think.",
    ],
    sections: [
      {
        heading: "Why am I still eating when the medication killed my appetite?",
        body: '<div class="qa"><strong>The short answer</strong>GLP-1 medications quiet hunger signals, but emotional eating is not driven by hunger, which is why it can persist on medication. Stress, boredom and difficult feelings are the common triggers, and the eating works as short-term relief, which is what makes the pattern stick. Medication and therapy are not competitors: the medication handles appetite while therapy works on the triggers, and online platforms such as BetterHelp and Talkspace have made that accessible.</div>Because hunger was never the whole story. GLP-1s are remarkably good at what they actually do - quieting the body\'s hunger signaling and <a href="https://www.health.harvard.edu/mind-and-mood/beyond-appetite-suppression" target="_blank" rel="noopener">food noise</a>. But eating in response to stress, boredom, loneliness or a hard day is not triggered by hunger; it is triggered by the feeling, and it works - briefly - which is why the pattern sticks. People on GLP-1s often describe this discovery in exactly these words: the appetite is gone, and they still find themselves in the kitchen at 10pm after a bad day. That is not a medication failure and it is not a willpower failure. It is a different problem, with a different tool.',
      },
      {
        heading: "What actually helps with emotional eating?",
        body: 'The honest answer is working on the trigger side, not just the food side - and this is squarely therapy territory. A therapist helps you map what actually sends you to food, build responses to those moments that are not eating, and unhook the shame spiral that usually follows a lapse (and drives the next one). This is skills work, not lying-on-a-couch work, and it is one of the areas where structured talk therapy has the clearest practical payoff. Self-directed steps help too - noticing patterns, delaying, substituting - but if the pattern has years behind it, working with someone tends to move faster than working alone.',
      },
      {
        heading: "Should I do therapy and medication at the same time?",
        body: 'They solve different halves of the same problem, so combining them is logical, not redundant: the medication turns down biological hunger while therapy works on the emotional triggers that medication cannot reach. For a lot of people this combination is what finally makes the change durable - the medication creates the space, and the therapy fills it with something that lasts after the pattern is broken. If medication alone has stalled for you and the stall looks emotional rather than biological, that is the clearest sign the missing piece is on the therapy side.',
      },
      {
        heading: "How does online therapy actually work?",
        body: 'The mechanics have gotten genuinely convenient: platforms match you with a licensed therapist and sessions happen by video, phone or messaging. <a href="/online-therapy/reviews/betterhelp">BetterHelp</a> matches most people with a therapist within about 2 days and now accepts insurance, with copays from around $23/session; <a href="/online-therapy/reviews/talkspace">Talkspace</a> works with many insurance plans and reports a $0 copay for most insured members. Our <a href="/online-therapy">online therapy comparison</a> ranks the major platforms honestly - verified ratings included - and the <a href="/online-therapy/articles/online-therapy-that-takes-insurance">insurance guide</a> covers the coverage question in depth. If you are in crisis or having thoughts of self-harm, skip the platforms and call or text 988 (the Suicide & Crisis Lifeline) - it is free and available 24/7.',
      },
      {
        heading: "The bottom line",
        body: 'If you eat for reasons that are not hunger, medication alone was never going to be the whole answer - and knowing that early saves months of frustration. Use each tool for its job: <a href="/weight-loss">GLP-1 treatment</a> for the biological side, <a href="/online-therapy">therapy</a> for the patterns, and both together when both problems are real. This article is general information, not medical advice.',
      },
    ],
  },
  {
    slug: "glp1-true-cost-month-1-vs-year-one",
    image: "/article-images/glp1-true-cost-month-1-vs-year-one.webp",
    imageAlt: "Couple at a kitchen table with a laptop, budgeting the month-one versus year-one cost of GLP-1 treatment",
    title: "What Will I Really Pay for a GLP-1? Month 1 to Year One",
    description:
      "The real cost of online GLP-1 treatment at verified prices: month 1, what you keep paying at your dose, and what year one adds up to, provider by provider.",
    category: "Guide",
    readTime: "8 min read",
    publishedAt: "2026-10-08",
    updatedAt: "2026-10-08",
    heroColor: "#EEF3F8",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "The number that matters is the price you keep paying, not the first-month price. Most providers we track charge one flat price at every dose; several list a sale or promotional price, and several charge less per month on a longer plan.",
      "Year one for compounded semaglutide runs from $420 (welludr's $35 promotional price x 12) to roughly $1,800-$2,400 at the month-to-month providers, at the prices verified in our index. Tirzepatide runs about $500-$1,200 more.",
      "The month-2 jump that fills review pages comes from three pricing shapes: an intro price that ends, a membership billed next to the drug, and a prepaid bundle that renews. All three are visible before you pay if you know where to look.",
      "Every figure on this page is derived from our verified price index and carries its verification date. Prices change monthly; the index and its change log are the live record.",
    ],
    sections: [
      {
        heading: "Why is the first-month price the wrong number?",
        body:
          "<div class=\"qa\"><strong>The short answer</strong>The number that matters is the price you keep paying at your maintenance dose, not the first-month price. Most providers we track charge one flat price at every dose; several list a sale or promotional price, and several charge less per month on a longer plan. At the prices in our verified index, year one of compounded semaglutide runs from $420 on welludr's $35 promotional price (read Nov 26, 2026) to roughly $1,800 to $2,400 at the month-to-month providers, and tirzepatide about $500 to $1,200 more.</div>Ask a hundred people what their GLP-1 costs and most will quote the number from the sign-up page. That number is right for one month. The price that decides whether you can stay on treatment is the one you pay in month 4, month 9 and month 12, at the dose your clinician settles you on - and across the providers we track it is sometimes the same as month 1, sometimes double. Three pricing shapes produce the gap. An <strong>introductory price</strong> that ends after the first month or two. A <strong>membership or subscription fee</strong> billed next to the medication, so the drug price you saw was never the whole bill. And a <strong>prepaid bundle</strong> that charges the year up front and renews. None of these is hidden, exactly; they are just not the number in the headline. This page puts the number in the headline. Every price below is the provider's own published figure as verified in our <a href=\"/weight-loss/glp1-weight-loss-statistics\">price index</a>, and every change we have logged is in the <a href=\"/weight-loss/glp1-price-changes\">price-change feed</a>.",
      },
      {
        heading: "What do you really pay for compounded semaglutide: month 1, maintenance and year one?",
        body:
          "Sorted by year one, lowest first. \"What you keep paying\" is the price the provider publishes for every month after the first, at every dose. Where a provider lists a promotional price next to a struck regular price, we show both, because the page we verified doesn't say when the promotion ends." +
          trueCostTable("semaglutide") +
          "Two rows deserve a sentence each. <a href=\"/weight-loss/reviews/wellmedr\">welludr</a>'s $35 (promotional price, read Nov 26, 2026) is the floor of the market, and it is a promotional price: the plan terms are the thing to read before you sign. <a href=\"/weight-loss/reviews/healthrx\">HealthRx</a>'s $139 is its month-to-month price; a $39 first month, then $125, requires a 3-month agreement, and 6- and 12-month agreements are $115 and $105 a month (read Dec 6, 2026). The flat monthly rows - embody, altRx, DirectMeds, TrimRx - are the ones where month 4 genuinely costs what month 1 did.",
      },
      {
        heading: "What do you really pay for compounded tirzepatide?",
        body:
          "Same method, same sort. Tirzepatide costs more at every provider; the shape of each provider's pricing is the same as its semaglutide row." +
          trueCostTable("tirzepatide") +
          "If you are choosing between the two molecules, <a href=\"/weight-loss/articles/tirzepatide-vs-semaglutide\">tirzepatide vs semaglutide</a> covers the trial results; this page only covers the money. The cheapest tirzepatide year at a verified published price is welludr's $780 ($65 x 12, a promotional price on a Monthly Plan, read Nov 26, 2026); <a href=\"/weight-loss/reviews/embody\">embody</a>'s year at its flat monthly rate is $1,188 if its $99 sale price holds all year.",
      },
      {
        heading: "Where does the month-2 price jump come from?",
        body:
          "Reading the two tables, the jump shows up in exactly three places. <strong>Promotional prices with no published end date</strong>: altRx and Medvi both list a struck regular price roughly double the current one. altRx has extended its promotion repeatedly - our change log records two extensions in September alone - but \"extended so far\" is not \"permanent\", so budget for the regular price and treat the promo months as savings. <strong>Month-one discounts</strong>: SHED's site shows 30% off the first month only (read Nov 26, 2026), which on $199 is $139.30 for month one and $199 after. <strong>Membership models</strong>: the providers in this index bill one all-in price, but brand-name routes often don't. <a href=\"/weight-loss/reviews/ro\">Ro</a>, for example, sells the Zepbound KwikPen from $299 for the first month, then $399-449, plus a separate Body membership of $39 the first month and $74-$149 after - two line items that both step up after month 1. The full brand-name picture is in <a href=\"/weight-loss/articles/zepbound-price-online\">what Zepbound costs online</a>. The test before you pay is simple: find the sentence that says what month 2 costs. If the page doesn't have one, ask support and keep the reply.",
      },
      {
        heading: "Are prepaid GLP-1 plans worth it?",
        body:
          "Prepaying buys the lowest per-month figure in the table and removes the month-2 question entirely - the price can't change because you already paid it. What it adds is a different risk: the money is gone whether or not the shipments arrive, and whether or not the medication suits you. Before any prepaid or 12-month plan, read <a href=\"/weight-loss/articles/before-you-prepay-glp1\">the five questions to ask before you prepay</a>. Our general rule: pay monthly for the first two or three cycles, see whether the provider ships on time and answers when you write, then decide whether a longer plan is worth the discount.",
      },
      {
        heading: "How to use these numbers",
        body:
          "Pick your drug, find the row whose <em>year one</em> fits your budget, then check two things the price can't tell you: whether the provider ships on time - the <a href=\"/weight-loss/glp1-provider-comparison\">provider comparison</a> sets each provider's published shipping promise side by side - and whether someone answers when something goes wrong, which the same page covers. Our <a href=\"/weight-loss/cheapest-glp1\">cheapest GLP-1 ranking</a> and <a href=\"/weight-loss/how-to-choose-a-glp1-provider\">12-point provider checklist</a> cover the rest. All of these treatments require a prescription from a licensed clinician, who decides whether and what to prescribe; this page is about cost, not medical suitability. Run your own numbers in the <a href=\"/weight-loss/glp1-cost-calculator\">GLP-1 cost calculator</a>: pick the medication and months, and it totals every verified price with the regular price alongside each promotion. ",
      },
    ],
  },
  {
    slug: "before-you-prepay-glp1",
    title: "Before You Prepay for a GLP-1 Plan: 5 Refund Questions",
    description:
      "Prepaid and 12-month GLP-1 plans cost less per month, but the money is paid before shipments arrive. Five questions to settle first.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-10-08",
    updatedAt: "2026-10-08",
    heroColor: "#F6F0EA",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Prepaying buys a lower per-month price and removes the month-2 surprise. What it adds is that your money is committed before you know whether the provider ships on time or answers messages.",
      "Five things can go wrong with a prepaid plan: being charged before a clinician visit, a plan that renews without notice, a cancellation that doesn't stick, third-party financing that keeps billing, and a refund that never comes.",
      "Every one of those is a question you can ask before paying. If a provider can't answer in writing, pay monthly instead.",
      "Verified prepaid examples in our index: Sprout bills its 12-month semaglutide plan upfront ($1,188 for a 52-week supply); SHED's money-back guarantee is conditional on losing 5% in 120 days.",
    ],
    sections: [
      {
        heading: "Why this page exists",
        body:
          "<div class=\"qa\"><strong>The short answer</strong>Prepaying buys a lower per-month price and removes the month-two surprise, but your money is committed before you know whether the provider ships on time or answers messages. Five things can go wrong with a prepaid plan: a charge before a clinician visit, a plan that renews without notice, a cancellation that does not stick, third-party financing that keeps billing, and a refund that never comes. Each is a question you can ask in writing first; if a provider cannot answer, pay monthly instead.</div>The cheapest numbers in our <a href=\"/weight-loss/glp1-weight-loss-statistics\">price index</a> come with conditions: welludr's $35 (promotional price, read Nov 26, 2026) semaglutide is on its Monthly Plan, and Sprout's $99 is a $1,188 year billed upfront. Those are real savings. They also put your money at risk in a specific way, which is why the question is not whether prepaying is good or bad but what you need to know first.<p>One more risk to weigh in Nov 2026: the FDA has named the semaglutide/B12 co-formulation as an apparent copy at one large pharmacy and proposed closing the 503B bulk route. What that means for a prepaid compounded plan (not FDA-approved) is set out, with dates, in <a href=\"/weight-loss/articles/compounded-semaglutide-going-away\">is compounded semaglutide going away?</a></p>",
      },
      {
        heading: "Question 1: When exactly am I charged, and what have I received by then?",
        body:
          "The earliest thing that can go wrong is being billed before any clinician contact. That is not unusual in telehealth - approval often comes from a form review, and the charge follows approval - but it means the first thing you receive for your money is a prescription decision, not a visit. Ask: is the charge taken at sign-up, at approval, or at shipment, and what happens to it if the clinician declines to prescribe? A clear answer exists at the better providers; bmiMD, for example, publishes a money-back guarantee if you are not approved.",
      },
      {
        heading: "Question 2: Is this a prepaid bundle, and what is refundable if shipments stop?",
        body:
          "This is the question that separates \"cheap\" from \"cheap if everything goes right\". If a provider charges you and a shipment never arrives, on a monthly plan that costs one month. On a prepaid year it can cost the year. Ask, in writing: if a shipment is more than two weeks late, what happens to that month's charge? If I stop treatment on medical advice, what is refunded? Where a guarantee exists, read its conditions - SHED's is \"lose 5% in 120 days or your money back\", which is concrete but conditional. Where no refund policy is published, assume there isn't one.",
      },
      {
        heading: "Question 3: How do I cancel, and will I get written confirmation?",
        body:
          "Cancelling is where good and bad providers separate most sharply. The good version is an agent who cancels or pauses a plan on request and confirms it in writing; the bad version is a cancellation by phone with no confirmation email. The test: can you cancel inside the portal yourself, and does the provider send a confirmation you can keep? If cancellation is phone-only and unconfirmed, you are relying on their records, not yours.",
      },
      {
        heading: "Question 4: Does the plan renew, and will I be told before it does?",
        body:
          "A 12-month plan that quietly becomes a 24-month one is the most expensive surprise on this page. The question applies everywhere: what is the term, what triggers renewal, how many days' notice do you get, and can you switch renewal off in the portal now, before you need to?",
      },
      {
        heading: "Question 5: Who else is billing me?",
        body:
          "Financing is the piece people forget. Several providers offer Buy Now, Pay Later - altRx lists it on its pricing page - and a financing company is a separate contract. Cancelling the medication does not automatically cancel the loan, and the two companies may not talk to each other. If you finance, you need two confirmations. And if a provider's support is automated, factor that in before you prepay anything. Our <a href=\"/weight-loss/glp1-provider-comparison\">provider comparison</a> covers how each provider handles support.",
      },
      {
        heading: "The rule we would follow",
        body:
          "Pay monthly for the first two or three cycles. In that time you learn the three things no pricing page tells you: whether shipments arrive when promised (the <a href=\"/weight-loss/glp1-provider-comparison\">provider comparison</a> sets each provider's published shipping promise side by side), whether a person answers when you write, and whether the medication suits you at all. Then, if the provider has earned it, take the longer plan and the discount. The full month-1-to-year-one math for every provider is in <a href=\"/weight-loss/articles/glp1-true-cost-month-1-vs-year-one\">what you will really pay</a>; the <a href=\"/weight-loss/how-to-choose-a-glp1-provider\">12-point provider checklist</a> covers everything beyond billing. A licensed clinician decides whether treatment is appropriate; this page is about protecting your money, not your prescription.",
      },
    ],
  },
  {
    slug: "what-100-to-200-a-month-gets-you-glp1",
    title: "What $100 to $200 a Month Gets You in GLP-1 Treatment (2026)",
    description:
      "Every verified GLP-1 option sorted by what you keep paying: under $100, $100-$150, $150-$200 and above, with what each tier buys in shipping and support.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-10-08",
    updatedAt: "2026-10-08",
    heroColor: "#EEF5F0",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "At verified published prices, $100 a month buys compounded semaglutide from several licensed providers; $150 buys compounded tirzepatide from the cheapest ones; $200 buys the all-inclusive and coaching-led programs.",
      "Above $200 the choice becomes brand-name: Lilly's Foundayo pill lists from $149 a month at the lowest dose and up to $349 at the highest, and brand injections run from roughly $1,150 a month cash at the providers we track.",
      "Within each tier the price buys different things - expedited cold-chain shipping, unlimited clinician check-ins, a dietician, a money-back guarantee - so the tier is where to start, not where to stop.",
      "Every figure is derived from our verified price index and dated. Compounded products are not FDA-approved; brand-name products are.",
    ],
    sections: [
      {
        heading: "How we sorted this",
        body:
          "<div class=\"qa\"><strong>The short answer</strong>At verified published prices, $100 a month buys compounded semaglutide from several licensed providers, $150 buys compounded tirzepatide from the cheapest ones, and $200 buys the all-inclusive and coaching-led programs. Above $200 the choice becomes brand-name: Lilly's Foundayo pill lists from $149 a month at the lowest dose to $349 at the highest, and brand injections run from roughly $1,150 a month cash. Within each tier the price buys different things, so the tier is where to start, not where to stop.</div>Each provider is placed by the price you keep paying - the maintenance price at the dose you stay on, not the first-month price - exactly as our <a href=\"/weight-loss/articles/glp1-true-cost-month-1-vs-year-one\">month 1 vs year one</a> page derives it from the <a href=\"/weight-loss/glp1-weight-loss-statistics\">price index</a>. Promotional prices are labelled with the regular price beside them; prepaid plans are shown as the monthly average with the checkout total. Compounded semaglutide and tirzepatide are listed separately because the same provider usually charges $30-$150 more for tirzepatide. All of these are compounded products: prepared by a licensed pharmacy from the same active ingredient as the brand drug, not FDA-approved themselves - the distinction is explained in <a href=\"/weight-loss/articles/compounded-semaglutide-vs-brand-name\">compounded vs brand-name</a>.",
      },
      {
        heading: "What does $100-$200 a month buy in compounded semaglutide?",
        body:
          budgetList("semaglutide") +
          "What the tiers buy, beyond the molecule. Under $100 you are choosing between the lowest price (welludr), a flat monthly rate with free expedited cold-chain delivery (embody), a flat price plus a brand-name shelf (altRx), and an all-inclusive promo that includes dietician and coaching (Medvi, while the promotion holds). $100-$150 adds HealthRx ($139 month to month; $125 after a $39 first month on a 3-month agreement) and TrimRx's unlimited provider check-ins. $150-$200 is where coaching-led programs with a money-back guarantee (SHED) and the all-inclusive regular price (Medvi) sit. DirectMeds lists sublingual semaglutide at $249.",
      },
      {
        heading: "What does $100-$200 a month buy in compounded tirzepatide?",
        body:
          budgetList("tirzepatide") +
          "Tirzepatide is the molecule most buyers say they would pick if they could pick one, and the tiers shift up accordingly: under $100 there is one option, on a 12-month plan; the real choice at $100-$150 is between embody's flat monthly rate and the other flat-price providers; and the coaching-led and all-inclusive programs sit above $150. The clinical case for choosing one molecule over the other is in <a href=\"/weight-loss/articles/tirzepatide-vs-semaglutide\">tirzepatide vs semaglutide</a> and the full tirzepatide ranking in <a href=\"/weight-loss/articles/best-tirzepatide-online\">best tirzepatide online</a>.",
      },
      {
        heading: "What does more than $200 a month buy?",
        body:
          "Above the compounded tiers the options change kind, not just price. <strong>Brand-name pills.</strong> Eli Lilly's Foundayo (orforglipron), FDA-approved in April 2026, is sold through LillyDirect at published self-pay prices of <a href=\"https://www.scientificamerican.com/article/how-eli-lillys-new-glp-1-pill-stacks-up-against-wegovy-and-other-weight-loss/\" target=\"_blank\" rel=\"noopener\">$149 a month for the lowest dose up to $349 for the highest</a>, with a $25 price for commercially insured patients using its savings card. Ro sells the Wegovy pill from $149 for the first month, then up to $299, plus membership. <strong>Brand-name injections.</strong> At the providers we track, cash prices for Ozempic, Zepbound and Wegovy run from $1,149 to $1,799 a month - the detail is in <a href=\"/weight-loss/articles/zepbound-price-online\">what Zepbound costs online</a>. <strong>Insurance and Medicare.</strong> Both can change the brand-name math entirely: <a href=\"/weight-loss/articles/lost-insurance-coverage-zepbound-wegovy\">if you have, or have lost, coverage</a>, and <a href=\"/weight-loss/articles/glp1-after-65-medicare\">Medicare's $50 option for people 65 and over</a>.",
      },
      {
        heading: "What can't you buy at any price?",
        body:
          "Two things are not for sale at any price here. The first is \"research peptides\" sold online without a prescription at $10-$35 a month, labelled not for human use; they are not a cheaper tier, they are a different thing, and <a href=\"/weight-loss/retatrutide-weight-loss\">our retatrutide page</a> explains why. The second is a guarantee that the medication will work for you: results vary, side effects are real, and a licensed clinician decides whether you are a candidate at all - <a href=\"/weight-loss/articles/who-qualifies-for-glp1-weight-loss\">who qualifies</a> covers the criteria.",
      },
      {
        heading: "Choosing within your tier",
        body:
          "Once the price fits, the differences that decide whether you stay on treatment are the ones price doesn't show: whether shipments arrive when promised, and whether someone answers. We compare both on the <a href=\"/weight-loss/glp1-provider-comparison\">provider comparison</a> page. Read it for the providers in your tier, then the <a href=\"/weight-loss/articles/before-you-prepay-glp1\">five questions before you prepay</a> if the cheapest option is a longer plan.",
      },
    ],
  },
  {
    slug: "lost-insurance-coverage-zepbound-wegovy",
    title: "Lost Coverage for Zepbound or Wegovy? Your Options (2026)",
    description:
      "When a plan drops Zepbound or Wegovy, five routes remain: appeal, manufacturer savings, Medicare's $50 option, brand-name cash by telehealth, or compounded.",
    category: "Guide",
    readTime: "8 min read",
    publishedAt: "2026-10-08",
    updatedAt: "2026-10-08",
    heroColor: "#F1EEF6",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Losing coverage for a weight-loss GLP-1 is common: many plans cover these drugs for diabetes but not for weight management, and prior-authorization denials and formulary changes happen mid-treatment.",
      "Five routes remain. Appeal or re-authorize. Use the manufacturer's savings card or direct-pay price (Foundayo lists $149-$349 a month self-pay; $25 with commercial insurance). If you are on Medicare, the GLP-1 Bridge pilot charges a flat $50 a month for Wegovy, Zepbound KwikPen and Foundayo through December 2027. Buy brand-name for cash through telehealth ($1,149-$1,799 a month at the providers we track). Or switch to a compounded version at $35-$299 a month (the $35 is a promotional price, read Nov 26, 2026).",
      "Switching routes does not have to mean restarting your dose - but only a licensed clinician can transfer a dose, and compounded products are not FDA-approved.",
      "Prices are the providers' and manufacturers' own published figures at our last verification; program rules change, so re-check before deciding.",
    ],
    sections: [
      {
        heading: "What exactly did you lose: a denial or a formulary change?",
        body:
          "<div class=\"qa\"><strong>The short answer</strong>Five routes remain when a plan drops Zepbound or Wegovy. Appeal or re-authorize. Use the manufacturer's savings card or direct-pay price, with Foundayo listed at $149 to $349 a month self-pay. If you are on Medicare, the GLP-1 Bridge pilot charges a flat $50 a month for Wegovy, the Zepbound KwikPen and Foundayo through December 2027. Buy brand-name for cash through telehealth at $1,149 to $1,799 a month. Or switch to a compounded version at $35 to $299 a month (the $35 is a promotional price, read Nov 26, 2026), which is not an FDA-approved product. Only a licensed clinician can transfer your dose.</div>A denial letter and a formulary change are different problems. A <strong>prior-authorization denial</strong> means the drug is on your plan but you didn't meet its criteria - BMI thresholds, documented conditions, a prior program - and can often be appealed with better documentation from your prescriber. A <strong>formulary exclusion</strong> means your plan no longer covers the drug for weight management at all, and no appeal fixes that; you need a different route. <strong>A plan change at work or through a new year</strong> is the same as an exclusion until proven otherwise. Our guide to <a href=\"/weight-loss/articles/glp1-with-insurance\">GLP-1s with insurance</a> walks through reading the formulary and the appeal; the rest of this page is for when the answer is no.",
      },
      {
        heading: "Can a manufacturer savings card or direct-pay price replace coverage?",
        body:
          "Both manufacturers sell direct and both publish prices. The clearest example right now is Eli Lilly's Foundayo (orforglipron), the daily pill FDA-approved in April 2026: through LillyDirect it lists <a href=\"https://www.scientificamerican.com/article/how-eli-lillys-new-glp-1-pill-stacks-up-against-wegovy-and-other-weight-loss/\" target=\"_blank\" rel=\"noopener\">$149 a month at the 0.8 mg starting dose, $199 at 2.5 mg, $299 at 5.5 and 9 mg, and $349 at 14.5 and 17.2 mg</a>, or $25 a month for commercially insured patients with its savings card - which can apply even when the plan itself declines to pay. Savings cards for Zepbound and Wegovy exist too, with their own eligibility rules; we haven't verified their current terms, so check the manufacturer's page directly. Direct-pay still requires a prescription from a licensed clinician.",
      },
      {
        heading: "Does Medicare's $50 GLP-1 Bridge apply to you?",
        body:
          "If you are on Medicare, the biggest change of 2026 applies to you. The Medicare GLP-1 Bridge is a CMS pilot that <a href=\"https://www.stlpr.org/npr/2026-05-06/a-new-medicare-option-for-weight-loss-drugs-is-coming-heres-what-to-know\" target=\"_blank\" rel=\"noopener\">runs from July 1, 2026 through December 31, 2027</a> and charges eligible beneficiaries a flat $50 copay at the pharmacy for covered obesity drugs - the Wegovy pill and injection, the Zepbound KwikPen and Foundayo - with the copay staying at $50 as the dose rises. Eligibility runs through clinical criteria and an approval step, and the program is explicitly temporary. Our <a href=\"/weight-loss/articles/glp1-after-65-medicare\">GLP-1s after 65</a> page covers what we could verify and what to ask CMS or your Part D plan.",
      },
      {
        heading: "What does brand-name Zepbound or Wegovy cost for cash online?",
        body:
          "If you want to stay on the exact product you were prescribed, several online providers sell it at a cash price. At our last verification, <a href=\"/weight-loss/reviews/altrx\">altRx</a> lists Zepbound at $1,249 a month and Wegovy at $1,579, <a href=\"/weight-loss/reviews/wellmedr\">welludr</a> Zepbound at $1,599, and <a href=\"/weight-loss/reviews/sprout\">Sprout</a> Wegovy at $1,799; <a href=\"/weight-loss/reviews/ro\">Ro</a> sells the Zepbound KwikPen from $299 for the first month, then $399-449, plus a membership - and because Ro bills the pen as its own line item, a plan that still covers it can pay its share. The full ladder, with what each route includes, is in <a href=\"/weight-loss/articles/zepbound-price-online\">what Zepbound costs online</a>. This is the most expensive route on the page, and the one with no change in product.",
      },
      {
        heading: "Should you switch to a compounded version?",
        body:
          "This is the route most people who lose coverage end up taking, because the arithmetic is stark: compounded semaglutide runs $35-$199 a month and compounded tirzepatide $65-$299 (the $35 and $65 are promotional prices, read Nov 26, 2026) at the licensed providers in our <a href=\"/weight-loss/glp1-weight-loss-statistics\">price index</a>, against $1,149-$1,799 for the brand drugs. The trade-off is just as stark and you should go in knowing it: a compounded product contains the same active ingredient but is prepared by a pharmacy rather than manufactured as an approved drug, it has no trials of its own, insurance never covers it, and the FDA has issued warning letters to dozens of telehealth companies in 2026 over how these products are marketed. <a href=\"/weight-loss/articles/compounded-semaglutide-vs-brand-name\">Compounded vs brand-name</a> lays out the difference honestly; <a href=\"/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule\">503A vs 503B and the 28-day rule</a> explains how to check who actually makes it.",
      },
      {
        heading: "Can you keep your dose when you switch providers?",
        body:
          "The question that worries people most is restarting from the lowest dose after months of titration. It is a clinical question, not a provider policy: a licensed clinician at the new provider reviews your current dose and history and decides whether to continue at that dose or step down, and most telehealth intake forms ask for it. Bring your current prescription and the date of your last injection. The practical steps - timing the switch so you don't run out, what to send, what to ask - are in <a href=\"/weight-loss/switch-from-ozempic\">switching from Ozempic or another GLP-1</a>. What you should not do is bridge the gap with an unregulated \"research peptide\" bought without a prescription; <a href=\"/weight-loss/retatrutide-weight-loss\">here is why</a>.",
      },
      {
        heading: "Which route first",
        body:
          "In order of cost to you: appeal if the drug is still on your formulary; check your manufacturer's savings card and direct price; if you are on Medicare, the $50 Bridge; then decide between brand-name cash and a compounded switch based on your budget and your view of the trade-off. For the budget side, <a href=\"/weight-loss/articles/what-100-to-200-a-month-gets-you-glp1\">what $100-$200 a month gets you</a> sorts every verified option by what you keep paying. None of this replaces your clinician's judgement about whether to continue treatment at all, and prices and program rules on this page change often enough that we date every one of them.",
      },
    ],
  },
  {
    slug: "503a-vs-503b-pharmacy-28-day-rule",
    title: "503A vs 503B Pharmacies & the 28-Day Rule for GLP-1s",
    description:
      "What 503A and 503B mean for compounded GLP-1s, why the shortage ending changed the rules, what the 28-day rule is, and how to spot a legitimate operation.",
    category: "Science",
    readTime: "8 min read",
    publishedAt: "2026-10-08",
    updatedAt: "2026-10-08",
    heroColor: "#EEF2F7",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "503A pharmacies compound for a named patient on a prescription and answer to state pharmacy boards; 503B outsourcing facilities are FDA-registered and inspected, and make larger batches under manufacturing standards.",
      "Semaglutide and tirzepatide are no longer on the FDA shortage list, which closed the bulk-compounding exemption; today a legitimate compounded GLP-1 comes from a licensed pharmacy filling a patient-specific prescription.",
      "The 28-day rule comes from sterile-compounding standards: an opened multi-dose vial is generally assigned a 28-day use period, which is why plans ship monthly and why a vial sized for far longer is a warning sign.",
      "Ask any provider three things: the pharmacy's name and state licence, whether it is 503A or 503B, and the beyond-use date on the vial. In 2026 the FDA sent warning letters to dozens of telehealth companies over marketing claims; the pharmacy question is how you check the product itself.",
    ],
    sections: [
      {
        heading: "Why the pharmacy matters more than the website",
        body:
          "<div class=\"qa\"><strong>The short answer</strong>A 503A pharmacy compounds for a named patient on a prescription and answers to state pharmacy boards; a 503B outsourcing facility is FDA-registered and inspected and makes larger batches under manufacturing standards. Semaglutide and tirzepatide are no longer on the FDA shortage list, which closed the bulk-compounding exemption, so a legitimate compounded GLP-1 today comes from a licensed pharmacy filling a patient-specific prescription. The 28-day rule comes from sterile-compounding standards: an opened multi-dose vial is generally given a 28-day use period, which is why plans ship monthly.</div>An online GLP-1 provider is three things wearing one brand: a website, contracted clinicians who review your form, and a partner pharmacy that actually makes and ships the medication. The first two decide whether you get a prescription; the third decides what is in the vial. Experienced buyers learn to ask about the third first, and the vocabulary they use - 503A, 503B, beyond-use date, the 28-day rule - is the subject of this page. None of it requires a chemistry degree; it requires knowing which questions have checkable answers.<p>For the 2026 enforcement record on both pharmacy types (the September 18, 2026 Empower warning letter under 503A and the April 30, 2026 proposal to keep semaglutide off the 503B bulks list), see <a href=\"/weight-loss/articles/compounded-semaglutide-going-away\">is compounded semaglutide going away?</a></p>",
      },
      {
        heading: "What is a 503A pharmacy?",
        body:
          "Section 503A of the federal Food, Drug and Cosmetic Act covers traditional compounding pharmacies: a licensed pharmacist prepares a medication for a specific, named patient on a valid prescription. These pharmacies are licensed and inspected by their state board of pharmacy, must follow the compounding standards published by the United States Pharmacopeia (USP), and cannot make large batches in advance for general sale. When a telehealth provider says its medication comes from \"a licensed US 503A pharmacy\", this is what it means - and because the prescription is patient-specific, it is the model that fits how these providers work. <a href=\"/weight-loss/reviews/embody\">embody</a>, for example, names US-based 503A pharmacies and LegitScript certification on its page; our <a href=\"/weight-loss/how-to-choose-a-glp1-provider\">12-point checklist</a> treats the named pharmacy as a core check.",
      },
      {
        heading: "What is a 503B outsourcing facility?",
        body:
          "Section 503B, added in 2013, created a second category: outsourcing facilities that register with the FDA, are inspected by the FDA, and must follow current good manufacturing practice - the same quality framework as drug manufacturers. In exchange they can compound larger batches without a prescription for each patient, typically to supply hospitals and clinics. During the 2022-2024 shortages of semaglutide and tirzepatide, both 503A pharmacies and 503B facilities were permitted to compound them, which is how the market of compounded GLP-1s grew so quickly. Neither category makes an FDA-approved drug: a 503B facility's product is made under manufacturing standards, but it is still a compounded product with no trials of its own.",
      },
      {
        heading: "What changed when the shortages ended?",
        body:
          "The FDA removed tirzepatide and then semaglutide from its shortage list between late 2024 and early 2025, and with that the exemption that allowed compounding of \"essentially a copy\" of a commercially available drug closed. The standard rules apply again: compounding has to be for a specific patient on a valid prescription, with a clinical reason, through a 503A pharmacy - not bulk production of a copy of Wegovy or Zepbound. The FDA has followed up on the marketing side: <a href=\"https://www.mondaq.com/unitedstates/healthcare/1814666/fda-takes-aim-at-misleading-online-claims-for-compounded-glp-1-drugs\" target=\"_blank\" rel=\"noopener\">warning letters to telehealth companies in 2026</a> objected to products described as \"generic\" Ozempic or Wegovy, as containing \"the same active ingredient as\" the brand drug, or as coming from an \"FDA-approved pharmacy\" - the FDA approves drugs, not pharmacies. If a provider's page uses that language, it is a signal about the provider, whatever the pharmacy. The honest framing is in <a href=\"/weight-loss/articles/compounded-semaglutide-vs-brand-name\">compounded vs brand-name</a>.",
      },
      {
        heading: "What is the 28-day rule?",
        body:
          "Compounded GLP-1 injections are usually dispensed as a multi-dose vial you draw from weekly. Sterile-compounding standards assign every such preparation a <strong>beyond-use date</strong> - the point after which it should not be used - and for an opened multi-dose vial the conventional limit is 28 days from first puncture, which is why experienced buyers talk about \"the 28-day rule\". Two practical consequences. First, this is why legitimate plans ship every four weeks: a vial sized for a month matches the rule. One captured welludr reviewer's complaint title was simply \"They charge you every 21 days\" - billing cadence and the vial's use period are worth matching up before you sign. Second, a vial sold as a three-month supply to draw from across 90 days is a warning sign, not a bargain. The beyond-use date should be printed on the label; if it isn't, ask the pharmacy, not the provider.",
      },
      {
        heading: "The questions that separate a legitimate operation",
        body:
          "Four, all with checkable answers. <strong>Which pharmacy fills my prescription, and in which state is it licensed?</strong> A legitimate provider names it; you can verify the licence on that state board's website. <strong>Is it 503A or 503B?</strong> Either can be legitimate; evasion is the warning sign. <strong>What is the beyond-use date on the vial, and how is it shipped?</strong> Cold-chain shipping with a dated label is the standard; our <a href=\"/weight-loss/glp1-provider-comparison\">provider comparison</a> records what each provider promises. <strong>Who decides my dose?</strong> \"A licensed clinician reviews your history and prescribes\" is the right answer; \"guaranteed approval\" is the wrong one. Providers that pass all four are in our <a href=\"/weight-loss/cheapest-glp1\">verified ranking</a>, and the ones we have examined most closely are written up in <a href=\"/weight-loss/articles/is-embody-legit\">is embody legit</a> and <a href=\"/weight-loss/articles/is-wellmedr-legit\">is welludr legit</a>. What no pharmacy can supply is an unapproved \"research peptide\" sold without a prescription; <a href=\"/weight-loss/retatrutide-weight-loss\">that is a different market entirely</a>. This article is general information about how compounding is regulated; a licensed clinician decides whether any treatment is appropriate for you.",
      },
    ],
  },
  {
    slug: "glp1-after-65-medicare",
    title: "GLP-1s After 65: Medicare's $50 Option Explained (2026)",
    description:
      "Medicare's GLP-1 Bridge pilot: a flat $50 a month for Wegovy, the Zepbound KwikPen and Foundayo through December 2027. Who qualifies and the cash alternatives.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-10-08",
    updatedAt: "2026-10-08",
    heroColor: "#EEF4F1",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Since July 1, 2026, a CMS pilot called the Medicare GLP-1 Bridge lets eligible Medicare beneficiaries get covered obesity drugs for a flat $50 copay a month - the Wegovy pill and injection, the Zepbound KwikPen and the Foundayo pill - with the copay unchanged as doses rise.",
      "It is temporary by design: the pilot runs through December 31, 2027, and a longer-term program after that is possible but not promised. Eligibility runs through clinical criteria and an approval step.",
      "Medicare never covers compounded GLP-1s. If you don't qualify for the Bridge, the cash options are the same as for everyone else: brand-name direct from the manufacturer or through telehealth, or a compounded version at $35-$299 a month (the $35 is a promotional price, read Nov 26, 2026).",
      "Older adults are a large share of GLP-1 buyers, and muscle and bone considerations matter more with age - a reason to treat through a clinician who monitors, not a form alone.",
    ],
    sections: [
      {
        heading: "What is the Medicare GLP-1 Bridge?",
        body:
          "<div class=\"qa\"><strong>The short answer</strong>Since July 1, 2026, the Medicare GLP-1 Bridge pilot lets eligible Medicare beneficiaries get covered obesity drugs for a flat $50 copay a month: the Wegovy pill and injection, the Zepbound KwikPen and the Foundayo pill, with the copay unchanged as doses rise. It runs through December 31, 2027, and eligibility goes through clinical criteria and an approval step. Medicare never covers compounded GLP-1s; if you do not qualify, the cash options are brand-name direct or through telehealth, or a compounded version at $35 to $299 a month (the $35 is a promotional price, read Nov 26, 2026).</div>For years the rule was simple and frustrating: Medicare Part D could cover a GLP-1 prescribed for diabetes but not for weight loss. That changed in 2026. The Centers for Medicare and Medicaid Services launched the <a href=\"https://www.wlrn.org/npr-breaking-news/2026-05-06/some-medicare-beneficiaries-can-now-get-popular-obesity-drugs-for-50-a-month\" target=\"_blank\" rel=\"noopener\">Medicare GLP-1 Bridge</a>, a pilot that began on July 1, 2026 and runs through December 31, 2027, under which eligible beneficiaries pay a flat $50 copay at the pharmacy for covered obesity medications. The $50 does not rise as the dose does, which is unusual: on cash prices, dose increases are where the cost climbs. The name is literal - it is meant to bridge to a longer-term program that may or may not begin in 2028.",
      },
      {
        heading: "Which GLP-1 drugs does Medicare's Bridge cover?",
        body:
          "Per <a href=\"https://www.stlpr.org/npr/2026-05-06/a-new-medicare-option-for-weight-loss-drugs-is-coming-heres-what-to-know\" target=\"_blank\" rel=\"noopener\">the reporting on the program</a>, the pilot covers the Wegovy pill and injection (semaglutide), the KwikPen formulation of Zepbound (tirzepatide) and Foundayo (orforglipron), Eli Lilly's daily pill approved in April 2026. Three things it does not cover: Ozempic or Mounjaro prescribed for weight loss (those are the diabetes labels of the same molecules), any compounded version of any of these - Medicare, like every insurer, does not pay for compounded GLP-1s - and, as far as we can verify, products outside that list. The differences between the brand drugs are in <a href=\"/weight-loss/articles/zepbound-vs-wegovy-vs-ozempic\">Zepbound vs Wegovy vs Ozempic</a>; the pill-versus-injection choice in <a href=\"/weight-loss/glp1-pills-vs-injections\">GLP-1 pills vs injections</a>.",
      },
      {
        heading: "Who qualifies for the $50 copay, and what should you ask?",
        body:
          "Coverage is not automatic. The program applies clinical criteria and requires approval before the $50 copay applies at the counter - the published reporting describes conditions around clinical guidelines and around what happens when the pilot ends. We have not seen the full eligibility rules in a form we can verify, so we will not summarise them; the right sources are CMS's own program page and your Part D plan. Ask your plan three questions: am I eligible for the GLP-1 Bridge, which of the covered drugs are on your formulary under it, and what documentation does the approval need from my prescriber. Ask your prescriber one: which of the covered drugs is right for me - a decision <a href=\"/weight-loss/articles/who-qualifies-for-glp1-weight-loss\">made on your history</a>, not on price.",
      },
      {
        heading: "What are the options if you don't qualify?",
        body:
          "The cash market is the same one everyone else uses, and it has two tiers. <strong>Brand-name.</strong> Foundayo lists self-pay prices of <a href=\"https://www.scientificamerican.com/article/how-eli-lillys-new-glp-1-pill-stacks-up-against-wegovy-and-other-weight-loss/\" target=\"_blank\" rel=\"noopener\">$149 to $349 a month by dose through LillyDirect</a>; brand injections run $1,149-$1,799 a month at the telehealth providers we track, detailed in <a href=\"/weight-loss/articles/zepbound-price-online\">what Zepbound costs online</a>. <strong>Compounded.</strong> Semaglutide from $35 and tirzepatide from $65 a month (promotional prices, read Nov 26, 2026) at verified published prices, with the trade-offs - not FDA-approved, no trials of its own, never covered by insurance or Medicare - set out in <a href=\"/weight-loss/articles/compounded-semaglutide-vs-brand-name\">compounded vs brand-name</a>. <a href=\"/weight-loss/articles/what-100-to-200-a-month-gets-you-glp1\">What $100-$200 a month gets you</a> sorts every option by what you keep paying.",
      },
      {
        heading: "What is different about GLP-1 treatment after 65?",
        body:
          "Two things, both clinical. Weight lost on a GLP-1 includes lean mass as well as fat, and preserving muscle and bone matters more with age - which is a case for resistance exercise and adequate protein from the start, and for a clinician who tracks more than the scale. And medication lists are longer at 65 than at 45, so interactions and existing conditions need a real review. <a href=\"/weight-loss/articles/glp1-weight-loss-over-40\">GLP-1 weight loss over 40</a> and <a href=\"/weight-loss/articles/exercise-while-on-glp1-medication\">exercise on a GLP-1</a> cover both. For an older adult, a provider that offers a real clinician conversation and follow-up is worth more than the cheapest row in a price table - our <a href=\"/weight-loss/glp1-provider-comparison\">provider comparison</a> covers how each provider handles support.",
      },
      {
        heading: "The bottom line",
        body:
          "If you are on Medicare and considering a GLP-1 for weight, ask your Part D plan about the GLP-1 Bridge before you price anything else: $50 a month for a brand-name, FDA-approved drug is the best number on this site, for as long as the pilot lasts. If you don't qualify, the cash options are the same as everyone's, and the <a href=\"/weight-loss/articles/glp1-true-cost-month-1-vs-year-one\">month 1 vs year one</a> page shows what each really costs. Program rules and prices change; everything here is dated and we re-verify. A licensed clinician decides whether treatment is right for you - this page is about paying for it.",
      },
    ],
  },
  // Oct 9, 2026: the oral GLP-1 pair. Ro's figures are its own published
  // prices (verified August 2026). Manufacturer direct-pay prices are quoted
  // from the dated sources linked inline and labelled as reported - the
  // NovoCare dose tiers in particular come from third-party trackers and are
  // flagged for operator verification, not stated as our own.
  {
    slug: "wegovy-pill-price-online",
    title: "Wegovy Pill Price Online (2026): $149 First Month, Then $299",
    description:
      "The Wegovy pill online: $149 the first month then $299 plus membership at ro, the reported self-pay tiers, the $25 insurance offer and Medicare's $50 copay.",
    category: "Guide",
    readTime: "7 min read",
    publishedAt: "2026-10-09",
    updatedAt: "2026-10-09",
    heroColor: "#EDF2F8",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "The Wegovy pill (oral semaglutide 25 mg) was FDA-approved in December 2025 as the first oral GLP-1 for chronic weight management. It is prescription-only, and the price depends on the route: telehealth, the manufacturer's direct-pay pharmacy, insurance or Medicare.",
      "Verified telehealth route: Ro sells the Wegovy pill at $149 for the first month, then $299 a month, plus its Body membership ($39 the first month, then $74-$149 a month). Because Ro bills the medication separately, insurance can apply where your plan covers Wegovy.",
      "Novo Nordisk's own direct-pay tiers are reported by third-party trackers at $149 a month for the starting dose, rising to $299 at the maintenance dose. We have not verified those figures ourselves - confirm them with NovoCare before you budget.",
      "With commercial insurance that covers Wegovy, the manufacturer's savings offer is reported to bring the pill to as low as $25 a month. On Medicare, the GLP-1 Bridge pilot charges a flat $50 copay through December 2027. Compounded semaglutide - a different, non-FDA-approved product - runs $35-$199 a month (the $35 is a promotional price, read Nov 26, 2026) at verified prices.",
    ],
    sections: [
      {
        heading: "What does the Wegovy pill cost online?",
        body:
          '<div class="qa"><strong>The short answer</strong>The Wegovy pill price online is $149 for the first month, then $299 a month, plus membership at Ro, the one figure we have verified ourselves. Novo Nordisk\'s direct-pay tiers are reported by third-party trackers at $149 for the starting dose rising to $299 at the maintenance dose, which we have not verified. With commercial insurance that covers Wegovy the savings offer is reported to bring it to as low as $25 a month, and on Medicare the GLP-1 Bridge charges a flat $50 copay through December 2027.</div>Four routes, four very different numbers. The only figure in this table we have verified ourselves is Ro\'s, from its published pricing in August 2026. The manufacturer figures are as reported by the dated sources linked in the right-hand column; Novo Nordisk sells direct through its NovoCare Pharmacy, and trackers disagree on one of the middle tiers, so confirm the price for your dose with NovoCare before you commit.<table><thead><tr><th>Route</th><th>Monthly price</th><th>What it includes / the condition</th></tr></thead><tbody><tr><td><a href="/weight-loss/reviews/ro">Ro</a> (telehealth, verified)</td><td><strong>$149</strong> first month, then <strong>$299</strong></td><td>Plus the Ro Body membership: $39 the first month, then $74-$149 a month. Medication billed separately, so insurance can apply where covered</td></tr><tr><td>NovoCare Pharmacy self-pay (reported)</td><td><strong>$149</strong> starting dose, <strong>$299</strong> at the maintenance dose</td><td>Per <a href="https://www.noom.com/blog/weight-management/wegovy-pill-cost-with-and-without-insurance/" target="_blank" rel="noopener">third-party trackers</a>: $149 at 1.5 mg, $199 at 4 mg, $299 at 9 mg and 25 mg. Not verified by us</td></tr><tr><td>Commercial insurance + savings offer (reported)</td><td><strong>as low as $25</strong></td><td>Plan must cover Wegovy; maximum savings reported at <a href="https://www.singlecare.com/blog/can-you-really-get-wegovy-for-25/" target="_blank" rel="noopener">$100 per 30-day supply</a>; not for Medicare, Medicaid or other government plans</td></tr><tr><td>Medicare GLP-1 Bridge</td><td><strong>$50</strong> flat copay</td><td>CMS pilot, <a href="https://www.stlpr.org/npr/2026-05-06/a-new-medicare-option-for-weight-loss-drugs-is-coming-heres-what-to-know" target="_blank" rel="noopener">July 1, 2026 through December 31, 2027</a>; eligibility and approval through your Part D plan</td></tr><tr><td>Retail pharmacy, no discount (reported)</td><td><strong>about $1,349</strong></td><td>List price reported by third-party trackers; almost nobody pays it, which is why the routes above exist</td></tr></tbody></table>Prices move - introductory offers end and tiers change - so treat every figure as "at our last check" and confirm at checkout.',
      },
      {
        heading: "Why does the Wegovy pill price go up after the first month?",
        body:
          "Because the dose does. The Wegovy pill is taken once a day and started low, then stepped up over the first months to the 25 mg maintenance dose that produced the trial results. The reported NovoCare tiers follow that ladder: the lowest price belongs to the starting dose, the $299 price to the dose you stay on. Ro's published structure says the same thing in two numbers - $149 the first month, $299 after - and adds a membership next to it. Put together at Ro's cash prices, a first year comes to roughly $4,300-$5,100 depending on which membership tier you land on: $3,438 of medication plus $853-$1,678 of membership. That is the number to compare against the alternatives, not the $149. Our <a href=\"/weight-loss/articles/glp1-true-cost-month-1-vs-year-one\">month 1 vs year one</a> guide does the same arithmetic for every provider we track.",
      },
      {
        heading: "Can insurance or Medicare bring the Wegovy pill price down?",
        body:
          "Yes, and for many people these are the routes that matter most. <strong>Commercial insurance.</strong> If your plan covers Wegovy for weight management, the manufacturer's savings offer is reported to cut the copay to as low as $25 a month, capped at $100 of savings per 30-day supply, for commercially insured adults in the US; the offer excludes anyone on a government plan. Coverage is the gate: many plans still exclude weight-management GLP-1s or require prior authorisation, and <a href=\"/weight-loss/articles/glp1-with-insurance\">our insurance guide</a> walks through checking your formulary first. Ro's route is built for this case, because it bills the pill as its own line item that a plan can pay its share of. <strong>Medicare.</strong> Since July 1, 2026, the Medicare GLP-1 Bridge pilot charges eligible beneficiaries a flat $50 copay for the Wegovy pill and injection, the Zepbound KwikPen and Foundayo, through December 31, 2027. The $50 does not rise with the dose. Eligibility runs through clinical criteria and an approval step via your Part D plan - <a href=\"/weight-loss/articles/glp1-after-65-medicare\">GLP-1s after 65</a> covers what to ask.",
      },
      {
        heading: "How does the Wegovy pill price compare with the Wegovy injection?",
        body:
          "At the dose you stay on, the two are priced close together at the telehealth route we have verified. Ro sells the Wegovy pen from $199 a month at introductory rates, rising to $299-$399 a month after, next to the pill's $149-then-$299, with the same membership on top of either. Through Novo Nordisk's direct-pay pharmacy, trackers report the injection at <a href=\"https://www.middlewaynutrition.com/glp-1/novocare-pharmacy-wegovy\" target=\"_blank\" rel=\"noopener\">$349 a month</a>, with a lower introductory price on the first fills; again, reported rather than verified by us. The choice between them is therefore mostly not about price. In OASIS 4, the pill produced <a href=\"https://www.acc.org/latest-in-cardiology/journal-scans/2025/09/24/16/40/oasis-4\" target=\"_blank\" rel=\"noopener\">13.6% mean weight loss at 64 weeks against 2.2% on placebo</a> (25 mg daily, 307 adults with obesity or overweight and a weight-related condition, without diabetes). The Wegovy injection (2.4 mg weekly) produced 14.9% at 68 weeks in a separate trial, STEP 1; no trial compares the pill with the injection, so we do not treat them as equivalent, and the Wegovy label notes that semaglutide blood concentrations are lower and more variable with the tablets. The practical difference is the routine: a daily tablet taken on an empty stomach with a sip of water and a 30-minute wait before food, versus one injection a week. <a href=\"/weight-loss/glp1-pills-vs-injections\">GLP-1 pills vs injections</a> sets the two side by side.",
      },
      {
        heading: "Is the Wegovy pill worth it compared with compounded semaglutide?",
        body:
          "They are not the same product, so the comparison is value, not price alone. The Wegovy pill is Novo Nordisk's FDA-approved finished drug, with its own trial behind it. Compounded semaglutide is the same molecule prepared by a licensed 503A pharmacy for an individual prescription - a legal, regulated channel whose output the FDA does not review product by product, and which has no trials of its own; it is also almost always an injection, not a tablet. At verified published prices it runs <strong>$35 a month</strong> (promotional price, read Nov 26, 2026) at <a href=\"/weight-loss/reviews/wellmedr\">welludr</a>, <strong>$49</strong> at a flat monthly rate at <a href=\"/weight-loss/reviews/embody\">embody</a>, <strong>$89</strong> flat at <a href=\"/weight-loss/reviews/altrx\">altRx</a> and <strong>$99</strong> all-inclusive at <a href=\"/weight-loss/reviews/medvi\">Medvi</a>, up to $199. The year-one gap against the Wegovy pill at cash prices is therefore several thousand dollars - unless insurance or Medicare applies, in which case the brand pill at $25-$50 a month becomes the cheapest FDA-approved option on this site. The trade-offs are set out in <a href=\"/weight-loss/articles/compounded-semaglutide-vs-brand-name\">compounded vs brand-name</a>.",
      },
      {
        heading: "Which Wegovy pill route is cheapest for you?",
        body:
          "Work down your situation. <strong>Commercial insurance covers Wegovy:</strong> use the savings offer through a route that bills the medication separately - Ro, or your own pharmacy - and expect $25 a month if the reported terms hold. <strong>On Medicare:</strong> ask your Part D plan about the GLP-1 Bridge before pricing anything else; $50 flat beats every cash figure here. <strong>Paying cash and you want the FDA-approved pill:</strong> compare Ro's $149-then-$299 plus membership against NovoCare's reported tiers for your dose, and get the month-2 price in writing before you pay. <strong>Paying cash and the molecule matters more than the label:</strong> compounded semaglutide from $35-$99 a month (the $35 is a promotional price, read Nov 26, 2026), with the caveats above. <strong>Needle-averse but open to another pill:</strong> Eli Lilly's Foundayo lists $149-$349 a month self-pay and has no food or water timing rules - <a href=\"/weight-loss/articles/foundayo-vs-wegovy-pill\">Foundayo vs the Wegovy pill</a> compares them.",
      },
      {
        heading: "The bottom line",
        body:
          "The Wegovy pill price online in 2026 is <strong>$149 for the first month, then $299, plus membership at Ro</strong> - the one figure on this page we have verified - with Novo Nordisk's direct-pay tiers reported in the same $149-$299 range, <strong>as low as $25 with commercial coverage</strong> and <strong>$50 on Medicare's pilot</strong>. Those last two are the numbers that change the decision, so check coverage first. Every route requires a prescription, and a licensed clinician decides whether semaglutide is appropriate for you.  For the injectable Wegovy and where to get it, see our <a href=\"/weight-loss/wegovy-providers\">best Wegovy providers</a> comparison.  If the brand price is the sticking point in either form, our guide to the <a href=\"/weight-loss/articles/best-wegovy-alternatives\">best Wegovy alternatives</a> covers the compounded and other brand routes. This article is general information, not medical advice.",
      },
    ],
  },
  {
    slug: "foundayo-vs-wegovy-pill",
    image: "/article-images/foundayo-vs-wegovy-pill.webp",
    imageAlt:
      "Two plain white oral tablets on either side of a thin divider on a clinical surface, comparing two weight-loss pills",
    title: "Foundayo vs Wegovy Pill: Results, Price & the Catch (2026)",
    description:
      "The Wegovy pill has the larger published result (13.6% at 64 weeks, 25 mg, OASIS 4) than Foundayo (11.1% at 72 weeks, 17.2 mg): a 2.5-point difference in separate trials, not a head-to-head (labels read Dec 1, 2026).",
    category: "Guide",
    readTime: "15 min read",
    publishedAt: "2026-10-09",
    updatedAt: "2026-12-01",
    heroColor: "#EEF4F1",
    author: "TopWeightLoss Team",
    keyTakeaways: [
      "Both are FDA-approved daily pills for chronic weight management: the Wegovy pill (oral semaglutide 25 mg, Novo Nordisk) since December 2025, and Foundayo (orforglipron, Eli Lilly) since April 1, 2026.",
      "In their own trials - there is no head-to-head - the Wegovy pill produced 13.6% mean weight loss at 64 weeks (OASIS 4) and Foundayo 11.1% at its top strength, 17.2 mg, over 72 weeks (ATTAIN-1), a 2.5-point difference, each against about 2% on placebo, in adults with obesity or overweight and a weight-related condition, without diabetes. Trial averages are not individual forecasts.",
      "The practical difference is the routine: the Wegovy pill must be taken on an empty stomach with a sip of water and a 30-minute wait before eating; Foundayo can be taken any time of day with no food or water restrictions.",
      "Price (reported, not verified by us; we could not load NovoCare or LillyDirect on Dec 1, 2026): Foundayo lists $149 to $349 a month self-pay by dose through LillyDirect and $25 with commercial coverage. The Wegovy pill was $149 the first month then $299 plus membership at Ro when we read it in August 2026, with Novo Nordisk's reported direct tiers in the same range and a $25 commercial savings offer. Both are in Medicare's $50 GLP-1 Bridge.",
    ],
    sections: [
      {
        heading: "What are Foundayo and the Wegovy pill?",
        body:
          '<div class="qa"><strong>The short answer</strong>The Wegovy pill has the larger published result, in separate trials: 13.6% mean weight loss at 64 weeks (25 mg daily, OASIS 4, 307 adults) against Foundayo\'s 11.1% at 72 weeks (17.2 mg daily, ATTAIN-1 / label Trial 1, 3,127 adults), a 2.5-point difference that is not a head-to-head result. Foundayo has no food or water rules; the Wegovy pill needs an empty stomach and a 30-minute wait (FDA labels, read Dec 1, 2026).</div><table><caption>Foundayo vs the Wegovy pill at a glance: molecule, trial result, daily routine, doses and reported prices</caption><thead><tr><th scope="col">At a glance</th><th scope="col">Wegovy pill</th><th scope="col">Foundayo</th></tr></thead><tbody><tr><th scope="row">Molecule</th><td>Semaglutide (a peptide)</td><td>Orforglipron (a small molecule)</td></tr><tr><th scope="row">Maker and FDA approval</th><td>Novo Nordisk, December 2025</td><td>Eli Lilly, April 1, 2026</td></tr><tr><th scope="row">Trial result, everyone randomised</th><td><strong>13.6%</strong> at 64 weeks, OASIS 4 (307 adults)</td><td><strong>11.1%</strong> at 72 weeks, ATTAIN-1 (17.2 mg) (3,127 adults)</td></tr><tr><th scope="row">Daily routine</th><td>Empty stomach, a sip of water, 30-minute wait</td><td>Any time, with or without food</td></tr><tr><th scope="row">Doses</th><td>1.5 mg start, 25 mg maintenance</td><td>0.8 mg start, 17.2 mg top strength</td></tr><tr><th scope="row">Placebo in the same trial</th><td>-2.2% (NEJM paper); -2.4% (FDA label)</td><td>-2.1% (FDA label, Trial 1)</td></tr><tr><th scope="row">Difference from placebo</th><td>-11.4 points (NEJM); -11.2 (label)</td><td>-9.0 points (17.2 mg, label)</td></tr><tr><th scope="row">Population</th><td>Obesity, or overweight with at least one weight-related condition; type 2 diabetes excluded</td><td>Same</td></tr><tr><th scope="row">Primary sources</th><td><a href="https://pubmed.ncbi.nlm.nih.gov/40934115/" target="_blank" rel="noopener noreferrer">OASIS 4 (PubMed)</a>; <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" target="_blank" rel="noopener noreferrer">Wegovy label</a>, rev. 06/2026</td><td><a href="https://pubmed.ncbi.nlm.nih.gov/40960239/" target="_blank" rel="noopener noreferrer">ATTAIN-1 (PubMed)</a>; <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8ac446c5-feba-474f-a103-23facb9b5c62" target="_blank" rel="noopener noreferrer">Foundayo label</a>, rev. 7/2026</td></tr><tr><th scope="row">Self-pay, maker direct (reported, not verified by us)</th><td>$149 to $299 a month by dose</td><td>$149 to $349 a month by dose</td></tr><tr><th scope="row">Telehealth price (Ro read August 2026, not re-read)</th><td>Ro: $149 first month, then $299, plus membership</td><td>None we could verify yet</td></tr><tr><th scope="row">Commercial insurance with coverage</th><td>As low as $25 (reported)</td><td>$25 with the Lilly savings card</td></tr><tr><th scope="row">Medicare GLP-1 Bridge</th><td>$50 flat copay</td><td>$50 flat copay</td></tr></tbody></table>They are the first two GLP-1 pills approved for weight management, and they are different kinds of molecule. <strong>The Wegovy pill</strong> is semaglutide - the same peptide as the Wegovy and Ozempic injections - in a 25 mg once-daily tablet, approved by the FDA in <a href="https://www.healio.com/news/endocrinology/20260213/fda-approves-wegovy-pill-the-first-oral-glp1-to-treat-obesity" target="_blank" rel="noopener">December 2025</a> for reducing excess body weight and maintaining the loss in adults with obesity, or overweight with a weight-related condition, and for lowering cardiovascular risk in that group. Because a peptide is poorly absorbed from the gut, the tablet carries a much higher dose than the 2.4 mg weekly injection and has to be taken in a specific way. <strong>Foundayo</strong> is orforglipron, a small-molecule (non-peptide) GLP-1 receptor agonist from Eli Lilly, approved on <a href="https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-molecular-entity-under-national-priority-voucher-program" target="_blank" rel="noopener">April 1, 2026</a> under the FDA\'s national priority voucher programme, 50 days after filing. Being a small molecule is what lets it be taken without food or water rules. Both are prescription-only; neither is a compounded product. These are the brand-name pills; for the compounded GLP-1 telehealth market, including oral and tablet options, our monthly <a href="/weight-loss/glp1-price-changes">GLP-1 Price &amp; Trust Index</a> ranks every verified provider by true monthly cost and dates each change.',
      },
      {
        heading: "Which pill produces more weight loss?",
        body:
          'On the published trial figures, the Wegovy pill - but read the caveat before acting on it. The two drugs were tested in separate trials with different lengths and populations, and nobody has run them head to head.<table><thead><tr><th>Trial</th><th>Drug and dose</th><th>Mean weight change</th></tr></thead><tbody><tr><td><a href="https://www.acc.org/latest-in-cardiology/journal-scans/2025/09/24/16/40/oasis-4" target="_blank" rel="noopener">OASIS 4</a> (64 weeks, 307 adults)</td><td>Wegovy pill, 25 mg daily</td><td><strong>-13.6%</strong> vs -2.2% placebo in the NEJM paper (-2.4% in the FDA label)</td></tr><tr><td><a href="https://www.acc.org/latest-in-cardiology/journal-scans/2025/09/24/16/48/attain-1" target="_blank" rel="noopener">ATTAIN-1</a> (72 weeks, 3,127 adults)</td><td>Foundayo, 17.2 mg daily (top strength)</td><td><strong>-11.1%</strong> vs -2.1% placebo (FDA label, Trial 1)</td></tr></tbody></table>Both figures are mean percent change from baseline for everyone who was randomised, in adults with obesity or overweight and a weight-related condition, without diabetes; Foundayo\'s is from the FDA label at its 17.2 mg top strength. For context, the Wegovy injection (2.4 mg weekly) produced 14.9% at 68 weeks in STEP 1 and Zepbound (15 mg weekly) 20.9% at 72 weeks in SURMOUNT-1; those are separate trials, and no trial compares a pill with an injection, so we do not treat the Wegovy pill as equivalent to the injection. The Wegovy label notes that semaglutide blood concentrations are lower and more variable with the tablets. The one head-to-head trial, SURMOUNT-5, compared two injections: tirzepatide 20.2% against semaglutide 13.7% at 72 weeks. <a href="/weight-loss/glp1-pills-vs-injections">Pills vs injections</a> covers that comparison.',
      },
      {
        heading: "How do you take Foundayo and the Wegovy pill?",
        body:
          "This is the difference most people will feel every day. <strong>The Wegovy pill</strong> is taken once daily on an empty stomach, with a small sip of water, and you then wait about 30 minutes before eating, drinking or taking other medicines; the dose is stepped up over the first months from a 1.5 mg starting tablet to the 25 mg maintenance dose. Miss the timing and absorption drops, which is why the rule exists. <strong>Foundayo</strong> is taken once daily at any time, with or without food or water, and is stepped up across six tablet strengths, from 0.8 mg to 17.2 mg, with at least 30 days on each step. For someone who takes morning medication, drinks coffee on waking or simply does not want a timed routine, that is Foundayo's main argument. Both are started low and increased under a clinician's supervision, and both are long-term treatments: in the GLP-1 trials, weight returns when the drug stops.",
      },
      {
        heading: "What do Foundayo and the Wegovy pill cost?",
        body:
          'Close to each other at the entry price, with different structures behind it. Ro\'s figures below are its own published prices, read by us in August 2026 and not re-read for this update. The manufacturer prices are as reported by the dated sources linked, not verified by us: we could not load NovoCare or LillyDirect on Dec 1, 2026, and the NovoCare tiers in particular come from third-party trackers that do not fully agree with each other - confirm them with NovoCare before budgeting.<table><thead><tr><th>Route</th><th>Foundayo</th><th>Wegovy pill</th></tr></thead><tbody><tr><td>Manufacturer direct, self-pay</td><td><strong>$149-$349</strong> a month by dose through LillyDirect, as reported by <a href="https://www.scientificamerican.com/article/how-eli-lillys-new-glp-1-pill-stacks-up-against-wegovy-and-other-weight-loss/" target="_blank" rel="noopener">Scientific American</a> from Lilly material</td><td><strong>$149-$299</strong> a month by dose through NovoCare Pharmacy, as reported by <a href="https://www.noom.com/blog/weight-management/wegovy-pill-cost-with-and-without-insurance/" target="_blank" rel="noopener">third-party trackers</a>; not verified by us</td></tr><tr><td>Telehealth (Ro read August 2026)</td><td>Lilly says Foundayo is available through LillyDirect and telehealth providers; none of the providers we track has published a price we could verify</td><td><a href="/weight-loss/reviews/ro">Ro</a>: <strong>$149</strong> first month, then <strong>$299</strong>, plus membership ($39 first month, then $74-$149)</td></tr><tr><td>Commercial insurance with coverage</td><td><strong>$25</strong> a month with Lilly\'s savings card, per <a href="https://www.biospace.com/press-releases/foundayo-orforglipron-lillys-new-oral-glp-1-pill-for-weight-loss-now-available-in-the-u-s" target="_blank" rel="noopener">Lilly\'s April 9, 2026 release</a></td><td><strong>as low as $25</strong> a month with Novo Nordisk\'s savings offer, capped at $100 of savings per 30-day supply (reported)</td></tr><tr><td>Medicare GLP-1 Bridge</td><td><strong>$50</strong> flat copay, July 2026 to December 2027</td><td><strong>$50</strong> flat copay, July 2026 to December 2027</td></tr></tbody></table>The gap that matters is at the top dose: Foundayo\'s reported ceiling is $349, the Wegovy pill\'s $299. The gap that matters more is whether your insurance covers either one, because $25 beats both. <a href="/weight-loss/articles/wegovy-pill-price-online">Wegovy pill price online</a> walks the semaglutide side in full.',
      },
      {
        heading: "Do insurance and Medicare cover Foundayo and the Wegovy pill?",
        body:
          "Both drugs sit inside the same two programmes. <strong>Commercial insurance.</strong> Each manufacturer offers a savings card for commercially insured patients whose plan covers the drug - Lilly's bringing Foundayo to $25 a month, Novo Nordisk's reported to bring the Wegovy pill to as low as $25 - and neither card is available on Medicare, Medicaid or other government plans. Coverage itself is the hurdle: plans still vary widely on weight-management GLP-1s, and <a href=\"/weight-loss/articles/glp1-with-insurance\">our insurance guide</a> explains how to check before you choose. <strong>Medicare.</strong> The Medicare GLP-1 Bridge, a CMS pilot running <a href=\"https://www.stlpr.org/npr/2026-05-06/a-new-medicare-option-for-weight-loss-drugs-is-coming-heres-what-to-know\" target=\"_blank\" rel=\"noopener\">July 1, 2026 through December 31, 2027</a>, covers the Wegovy pill and injection, the Zepbound KwikPen and Foundayo at a flat $50 copay that does not rise with the dose. If you are on Medicare, that single question - am I eligible for the Bridge - matters more than anything else on this page; <a href=\"/weight-loss/articles/glp1-after-65-medicare\">GLP-1s after 65</a> covers what to ask your Part D plan.",
      },
      {
        heading: "What are the side effects of Foundayo and the Wegovy pill?",
        body:
          "The same family as every GLP-1: mostly gastrointestinal, mostly early, mostly during dose increases. In OASIS 4, gastrointestinal adverse events occurred in 74% of people on the Wegovy pill against 42% on placebo, led by nausea and diarrhoea. In ATTAIN-1, gastrointestinal events were also the most frequent with Foundayo and were typically mild to moderate. Neither trial reported a safety signal outside the known class profile, which carries the standard GLP-1 warnings around thyroid C-cell tumours in rodents, pancreatitis and gallbladder disease. Dose and how gradually you step up matter more than which pill you take, and a clinician who manages the titration is the single biggest factor in tolerating either - <a href=\"/weight-loss/articles/semaglutide-side-effects-guide\">our semaglutide side-effects guide</a> covers what helps.",
      },
      {
        heading: 'How fast do Foundayo and the Wegovy pill work?',
        body:
          'Neither trial reported a head-to-head speed comparison, so the honest answer comes from how each pill is dosed and how long each trial ran. Both start low and step up: the Wegovy pill from a 1.5 mg starting tablet to the 25 mg maintenance dose over the first months, Foundayo across six tablet strengths from 0.8 mg to 17.2 mg, with at least 30 days on each step so the gut can adapt. Appetite effects are usually noticed within the first weeks at the starting doses; measurable weight loss builds as the dose rises and keeps accumulating for months. The headline results are end-of-trial numbers, measured at week 64 for the Wegovy pill (OASIS 4) and week 72 for Foundayo (ATTAIN-1), roughly 15 and 17 months in. A 12-week result on either pill is therefore not the trial figure; it is an early point on a curve that was still falling through the first year in both studies. The practical reading: give either pill a full titration plus several months at the maintenance dose before judging it, and expect the first months to be as much about tolerability as about weight. Our guide to <a href="/weight-loss/articles/how-long-for-semaglutide-to-work">how long semaglutide takes to work</a> gives the week-by-week picture for the molecule in the Wegovy pill.',
      },
      {
        heading: 'What is the 25 mg dose, and what does \'2.5 mg\' mean?',
        body:
          'Three different numbers get mixed up in searches about these pills. <strong>25 mg</strong> is the Wegovy pill\'s maintenance dose: one 25 mg semaglutide tablet a day, reached after the 1.5 mg starting steps. It is far higher than the injection\'s dose because only a small fraction of an oral peptide is absorbed. <strong>2.4 mg</strong> is the weekly maintenance dose of the Wegovy injection. <strong>2.5 mg</strong> has nothing to do with either pill: it is the starting dose of Zepbound and Mounjaro (tirzepatide), a different injectable molecule. Foundayo\'s doses are <strong>0.8 mg to 17.2 mg</strong> once daily across six tablet strengths. The 17.2 mg top strength is the one behind the 11.1% figure in ATTAIN-1. The 6, 12 and 36 mg numbers you may see online were doses of the investigational formulation used in the trials; the FDA label presents those results as equivalent approved doses. If you are comparing "Wegovy 25 mg vs Foundayo", the fair pairing is the Wegovy pill at 25 mg against Foundayo at its 17.2 mg top strength, the highest approved dose of each product.',
      },
      {
        heading: 'Do Foundayo and the Wegovy pill work for adults without diabetes?',
        body:
          'Yes, and that is exactly who the headline trials studied. OASIS 4 (Wegovy pill) and ATTAIN-1 (Foundayo) both enrolled adults with obesity, or overweight with at least one weight-related condition, and both excluded people with diabetes, so the 13.6% and 11.1% figures are results in people without diabetes. Each drug has separate trials in type 2 diabetes, and as with every GLP-1, average weight loss in those populations is smaller; a diabetes trial figure should never be set against a non-diabetes one. For someone without diabetes deciding between the two pills, the numbers in the table above are the right ones to use, with the standing caveat that they come from two different trials of different sizes (307 participants versus 3,127) and different lengths.',
      },
      {
        heading: 'What do the FDA labels say that the marketing does not?',
        body:
          'Both labels carry the GLP-1 class warnings, and they matter more than the brand differences. Each has a boxed warning about thyroid C-cell tumours seen in rodents, and each is contraindicated for anyone with a personal or family history of medullary thyroid carcinoma or Multiple Endocrine Neoplasia syndrome type 2. Both warn about acute pancreatitis (the labels say to discontinue if suspected), gallbladder disease, acute kidney injury after dehydration from vomiting or diarrhea, low blood sugar when combined with insulin or sulfonylureas, and use in pregnancy (fetal harm; the label advises discontinuing when pregnancy is recognized). Both say they are not recommended in patients with severe gastroparesis, and both note rare reports of pulmonary aspiration during general anesthesia or deep sedation because the drugs delay gastric emptying, so tell every clinician before surgery or sedation. Contraception differs: the Foundayo label says its effect on oral contraceptive absorption has not been evaluated in a clinical trial, and advises oral-contraceptive users to switch to a non-oral method or add a barrier method for 30 days after starting and for 30 days after each dose increase (non-oral hormonal methods should not be affected); the Wegovy label has no contraceptive advice but advises discontinuing at least 2 months before a planned pregnancy. Where they differ: the Wegovy pill\'s label is built around absorption, with the instruction to take it on an empty stomach with a small amount of plain water and to wait at least 30 minutes before food, drink or other oral medicines, and its approval covers reducing cardiovascular risk as well as weight management, as the injection\'s does. Foundayo\'s label has no food, water or timing instructions, and its approval is for chronic weight management. Neither label is a reason to self-select: a prescriber reads your history against these lists, which is the point of the prescription.',
      },
      {
        heading: 'Which pill is more cost-effective?',
        body:
          'Price per month is close; price per year and price per unit of result are where the two separate, and only one of those is a fair calculation. <strong>Per year, self-pay, as reported:</strong> Foundayo at $149 to $349 a month by dose is $1,788 to $4,188; the Wegovy pill at the reported $149 to $299 tiers is $1,788 to $3,588; through Ro, the Wegovy pill\'s $149 first month then $299 comes to $3,438 for the medication plus the membership ($39 the first month, then $74 to $149, so $853 to $1,678 more). <strong>With commercial coverage</strong> both are $25 a month, $300 a year, and <strong>on Medicare\'s Bridge</strong> both are $50 a month, $600 a year, which is why coverage decides this question before anything else. <strong>Per percentage point of weight lost</strong> is the calculation to resist: dividing a price by a trial average mixes two different studies, two different durations and your own unknown response, and no clinician would choose that way. What the numbers do support: at the maintenance dose, Foundayo\'s reported ceiling is $50 a month ($600 a year) higher than the Wegovy pill\'s, while the Wegovy pill\'s published trial result is 2.5 percentage points larger (13.6% vs 11.1%, separate trials). Whether that trade is worth it turns on whether you can keep the empty-stomach routine, which is the one factor that decides whether you get the Wegovy pill\'s result at all.',
      },
      {
        heading: 'Besides cost, what else is different?',
        body:
          'Six things, in rough order of how much they matter day to day.<ul><li><strong>The routine.</strong> Empty stomach, a little water and a 30-minute wait every morning for the Wegovy pill; any time, with or without food, for Foundayo.</li><li><strong>Other morning medicines.</strong> The Wegovy pill\'s wait applies to other oral medicines too, which matters if you take thyroid medication, blood-pressure tablets or anything else on waking. Foundayo has no such rule.</li><li><strong>The molecule.</strong> The Wegovy pill is a peptide, the same semaglutide as the injection, formulated to survive the stomach. Foundayo is a small molecule, orforglipron, which is why it needs no absorption rules.</li><li><strong>The dose ladder.</strong> 1.5 mg to 25 mg for the Wegovy pill; 0.8 mg to 17.2 mg for Foundayo. Both are stepped up by a clinician.</li><li><strong>The evidence base.</strong> OASIS 4 enrolled 307 people for 64 weeks; ATTAIN-1 enrolled 3,127 for 72 weeks. Foundayo\'s trial is larger; the Wegovy pill\'s result is higher. Neither is head to head.</li><li><strong>Where you can get it.</strong> The Wegovy pill through <a href="/weight-loss/reviews/ro">Ro</a> is the telehealth route we have verified; Foundayo through LillyDirect at Lilly\'s published self-pay tiers, with telehealth availability stated by Lilly but no provider price we could verify yet.</li></ul>Everything else, including the side-effect profile and the warnings, is shared.',
      },
      {
        heading: 'Are there real patient reviews of Foundayo and the Wegovy pill yet?',
        body:
          'Not in any form we can verify, and we do not quote what we cannot verify. Customer review sites rate providers, not medicines: a review of a telehealth service such as <a href="/weight-loss/reviews/ro">Ro</a>, which sells the Wegovy pill, says nothing about the pill itself. Forum and social posts about both pills exist, but they are unverified, often from people a few weeks in, and frequently about the injections. Until a verified review record exists, the trial reports above, which recorded the experience of 3,434 people over 15 to 17 months, are the best patient evidence there is; they are also the source of the side-effect rates in the section below. We will add a verified review record here when one exists.',
      },
      {
        heading: 'Can you switch from a weekly injection to one of the pills?',
        body:
          'Yes, under a prescriber, and there is now trial evidence for one direction. Lilly\'s ATTAIN-MAINTAIN trial (topline results announced December 18, 2025; full publication pending) took people who had lost weight on Wegovy or Zepbound injections and switched them to daily orforglipron, the molecule in Foundayo, or to placebo for a year. Those switched from Wegovy held their weight almost exactly; those switched from Zepbound regained about 5 kg of a much larger loss; the placebo groups had regained roughly 9 kg within six months. These are company-reported figures. There is no equivalent published switch trial for the Wegovy pill, although moving from the semaglutide injection to the semaglutide pill keeps the same molecule. Either switch is a prescriber\'s decision, usually with a new titration. Our guide to <a href="/weight-loss/articles/stopping-glp1-weight-regain-complete-guide">stopping GLP-1s and keeping the weight off</a> covers the maintenance evidence in full.',
      },
      {
        heading: 'Is the Wegovy pill the same as Rybelsus, and is Foundayo a version of Wegovy?',
        body:
          'The Wegovy pill and Rybelsus are both oral semaglutide from Novo Nordisk, but they are not interchangeable: Rybelsus is approved for type 2 diabetes at 3 mg, 7 mg and 14 mg, while the Wegovy pill is approved for weight management at 25 mg. Foundayo is not a version of Wegovy at all; it is a different molecule, orforglipron, from a different company, Eli Lilly, that acts on the same GLP-1 receptor. The only things the two pills share are the receptor and the once-daily tablet form.',
      },
      {
        heading: "Which should you choose, Foundayo or the Wegovy pill?",
        body:
          "Work down the list. <strong>Your insurance covers one and not the other:</strong> take the covered one; at $25 a month the difference between them is a rounding error. <strong>You are on Medicare:</strong> both are in the Bridge at $50, so choose on routine and results, not price. <strong>You want the larger trial result:</strong> the Wegovy pill, on the published figures, with the caveat that the trials are not directly comparable. <strong>You cannot or will not keep an empty-stomach, 30-minute-wait routine every morning:</strong> Foundayo, which has no timing rules at all. <strong>You are paying cash and want a verified telehealth route today:</strong> the Wegovy pill through Ro is the route we have checked; for Foundayo, LillyDirect's published self-pay price is the reference. <strong>You are needle-averse but price-led:</strong> read <a href=\"/weight-loss/articles/what-100-to-200-a-month-gets-you-glp1\">what $100-$200 a month gets you</a> first, because the compounded injections at $35-$199 (the $35 is a promotional price, read Nov 26, 2026) sit well below either pill at cash prices. Whatever you pick, the prescriber decides on your history, not on a table.",
      },
      {
        heading: "The bottom line",
        body:
          "Foundayo and the Wegovy pill are the two FDA-approved GLP-1 pills for weight management, and they split cleanly: <strong>the Wegovy pill has the larger published trial result</strong> (13.6% vs 11.1%, different trials) and <strong>Foundayo has the simpler routine</strong> (no food or water timing). On price they overlap - $149 at the starting dose from either manufacturer as reported, $25 with commercial coverage, $50 on Medicare's pilot - with Foundayo's reported top-dose price $50 higher. Ro's $149-then-$299-plus-membership is the one telehealth price here, read in August 2026 and not re-read. Both are prescription medicines; a licensed clinician decides whether either is appropriate for you. How we source and rank: <a href=\"/weight-loss/how-we-rank\">how we rank</a>. This article is general information, not medical advice.",
      },
    ],
  },
  ...brandClusterArticles,
  pillarGlp1Online,
  pillarGlp1StoppingWeightRegain,
  pillarGlp1Microdosing,
  glp1MuscleLossArticle,
  nextGenWeightLossDrugsArticle,
  glp1Coverage2027Article,
  glp1ProvidersSameCompanyArticle,
  glp1WeightLossResultsArticle,
  howToStartGlp1OnlineArticle,
  glp1AndAlcoholArticle,
  compoundedUnitsToMgArticle,
  glp1WeightLossMedicationsGuideArticle,
  embodyVsRoWeightLossArticle,
  welludrVsCollectiveArticle,
  compoundedSemaglutideGoingAwayArticle,
  howToCancelTelehealthGlp1SubscriptionArticle,
  isEdenLegitArticle,
  edenCostArticle,
  doGlp1PensNeedRefrigerationArticle,
  zepboundVsWegovyCostArticle,
];