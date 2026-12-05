import { AffiliateNote } from "@/components/affiliate-note";
import { pageReviewSchema } from "@/data/reviewers";
import { readableHeroColor } from "@/lib/hero-color";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { MedicalReviewBar } from "@/components/medical-review-bar";
import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight, Trophy } from "lucide-react";
import { getConfig } from "@/lib/config-store";
import { VERTICALS, DEFAULT_ROBOTS } from "@/lib/config";
import { type SiteContext, canonicalUrl, hubLink, verticalNameInProse } from "@/lib/site-context";
import { imgDims } from "@/lib/image-dims";
import { servesBattle } from "@/lib/battle-slugs";

function verticalName(id: string): string {
  return VERTICALS.find((v) => v.id === id)?.name ?? "Treatment";
}

export async function articlesIndexMetadata(ctx: SiteContext): Promise<Metadata> {
  const url = canonicalUrl(ctx, "/articles");
  const vName = verticalName(ctx.vertical);
  const title = `${vName} Guides & Articles (2026)`;
  const description =
    ctx.vertical === "weight-loss"
      ? `Evidence-based weight loss guides for 2026 - GLP-1 treatment options, verified costs, what to expect, and how to choose the right online provider.`
      : ctx.vertical === "ed"
        ? `Evidence-based erectile dysfunction (ED) guides for 2026 - treatment options, verified costs, what to expect, and how to choose an online provider.`
        : `Evidence-based ${verticalNameInProse(vName)} guides for 2026 - treatment options, verified costs, what to expect, and how to choose the right online provider.`;
  return {
    title,
    description,
    robots: ctx.noindex ? { index: false, follow: false } : DEFAULT_ROBOTS,
    alternates: {
      canonical: url,
    },
    openGraph: { images: [DEFAULT_OG_IMAGE],
      title,
      description,
      url,
      type: "website",
    },
  };
}

const categoryColors: Record<string, string> = {
  Science: "bg-blue-50 text-blue-700",
  Guide: "bg-emerald-50 text-emerald-700",
  Advice: "bg-amber-50 text-amber-700",
  Wellness: "bg-purple-50 text-purple-700",
};

export async function ArticlesIndexView({ ctx }: { ctx: SiteContext }) {
  const config = await getConfig(ctx.vertical);
  const allArticles = config.articles ?? [];
  const vName = verticalName(ctx.vertical);

  // Standalone in-depth guide pages (custom weight-loss landing pages, not CMS
  // articles). These only exist for weight-loss, so other verticals show none.
  const guides =
    ctx.vertical === "weight-loss"
      ? [
          { title: "Weight Loss Pills", href: "/weight-loss-pills", category: "Guide", description: "Oral GLP-1s and FDA-approved prescription pills - and how they compare to injections." },
          { title: "How to Choose a GLP-1 Provider", href: "/how-to-choose-a-glp1-provider", category: "Guide", description: "12 things to check before you sign up, and how to tell which providers have real doctors involved." },
          { title: "GLP-1 Pills vs Injections", href: "/glp1-pills-vs-injections", category: "Guide", description: "Results, cost, and convenience compared - which is right for you?" },
          { title: "Ozempic, Wegovy & Mounjaro Alternatives", href: "/ozempic-alternatives", category: "Guide", description: "The same active ingredients as the big brands - as affordable compounded options through telehealth." },
          { title: "Retatrutide for Weight Loss", href: "/retatrutide-weight-loss", category: "Science", description: "The triple-agonist drug that hit ~24% in trials - and whether you can get it yet." },
          { title: "GLP-1 Weight Loss Statistics", href: "/glp1-weight-loss-statistics", category: "Science", description: "Key clinical trial data on how much weight GLP-1 medications produce." },
        ]
      : [];

  // Head-to-head comparison (battle) pages, with both providers resolved
  // (served slugs only - retired/aliased battles redirect, Nov 15, 2026 F2)
  const comparisons = (config.battles ?? [])
    .filter((b) => servesBattle(config, ctx.vertical, b))
    .map((battle) => {
      const p1 = config.providers.find((p) => p.id === battle.provider1Id);
      const p2 = config.providers.find((p) => p.id === battle.provider2Id);
      if (!p1 || !p2) return null;
      const winner = battle.winnerId === p1.id ? p1 : battle.winnerId === p2.id ? p2 : null;
      return { battle, p1, p2, winner };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null);

  // A retired CMS record links to its final URL (hubLink). When that URL is
  // already on this page - as a standalone guide, a comparison, or another
  // article card - the card is a duplicate and is dropped (Nov 22, 2026).
  const shownHrefs = new Set<string>([
    ...guides.map((g) => hubLink(ctx, g.href)),
    ...comparisons.map(({ battle }) => hubLink(ctx, `/${battle.slug}`)),
  ]);
  const articles = allArticles.filter((a) => {
    const href = hubLink(ctx, `/articles/${a.slug}`);
    const retired = href !== `${ctx.prefix}/articles/${a.slug}`;
    if (retired && shownHrefs.has(href)) return false;
    shownHrefs.add(href);
    return true;
  });
  // Newest per-article updatedAt: a true freshness signal for the listing.
  const newestArticle = articles.map((a) => a.updatedAt).filter((d): d is string => !!d).sort().pop();

  if (articles.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6">
          <h1 className="text-[28px] font-bold text-[#191919]">Articles</h1>
          <p className="mt-4 text-gray-500">No articles yet. Check back soon.</p>
        </div>
      </div>
    );
  }

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    ...pageReviewSchema(`/${ctx.vertical}/articles`),
    name: `${vName} Articles - Research, Guides & Expert Insights`,
    description: `Evidence-based ${verticalNameInProse(vName)} guides and research - treatment options, what to expect, and choosing the right online provider.`,
    url: canonicalUrl(ctx, "/articles"),
    mainEntity: {
      "@type": "ItemList",
      name: `${vName} Articles - Research, Guides & Expert Insights`,
      numberOfItems: articles.length + guides.length + comparisons.length,
      itemListElement: [
        ...articles.map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: a.title,
          url: canonicalUrl(ctx, hubLink(ctx, `/articles/${a.slug}`).slice(ctx.prefix.length) || "/"),
        })),
        ...guides.map((g, i) => ({
          "@type": "ListItem",
          position: articles.length + i + 1,
          name: g.title,
          url: canonicalUrl(ctx, g.href),
        })),
        ...comparisons.map(({ battle, p1, p2 }, i) => ({
          "@type": "ListItem",
          position: articles.length + guides.length + i + 1,
          name: `${p1.name} vs ${p2.name}`,
          url: canonicalUrl(ctx, `/${battle.slug}`),
        })),
      ],
    },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl(ctx, "/") },
              { "@type": "ListItem", position: 2, name: `${vName} Guides & Articles`, item: canonicalUrl(ctx, "/articles") },
            ],
          }),
        }}
      />
      <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6">
        {/* Page header */}
        <div className="mb-10">
          <h1 className="text-[28px] font-bold text-[#191919] sm:text-[36px]">
            {`${vName} Guides & Articles`}
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-gray-500">
            Evidence-based {verticalNameInProse(vName)} guides - treatment options, what
            to expect, and making informed decisions about your health.
          </p>
          <MedicalReviewBar path={`/${ctx.vertical}/articles`} className="mt-4 max-w-[760px]" compact />
          <AffiliateNote className="mt-2 max-w-[760px]" />
          {newestArticle && (
            <p className="mt-2 text-[12.5px] text-gray-500">
              Index updated <time dateTime={newestArticle}>{new Date(newestArticle + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
            </p>
          )}
        </div>

        {/* Featured article (first one) */}
        <Link
          href={hubLink(ctx, `/articles/${articles[0].slug}`)}
          className="group mb-8 block overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
        >
          <div className="flex flex-col sm:flex-row">
            <div
              className="relative flex h-[180px] items-center justify-center overflow-hidden sm:h-auto sm:min-h-[210px] sm:w-[340px] sm:shrink-0"
              style={{ backgroundColor: readableHeroColor(articles[0].heroColor) }}
            >
              {articles[0].image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={articles[0].image}
                {...imgDims(articles[0].image)}
                  alt={articles[0].imageAlt || articles[0].title}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className="text-[40px] font-extrabold text-[#191919]/10 select-none">
                  01
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-3">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${categoryColors[articles[0].category] || "bg-gray-100 text-gray-600"}`}
                >
                  {articles[0].category}
                </span>
                <span className="flex items-center gap-1 text-[12px] text-gray-400">
                  <Clock className="h-3 w-3" strokeWidth={1.5} />
                  {articles[0].readTime}
                </span>
              </div>
              <h2 className="text-[20px] font-bold leading-tight text-[#191919] group-hover:text-[#0C4B75] transition-colors sm:text-[22px]">
                {articles[0].title}
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-gray-500 line-clamp-2">
                {articles[0].description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0C4B75]">
                Read article
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </div>
          </div>
        </Link>

        {/* Grid of remaining articles */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.slice(1).map((article, i) => (
            <Link
              key={article.slug}
              href={hubLink(ctx, `/articles/${article.slug}`)}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
            >
              <div
                className="relative flex h-[140px] items-center justify-center overflow-hidden"
                style={{ backgroundColor: readableHeroColor(article.heroColor) }}
              >
                {article.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={article.image}
                {...imgDims(article.image)}
                    alt={article.imageAlt || article.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="text-[36px] font-extrabold text-[#191919]/10 select-none">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2.5 flex items-center gap-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${categoryColors[article.category] || "bg-gray-100 text-gray-600"}`}
                  >
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1 text-[12px] text-gray-400">
                    <Clock className="h-3 w-3" strokeWidth={1.5} />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="text-[16px] font-bold leading-snug text-[#191919] group-hover:text-[#0C4B75] transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-gray-500 line-clamp-3">
                  {article.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0C4B75]">
                  Read article
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* ───── In-Depth Guides ───── */}
        {guides.length > 0 && (
          <div className="mt-14">
            <div className="mb-8">
              <h2 className="text-[22px] font-bold text-[#191919] sm:text-[26px]">
                In-Depth Guides
              </h2>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-gray-500">
                Deeper explainers on medications and options - with side-by-side data.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <Link
                  key={g.href}
                  href={hubLink(ctx, g.href)}
                  className="group flex flex-col rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <span
                    className={`mb-3 inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${categoryColors[g.category] || "bg-gray-100 text-gray-600"}`}
                  >
                    {g.category}
                  </span>
                  <h3 className="text-[16px] font-bold leading-snug text-[#191919] transition-colors group-hover:text-[#0C4B75]">
                    {g.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-gray-500 line-clamp-3">
                    {g.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0C4B75]">
                    Read guide
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ───── Head-to-Head Comparisons ───── */}
        {comparisons.length > 0 && (
          <div id="comparisons" className="mt-14 scroll-mt-24">
            <div className="mb-8">
              <h2 className="text-[22px] font-bold text-[#191919] sm:text-[26px]">
                Head-to-Head Comparisons
              </h2>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-gray-500">
                Can&apos;t decide between two providers? See how they stack up
                side by side on pricing, medications, and support - and which one we&apos;d pick.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {comparisons.map(({ battle, p1, p2, winner }) => (
                <Link
                  key={battle.slug}
                  href={hubLink(ctx, `/${battle.slug}`)}
                  className="group flex flex-col rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md"
                >
                  {/* Logos + VS */}
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-[36px] flex-1 items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p1.logo}
                {...imgDims(p1.logo)}
                        alt={`${p1.name} logo`}
                        className="max-h-full max-w-[110px] object-contain"
                      />
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#0C4B75]/20 bg-white text-[11px] font-extrabold text-[#0C4B75]">
                      VS
                    </span>
                    <div className="flex h-[36px] flex-1 items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p2.logo}
                {...imgDims(p2.logo)}
                        alt={`${p2.name} logo`}
                        className="max-h-full max-w-[110px] object-contain"
                      />
                    </div>
                  </div>

                  <h3 className="text-center text-[16px] font-bold leading-snug text-[#191919] group-hover:text-[#0C4B75] transition-colors">
                    {p1.name} vs {p2.name}
                  </h3>

                  <p className="mt-2 flex-1 text-center text-[13px] leading-relaxed text-gray-500 line-clamp-2">
                    {battle.subtitle || battle.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                    {winner ? (
                      <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                        <Trophy className="h-3 w-3" strokeWidth={2.5} />
                        Winner: {winner.name}
                      </span>
                    ) : (
                      <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-gray-500">
                        Close call
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0C4B75]">
                      Compare
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
