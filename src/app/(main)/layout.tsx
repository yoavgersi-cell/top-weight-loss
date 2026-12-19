import { DisclosureBar } from "@/components/disclosure-bar";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PriceTicker, type TickerItem, type TickerStrip } from "@/components/price-ticker";
import { getConfig } from "@/lib/config-store";
import { PRICE_INDEX, PRICE_INDEX_LATEST_READ } from "@/lib/price-index";
import { ED_PRICE_INDEX_VERIFIED } from "@/lib/ed-price-index";
import { ED_TRACKER_PATH, edTickerItems } from "@/lib/ed-price-feed";
import { ChatHelper } from "@/components/chat-helper";
import { buildChatMatches } from "@/lib/chatbot";

// Ticker items: each indexed provider's verified starting price, in the
// weight-loss ranking order (providers the ranking doesn't list follow in
// index order). Built here, on the server, from the price index.
async function tickerItems(): Promise<TickerItem[]> {
  const config = await getConfig("weight-loss");
  const byId = new Map(config.providers.map((p) => [p.id, p]));
  const order = config.ranking?.providerOrder ?? [];
  const rank = (id: string) => {
    const i = order.indexOf(id);
    return i < 0 ? order.length : i;
  };
  // Only providers we have a real tracked affiliate link for appear in this
  // strip: it renders directly under the "we may earn a commission" disclosure,
  // so a non-partner (no real link, e.g. Pentides) is excluded rather than
  // shown under that framing. It also keeps a price quoted on a non-monthly
  // basis (Pentides' per-4-week figure) from being printed here with a bare
  // "/mo", which would misstate it as a calendar-month price.
  const hasAffiliateLink = (id: string) => {
    const url = byId.get(id)?.affiliateUrl;
    return !!url && url !== "#";
  };
  return PRICE_INDEX.filter((r) => byId.has(r.providerId) && hasAffiliateLink(r.providerId))
    .map((r, i) => ({ r, i }))
    .sort((a, b) => rank(a.r.providerId) - rank(b.r.providerId) || a.i - b.i)
    .map(({ r }) => {
      const cell = r.semaglutide ?? r.tirzepatide;
      const price = cell ? cell.price : r.plan ? `plans ${r.plan.price}` : "";
      return { id: r.providerId, name: byId.get(r.providerId)!.name, price: `${price}/mo`, href: `/weight-loss/reviews/${r.providerId}` };
    })
    .filter((it) => it.price);
}

// US-region chrome. Wraps every route in the (main) group (the whole existing
// site - URLs are unchanged by the route group). The UK region has its own
// chrome under /uk and never inherits this footer's US weight-loss drug links.
export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const items = await tickerItems();
  const chatMatches = buildChatMatches(await getConfig("weight-loss"));
  const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  // One price strip per vertical with a verified index: weight loss (GLP-1)
  // and, since Nov 11, 2026, ED. Each reads its own index and tracker.
  //
  // Dec 5, 2026: the weight-loss label is "Latest price read <date>", not
  // "Prices verified <date>". GLP-1 providers are read on different days
  // (welludr and embody Dec 4, altRx Dec 3, others back to Nov 3), so no single
  // date is true for every price in the strip. The label gives the newest read
  // of any provider and links to the tracker, where each price carries its own
  // read date. The ED label was not part of this change (no new ED read);
  // each ED row carries its own verifiedAt on the ED tracker.
  const glp1DateLabel = `Latest price read ${fmt(PRICE_INDEX_LATEST_READ)}`;
  const strips: Record<string, TickerStrip> = {
    "/weight-loss": { items, verifiedLabel: glp1DateLabel, trackerHref: "/weight-loss/glp1-price-changes", ariaLabel: "Verified GLP-1 starting prices" },
    "/ed": { items: await edTickerItems(), verifiedLabel: `Prices verified ${fmt(ED_PRICE_INDEX_VERIFIED)}`, trackerHref: ED_TRACKER_PATH, ariaLabel: "Verified ED treatment starting prices" },
  };
  return (
    <>
      <DisclosureBar />
      <Header />
      <PriceTicker strips={strips} />
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatHelper matches={chatMatches} verifiedLabel={`${glp1DateLabel}; each price has its own read date`} />
    </>
  );
}
