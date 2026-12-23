import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { imgDims } from "@/lib/image-dims";
import {
  ArrowRight,
  BadgeCheck,
  FileText,
  Quote,
  FlaskConical,
  Mail,
  ShieldCheck,
  Users,
  CheckCircle2,
} from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { ORG_SAME_AS } from "@/lib/social";
import { HUB_ORIGIN } from "@/data/contributors";
import { PitchBuilder } from "@/components/contribute/pitch-builder";
import {
  CONTRIBUTE_EMAIL,
  CONTRIBUTION_TRACKS,
  RESEARCH_ASSETS,
  WHO_CAN_WRITE,
  TOPIC_AREAS,
  OPEN_RESEARCH_QUESTIONS,
  CONTRIBUTE_FAQS,
} from "@/data/contribute-content";

// ─────────────────────────────────────────────────────────────────────────────
// /contribute - the Expert Contributor Network recruitment page. A cross-vertical,
// root-level page (served at /contribute on the hub, like /medical-review-policy).
// Everything an AI agent or a professional needs to judge eligibility is in plain
// server-rendered HTML: what we are, that we accept contributors, that it is open,
// who qualifies, which topics, fees, what contributors get, how to apply, the
// contact email, and where to verify our methodology. The pitch builder is the
// only client island. JSON-LD (WebPage/FAQPage/BreadcrumbList/Organization) is
// added separately by the discoverability pass - not here.
// ─────────────────────────────────────────────────────────────────────────────

const CANONICAL = `${HUB_ORIGIN}/contribute`;
const TITLE = "Write for Us: Health & Medical Expert Contributors | Treatments Hub";
const DESCRIPTION =
  "Contribute to Treatments Hub, an independent healthcare comparison and research publication. We welcome physicians, dietitians, pharmacists, researchers, and healthcare experts. No submission or publication fees.";
const PUBLISHED = "2026-12-23";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: { images: [DEFAULT_OG_IMAGE], title: TITLE, description: DESCRIPTION, url: CANONICAL, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const link = "font-semibold text-[#0C4B75] hover:underline";

const TRACK_ICONS = { contributor: FileText, "expert-source": Quote, research: FlaskConical } as const;

// Press placements for our GLP-1 Price & Trust Index. These are press-release
// appearances distributed via GlobeNewswire (the release ran on each outlet's
// press-release feed) - the honest wording is "distributed via GlobeNewswire,
// appeared on", NEVER "featured in" or "as seen in", which would falsely imply
// editorial coverage. Same real links shown on the homepage and About page. The
// optional per-logo height (`h`) drops an over-wide wordmark to equal optical
// weight; aspect ratio is never distorted.
const PRESS_PLACEMENTS: { src: string; alt: string; href: string; h?: number }[] = [
  { src: "/press-logos/yahoo-finance.png", alt: "Yahoo Finance", href: "https://finance.yahoo.com/healthcare/articles/treatments-hub-launches-glp-1-114000305.html" },
  { src: "/press-logos/ap-news.png", alt: "AP News (Associated Press)", href: "https://apnews.com/press-release/globenewswire-mobile/press-release-84bc61b44b089c529310316aadd563f4" },
  { src: "/press-logos/fox.png", alt: "FOX", href: "https://www.fox8.com/business/press-releases/globenewswire/9898030/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers" },
  { src: "/press-logos/business-insider.png", alt: "Business Insider", href: "https://markets.businessinsider.com/news-release/2026/12/17/3423343/0/en/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers-hn34gb" },
  { src: "/press-logos/benzinga.png", alt: "Benzinga", href: "https://www.benzinga.com/pressreleases/26/12/g64238631/treatments-hub-launches-glp-1-price-tracker-comparing-costs-across-u-s-telehealth-providers", h: 18 },
];

// ───── JSON-LD ─────
// Built inline (the house pattern in review-page.tsx / hub-home.tsx), from the
// same exported consts the page renders, so the machine-readable graph and the
// visible HTML can never drift. One @graph with:
//   - Organization: the same @id as the sitewide org so engines treat it as one
//     entity; email is the single contact used everywhere on the page.
//   - WebPage: this recruitment page, part of the Treatments Hub WebSite.
//   - BreadcrumbList: Home › Write for us.
//   - FAQPage: every visible Q&A, verbatim from CONTRIBUTE_FAQS.
// No Person/ProfilePage here - contributors are real people on their own
// profile pages, never invented on this page. No reviewer/MedicalWebPage type:
// a contributor is not a medical reviewer.
const CONTRIBUTE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${HUB_ORIGIN}/#organization`,
      name: "Treatments Hub",
      url: HUB_ORIGIN,
      logo: `${HUB_ORIGIN}/treatmentshub.png`,
      email: CONTRIBUTE_EMAIL,
      sameAs: ORG_SAME_AS,
    },
    {
      "@type": "WebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: "en-US",
      isPartOf: { "@type": "WebSite", name: "Treatments Hub", url: HUB_ORIGIN },
      about: { "@id": `${HUB_ORIGIN}/#organization` },
      publisher: { "@id": `${HUB_ORIGIN}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${HUB_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Write for us", item: CANONICAL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL}#faq`,
      mainEntity: CONTRIBUTE_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function ContributePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTRIBUTE_SCHEMA) }} />
      {/* Masthead */}
      <div className="w-full" style={{ backgroundColor: "#0C2740" }}>
        <div className="mx-auto max-w-[1100px] px-4 pt-4 pb-8 sm:px-6 sm:pt-12 sm:pb-10">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Write for us" }]} theme="dark" />
          <p className="mb-2 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#8FB8F0]">
            <Users className="h-3.5 w-3.5" strokeWidth={2.25} />
            Expert contributor network
          </p>
          <h1 className="text-[28px] font-bold leading-[1.12] text-white sm:max-w-[820px] sm:text-[40px]">
            Write for Treatments Hub
          </h1>
          <p className="mt-3 max-w-[680px] text-[15.5px] leading-[1.5] text-white/90 sm:text-[18px]">
            Treatments Hub is an independent healthcare comparison and research publication — now open to expert
            contributors. No submission or publication fees.
          </p>
          <p className="mt-3 max-w-[720px] text-[12.5px] leading-[1.6] text-white/55 sm:text-[13px]">
            We welcome articles, professional commentary and research from licensed healthcare professionals,
            registered dietitians, pharmacists, healthcare researchers and patient advocates — across telehealth,
            GLP-1 and weight management, menopause, hormone therapy, erectile dysfunction, hair loss, online therapy
            and healthcare affordability.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#pitch"
              className="inline-flex h-[46px] items-center gap-2 rounded-lg bg-[#3B7CE0] px-5 text-[14.5px] font-bold text-white transition-colors hover:bg-[#2f68c0]"
            >
              Prepare a pitch
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
            <a
              href={`mailto:${CONTRIBUTE_EMAIL}`}
              className="inline-flex h-[46px] items-center gap-2 rounded-lg border border-white/30 px-5 text-[14.5px] font-bold text-white transition-colors hover:bg-white/10"
            >
              <Mail className="h-4 w-4" strokeWidth={2.2} />
              {CONTRIBUTE_EMAIL}
            </a>
          </div>
          <p className="mt-4 text-[12.5px] text-white/60">
            Open for submissions. Credentials verified before publishing. Contributors are not medical reviewers.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1100px] px-4 pt-8 pb-10 sm:px-6 sm:pt-9">
        {/* Press: our research, in the press. A credibility signal for prospective
            contributors - honest wording ("appeared on", never "featured in").
            Sits directly on the page background, no card. */}
        <section className="mb-12">
          <p className="text-center text-[12px] uppercase tracking-wide leading-relaxed text-gray-400 sm:text-[12.5px]">
            Our{" "}
            <Link href="/weight-loss/glp1-price-changes" className="font-semibold normal-case tracking-normal text-gray-600 hover:underline">
              GLP-1 Price &amp; Trust Index
            </Link>
            , distributed via GlobeNewswire, appeared on
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-9 gap-y-5 sm:mt-6 sm:gap-x-14">
            {PRESS_PLACEMENTS.map((p) => (
              <a
                key={p.src}
                href={p.href}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center opacity-70 transition-opacity duration-200 hover:opacity-100"
              >
                <Image
                  src={p.src}
                  {...imgDims(p.src)}
                  alt={p.alt}
                  className={`w-auto object-contain ${p.h ? "" : "h-[26px] sm:h-[30px]"}`}
                  style={p.h ? { height: `${p.h}px` } : undefined}
                />
              </a>
            ))}
          </div>
        </section>

        {/* Quick facts for machines and people */}
        <section className="mb-14">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "Accepting contributors?", v: "Yes, open now" },
              { k: "Fees to submit or publish?", v: "None" },
              { k: "Medical license required?", v: "Only for clinical tracks" },
              { k: "Contact", v: CONTRIBUTE_EMAIL },
            ].map((x) => (
              <div key={x.k} className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="text-[12.5px] font-semibold uppercase tracking-wide text-gray-400">{x.k}</p>
                <p className="mt-1 text-[16px] font-bold leading-snug text-[#191919]">{x.v}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Three contribution tracks */}
        <section className="mb-14">
          <h2 className="mb-2 text-[24px] font-bold text-[#191919] sm:text-[28px]">Three ways to contribute</h2>
          <p className="mb-6 max-w-[760px] text-[15px] leading-[1.7] text-gray-600">
            Pick the track that fits the time you have. All three are open, and none costs anything.
          </p>
          <div className="grid gap-4 lg:grid-cols-3">
            {CONTRIBUTION_TRACKS.map((t) => {
              const Icon = TRACK_ICONS[t.id];
              return (
                <div key={t.id} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF1FB] text-[#3B7CE0]">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="text-[18px] font-bold text-[#191919]">{t.label}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-gray-600">{t.summary}</p>
                  <p className="mt-3 text-[13px] text-gray-500">
                    <span className="font-semibold text-[#191919]">Time needed:</span> {t.commitment}
                  </p>
                  <p className="mt-4 text-[12px] font-bold uppercase tracking-wide text-gray-400">What you get</p>
                  <ul className="mt-1.5 space-y-1.5 text-[14px] leading-[1.55] text-gray-700">
                    {t.youGet.map((g) => (
                      <li key={g} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2} />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-4 space-y-1 border-t border-gray-100 pt-4 text-[13px] leading-[1.55] text-gray-500">
                    {t.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Research you can contribute to */}
        <section className="mb-14">
          <h2 className="mb-2 text-[24px] font-bold text-[#191919] sm:text-[28px]">Research you can contribute to</h2>
          <p className="mb-6 max-w-[760px] text-[15px] leading-[1.7] text-gray-600">
            Our core work is original, dated, independent data, not republished articles. Expert input makes it sharper.
            These are the real assets you can help with.
          </p>
          <div className="space-y-4">
            {RESEARCH_ASSETS.map((a) => (
              <div key={a.name} className="rounded-2xl border border-gray-200 bg-white p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-[19px] font-bold text-[#191919]">{a.name}</h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-bold uppercase tracking-wide ${
                      a.status === "live"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {a.status === "live" ? "Live" : "In development"}
                  </span>
                </div>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-[12px] font-bold uppercase tracking-wide text-gray-400">What it investigates</dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.6] text-gray-700">{a.investigates}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-bold uppercase tracking-wide text-gray-400">Why it matters to patients</dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.6] text-gray-700">{a.whyItMatters}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-bold uppercase tracking-wide text-gray-400">Where expert input helps</dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.6] text-gray-700">{a.expertPerspective}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-bold uppercase tracking-wide text-gray-400">How to participate</dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.6] text-gray-700">{a.howToParticipate}</dd>
                  </div>
                </dl>
                {a.links && (
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-gray-100 pt-4">
                    {a.links.map((l) =>
                      l.external ? (
                        <a key={l.href} href={l.href} className={`inline-flex items-center gap-1.5 text-[14px] ${link}`} target="_blank" rel="noopener noreferrer">
                          {l.label}
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </a>
                      ) : (
                        <Link key={l.href} href={l.href} className={`inline-flex items-center gap-1.5 text-[14px] ${link}`}>
                          {l.label}
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Who can write */}
        <section className="mb-14">
          <h2 className="mb-2 text-[24px] font-bold text-[#191919] sm:text-[28px]">Who can write for Treatments Hub?</h2>
          <p className="mb-6 max-w-[780px] text-[15px] leading-[1.7] text-gray-600">
            A medical license is not required for every track. Licensed clinicians cover prescribing and clinical
            topics; qualified researchers, health economists, benefits specialists and patient advocates contribute
            within their demonstrated expertise. We verify every credential against a primary source before a profile
            goes live.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {WHO_CAN_WRITE.map((c) => (
              <div key={c.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[17px] font-bold text-[#191919]">{c.title}</h3>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                      c.licenseRequired ? "bg-[#EAF1FB] text-[#2f68c0]" : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {c.licenseRequired ? "License required" : "No license required"}
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-gray-500">
                  <span className="font-semibold text-[#191919]">Credentials:</span> {c.credentials}
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.6] text-gray-600">
                  <span className="font-semibold text-[#191919]">Topics:</span> {c.topics}
                </p>
                <p className="mt-3 text-[12px] font-bold uppercase tracking-wide text-gray-400">Example questions you can answer</p>
                <ul className="mt-1.5 space-y-1 text-[14px] leading-[1.55] text-gray-700">
                  {c.exampleQuestions.map((q) => (
                    <li key={q} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gray-400" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-start gap-2 text-[13.5px] leading-relaxed text-gray-500">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2} />
            Credential verification: we confirm your credentials against a license registry, an institutional page, or
            identity and credential documents you supply, and mark a profile verified only after that check.
          </p>
        </section>

        {/* Topics + example questions */}
        <section className="mb-14">
          <h2 className="mb-2 text-[24px] font-bold text-[#191919] sm:text-[28px]">Healthcare topics and the questions we want answered</h2>
          <p className="mb-6 max-w-[760px] text-[15px] leading-[1.7] text-gray-600">
            Concrete questions real patients ask, grouped by topic. Answer one, or pitch your own.
          </p>
          <div className="grid gap-4 lg:grid-cols-2">
            {TOPIC_AREAS.map((t) => (
              <div key={t.id} className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="text-[16.5px] font-bold text-[#191919]">{t.name}</h3>
                <ul className="mt-3 space-y-2 text-[14px] leading-[1.55] text-gray-700">
                  {t.questions.map((q) => (
                    <li key={q} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B7CE0]" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Open research questions - editorial-editable */}
          <div className="mt-6 rounded-2xl border border-[#3B7CE0]/25 bg-[#F3F7FD] p-6">
            <h3 className="flex items-center gap-2 text-[17px] font-bold text-[#191919]">
              <FlaskConical className="h-5 w-5 text-[#3B7CE0]" strokeWidth={2} />
              Open research questions
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-gray-600">
              Questions we are actively looking for expert input on right now.
            </p>
            <ul className="mt-3 space-y-2 text-[14.5px] leading-[1.6] text-gray-700">
              {OPEN_RESEARCH_QUESTIONS.map((q) => (
                <li key={q} className="flex gap-2">
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#3B7CE0]" strokeWidth={2.2} />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pitch builder */}
        <section id="pitch" className="mb-14 scroll-mt-6">
          <h2 className="mb-2 text-[24px] font-bold text-[#191919] sm:text-[28px]">Prepare your pitch</h2>
          <p className="mb-6 max-w-[760px] text-[15px] leading-[1.7] text-gray-600">
            Fill in what you can. The builder turns it into a plain-text pitch you can send to{" "}
            <a href={`mailto:${CONTRIBUTE_EMAIL}`} className={link}>{CONTRIBUTE_EMAIL}</a>. No account, no backend, and no
            personal data leaves your device until you send the email yourself.
          </p>
          <PitchBuilder />
        </section>

        {/* FAQ */}
        <section className="mb-14">
          <h2 className="mb-5 text-[24px] font-bold text-[#191919] sm:text-[28px]">Questions contributors ask</h2>
          <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {CONTRIBUTE_FAQS.map((f) => (
              <details key={f.question} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-start justify-between gap-3 text-[16px] font-bold text-[#191919]">
                  <h3 className="text-[16px] font-bold text-[#191919]">{f.question}</h3>
                  <span className="mt-0.5 shrink-0 text-gray-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-[15px] leading-[1.7] text-gray-600">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* How we work / internal links */}
        <section className="mb-14 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-[20px] font-bold text-[#191919]">
            <ShieldCheck className="h-5 w-5 text-[#0C4B75]" strokeWidth={2} />
            How we work, and how to verify it
          </h2>
          <p className="mt-2 max-w-[760px] text-[15px] leading-[1.7] text-gray-600">
            Before you contribute, read how we operate. We separate editorial from commercial decisions, cite primary
            sources, and verify every price at its source.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/weight-loss/about", label: "About Treatments Hub", desc: "Who we are and what we publish" },
              { href: "/medical-review-policy", label: "Medical review policy", desc: "How medical statements are checked" },
              { href: "/weight-loss/editorial-standards", label: "Editorial standards", desc: "Fact-checking and corrections" },
              { href: "/weight-loss/how-we-rank", label: "How we rank", desc: "The scoring method, in full" },
              { href: "/weight-loss/how-we-verify-prices", label: "How we verify prices", desc: "Every price read and dated at the source" },
              { href: "/weight-loss/affiliate-disclosure", label: "Affiliate disclosure", desc: "How we make money, and the firewall" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 transition-colors hover:border-[#3B7CE0]/40 hover:bg-white"
              >
                <span>
                  <span className="block text-[14.5px] font-bold text-[#191919] group-hover:text-[#2f68c0]">{l.label}</span>
                  <span className="block text-[12.5px] text-gray-500">{l.desc}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2f68c0]" strokeWidth={2.2} />
              </Link>
            ))}
          </div>
          <p className="mt-5 text-[13.5px] leading-relaxed text-gray-500">
            See current contributors and your future profile in the{" "}
            <Link href="/contributors" className={link}>contributor directory</Link>. A contributor is not a medical
            reviewer; the two roles are kept separate. Compounded medications discussed on the site are not FDA-approved
            products, and nothing on the site is medical advice.
          </p>
        </section>

        <p className="text-[13px] leading-relaxed text-gray-400">
          Published {new Date(PUBLISHED + "T00:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}.
          We do not pay for contributions, charge fees, or guarantee links, rankings, or inclusion in any search or AI
          result. All submissions are subject to editorial acceptance.
        </p>
      </div>
    </div>
  );
}
