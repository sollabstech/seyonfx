"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Bitcoin } from "lucide-react";

type SymbolKey = "BTC USD" | "XAUUSD" | "EURUSD" | "GBPUSD" | "USDJPY";

type Market = { value: number; change: number; min: number; max: number; seed: number; dp: number };

// Indicative figures for the chart demo. Connect a market-data API for live prices.
// dp = decimal places shown for the price and the chart's price axis.
const MARKETS: Record<SymbolKey, Market> = {
  "BTC USD": { value: 98420.5, change: 1245.3, min: 95000, max: 99000, seed: 7, dp: 2 },
  XAUUSD: { value: 4212.35, change: 18.6, min: 4140, max: 4220, seed: 19, dp: 2 },
  EURUSD: { value: 1.1648, change: 0.0032, min: 1.156, max: 1.166, seed: 31, dp: 4 },
  GBPUSD: { value: 1.3425, change: 0.0041, min: 1.334, max: 1.344, seed: 47, dp: 4 },
  USDJPY: { value: 152.84, change: 0.62, min: 151.6, max: 153.2, seed: 53, dp: 2 },
};

/* ── Pill icons (drawn in currentColor so they turn black on the active gold pill) ── */

function GoldBars() {
  return (
    <svg viewBox="0 0 32 24" aria-hidden className="h-[20px] w-[27px] sm:h-[22px] sm:w-[30px]" fill="currentColor">
      <path d="M10.5 3.5h11l1.5 8H9z" />
      <path d="M2.5 13h11l1.5 8H1z" />
      <path d="M18.5 13h11l1.5 8H17z" />
    </svg>
  );
}

function PairIcon({ a, b }: { a: string; b: string }) {
  return (
    <svg viewBox="0 0 34 30" aria-hidden className="h-[22px] w-[25px] sm:h-[26px] sm:w-[30px]">
      <g fill="currentColor" fontFamily="inherit" fontWeight="700" fontSize="16">
        <text x="1" y="14">{a}</text>
        <text x="19" y="28.5">{b}</text>
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15.5 4.2c5.2-1.2 9.6.9 11.4 6.4" />
        <path d="m24.3 9.4 2.7 2.1 1.5-3.2" />
        <path d="M18 26.4c-5.3 1.1-9.6-1-11.4-6.4" />
        <path d="m9.2 21.3-2.7-2.1L5 22.4" />
      </g>
    </svg>
  );
}

const ICONS: Record<SymbolKey, ReactNode> = {
  "BTC USD": <Bitcoin aria-hidden className="size-[20px] sm:size-[24px]" strokeWidth={2.6} />,
  XAUUSD: <GoldBars />,
  EURUSD: <PairIcon a="€" b="$" />,
  GBPUSD: <PairIcon a="£" b="$" />,
  USDJPY: <PairIcon a="¥" b="$" />,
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

const fmt = (v: number, dp: number) =>
  v.toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });
// Axis labels: whole numbers for big prices, full precision for FX rates.
const fmtAxis = (v: number, dp: number) => fmt(v, v >= 1000 ? 0 : dp);

export default function MarketAnalysis() {
  const [active, setActive] = useState<SymbolKey>("BTC USD");
  const d = MARKETS[active];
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
    <div className="min-w-0 rounded-xl border border-white/[0.09] bg-[#0b0b0b] p-4 sm:p-5">
      {/* Mobile: one swipeable row. sm+: pills wrap onto as many rows as they need. */}
      <div
        role="tablist"
        aria-label="Market"
        className="-mx-4 flex gap-2.5 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:px-0 xl:flex-nowrap xl:gap-2.5 [&::-webkit-scrollbar]:hidden"
      >
        {(Object.keys(MARKETS) as SymbolKey[]).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={active === k}
            onClick={() => setActive(k)}
            className={`glow-t glow-b relative inline-flex h-[40px] shrink-0 items-center justify-center gap-2 rounded-full border-[1.5px] px-4 text-[13.5px] font-bold tracking-wide whitespace-nowrap transition-all duration-300 sm:h-[46px] sm:min-w-[136px] sm:gap-2.5 sm:px-5 sm:text-[15.5px] xl:min-w-0 xl:flex-1 xl:px-2 2xl:text-[16.5px] ${
              active === k
                ? "btn-gold border-[#ffe9a0] text-[#0a0a0a] shadow-[0_0_22px_rgba(255,200,70,0.45)]"
                : "border-gold/90 bg-[#060606] text-white shadow-[0_0_14px_rgba(212,175,55,0.2)] hover:border-gold-bright hover:shadow-[0_0_20px_rgba(255,200,70,0.35)]"
            }`}
          >
            <span className={active === k ? "text-[#0a0a0a]" : "text-gold-bright"}>{ICONS[k]}</span>
            {k}
          </button>
        ))}
      </div>

      <div className="mt-3 grid items-end gap-2 md:grid-cols-[190px_1fr] md:gap-4">
        <div key={active} className="animate-page-in pb-2 md:pb-6">
          <p className="text-[16px] font-medium text-white">{active}</p>
          <p className="mt-0.5 text-[34px] leading-tight font-semibold text-white sm:text-[38px]">{fmt(d.value, d.dp)}</p>
          <p className="mt-1 flex items-center gap-2 text-[17px] font-medium text-up">
            <span aria-hidden className="inline-block size-0 border-x-[8px] border-b-[12px] border-x-transparent border-b-up" />
            +{fmt(d.change, d.dp)} (+{pct.toFixed(2)}%)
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
                {fmtAxis(t, d.dp)}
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
