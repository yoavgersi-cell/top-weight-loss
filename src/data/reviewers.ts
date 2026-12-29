// ───── Medical reviewers ─────
// Code-authoritative reviewer profiles and the page review log. Lives in code,
// not the CMS blob, so a CMS save can never blank a byline, and so the same
// Person entity (same @id) is emitted on every page that names the reviewer.
//
// House rules:
//   - Every credential, degree and employer is as supplied by the reviewer.
//     Nothing is added, upgraded or inferred. No credential letters that the
//     person does not hold.
//   - A page says "reviewed" and emits `reviewedBy` / `lastReviewed` ONLY when
//     REVIEW_LOG has an entry for it. Pages without an entry name the site's
//     medical reviewer as staff - never as having reviewed that page.
//   - The byline wording is "Reviewed for medical accuracy by", not "Medically
//     reviewed by a doctor": our reviewer is a medical laboratory scientist
//     with an MPH, and the wording must not imply a prescribing clinician.

export const HUB_ORIGIN = "https://www.treatmentshub.com";

export interface ReviewerCredential {
  title: string;
  issuer: string;
  detail?: string;
}

export interface ReviewerEducation {
  degree: string;
  school: string;
  location?: string;
  detail: string;
}

export interface ReviewerExperienceGroup {
  area: string;
  items: string[];
}

export interface ReviewerWork {
  title: string;
  outlet: string;
  url: string;
}

export interface Reviewer {
  slug: string;
  /** Plain name, no suffixes. */
  name: string;
  /** Full legal/profile name when it differs from `name` (schema alternateName). */
  fullName?: string;
  /** Post-nominal letters, in display order. */
  credentials: string[];
  /** Role as shown on the profile page and as schema jobTitle. */
  jobTitle: string;
  /** Byline override: a shorter role, or "" to show none (when the name and
   *  credentials already say it, e.g. "Dr. ..., MBBS"). Defaults to jobTitle. */
  bylineTitle?: string;
  /** Profile eyebrow / roster role label. Defaults to "Medical reviewer".
   *  Set to "Nutrition reviewer" for a nutritionist so the profile never
   *  implies a prescribing clinician. */
  roleLabel?: string;
  /** When true, this reviewer's portrait is never rendered in the inline
   *  review-bar byline (profile pages still show it). The byline credit is
   *  text only. Operator rule for Francheska Capistrano. */
  noBylinePhoto?: boolean;
  /** One line under the name: what the person is, in plain words. */
  headline: string;
  /** 40-60 words, third person. */
  shortBio: string;
  /** Long bio, one paragraph per entry. */
  longBio: string[];
  image: { src: string; webp: string; thumb: string; width: number; height: number };
  licensure: ReviewerCredential[];
  education: ReviewerEducation[];
  experience: ReviewerExperienceGroup[];
  specialties: string[];
  selectedWork: ReviewerWork[];
  /** Public profile URLs (LinkedIn etc.). Only real, supplied URLs. */
  sameAs: string[];
  linkedin?: string;
  /** What this reviewer checks on a page, in the reviewer's scope statement. */
  scope: string;
  /** Verticals this reviewer covers. */
  verticals: string[];
  /** Month the reviewer joined, YYYY-MM. */
  since: string;
}

export const REVIEWERS: Reviewer[] = [
  {
    slug: "francheska-capistrano",
    name: "Francheska Capistrano",
    fullName: "Francheska Lynn Capistrano",
    credentials: ["RMT", "MPH"],
    jobTitle: "Medical Content Reviewer",
    // Operator rule: her portrait never shows in the inline review-bar byline
    // (her profile page keeps it). Her review assignments/dates are unchanged.
    noBylinePhoto: true,
    headline: "Licensed Medical Laboratory Scientist (Registered Medical Technologist) and Master of Public Health graduate",
    shortBio:
      "Francheska Capistrano is a licensed Medical Laboratory Scientist with a Master of Public Health degree. She has coordinated international clinical trials, with a focus on protocol compliance, clinical documentation and data review, and writes and reviews evidence-based health content for patient and physician audiences.",
    longBio: [
      "Francheska Capistrano is a licensed Medical Laboratory Scientist (Registered Medical Technologist) with a Master of Public Health degree. She has experience coordinating international clinical trials, with a focus on protocol compliance, study documentation, protocol-related workflows and clinical research systems, and she is building experience in eSource implementation: translating trial protocols, schedules of events, assessments and documentation requirements into accurate, compliant electronic workflows.",
      "As a content curator for health, medical and wellness businesses, she translates evidence-based knowledge into accessible formats for wider audiences, with a particular interest in sleep science, sleep health and sleep hygiene. Her writing includes evidence-based health articles, patient education materials, research summaries and clinical research content. As a medical content reviewer, she combines scientific accuracy, critical appraisal and clear communication to ensure content is credible and easy to understand.",
      "At Treatments Hub she reviews the medical and scientific statements in our guides, reviews and comparisons: how GLP-1 and other treatments work, what the cited trials and regulators actually say, and whether the terminology and claims match the evidence. She does not choose providers, set prices or rankings, or take part in commercial partnerships.",
    ],
    image: {
      src: "/reviewers/francheska-capistrano.jpg",
      webp: "/reviewers/francheska-capistrano.webp",
      thumb: "/reviewers/francheska-capistrano-160.webp",
      width: 800,
      height: 800,
    },
    licensure: [
      {
        title: "Licensed Medical Laboratory Scientist (Registered Medical Technologist)",
        issuer: "Professional licensure, Philippines",
        detail: "Formal training in clinical laboratory medicine, diagnostic testing, microbiology, hematology, immunology, clinical chemistry, pathology and disease processes.",
      },
    ],
    education: [
      {
        degree: "Master of Public Health (MPH)",
        school: "University of Essex",
        location: "United Kingdom",
        detail: "Advanced training in epidemiology, public health research, health promotion, biostatistics, disease prevention and evidence-based healthcare practice.",
      },
      {
        degree: "Bachelor of Science in Medical Laboratory Science",
        school: "Saint Louis University",
        location: "Baguio City, Philippines",
        detail: "Clinical laboratory medicine, diagnostic testing, microbiology, hematology, immunology, clinical chemistry and pathology.",
      },
    ],
    experience: [
      {
        area: "Clinical research",
        items: [
          "Supporting international clinical trials: protocol compliance monitoring, clinical documentation review, source data verification and data quality checks",
          "Clinical trial coordination, study documentation and protocol-related workflows in clinical research systems",
          "eSource implementation: translating protocols, schedules of events and assessments into compliant electronic workflows",
          "Regulatory and ethics documentation support; clinical data review and reconciliation",
          "Good Clinical Practice (GCP)-aligned research processes",
        ],
      },
      {
        area: "Medical writing and content review",
        items: [
          "Evidence-based health articles, patient education materials and clinical research summaries",
          "Content curation for health, medical and wellness businesses: translating evidence into accessible formats",
          "Medical blogs, healthcare content and SEO/AEO medical content",
          "Physician- and patient-facing educational materials",
        ],
      },
      {
        area: "Medical fact-checking and evidence appraisal",
        items: [
          "Evaluating health information for scientific accuracy, evidence alignment, clinical relevance and correct terminology",
          "Reviewing scientific literature, clinical studies and medical references to assess evidence quality and identify unsupported or outdated claims",
          "Consistency with published research and clinical guidelines; clear communication of complex concepts for general audiences",
        ],
      },
      {
        area: "Healthcare and digital health",
        items: [
          "Work with clinical research teams, telehealth platforms, digital health companies and healthcare content teams",
          "Collaboration with physicians, clinical researchers, healthcare providers, research coordinators and medical content teams",
        ],
      },
    ],
    specialties: [
      "Clinical trial coordination and GCP",
      "Clinical laboratory medicine",
      "Epidemiology and biostatistics",
      "Evidence appraisal and medical fact-checking",
      "Patient education and health communication",
      "Sleep science and sleep health",
    ],
    selectedWork: [
      { title: "The gap your recruitment forecast can't see", outlet: "83bar", url: "https://www.83bar.com/the-gap-your-recruitment-forecast-cant-see/" },
      { title: "Can AI accelerate patient recruitment?", outlet: "83bar", url: "https://www.83bar.com/can-ai-accelerate-patient-recruitment/" },
      { title: "Why are so many referrals lost before screening really begins?", outlet: "Antidote", url: "https://www.antidote.me/blog/why-are-so-many-referrals-lost-before-screening-really-begins" },
      { title: "Neurology enrollment: why sites miss dates even when willing patients are willing to enroll", outlet: "Antidote", url: "https://www.antidote.me/blog/neurology-enrollment-why-sites-miss-dates-even-if-willing-patients-are-willing-to-enroll" },
    ],
    sameAs: ["https://www.linkedin.com/in/francheskacapistrano/"],
    linkedin: "https://www.linkedin.com/in/francheskacapistrano/",
    scope:
      "Reviews the medical and scientific statements on a page: mechanism of action, clinical-trial figures, regulatory status, contraindications, side effects and terminology. Does not review prices, rankings, partner selection or provider descriptions, which are editorial.",
    verticals: ["weight-loss", "hair-loss", "trt", "hrt", "online-therapy"],
    since: "2026-10",
  },
  {
    slug: "buddhini-dolapihilla",
    name: "Dr. B. Dolapihilla",
    fullName: "Buddhini Niroshika Dolapihilla",
    credentials: ["MBBS"],
    jobTitle: "Medical Doctor and Medical Writer",
    bylineTitle: "",
    headline: "Medical doctor (MBBS, University of Colombo) and medical writer specialising in evidence-based content",
    shortBio:
      "Dr. B. Dolapihilla is a medical doctor (MBBS) and medical writer who graduated from the Faculty of Medicine, University of Colombo, Sri Lanka. She specialises in evidence-based medical writing, research synthesis and literature searching across MEDLINE, PubMed, Scopus and the Cochrane Library.",
    longBio: [
      "Dr. B. Dolapihilla is a medical doctor (MBBS, University of Colombo) and medical writer. Her portfolio includes systematic and narrative reviews, quantitative research projects, four medical device manuals, 16 medical white papers, four eBooks and 12 pharmaceutical investigator's brochures.",
      "She also contributes as an author and medical reviewer to health websites, translating complex scientific information into clear, accessible content. Combining clinical knowledge with research and writing expertise, she supports clients in developing accurate, well-referenced medical content for professional and public audiences.",
      "Since September 2025 she has been the Medical Officer in Charge of the Blood Bank at Mullaitivu District General Hospital, National Blood Transfusion Service, Sri Lanka. Her clinical training includes postings in general surgery, neuro-trauma, rheumatology, internal medicine and paediatric surgery at the National Hospital of Sri Lanka and Lady Ridgeway Hospital for Children.",
      "Her role with Treatments Hub is medical content review. It does not involve prescribing or treating patients.",
    ],
    image: {
      src: "/reviewers/buddhini-dolapihilla.jpg",
      webp: "/reviewers/buddhini-dolapihilla.webp",
      thumb: "/reviewers/buddhini-dolapihilla-160.webp",
      width: 800,
      height: 800,
    },
    licensure: [
      { title: "MBBS (Bachelor of Medicine, Bachelor of Surgery)", issuer: "Faculty of Medicine, University of Colombo" },
      {
        title: "Eligible for Limited Registration with APHRA",
        issuer: "Australian Health Practitioner Regulation Agency",
        detail: "Eligibility as stated on her CV; this is not full registration",
      },
      { title: "EPIC Verified", issuer: "EPIC", detail: "Primary-source credential verification" },
      { title: "Advanced Life Support Provider (ALS ERC certified)", issuer: "European Resuscitation Council" },
      { title: "Basic Life Support certified", issuer: "As listed on her CV" },
    ],
    education: [
      {
        degree: "MBBS (Bachelor of Medicine, Bachelor of Surgery)",
        school: "Faculty of Medicine, University of Colombo",
        location: "Sri Lanka",
        detail: "2016 to 2023",
      },
    ],
    experience: [
      {
        area: "Clinical (Sri Lanka)",
        items: [
          "Medical Officer in Charge, Blood Bank, District General Hospital Mullaitivu, National Blood Transfusion Service (Sep 2025 to present)",
          "Resident Medical Officer, General Surgery, National Hospital of Sri Lanka (Feb 2025 to present)",
          "Resident House Officer, Neuro Trauma ETU/ICU, National Hospital of Sri Lanka (Dec 2024 to Feb 2025)",
          "Resident House Officer, Rheumatology and Rehabilitation, National Hospital of Sri Lanka (Oct to Dec 2024)",
          "Intern Medical Officer, Internal Medicine, National Hospital of Sri Lanka (Apr to Oct 2024)",
          "Intern Medical Officer, Professorial Paediatric Surgical Unit, Lady Ridgeway Hospital for Children (Oct 2023 to Apr 2024)",
        ],
      },
      {
        area: "Medical writing and research",
        items: [
          "Systematic and narrative reviews, quantitative research projects",
          "Four medical device manuals, 16 medical white papers, four eBooks, 12 pharmaceutical investigator's brochures",
          "Author and medical reviewer for health websites",
        ],
      },
    ],
    specialties: [
      "Evidence-based medical writing",
      "Research synthesis and systematic reviews",
      "Literature searching: MEDLINE, PubMed, Scopus, Cochrane Library",
      "Medical white papers and device manuals",
      "Pharmaceutical investigator's brochures",
    ],
    selectedWork: [
      {
        title: "Impact of COVID-19 pandemic on caregivers of persons with epilepsy: a systematic review",
        outlet: "Epilepsy & Behavior (2023)",
        url: "https://doi.org/10.1016/j.yebeh.2023.109516",
      },
      {
        title: "Morphology of ejaculatory ducts: a systematic review",
        outlet: "Clinical Anatomy",
        url: "https://doi.org/10.1002/ca.23557",
      },
    ],
    sameAs: ["https://www.linkedin.com/in/dr-buddhini-dolapihilla-1492a9186/"],
    linkedin: "https://www.linkedin.com/in/dr-buddhini-dolapihilla-1492a9186/",
    scope: "Reviews the medical and scientific statements in the content she is assigned to. A review is listed on a page only once it has actually been done.",
    verticals: [],
    since: "2026-11",
  },
  {
    slug: "maria-belen-riselli",
    // Operator-set display: reader-facing name is the first names only; the full
    // legal name is kept as the schema alternateName / legal record, not shown
    // prominently. Title is "Licensed Nutritionist" (the "(Argentina)" suffix is
    // dropped from everything the reader sees).
    name: "María Belén",
    fullName: "María Belén Riselli Pesci",
    // She holds no post-nominal letters, so credentials is empty: no "RD"/"MD".
    credentials: [],
    jobTitle: "Licensed Nutritionist",
    roleLabel: "Nutrition reviewer",
    headline: "Licensed nutritionist focused on women's hormonal health and GLP-1 patient nutrition.",
    shortBio:
      "María Belén is a licensed nutritionist in Argentina with seven years of experience in women's hormonal health, menopause, PCOS, insulin resistance and metabolic health. She supports patients on GLP-1 medications with guidance on protein intake, hydration, muscle preservation and digestive side effects, and runs a private practice in Córdoba.",
    longBio: [
      "María Belén is a licensed nutritionist with seven years of experience in women's hormonal health, menopause, PCOS, insulin resistance and metabolic health.",
      "She supports patients using GLP-1 medications with personalized guidance on protein intake, hydration, muscle preservation and digestive side effects. She runs a private practice in Córdoba, Argentina, and works with patients online.",
      "At Treatments Hub she reviews nutrition and GLP-1 patient-guidance content: dietary guidance, protein, hydration and nutrient advice, and lifestyle support during GLP-1 treatment. She does not review pricing, legal matters, company legitimacy or medication safety, which are outside a nutritionist's scope.",
    ],
    image: {
      src: "/reviewers/maria-belen-riselli.jpg",
      webp: "/reviewers/maria-belen-riselli.webp",
      thumb: "/reviewers/maria-belen-riselli-160.webp",
      width: 800,
      height: 800,
    },
    licensure: [
      {
        title: "Licensed Nutritionist",
        issuer: "Professional licensure, Argentina",
        detail: "Practises as a licensed nutritionist in Córdoba, Argentina, and online.",
      },
    ],
    education: [
      {
        degree: "Degree in Nutrition",
        school: "Universidad Nacional de Córdoba",
        location: "Argentina",
        detail: "Graduated 2019. Training in clinical nutrition, metabolic health and dietary management.",
      },
    ],
    experience: [
      {
        area: "Clinical nutrition",
        items: [
          "Seven years of practice in women's hormonal health, menopause, PCOS, insulin resistance and metabolic health",
          "Nutrition support for patients using GLP-1 medications: protein intake, hydration, muscle preservation and digestive side effects",
          "Private practice in Córdoba, Argentina, with online patients",
        ],
      },
      {
        area: "Content review",
        items: [
          "Reviews nutrition and GLP-1 patient-guidance content for Treatments Hub: dietary guidance, protein, hydration and nutrient advice, and lifestyle support during GLP-1 treatment",
        ],
      },
    ],
    specialties: [
      "Women's hormonal health",
      "Menopause",
      "PCOS",
      "Insulin resistance",
      "Metabolic health",
      "GLP-1 patient nutrition",
    ],
    selectedWork: [],
    sameAs: [],
    scope:
      "Reviews the nutrition and GLP-1 patient-guidance content on a page: dietary guidance, protein/hydration/nutrient advice, and lifestyle support during GLP-1 treatment. Does not review pricing, legal matters, company legitimacy, or medication safety, which are outside a nutritionist's scope.",
    verticals: ["weight-loss"],
    since: "2026-12",
  },

];

/** The reviewer named sitewide as the site's medical reviewer. */
export const SITE_REVIEWER_SLUG = "francheska-capistrano";

// ───── Review log ─────
// Keyed by the hub's content path (e.g. "/weight-loss/articles/is-medvi-legit").
// An entry means the named reviewer actually reviewed that page on that date.
// Add entries only when a review happened; never backfill dates.
export interface PageReview {
  reviewer: string; // Reviewer.slug
  reviewedAt: string; // YYYY-MM-DD
}

// 2026-10-04: full-site review by Francheska Capistrano - every content page
// that carried the review bar on that date (operator-confirmed). Pages
// created after this date are NOT covered; add them here when reviewed.
const REVIEWED_2026_10_04: string[] = [
  // Dec 6, 2026: operator confirmed the home page ("/") was not reviewed by the
  // listed reviewer, so its entry is dropped: the home page shows no "Medically
  // reviewed by" line and emits no reviewedBy / lastReviewed. Add it back only on
  // a real, dated review.
  "/hair-loss",
  "/hair-loss/articles",
  "/hair-loss/articles/best-online-hair-loss-treatment",
  "/hair-loss/articles/can-stress-cause-hair-loss",
  "/hair-loss/articles/dht-and-hair-loss",
  "/hair-loss/articles/do-hair-loss-shampoos-work",
  "/hair-loss/articles/does-finasteride-lower-testosterone",
  "/hair-loss/articles/does-finasteride-work",
  "/hair-loss/articles/dutasteride-vs-finasteride",
  "/hair-loss/articles/finasteride-and-minoxidil-together",
  "/hair-loss/articles/finasteride-side-effects",
  "/hair-loss/articles/finasteride-vs-minoxidil",
  "/hair-loss/articles/hair-loss-treatment-cost",
  "/hair-loss/articles/hair-loss-treatment-for-women",
  "/hair-loss/articles/hair-transplant-vs-medication",
  "/hair-loss/articles/happyhead-alternatives",
  "/hair-loss/articles/happyhead-cost",
  "/hair-loss/articles/hims-alternatives",
  "/hair-loss/articles/how-to-stop-hair-loss",
  "/hair-loss/articles/iron-deficiency-hair-loss",
  "/hair-loss/articles/is-happyhead-legit",
  "/hair-loss/articles/is-maximus-legit",
  "/hair-loss/articles/is-petermd-legit",
  "/hair-loss/articles/keeps-alternatives",
  "/hair-loss/articles/maximus-alternatives",
  "/hair-loss/articles/maximus-cost",
  "/hair-loss/articles/menopause-hair-loss",
  "/hair-loss/articles/microneedling-for-hair-loss",
  "/hair-loss/articles/minoxidil-shedding-phase",
  "/hair-loss/articles/norwood-scale",
  "/hair-loss/articles/oral-minoxidil-online",
  "/hair-loss/articles/oral-minoxidil-vs-topical-minoxidil",
  "/hair-loss/articles/petermd-alternatives",
  "/hair-loss/articles/petermd-cost",
  "/hair-loss/articles/receding-hairline-treatment",
  "/hair-loss/articles/saw-palmetto-hair-loss",
  "/hair-loss/articles/topical-finasteride",
  "/hair-loss/articles/veradermics-vdphl01",
  "/hair-loss/happyhead-vs-petermd",
  "/hair-loss/hims-vs-happy-head",
  "/hair-loss/hims-vs-keeps",
  "/hair-loss/keeps-vs-happy-head",
  "/hair-loss/keeps-vs-maximus",
  "/hair-loss/maximus-vs-happy-head",
  "/hair-loss/maximus-vs-petermd",
  "/hair-loss/reviews",
  "/hair-loss/reviews/happyhead",
  "/hair-loss/reviews/hims",
  "/hair-loss/reviews/keeps",
  "/hair-loss/reviews/maximus",
  "/hair-loss/reviews/ro",
  "/hair-loss/ro-vs-happy-head",
  "/hair-loss/ro-vs-maximus",
  "/hrt",
  "/hrt/articles",
  "/hrt/articles/bioidentical-hormones-explained",
  "/hrt/articles/estrogen-patch-vs-pill",
  "/hrt/articles/how-long-can-you-stay-on-hrt",
  "/hrt/articles/hrt-and-hair-thinning",
  "/hrt/articles/hrt-and-libido",
  "/hrt/articles/hrt-pros-and-cons",
  "/hrt/articles/hrt-side-effects",
  "/hrt/articles/hrt-vs-birth-control",
  "/hrt/articles/is-hrt-the-same-as-trt",
  "/hrt/articles/non-hormonal-menopause-treatment",
  "/hrt/articles/perimenopause-vs-menopause",
  "/hrt/articles/what-is-hrt",
  "/hrt/articles/when-to-start-hrt",
  // (Oct 8, 2026: the five non-partner HRT reviews and the two comparisons
  // built on them were retired; their entries are gone with the pages.)
  "/hrt/midi-vs-winona",
  "/hrt/reviews",
  "/hrt/reviews/gala",
  "/hrt/reviews/midi",
  "/hrt/reviews/winona",
  "/online-therapy",
  "/online-therapy/articles",
  "/online-therapy/articles/cbt-online",
  "/online-therapy/articles/does-betterhelp-take-insurance",
  "/online-therapy/articles/does-online-therapy-work",
  "/online-therapy/articles/does-talkspace-take-insurance",
  "/online-therapy/articles/free-and-low-cost-therapy-options",
  "/online-therapy/articles/how-much-does-betterhelp-cost",
  "/online-therapy/articles/is-betterhelp-legit",
  "/online-therapy/articles/is-talkiatry-legit",
  "/online-therapy/articles/online-couples-therapy",
  "/online-therapy/articles/online-psychiatry",
  "/online-therapy/articles/online-therapy-cost",
  "/online-therapy/articles/online-therapy-for-anxiety",
  "/online-therapy/articles/online-therapy-for-depression",
  "/online-therapy/articles/online-therapy-reddit",
  "/online-therapy/articles/online-therapy-that-takes-insurance",
  "/online-therapy/articles/online-therapy-vs-in-person",
  "/online-therapy/articles/online-therapy-with-medication",
  "/online-therapy/articles/therapy-vs-psychiatry",
  "/online-therapy/articles/types-of-therapy",
  "/online-therapy/betterhelp-vs-talkspace",
  "/online-therapy/headspace-vs-betterhelp",
  "/online-therapy/reviews",
  "/online-therapy/reviews/betterhelp",
  "/online-therapy/reviews/headspace",
  "/online-therapy/reviews/talkiatry",
  "/online-therapy/reviews/talkspace",
  "/online-therapy/talkspace-vs-talkiatry",
  "/trt/articles",
  "/trt/articles/can-you-stop-trt",
  "/trt/articles/does-trt-cause-hair-loss",
  "/trt/articles/does-trt-increase-libido",
  "/trt/articles/free-vs-total-testosterone",
  "/trt/articles/is-trt-bad-for-you",
  "/trt/articles/is-trt-covered-by-insurance",
  "/trt/articles/low-testosterone-symptoms",
  "/trt/articles/normal-testosterone-levels-by-age",
  "/trt/articles/testosterone-cypionate-vs-enanthate",
  "/trt/articles/testosterone-injections-vs-cream-vs-oral",
  "/trt/articles/trt-and-estrogen",
  "/trt/articles/trt-blood-work",
  "/trt/articles/trt-clinic-vs-online",
  "/trt/articles/what-is-medvi-quad",
  "/trt/hims-vs-male-excel",
  "/trt/hone-health-vs-maximus",
  "/trt/maximus-vs-hims",
  "/trt/reviews",
  "/trt/reviews/dudemeds",
  "/trt/reviews/hims",
  "/trt/reviews/marek",
  "/trt/reviews/maximus",
  "/trt/reviews/medvi-quad",
  "/trt/reviews/petermd",
  "/weight-loss",
  "/weight-loss/altrx-vs-embody",
  "/weight-loss/altrx-vs-ro",
  "/weight-loss/altrx-vs-trimrx",
  "/weight-loss/altrx-vs-wellmedr",
  "/weight-loss/articles",
  "/weight-loss/articles/altrx-cost",
  "/weight-loss/articles/best-glp1-for-weight-loss",
  "/weight-loss/articles/best-mounjaro-alternatives",
  "/weight-loss/articles/best-noom-alternatives",
  "/weight-loss/articles/best-ozempic-alternatives",
  "/weight-loss/articles/best-ro-alternatives",
  "/weight-loss/articles/best-tirzepatide-online",
  "/weight-loss/articles/best-wegovy-alternatives",
  "/weight-loss/articles/can-you-get-ozempic-without-doctor",
  "/weight-loss/articles/choosing-telehealth-weight-loss-provider",
  "/weight-loss/articles/compounded-semaglutide-vs-brand-name",
  "/weight-loss/articles/directmeds-alternatives",
  "/weight-loss/articles/directmeds-cost",
  "/weight-loss/articles/embody-alternatives",
  "/weight-loss/articles/embody-cost",
  "/weight-loss/articles/exercise-while-on-glp1-medication",
  "/weight-loss/articles/first-month-weight-loss-medication",
  "/weight-loss/articles/glp1-weight-loss-for-women",
  "/weight-loss/articles/glp1-weight-loss-over-40",
  "/weight-loss/articles/glp1-with-insurance",
  "/weight-loss/articles/healthrx-cost",
  "/weight-loss/articles/how-glp1-medications-work",
  "/weight-loss/articles/how-long-for-semaglutide-to-work",
  "/weight-loss/articles/how-to-get-ozempic-online",
  "/weight-loss/articles/in-person-vs-online-weight-loss",
  "/weight-loss/articles/is-altrx-legit",
  "/weight-loss/articles/is-directmeds-legit",
  "/weight-loss/articles/is-embody-legit",
  "/weight-loss/articles/is-medvi-legit",
  "/weight-loss/articles/is-shed-legit",
  "/weight-loss/articles/is-sprout-legit",
  "/weight-loss/articles/is-trimrx-legit",
  "/weight-loss/articles/is-wellmedr-legit",
  "/weight-loss/articles/medvi-alternatives",
  "/weight-loss/articles/medvi-cost",
  "/weight-loss/articles/medvi-tirzepatide-cost",
  "/weight-loss/articles/menopause-weight-gain",
  "/weight-loss/articles/mounjaro-vs-ozempic",
  "/weight-loss/articles/ozempic-hair-loss",
  "/weight-loss/articles/ozempic-vs-wegovy-differences",
  "/weight-loss/articles/semaglutide-cost-per-month",
  "/weight-loss/articles/shed-alternatives",
  "/weight-loss/articles/sprout-cost",
  "/weight-loss/articles/stopping-glp1-medication-what-happens",
  "/weight-loss/articles/testosterone-and-weight-loss",
  "/weight-loss/articles/tirzepatide-vs-semaglutide",
  "/weight-loss/articles/trimrx-alternatives",
  "/weight-loss/articles/trimrx-cost",
  "/weight-loss/articles/weight-loss-medication-cost-guide",
  "/weight-loss/articles/weight-loss-medication-that-works-fast",
  "/weight-loss/articles/weight-loss-medication-without-insurance",
  "/weight-loss/articles/weight-loss-plateau-what-to-do",
  "/weight-loss/articles/wellmedr-alternatives",
  // Dec 11, 2026: Dr. Dolapihilla reviewed this page and returned clinical corrections, applied; the prior unreviewed Francheska stamp removed.
  "/weight-loss/articles/what-to-eat-on-glp1-medication",
  "/weight-loss/articles/who-qualifies-for-glp1-weight-loss",
  "/weight-loss/articles/zepbound-vs-wegovy",
  "/weight-loss/articles/zepbound-vs-wegovy-vs-ozempic",
  "/weight-loss/best-online-weight-loss-programs",
  "/weight-loss/best-weight-loss-injections",
  "/weight-loss/cheapest-glp1",
  "/weight-loss/cheapest-weight-loss-medication",
  "/weight-loss/embody-vs-medvi",
  "/weight-loss/embody-vs-ro",
  // Dec 11, 2026: Dr. Dolapihilla reviewed this page and returned clinical corrections, applied; the prior unreviewed Francheska stamp removed.
  "/weight-loss/glp1-weight-loss-statistics",
  "/weight-loss/how-to-choose-a-glp1-provider",
  "/weight-loss/how-we-rank",
  "/weight-loss/medvi-vs-altrx",
  "/weight-loss/medvi-vs-trimrx",
  "/weight-loss/medvi-vs-wellmedr",
  "/weight-loss/ozempic-alternatives",
  "/weight-loss/retatrutide-weight-loss",
  "/weight-loss/reviews",
  "/weight-loss/reviews/bmimd",
  "/weight-loss/reviews/directmeds",
  // Dec 11, 2026: Dr. Dolapihilla reviewed this page and returned clinical corrections, applied; the prior unreviewed Francheska stamp removed.
  "/weight-loss/reviews/healthrx",
  "/weight-loss/reviews/medvi",
  "/weight-loss/reviews/noom",
  "/weight-loss/reviews/ro",
  "/weight-loss/reviews/shed",
  "/weight-loss/reviews/sprout",
  "/weight-loss/reviews/trimrx",
  "/weight-loss/reviews/wellmedr",
  "/weight-loss/ro-vs-wellmedr",
  "/weight-loss/sprout-vs-wellmedr",
  "/weight-loss/tirzepatide",
  "/weight-loss/trimrx-vs-wellmedr",
];

// Pages published and reviewed after the full-site pass.
// 2026-10-26: Francheska Capistrano reviewed every content page that had no
// log entry at that date - the pages created after the Oct 4 and Oct 14 passes
// (TRT guides and comparisons, the weight-loss keyword landing pages, newer
// articles, reviews and battles) - operator-confirmed on Oct 26, 2026. Legal
// pages and the quiz are not medical content and are deliberately not listed.
const REVIEWED_2026_10_26: string[] = [
  "/ed/articles",
  "/ed/articles/buying-ed-medication-online-safely",
  "/ed/articles/ed-and-diabetes",
  "/ed/articles/ed-in-your-20s-and-30s",
  "/ed/articles/ed-pills-and-blood-pressure-medication",
  "/ed/articles/sildenafil-doses-explained",
  "/ed/reviews",
  "/hair-loss/articles/does-minoxidil-work",
  "/hair-loss/hims-vs-nutrafol",
  "/hair-loss/hims-vs-ro",
  "/hair-loss/keeps-vs-ro",
  "/hair-loss/reviews/nutrafol",
  "/hair-loss/women",
  "/hrt/articles/how-to-get-hrt-online",
  "/hrt/articles/hrt-black-box-warning-removed",
  "/hrt/articles/is-winona-legit",
  "/hrt/articles/menopause-complete-guide",
  "/hrt/articles/online-hrt-cost",
  "/trt",
  "/trt/articles/best-online-trt-clinics-compared",
  "/trt/articles/easiest-way-to-get-trt-online",
  "/trt/articles/how-to-get-trt-online",
  "/trt/articles/is-trt-safe",
  "/trt/articles/signs-of-low-testosterone",
  "/trt/articles/testosterone-injections-vs-gel",
  "/trt/articles/testosterone-levels-by-age",
  "/trt/articles/trt-and-fertility",
  "/trt/articles/trt-benefits",
  "/trt/articles/trt-cost",
  "/trt/articles/trt-guide",
  "/trt/articles/trt-results-timeline",
  "/trt/articles/trt-side-effects",
  "/trt/articles/types-of-trt",
  "/trt/articles/what-causes-low-testosterone",
  "/trt/articles/what-is-trt",
  "/trt/cheapest-online-trt",
  "/trt/dudemeds-vs-brightmeds",
  "/trt/fridays-vs-brightmeds",
  "/trt/hone-health-alternatives",
  "/trt/hone-vs-dudemeds",
  "/trt/hone-vs-fridays",
  "/trt/hone-vs-maleexcel",
  "/trt/hone-vs-taurus",
  "/trt/hone-vs-tmates",
  "/trt/maleexcel-vs-brightmeds",
  "/trt/maleexcel-vs-dudemeds",
  "/trt/maleexcel-vs-fridays",
  "/trt/reviews/maleexcel",
  "/trt/reviews/taurus",
  "/trt/reviews/tmates",
  "/trt/taurus-vs-brightmeds",
  "/trt/taurus-vs-dudemeds",
  "/trt/tmates-vs-brightmeds",
  "/trt/tmates-vs-dudemeds",
  "/trt/tmates-vs-fridays",
  "/trt/tmates-vs-maleexcel",
  "/weight-loss/altrx-vs-eden",
  "/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule",
  "/weight-loss/articles/before-you-prepay-glp1",
  "/weight-loss/articles/foundayo-vs-wegovy-pill",
  "/weight-loss/articles/glp1-after-65-medicare",
  "/weight-loss/articles/glp1-true-cost-month-1-vs-year-one",
  "/weight-loss/articles/glp1-weight-loss-online-complete-guide",
  "/weight-loss/articles/lost-insurance-coverage-zepbound-wegovy",
  "/weight-loss/articles/stopping-glp1-weight-regain-complete-guide",
  "/weight-loss/articles/wegovy-pill-price-online",
  "/weight-loss/articles/what-100-to-200-a-month-gets-you-glp1",
  "/weight-loss/articles/zepbound-price-online",
  "/weight-loss/best-online-weight-loss-programs",
  "/weight-loss/best-weight-loss-injections",
  "/weight-loss/calibrate-vs-embody",
  "/weight-loss/cheapest-weight-loss-medication",
  "/weight-loss/eden-vs-embody",
  "/weight-loss/eden-vs-ro",
  "/weight-loss/embody-vs-altrx-vs-wellmedr",
  "/weight-loss/found-vs-embody",
  "/weight-loss/glp1-pills-vs-injections",
  "/weight-loss/glp1-weight-loss-statistics",
  "/weight-loss/medvi-vs-healthrx-vs-directmeds",
  "/weight-loss/medvi-vs-trimrx-vs-shed",
  "/weight-loss/reviews/bodybuildinghealth",
  "/weight-loss/reviews/calibrate",
  "/weight-loss/reviews/eden",
  "/weight-loss/reviews/found",
  "/weight-loss/reviews/livbody",
  "/weight-loss/reviews/luvo",
  "/weight-loss/reviews/medgm",
  "/weight-loss/reviews/sequence",
  "/weight-loss/reviews/skinnyrx",
  "/weight-loss/reviews/wellorithm",
  "/weight-loss/reviews/yucca",
  "/weight-loss/tirzepatide",
  "/weight-loss/weight-loss-pills",
  "/weight-loss/wellmedr-vs-embody-vs-trimrx",
];

const REVIEWED_LATER: Record<string, PageReview> = {
  "/weight-loss/articles/is-ro-legit": { reviewer: "francheska-capistrano", reviewedAt: "2026-10-04" },
  "/weight-loss/articles/ro-cost": { reviewer: "francheska-capistrano", reviewedAt: "2026-10-04" },
  "/weight-loss/articles/embody-tirzepatide-review": { reviewer: "francheska-capistrano", reviewedAt: "2026-10-04" },
  // Operator confirmed the review on Oct 12, 2026, the day the page shipped.
  "/weight-loss/glp1-provider-comparison": { reviewer: "francheska-capistrano", reviewedAt: "2026-10-12" },
};

// 2026-10-30: full-site review by Francheska Capistrano - every medical content
// page in the sitemap on that date, including the pages that had no entry yet
// (the ED pillar and heart-health guide, the six GEO guides, the GLP-1
// calculators and dose schedule, the review analyses and the Black Friday
// page) - operator-confirmed on Oct 30, 2026. Legal pages, the about and
// reviewer pages, the review policy and the quiz are not medical content and
// are deliberately not listed. Earlier passes stay above as history; this list
// is spread last in REVIEW_LOG, so its date is the one shown.
const REVIEWED_2026_10_30: string[] = [
  "/ed",
  "/ed/articles",
  "/ed/articles/alternatives-to-viagra-and-cialis",
  "/ed/articles/best-4-in-1-ed-medication",
  "/ed/articles/best-ed-medicine",
  "/ed/articles/best-ed-treatments-compared",
  "/ed/articles/buying-ed-medication-online-safely",
  "/ed/articles/can-low-testosterone-cause-ed",
  "/ed/articles/ed-and-diabetes",
  "/ed/articles/ed-in-your-20s-and-30s",
  "/ed/articles/ed-pills-and-blood-pressure-medication",
  "/ed/articles/ed-treatment-cost",
  "/ed/articles/ed-treatment-near-me",
  "/ed/articles/erectile-dysfunction-heart-disease-warning-sign",
  "/ed/articles/erectile-dysfunction-treatment-complete-guide",
  "/ed/articles/latest-ed-treatments",
  "/ed/articles/natural-ed-remedies",
  "/ed/articles/over-the-counter-ed-treatment",
  "/ed/articles/quad-vs-rugiet",
  "/ed/articles/sildenafil-doses-explained",
  "/ed/articles/trimix-for-ed",
  "/ed/articles/what-causes-erectile-dysfunction",
  "/ed/dudemeds-vs-braverx",
  "/ed/ed-cost-index",
  "/ed/quad-vs-directmeds",
  "/ed/quad-vs-dudemeds",
  "/ed/quad-vs-hims",
  "/ed/reviews",
  "/ed/reviews/directmeds",
  "/ed/reviews/dudemeds",
  "/ed/reviews/hims",
  "/ed/reviews/petermd",
  "/ed/reviews/quad",
  "/ed/reviews/shed",
  "/hair-loss",
  "/hair-loss/articles",
  "/hair-loss/articles/best-online-hair-loss-treatment",
  "/hair-loss/articles/breezula-clascoterone-hair-loss",
  "/hair-loss/articles/can-stress-cause-hair-loss",
  "/hair-loss/articles/dht-and-hair-loss",
  "/hair-loss/articles/do-hair-loss-shampoos-work",
  "/hair-loss/articles/does-finasteride-lower-testosterone",
  "/hair-loss/articles/does-finasteride-work",
  "/hair-loss/articles/does-minoxidil-work",
  "/hair-loss/articles/dutasteride-vs-finasteride",
  "/hair-loss/articles/finasteride-and-minoxidil-together",
  "/hair-loss/articles/finasteride-side-effects",
  "/hair-loss/articles/finasteride-vs-minoxidil",
  "/hair-loss/articles/hair-loss-treatment-cost",
  "/hair-loss/articles/hair-loss-treatment-for-women",
  "/hair-loss/articles/hair-transplant-vs-medication",
  "/hair-loss/articles/happyhead-alternatives",
  "/hair-loss/articles/happyhead-cost",
  "/hair-loss/articles/hims-alternatives",
  "/hair-loss/articles/how-to-stop-hair-loss",
  "/hair-loss/articles/iron-deficiency-hair-loss",
  "/hair-loss/articles/is-happyhead-legit",
  "/hair-loss/articles/is-maximus-legit",
  "/hair-loss/articles/is-petermd-legit",
  "/hair-loss/articles/keeps-alternatives",
  "/hair-loss/articles/maximus-alternatives",
  "/hair-loss/articles/maximus-cost",
  "/hair-loss/articles/menopause-hair-loss",
  "/hair-loss/articles/microneedling-for-hair-loss",
  "/hair-loss/articles/minoxidil-shedding-phase",
  "/hair-loss/articles/norwood-scale",
  "/hair-loss/articles/oral-minoxidil-online",
  "/hair-loss/articles/oral-minoxidil-vs-topical-minoxidil",
  "/hair-loss/articles/petermd-alternatives",
  "/hair-loss/articles/petermd-cost",
  "/hair-loss/articles/receding-hairline-treatment",
  "/hair-loss/articles/saw-palmetto-hair-loss",
  "/hair-loss/articles/topical-finasteride",
  "/hair-loss/articles/veradermics-vdphl01",
  "/hair-loss/happyhead-vs-petermd",
  "/hair-loss/hims-vs-happy-head",
  "/hair-loss/hims-vs-keeps",
  "/hair-loss/hims-vs-nutrafol",
  "/hair-loss/hims-vs-ro",
  "/hair-loss/keeps-vs-happy-head",
  "/hair-loss/keeps-vs-maximus",
  "/hair-loss/keeps-vs-ro",
  "/hair-loss/maximus-vs-happy-head",
  "/hair-loss/maximus-vs-petermd",
  "/hair-loss/reviews",
  "/hair-loss/reviews/happyhead",
  "/hair-loss/reviews/hims",
  "/hair-loss/reviews/keeps",
  "/hair-loss/reviews/maximus",
  "/hair-loss/reviews/nutrafol",
  "/hair-loss/reviews/ro",
  "/hair-loss/ro-vs-happy-head",
  "/hair-loss/ro-vs-maximus",
  "/hair-loss/women",
  "/hrt",
  "/hrt/articles",
  "/hrt/articles/best-online-hrt-providers-compared",
  "/hrt/articles/bioidentical-hormones-explained",
  "/hrt/articles/estrogen-patch-vs-pill",
  "/hrt/articles/how-long-can-you-stay-on-hrt",
  "/hrt/articles/how-to-get-hrt-online",
  "/hrt/articles/hrt-and-hair-thinning",
  "/hrt/articles/hrt-and-libido",
  "/hrt/articles/hrt-black-box-warning-removed",
  "/hrt/articles/hrt-for-perimenopause",
  "/hrt/articles/hrt-pros-and-cons",
  "/hrt/articles/hrt-side-effects",
  "/hrt/articles/hrt-vs-birth-control",
  "/hrt/articles/is-hrt-safe",
  "/hrt/articles/is-hrt-the-same-as-trt",
  "/hrt/articles/is-winona-legit",
  "/hrt/articles/menopause-complete-guide",
  "/hrt/articles/non-hormonal-menopause-treatment",
  "/hrt/articles/online-hrt-cost",
  "/hrt/articles/perimenopause-vs-menopause",
  "/hrt/articles/progesterone-side-effects",
  "/hrt/articles/testosterone-for-menopausal-women",
  "/hrt/articles/what-is-hrt",
  "/hrt/articles/when-to-start-hrt",
  "/hrt/articles/winona-cost",
  "/hrt/articles/winona-products",
  "/hrt/gala-vs-midi",
  "/hrt/midi-vs-winona",
  "/hrt/reviews",
  "/hrt/reviews/gala",
  "/hrt/reviews/midi",
  "/hrt/reviews/winona",
  "/online-therapy",
  "/online-therapy/articles",
  "/online-therapy/articles/ai-therapy-chatbots-vs-online-therapy",
  "/online-therapy/articles/cbt-online",
  "/online-therapy/articles/does-betterhelp-take-insurance",
  "/online-therapy/articles/does-online-therapy-work",
  "/online-therapy/articles/does-talkspace-take-insurance",
  "/online-therapy/articles/free-and-low-cost-therapy-options",
  "/online-therapy/articles/how-much-does-betterhelp-cost",
  "/online-therapy/articles/is-betterhelp-legit",
  "/online-therapy/articles/is-talkiatry-legit",
  "/online-therapy/articles/online-couples-therapy",
  "/online-therapy/articles/online-psychiatry",
  "/online-therapy/articles/online-therapy-cost",
  "/online-therapy/articles/online-therapy-for-anxiety",
  "/online-therapy/articles/online-therapy-for-depression",
  "/online-therapy/articles/online-therapy-reddit",
  "/online-therapy/articles/online-therapy-that-takes-insurance",
  "/online-therapy/articles/online-therapy-vs-in-person",
  "/online-therapy/articles/online-therapy-with-medication",
  "/online-therapy/articles/therapy-vs-psychiatry",
  "/online-therapy/articles/types-of-therapy",
  "/online-therapy/betterhelp-vs-talkspace",
  "/online-therapy/headspace-vs-betterhelp",
  "/online-therapy/reviews",
  "/online-therapy/reviews/betterhelp",
  "/online-therapy/reviews/headspace",
  "/online-therapy/reviews/talkiatry",
  "/online-therapy/reviews/talkspace",
  "/online-therapy/talkspace-vs-talkiatry",
  "/trt",
  "/trt/articles",
  "/trt/articles/best-online-trt-clinics-compared",
  "/trt/articles/can-you-stop-trt",
  "/trt/articles/does-trt-cause-hair-loss",
  "/trt/articles/does-trt-increase-libido",
  "/trt/articles/easiest-way-to-get-trt-online",
  "/trt/articles/free-vs-total-testosterone",
  "/trt/articles/how-to-get-trt-online",
  "/trt/articles/is-trt-bad-for-you",
  "/trt/articles/is-trt-covered-by-insurance",
  "/trt/articles/is-trt-safe",
  "/trt/articles/low-testosterone-symptoms",
  "/trt/articles/normal-testosterone-levels-by-age",
  "/trt/articles/signs-of-low-testosterone",
  "/trt/articles/testosterone-cypionate-vs-enanthate",
  "/trt/articles/testosterone-injections-vs-cream-vs-oral",
  "/trt/articles/testosterone-injections-vs-gel",
  "/trt/articles/testosterone-levels-by-age",
  "/trt/articles/trt-and-estrogen",
  "/trt/articles/trt-and-fertility",
  "/trt/articles/trt-benefits",
  "/trt/articles/trt-blood-work",
  "/trt/articles/trt-clinic-vs-online",
  "/trt/articles/trt-cost",
  "/trt/articles/trt-guide",
  "/trt/articles/trt-results-timeline",
  "/trt/articles/trt-side-effects",
  "/trt/articles/types-of-trt",
  "/trt/articles/weight-loss-testosterone-glp1-vs-trt",
  "/trt/articles/what-causes-low-testosterone",
  "/trt/articles/what-is-medvi-quad",
  "/trt/articles/what-is-trt",
  "/trt/cheapest-online-trt",
  "/trt/dudemeds-vs-brightmeds",
  "/trt/fridays-vs-brightmeds",
  "/trt/hims-vs-male-excel",
  "/trt/hone-health-alternatives",
  "/trt/hone-health-vs-maximus",
  "/trt/hone-vs-dudemeds",
  "/trt/hone-vs-fridays",
  "/trt/hone-vs-maleexcel",
  "/trt/hone-vs-taurus",
  "/trt/hone-vs-tmates",
  "/trt/maleexcel-vs-brightmeds",
  "/trt/maleexcel-vs-dudemeds",
  "/trt/maleexcel-vs-fridays",
  "/trt/maximus-vs-hims",
  "/trt/reviews",
  "/trt/reviews/dudemeds",
  "/trt/reviews/hims",
  "/trt/reviews/maleexcel",
  "/trt/reviews/marek",
  "/trt/reviews/maximus",
  "/trt/reviews/medvi-quad",
  "/trt/reviews/petermd",
  "/trt/reviews/taurus",
  "/trt/reviews/tmates",
  "/trt/taurus-vs-brightmeds",
  "/trt/taurus-vs-dudemeds",
  "/trt/tmates-vs-brightmeds",
  "/trt/tmates-vs-dudemeds",
  "/trt/tmates-vs-fridays",
  "/trt/tmates-vs-maleexcel",
  "/weight-loss",
  "/weight-loss/altrx-vs-eden",
  "/weight-loss/altrx-vs-embody",
  "/weight-loss/altrx-vs-ro",
  "/weight-loss/altrx-vs-trimrx",
  "/weight-loss/altrx-vs-wellmedr",
  "/weight-loss/articles",
  "/weight-loss/articles/503a-vs-503b-pharmacy-28-day-rule",
  "/weight-loss/articles/altrx-cost",
  "/weight-loss/articles/before-you-prepay-glp1",
  "/weight-loss/articles/best-glp1-for-weight-loss",
  "/weight-loss/articles/best-mounjaro-alternatives",
  "/weight-loss/articles/best-noom-alternatives",
  "/weight-loss/articles/best-ozempic-alternatives",
  "/weight-loss/articles/best-ro-alternatives",
  "/weight-loss/articles/best-tirzepatide-online",
  "/weight-loss/articles/best-wegovy-alternatives",
  "/weight-loss/articles/can-you-get-ozempic-without-doctor",
  "/weight-loss/articles/choosing-telehealth-weight-loss-provider",
  "/weight-loss/articles/compounded-semaglutide-vs-brand-name",
  "/weight-loss/articles/directmeds-alternatives",
  "/weight-loss/articles/directmeds-cost",
  "/weight-loss/articles/embody-alternatives",
  "/weight-loss/articles/embody-cost",
  "/weight-loss/articles/embody-tirzepatide-review",
  "/weight-loss/articles/exercise-while-on-glp1-medication",
  "/weight-loss/articles/first-month-weight-loss-medication",
  "/weight-loss/articles/foundayo-vs-wegovy-pill",
  "/weight-loss/articles/glp1-after-65-medicare",
  "/weight-loss/articles/glp1-muscle-loss-how-to-protect-lean-mass",
  "/weight-loss/articles/glp1-true-cost-month-1-vs-year-one",
  "/weight-loss/articles/glp1-weight-loss-for-women",
  "/weight-loss/articles/glp1-weight-loss-online-complete-guide",
  "/weight-loss/articles/glp1-weight-loss-over-40",
  "/weight-loss/articles/glp1-with-insurance",
  "/weight-loss/articles/healthrx-cost",
  "/weight-loss/articles/how-glp1-medications-work",
  "/weight-loss/articles/how-long-for-semaglutide-to-work",
  "/weight-loss/articles/how-to-get-ozempic-online",
  "/weight-loss/articles/in-person-vs-online-weight-loss",
  "/weight-loss/articles/is-altrx-legit",
  "/weight-loss/articles/is-directmeds-legit",
  "/weight-loss/articles/is-embody-legit",
  "/weight-loss/articles/is-medvi-legit",
  "/weight-loss/articles/is-ro-legit",
  "/weight-loss/articles/is-shed-legit",
  "/weight-loss/articles/is-sprout-legit",
  "/weight-loss/articles/is-trimrx-legit",
  "/weight-loss/articles/is-wellmedr-legit",
  "/weight-loss/articles/lost-insurance-coverage-zepbound-wegovy",
  "/weight-loss/articles/medvi-alternatives",
  "/weight-loss/articles/medvi-cost",
  "/weight-loss/articles/medvi-tirzepatide-cost",
  "/weight-loss/articles/menopause-weight-gain",
  "/weight-loss/articles/mounjaro-vs-ozempic",
  "/weight-loss/articles/ozempic-hair-loss",
  "/weight-loss/articles/ozempic-vs-wegovy-differences",
  "/weight-loss/articles/ro-cost",
  "/weight-loss/articles/semaglutide-cost-per-month",
  "/weight-loss/articles/shed-alternatives",
  "/weight-loss/articles/sprout-cost",
  "/weight-loss/articles/stopping-glp1-medication-what-happens",
  "/weight-loss/articles/stopping-glp1-weight-regain-complete-guide",
  "/weight-loss/articles/testosterone-and-weight-loss",
  "/weight-loss/articles/tirzepatide-vs-semaglutide",
  "/weight-loss/articles/trimrx-alternatives",
  "/weight-loss/articles/trimrx-cost",
  "/weight-loss/articles/wegovy-pill-price-online",
  "/weight-loss/articles/weight-loss-medication-cost-guide",
  "/weight-loss/articles/weight-loss-medication-that-works-fast",
  "/weight-loss/articles/weight-loss-medication-without-insurance",
  "/weight-loss/articles/weight-loss-plateau-what-to-do",
  "/weight-loss/articles/wellmedr-alternatives",
  // Dec 11, 2026: Dr. Dolapihilla reviewed this page and returned clinical corrections, applied; the prior unreviewed Francheska stamp removed.
  "/weight-loss/articles/what-100-to-200-a-month-gets-you-glp1",
  "/weight-loss/articles/what-to-eat-on-glp1-medication",
  "/weight-loss/articles/who-qualifies-for-glp1-weight-loss",
  "/weight-loss/articles/zepbound-price-online",
  "/weight-loss/articles/zepbound-vs-wegovy",
  "/weight-loss/articles/zepbound-vs-wegovy-vs-ozempic",
  "/weight-loss/best-online-weight-loss-programs",
  "/weight-loss/best-weight-loss-injections",
  "/weight-loss/calibrate-vs-embody",
  "/weight-loss/cheapest-glp1",
  "/weight-loss/cheapest-weight-loss-medication",
  "/weight-loss/eden-vs-embody",
  "/weight-loss/eden-vs-ro",
  "/weight-loss/embody-vs-altrx-vs-wellmedr",
  "/weight-loss/embody-vs-medvi",
  "/weight-loss/embody-vs-ro",
  // Dec 11, 2026: Dr. Dolapihilla reviewed this page and returned clinical corrections, applied; the prior unreviewed Francheska stamp removed.
  "/weight-loss/found-vs-embody",
  "/weight-loss/glp1-bmi-calculator",
  "/weight-loss/glp1-cost-calculator",
  "/weight-loss/glp1-dose-schedule",
  "/weight-loss/glp1-pills-vs-injections",
  "/weight-loss/glp1-provider-comparison",
  "/weight-loss/glp1-weight-loss-statistics",
  "/weight-loss/how-to-choose-a-glp1-provider",
  "/weight-loss/how-we-rank",
  "/weight-loss/medvi-vs-altrx",
  "/weight-loss/medvi-vs-healthrx-vs-directmeds",
  "/weight-loss/medvi-vs-trimrx",
  "/weight-loss/medvi-vs-trimrx-vs-shed",
  "/weight-loss/medvi-vs-wellmedr",
  "/weight-loss/ozempic-alternatives",
  "/weight-loss/retatrutide-weight-loss",
  "/weight-loss/review-analysis/eden",
  "/weight-loss/review-analysis/embody",
  "/weight-loss/review-analysis/found",
  "/weight-loss/review-analysis/medvi",
  "/weight-loss/review-analysis/ro",
  "/weight-loss/review-analysis/trimrx",
  "/weight-loss/review-analysis/wellmedr",
  "/weight-loss/reviews",
  "/weight-loss/reviews/bmimd",
  "/weight-loss/reviews/bodybuildinghealth",
  "/weight-loss/reviews/calibrate",
  "/weight-loss/reviews/directmeds",
  "/weight-loss/reviews/eden",
  // Dec 11, 2026: Dr. Dolapihilla reviewed this page and returned clinical corrections, applied; the prior unreviewed Francheska stamp removed.
  "/weight-loss/reviews/found",
  "/weight-loss/reviews/healthrx",
  "/weight-loss/reviews/livbody",
  "/weight-loss/reviews/luvo",
  "/weight-loss/reviews/medgm",
  "/weight-loss/reviews/medvi",
  "/weight-loss/reviews/noom",
  "/weight-loss/reviews/ro",
  "/weight-loss/reviews/sequence",
  "/weight-loss/reviews/shed",
  "/weight-loss/reviews/skinnyrx",
  "/weight-loss/reviews/sprout",
  "/weight-loss/reviews/trimrx",
  "/weight-loss/reviews/wellmedr",
  "/weight-loss/reviews/wellorithm",
  "/weight-loss/reviews/yucca",
  "/weight-loss/ro-vs-wellmedr",
  "/weight-loss/sprout-vs-wellmedr",
  "/weight-loss/tirzepatide",
  "/weight-loss/trimrx-vs-wellmedr",
  "/weight-loss/weight-loss-pills",
  "/weight-loss/wellmedr-vs-embody-vs-trimrx",
];

// ED vertical, ported from edtreatmenthub.com on Oct 21, 2026. The reviewer
// signed off these pages on that site on Oct 14, 2026; the content moved to
// the hub unchanged, so the same review date applies under the /ed prefix.
const ED_REVIEWED_2026_10_14 = [
  "/ed",
  "/ed/ed-cost-index",
  "/ed/reviews/quad",
  "/ed/reviews/directmeds",
  "/ed/reviews/hims",
  "/ed/reviews/dudemeds",
  "/ed/reviews/petermd",
  "/ed/reviews/shed",
  "/ed/quad-vs-hims",
  "/ed/quad-vs-dudemeds",
  "/ed/quad-vs-directmeds",
  "/ed/dudemeds-vs-braverx",
  "/ed/articles/what-causes-erectile-dysfunction",
  "/ed/articles/latest-ed-treatments",
  "/ed/articles/best-ed-medicine",
  "/ed/articles/best-ed-treatments-compared",
  "/ed/articles/natural-ed-remedies",
  "/ed/articles/can-low-testosterone-cause-ed",
  "/ed/articles/alternatives-to-viagra-and-cialis",
  "/ed/articles/best-4-in-1-ed-medication",
  "/ed/articles/quad-vs-rugiet",
  "/ed/articles/ed-treatment-cost",
  "/ed/articles/over-the-counter-ed-treatment",
  "/ed/articles/trimix-for-ed",
  "/ed/articles/ed-treatment-near-me",
];

// HRT content ported from hrtwomen.com on Oct 22, 2026. The reviewer signed
// off these pages on that site (operator-confirmed there: the full-site pass
// on Oct 4, 2026 and the five brand pages on Oct 6, 2026); the content moved
// to the hub unchanged, so the same dates apply under the /hrt prefix. The
// two pillars (menopause-complete-guide, how-to-get-hrt-online) and the
// Winona / Midi "legit" pages were published after those passes and are NOT
// listed until they are actually reviewed.
const HRT_PORTED_2026_10_04 = [
  "/hrt/gala-vs-midi",
  "/hrt/articles/is-hrt-safe",
  "/hrt/articles/best-online-hrt-providers-compared",
  "/hrt/articles/hrt-for-perimenopause",
  "/hrt/articles/progesterone-side-effects",
];
const HRT_PORTED_2026_10_06 = [
  "/hrt/articles/winona-cost",
  "/hrt/articles/winona-products",
];

// Oct 22, 2026: the toptrt.io content was folded into /trt. The TRT home, the
// Hone Health and Male Excel reviews and five guides (how-to-get-trt-online,
// trt-cost, trt-results-timeline, trt-and-fertility, trt-side-effects) were
// replaced by the fuller versions from that site, which had no medical review
// log of its own; their Oct 4 entries were therefore removed, and the 38 new
// /trt pages are not listed. Add them when the reviewer actually signs off.
// Oct 22, 2026: /weight-loss/glp1-pills-vs-injections and /weight-loss/weight-loss-pills
// were rebuilt from summaries into full guides, so their Oct 4 entries are dropped
// until re-reviewed.
// Nov 28, 2026: /weight-loss/articles/semaglutide-side-effects-guide was rebuilt
// from a short guide into a referenced, label-based rewrite (rate tables, 22
// numbered sources), so its Oct 4 and Oct 30 entries are dropped. The reviewer
// has not seen the new text. Add the page back when the review happens.
// Dec 3, 2026: /weight-loss/reviews/altrx was rewritten from Atlas's Dec 3 re-verification
// (prices, shipping, cancel/refund terms, FDA warning letter, removed unverified claims), so
// its Oct 4 and Oct 30 entries are dropped. The reviewer has not seen the new text. Add the
// page back when the review happens.
// Dec 7, 2026: the operator confirmed that 75 logged pages were not genuinely reviewed by the
// listed reviewer, so their entries are dropped from every list above (stage 1, group 1 of a
// staged removal; the paths are in ops/briefs/2026-12-06-reviewer-stamp-group1.txt). They show
// no reviewer and emit no reviewedBy / lastReviewed. Add a page back only on a real, dated
// review. (This note sits above the Dec 5 one so it merges cleanly with other open changes.)
// Dec 5, 2026: /weight-loss/black-friday-glp1-deals was rewritten as an archive of the 2026
// offers (past-tense record, new "what we could not verify" section, countdown and offer CTAs
// removed), so its Oct 30 entry is dropped. The reviewer has not seen the new text, so the page
// shows no reviewer until she does. Add the page back when the review happens.
// Dec 6, 2026: /weight-loss/glp1-price-changes was rebuilt on Nov 3, 2026 (#529, #530) from the
// dated change log the reviewer saw into the GLP-1 price tracker (current-price table, price
// history charts, CSV and RSS downloads, new FAQ and method text), after her Oct 26 and Oct 30
// reviews, so both entries are dropped. The reviewer has not seen the tracker, so the page shows
// no reviewer and emits no reviewedBy / lastReviewed until she does. Add the page back when the
// review happens.
export const REVIEW_LOG: Record<string, PageReview> = {
  ...Object.fromEntries(REVIEWED_2026_10_04.map((p) => [p, { reviewer: "francheska-capistrano", reviewedAt: "2026-10-04" }])),
  ...Object.fromEntries(ED_REVIEWED_2026_10_14.map((p) => [p, { reviewer: "francheska-capistrano", reviewedAt: "2026-10-14" }])),
  ...Object.fromEntries(HRT_PORTED_2026_10_04.map((p) => [p, { reviewer: "francheska-capistrano", reviewedAt: "2026-10-04" }])),
  ...Object.fromEntries(HRT_PORTED_2026_10_06.map((p) => [p, { reviewer: "francheska-capistrano", reviewedAt: "2026-10-06" }])),
  ...Object.fromEntries(REVIEWED_2026_10_26.map((p) => [p, { reviewer: "francheska-capistrano", reviewedAt: "2026-10-26" }])),
  ...REVIEWED_LATER,
  ...Object.fromEntries(REVIEWED_2026_10_30.map((p) => [p, { reviewer: "francheska-capistrano", reviewedAt: "2026-10-30" }])),
};


// Profile-only reviewers: they get a profile page at /reviewers/<slug> but are
// NOT in REVIEWERS, so they don't appear in the About or review-policy schema,
// the sitemap, or any byline. Move an entry into REVIEWERS when the operator
// says so. Every credential, date and link is as supplied by the reviewer.
export const PROFILE_ONLY_REVIEWERS: Reviewer[] = [];

export function getReviewer(slug: string = SITE_REVIEWER_SLUG): Reviewer | undefined {
  return REVIEWERS.find((r) => r.slug === slug) ?? PROFILE_ONLY_REVIEWERS.find((r) => r.slug === slug);
}

export function reviewerDisplayName(r: Reviewer): string {
  return r.credentials.length ? `${r.name}, ${r.credentials.join(", ")}` : r.name;
}

export function reviewerUrl(r: Reviewer): string {
  return `${HUB_ORIGIN}/reviewers/${r.slug}`;
}

export function reviewerPath(r: Reviewer): string {
  return `/reviewers/${r.slug}`;
}

/** Normalize a path for the log: strip origin, query, trailing slash. */
function logKey(path: string): string {
  let p = path.replace(/^https?:\/\/[^/]+/, "").split("?")[0];
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p || "/";
}

export function getPageReview(path: string): (PageReview & { reviewerProfile: Reviewer }) | null {
  const entry = REVIEW_LOG[logKey(path)];
  if (!entry) return null;
  const reviewerProfile = getReviewer(entry.reviewer);
  if (!reviewerProfile) return null;
  return { ...entry, reviewerProfile };
}

/** Schema.org Person for a reviewer, with a stable @id reused on every page. */
export function reviewerPersonSchema(r: Reviewer) {
  const schema: Record<string, unknown> = {
    "@type": "Person",
    "@id": `${reviewerUrl(r)}#person`,
    name: r.name,
    ...(r.credentials.length ? { honorificSuffix: r.credentials.join(", ") } : {}),
    jobTitle: r.jobTitle,
    description: r.shortBio,
    url: reviewerUrl(r),
    image: `${HUB_ORIGIN}${r.image.src}`,
    worksFor: { "@type": "Organization", name: "Treatments Hub", url: HUB_ORIGIN },
    knowsAbout: r.specialties,
    alumniOf: r.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    hasCredential: [
      ...r.licensure.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: c.title,
        recognizedBy: { "@type": "Organization", name: c.issuer },
      })),
      ...r.education.map((e) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: e.degree,
        recognizedBy: { "@type": "CollegeOrUniversity", name: e.school },
      })),
    ],
  };
  if (r.fullName && r.fullName !== r.name) schema.alternateName = r.fullName;
  if (r.sameAs.length) schema.sameAs = r.sameAs;
  return schema;
}

/**
 * Schema fragment for a content page: `reviewedBy` + `lastReviewed` when the
 * page is in the review log, nothing otherwise. Spread into Article/WebPage.
 */
export function pageReviewSchema(path: string): Record<string, unknown> {
  const review = getPageReview(path);
  // Each reviewer is emitted as the same full Person node the profile page
  // carries (same @id, plus alumniOf, hasCredential, knowsAbout, sameAs):
  // Google and Bing parse JSON-LD per page and do not fetch the profile, so a
  // thin node or a bare @id reference carried no credential signal.
  const extra = getExtraPageReviewers(path).filter((x) => x.reviewedAt);
  // A page is "reviewed" when it has a logged reviewer OR a lead extra reviewer
  // with a date - the same rule the review bar uses (medical-review-bar.tsx).
  // A dated lead extra alone (e.g. a doctor's review on a page whose earlier
  // staff stamp was removed) still emits reviewedBy / lastReviewed; a page with
  // neither emits nothing, never a fabricated review.
  const leadExtra = extra.find((x) => x.lead);
  if (!review && !leadExtra) return {};
  const base = review ? [review.reviewerProfile] : [];
  const ordered = [...extra.filter((x) => x.lead), ...base, ...extra.filter((x) => !x.lead)];
  const dates = [...(review ? [review.reviewedAt] : []), ...extra.map((x) => x.reviewedAt as string)];
  return {
    reviewedBy: ordered.map((x) => reviewerPersonSchema(x)),
    // The most recent review on the page, whichever reviewer did it.
    lastReviewed: dates.sort().at(-1),
  };
}

// Extra reviewers shown on a page as "Medical reviewer" (staff wording, no
// review claim). A page is only described as reviewed by someone through
// REVIEW_LOG, with a date. Keyed by hub path.
// `role: "nutrition"` marks a non-medical nutrition reviewer (a nutritionist,
// not a prescribing clinician). Such a reviewer never takes the "Medically
// reviewed by" slot; the bar renders a separate "Nutrition guidance reviewed
// by" line, so the byline never implies a doctor.
export const EXTRA_PAGE_REVIEWERS: Record<string, { slug: string; reviewedAt?: string; lead?: boolean; role?: "nutrition" }[]> = {
  "/weight-loss/articles/best-tirzepatide-online": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-11-09", lead: true }],
  // Dec 26, 2026: María Belén Riselli Pesci (licensed nutritionist, Argentina)
  // reviewed the nutrition and GLP-1 patient-guidance content on this page and
  // returned the in-scope edits applied in the same change (the "Eating well
  // during GLP-1 treatment" guidance, the eating-disorder screening bullet, and
  // the "slow progress, review with your clinician" note). Scoped to nutrition;
  // she did not review pricing, legal matters, legitimacy or medication safety.
  "/weight-loss/articles/is-wellmedr-legit": [
    { slug: "buddhini-dolapihilla", reviewedAt: "2026-11-10", lead: true },
    { slug: "maria-belen-riselli", reviewedAt: "2026-12-26", role: "nutrition" },
  ],
  "/weight-loss": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-11-25", lead: true }],
  // Dec 26, 2026: María Belén Riselli Pesci (licensed nutritionist, Argentina)
  // reviewed the nutrition and GLP-1 patient-guidance content on the altRx
  // legitimacy page and returned the in-scope edits applied in the same change
  // (the "Eating well during GLP-1 treatment" guidance, the "no dietitian" fix
  // with the arrange-nutrition-support note, and the added-B12 nutrition note).
  // Scoped to nutrition; she did not review pricing, legal matters, legitimacy
  // or medication safety. She stays the nutrition (secondary) reviewer.
  // Dec 28, 2026: Dr. B. Dolapihilla, MBBS, reviewed the page as lead medical
  // reviewer. The physician-scope safety edits previously held for a physician
  // are now applied under her name, dated 2026-12-28: Ozempic is not FDA-approved
  // for weight loss and such use is off-label; the tirzepatide dosing note (2.5 mg
  // recommended starting dose, 15 mg weekly the maximum, not a starting dose);
  // and the pancreatitis, gallbladder, severe-GI and dehydration/kidney-injury
  // safety warnings (already sourced to the FDA labels in the safety section).
  // Logged as a real, dated review. The bar now renders two reviewers.
  "/weight-loss/articles/is-altrx-legit": [
    { slug: "buddhini-dolapihilla", reviewedAt: "2026-12-28", lead: true },
    { slug: "maria-belen-riselli", reviewedAt: "2026-12-26", role: "nutrition" },
  ],
  "/weight-loss/reviews/eden": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-11-15", lead: true }],
  "/weight-loss/reviews/wellmedr": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-11-19", lead: true }],
  // Dec 1, 2026: Dr. Dolapihilla reviewed these two pages and returned clinical
  // corrections (SURMOUNT-5 head-to-head, oral-vs-injection efficacy, GLP-1
  // contraindications/warnings, compounded not shown equivalent), applied in the
  // same change. Logged as a real, dated review.
  "/weight-loss/articles/is-embody-legit": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-12-01", lead: true }],
  "/weight-loss/cheapest-glp1": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-12-01", lead: true }],
  // Dec 6, 2026: Dr. Dolapihilla reviewed the HRT black-box explainer and
  // returned clinical corrections (dementia removed from the whole label;
  // systemic-vs-vaginal progestogen need; compounded-cream absorption caveat;
  // Divigel dry-before-covering), applied in the same change.
  "/hrt/articles/hrt-black-box-warning-removed": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-12-06", lead: true }],
  // Dec 11, 2026: Dr. Dolapihilla reviewed these three pages and returned clinical
  // corrections (no blanket drug recommendation; annual prepayment framed as a
  // pricing option only, not clinical advice; sublingual-vs-injection efficacy
  // caveat; B12 does not justify a lower tirzepatide dose; warm-delivery and
  // multidose-vial handling; compounded-vs-branded product naming; follow-up-care
  // pathway comparison), applied in the same change. The prior unreviewed
  // Francheska stamps were removed from the Oct 4 and Oct 30 lists above, so each
  // page now shows Dr. Dolapihilla as the lead medical reviewer and no Francheska
  // medical-review claim. Logged as a real, dated review.
  "/weight-loss/articles/wellmedr-cost": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-12-11", lead: true }],
  "/weight-loss/reviews/embody": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-12-11", lead: true }],
  "/weight-loss/embody-vs-wellmedr": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-12-11", lead: true }],
  // Dec 14, 2026: Dr. Dolapihilla reviewed the GLP-1 price tracker page and found it
  // well structured, transparent and appropriately focused, with no significant direct
  // efficacy or safety claims; no corrections required. Logged as a real, dated review.
  // First logged review of the tracker since #724 removed the invalid Francheska stamp;
  // the page had no reviewer until now, which was correct.
  "/weight-loss/glp1-price-changes": [{ slug: "buddhini-dolapihilla", reviewedAt: "2026-12-14", lead: true }],
  // Dec 28, 2026: Dr. B. Dolapihilla, MBBS, reviewed the Medicare menopause
  // telehealth gap article as sole medical reviewer and returned 13 clinical
  // corrections, applied in the same change: Original Medicare = Parts A+B with
  // Part D obtained separately; medically necessary Part B consultations/
  // telehealth; Part D coverage depends on formulary, formulation, tier and
  // prior authorisation; telehealth extension through Dec 31, 2027 verified;
  // 20% coinsurance after the Part B deductible only when Medicare assignment is
  // accepted; certain compounded ingredients may qualify for Part D; dropped the
  // unsupported "cheaper" price comparison on FDA-approved HRT; corrected the
  // opt-out rule (opted-out clinicians may accept private payment under compliant
  // private contracts); added individualised risk-benefit assessment (esp.
  // initiating systemic HRT after age 60 or >10 years post-menopause; no
  // automatic stop at 65); compounded transdermal progesterone creams may give
  // inadequate endometrial protection; low-dose vaginal estrogen generally needs
  // no added progestogen; disclaimer updated for the Feb 2026 FDA labelling
  // changes; and removed the unsupported "million-plus women" extrapolation from
  // the Baik 2024 prevalence. Sole reviewer; no other reviewer reviewed this page.
  "/hrt/articles/medicare-menopause-telehealth-gap": [
    { slug: "buddhini-dolapihilla", reviewedAt: "2026-12-28", lead: true },
  ],
};

export function getExtraPageReviewers(path: string): (Reviewer & { reviewedAt?: string; lead?: boolean; role?: "nutrition" })[] {
  return (EXTRA_PAGE_REVIEWERS[path] ?? []).flatMap(({ slug, reviewedAt, lead, role }) => {
    const r = REVIEWERS.find((x) => x.slug === slug);
    return r ? [{ ...r, reviewedAt, lead, role }] : [];
  });
}
