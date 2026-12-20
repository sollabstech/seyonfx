"use client";

import { useMemo, useState } from "react";

type IndexKey = "NIFTY 50" | "BANK NIFTY" | "SENSEX" | "FINNIFTY";

// Indicative figures for the chart demo. Connect a market-data API for live prices.
const INDICES: Record<IndexKey, { value: number; change: number; min: number; max: number; seed: number }> = {
  "NIFTY 50": { value: 22947.65, change: 128.4, min: 22200, max: 23000, seed: 7 },
  "BANK NIFTY": { value: 48215.3, change: 312.75, min: 47400, max: 48400, seed: 19 },
  SENSEX: { value: 75612.4, change: 402.15, min: 74600, max: 75800, seed: 31 },
  FINNIFTY: { value: 21486.9, change: 96.2, min: 21000, max: 21600, seed: 47 },
};

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Candle = { o: number; c: number; h: number; l: number };

function makeCandles(min: number, max: number, last: number, seed: number, n = 48): Candle[] {
  const r = rng(seed);
  const span = max - min;
  // shape of the move: rise, pull back, then a strong rally into the close (like the design)
  const path = [0.04, 0.36, 0.5, 0.22, 0.12, 0.32, 0.4, 0.62, 0.55, 0.72, 0.86, (last - min) / span];
  const out: Candle[] = [];
  let prev = min + path[0] * span;
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * (path.length - 1);
    const k = Math.floor(t);
    const f = t - k;
    const base = min + (path[k] + ((path[k + 1] ?? path[k]) - path[k]) * f) * span;
    const noise = (r() - 0.5) * span * 0.09;
    const c = i === n - 1 ? last : Math.min(max - span * 0.01, Math.max(min + span * 0.01, base + noise));
    const o = prev;
    const wick = span * (0.012 + r() * 0.03);
    out.push({ o, c, h: Math.max(o, c) + wick, l: Math.min(o, c) - wick * (0.6 + r()) });
    prev = c;
  }
  return out;
}

const fmt = (v: number) => v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtAxis = (v: number) => v.toLocaleString("en-US");

export default function MarketAnalysis() {
  const [active, setActive] = useState<IndexKey>("NIFTY 50");
  const d = INDICES[active];
  const candles = useMemo(() => makeCandles(d.min, d.max, d.value, d.seed, 44), [d]);
  const pct = (d.change / (d.value - d.change)) * 100;

  const W = 620;
  const H = 250;
  const padR = 74;
  const padT = 14;
  const padB = 22;
  const chartW = W - padR - 10;
  const y = (v: number) => padT + ((d.max - v) / (d.max - d.min)) * (H - padT - padB);
  const step = chartW / candles.length;
  const ticks = Array.from({ length: 5 }, (_, i) => d.max - ((d.max - d.min) / 4) * i);

  return (
    <div className="rounded-xl border border-white/[0.09] bg-[#0b0b0b] p-4 sm:p-5">
      <div role="tablist" aria-label="Market index" className="flex flex-wrap gap-2.5 sm:gap-3.5">
        {(Object.keys(INDICES) as IndexKey[]).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={active === k}
            onClick={() => setActive(k)}
            className={`h-[38px] rounded-md px-4 text-[13.5px] font-medium tracking-wide transition-all duration-300 sm:min-w-[118px] sm:text-[14.5px] ${
              active === k
                ? "btn-gold font-semibold"
                : "border border-white/10 bg-[#141414] text-white hover:border-gold/60 hover:text-gold-light"
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="mt-3 grid items-end gap-2 md:grid-cols-[190px_1fr] md:gap-4">
        <div key={active} className="animate-page-in pb-2 md:pb-6">
          <p className="text-[16px] font-medium text-white">{active}</p>
          <p className="mt-0.5 text-[34px] leading-tight font-semibold text-white sm:text-[38px]">{fmt(d.value)}</p>
          <p className="mt-1 flex items-center gap-2 text-[17px] font-medium text-up">
            <span aria-hidden className="inline-block size-0 border-x-[8px] border-b-[12px] border-x-transparent border-b-up" />
            +{fmt(d.change)} (+{pct.toFixed(2)}%)
          </p>
        </div>

        <svg
          key={`c-${active}`}
          viewBox={`0 0 ${W} ${H}`}
          className="animate-page-in h-auto w-full"
          role="img"
          aria-label={`${active} candlestick chart`}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={0} x2={chartW + 4} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,0.05)" />
              <text x={W - 4} y={y(t) + 6} textAnchor="end" fill="#e5e5e5" fontSize="16" fontFamily="inherit">
                {fmtAxis(Math.round(t))}
              </text>
            </g>
          ))}
          <line x1={chartW + 6} x2={chartW + 6} y1={padT - 6} y2={H - padB + 6} stroke="rgba(255,255,255,0.12)" />
          <line x1={0} x2={chartW + 6} y1={H - padB + 6} y2={H - padB + 6} stroke="rgba(255,255,255,0.12)" />
          {candles.map((c, i) => {
            const x = i * step + step / 2;
            const up = c.c >= c.o;
            const col = up ? "#22c55e" : "#ef4444";
            const top = y(Math.max(c.o, c.c));
            const bh = Math.max(2.5, Math.abs(y(c.o) - y(c.c)));
            return (
              <g key={i}>
                <line x1={x} x2={x} y1={y(c.h)} y2={y(c.l)} stroke={col} strokeWidth={1.4} />
                <rect x={x - step * 0.3} y={top} width={step * 0.6} height={bh} fill={col} rx={1} />
              </g>
            );
          })}
        </svg>
      </div>
      <p className="mt-1 text-right text-[11.5px] text-muted">Indicative chart for illustration · not live market data</p>
    </div>
  );
}
