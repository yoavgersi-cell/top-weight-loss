"use client";

// ───── GLP-1 Price & Trust Index: the true-cost + trust table ─────
// Client component so the reader can filter (molecule, no-commitment, takes
// insurance) and re-sort, but it renders NOTHING that is not handed to it by
// the server page. Every figure is computed on the server from the verified
// price index; this file only sorts and filters serializable rows. It never
// invents a price, a total or a trust fact: an empty field arrives as
// "Not in our verified data" and is shown as such.
//
// Ranking rule (shown on the page too): rows are ordered by true cost only.
// Partner status / affiliate CPA never changes the order and is not an input
// here.

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";

export type IndexRow = {
  providerId: string;
  name: string;
  reviewHref: string;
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

// FDA status for the trust expander. Every row shows the generic
// "Compounded, not FDA-approved" disclaimer; rows with a verified warning
// letter on record also show the specific letter and a link to the FDA source.
// Rendered identically in the desktop and mobile expanders so both providers
// with a letter match in structure.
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

export function Glp1IndexTable({ rows }: { rows: IndexRow[] }) {
  const [molecule, setMolecule] = useState<Molecule>("all");
  // "No commitment" filter is DISABLED until the Phase-1 `headlineNoCommitment`
  // data field exists. The control is removed from the UI below (see the filter
  // row) so it cannot return misleading results: today `noCommitment` is a regex
  // over free-text commitment/notes, which flags rows whose HEADLINE price is in
  // fact annual/12-month-locked (embody, Sprout, Bodybuilding Health, bmiMD).
  // The filter code path is left intact but unreachable (`noCommit` has no setter
  // and stays false), so Phase 1 can re-enable it by keying off the real field.
  const [noCommit] = useState(false);
  const [insurance, setInsurance] = useState(false);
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
  const dTotal3 = (r: IndexRow) => (isTirz ? r.tirzTotal3 : r.total3);
  const dTotal6 = (r: IndexRow) => (isTirz ? r.tirzTotal6 : r.total6);
  const dTotal12 = (r: IndexRow) => (isTirz ? r.tirzTotal12 : r.total12);

  const view = useMemo(() => {
    const tirzView = molecule === "tirz";
    let out = rows.filter((r) => {
      if (molecule === "sema" && r.sema === null) return false;
      if (molecule === "tirz" && r.tirz === null) return false;
      if (molecule === "oral" && !r.hasOral) return false;
      if (noCommit && !r.noCommitment) return false;
      if (insurance && !r.takesInsurance) return false;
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
  }, [rows, molecule, noCommit, insurance, sort]);

  const pill = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
      active ? "bg-[#0C4B75] text-white" : "border border-gray-300 bg-white text-gray-600 hover:border-[#0C4B75]/50"
    }`;

  return (
    <div>
      {/* Controls */}
      <div className="mb-4 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-gray-400">Molecule</span>
          {(["all", "sema", "tirz", "oral"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setMolecule(m)} className={pill(molecule === m)}>
              {m === "all" ? "All" : m === "sema" ? "Semaglutide" : m === "tirz" ? "Tirzepatide" : "Oral / tablet"}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {/* "No commitment" pill intentionally removed (stopgap): it keyed off a
              regex over free-text terms and surfaced commitment-locked headline
              rows, so better no filter than a wrong one. Restore this control once
              the Phase-1 `headlineNoCommitment` field drives `noCommitment`. */}
          <button type="button" onClick={() => setInsurance((v) => !v)} className={pill(insurance)}>
            {insurance && <Check className="mr-1 inline h-3.5 w-3.5" strokeWidth={3} />}Takes insurance
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-gray-400">Sort by</span>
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
        price was read.
      </p>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm md:block">
        <table className="w-full min-w-[920px] border-collapse text-left text-[14px]">
          <caption className="sr-only">Compounded GLP-1 providers ranked by true 12-month cost, with billing basis, trust fields and the date each price was read</caption>
          <thead className="bg-gray-50/80 text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">
            <tr>
              <th scope="col" className="px-4 py-3">#</th>
              <th scope="col" className="px-4 py-3">Provider</th>
              <th scope="col" className="px-4 py-3">Headline</th>
              <th scope="col" className="px-4 py-3">True monthly</th>
              <th scope="col" className="px-4 py-3">3-mo</th>
              <th scope="col" className="px-4 py-3">6-mo</th>
              <th scope="col" className="px-4 py-3">12-mo total</th>
              <th scope="col" className="px-4 py-3">Billing</th>
              <th scope="col" className="whitespace-nowrap px-4 py-3">Price read</th>
              <th scope="col" className="px-4 py-3"><span className="sr-only">Trust details</span></th>
            </tr>
          </thead>
          <tbody>
            {view.map((r, i) => (
              <Fragment key={r.providerId}>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-4 py-4 text-[13px] font-bold text-gray-400 [font-variant-numeric:tabular-nums]">{i + 1}</td>
                  <td className="px-4 py-4">
                    <Link href={r.reviewHref} className="text-[15px] font-bold text-[#191919] hover:text-[#0C4B75]">{r.name}</Link>
                    <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-wide text-[#0C4B75]">{r.fda}</span>
                  </td>
                  <td className="px-4 py-4 [font-variant-numeric:tabular-nums]">
                    <span className="text-[16px] font-extrabold text-[#191919]">{dHeadline(r)}</span>
                    <span className="mt-0.5 block max-w-[150px] text-[12px] leading-snug text-gray-500">{dCaveat(r)}</span>
                  </td>
                  <td className="px-4 py-4 [font-variant-numeric:tabular-nums]">
                    <span className="font-bold text-emerald-700">{money(dEffective(r))}</span>
                    {r.addonAnnual > 0 && <span className="mt-0.5 block text-[11px] text-gray-500">incl. {usd(r.addonAnnual)}/yr fee</span>}
                  </td>
                  <td className="px-4 py-4 text-gray-700 [font-variant-numeric:tabular-nums]">{money(dTotal3(r))}</td>
                  <td className="px-4 py-4 text-gray-700 [font-variant-numeric:tabular-nums]">{money(dTotal6(r))}</td>
                  <td className="px-4 py-4 font-bold text-[#191919] [font-variant-numeric:tabular-nums]">{money(dTotal12(r))}</td>
                  <td className="px-4 py-4 text-[12.5px] leading-snug text-gray-600">{r.billing}</td>
                  <td className="px-4 py-4 text-[12.5px] leading-snug">
                    <span className="whitespace-nowrap text-gray-600">{r.readLabel}</span>
                    <span className={`mt-1 block w-fit whitespace-nowrap rounded px-1.5 py-0.5 text-[10.5px] font-bold ${r.verifiedThisEdition ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
                      {r.verifiedThisEdition ? "Verified this edition" : "Older read"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button type="button" onClick={() => setOpen(open === r.providerId ? null : r.providerId)} className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[#0C4B75] hover:underline">
                      Trust <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open === r.providerId ? "rotate-180" : ""}`} strokeWidth={2.5} />
                    </button>
                  </td>
                </tr>
                {open === r.providerId && (
                  <tr className="border-t border-gray-100 bg-gray-50/60">
                    <td colSpan={10} className="px-4 py-4">
                      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                        {([
                          ["Membership / add-on fee", r.membership],
                          ["Billing cycle", r.billing],
                          ["Cancellation", r.cancellation],
                          ["Refund policy", r.refund],
                          ["Pharmacy", r.pharmacy],
                        ] as const).map(([label, val]) => (
                          <div key={label}>
                            <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">{label}</dt>
                            <dd className={`mt-0.5 text-[13px] leading-snug ${/not in our verified data/i.test(val) ? "italic text-gray-400" : "text-gray-700"}`}>{val}</dd>
                          </div>
                        ))}
                        <FdaStatus r={r} />
                      </dl>
                      <p className="mt-3 text-[13px]">
                        <Link href={r.reviewHref} className="inline-flex items-center gap-1 font-semibold text-[#0C4B75] hover:underline">
                          Full {r.name} review and verification <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </Link>
                      </p>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="space-y-3 md:hidden">
        {view.map((r, i) => (
          <li key={r.providerId} className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex items-baseline justify-between gap-3">
              <Link href={r.reviewHref} className="text-[16px] font-bold text-[#191919]">
                <span className="mr-1 text-gray-400">{i + 1}.</span>{r.name}
              </Link>
              <span className="shrink-0 text-[16px] font-extrabold text-[#191919] [font-variant-numeric:tabular-nums]">{dHeadline(r)}</span>
            </div>
            <p className="mt-0.5 text-[12px] leading-snug text-gray-500">{dCaveat(r)}</p>
            <span className={`mt-2 inline-block w-fit rounded px-1.5 py-0.5 text-[10.5px] font-bold ${r.verifiedThisEdition ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
              {r.verifiedThisEdition ? "Verified this edition" : "Older read"} · {r.readLabel}
            </span>
            <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-gray-100 pt-3 [font-variant-numeric:tabular-nums]">
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">True monthly</dt><dd className="font-bold text-emerald-700">{money(dEffective(r))}</dd></div>
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">12-mo total</dt><dd className="font-bold text-[#191919]">{money(dTotal12(r))}</dd></div>
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">3-mo</dt><dd className="text-gray-700">{money(dTotal3(r))}</dd></div>
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">6-mo</dt><dd className="text-gray-700">{money(dTotal6(r))}</dd></div>
            </dl>
            <p className="mt-2 text-[12px] text-gray-500">{r.billing}{r.addonAnnual > 0 ? ` · incl. ${usd(r.addonAnnual)}/yr fee` : ""}</p>
            <details className="group mt-2 border-t border-gray-100 pt-2">
              <summary className="flex cursor-pointer list-none items-center gap-1 text-[13px] font-semibold text-[#0C4B75] [&::-webkit-details-marker]:hidden">
                Trust details <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" strokeWidth={2.5} />
              </summary>
              <dl className="mt-2 space-y-2">
                {([
                  ["Membership / add-on fee", r.membership],
                  ["Billing cycle", r.billing],
                  ["Cancellation", r.cancellation],
                  ["Refund policy", r.refund],
                  ["Pharmacy", r.pharmacy],
                ] as const).map(([label, val]) => (
                  <div key={label}>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-gray-400">{label}</dt>
                    <dd className={`text-[13px] leading-snug ${/not in our verified data/i.test(val) ? "italic text-gray-400" : "text-gray-700"}`}>{val}</dd>
                  </div>
                ))}
                <FdaStatus r={r} />
              </dl>
              <p className="mt-2 text-[13px]">
                <Link href={r.reviewHref} className="inline-flex items-center gap-1 font-semibold text-[#0C4B75] hover:underline">
                  Full {r.name} review <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </Link>
              </p>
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
