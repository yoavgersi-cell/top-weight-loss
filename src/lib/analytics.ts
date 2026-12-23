import { TABOOLA_EVENTS, taboolaEvent } from "@/lib/taboola";
import { VERTICAL_IDS } from "@/lib/config";

/**
 * Analytics helper - fires events to GA4 and mirrors the conversion events
 * to the Taboola (Realize) pixel when it is configured (Meta Pixel removed
 * Oct 2026).
 *
 * Usage:
 *   import { trackEvent, trackOnce } from "@/lib/analytics";
 *   trackEvent("ProviderClick", { provider: "altrx" });
 *   trackOnce("StartMatch");  // fires only once per session
 */

type AnalyticsEvent =
  | "PageView"
  | "Lead"
  | "StartMatch"
  | "CompleteMatch"
  | "ProviderClick"
  | "ViewContent"
  | "QuizStep";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function fireGA(event: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}

// Events mirrored to the Taboola (Realize) pixel as conversion events.
const TABOOLA_MIRROR: Partial<Record<AnalyticsEvent, string>> = {
  ProviderClick: TABOOLA_EVENTS.providerClick,
  CompleteMatch: TABOOLA_EVENTS.completeMatch,
  StartMatch: TABOOLA_EVENTS.startMatch,
};

export function trackEvent(
  event: AnalyticsEvent,
  params?: Record<string, string | number | boolean>
) {
  fireGA(event, params);
  const tb = TABOOLA_MIRROR[event];
  if (tb) taboolaEvent(tb);
}

// ───── Provider (affiliate) CTA clicks ─────
// Every outbound provider link on the site reports through ONE path:
// <ProviderCta> (or an <a> carrying providerCtaAttrs) renders the link, and
// the delegated listener in components/provider-click-tracker.tsx calls
// trackProviderClick() when it is clicked. Nothing else should call gtag for
// a provider click.

/** Where on the page the CTA sits. Add a value here before using a new one. */
export type CtaPlacement =
  | "ranking_card" // ranked provider cards on a listing / comparison page / the hub
  | "top_picks" // the "Our top picks" card block embedded in articles and guides
  | "review_cta" // CTAs in the body of a provider review page
  | "battle_cta" // per-provider CTAs on an X-vs-Y (or three-way) page
  | "battle_verdict" // the verdict / winner box on an X-vs-Y page
  | "sticky_bar" // the fixed bottom bar on review and battle pages
  | "table" // a row or column of a price / comparison table
  | "result_card" // the answer-first result card on an interactive tool (e.g. the GLP-1 cost calculator)
  | "inline" // a CTA inside article or guide body content
  | "sidebar" // sidebar provider list and featured-provider image
  | "carousel" // product carousel cards
  | "quiz_result" // find-your-match results and the landing-page funnel result
  | "chat_helper" // the chat helper's match card
  | "landing_page" // paid-traffic landing page provider buttons
  | "promo_popup" // promo creative overlay
  | "untagged"; // a sponsored link that reached the page without data attributes

export type CtaPageType = "listing" | "review" | "battle" | "quiz_results" | "comparison";
export type CtaSourceFlow =
  | "main_comparison"
  | "provider_review"
  | "battle_page"
  | "matching_flow"
  | "provider_comparison"
  | "cost_calculator"
  | "chat_helper";

/** The GA4 event to mark as a key event. snake_case; the Taboola pixel already uses the same name. */
export const PROVIDER_CLICK_EVENT = "provider_click";

// Root-level pages that belong to the hub, not to a vertical. Any other bare
// path is weight-loss content served without the /weight-loss prefix (the
// same rule the price ticker uses).
const HUB_ROOTS = new Set(["hub", "reviewers", "medical-review-policy", "contribute", "contributors"]);

/** The vertical a public path belongs to: a vertical id, "uk" or "hub". */
export function verticalFromPath(pathname: string): string {
  const first = pathname.split("/").filter(Boolean)[0];
  if (!first || HUB_ROOTS.has(first)) return "hub";
  if (first === "uk") return "uk";
  return VERTICAL_IDS.includes(first) ? first : "weight-loss";
}

const defined = (o: Record<string, string | number | undefined>) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== "")) as Record<string, string | number>;

/**
 * Track a provider CTA click. Fire-and-forget - never blocks the redirect.
 *
 * One click sends two GA4 events:
 *   provider_click - provider_id, provider_name, placement, position,
 *                    vertical, page_path, page_type, source_flow
 *   ProviderClick  - the original parameters, unchanged (provider_name,
 *                    provider_slug, provider_position, page_type, source_flow,
 *                    page_path), plus placement and vertical
 * and one Taboola conversion (mirrored from ProviderClick, as before).
 *
 * No personal data: every value is a provider id or name, a fixed label, or
 * the page path without its query string. The link URL is never sent
 * (affiliate URLs can carry click ids).
 */
export function trackProviderClick(params: {
  provider_id: string;
  provider_name: string;
  placement: CtaPlacement;
  position?: number;
  /** Defaults to the vertical the current path belongs to. */
  vertical?: string;
  page_type?: CtaPageType;
  source_flow?: CtaSourceFlow;
}) {
  if (typeof window === "undefined") return;
  const page_path = window.location.pathname;
  const vertical = params.vertical || verticalFromPath(page_path);

  // fireGA rather than trackEvent: GA4 only, so Taboola counts the click once (below).
  fireGA(
    PROVIDER_CLICK_EVENT,
    defined({
      provider_id: params.provider_id,
      provider_name: params.provider_name,
      placement: params.placement,
      position: params.position,
      vertical,
      page_path,
      page_type: params.page_type,
      source_flow: params.source_flow,
    }),
  );
  trackEvent(
    "ProviderClick",
    defined({
      provider_name: params.provider_name,
      provider_slug: params.provider_id,
      provider_position: params.position,
      page_type: params.page_type,
      source_flow: params.source_flow,
      page_path,
      placement: params.placement,
      vertical,
    }),
  );
}

// ───── /contribute pitch-builder funnel (brief §15) ─────
// The contributor recruitment funnel: track selection, builder start/complete,
// and the two send actions. GA4-only (no Taboola mirror - these are not
// provider conversions).
//
// NO PII. The pitch builder collects a name, role, org, credentials and
// free-text topic, and NONE of it is ever sent here: the only metadata is the
// fixed track/category SELECT labels (a closed enum from contribute-content),
// never the free-text fields, the email, or anything a person typed. The pitch
// itself only ever leaves the device when the person sends the email.
export type ContributeEvent =
  | "contribute_track_select" // a contribution-track option was chosen
  | "contribute_pitch_start" // first interaction with the builder (once)
  | "contribute_pitch_complete" // the key fields are filled (once)
  | "contribute_email_draft_open" // "Open email draft" clicked
  | "contribute_copy_pitch"; // "Copy pitch" clicked

// GA4 shows 0 conversions configured: the operator marks these as Key Events in
// the GA4 admin UI (Admin → Events → mark as key event). Listed here so the set
// is in one place.
export const CONTRIBUTE_KEY_EVENTS: ContributeEvent[] = [
  "contribute_pitch_complete",
  "contribute_email_draft_open",
  "contribute_copy_pitch",
];

/** Fire a contribute funnel event. Non-identifying metadata only (enum labels). */
export function trackContribute(
  event: ContributeEvent,
  meta?: { track?: string; category?: string },
) {
  if (typeof window === "undefined") return;
  fireGA(event, meta ? defined({ track: meta.track, category: meta.category }) : undefined);
}

/**
 * Fire an event only once per browser session.
 * Prevents duplicates on refresh or re-render.
 */
export function trackOnce(
  event: AnalyticsEvent,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  const key = `_evt_sent_${event}`;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, "1");
  trackEvent(event, params);
}
