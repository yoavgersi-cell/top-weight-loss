"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { ProviderCta } from "@/components/provider-cta";

// ───── GLP-1 cost calculator (v2) ─────
// v1 was a sorted all-provider table that multiplied the verified price index
// out over a chosen number of months. v2 keeps that table (it is the citable
// AEO asset) and adds, above it, an answer-first result card that returns one
// best-match answer: the estimated monthly cost, the year-one total, the
// cheapest verified provider (named, with its price-read date) and the
// brand-vs-compounded gap in dollars for the current selection.
//
// Every figure is passed in from the server page straight from PRICE_INDEX /
// BRAND_SHELF, so the numbers here are the same ones on the tracker and the
// statistics page, with the same verification date. The only arithmetic is:
//   - listed monthly price x months;
//   - a published "N% off month one" applied to month one only;
//   - a published regular price (note contains "reg. $X") multiplied out as a
//     second column, so promotional rows show what they cost if the promotion
//     ends - we do not know promo durations and do not guess them;
//   - a 12-month plan or prepaid plan flagged, and totalled at 12 months when
//     fewer months are chosen, because that is what the provider bills;
//   - the "month-to-month" rate read from a row's own note when the reader asks
//     for month-to-month, and a fallback that says only one plan is published.
// No price is invented, averaged or estimated.
//
// Monetization is the honest partner model from the price tracker (#731): a
// ProviderCta (rel="sponsored nofollow") renders only when partner === true and
// a real tracked affiliateUrl exists; a non-partner gets a badge and no
// affiliate link. The result card NEVER hides a cheaper non-partner: it names
// the true cheapest provider first, then, only when that cheapest is a
// non-partner, separately surfaces the cheapest partner. Price and rank never
// depend on partner status.

export type CostRow = {
  providerId: string;
  name: string;
  reviewHref: string;
  semaglutide: { price: string; note: string } | null;
  tirzepatide: { price: string; note: string } | null;
  commitment: string;
  /** ISO date of the newest first-hand read of this row's listed price. */
  readOn?: string;
  /** Structural affiliate-partner flag, set from the operator-checked config. */
  partner: boolean;
  /** Tracked affiliate link; present (and non-"#") only when partner is true. */
  affiliateUrl?: string;
};

export type BrandFig = { provider: string; price: number; readOn: string };
export type BrandRow = { drug: string; ingredient: string; price: string; soldAt: string; figures?: BrandFig[] };

type Molecule = "semaglutide" | "tirzepatide";
type Plan = "compounded" | "brand";
type Commitment = "lowest" | "monthly";

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const firstNumber = (s: string): number | null => {
  const m = s.replace(/,/g, "").match(/\$?(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
};
const regularPrice = (note: string): number | null => {
  const m = note.replace(/,/g, "").match(/reg\.?\s*\$(\d+(?:\.\d+)?)/i);
  return m ? parseFloat(m[1]) : null;
};
// The month-to-month rate a row publishes in its own note, when one is there.
// Matches "month-to-month ... $X" / "month to month ... $X" within a short
// window so it reads the figure the provider ties to no commitment, not a
// later number in the same sentence.
const monthToMonth = (note: string): number | null => {
  const m = note.replace(/,/g, "").match(/month[-\s]to[-\s]month[^$]{0,40}\$(\d+(?:\.\d+)?)/i);
  return m ? parseFloat(m[1]) : null;
};
const fmtDate = (iso?: string) =>
  iso ? new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) : "";
// The result card shows a concise first clause of a row's full note (the table
// below keeps the complete, dated provenance). Never drops a figure: the card
// also prints the read date and the not-FDA-approved line separately.
const shortNote = (note: string) => {
  const first = note.split(/;\s/)[0].trim();
  return first.length > 170 ? `${first.slice(0, 167).trimEnd()}...` : first;
};

type Effective = {
  r: CostRow;
  cell: { price: string; note: string };
  listed: number;
  isFrom: boolean;
  billTwelve: boolean;
  monthOneOff: number;
  basis: "lowest" | "monthly" | "onlyPlan";
};

function effectiveRow(r: CostRow, molecule: Molecule, commitment: Commitment): Effective | null {
  const cell = r[molecule];
  if (!cell) return null;
  const headline = firstNumber(cell.price);
  if (headline == null) return null;
  const noteLc = cell.note.toLowerCase();
  let listed = headline;
  let isFrom = /^from/i.test(cell.price.trim());
  let billTwelve = /12-mo|12-month/.test(noteLc) || /12-month/i.test(r.commitment);
  let basis: Effective["basis"] = "lowest";
  if (commitment === "monthly") {
    const mtm = monthToMonth(cell.note);
    if (mtm != null) {
      listed = mtm;
      isFrom = false;
      billTwelve = false;
      basis = "monthly";
    } else {
      basis = "onlyPlan";
    }
  }
  const monthOffMatch = basis === "lowest" ? noteLc.match(/(\d+)% off month one/) : null;
  const monthOneOff = monthOffMatch ? 1 - Number(monthOffMatch[1]) / 100 : 1;
  return { r, cell, listed, isFrom, billTwelve, monthOneOff, basis };
}

function totalFor(er: Effective, months: number): { total: number; billed: number } {
  const billed = er.billTwelve ? Math.max(12, Math.ceil(months / 12) * 12) : months;
  const total = er.listed * er.monthOneOff + er.listed * (billed - 1);
  return { total, billed };
}

function PartnerBadge({ partner }: { partner: boolean }) {
  return partner ? (
    <span
      className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-amber-700"
      title="We may earn a commission if you sign up through our link. This does not affect ranking or the price you pay."
    >
      Partner
    </span>
  ) : (
    <span
      className="inline-flex w-fit items-center rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-gray-600"
      title="We have no affiliate relationship with this provider and earn nothing if you use it. Shown because it is the cheapest verified price."
    >
      Not a partner
    </span>
  );
}

export function CostCalculator({
  rows,
  brands,
  verifiedOn,
  latestReadOn,
  trackerHref = "/weight-loss/glp1-price-changes",
}: {
  rows: CostRow[];
  brands: BrandRow[];
  verifiedOn: string;
  latestReadOn: string;
  trackerHref?: string;
}) {
  const [molecule, setMolecule] = useState<Molecule>("semaglutide");
  const [plan, setPlan] = useState<Plan>("compounded");
  const [commitment, setCommitment] = useState<Commitment>("lowest");
  const [months, setMonths] = useState(12);

  // Compounded rows for the current medication + commitment, cheapest first.
  const effective = useMemo(
    () => rows.map((r) => effectiveRow(r, molecule, commitment)).filter((x): x is Effective => x !== null),
    [rows, molecule, commitment],
  );
  const tableComputed = useMemo(
    () =>
      effective
        .map((er) => {
          const { total, billed } = totalFor(er, months);
          const reg = regularPrice(er.cell.note);
          const regTotal = reg != null ? reg * billed : null;
          return { er, total, billed, reg, regTotal };
        })
        .sort((a, b) => a.total - b.total),
    [effective, months],
  );
  const cardComputed = useMemo(
    () => effective.map((er) => ({ er, yearOne: totalFor(er, 12).total })).sort((a, b) => a.yearOne - b.yearOne),
    [effective],
  );

  // Cheapest compounded (regardless of partner status) and the cheapest that we
  // actually have an affiliate link with. The true cheapest is shown first.
  const cheapestComp = cardComputed[0];
  const cheapestPartner = cardComputed.find((x) => x.er.r.partner && !!x.er.r.affiliateUrl && x.er.r.affiliateUrl !== "#");
  const cheapestIsPartner = !!cheapestComp && cheapestComp.er.r.partner && !!cheapestComp.er.r.affiliateUrl && cheapestComp.er.r.affiliateUrl !== "#";
  const showSeparatePartner =
    !!cheapestPartner && !!cheapestComp && cheapestPartner.er.r.providerId !== cheapestComp.er.r.providerId;

  // Brand-name cash figures for the current medication, cheapest first.
  const brandFigs = useMemo(() => {
    return brands
      .filter((b) => b.ingredient.toLowerCase().includes(molecule))
      .flatMap((b) => (b.figures ?? []).map((f) => ({ ...f, drug: b.drug })))
      .sort((a, b) => a.price - b.price);
  }, [brands, molecule]);
  const cheapestBrand = brandFigs[0];

  // Year-one figures used by the result card.
  const compYearLow = cheapestComp ? cheapestComp.yearOne : null;
  const brandYearLow = cheapestBrand ? cheapestBrand.price * 12 : null;
  const gap = compYearLow != null && brandYearLow != null ? brandYearLow - compYearLow : null;

  const isBrand = plan === "brand";
  const cardMonthly = isBrand ? (cheapestBrand ? cheapestBrand.price : null) : cheapestComp ? cheapestComp.er.listed : null;
  const cardFrom = isBrand ? false : cheapestComp ? cheapestComp.er.isFrom : false;
  const cardYear = isBrand ? brandYearLow : compYearLow;

  const toggle = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-[13px] font-bold capitalize ${active ? "bg-[#0C4B75] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`;
  const label = "mb-1 block text-[12px] font-bold uppercase tracking-wide text-gray-500";
  const cell = "px-3 py-3 align-top text-[13.5px] [font-variant-numeric:tabular-nums]";
  const bigNum = "text-[26px] font-extrabold leading-none text-[#191919] [font-variant-numeric:tabular-nums]";

  const basisNote = (basis: Effective["basis"]) =>
    basis === "monthly"
      ? "month-to-month rate"
      : basis === "onlyPlan"
        ? "only this plan is published"
        : "lowest available plan";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      {/* ── Inputs ── */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <span className={label}>Medication</span>
          <div className="flex gap-2">
            {(["semaglutide", "tirzepatide"] as Molecule[]).map((m) => (
              <button key={m} type="button" onClick={() => setMolecule(m)} aria-pressed={molecule === m} className={toggle(molecule === m)}>
                {m}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className={label}>Plan type</span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setPlan("compounded")} aria-pressed={plan === "compounded"} className={toggle(plan === "compounded")}>
              Compounded
            </button>
            <button type="button" onClick={() => setPlan("brand")} aria-pressed={plan === "brand"} className={toggle(plan === "brand")}>
              Brand-name
            </button>
          </div>
        </div>
        {!isBrand && (
          <div>
            <span className={label}>Commitment</span>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setCommitment("lowest")} aria-pressed={commitment === "lowest"} className={toggle(commitment === "lowest")}>
                Lowest available plan
              </button>
              <button type="button" onClick={() => setCommitment("monthly")} aria-pressed={commitment === "monthly"} className={toggle(commitment === "monthly")}>
                Month-to-month
              </button>
            </div>
            <p className="mt-1 text-[11.5px] leading-snug text-gray-400">
              Lowest available reads each provider&rsquo;s headline price (often a 3-, 6- or 12-month plan). Month-to-month reads the
              no-commitment rate from each row&rsquo;s note where one is published.
            </p>
          </div>
        )}
        <div>
          <label className={label} htmlFor="cost-months">Months of treatment: {months}</label>
          <input
            id="cost-months"
            type="range"
            min={1}
            max={24}
            value={months}
            onChange={(e) => setMonths(parseInt(e.target.value, 10))}
            className="w-full accent-[#0C4B75]"
          />
          <div className="flex justify-between text-[11px] text-gray-400"><span>1</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
          <p className="mt-1 text-[11.5px] leading-snug text-gray-400">The slider totals the table below; the result card is fixed at 12 months (year one).</p>
        </div>
      </div>

      {/* ── Answer-first result card (fixed at 12 months) ── */}
      <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" strokeWidth={2.25} />
          <h3 className="text-[16px] font-bold text-[#191919]">
            Your year-one cost: {isBrand ? "brand-name" : "compounded"} {molecule}
          </h3>
        </div>

        {cardMonthly != null && cardYear != null ? (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="text-[11.5px] font-bold uppercase tracking-wide text-gray-500">Estimated monthly cost</p>
                <p className={`mt-1.5 ${bigNum}`}>{cardFrom ? "from " : ""}{usd(cardMonthly)}<span className="text-[14px] font-normal text-gray-400">/mo</span></p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="text-[11.5px] font-bold uppercase tracking-wide text-gray-500">Year-one total</p>
                <p className={`mt-1.5 ${bigNum}`}>{cardFrom ? "from " : ""}{usd(cardYear)}</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="text-[11.5px] font-bold uppercase tracking-wide text-gray-500">Brand vs compounded gap</p>
                <p className={`mt-1.5 ${bigNum}`}>{gap != null ? usd(Math.abs(gap)) : "—"}<span className="text-[14px] font-normal text-gray-400">/yr</span></p>
                {gap != null && compYearLow != null && brandYearLow != null && (
                  <p className="mt-1 text-[11.5px] leading-snug text-gray-500">
                    Cheapest compounded {usd(compYearLow)} vs cheapest brand cash {usd(brandYearLow)} a year.
                  </p>
                )}
              </div>
            </div>

            {/* Cheapest verified provider for this selection */}
            {isBrand ? (
              cheapestBrand && (
                <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
                  <p className="text-[11.5px] font-bold uppercase tracking-wide text-gray-500">Cheapest verified brand cash price</p>
                  <p className="mt-1 text-[15px] text-[#191919]">
                    <strong>{cheapestBrand.drug}</strong> at <strong>{cheapestBrand.provider}</strong> — {usd(cheapestBrand.price)}/month (price read {fmtDate(cheapestBrand.readOn)})
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-gray-500">
                    This is the cash (self-pay) price the provider lists, verified where shown. Insurance, manufacturer savings offers and
                    Medicare change it. Manufacturer-direct self-pay (LillyDirect / NovoCare) is not yet verified first-hand, so it is not
                    included here.
                  </p>
                </div>
              )
            ) : (
              cheapestComp && (
                <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11.5px] font-bold uppercase tracking-wide text-gray-500">Cheapest verified provider</p>
                    <PartnerBadge partner={cheapestIsPartner} />
                  </div>
                  <p className="mt-1 text-[15px] text-[#191919]">
                    <Link href={cheapestComp.er.r.reviewHref} className="font-bold hover:text-[#0C4B75] hover:underline">{cheapestComp.er.r.name}</Link>{" "}
                    — {cheapestComp.er.isFrom ? "from " : ""}{usd(cheapestComp.er.listed)}/month
                    {cheapestComp.er.r.readOn ? <> (price read {fmtDate(cheapestComp.er.r.readOn)})</> : null}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-gray-500">
                    {shortNote(cheapestComp.er.cell.note)}. Compounded medicines are not FDA-approved. Basis: {basisNote(cheapestComp.er.basis)}. Full dated condition is in the table below.
                  </p>
                  <div className="mt-3">
                    {cheapestIsPartner ? (
                      <ProviderCta
                        href={cheapestComp.er.r.affiliateUrl!}
                        providerName={cheapestComp.er.r.name}
                        providerSlug={cheapestComp.er.r.providerId}
                        pageType="listing"
                        sourceFlow="cost_calculator"
                        placement="result_card"
                        position={1}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0C4B75] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#0a3f62]"
                      >
                        Check {cheapestComp.er.r.name} price <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                      </ProviderCta>
                    ) : (
                      <Link href={cheapestComp.er.r.reviewHref} className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-4 py-2 text-[13.5px] font-bold text-[#0C4B75] hover:border-[#0C4B75]/50">
                        Read our {cheapestComp.er.r.name} review <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                      </Link>
                    )}
                    {!cheapestIsPartner && <span className="ml-2 text-[12px] text-gray-500">We have no affiliate link with this provider; it is still the cheapest verified price.</span>}
                  </div>

                  {/* Never hide a cheaper non-partner: when the true cheapest is not a
                      partner, surface the cheapest partner separately and clearly labelled. */}
                  {showSeparatePartner && cheapestPartner && (
                    <div className="mt-4 rounded-lg border border-dashed border-amber-200 bg-amber-50/40 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[11.5px] font-bold uppercase tracking-wide text-gray-500">Cheapest provider we have an affiliate link with</p>
                        <PartnerBadge partner={true} />
                      </div>
                      <p className="mt-1 text-[14px] text-[#191919]">
                        <Link href={cheapestPartner.er.r.reviewHref} className="font-bold hover:text-[#0C4B75] hover:underline">{cheapestPartner.er.r.name}</Link>{" "}
                        — {cheapestPartner.er.isFrom ? "from " : ""}{usd(cheapestPartner.er.listed)}/month, {usd(cheapestPartner.yearOne)} year one
                        {cheapestPartner.er.r.readOn ? <> (price read {fmtDate(cheapestPartner.er.r.readOn)})</> : null}
                      </p>
                      <div className="mt-2">
                        <ProviderCta
                          href={cheapestPartner.er.r.affiliateUrl!}
                          providerName={cheapestPartner.er.r.name}
                          providerSlug={cheapestPartner.er.r.providerId}
                          pageType="listing"
                          sourceFlow="cost_calculator"
                          placement="result_card"
                          position={cardComputed.indexOf(cheapestPartner) + 1}
                          className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#0C4B75] hover:underline"
                        >
                          Check {cheapestPartner.er.r.name} price <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </ProviderCta>
                      </div>
                    </div>
                  )}
                </div>
              )
            )}
          </>
        ) : (
          <p className="text-[14px] text-gray-500">No verified {isBrand ? "brand-name" : "compounded"} {molecule} price is published for this selection.</p>
        )}

        <p className="mt-4 text-[12px] leading-relaxed text-gray-500">
          Prices verified <Link href={trackerHref} className="font-semibold text-[#0C4B75] hover:underline">{verifiedOn}</Link>; latest price read{" "}
          <Link href={trackerHref} className="font-semibold text-[#0C4B75] hover:underline">{latestReadOn}</Link>. Figures come only from our{" "}
          <Link href={trackerHref} className="font-semibold text-[#0C4B75] hover:underline">verified price tracker</Link>; nothing is estimated. Confirm the current price at checkout.
        </p>
      </div>

      {/* ── All-provider table (the citable AEO asset; kept and extended) ── */}
      <div className="x-scroll-hint mt-8 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-[#F7F8FA] text-[11.5px] font-bold uppercase tracking-wide text-gray-500">
              <th className={cell}>Provider</th>
              <th className={cell}>Listed monthly price</th>
              <th className={cell}>Condition on that price</th>
              <th className={cell}>{months} month{months === 1 ? "" : "s"} at the listed price</th>
              <th className={cell}>Same period at the regular price</th>
              <th className={cell}>Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {tableComputed.map(({ er, total, billed, reg, regTotal }, i) => (
              <tr key={er.r.providerId} className="align-top">
                <td className={`${cell} font-semibold text-[#191919]`}>
                  <Link href={er.r.reviewHref} className="hover:text-[#0C4B75] hover:underline">{er.r.name}</Link>
                  <span className="mt-1 block"><PartnerBadge partner={er.r.partner && !!er.r.affiliateUrl && er.r.affiliateUrl !== "#"} /></span>
                </td>
                <td className={`${cell} font-bold text-[#191919]`}>{er.isFrom ? "from " : ""}{usd(er.listed)}<span className="font-normal text-gray-400">/mo</span></td>
                <td className={`${cell} text-gray-500`}>
                  {er.cell.note}
                  {er.basis !== "lowest" && <span className="mt-0.5 block text-[11.5px] font-semibold text-[#0C4B75]">{basisNote(er.basis)}</span>}
                </td>
                <td className={`${cell} font-bold text-[#191919]`}>
                  {er.isFrom ? "from " : ""}{usd(total)}
                  {er.billTwelve && billed !== months && (
                    <span className="block text-[11.5px] font-normal text-amber-700">Billed as a {billed}-month plan at this price</span>
                  )}
                  {er.monthOneOff < 1 && <span className="block text-[11.5px] font-normal text-gray-500">{Math.round((1 - er.monthOneOff) * 100)}% off applied to month one only</span>}
                </td>
                <td className={`${cell} text-gray-700`}>
                  {regTotal != null ? (
                    <>
                      {usd(regTotal)}
                      <span className="block text-[11.5px] text-gray-400">at {usd(reg!)}/mo regular price</span>
                    </>
                  ) : (
                    <span className="text-gray-400">No separate regular price published</span>
                  )}
                </td>
                <td className={`${cell}`}>
                  {er.r.partner && !!er.r.affiliateUrl && er.r.affiliateUrl !== "#" ? (
                    <ProviderCta
                      href={er.r.affiliateUrl}
                      providerName={er.r.name}
                      providerSlug={er.r.providerId}
                      pageType="listing"
                      sourceFlow="cost_calculator"
                      placement="table"
                      position={i + 1}
                      className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[#0C4B75] hover:underline"
                    >
                      Check price <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </ProviderCta>
                  ) : (
                    <span className="whitespace-nowrap text-[13px] text-gray-400">No affiliate link</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[12.5px] leading-relaxed text-gray-500">
        Prices are each provider&rsquo;s own published monthly rate for compounded {molecule}, verified on {verifiedOn} in our{" "}
        <Link href={trackerHref} className="font-semibold text-[#0C4B75] hover:underline">price tracker</Link>. The listed-price column multiplies that
        rate by the months you chose; where a provider publishes a separate regular price, the last column shows the same period at that price,
        because we do not know how long a promotion lasts. Rows marked &ldquo;from&rdquo; start at that figure. Compounded products are not
        FDA-approved; consultations and shipping are included where the provider says so. Rows marked &ldquo;Partner&rdquo; may earn us a commission
        if you sign up through our link; rows marked &ldquo;Not a partner&rdquo; carry no affiliate link and earn us nothing. Partner status never
        affects a provider&rsquo;s price or its place in this table. Confirm the current price at checkout.
      </p>

      {/* ── Brand-name cash comparison table (kept) ── */}
      {brandFigs.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-2 text-[15px] font-bold text-[#191919]">Brand-name {molecule}, cash price, for comparison</h3>
          <div className="x-scroll-hint overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-[#F7F8FA] text-[11.5px] font-bold uppercase tracking-wide text-gray-500">
                  <th className={cell}>Brand (provider)</th>
                  <th className={cell}>Verified cash price</th>
                  <th className={cell}>Price read</th>
                  <th className={cell}>{months} month{months === 1 ? "" : "s"} at that price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {brandFigs.map((f) => (
                  <tr key={`${f.drug}-${f.provider}`}>
                    <td className={`${cell} font-semibold text-[#191919]`}>{f.drug} <span className="font-normal text-gray-500">({f.provider})</span></td>
                    <td className={cell}>{usd(f.price)}/mo</td>
                    <td className={`${cell} text-gray-500`}>{fmtDate(f.readOn)}</td>
                    <td className={`${cell} font-bold text-[#191919]`}>{usd(f.price * months)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-gray-500">
            Brand prices are cash (self-pay) prices published by the providers named, from the same tracker, each read on the date shown. Insurance,
            manufacturer savings offers and Medicare&rsquo;s GLP-1 Bridge can change them substantially, and manufacturer-direct self-pay (LillyDirect /
            NovoCare) is not yet verified first-hand. See our{" "}
            <Link href="/weight-loss/articles/glp1-with-insurance" className="font-semibold text-[#0C4B75] hover:underline">insurance guide</Link>.
          </p>
        </div>
      )}
    </div>
  );
}
