"use client";

import { useEffect } from "react";
import { trackProviderClick, type CtaPageType, type CtaPlacement, type CtaSourceFlow } from "@/lib/analytics";

// One delegated listener for every provider (affiliate) CTA on the site.
// Mounted once in the root layout, so it covers every route group (main, the
// chrome-free landing pages, /uk, the 404) and every link whether it was
// rendered by a server or a client component.
//
// A link is a provider CTA when it carries data-provider-cta (ProviderCta and
// providerCtaAttrs write it). As a safety net, any other link with
// rel~="sponsored" is reported too, as placement "untagged" with provider_id
// "unknown", so a paid link added without the shared component shows up in GA4
// instead of going dark.
const SELECTOR = 'a[data-provider-cta], a[rel~="sponsored"]';

function report(target: EventTarget | null) {
  if (!(target instanceof Element)) return;
  const a = target.closest<HTMLAnchorElement>(SELECTOR);
  if (!a) return;
  const d = a.dataset;
  // A provider click is a click that leaves the site. A placeholder link
  // (href="#", or a landing-page button that falls back to our own review
  // page) is not one, and would inflate the key event.
  if (!/^https?:$/.test(a.protocol) || a.hostname === window.location.hostname) return;
  const position = d.position ? Number(d.position) : undefined;
  trackProviderClick({
    provider_id: d.providerId || "unknown",
    provider_name: d.providerName || "unknown",
    placement: (d.placement as CtaPlacement) || "untagged",
    position: position !== undefined && Number.isFinite(position) ? position : undefined,
    vertical: d.vertical || undefined,
    page_type: d.pageType as CtaPageType | undefined,
    source_flow: d.sourceFlow as CtaSourceFlow | undefined,
  });
}

export function ProviderClickTracker() {
  useEffect(() => {
    // Capture phase: runs before any handler on the page can stop propagation.
    const onClick = (e: MouseEvent) => report(e.target);
    // Middle-click opens the link in a new tab without a click event.
    const onAuxClick = (e: MouseEvent) => {
      if (e.button === 1) report(e.target);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onAuxClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onAuxClick, true);
    };
  }, []);
  return null;
}
