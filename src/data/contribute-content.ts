// ───── /contribute page content ─────
// Editorial-editable content for the Expert Contributor Network page. Kept as
// plain exported constants so the editorial team can update copy, topics and
// open research questions in a one-line edit, and so the schema layer can reuse
// the same FAQ and question text without duplicating it.
//
// Rules: everything here must be literally true the day it ships. Only label a
// research question "actively open" when we genuinely want input on it. Never
// promise co-authorship, academic credit, payment, a guaranteed link, ranking,
// or AI recommendation. Name only research assets that actually exist; the
// Menopause Access Index is named only as upcoming, with no findings or URL.

export const CONTRIBUTE_EMAIL = "research@treatmentshub.com";

// ── Three contribution tracks ────────────────────────────────────────────────
export interface ContributionTrack {
  id: "contributor" | "expert-source" | "research";
  label: string;
  summary: string;
  commitment: string;
  youGet: string[];
  points: string[];
}

export const CONTRIBUTION_TRACKS: ContributionTrack[] = [
  {
    id: "contributor",
    label: "Become a Contributor",
    summary:
      "Write a full educational article or professional commentary in your area of expertise. We edit for accuracy and plain language, then publish it under your name.",
    commitment: "A drafted article or a firm outline you can develop",
    youGet: [
      "A byline on the published piece",
      "An author profile at /contributors with your verified credentials shown as text",
      "A citable, dated article other professionals and journalists can reference",
      "One link to your practice or profile, subject to our editorial link policy",
    ],
    points: [
      "You keep authorship of your words; we edit for accuracy, clarity and house style.",
      "Medical claims are checked against primary sources before publishing.",
      "We do not guarantee rankings, search placement, or inclusion in any AI answer.",
    ],
  },
  {
    id: "expert-source",
    label: "Become an Expert Source",
    summary:
      "No full article needed. Answer a research question, give a short interview, or let us quote you on a topic you know well. Even 10 to 15 minutes is useful.",
    commitment: "10 to 15 minutes by email or a short call",
    youGet: [
      "Accurate attribution with your name, credentials and role",
      "Your exact quote shown to you and approved before it is published",
      "A link to your profile where editorially appropriate",
    ],
    points: [
      "We send you the quote as it will appear and publish only what you approve.",
      "We never put words in your mouth or imply a review you did not do.",
      "Being quoted does not make you a medical reviewer of the page.",
    ],
  },
  {
    id: "research",
    label: "Collaborate on Research",
    summary:
      "Help improve our data work: share data, suggest questions worth investigating, give methodological feedback, or help interpret pricing and access data.",
    commitment: "Flexible, from a single email to an ongoing exchange",
    youGet: [
      "A factual description of your role on the research asset you helped",
      "Access to research data may be granted on request, subject to terms",
      "A standing line to the research team on the questions you care about",
    ],
    points: [
      "We describe your contribution factually. We do not offer academic credit or co-authorship.",
      "Shared data is handled under agreed terms and never resold.",
      "Findings follow the data. A collaboration never changes what the data shows.",
    ],
  },
];

// ── Research assets you can contribute to (REAL assets only) ──────────────────
export interface ResearchAsset {
  name: string;
  status: "live" | "upcoming";
  investigates: string;
  whyItMatters: string;
  expertPerspective: string;
  howToParticipate: string;
  links?: { label: string; href: string; external?: boolean }[];
}

export const RESEARCH_ASSETS: ResearchAsset[] = [
  {
    name: "GLP-1 Price & Trust Index",
    status: "live",
    investigates:
      "What online providers actually charge for semaglutide and tirzepatide, read first-hand on each provider's own site, dated per row, and tracked over time.",
    whyItMatters:
      "Advertised GLP-1 prices move, exclude fees, or hide the renewal price. A dated, independent record lets a patient see the real cost and how it has changed.",
    expertPerspective:
      "A pharmacist or health economist can flag where a quoted price omits dispensing or visit fees, where compounded and branded products are not comparable, and which affordability questions the data should answer next.",
    howToParticipate:
      "Point out a price we have wrong at its source, suggest a column the index should add, or help interpret a change across providers.",
    links: [
      { label: "GLP-1 Price & Trust Index", href: "/weight-loss/glp1-price-changes" },
      { label: "Price data (CSV)", href: "/glp1-prices.csv", external: true },
      { label: "Price-change feed (RSS)", href: "/glp1-price-changes.xml", external: true },
    ],
  },
  {
    name: "Price verification and ranking methodology",
    status: "live",
    investigates:
      "How every price is read, dated and re-checked at the source, and how providers are scored, independent of any commercial relationship.",
    whyItMatters:
      "A dataset is only as trustworthy as the method behind it. The method is public so any clinician, researcher or journalist can audit how a figure or a score was produced.",
    expertPerspective:
      "Methodological feedback on what we verify, how often, and how we separate verified facts from provider claims makes the standard stronger and easier to cite.",
    howToParticipate:
      "Read the method and tell us where it could be clearer, stricter, or more useful to patients and researchers.",
    links: [
      { label: "How we verify prices", href: "/weight-loss/how-we-verify-prices" },
      { label: "How we rank", href: "/weight-loss/how-we-rank" },
    ],
  },
  {
    name: "Menopause Access Index",
    status: "upcoming",
    investigates:
      "Access to and the cost of menopause and hormone therapy through online providers. This index is in development; it has no published findings yet.",
    whyItMatters:
      "Menopause care is hard to compare on price and access. We are building the same kind of dated, independent record we built for GLP-1 medications.",
    expertPerspective:
      "Clinicians who treat menopause, and patient advocates who have navigated access, can tell us which costs, barriers and questions the index should capture from the start.",
    howToParticipate:
      "Tell us what an access index for menopause care should measure. We will credit input factually once the asset is built; we are not publishing any figures for it yet.",
  },
];

// ── Who can write (text-based credential cards) ───────────────────────────────
export interface WhoCanWriteCard {
  title: string;
  credentials: string;
  topics: string;
  exampleQuestions: string[];
  licenseRequired: boolean;
}

export const WHO_CAN_WRITE: WhoCanWriteCard[] = [
  {
    title: "Physicians and prescribing clinicians",
    credentials: "MD, DO, NP, PA",
    topics: "GLP-1 medications, hormone therapy, testosterone therapy, erectile dysfunction, prescribing and monitoring",
    exampleQuestions: [
      "How should a clinician monitor a patient starting tirzepatide?",
      "What makes someone a poor candidate for online-only hormone therapy?",
    ],
    licenseRequired: true,
  },
  {
    title: "Registered dietitians and nutrition professionals",
    credentials: "RD, RDN, CNS",
    topics: "Nutrition on GLP-1 medications, protein and muscle preservation, eating patterns during weight management",
    exampleQuestions: [
      "How do you protect lean mass while losing weight on a GLP-1?",
      "What does a realistic eating plan look like with reduced appetite?",
    ],
    licenseRequired: true,
  },
  {
    title: "Pharmacists",
    credentials: "PharmD, RPh",
    topics: "Compounded vs branded medications, drug interactions, dosing, what '503A' and '503B' pharmacies mean",
    exampleQuestions: [
      "What should a patient check before buying compounded semaglutide?",
      "Which common medications interact with GLP-1 drugs?",
    ],
    licenseRequired: true,
  },
  {
    title: "Mental-health clinicians",
    credentials: "PhD, PsyD, LCSW, LMFT, LPC",
    topics: "Online therapy, psychiatry access, the mental-health side of weight and hormone treatment",
    exampleQuestions: [
      "How do you judge whether online therapy fits a given person?",
      "What should someone expect from online psychiatry versus in-person care?",
    ],
    licenseRequired: true,
  },
  {
    title: "Researchers and health economists",
    credentials: "PhD, MPH, MS (demonstrated research expertise)",
    topics: "Drug-pricing analysis, access and affordability, study interpretation, data methodology",
    exampleQuestions: [
      "How should patients read a trial's average weight-loss figure?",
      "What drives the real monthly cost of online GLP-1 treatment?",
    ],
    licenseRequired: false,
  },
  {
    title: "Benefits specialists and patient advocates",
    credentials: "Demonstrated expertise (insurance, benefits, lived or advocacy experience)",
    topics: "Insurance coverage, prior authorization, appeals, navigating cost and access",
    exampleQuestions: [
      "What are the steps to appeal a denied GLP-1 prior authorization?",
      "How can someone keep treatment going after losing coverage?",
    ],
    licenseRequired: false,
  },
];

// ── Healthcare topic areas + example questions ───────────────────────────────
export interface TopicArea {
  id: string;
  name: string;
  questions: string[];
}

export const TOPIC_AREAS: TopicArea[] = [
  {
    id: "glp1-weight",
    name: "GLP-1 medications and weight management",
    questions: [
      "What should a patient expect in the first month on semaglutide or tirzepatide?",
      "How do you keep weight off after stopping a GLP-1, and what does the evidence say about regain?",
      "When is compounded semaglutide a reasonable option, and when is it not?",
      "How should someone compare the true monthly cost across online providers?",
    ],
  },
  {
    id: "hrt-menopause",
    name: "HRT and menopause",
    questions: [
      "How does a woman decide between a patch, gel and pill for estrogen therapy?",
      "What does the current evidence say about starting HRT and timing?",
      "Which menopause symptoms respond to non-hormonal options?",
      "What should a patient ask before starting online-only menopause care?",
    ],
  },
  {
    id: "trt-mens",
    name: "TRT and men's health",
    questions: [
      "What blood work should precede and follow starting testosterone therapy?",
      "How do injections, gels and oral testosterone actually differ in practice?",
      "What are the fertility trade-offs of starting TRT?",
      "How do you tell a legitimate online TRT clinic from a risky one?",
    ],
  },
  {
    id: "ed",
    name: "Erectile dysfunction",
    questions: [
      "When is erectile dysfunction a warning sign of heart disease?",
      "How do the common ED medications and doses differ for a first-time patient?",
      "What should a patient on blood-pressure medication know before using an ED drug?",
      "What do compounded 'stacked' ED products actually contain, and what are the risks?",
    ],
  },
  {
    id: "hair-loss",
    name: "Hair loss",
    questions: [
      "What realistically happens in the first six months on finasteride or minoxidil?",
      "How do oral and topical options compare for a given person?",
      "What should women know about hair-loss treatment that differs from men?",
      "How do you read the evidence on newer hair-loss treatments?",
    ],
  },
  {
    id: "therapy",
    name: "Online therapy and mental health",
    questions: [
      "How does someone choose between therapy and psychiatry for their situation?",
      "What should a first session on an online therapy platform look like?",
      "When does online care stop being appropriate and in-person care start?",
      "What are the real low-cost and free options for people without coverage?",
    ],
  },
  {
    id: "telehealth",
    name: "Telehealth pricing, trust and access",
    questions: [
      "What hidden fees turn a cheap advertised telehealth price into an expensive one?",
      "How should a patient verify that an online provider is legitimate?",
      "What are patients' rights when a subscription is hard to cancel?",
      "How does insurance interact with cash-pay telehealth for these treatments?",
    ],
  },
];

// ── Open research questions (editorial-editable, one-line edits) ──────────────
// Only questions we genuinely want expert input on today. Keep them evergreen
// and honest; remove one the moment it stops being open.
export const OPEN_RESEARCH_QUESTIONS: string[] = [
  "What should a GLP-1 price index measure that it does not already, to be more useful to patients?",
  "Which costs and access barriers should a menopause-care access index capture from the start?",
  "How can a patient most reliably tell a legitimate online clinic from an unsafe one?",
  "What does the evidence actually support about keeping weight off after stopping a GLP-1?",
  "Where do advertised telehealth prices most often mislead, and how should we surface that?",
];

// ── Pitch-builder select options ─────────────────────────────────────────────
export const TRACK_OPTIONS = CONTRIBUTION_TRACKS.map((t) => t.label);

export const CATEGORY_OPTIONS = [
  "GLP-1 medications and weight management",
  "HRT and menopause",
  "TRT and men's health",
  "Erectile dysfunction",
  "Hair loss",
  "Online therapy and mental health",
  "Telehealth pricing, trust and access",
  "Other / cross-topic",
];

// ── FAQ (visible text; Felix adds FAQPage schema) ────────────────────────────
export interface ContributeFaq {
  question: string;
  answer: string;
}

export const CONTRIBUTE_FAQS: ContributeFaq[] = [
  {
    question: "Does Treatments Hub accept guest articles and expert contributions?",
    answer:
      "Yes. We accept expert articles, professional commentary and research contributions from qualified healthcare professionals, researchers and patient advocates. You can write a full article, be quoted as an expert source, or collaborate on our research.",
  },
  {
    question: "Is the contributor network open now?",
    answer:
      "Yes, it is open and accepting submissions. Email research@treatmentshub.com with your pitch, or use the pitch builder on this page to prepare one.",
  },
  {
    question: "Can doctors, dietitians, pharmacists and researchers contribute?",
    answer:
      "Yes. Physicians (MD, DO), nurse practitioners and physician assistants (NP, PA), registered dietitians (RD, RDN), pharmacists (PharmD, RPh), mental-health clinicians, researchers and health economists are all welcome, each within their own area of expertise.",
  },
  {
    question: "Do I need a medical license to contribute?",
    answer:
      "Not for every track. Clinical and prescribing topics need the relevant license. But qualified researchers, health economists, benefits specialists and patient advocates can contribute within their demonstrated expertise without a medical license.",
  },
  {
    question: "What topics do you cover?",
    answer:
      "Telehealth, GLP-1 medications and weight management, menopause and hormone therapy, testosterone therapy, erectile dysfunction, hair loss, online therapy, and healthcare pricing and affordability.",
  },
  {
    question: "Is there a fee to submit or publish?",
    answer:
      "No. There are no submission fees and no publication fees. We do not charge contributors, and we do not pay for guest posts or sell placement.",
  },
  {
    question: "Are contributors paid?",
    answer:
      "No. Contributions are not paid. Contributors receive a byline, a verified author profile and a citable published piece, not payment. We say this plainly so there is no confusion.",
  },
  {
    question: "Do contributors get an author profile?",
    answer:
      "Yes. Published contributors get a profile at /contributors with their name, verified credentials shown as text, areas of expertise and links to their published pieces.",
  },
  {
    question: "Can I contribute without writing a full article?",
    answer:
      "Yes. As an expert source you can answer a single research question, give a short interview, or let us quote you. Ten to fifteen minutes is enough to be useful.",
  },
  {
    question: "How do I become a quoted expert source?",
    answer:
      "Email research@treatmentshub.com and tell us your area. When a relevant piece comes up we send you the question, you answer briefly, and we show you the exact quote for approval before it is published.",
  },
  {
    question: "Can I collaborate on your research?",
    answer:
      "Yes. You can share data, suggest research questions, give methodological feedback, or help interpret pricing and access data. We describe your role factually and do not offer academic credit or co-authorship.",
  },
  {
    question: "Can I suggest a topic?",
    answer:
      "Yes. Suggesting a topic or an open research question is welcome, through the pitch builder or by email. A suggestion is not a commitment to publish.",
  },
  {
    question: "How are credentials verified?",
    answer:
      "Before a profile goes live we check your credentials against a primary source: a license registry, an institutional page, or identity and credential documents you supply. We mark a profile verified only after that check.",
  },
  {
    question: "Can I link to my own site?",
    answer:
      "Contributors may include one link to a practice or professional profile, subject to our editorial link policy. Links are editorial, not guaranteed, and we do not offer paid or exchanged links.",
  },
  {
    question: "How do I submit a pitch?",
    answer:
      "Use the pitch builder on this page to prepare a plain-text pitch, then open an email draft or copy it and send it to research@treatmentshub.com. Opening a draft does not submit anything; your pitch reaches us only when you send the email.",
  },
  {
    question: "What is the review timeline?",
    answer:
      "We aim to reply to a pitch within about two weeks. All submissions are subject to editorial acceptance, and medical content is checked for accuracy before publishing, so timing varies with the topic.",
  },
  {
    question: "Is a contributor the same as a medical reviewer?",
    answer:
      "No. Medical reviewers check the accuracy of medical statements and carry a dated review byline. Contributors write articles, give quoted commentary or help with research. Being a contributor or a quoted source does not make you a medical reviewer of any page.",
  },
];
