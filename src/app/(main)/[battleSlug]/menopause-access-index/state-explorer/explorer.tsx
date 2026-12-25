"use client";

import { useState } from "react";
import Link from "next/link";

export type ExplorerProvider = { id: string; name: string; reviewHref: string | null };
export type ExplorerRow = {
  code: string;
  name: string;
  kind: "state" | "district" | "territory";
  providers: ExplorerProvider[];
};

// The full jurisdiction -> provider mapping is rendered here, and this is a
// client component, so its FIRST render (the SSR HTML) already contains every
// jurisdiction and every confirmed provider. The <select> only narrows what is
// shown; with no JS, the complete list stays on the page and crawlable.
export function StateExplorer({ rows }: { rows: ExplorerRow[] }) {
  const [code, setCode] = useState("all");
  const shown = code === "all" ? rows : rows.filter((r) => r.code === code);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center">
        <label htmlFor="jurisdiction" className="text-[14px] font-semibold text-[#191919]">
          Pick a jurisdiction:
        </label>
        <select
          id="jurisdiction"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="h-[42px] rounded-lg border border-gray-300 bg-white px-3 text-[14px] text-[#191919] focus:border-[#7A3B6B] focus:outline-none focus:ring-1 focus:ring-[#7A3B6B] sm:w-[320px]"
        >
          <option value="all">All {rows.length} jurisdictions</option>
          {rows.map((r) => (
            <option key={r.code} value={r.code}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-[12px] uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3 font-semibold">Jurisdiction</th>
              <th className="px-4 py-3 font-semibold">Confirmed providers</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 align-top">
            {shown.map((r) => (
              <tr key={r.code}>
                <td className="px-4 py-3">
                  <span className="font-semibold text-[#191919]">{r.name}</span>
                  <span className="ml-1.5 text-[12px] text-gray-400">{r.code}</span>
                </td>
                <td className="px-4 py-3">
                  {r.providers.length === 0 ? (
                    <span className="text-gray-500">No provider confirmed yet</span>
                  ) : (
                    <span className="flex flex-wrap gap-x-2 gap-y-1">
                      {r.providers.map((p, i) => (
                        <span key={p.id} className="text-gray-700">
                          {p.reviewHref ? (
                            <Link href={p.reviewHref} className="font-medium text-[#7A3B6B] hover:underline">
                              {p.name}
                            </Link>
                          ) : (
                            p.name
                          )}
                          {i < r.providers.length - 1 ? "," : ""}
                        </span>
                      ))}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
