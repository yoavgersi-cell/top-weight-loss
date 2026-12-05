import Link from "next/link";
import { Shield, Users, Award, Info } from "lucide-react";
import type { SidebarConfig, Provider } from "@/lib/config";
import { SIDEBAR_IMAGE_DIMS, sidebarWebp } from "@/lib/sidebar-images";
import { imgDims } from "@/lib/image-dims";
import { providerCtaAttrs } from "@/components/provider-cta";

const ALL_BLOCKS = ["socialProof", "secureBadge", "featuredImage", "editorialReviews", "rankingMethodology", "disclosure"] as const;

function SidebarCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-[#EAEAEA] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] ${className ?? ""}`}>
      {children}
    </div>
  );
}

export function Sidebar({ config, providers, linkPrefix = "" }: { config: SidebarConfig; providers: Provider[]; linkPrefix?: string }) {
  const topProviders = providers.slice(0, 5);
  const blockOrder = config.blockOrder && config.blockOrder.length > 0
    ? config.blockOrder
    : [...ALL_BLOCKS];

  const renderBlock = (blockId: string) => {
    switch (blockId) {
      case "socialProof":
        return (
          <SidebarCard key="socialProof">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0C4B75]/8">
                <Users className="h-6 w-6 text-[#0C4B75]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[22px] font-extrabold text-[#191919] leading-tight">{config.socialProofNumber}</p>
                <p className="text-[13px] leading-snug text-gray-400">{config.socialProofText}</p>
              </div>
            </div>
          </SidebarCard>
        );

      case "secureBadge":
        return (
          <SidebarCard key="secureBadge">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#09553D]/8">
                <Shield className="h-6 w-6 text-[#09553D]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#191919]">{config.secureTitle}</p>
                <p className="text-[13px] leading-snug text-gray-400">{config.secureText}</p>
              </div>
            </div>
          </SidebarCard>
        );

      case "featuredImage": {
        const featured = topProviders[0];
        const imgSrc = featured?.sidebarImage || config.featuredImageUrl;
        const href = featured?.affiliateUrl || config.featuredImageLink;
        // CMS paths point at the PNG; serve the WebP twin where one exists
        // (a fifth of the bytes) and keep the PNG as the fallback.
        const webp = sidebarWebp(imgSrc);
        const dims = SIDEBAR_IMAGE_DIMS[imgSrc];
        // The link is the provider's affiliate URL (house rule 4: paid links
        // carry sponsored nofollow); an internal fallback link carries none.
        // Nov 15, 2026 audit F28: it rendered with no rel on eight money pages.
        const external = /^https?:\/\//i.test(href ?? "");
        return (
          <a
            key="featuredImage"
            href={href}
            {...(external && { rel: "sponsored nofollow noopener" })}
            {...(external && featured && providerCtaAttrs({ providerSlug: featured.id, providerName: featured.name, placement: "sidebar", position: 1, pageType: "listing", sourceFlow: "main_comparison" }))}
            className="block overflow-hidden rounded-xl border border-[#EAEAEA]"
          >
            <picture>
              {webp && <source srcSet={webp} type="image/webp" />}
              <img
                src={imgSrc}
                alt={featured ? `${featured.name} - Editor's Featured Provider` : config.featuredImageAlt}
                {...(dims && { width: dims.width, height: dims.height })}
                className="w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </a>
        );
      }

      case "editorialReviews":
        return (
          <SidebarCard key="editorialReviews" className="!bg-[#fafafa]">
            <h3 className="mb-6 text-[20px] font-bold text-[#191919]">Editorial Reviews</h3>
            <div className="space-y-5">
              {topProviders.map((p) => (
                <Link key={p.id} href={`${linkPrefix}/reviews/${p.id}`} className="flex items-center gap-4 group">
                  <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-white border border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.04)] overflow-hidden p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.smallLogo || p.logo} {...imgDims(p.smallLogo || p.logo)} alt={p.name} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div>
                    <p className="text-[15px] font-bold text-[#191919] group-hover:text-[#0B5E9E] transition-colors">{p.name}</p>
                    <p className="text-[13px] text-gray-500">Read Review</p>
                  </div>
                </Link>
              ))}
            </div>
            <Link href={`${linkPrefix}/reviews`} className="mt-8 block text-[14px] font-semibold text-[#0B5E9E] hover:underline">
              Read All Reviews
            </Link>
          </SidebarCard>
        );

      case "rankingMethodology":
        return (
          <SidebarCard key="rankingMethodology">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50">
                <Award className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[15px] font-bold text-[#191919]">Our Ranking Methodology</p>
                <p className="mt-0.5 text-[13px] text-gray-400">Provider scores are based on:</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: "Medical credibility", pct: 92 },
                { label: "Customer satisfaction", pct: 85 },
                { label: "Pricing & value", pct: 78 },
              ].map(({ label, pct }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#191919]">{label}</span>
                  <div className="h-1.5 w-24 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full bg-amber-400" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-gray-400">Scores are updated regularly by our editorial team.</p>
          </SidebarCard>
        );

      case "disclosure":
        return (
          <SidebarCard key="disclosure">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" strokeWidth={1.5} />
              <p className="text-xs leading-relaxed text-gray-400">
                We may earn compensation from some providers featured on this page. Rankings and reviews are determined independently by our editorial team.
              </p>
            </div>
          </SidebarCard>
        );

      default:
        return null;
    }
  };

  return (
    <aside className="hidden lg:block w-[340px] shrink-0">
      <div className="sticky top-6 space-y-4">
        {blockOrder.map((blockId) => renderBlock(blockId))}
      </div>
    </aside>
  );
}
