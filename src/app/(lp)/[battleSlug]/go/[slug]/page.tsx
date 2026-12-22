import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { getConfig } from "@/lib/config-store";
import { DEFAULT_VERTICAL, AFFILIATE_PROVIDER_IDS } from "@/lib/config";
import { PRICE_INDEX, PRICE_INDEX_VERIFIED } from "@/lib/price-index";
import { PRODUCT_CATALOG } from "@/lib/product-catalog";
import { HubLogo } from "@/components/hub-logo";
import { NativeFunnel, type FunnelProvider } from "@/components/native-funnel";

// ───── Paid-traffic landing page: /weight-loss/go/glp1 ─────
// Built for native (Taboola) visitors, who arrive cold, on a phone, from a
// headline - not from a search. The page has no site navigation, continues
// the ad's promise in its headline, qualifies the visitor with five taps and
// shows one provider. Three providers are offered (operator decision, Dec 22,
// 2026): welludr, Eden and embody - each wins for the visitors it genuinely
// fits (welludr the lowest verified price, Eden support, embody a flat rate).
// It is noindex and absent from the sitemap, so it never competes with the
// search pages. Every figure is a verified record.

export const revalidate = 3600;

export const generateStaticParams = () => [];

const PAGES: Record<string, { h1: string; sub: string }> = {
  glp1: {
    h1: "Doctor-prescribed GLP-1 weight loss online, from $49 a month, without insurance",
    sub: "Compounded semaglutide and tirzepatide from licensed US telehealth providers, at flat cash prices verified on their own sites. Five quick taps and we show you the provider that fits.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ battleSlug: string; slug: string }> }): Promise<Metadata> {
  const { battleSlug, slug } = await params;
  const page = PAGES[slug];
  if (battleSlug !== DEFAULT_VERTICAL || !page) return {};
  return {
    title: { absolute: `${page.h1} - Treatments Hub` },
    description: page.sub,
    robots: { index: false, follow: true },
  };
}

const verifiedOn = new Date(PRICE_INDEX_VERIFIED).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function GoPage({ params }: { params: Promise<{ battleSlug: string; slug: string }> }) {
  const { battleSlug, slug } = await params;
  const page = PAGES[slug];
  if (battleSlug !== DEFAULT_VERTICAL || !page) return notFound();

  const config = await getConfig(DEFAULT_VERTICAL);
  const provider = (id: string) => config.providers.find((x) => x.id === id);
  // The partner link comes from the config merge (code seed, then the CMS
  // blob). Never ship a dead button: a placeholder falls back to the
  // provider's review page, which carries its own live link.
  const link = (id: string) => {
    const u = provider(id)?.affiliateUrl;
    return u && u !== "#" ? u : `/${DEFAULT_VERTICAL}/reviews/${id}`;
  };
  // The quiet secondary link on the result goes to the provider's full review,
  // which carries its FDA record (welludr's and Eden's warning letters) - the
  // result card itself stays clean.
  const reviewLink = (id: string) => `/${DEFAULT_VERTICAL}/reviews/${id}`;
  const catalog = (id: string, medication: "semaglutide" | "tirzepatide") => {
    const c = PRODUCT_CATALOG.find((x) => x.providerId === id && x.medication === medication && !/^brand-name/i.test(x.name));
    return c ? { price: c.price, note: c.priceNote } : null;
  };

  // welludr and embody: their verified price-index rows. Eden: its catalog
  // prices (flat every month, every dose) and the facts its review verified;
  // Eden publishes no shipping window, so none is claimed. welludr's prices are
  // promotional (the index note carries that), the lowest in our index.
  const welludrRow = PRICE_INDEX.find((r) => r.providerId === "wellmedr");
  const embodyRow = PRICE_INDEX.find((r) => r.providerId === "embody");
  const welludrP = provider("wellmedr");
  const embodyP = provider("embody");
  const edenP = provider("eden");
  const providers: FunnelProvider[] = [];
  if (welludrP && welludrRow) {
    providers.push({
      id: "wellmedr",
      name: welludrP.name,
      logo: welludrP.logo,
      affiliateUrl: link("wellmedr"),
      reviewUrl: reviewLink("wellmedr"),
      edge: "The lowest monthly price in our verified index, the same at every dose",
      semaglutide: welludrRow.semaglutide,
      tirzepatide: welludrRow.tirzepatide,
      facts: [
        welludrRow.shipping,
        "Same price at every dose, shipped every 4 weeks; cancel or change anytime (welludr's get-started page, read Dec 6, 2026)",
        "Every plan includes a licensed provider review, ongoing medical oversight and a Medical Weight-Care Coach; backed by a weight-loss warranty",
      ],
    });
  }
  if (embodyP && embodyRow) {
    providers.push({
      id: "embody",
      name: embodyP.name,
      logo: embodyP.logo,
      affiliateUrl: link("embody"),
      reviewUrl: reviewLink("embody"),
      edge: embodyRow.edge,
      semaglutide: embodyRow.semaglutide,
      tirzepatide: embodyRow.tirzepatide,
      facts: [
        embodyRow.shipping,
        "Flat monthly rate; embody says you can pause or adjust at any time; partial refund if you are not approved (unused portion less services rendered)",
        "Licensed US clinician reviews your intake, usually within 24 hours; no insurance required",
      ],
      // Nov 16, 2026: third-party review data removed sitewide; the funnel's
      // trust line stays off.
    });
  }
  if (edenP) {
    providers.push({
      id: "eden",
      name: edenP.name,
      logo: edenP.logo,
      affiliateUrl: link("eden"),
      reviewUrl: reviewLink("eden"),
      edge: "One flat price every month and at every dose, with 24/7 human support",
      semaglutide: catalog("eden", "semaglutide"),
      tirzepatide: catalog("eden", "tirzepatide"),
      facts: [
        "Doctor-guided clinical care with 24/7 human support included",
        "No membership, no annual or long-term plan",
        "Free 3-minute online assessment; no insurance needed",
      ],
    });
  }

  const welludr = providers.find((p) => p.id === "wellmedr");
  const embody = providers.find((p) => p.id === "embody");
  const eden = providers.find((p) => p.id === "eden");

  // The loading screen shows the real verified weight-loss partners we work
  // with - every provider in this vertical's ranking that is an actual
  // affiliate (AFFILIATE_PROVIDER_IDS) and has a logo asset. Nothing invented;
  // name + logo only, in ranking order. The match logic (welludr/Eden/embody)
  // routes to one of three - these logos are presentation for the "comparing
  // partners" beat.
  const matchPartners = config.ranking.providerOrder
    .map((id) => config.providers.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p && AFFILIATE_PROVIDER_IDS.includes(p.id) && !!p.logo)
    .map((p) => ({ name: p.name, logo: p.logo }));

  return (
    <div className="bg-white text-[#191919]">
      {/* Top bar: logo + the disclosure line the site carries everywhere */}
      <div className="border-b border-gray-200">
        <div className="mx-auto flex max-w-[640px] items-center justify-between px-4 py-2.5">
          <Link href={`/${DEFAULT_VERTICAL}`} aria-label="Treatments Hub">
            <HubLogo vertical={DEFAULT_VERTICAL} />
          </Link>
          <span className="hidden text-[11px] text-gray-400 sm:inline">Independent comparison · verified prices</span>
        </div>
        <p className="bg-[#f0f4f8] px-4 py-1.5 text-center text-[12px] leading-tight text-gray-600">
          Some providers featured here may compensate us. This never changes the prices shown or which provider we match you with.{" "}
          <Link href={`/${DEFAULT_VERTICAL}/disclaimer`} className="font-bold underline underline-offset-2">Advertising disclosure</Link>
        </p>
      </div>

      {/* Headline: continues the ad */}
      <header className="mx-auto max-w-[640px] px-4 pt-6 pb-5 sm:pt-9">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11.5px] font-bold text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
          Prices verified {verifiedOn}
        </p>
        <h1 className="mt-3 text-[26px] font-extrabold leading-[1.15] tracking-[-0.01em] sm:text-[34px]">{page.h1}</h1>
        <p className="mt-3 text-[15px] leading-[1.5] text-gray-600 sm:text-[16px]">{page.sub}</p>
      </header>

      <NativeFunnel providers={providers} verifiedOn={verifiedOn} partners={matchPartners} />

      {/* The three providers at a glance - verified records, nothing else */}
      <section className="mx-auto max-w-[640px] px-4 pt-10">
        <h2 className="text-[20px] font-bold sm:text-[22px]">The verified prices behind the match</h2>
        <p className="mt-1 text-[13.5px] text-gray-500">Monthly cash price for compounded semaglutide and tirzepatide. Each provider publishes one price at every dose: welludr the lowest in our index (a promotional rate), embody a flat monthly rate, Eden month to month with no long-term plan.</p>
        <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-[13.5px]">
            <thead className="bg-gray-50 text-left text-[11.5px] font-bold uppercase tracking-wider text-gray-500">
              <tr><th className="px-3 py-2">Provider</th><th className="px-3 py-2">Semaglutide</th><th className="px-3 py-2">Tirzepatide</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {providers.map((p) => (
                <tr key={p.id}>
                  <td className="px-3 py-2.5 font-bold">{p.name}</td>
                  <td className="px-3 py-2.5"><strong>{p.semaglutide?.price}</strong><span className="block text-[11.5px] text-gray-500">{p.semaglutide?.note}</span></td>
                  <td className="px-3 py-2.5"><strong>{p.tirzepatide?.price}</strong><span className="block text-[11.5px] text-gray-500">{p.tirzepatide?.note}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Advertorial points - each one a fact already published on the site */}
      <section className="mx-auto max-w-[640px] px-4 pt-10">
        <h2 className="text-[20px] font-bold sm:text-[22px]">Four things to check before you order</h2>
        <ol className="mt-4 space-y-4">
          <li className="rounded-xl border border-gray-200 p-4">
            <p className="text-[15px] font-bold">1. Compounded is not FDA-approved - know what you are buying</p>
            <p className="mt-1 text-[14px] leading-relaxed text-gray-600">
              The prices above are for compounded semaglutide and tirzepatide: the same active ingredients as Ozempic, Wegovy, Mounjaro and Zepbound, prepared by a US state-licensed pharmacy on a clinician&rsquo;s prescription. Compounded products are not individually FDA-approved. Brand-name pens are the FDA-approved versions and are priced separately.
            </p>
          </li>
          <li className="rounded-xl border border-gray-200 p-4">
            <p className="text-[15px] font-bold">2. Check the price you will still pay in month four</p>
            <p className="mt-1 text-[14px] leading-relaxed text-gray-600">
              {welludr && <>welludr&rsquo;s {welludr.semaglutide?.price} semaglutide and {welludr.tirzepatide?.price} tirzepatide are promotional rates, the lowest in our index, the same at every dose.</>}{" "}
              {embody && <>embody&rsquo;s {embody.semaglutide?.price} semaglutide and {embody.tirzepatide?.price} tirzepatide are its current rates, billed at a flat monthly rate.</>}{" "}
              {eden && <>Eden&rsquo;s {eden.semaglutide?.price} and {eden.tirzepatide?.price} are flat: its pricing table shows the same figure in month one, month two and every month after.</>}{" "}
              Each publishes one price per medication at every dose, so the number you see does not climb as your dose does.
            </p>
          </li>
          <li className="rounded-xl border border-gray-200 p-4">
            <p className="text-[15px] font-bold">3. Read the commitment and refund terms before you pay</p>
            <p className="mt-1 text-[14px] leading-relaxed text-gray-600">
              welludr ships every 4 weeks and says you can cancel or change anytime; embody lists a flat monthly rate and says you can pause or adjust at any time; Eden is month to month with no membership and no annual or long-term plan. embody refunds the unused portion, less services rendered, if a clinician does not approve you. Read each provider&rsquo;s cancellation terms at checkout; they are short.
            </p>
          </li>
          <li className="rounded-xl border border-gray-200 p-4">
            <p className="text-[15px] font-bold">4. Know what each one is best at</p>
            <p className="mt-1 text-[14px] leading-relaxed text-gray-600">
              {welludr && <>welludr has the lowest price in our index (a promotional rate), with a Medical Weight-Care Coach on every plan and a weight-loss warranty; standard delivery runs 3-5 business days.</>}{" "}
              {embody && <>embody offers free expedited cold-chain delivery (no timeline guaranteed), with a LegitScript certification.</>}{" "}
              {eden && <>Eden costs more a month but includes doctor-guided care with 24/7 human support. Confirm Eden&rsquo;s shipping time at checkout; it does not publish one.</>}
            </p>
          </li>
        </ol>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[640px] px-4 pt-10">
        <h2 className="text-[20px] font-bold sm:text-[22px]">Quick answers</h2>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="text-[15px] font-bold">Do I need insurance?</dt>
            <dd className="mt-1 text-[14px] leading-relaxed text-gray-600">No. All three providers sell compounded GLP-1 treatment at the cash prices shown and state that no insurance is required.</dd>
          </div>
          <div>
            <dt className="text-[15px] font-bold">Does the price go up as my dose increases?</dt>
            <dd className="mt-1 text-[14px] leading-relaxed text-gray-600">No. welludr, embody and Eden each publish one price per medication that stays the same at every dose. welludr&rsquo;s are the lowest in our index but are a promotional rate; embody&rsquo;s are a flat monthly rate; Eden&rsquo;s are flat with no promotional period.</dd>
          </div>
          <div>
            <dt className="text-[15px] font-bold">How does it work?</dt>
            <dd className="mt-1 text-[14px] leading-relaxed text-gray-600">You complete an online health intake, a licensed US clinician reviews it and decides whether a GLP-1 is appropriate for you, and if so the medication ships from a state-licensed pharmacy to your door. No clinic visit.</dd>
          </div>
          <div>
            <dt className="text-[15px] font-bold">How fast will it arrive?</dt>
            <dd className="mt-1 text-[14px] leading-relaxed text-gray-600">welludr says standard delivery runs 3-5 business days (welludr&rsquo;s site, read Nov 20, 2026). embody offers free expedited cold-chain delivery after the clinician review, which is usually within 24 hours; its Terms do not guarantee a delivery timeline. Eden does not publish a shipping window; confirm it at checkout.</dd>
          </div>
        </dl>
      </section>

      <footer className="mx-auto max-w-[640px] px-4 pb-12 pt-10">
        <p className="text-[12px] leading-relaxed text-gray-400">
          Compounded medications are not FDA-approved. This page is for information only and is not medical advice - whether a GLP-1 is right for you is a decision for you and a licensed clinician. We may earn a commission from links on this page; it never affects the prices shown. Prices verified on each provider&rsquo;s site as of {verifiedOn}.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-gray-500">
          <Link href={`/${DEFAULT_VERTICAL}`} className="underline underline-offset-2">Compare all providers</Link>
          <Link href={`/${DEFAULT_VERTICAL}/disclaimer`} className="underline underline-offset-2">Disclaimer</Link>
          <Link href={`/${DEFAULT_VERTICAL}/privacy`} className="underline underline-offset-2">Privacy</Link>
          <Link href={`/${DEFAULT_VERTICAL}/terms`} className="underline underline-offset-2">Terms</Link>
        </p>
      </footer>
    </div>
  );
}
