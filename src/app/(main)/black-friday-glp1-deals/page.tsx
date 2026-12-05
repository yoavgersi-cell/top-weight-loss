import type { Metadata } from "next";
import Link from "next/link";
import { Archive, BadgePercent, History, ShieldCheck, Tag } from "lucide-react";
import { DEFAULT_OG_IMAGE } from "@/lib/og";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LastUpdated } from "@/components/last-updated";
import { GuideCluster } from "@/components/guide-cluster";
import { MedicalReviewBar } from "@/components/medical-review-bar";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { TrustDisclosure } from "@/components/medical-sources";
import { DealChecker, type CheckerRow } from "@/components/tools/deal-checker";
import { getConfig } from "@/lib/config-store";
import { VERTICALS } from "@/lib/config";
import { medicalWebPageFields } from "@/lib/medical-schema";
import { PRICE_INDEX, PRICE_INDEX_VERIFIED } from "@/lib/price-index";
import { HOLIDAY_OFFERS, HOLIDAY_SEASON, latestCheck, latestVerified, type HolidayOffer, type HolidayVertical } from "@/lib/holiday-offers";

export const revalidate = 3600;

// ───── Black Friday & Cyber Monday GLP-1 deals: the 2026 archive ─────
// One evergreen URL, reused every season. Archived on HOLIDAY_SEASON.archivedOn
// (December 5, 2026): the sale period is over, so the page is now a dated
// record of what each offer was, not a list of live offers.
//  - Every offer is labelled a past offer, with the date we read it.
//  - An offer is called ended (or "no longer advertised") only where the
//    registry records evidence we observed (HolidayOffer.ended). A provider's
//    own stated end date that we never re-read (Medvi, December 1) is shown as
//    the provider's stated end, not as "Ended". The others say when we last
//    verified them and that we have not confirmed them since; the page claims
//    neither that they ended nor that they continue.
//  - No countdown, no promo CTA, no Offer structured data: an expired
//    promotion is not an offer a search engine should show.
//  - Prices shown as listed now come from the price index only; sale prices
//    appear only as dated history from the holiday-offers registry.
// The in-season version (countdown, live status chips, Offer schema) is in git
// history before this change, for the 2027 season.

const SLUG = "black-friday-glp1-deals";
const PATH = `/weight-loss/${SLUG}`;
const CANONICAL = `https://www.treatmentshub.com${PATH}`;
const PUBLISHED = "2026-10-28";
const YEAR = HOLIDAY_SEASON.year;
const NEXT_YEAR = YEAR + 1;

const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const shortDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const monthDay = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });

const ARCHIVED = HOLIDAY_SEASON.archivedOn;
const OFFER_COUNT = HOLIDAY_OFFERS.length;
const PROVIDER_COUNT = new Set(HOLIDAY_OFFERS.map((o) => `${o.vertical}:${o.providerId}`)).size;
const READ_DATES = HOLIDAY_OFFERS.map((o) => o.verifiedOn).sort();
const FIRST_READ = READ_DATES[0];
const LAST_READ = READ_DATES[READ_DATES.length - 1];
const ENDED_COUNT = HOLIDAY_OFFERS.filter((o) => o.ended).length;

const META_TITLE = `Black Friday GLP-1 Deals ${YEAR} (Ended): What the Offers Were`;
const META_DESCRIPTION = `The ${YEAR} Black Friday and Cyber Monday GLP-1 sale period has ended. This is the dated record of the ${OFFER_COUNT} offers we verified. The page returns for ${NEXT_YEAR}.`;
const H1 = `Black Friday & Cyber Monday GLP-1 Deals ${YEAR}: The Record of What Was Offered`;

const FAQS: { question: string; answer: string }[] = [
  {
    question: `What were the Black Friday GLP-1 deals in ${YEAR}?`,
    answer: `We verified ${OFFER_COUNT} offers from ${PROVIDER_COUNT} online GLP-1 providers on their own sites between ${longDate(FIRST_READ)} and ${longDate(LAST_READ)}. Most were sale or starting prices on GLP-1 programs, chiefly compounded semaglutide and tirzepatide, which are not FDA-approved; one was a 15% code and one was a first-month discount. Each is recorded on this page with the date we read it. The sale period has ended and none of them is presented as available now.`,
  },
  {
    question: `Are the ${YEAR} Black Friday GLP-1 deals still available?`,
    answer: `Do not assume so. This page was archived on ${longDate(ARCHIVED)}. We have dated evidence that ${ENDED_COUNT} of the ${OFFER_COUNT} offers ended or were no longer advertised, and the evidence is stated on each card. One more had an end date stated by the provider that we did not re-read. For the rest, the card gives the last date we verified the offer, and we have not confirmed it since, so we do not say that it ended or that it continues. Current listed prices are on our cheapest GLP-1 page and our GLP-1 price tracker.`,
  },
  {
    question: `When were Black Friday and Cyber Monday ${YEAR}?`,
    answer: `Black Friday was Friday, ${longDate(HOLIDAY_SEASON.blackFriday)}, and Cyber Monday was Monday, ${longDate(HOLIDAY_SEASON.cyberMonday)}. The first holiday-labelled offer we verified was read on ${longDate(FIRST_READ)}, a month before Black Friday.`,
  },
  {
    question: "How do I know a holiday GLP-1 deal is real?",
    answer: "Compare the advertised price with the provider's published regular price, not with a competitor's price or a brand-name drug. Check whether it applies after month one, at every dose, and without a prepaid plan, and whether the consultation and shipping are included. Our deal checker does the arithmetic against the verified price index, and the checklist on this page covers the common catches.",
  },
  {
    question: "Are compounded GLP-1 medications sold at a sale price FDA-approved?",
    answer: "No. Compounded semaglutide and tirzepatide are prepared by licensed compounding pharmacies under a prescription and are not FDA-approved products; the FDA does not review them for safety or effectiveness before sale. A discount does not change that, and the same prescribing, pharmacy and licensing checks apply at any price.",
  },
  {
    question: `Will this page list Black Friday GLP-1 deals in ${NEXT_YEAR}?`,
    answer: `Yes. The page stays at this address and returns for the ${NEXT_YEAR} season. We have not verified any ${NEXT_YEAR} offer, price or date from any provider, so none is listed. As in ${YEAR}, an offer will be added only after we read it on the provider's own site, with the date.`,
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: META_TITLE,
    description: META_DESCRIPTION,
    alternates: { canonical: CANONICAL },
    openGraph: { images: [DEFAULT_OG_IMAGE], title: META_TITLE, description: META_DESCRIPTION, url: CANONICAL, type: "article" },
  };
}

export default async function BlackFridayDealsPage() {
  const updated = latestVerified();
  const wl = await getConfig("weight-loss");
  const providerById = new Map(wl.providers.map((p) => [p.id, p]));
  const reviewSlugByProvider = new Map((wl.reviews ?? []).map((r) => [r.providerId, r.slug]));
  const reviewHref = (id: string) => (reviewSlugByProvider.get(id) ? `/weight-loss/reviews/${reviewSlugByProvider.get(id)}` : "/weight-loss/reviews");
  const nameOf = (id: string) => providerById.get(id)?.name ?? id;

  // Other verticals' providers, for offers filed under them.
  const verticalConfigs = new Map<HolidayVertical, Awaited<ReturnType<typeof getConfig>>>();
  verticalConfigs.set("weight-loss", wl);
  for (const v of new Set(HOLIDAY_OFFERS.map((o) => o.vertical))) if (!verticalConfigs.has(v)) verticalConfigs.set(v, await getConfig(v));
  const providerIn = (v: HolidayVertical, id: string) => verticalConfigs.get(v)?.providers.find((p) => p.id === id);
  const verticalLabel = (v: HolidayVertical) => VERTICALS.find((x) => x.id === v)?.name ?? v;

  const checkerRows: CheckerRow[] = PRICE_INDEX.map((r) => ({ providerId: r.providerId, name: nameOf(r.providerId), reviewHref: reviewHref(r.providerId), semaglutide: r.semaglutide, tirzepatide: r.tirzepatide }));
  const indexVerified = longDate(PRICE_INDEX_VERIFIED);
  const byVertical = [...new Set<HolidayVertical>(["weight-loss", ...HOLIDAY_OFFERS.map((o) => o.vertical)])].map((v) => ({ v, offers: HOLIDAY_OFFERS.filter((o) => o.vertical === v) }));

  // The dated sale prices for the opening answer: each provider's most
  // recently read offer that stated a monthly price for both medications,
  // lowest semaglutide price first. Figures come from the registry only.
  // "Starting at" offers (Medvi's GLP-1 / GLP-1 + GIP figures) are left out:
  // they are not a per-drug monthly price, and their card says what they were.
  const seenPriced = new Set<string>();
  const pricedHistory = HOLIDAY_OFFERS.filter((o) => o.vertical === "weight-loss" && o.offerMonthly?.semaglutide && o.offerMonthly?.tirzepatide && !/starting at/i.test(o.headline))
    .filter((o) => (seenPriced.has(o.providerId) ? false : (seenPriced.add(o.providerId), true)))
    .sort((a, b) => a.offerMonthly!.semaglutide! - b.offerMonthly!.semaglutide!);
  const pricedReadDates = [...new Set(pricedHistory.map((o) => o.verifiedOn))];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    image: ["https://www.treatmentshub.com/og-default.png"],
    headline: H1,
    description: META_DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: updated,
    author: { "@type": "Organization", name: "Treatments Hub Team", url: "https://www.treatmentshub.com" },
    publisher: { "@type": "Organization", name: "Treatments Hub", url: "https://www.treatmentshub.com", logo: { "@type": "ImageObject", url: "https://www.treatmentshub.com/treatmentshub.png" } },
    mainEntityOfPage: medicalWebPageFields("weight-loss", CANONICAL, PATH),
  };
  // No Offer nodes: every promotion on this page is a past offer.
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.treatmentshub.com/weight-loss" },
      { "@type": "ListItem", position: 2, name: `Black Friday GLP-1 Deals ${YEAR} (Ended)`, item: CANONICAL },
    ],
  };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) };

  const ext = "font-semibold text-[#0C4B75] hover:underline";
  const cell = "px-3 py-2.5 align-top text-[13.5px] [font-variant-numeric:tabular-nums]";
  const th = "px-3 py-2.5 text-left text-[11.5px] font-bold uppercase tracking-wide text-gray-500";
  const chip = "inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-bold";

  const endedChip = (e: NonNullable<HolidayOffer["ended"]>) => (e.label ? `${e.label} (${shortDate(e.on)})` : `Ended (as of ${shortDate(e.on)})`);

  const OfferCard = ({ o }: { o: HolidayOffer }) => {
    const p = providerIn(o.vertical, o.providerId);
    const name = p?.name ?? o.providerId;
    return (
      <li className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wide text-gray-500">{name} · past offer, read {longDate(o.verifiedOn)}</p>
            <h3 className="mt-0.5 text-[18px] font-bold text-[#191919]">{o.headline}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className={`${chip} bg-gray-200 text-gray-700`}>Past offer</span>
            {o.ended ? (
              <span className={`${chip} bg-gray-800 text-white`}>{endedChip(o.ended)}</span>
            ) : o.endsOn ? (
              <span className={`${chip} bg-amber-100 text-amber-800`}>Provider&rsquo;s stated end: {shortDate(o.endsOn)}</span>
            ) : (
              <span className={`${chip} bg-amber-100 text-amber-800`}>Not confirmed since {shortDate(o.reread?.on ?? o.verifiedOn)}</span>
            )}
          </div>
        </div>
        <p className="mt-3 rounded-lg bg-gray-50 px-3 py-2 text-[14px] leading-relaxed text-gray-700">
          {o.ended ? (
            <>
              <strong className="text-[#191919]">{o.ended.label ?? "Ended"}:</strong> {o.ended.evidence}.
            </>
          ) : o.endsOn ? (
            <>
              <strong className="text-[#191919]">Last verified {longDate(o.reread?.on ?? o.verifiedOn)}.</strong> {name}&rsquo;s banner said the offer ends {monthDay(o.endsOn)}; we have not re-read {name}&rsquo;s site since. Treat it as history, not as a price you can get.
            </>
          ) : (
            <>
              <strong className="text-[#191919]">Last verified {longDate(o.reread?.on ?? o.verifiedOn)}.</strong>{o.reread ? ` On that date ${o.reread.found}.` : ""} We have not confirmed this offer since that date, so we do not know whether it ended or still runs. Treat it as history, not as a price you can get.
            </>
          )}
        </p>
        <p className="mt-3 text-[16px] leading-relaxed sm:text-[14.5px] text-gray-700">{o.detail}</p>
        <dl className="mt-3 grid gap-x-6 gap-y-1 text-[13px] text-gray-500 sm:grid-cols-2">
          <div><dt className="inline font-semibold text-gray-700">Window the provider stated: </dt><dd className="inline">{o.startsOn && o.endsOn ? `${shortDate(o.startsOn)} to ${shortDate(o.endsOn)}` : o.endsOn ? `end date ${shortDate(o.endsOn)} (start not stated)` : o.startsOn ? `from ${shortDate(o.startsOn)} (end not stated)` : "none published"}</dd></div>
          <div><dt className="inline font-semibold text-gray-700">Read on: </dt><dd className="inline">{longDate(o.verifiedOn)}, {o.source}</dd></div>
        </dl>
        <p className="mt-4 text-[14px]">
          <Link href={o.vertical === "weight-loss" ? reviewHref(o.providerId) : `/${o.vertical}/reviews/${o.providerId}`} className={ext}>Read our {name} review</Link>
        </p>
      </li>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs items={[{ label: "Home", href: "/weight-loss" }, { label: `Black Friday GLP-1 Deals ${YEAR} (Ended)` }]} />
          <div role="note" aria-label="Archive notice" className="mb-6 flex max-w-[860px] items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4">
            <Archive className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" strokeWidth={2} />
            <p className="text-[15px] leading-relaxed text-[#191919]">
              <strong>The {YEAR} Black Friday and Cyber Monday period has ended.</strong> This page was archived on {longDate(ARCHIVED)} and is a record of past offers. Nothing here is a current offer. For current verified prices, see{" "}
              <Link href="/weight-loss/cheapest-glp1" className={ext}>the cheapest GLP-1 page</Link> and the{" "}
              <Link href="/weight-loss/glp1-price-changes" className={ext}>GLP-1 price tracker</Link>.
            </p>
          </div>
          <h1 className="max-w-[860px] text-[27px] font-extrabold leading-[1.15] text-[#191919] sm:text-[36px]">{H1}</h1>
          <p className="mt-3 max-w-[760px] text-[16px] leading-relaxed text-gray-500">
            What the online GLP-1 providers we review offered around Black Friday and Cyber Monday {YEAR}, each offer as we read it on the
            provider&rsquo;s own site, with the date. Kept as history. Nothing on this page is a price we estimated.
          </p>
          <LastUpdated date={updated} className="mt-4" />
          <MedicalReviewBar path={PATH} className="mt-4 max-w-[760px]" />
          <TrustDisclosure disclaimerHref="/weight-loss/disclaimer" />
        </div>
      </div>

      <div className="mx-auto max-w-[1100px] px-4 py-10 text-[16px] leading-[1.75] text-gray-800 sm:px-6">
        <div className="qa mb-10 flex items-start gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" strokeWidth={2} />
          <div className="text-[16px] leading-[1.75] sm:text-[15px] text-gray-600">
            <h2 className="mb-2 text-[18px] font-bold text-[#191919]">The short answer</h2>
            <p>
              The {YEAR} Black Friday GLP-1 deals were mostly sale prices on compounded semaglutide and tirzepatide:{" "}
              {pricedHistory.map((o, i) => (
                <span key={o.providerId}>
                  {i > 0 && (i === pricedHistory.length - 1 ? " and " : ", ")}
                  <strong className="text-[#191919]">{providerIn(o.vertical, o.providerId)?.name ?? o.providerId} ${o.offerMonthly!.semaglutide} and ${o.offerMonthly!.tirzepatide} a month</strong>
                </span>
              ))}
              , as read on {pricedReadDates.map((d) => longDate(d)).join(" and ")}. We verified {OFFER_COUNT} offers from {PROVIDER_COUNT} providers in all. Black Friday was {monthDay(HOLIDAY_SEASON.blackFriday)} and Cyber Monday {monthDay(HOLIDAY_SEASON.cyberMonday)}; the period has ended. Compounded GLP-1 medicines are not FDA-approved.
            </p>
          </div>
        </div>

        <section className="mb-12" aria-labelledby="offers-heading">
          <div className="mb-2 flex items-center gap-2">
            <Tag className="h-6 w-6 shrink-0 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="offers-heading" className="text-[22px] font-bold text-[#191919]">The {YEAR} offers as we verified them ({OFFER_COUNT} past offers)</h2>
          </div>
          <p className="mb-5 max-w-[860px] text-[15px] text-gray-600">
            Each card is a past offer with the date we read it. Where we have dated evidence that an offer ended or was no longer advertised, the card says what the evidence is. Where we do not, the card says when we last verified the offer and that we have not confirmed it since; a provider's own stated end date is shown as stated, not as confirmed. Where an offer covers compounded semaglutide or tirzepatide, those medicines are not FDA-approved.
          </p>
          <div className="mb-8 space-y-8">
            {byVertical.filter((g) => g.offers.length > 0).map((g) => (
              <div key={g.v}>
                <h3 className="mb-3 text-[17px] font-bold text-[#191919]">{verticalLabel(g.v)}</h3>
                <ul className="grid gap-4">
                  {g.offers.map((o) => (
                    <OfferCard key={`${o.vertical}-${o.providerId}-${o.headline}`} o={o} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12" aria-labelledby="now-heading">
          <div className="mb-2 flex items-center gap-2">
            <History className="h-6 w-6 shrink-0 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="now-heading" className="text-[22px] font-bold text-[#191919]">What our price index lists, next to each provider&rsquo;s {YEAR} holiday record</h2>
          </div>
          <p className="mb-4 max-w-[860px] text-[15px] text-gray-600">
            The price columns come from our verified price index (last full pass {indexVerified}); where a note gives a read date, that is the date the price was read; prices without one were last read in the index pass. Several were last read during the sale period and are sale prices by the provider&rsquo;s own label, so they may have changed. The{" "}
            <Link href="/weight-loss/glp1-price-changes" className={ext}>price tracker</Link> logs every change we verify, and{" "}
            <Link href="/weight-loss/cheapest-glp1" className={ext}>cheapest GLP-1 online</Link> ranks the listed prices. Compounded medicines are not FDA-approved.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-[760px] border-collapse">
              <thead>
                <tr className="border-b border-gray-200 bg-[#F7F8FA]">
                  <th className={th}>Provider</th>
                  <th className={th}>Semaglutide, price index</th>
                  <th className={th}>Tirzepatide, price index</th>
                  <th className={th}>{YEAR} holiday record</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {PRICE_INDEX.map((r) => {
                  const offers = HOLIDAY_OFFERS.filter((o) => o.vertical === "weight-loss" && o.providerId === r.providerId);
                  const check = latestCheck(r.providerId);
                  return (
                    <tr key={r.providerId}>
                      <td className={`${cell} font-semibold text-[#191919]`}><Link href={reviewHref(r.providerId)} className="hover:text-[#0C4B75] hover:underline">{nameOf(r.providerId)}</Link></td>
                      {r.plan && !r.semaglutide && !r.tirzepatide ? (
                        <td className={cell} colSpan={2}><strong className="text-[#191919]">Plans {r.plan.price}</strong><span className="block text-[12px] text-gray-500">{r.plan.note}</span></td>
                      ) : (
                        <>
                          <td className={cell}>{r.semaglutide ? <><strong className="text-[#191919]">{r.semaglutide.price}</strong><span className="block text-[12px] text-gray-500">{r.semaglutide.note}</span></> : <span className="text-gray-400">Not published</span>}</td>
                          <td className={cell}>{r.tirzepatide ? <><strong className="text-[#191919]">{r.tirzepatide.price}</strong><span className="block text-[12px] text-gray-500">{r.tirzepatide.note}</span></> : <span className="text-gray-400">Not published</span>}</td>
                        </>
                      )}
                      <td className={cell}>
                        {offers.length > 0 ? (
                          <>
                            <span className={`${chip} bg-gray-200 text-gray-700`}>Past offer</span>
                            {offers.map((o) => (
                              <span key={o.headline} className="mt-1 block text-[12px] text-gray-500">
                                Read {shortDate(o.verifiedOn)}: {o.headline}. {o.ended ? `${endedChip(o.ended)}.` : o.endsOn ? `Provider's stated end: ${shortDate(o.endsOn)}; not re-read since ${shortDate(o.reread?.on ?? o.verifiedOn)}.` : `Not confirmed since ${shortDate(o.reread?.on ?? o.verifiedOn)}.`}
                              </span>
                            ))}
                          </>
                        ) : check ? (
                          <><span className={`${chip} bg-gray-100 text-gray-600`}>None found {shortDate(check.checkedOn)}</span><span className="mt-1 block text-[12px] text-gray-500">Checked {longDate(check.checkedOn)}: {check.found}.</span></>
                        ) : (
                          <><span className={`${chip} bg-gray-100 text-gray-600`}>Not checked</span><span className="mt-1 block text-[12px] text-gray-500">We did not check this provider for a holiday offer.</span></>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12 rounded-2xl border border-gray-200 bg-white p-6" aria-labelledby="limits-heading">
          <h2 id="limits-heading" className="mb-3 text-[20px] font-bold text-[#191919]">What we could not verify</h2>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-gray-600">
            <li><strong className="text-[#191919]">Whether most offers ended, and when.</strong> Only one provider, Medvi, published an end date for its offer, and we did not re-read its site to confirm it. For the offers with no evidence either way, the card gives the last date we verified the offer and nothing more.</li>
            <li><strong className="text-[#191919]">The day altRx&rsquo;s sale stopped.</strong> We saw the FRIDAY15 banner on November 20, 2026 and found it no longer displayed on December 3, 2026. We did not read the banner in between and did not test the code at checkout.</li>
            <li><strong className="text-[#191919]">Medvi&rsquo;s end date.</strong> December 1 is the date Medvi&rsquo;s own banner gave. We have not re-read Medvi&rsquo;s site since November 26, 2026.</li>
            <li><strong className="text-[#191919]">What embody&rsquo;s countdown led to.</strong> On November 26, 2026 the homepage countdown read under five days until a price increase. On November 29 embody&rsquo;s pricing section still read $49 and $99 a month; that screenshot did not show the banner or the countdown, and we have no later read.</li>
            <li><strong className="text-[#191919]">Checkout totals.</strong> Every offer in this record was read on a provider&rsquo;s public page or pricing notice, not at checkout. The amount charged, the plan length applied and the renewal price are not part of the record.</li>
            <li><strong className="text-[#191919]">Providers we did not check.</strong> A provider marked &ldquo;Not checked&rdquo; in the table may have run one that we did not read.</li>
          </ul>
        </section>

        <section className="mb-12" aria-labelledby="checker-heading">
          <div className="mb-2 flex items-center gap-2">
            <BadgePercent className="h-6 w-6 shrink-0 text-[#0C4B75]" strokeWidth={2} />
            <h2 id="checker-heading" className="text-[22px] font-bold text-[#191919]">Is it really a deal? Check any advertised price</h2>
          </div>
          <p className="mb-4 text-[15px] text-gray-500">
            This tool is not tied to the season. Type the price a promotion advertises and it compares that figure with the provider&rsquo;s price in our verified index over the months you would stay.
          </p>
          <DealChecker rows={checkerRows} verifiedOn={indexVerified} />
        </section>

        <section className="mb-12" aria-labelledby="checks-heading">
          <h2 id="checks-heading" className="mb-3 text-[22px] font-bold text-[#191919]">How to tell a real GLP-1 holiday deal from a repackaged one</h2>
          <ol className="list-decimal space-y-3 pl-5 text-[15px] leading-[1.7] text-gray-700">
            <li><strong className="text-[#191919]">Compare with the provider&rsquo;s own regular price.</strong> "Save $200 versus brand-name Wegovy" is not a discount on anything the provider sells; the only number that matters is what the same provider charged last week. The index and the checker hold that number.</li>
            <li><strong className="text-[#191919]">Ask what happens in month two.</strong> Most introductory rates apply to the first month or the first order. A year on a plan is twelve months; a saving on one of them is a twelfth of a saving.</li>
            <li><strong className="text-[#191919]">Ask what happens at the next dose.</strong> Some providers charge more as the dose rises. An offer quoted at the starting dose can disappear the month the prescriber increases it. The providers whose price is flat at every dose are marked in the index.</li>
            <li><strong className="text-[#191919]">Read the plan length.</strong> The lowest monthly figures are often tied to a 12-month or prepaid plan, billed in full. That can be the right choice, but it is a commitment, not a sale, and it is what our <Link href="/weight-loss/glp1-cost-calculator" className={ext}>cost calculator</Link> totals as billed.</li>
            <li><strong className="text-[#191919]">Check what is included.</strong> The consultation, the clinician follow-ups, shipping and supplies are included at some providers and extra at others. A lower headline with a separate consultation fee can cost more.</li>
            <li><strong className="text-[#191919]">Know the refund and cancellation terms before the code.</strong> A promotion does not change a no-refund policy. The terms we verified for each provider are on its review page, with what its customers say about billing.</li>
            <li><strong className="text-[#191919]">Never change the dose for a deal.</strong> Stretching a vial, skipping weeks or buying a higher strength to split it is not a saving; it is dosing outside the label and the prescriber&rsquo;s plan. Our <Link href="/weight-loss/articles/glp1-microdosing-complete-guide" className={ext}>microdosing guide</Link> covers why.</li>
          </ol>
        </section>

        <section className="mb-12 rounded-2xl border border-gray-200 bg-white p-6" aria-labelledby="method-heading">
          <h2 id="method-heading" className="mb-3 text-[20px] font-bold text-[#191919]">How offers got onto this page, and what happens in {NEXT_YEAR}</h2>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-gray-600">
            <li><strong className="text-[#191919]">Verified on the provider&rsquo;s own site.</strong> An offer was added only after we had seen it on the provider&rsquo;s page or in its own communication, on the date shown on the card. We did not add offers from press releases, coupon sites or other comparison pages.</li>
            <li><strong className="text-[#191919]">Dated and windowed as stated.</strong> Start and end dates are the provider&rsquo;s. Where a provider published no end date, the card says so and we do not guess one.</li>
            <li><strong className="text-[#191919]">Archived, not deleted.</strong> On {longDate(ARCHIVED)} the countdown, the live status labels and the links to the offers came off the page. The offers stay as a dated record so the {YEAR} prices can be checked later; price moves are also in our <Link href="/weight-loss/glp1-price-changes" className={ext}>price change log</Link>.</li>
            <li><strong className="text-[#191919]">{NEXT_YEAR}.</strong> The page stays at this address and returns for the {NEXT_YEAR} season. We have not verified any {NEXT_YEAR} offer, so none is listed. If you are choosing a provider before then, start with the <Link href="/weight-loss/how-to-choose-a-glp1-provider" className={ext}>provider guide</Link>.</li>
            <li><strong className="text-[#191919]">Commissions.</strong> We may earn a commission when you buy through a provider link on this site. It did not decide which offers were listed or how they are described; every offer we verified is in the record.</li>
          </ul>
        </section>

        <section className="mb-12" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-4 text-[22px] font-bold text-[#191919]">Frequently asked questions</h2>
          <div className="space-y-6">
            {FAQS.map((f) => (
              <div key={f.question}>
                <h3 className="mb-1 text-[17px] font-bold text-[#191919]">{f.question}</h3>
                <p className="text-[16px] leading-[1.75] sm:text-[15px] text-gray-600">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <MedicalDisclaimer vertical="weight-loss" className="mb-8" />
        <GuideCluster currentSlug={SLUG} />
      </div>
    </div>
  );
}
