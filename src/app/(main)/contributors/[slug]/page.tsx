import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, PenLine, FlaskConical, ExternalLink, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContributorAvatar } from "@/components/contributor-avatar";
import {
  CONTRIBUTORS,
  getContributor,
  contributorDisplayName,
  contributorUrl,
  contributorProfileSchema,
  type Contributor,
} from "@/data/contributors";

// ─────────────────────────────────────────────────────────────────────────────
// /contributors/[slug] - an individual contributor profile, rendered from the
// contributors data file. There are no contributors yet, so generateStaticParams
// is empty and every slug 404s (dynamicParams=false) - no thin pages ship. When a
// contributor is added, the page is indexable only once the person is verified
// and has published a contribution; otherwise it stays noindex. A contributor is
// NOT a medical reviewer. Person + ProfilePage JSON-LD is added by the
// discoverability pass, not here.
// ─────────────────────────────────────────────────────────────────────────────

export const dynamicParams = false;

export function generateStaticParams() {
  return CONTRIBUTORS.map((c) => ({ slug: c.slug }));
}

// A profile is substantial enough to index once it is verified and has at least
// one published contribution to show.
function isIndexable(c: Contributor): boolean {
  return c.verified && c.contributions.length > 0;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getContributor(slug);
  if (!c) return {};
  const title = `${contributorDisplayName(c)} - ${c.role} | Treatments Hub`;
  const description = c.bio.length > 160 ? `${c.bio.slice(0, 157).replace(/\s+\S*$/, "")}...` : c.bio;
  return {
    title,
    description,
    alternates: { canonical: contributorUrl(c) },
    robots: isIndexable(c) ? undefined : { index: false, follow: true },
    openGraph: { title, description, url: contributorUrl(c), type: "profile" },
  };
}

const link = "font-semibold text-[#0C4B75] hover:underline";

export default async function ContributorProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getContributor(slug);
  if (!c) notFound();

  // Person + ProfilePage, generated from the verified contributor record. This
  // only runs for a contributor that exists (notFound() above), so no Person is
  // ever emitted for the empty directory. A contributor is NOT a medical
  // reviewer: this schema carries no reviewer/MedicalWebPage framing.
  const profileSchema = contributorProfileSchema(c);

  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }} />
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[900px] px-4 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contributors", href: "/contributors" }, { label: c.name }]} />
          <div className="flex items-start gap-4 sm:gap-5">
            <ContributorAvatar image={c.image} name={contributorDisplayName(c)} size={84} className="mt-1 shrink-0 sm:hidden" />
            <ContributorAvatar image={c.image} name={contributorDisplayName(c)} size={104} className="mt-1 hidden shrink-0 sm:flex" />
            <div className="min-w-0">
              <p className="mb-1 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#2f68c0]">
                <PenLine className="h-4 w-4" strokeWidth={2.25} />
                Contributor
              </p>
              <h1 className="text-[28px] font-extrabold leading-[1.15] text-[#191919] sm:text-[34px]">
                {c.name}
                {c.credentials.length > 0 && <span className="font-semibold text-gray-400">, {c.credentials.join(", ")}</span>}
              </h1>
              <p className="mt-1 text-[16px] font-semibold text-[#191919]">{c.role}</p>
              {c.affiliation && <p className="text-[14.5px] text-gray-500">{c.affiliation}</p>}
              {c.location && <p className="text-[13.5px] text-gray-500">{c.location}</p>}
              {/* The emerald "Credentials verified" badge is a CLINICAL signal,
                  reserved for licensed reviewers/experts. A non-clinical
                  contributor (e.g. a software developer/founder) never shows it,
                  even when `verified` is true, so a directory founder is never
                  presented as a vetted clinician. */}
              {c.verified && !c.nonClinical && (
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[12px] font-semibold text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2} />
                  Credentials verified by Treatments Hub
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[900px] px-4 py-10 text-[16px] leading-[1.75] text-gray-800 sm:px-6">
        {c.disclosure && (
          <aside className="mb-10 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" strokeWidth={2} aria-hidden />
            <div className="min-w-0">
              <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-amber-700">Disclosure</p>
              <p className="mt-1 text-[14.5px] leading-[1.6] text-gray-700">{c.disclosure}</p>
              {c.affiliation === "Apricove" && (
                <p className="mt-2 text-[14px]">
                  <a href="https://apricove.co/" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 ${link}`}>
                    Visit Apricove (apricove.co)
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                </p>
              )}
              {c.affiliation === "FindCareUS" && (
                <p className="mt-2 text-[14px]">
                  <a href="https://findcareus.com/" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 ${link}`}>
                    FindCareUS
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                </p>
              )}
            </div>
          </aside>
        )}

        <section className="mb-10">
          <h2 className="mb-3 text-[22px] font-bold text-[#191919]">About</h2>
          <p>{c.bio}</p>
          {c.expertise.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {c.expertise.map((e) => (
                <span key={e} className="rounded-full bg-gray-100 px-3 py-1 text-[12.5px] font-semibold text-gray-700">{e}</span>
              ))}
            </div>
          )}
        </section>

        {c.contributions.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-[22px] font-bold text-[#191919]">Published contributions</h2>
            <ul className="space-y-3">
              {c.contributions.map((p) => (
                <li key={p.url} className="rounded-xl border border-gray-200 bg-white p-4">
                  {p.url.startsWith("http") ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 text-[15.5px] ${link}`}>
                      {p.title}
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                    </a>
                  ) : (
                    <Link href={p.url} className={`text-[15.5px] ${link}`}>{p.title}</Link>
                  )}
                  <p className="mt-0.5 text-[13px] text-gray-500">
                    {p.outlet}
                    {p.date ? ` - ${p.date}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {c.research.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 flex items-center gap-2 text-[22px] font-bold text-[#191919]">
              <FlaskConical className="h-5 w-5 text-[#3B7CE0]" strokeWidth={2} />
              Research involvement
            </h2>
            <ul className="space-y-2">
              {c.research.map((r) => (
                <li key={`${r.project}-${r.role}`} className="rounded-xl border border-gray-200 bg-white p-4">
                  <p className="text-[15px] font-semibold text-[#191919]">
                    {r.url ? <Link href={r.url} className={link}>{r.project}</Link> : r.project}
                  </p>
                  <p className="mt-0.5 text-[14px] text-gray-600">{r.role}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {c.sameAs && c.sameAs.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-3 text-[18px] font-bold text-[#191919]">Elsewhere</h2>
            <ul className="space-y-1.5">
              {c.sameAs.map((u) => (
                <li key={u}>
                  <a href={u} target="_blank" rel="noopener noreferrer me" className={`inline-flex items-center gap-1.5 text-[14.5px] ${link}`}>
                    {u.replace(/^https?:\/\//, "")}
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="text-[13px] leading-relaxed text-gray-400">
          {c.name.split(" ")[0]} is a contributor to Treatments Hub, not a medical reviewer; our{" "}
          <Link href="/medical-review-policy" className={link}>medical reviewers</Link> check the accuracy of medical
          statements. See all contributors in the <Link href="/contributors" className={link}>directory</Link> or learn{" "}
          <Link href="/contribute" className={link}>how to contribute</Link>. Nothing on this site is medical advice.
        </p>
      </div>
    </div>
  );
}
