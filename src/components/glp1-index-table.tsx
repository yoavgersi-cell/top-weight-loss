"use client";

// ───── GLP-1 Price & Trust Index: the consolidated comparison ─────
// One table (the old ranked true-cost table and the old "current prices" table
// merged). Client component so the reader can filter (molecule, verification,
// takes insurance) and re-sort, but it renders NOTHING that is not handed to it
// by the server page. Every figure is computed on the server from the verified
// price index; this file only sorts and filters serializable rows. It never
// invents a price, a total or a trust fact: an empty field arrives as
// "Not in our verified data" and is shown as such.
//
// Ranking rule (shown on the page too): rows are ordered by true cost only.
// Partner status / affiliate CPA never changes the order and is not an input
// here. A non-partner row carries no affiliate link at all; the build-time
// guard on the page guarantees a partner row has a real tracked link.

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { ProviderCta } from "./provider-cta";

export type IndexRow = {
  providerId: string;
  name: string;
  reviewHref: string;
  /** Affiliate-relationship flag (never inferred from the link). */
  partner: boolean;
  /** Tracked affiliate URL; only present/used when partner === true. */
  affiliateUrl: string | null;
  /** One-line "what sets it apart" note from the index. */
  edge: string;
  sema: number | null;
  tirz: number | null;
  semaHeadline: string | null;
  tirzHeadline: string | null;
  /** Condition shown under the semaglutide (default) headline price. */
  caveat: string;
  /** Condition shown under the tirzepatide headline price (used when the Tirzepatide molecule is selected). */
  tirzCaveat: string;
  addonAnnual: number;
  /** Base monthly figure used for the totals (semaglutide, or the plan price). null = no monthly basis. */
  baseMonthly: number | null;
  effectiveMonthly: number | null;
  total3: number | null;
  total6: number | null;
  total12: number | null;
  /** Tirzepatide-molecule true-cost totals, mirroring the semaglutide ones. null = no monthly basis / no tirzepatide price. */
  tirzEffectiveMonthly: number | null;
  tirzTotal3: number | null;
  tirzTotal6: number | null;
  tirzTotal12: number | null;
  billing: string;
  perFourWeek: boolean;
  membership: string;
  cancellation: string;
  refund: string;
  pharmacy: string;
  fda: string;
  /** Verified FDA warning-letter record, shown in addition to the generic `fda`
   *  disclaimer. null for providers with no letter on record. */
  fdaRecord: { letterNo: string; date: string; url: string } | null;
  readOn: string | null;
  readLabel: string;
  verifiedThisEdition: boolean;
  /** Newest logged change for this provider (short label) and its in-page anchor. */
  lastChangeLabel: string | null;
  lastChangeAnchor: string | null;
  noCommitment: boolean;
  takesInsurance: boolean;
  hasOral: boolean;
};

type Molecule = "all" | "sema" | "tirz" | "oral";
type SortKey = "total12" | "effective" | "sema";

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

function money(n: number | null) {
  return n === null ? "—" : usd(n);
}

// Neutral affiliate-relationship badge. Facts, not a verdict: an amber pill for
// a tracked partner, a gray pill for a provider we earn nothing from.
function PartnerBadge({ partner }: { partner: boolean }) {
  return partner ? (
    <span
      className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-amber-700"
      title="We may earn a commission if you sign up through our link. This does not affect ranking or the price you pay."
    >
      Partner
    </span>
  ) : (
    <span
      className="inline-flex w-fit items-center rounded-full bg-gray-100 px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-gray-500"
      title="We have no affiliate relationship with this provider and earn nothing if you use it. Listed for completeness."
    >
      Not a partner
    </span>
  );
}

// FDA status for the detail panel. Every row shows the generic
// "Compounded, not FDA-approved" disclaimer; rows with a verified warning
// letter on record also show the specific letter and a link to the FDA source.
function FdaStatus({ r }: { r: IndexRow }) {
  return (
    <div>
      <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">FDA status</dt>
      <dd className="mt-0.5 text-[13px] leading-snug text-gray-700">{r.fda}</dd>
      {r.fdaRecord && (
        <dd className="mt-1 text-[13px] leading-snug text-gray-700">
          FDA record: Warning Letter {r.fdaRecord.letterNo} ({r.fdaRecord.date}) &mdash; labeling and FDA-approval claims for compounded semaglutide/tirzepatide.{" "}
          <a href={r.fdaRecord.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0C4B75] hover:underline">Source: FDA</a>.
        </dd>
      )}
    </div>
  );
}

// The full "What we verified" panel: both molecule prices with their condition,
// the trust fields, the last logged change, the evidence (review) link and,
// for partners only, the tracked provider link. Shared by desktop and mobile.
function VerifiedDetail({ r }: { r: IndexRow }) {
  const field = (label: string, val: string) => (
    <div key={label}>
      <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">{label}</dt>
      <dd className={`mt-0.5 text-[13px] leading-snug ${/not in our verified data/i.test(val) ? "italic text-gray-400" : "text-gray-700"}`}>{val}</dd>
    </div>
  );
  return (
    <>
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">Semaglutide (listed)</dt>
          <dd className="mt-0.5 text-[13px] leading-snug text-gray-700 [font-variant-numeric:tabular-nums]">
            {r.semaHeadline ? <><strong className="text-[#191919]">{r.semaHeadline}</strong> &middot; {r.caveat}</> : <span className="italic text-gray-400">Not offered</span>}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">Tirzepatide (listed)</dt>
          <dd className="mt-0.5 text-[13px] leading-snug text-gray-700 [font-variant-numeric:tabular-nums]">
            {r.tirzHeadline ? <><strong className="text-[#191919]">{r.tirzHeadline}</strong> &middot; {r.tirzCaveat}</> : <span className="italic text-gray-400">Not offered</span>}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">3-mo / 6-mo true cost</dt>
          <dd className="mt-0.5 text-[13px] leading-snug text-gray-700 [font-variant-numeric:tabular-nums]">{money(r.total3)} / {money(r.total6)}</dd>
        </div>
        {field("Membership / add-on fee", r.membership)}
        {field("Billing cycle", r.billing)}
        {field("Cancellation", r.cancellation)}
        {field("Refund policy", r.refund)}
        {field("Pharmacy", r.pharmacy)}
        <FdaStatus r={r} />
      </dl>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
        <Link href={r.reviewHref} className="inline-flex items-center gap-1 font-semibold text-[#0C4B75] hover:underline">
          Full {r.name} review and verification <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
        </Link>
        {r.lastChangeAnchor && r.lastChangeLabel && (
          <a href={`#${r.lastChangeAnchor}`} className="text-gray-500 hover:text-[#0C4B75] hover:underline">
            Last logged change: {r.lastChangeLabel}
          </a>
        )}
        {r.partner && r.affiliateUrl ? (
          <ProviderCta
            href={r.affiliateUrl}
            providerName={r.name}
            providerSlug={r.providerId}
            pageType="listing"
            sourceFlow="main_comparison"
            placement="table"
            className="inline-flex items-center gap-1 font-semibold text-[#0C4B75] hover:underline"
          >
            Check current price at {r.name} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
          </ProviderCta>
        ) : (
          <span className="text-gray-400">No affiliate link (we earn nothing from this provider)</span>
        )}
      </div>
    </>
  );
}

export function Glp1IndexTable({ rows }: { rows: IndexRow[] }) {
  const [molecule, setMolecule] = useState<Molecule>("all");
  // "No commitment" filter is DISABLED until the Phase-1 `headlineNoCommitment`
  // data field exists. The control is removed from the UI below so it cannot
  // return misleading results: today `noCommitment` is a regex over free-text
  // commitment/notes, which flags rows whose HEADLINE price is in fact
  // annual/12-month-locked. The code path is left intact but unreachable.
  const [noCommit] = useState(false);
  const [insurance, setInsurance] = useState(false);
  // Verification filter (keys off the real `verifiedThisEdition` field, never
  // inference): show only rows read on or after this edition's verification pass.
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("total12");
  const [open, setOpen] = useState<string | null>(null);

  // When the Tirzepatide molecule is selected, the whole ranked table reads from
  // each row's TIRZEPATIDE fields - the price shown, the true-cost totals, the
  // condition and the sort - instead of semaglutide. Every other view (All,
  // Semaglutide, Oral) keeps the semaglutide/plan basis it had before.
  const isTirz = molecule === "tirz";
  const dHeadline = (r: IndexRow) => (isTirz ? r.tirzHeadline ?? "—" : r.semaHeadline ?? r.tirzHeadline ?? "—");
  const dCaveat = (r: IndexRow) => (isTirz ? r.tirzCaveat : r.caveat);
  const dEffective = (r: IndexRow) => (isTirz ? r.tirzEffectiveMonthly : r.effectiveMonthly);
  const dTotal12 = (r: IndexRow) => (isTirz ? r.tirzTotal12 : r.total12);

  const view = useMemo(() => {
    const tirzView = molecule === "tirz";
    let out = rows.filter((r) => {
      if (molecule === "sema" && r.sema === null) return false;
      if (molecule === "tirz" && r.tirz === null) return false;
      if (molecule === "oral" && !r.hasOral) return false;
      if (noCommit && !r.noCommitment) return false;
      if (insurance && !r.takesInsurance) return false;
      if (verifiedOnly && !r.verifiedThisEdition) return false;
      return true;
    });
    // Sort by the selected molecule's figures, so the default ascending 12-month
    // order (and the True-monthly / Headline sorts) rank tirzepatide by its own
    // price, not semaglutide's.
    const key = (r: IndexRow) =>
      sort === "total12"
        ? tirzView ? r.tirzTotal12 : r.total12
        : sort === "effective"
          ? tirzView ? r.tirzEffectiveMonthly : r.effectiveMonthly
          : tirzView ? r.tirz : r.sema;
    out = [...out].sort((a, b) => {
      const av = key(a);
      const bv = key(b);
      if (av === null && bv === null) return 0;
      if (av === null) return 1; // nulls last
      if (bv === null) return -1;
      return av - bv;
    });
    return out;
  }, [rows, molecule, noCommit, insurance, verifiedOnly, sort]);

  const pill = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
      active ? "bg-[#0C4B75] text-white" : "border border-gray-300 bg-white text-gray-600 hover:border-[#0C4B75]/50"
    }`;

  return (
    <div>
      {/* Controls - sticky on phone and tablet so filters stay reachable while
          scrolling the card results; static on desktop next to the table. */}
      <div className="sticky top-[49px] z-20 -mx-1 mb-4 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white/95 p-4 backdrop-blur sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:static lg:mx-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400 sm:w-auto">Molecule</span>
          {(["all", "sema", "tirz", "oral"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setMolecule(m)} className={pill(molecule === m)}>
              {m === "all" ? "All" : m === "sema" ? "Semaglutide" : m === "tirz" ? "Tirzepatide" : "Oral / tablet"}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {/* "No commitment" pill intentionally removed (stopgap): it keyed off a
              regex over free-text terms and surfaced commitment-locked headline
              rows, so better no filter than a wrong one. Restore once the Phase-1
              `headlineNoCommitment` field drives `noCommitment`. */}
          <button type="button" onClick={() => setVerifiedOnly((v) => !v)} className={pill(verifiedOnly)}>
            {verifiedOnly && <Check className="mr-1 inline h-3.5 w-3.5" strokeWidth={3} />}Verified this edition
          </button>
          <button type="button" onClick={() => setInsurance((v) => !v)} className={pill(insurance)}>
            {insurance && <Check className="mr-1 inline h-3.5 w-3.5" strokeWidth={3} />}Takes insurance
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400 sm:w-auto">Sort by</span>
          {([["total12", "12-mo total"], ["effective", "True monthly"], ["sema", "Headline"]] as const).map(([k, label]) => (
            <button key={k} type="button" onClick={() => setSort(k)} className={pill(sort === k)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-3 text-[13px] leading-relaxed text-gray-500">
        Showing {view.length} of {rows.length}{" "}providers. Ranked by true cost only — a provider&rsquo;s partner status or
        commission never changes this order. &ldquo;True monthly&rdquo; folds in any required add-on (such as a yearly membership);
        the 3 / 6 / 12-month totals are our arithmetic at the listed rate plus add-ons, before tax, and a promotional or
        longer-plan headline rate may not hold for a shorter term (see each row&rsquo;s conditions). Figures carry the date each
        price was read. Open a row for both molecules&rsquo; prices, the trust terms we verified, and the link to the evidence.
      </p>

      {/* Desktop table (≥1024px); phone and tablet use the cards below */}
      <div className="hidden overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm lg:block">
        <table className="w-full min-w-[820px] border-collapse text-left text-[14px]">
          <caption className="sr-only">Compounded GLP-1 providers ranked by true 12-month cost, with billing basis, affiliate relationship, the trust terms we verified and the date each price was read</caption>
          <thead className="bg-gray-50/80 text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">
            <tr>
              <th scope="col" className="px-4 py-3">#</th>
              <th scope="col" className="px-4 py-3">Provider</th>
              <th scope="col" className="px-4 py-3">Headline</th>
              <th scope="col" className="px-4 py-3">True monthly</th>
              <th scope="col" className="px-4 py-3">12-mo total</th>
              <th scope="col" className="px-4 py-3">Billing</th>
              <th scope="col" className="whitespace-nowrap px-4 py-3">Price read</th>
              <th scope="col" className="px-4 py-3"><span className="sr-only">What we verified</span></th>
            </tr>
          </thead>
          <tbody>
            {view.map((r, i) => (
              <Fragment key={r.providerId}>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-4 py-4 text-[13px] font-bold text-gray-400 [font-variant-numeric:tabular-nums]">{i + 1}</td>
                  <td className="px-4 py-4">
                    <Link href={r.reviewHref} className="text-[15px] font-bold text-[#191919] hover:text-[#0C4B75]">{r.name}</Link>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <PartnerBadge partner={r.partner} />
                    </div>
                    <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wide text-[#0C4B75]">{r.fda}</span>
                  </td>
                  <td className="px-4 py-4 [font-variant-numeric:tabular-nums]">
                    <span className="text-[16px] font-extrabold text-[#191919]">{dHeadline(r)}</span>
                    <span className="mt-0.5 block max-w-[160px] text-[12px] leading-snug text-gray-500">{dCaveat(r)}</span>
                  </td>
                  <td className="px-4 py-4 [font-variant-numeric:tabular-nums]">
                    <span className="font-bold text-emerald-700">{money(dEffective(r))}</span>
                    {r.addonAnnual > 0 && <span className="mt-0.5 block text-[11px] text-gray-500">incl. {usd(r.addonAnnual)}/yr fee</span>}
                  </td>
                  <td className="px-4 py-4 font-bold text-[#191919] [font-variant-numeric:tabular-nums]">{money(dTotal12(r))}</td>
                  <td className="px-4 py-4 text-[12.5px] leading-snug text-gray-600">{r.billing}</td>
                  <td className="px-4 py-4 text-[12.5px] leading-snug">
                    <span className="whitespace-nowrap text-gray-600">{r.readLabel}</span>
                    <span className={`mt-1 block w-fit whitespace-nowrap rounded px-1.5 py-0.5 text-[10.5px] font-bold ${r.verifiedThisEdition ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
                      {r.verifiedThisEdition ? "Verified this edition" : "Older read"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button type="button" onClick={() => setOpen(open === r.providerId ? null : r.providerId)} aria-expanded={open === r.providerId} className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[#0C4B75] hover:underline">
                      Details <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open === r.providerId ? "rotate-180" : ""}`} strokeWidth={2.5} />
                    </button>
                  </td>
                </tr>
                {open === r.providerId && (
                  <tr className="border-t border-gray-100 bg-gray-50/60">
                    <td colSpan={8} className="px-4 py-4">
                      <p className="mb-3 text-[12.5px] leading-snug text-gray-500">{r.edge}</p>
                      <VerifiedDetail r={r} />
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phone + tablet cards (<1024px) */}
      <ul className="space-y-3 lg:hidden">
        {view.map((r, i) => (
          <li key={r.providerId} className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <Link href={r.reviewHref} className="text-[16px] font-bold leading-tight text-[#191919]">
                <span className="mr-1 text-gray-400">{i + 1}.</span>{r.name}
              </Link>
              <div className="text-right">
                <span className="block text-[16px] font-extrabold text-[#191919] [font-variant-numeric:tabular-nums]">{dHeadline(r)}</span>
              </div>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <PartnerBadge partner={r.partner} />
              <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#0C4B75]">{r.fda}</span>
            </div>
            <p className="mt-1.5 text-[12px] leading-snug text-gray-500">{dCaveat(r)}</p>
            <span className={`mt-2 inline-block w-fit rounded px-1.5 py-0.5 text-[10.5px] font-bold ${r.verifiedThisEdition ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
              {r.verifiedThisEdition ? "Verified this edition" : "Older read"} · {r.readLabel}
            </span>
            <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-gray-100 pt-3 [font-variant-numeric:tabular-nums]">
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">True monthly</dt><dd className="font-bold text-emerald-700">{money(dEffective(r))}</dd></div>
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">12-mo total</dt><dd className="font-bold text-[#191919]">{money(dTotal12(r))}</dd></div>
            </dl>
            <p className="mt-2 text-[12px] text-gray-500">{r.billing}{r.addonAnnual > 0 ? ` · incl. ${usd(r.addonAnnual)}/yr fee` : ""}</p>
            <details className="group mt-2 border-t border-gray-100 pt-2">
              <summary className="flex cursor-pointer list-none items-center gap-1 text-[13px] font-semibold text-[#0C4B75] [&::-webkit-details-marker]:hidden">
                What we verified <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" strokeWidth={2.5} />
              </summary>
              <div className="mt-2">
                <VerifiedDetail r={r} />
              </div>
            </details>
          </li>
        ))}
      </ul>
      {view.length === 0 && (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-[14px] text-gray-500">No providers match these filters. Clear a filter to see more.</p>
      )}
    </div>
  );
}
