import type { ArticleData } from "../../config";

// ───── Online-therapy contributor article, treatmentshub.com/online-therapy ─────
// Written by Bruno Luiz Carlos, a NON-CLINICAL contributor (founder of the
// FindCareUS provider-discovery directory and a software developer). He is the
// AUTHOR: the page carries a "Written by" byline linking to his /contributors
// profile and emits him as the article's schema author (Person, non-clinical -
// no Physician type, no medical-reviewer framing). He is not a clinician and
// nothing here is medical advice.
//
// Sourcing: every factual claim about NPIs, licensing, taxonomy codes, data
// cadence and verification routes ties to an official CMS/FSMB/Medicare source
// linked inline and listed in the references, read January 2, 2027. The
// contributor's observations about how people use directories are framed as his
// professional experience, not as data (he supplied no datasets). There are no
// commercial links in the body and no links to FindCareUS here; his affiliation
// link lives on his contributor profile. Reference [4] (telehealth.hrsa.gov)
// could not be verified live from our environment, so it is listed only as a
// further resource and anchors no specific factual claim.

const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
// Internal links stay relative and open in the same tab (no target/rel).
const int = (href: string, text: string) => `<a href="${href}">${text}</a>`;

const S = {
  npiRegistry: "https://npiregistry.cms.hhs.gov/",
  npiFactSheet: "https://www.cms.gov/files/document/npi-fact-sheet.pdf",
  fsmb: "https://www.fsmb.org/",
  fsmbLicensure:
    "https://www.fsmb.org/guide-to-medical-regulation-in-the-united-states/about-physician-licensure/",
  docInfo: "https://www.docinfo.org/",
  hrsaTelehealth: "https://telehealth.hrsa.gov/",
  careCompare: "https://www.medicare.gov/care-compare/",
  cmsTaxonomy:
    "https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers/health-care-taxonomy",
  cmsDataDissemination:
    "https://www.cms.gov/medicare/regulations-guidance/administrative-simplification/data-dissemination",
};

export const OT_HOW_TO_CHOOSE_ONLINE_DOCTOR_OR_THERAPIST: ArticleData = {
  slug: "how-to-choose-an-online-doctor-or-therapist",
  image: "/article-images/how-to-choose-an-online-doctor-or-therapist.webp",
  imageAlt: "Person comparing online doctor and therapist listings on a laptop before booking",
  title: "How to Choose an Online Doctor or Therapist: 5 Mistakes to Avoid",
  description:
    "Learn how to verify online doctors and therapists, check professional licensing, avoid outdated provider listings, and make more informed healthcare decisions.",
  category: "Advice",
  readTime: "11 min read",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  heroColor: "#EEF4F6",
  author: "Bruno Luiz Carlos",
  contributorAuthor: { name: "Bruno Luiz Carlos", slug: "bruno-luiz-carlos" },
  keyTakeaways: [
    "Search ranking is not a quality signal on its own: position can reflect advertising, relevance, search optimization and a platform's own algorithm, not clinical quality or suitability.",
    "An NPI number identifies a provider in federal records. It does not prove the provider holds an active license, is board-certified, or is qualified to treat your condition - you verify those separately.",
    "For telehealth, the license that matters is usually one valid in the state where you are physically located during the visit, with interstate compacts and registrations as possible exceptions.",
    "A claimed or verified directory profile is a useful signal that someone passed a platform's ownership check - it is not the same as independent verification of an active license and clinical qualifications.",
  ],
  sections: [
    {
      heading: "How do you choose an online doctor or therapist?",
      body: `<div class="qa"><strong>The short answer</strong>Choose an online doctor or therapist the way you would verify any professional: confirm who they are, that they hold an active license valid for where you live, and that their training fits your problem. A high search ranking, a polished profile or a federal ID number is not proof of quality or licensing. Verify credentials through an independent, official source before you book, not just the platform that lists the provider.</div>
<p>I build and maintain a national directory of healthcare providers. That work has given me an unusual vantage point: I spend my days with the public data that sits underneath the profiles patients read, and I see where that data is strong, where it goes stale, and where people reading it draw the wrong conclusion. This article is written from that non-clinical, data side of the problem. I am not a clinician, and none of this is medical advice. It is about how to check the things a directory can and cannot tell you before you trust a stranger with your care.</p>
<p>The move to online care has made one old problem sharper. When a doctor or therapist is down the road, you have context: a building, a front desk, other patients, word of mouth. Online, all of that collapses into a screen of search results and profiles. The habits that protected you in person do not carry over automatically, so it is worth being deliberate about what you check.</p>`,
    },
    {
      heading: "What do patients get wrong when choosing an online provider?",
      body: `<p>Five mistakes come up again and again. None of them mean a provider is bad. They mean the reader trusted a signal that was never designed to carry the weight they put on it.</p>
<h3>1. Trusting the order of the results</h3>
<p>People treat the top of a list as the best option. Ranking order is not a clean quality signal. Where a provider appears can reflect advertising, how closely the listing matches your search terms, search optimization, and the platform's own algorithm. A high ranking on its own is not evidence of clinical quality or of whether a provider is the right fit for you. Read past the first result, and judge each listing on what you can verify about it, not on its position.</p>
<h3>2. Skipping verification and stopping at an NPI</h3>
<p>Many profiles show a National Provider Identifier (NPI), and patients often read it as a badge of legitimacy. It is narrower than that. An NPI helps identify a healthcare provider in federal records, but it does not establish that the provider holds an active license, is board-certified, or is qualified to treat a particular condition. Patients should verify these credentials separately. The ${ext(S.npiFactSheet, "CMS NPI Fact Sheet (December 2024)")} says it plainly: "Having an NPI does not: Ensure a provider is licensed or credentialed&hellip;" You can look a provider up in the ${ext(S.npiRegistry, "NPPES NPI Registry")}, but treat what you find there as an identity record, not a license check. It is also worth noting that not every professional has an NPI, so its absence is not by itself a red flag.</p>
<h3>3. Ignoring whether the specialty actually fits</h3>
<p>"Doctor" and "therapist" are broad words. The question that matters is whether this provider's training and focus match your problem. A clinician can be fully licensed and highly rated and still be the wrong person for your specific need. Profiles describe specialties in different ways, and marketing language blurs them, so confirm the specific training and scope before you book rather than assuming a general title covers your situation.</p>
<h3>4. Overlooking geography and licensing</h3>
<p>Online care feels borderless, but licensing is not. For telehealth, the license that matters generally depends on the state where the patient is physically located during the visit, not where the provider happens to live. There are exceptions: interstate compacts and special telemedicine registrations can let a provider practice across state lines in defined ways. The principle that a clinician is licensed and regulated by the state where care is delivered is set out in ${ext(S.fsmbLicensure, "the Federation of State Medical Boards' explanation of physician licensure")}. One caution on where you check it: the FSMB and its ${ext(S.docInfo, "DocInfo")} lookup cover physicians (MD and DO) only. For therapists, counselors, social workers and other non-physician professionals, the authoritative source is the relevant state licensing board for that profession. Confirm the provider can lawfully treat someone located in your state before the first appointment.</p>
<h3>5. Relying on a profile that may be out of date</h3>
<p>A profile is a snapshot, and snapshots age. Addresses, phone numbers, accepted insurance and even whether a provider is still practicing can drift out of sync with a listing. The fix is simple: confirm the details that matter to you - contact information, location, whether they are taking new patients - directly, rather than assuming the listing is current.</p>`,
    },
    {
      heading: "What does a national provider directory actually show?",
      body: `<p>Since I work on the data layer, let me be precise about what that layer is and is not, because it explains both why directories are useful and why they should never be your last step.</p>
<p>Most US provider directories lean on the same public foundation: the National Plan and Provider Enumeration System (NPPES), which issues and records NPIs, and related CMS data. That is a genuine public good. It is also a record of identity and registration, not a live register of competence or current licensing.</p>
<h3>The data changes constantly</h3>
<p>People imagine this data as fixed. It moves. According to ${ext(S.cmsDataDissemination, "CMS's NPPES data dissemination page")}, the online NPI Registry is updated daily, while the full downloadable data file is published monthly with weekly incremental updates in between. In my experience working with this data, records also decay in smaller ways all the time as providers move, change practices or stop practicing, and a listing that was accurate a few months ago can quietly fall behind. That is a reason to verify anything time-sensitive at the source rather than trusting a cached profile.</p>
<h3>There are far more specialties than patients expect</h3>
<p>Provider data classifies clinicians using a standardized set of taxonomy codes. There are hundreds of specialty and subspecialty classifications, far more granular than the handful of labels most people have in mind. These are the ten-character Health Care Provider Taxonomy codes maintained by the National Uniform Claim Committee (NUCC) and published through ${ext(S.cmsTaxonomy, "CMS's \u201CFind Your Taxonomy Code\u201D resource")}, with the code set released twice a year. The practical point for a patient: the category a provider is filed under may be more specific, or less specific, than the words on their marketing page, so the classification is a starting point for questions, not a verdict.</p>
<h3>How people actually search</h3>
<p>In my experience working with healthcare provider directories, patients tend to search by specialty and location more than by name. That makes sense - most people are looking for "a therapist near me who handles anxiety," not a specific individual. It also means the first listings you see are shaped by how well a profile is optimized for that kind of search, which loops back to the first mistake above.</p>
<h3>Licensing problems are a common reason bookings fall through</h3>
<p>In my experience, state licensing is one of the most common reasons an online appointment does not work out: the patient and the provider are in different states, and the provider is not licensed or registered to deliver care where the patient is. And in my experience, most provider listings in a large directory are never actively claimed or maintained by the provider, which is exactly why a recently updated, provider-maintained profile tends to have working contact details while an untouched one can stay wrong for a long time. None of this is a dataset I am publishing - it is what the work looks like from the inside.</p>`,
    },
    {
      heading: "What does a claimed or verified profile really mean?",
      body: `<p>Because I help build the tools that let providers claim and update their listings, I want to be careful not to oversell them. A claimed or verified profile is one useful signal. It is not proof of anything clinical.</p>
<p>When a provider claims a profile, it usually means they completed a platform's ownership check - that the person updating the listing is, or represents, the provider it describes. That is worth something: a maintained profile is more likely to have current contact details, accurate locations and up-to-date availability. But it is important to separate two very different things. A platform's identity or ownership verification confirms who is editing a listing. It does not, on its own, guarantee that the provider holds an active professional license, that they are clinically qualified for your problem, that every detail on the page is accurate, that the profile is kept up to date, or anything about the quality of care or the outcomes you will get.</p>
<p>Put simply: platform-level verification answers "is this really their listing?" Independent professional credential verification answers "is this person licensed and qualified to treat me?" Those are different questions with different sources, and a claimed badge only speaks to the first. Use it as a convenience, not as a substitute for checking the license yourself.</p>`,
    },
    {
      heading: "What should you check before booking?",
      body: `<p>Here is the short checklist I would use myself. It takes a few minutes and it is the same whether the provider is a physician or a therapist.</p>
<ol>
<li><strong>Verify identity.</strong> Confirm the provider is a real, specific person or practice, and that the listing you are reading is actually theirs.</li>
<li><strong>Confirm an active professional license.</strong> Check that the license is current and in good standing - not merely that the provider is registered or has an ID number. Registration and a license are not the same thing.</li>
<li><strong>Check the specialty and qualifications.</strong> Make sure their training and focus fit the problem you are bringing, rather than assuming a general title covers it.</li>
<li><strong>Confirm they can treat you where you are.</strong> Verify the provider is eligible to deliver care to someone physically located in your state during the visit.</li>
<li><strong>Cross-check with an independent source.</strong> Confirm what the profile claims against an official source, not only the platform that lists the provider.</li>
<li><strong>Confirm contact details directly.</strong> Check the phone number, address and whether they are taking new patients with the provider, not just the listing.</li>
<li><strong>Remember what a claimed profile is.</strong> A claimed or verified directory profile is not equivalent to independent verification of a professional's license and qualifications. Treat it as one signal among several.</li>
</ol>
<h3>Where to verify, by provider type</h3>
<p>The right place to check licensing depends on who you are looking up. This table maps each check to an independent, official source and says what that source does and does not cover.</p>
<table>
<thead><tr><th>What you are verifying</th><th>Independent source to use</th><th>What it does (and does not) confirm</th></tr></thead>
<tbody>
<tr><td>A physician's license (MD or DO)</td><td>${ext(S.fsmb, "FSMB")} / ${ext(S.docInfo, "DocInfo")} and your state medical board</td><td>Covers physicians only; confirms licensure and disciplinary history, not a therapist's credentials</td></tr>
<tr><td>A therapist's, counselor's or social worker's license</td><td>The state licensing board for that profession in your state</td><td>Covers non-physician professionals; the FSMB and DocInfo do not</td></tr>
<tr><td>A provider's identity in federal records</td><td>${ext(S.npiRegistry, "NPPES NPI Registry")}</td><td>Identifies a provider and shows an NPI; does not confirm an active license or competence (${ext(S.npiFactSheet, "CMS NPI Fact Sheet")})</td></tr>
<tr><td>Medicare participation and quality information</td><td>${ext(S.careCompare, "Medicare Care Compare")}</td><td>Covers clinicians and facilities enrolled with Medicare; not a universal license check</td></tr>
</tbody>
</table>
<p>For general background on how telehealth works and what to expect from a virtual visit, the US Health Resources and Services Administration maintains a patient-facing resource at ${ext(S.hrsaTelehealth, "telehealth.hrsa.gov")}. Licensing specifics still come from the boards above; use that site for orientation, not as the authority on who can treat you.</p>`,
    },
    {
      heading: "The bottom line",
      body: `<p>Choosing an online doctor or therapist well is not about finding the slickest profile or the cleverest directory. It comes down to one habit: verify the provider's credentials through an independent, official source, and make your decision with that in hand. Directory tools can help you find candidates and keep contact details current, and a maintained profile is more pleasant to use than a stale one. But the trust you place in a provider should rest on confirmed, active licensing and a genuine fit for your needs - not on where they ranked, how their page looked, or a badge a platform applied.</p>
<p>Do the few minutes of checking. Confirm the license is active and valid where you live, confirm the specialty fits, and cross-check anything important at the source. An informed patient decision, built on independent verification, is worth more than any shortcut a listing can offer.</p>
<p>For more on picking a service, our guide to ${int("/online-therapy/articles/how-to-choose-an-online-therapy-platform", "how to choose an online therapy platform")} covers matching a platform to your needs - insurance, medication and format - while this article covers verifying the individual provider. See also ${int("/online-therapy/articles/online-psychiatry", "how online psychiatry works")}, the difference between ${int("/online-therapy/articles/therapy-vs-psychiatry", "a therapist and a psychiatrist")}, a worked example of reading a service critically in ${int("/online-therapy/articles/is-talkiatry-legit", "our Talkiatry write-up")}, and the regulatory side in our guide to ${int("/online-therapy/articles/telehealth-controlled-substances-dea-rules-2026", "telehealth rules for controlled medications")}. You can also ${int("/online-therapy", "compare the online therapy and psychiatry platforms we cover")}.</p>
<p>How Treatments Hub works is set out in its ${int("/weight-loss/editorial-standards", "editorial standards")} and ${int("/weight-loss/how-we-rank", "how we rank")} pages. I contribute to Treatments Hub from a non-clinical, data perspective; you can read more about the ${int("/contributors", "contributor network")} or ${int("/contribute", "how to contribute")}. Nothing here is medical advice; for any decision about your care, rely on a licensed professional.</p>`,
    },
    {
      heading: "About the author",
      body: `<p>Bruno Luiz Carlos is the founder of FindCareUS, a healthcare provider discovery platform, and a software developer. He writes about healthcare data, provider discovery and digital healthcare navigation from a non-clinical perspective. He is not a clinician. Read more on his ${int("/contributors/bruno-luiz-carlos", "contributor profile")}.</p>
<p><strong>Disclosure:</strong> Bruno Luiz Carlos is the founder of FindCareUS, a healthcare provider discovery platform operated by BUYFATBURNERS LLC, a company that also sells weight-loss supplements. His contribution reflects his professional experience working with healthcare provider data. He is not a clinician, and this article does not constitute medical advice.</p>`,
    },
    {
      heading: "References",
      body: `<ol>
<li>${ext(S.npiRegistry, "NPPES NPI Registry")} and the ${ext(S.npiFactSheet, "NPI Fact Sheet")} (December 2024). Centers for Medicare &amp; Medicaid Services, read January 2, 2027.</li>
<li>${ext(S.fsmb, "Federation of State Medical Boards")}, including ${ext(S.fsmbLicensure, "About Physician Licensure")}. Read January 2, 2027.</li>
<li>${ext(S.docInfo, "DocInfo")} (Federation of State Medical Boards; physicians only). Read January 2, 2027.</li>
<li>${ext(S.hrsaTelehealth, "Telehealth.HHS.gov / telehealth.hrsa.gov")}, US Health Resources and Services Administration (listed as a further resource; not verified live from our environment).</li>
<li>${ext(S.careCompare, "Medicare Care Compare")}. Centers for Medicare &amp; Medicaid Services, read January 2, 2027.</li>
<li>${ext(S.cmsTaxonomy, "Find Your Taxonomy Code")} (Health Care Provider Taxonomy, maintained by the NUCC). Centers for Medicare &amp; Medicaid Services, read January 2, 2027.</li>
<li>${ext(S.cmsDataDissemination, "NPPES Data Dissemination")}. Centers for Medicare &amp; Medicaid Services, read January 2, 2027.</li>
</ol>`,
    },
  ],
};
