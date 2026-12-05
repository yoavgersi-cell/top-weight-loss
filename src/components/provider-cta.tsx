import type { CtaPageType, CtaPlacement, CtaSourceFlow } from "@/lib/analytics";

// The one way an outbound provider (affiliate) link is rendered. It has no
// click handler of its own: it writes the click's analytics parameters into
// data attributes, and the delegated listener mounted in the root layout
// (components/provider-click-tracker.tsx) reads them and fires the GA4
// provider_click event. That keeps this a plain element that renders the same
// from a server or a client component, and makes the tracking independent of
// hydration order.

interface ProviderCtaProps {
  href: string;
  providerName: string;
  providerSlug: string;
  /** Where on the page this CTA sits (GA4 `placement`). */
  placement: CtaPlacement;
  position?: number;
  /** Only when the CTA's vertical differs from the page's (derived from the path by default). */
  vertical?: string;
  pageType: CtaPageType;
  sourceFlow: CtaSourceFlow;
  className: string;
  children: React.ReactNode;
}

/** Data attributes the click tracker reads. Spread onto any provider <a> that cannot be a ProviderCta. */
export function providerCtaAttrs(p: {
  providerSlug: string;
  providerName: string;
  placement: CtaPlacement;
  position?: number;
  vertical?: string;
  pageType?: CtaPageType;
  sourceFlow?: CtaSourceFlow;
}) {
  return {
    "data-provider-cta": "",
    "data-provider-id": p.providerSlug,
    "data-provider-name": p.providerName,
    "data-placement": p.placement,
    "data-position": p.position,
    "data-vertical": p.vertical,
    "data-page-type": p.pageType,
    "data-source-flow": p.sourceFlow,
  };
}

export function ProviderCta({
  href,
  providerName,
  providerSlug,
  placement,
  position,
  vertical,
  pageType,
  sourceFlow,
  className,
  children,
}: ProviderCtaProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={className}
      {...providerCtaAttrs({ providerSlug, providerName, placement, position, vertical, pageType, sourceFlow })}
    >
      {children}
    </a>
  );
}
