// ───── GLP-1 price-index visuals ─────
// Server-rendered inline SVG, no client JS. Every number is passed in from the
// page, which derives it from the verified price index (src/lib/price-index.ts),
// so the charts can never drift from the table beneath them.
//
// Two charts:
//   1. Monthly price by provider - grouped horizontal bars, semaglutide vs
//      tirzepatide, sorted by semaglutide price.
//   2. Compounded vs brand-name list price - a log-scale range comparison that
//      shows how far below brand list the compounded market sits.
//
// Palette: site blue for semaglutide, a warm orange for tirzepatide, neutral
// grey for the brand-name range. Value labels sit outside the bars in high-
// contrast ink, so the fills carry hue, not text.

const SEMA = "#0C4B75";
const TIRZ = "#D8701C";
const BRAND = "#94A3B3";

export type ProviderBar = {
  name: string;
  s: number;
  sFrom?: boolean;
  t: number | null;
  tFrom?: boolean;
};

export type PriceStats = {
  providerCount: number;
  semaN: number;
  semaMin: number;
  semaMax: number;
  semaMed: number;
  semaSpread: string;
  tirzN: number;
  tirzMin: number;
  tirzMax: number;
  tirzMed: number;
  tirzSpread: string;
  brandMin: number;
  brandMax: number;
};

export type BrandBand = {
  label: string;
  comp: [number, number];
  brand: [number, number];
  brandName: string;
  color: string;
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

function StatTiles({ s }: { s: PriceStats }) {
  const tiles = [
    { k: "Providers tracked", v: String(s.providerCount), sub: "compounded GLP-1 sellers" },
    { k: "Semaglutide / mo", v: `${usd(s.semaMin)}–${usd(s.semaMax)}`, sub: `median ${usd(s.semaMed)} · ≈${s.semaSpread}× spread` },
    { k: "Tirzepatide / mo", v: `${usd(s.tirzMin)}–${usd(s.tirzMax)}`, sub: `median ${usd(s.tirzMed)} · ≈${s.tirzSpread}× spread` },
    { k: "Brand list / mo", v: `${usd(s.brandMin)}–${usd(s.brandMax)}`, sub: "Wegovy · Zepbound · Ozempic" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {tiles.map((t) => (
        <div key={t.k} className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="text-[12px] font-medium text-gray-500">{t.k}</div>
          <div className="mt-1.5 text-[20px] font-extrabold text-[#191919] [font-variant-numeric:tabular-nums] sm:text-[23px]">{t.v}</div>
          <div className="mt-1 text-[12px] text-gray-500">{t.sub}</div>
        </div>
      ))}
    </div>
  );
}

function Legend({ items }: { items: { c: string; label: string }[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-gray-600">
      {items.map((it) => (
        <span key={it.label} className="inline-flex items-center gap-2">
          <i className="inline-block h-3 w-3 rounded-[3px]" style={{ background: it.c }} />
          {it.label}
        </span>
      ))}
    </div>
  );
}

function ProviderSpreadChart({ rows }: { rows: ProviderBar[] }) {
  const W = 772, leftW = 150, rightPad = 92, top = 34, rowH = 42, barH = 14, gap = 5, bottom = 14;
  const H = top + rows.length * rowH + bottom;
  const plotW = W - leftW - rightPad, maxX = 300;
  const x = (v: number) => leftW + (v / maxX) * plotW;
  const ticks = [0, 50, 100, 150, 200, 250, 300];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMinYMin meet" role="img"
      aria-label={`Monthly compounded semaglutide and tirzepatide price at ${rows.length} telehealth providers, from $35 at the low end to $299 at the high end.`}
      className="block h-auto w-full">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} y1={top - 6} x2={x(t)} y2={H - bottom} stroke="#E5E9EE" strokeWidth={1} />
          <text x={x(t)} y={top - 12} textAnchor="middle" fill="#8A94A1" fontSize={12}>${t}</text>
        </g>
      ))}
      {rows.map((p, i) => {
        const yc = top + i * rowH;
        const ys = yc + (rowH - 2 * barH - gap) / 2;
        const yt = ys + barH + gap;
        return (
          <g key={p.name}>
            <text x={leftW - 10} y={yc + rowH / 2} textAnchor="end" dominantBaseline="middle" fill="#191919" fontSize={12} fontWeight={600}>{p.name}</text>
            <rect x={leftW} y={ys} width={Math.max(2, x(p.s) - leftW)} height={barH} rx={4} fill={SEMA} />
            <text x={x(p.s) + 7} y={ys + barH - 2} fill="#191919" fontSize={12.5} fontWeight={600} className="[font-variant-numeric:tabular-nums]">{p.sFrom ? "from " : ""}{usd(p.s)}</text>
            {p.t != null && (
              <>
                <rect x={leftW} y={yt} width={Math.max(2, x(p.t) - leftW)} height={barH} rx={4} fill={TIRZ} />
                <text x={x(p.t) + 7} y={yt + barH - 2} fill="#191919" fontSize={12.5} fontWeight={600} className="[font-variant-numeric:tabular-nums]">{p.tFrom ? "from " : ""}{usd(p.t)}</text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function BrandCompareChart({ bands }: { bands: BrandBand[] }) {
  const W = 760, leftW = 112, rightPad = 20, top = 24, rowH = 86, bottom = 46;
  const H = top + bands.length * rowH + bottom;
  const plotW = W - leftW - rightPad, lo = 30, hi = 2000;
  const lx = (v: number) => leftW + ((Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo))) * plotW;
  const ticks = [30, 50, 100, 300, 1000, 2000];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMinYMin meet" role="img"
      aria-label="Compounded price range against brand-name list price on a logarithmic scale; compounded plans start at a small fraction of brand list."
      className="block h-auto w-full">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={lx(t)} y1={top - 2} x2={lx(t)} y2={H - bottom + 2} stroke="#E5E9EE" strokeWidth={1} />
          <text x={lx(t)} y={H - bottom + 20} textAnchor="middle" fill="#8A94A1" fontSize={12}>${t.toLocaleString()}</text>
        </g>
      ))}
      <text x={W - rightPad} y={H - 6} textAnchor="end" fill="#8A94A1" fontSize={12} fontStyle="italic">monthly price · log scale</text>
      {bands.map((r, i) => {
        const yc = top + i * rowH;
        const bh = 16;
        const yComp = yc + 8, yBrand = yc + 8 + bh + 10;
        const cx1 = lx(r.comp[0]), cx2 = lx(r.comp[1]);
        const bx1 = lx(r.brand[0]), bx2 = lx(r.brand[1]);
        return (
          <g key={r.label}>
            <text x={leftW - 10} y={yc + rowH / 2 - 6} textAnchor="end" dominantBaseline="middle" fill="#191919" fontSize={13} fontWeight={700}>{r.label}</text>
            <rect x={cx1} y={yComp} width={Math.max(3, cx2 - cx1)} height={bh} rx={4} fill={r.color} />
            <text x={cx2 + 7} y={yComp + bh - 3} fill="#191919" fontSize={12.5} fontWeight={600} className="[font-variant-numeric:tabular-nums]">{usd(r.comp[0])}–{usd(r.comp[1])}</text>
            <rect x={bx1} y={yBrand} width={Math.max(3, bx2 - bx1)} height={bh} rx={4} fill={BRAND} />
            <text x={bx1 - 7} y={yBrand + bh - 3} textAnchor="end" fill="#191919" fontSize={12.5} fontWeight={600} className="[font-variant-numeric:tabular-nums]">{r.brandName} {usd(r.brand[0])}–{usd(r.brand[1])}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function Glp1PriceCharts({ rows, stats, bands }: { rows: ProviderBar[]; stats: PriceStats; bands: BrandBand[] }) {
  return (
    <div>
      <StatTiles s={stats} />

      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
        <h3 className="text-[16px] font-bold text-[#191919]">Monthly price by provider</h3>
        <p className="mt-1 max-w-[640px] text-[13px] leading-relaxed text-gray-500">
          Compounded semaglutide and tirzepatide, headline monthly price at each provider, sorted by
          semaglutide price. &ldquo;From&rdquo; marks an advertised starting rate.
        </p>
        <Legend items={[{ c: SEMA, label: "Compounded semaglutide" }, { c: TIRZ, label: "Compounded tirzepatide" }]} />
        <div className="mt-3 overflow-x-auto"><ProviderSpreadChart rows={rows} /></div>
      </div>

      <div className="mt-5 rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
        <h3 className="text-[16px] font-bold text-[#191919]">Compounded vs. brand-name list price</h3>
        <p className="mt-1 max-w-[640px] text-[13px] leading-relaxed text-gray-500">
          The compounded range against brand-name manufacturer list prices, on a logarithmic scale
          because the gap is large. Brand products are FDA-approved; compounded products are not.
        </p>
        <Legend items={[{ c: SEMA, label: "Compounded range" }, { c: BRAND, label: "Brand-name list range" }]} />
        <div className="mt-3 overflow-x-auto"><BrandCompareChart bands={bands} /></div>
      </div>
    </div>
  );
}
