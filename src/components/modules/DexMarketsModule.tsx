import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowLeftRight,
  Layers,
  Plus,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  ASSETS,
  AssetSymbol,
  DEFAULT_REGION_RULES,
  formatDisplayFiat,
  normalizeRegionCode,
  toInr,
} from '../../lib/config';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { ComplianceBadge } from '../ui/SharedPrimitives';

const PAIR_CURVES: Record<string, { label: string; unit: string; current: string; domain: [number, number]; series: { t: string; p: number }[] }> = {
  'tUSD/tINR': {
    label: 'tUSD / tINR (Simulated FX)',
    unit: '₹',
    current: '₹84.50',
    domain: [83.8, 84.7],
    series: [
      { t: 'Mon', p: 84.1 },
      { t: 'Tue', p: 84.25 },
      { t: 'Wed', p: 84.18 },
      { t: 'Thu', p: 84.4 },
      { t: 'Fri', p: 84.35 },
      { t: 'Sat', p: 84.48 },
      { t: 'Sun', p: 84.5 },
    ],
  },
  'tAED/tINR': {
    label: 'tAED / tINR (UAE Corridor)',
    unit: '₹',
    current: '₹23.00',
    domain: [22.7, 23.2],
    series: [
      { t: 'Mon', p: 22.85 },
      { t: 'Tue', p: 22.9 },
      { t: 'Wed', p: 22.92 },
      { t: 'Thu', p: 22.98 },
      { t: 'Fri', p: 22.95 },
      { t: 'Sat', p: 23.02 },
      { t: 'Sun', p: 23.0 },
    ],
  },
  'tETH/tUSD': {
    label: 'tETH / tUSD (Testnet Pair)',
    unit: '$',
    current: '$3,372.78',
    domain: [3240, 3440],
    series: [
      { t: 'Mon', p: 3280 },
      { t: 'Tue', p: 3315 },
      { t: 'Wed', p: 3290 },
      { t: 'Thu', p: 3348 },
      { t: 'Fri', p: 3395 },
      { t: 'Sat', p: 3360 },
      { t: 'Sun', p: 3372.78 },
    ],
  },
  'OCO/tUSD': {
    label: 'OCO / tUSD (Governance Sim)',
    unit: '$',
    current: '$0.1479',
    domain: [0.13, 0.16],
    series: [
      { t: 'Mon', p: 0.138 },
      { t: 'Tue', p: 0.141 },
      { t: 'Wed', p: 0.14 },
      { t: 'Thu', p: 0.144 },
      { t: 'Fri', p: 0.146 },
      { t: 'Sat', p: 0.149 },
      { t: 'Sun', p: 0.1479 },
    ],
  },
};

export function DexModule() {
  const {
    identity,
    balances,
    pools,
    dexOrders,
    stakedOco,
    regionFlags,
    displayCurrency,
    executeDexSwap,
    addDexLiquidity,
    removeDexLiquidity,
    placeDexOrder,
    fillDexOrder,
    cancelDexOrder,
  } = useOnChainOneStore();

  const [tab, setTab] = useState<'swap' | 'pools' | 'orders'>('swap');
  const [fromAsset, setFromAsset] = useState<AssetSymbol>('tUSD');
  const [toAsset, setToAsset] = useState<AssetSymbol>('tINR');
  const [amountIn, setAmountIn] = useState('100');
  const [slippage, setSlippage] = useState('0.5');
  const [swapping, setSwapping] = useState(false);
  const [chartPair, setChartPair] = useState<keyof typeof PAIR_CURVES>('tUSD/tINR');

  const [lpInput, setLpInput] = useState<Record<string, string>>({
    'pool-tusd-tinr': '100',
    'pool-taed-tinr': '200',
    'pool-teth-tusd': '0.1',
    'pool-oco-tusd': '100',
  });

  const [orderKind, setOrderKind] = useState<'Limit' | 'DCA'>('Limit');
  const [targetPrice, setTargetPrice] = useState('3250');

  const amtNum = parseFloat(amountIn) || 0;
  const ocoDiscountBps = stakedOco >= 500 ? 4 : 0;
  const feeBps = Math.max(4, 12 - ocoDiscountBps);

  const quoteOut = useMemo(() => {
    if (amtNum <= 0 || fromAsset === toAsset) return 0;
    const inUsd = amtNum * ASSETS[fromAsset].usdRate;
    const rawOut = inUsd / ASSETS[toAsset].usdRate;
    return Number((rawOut * (1 - feeBps / 10000)).toFixed(4));
  }, [amtNum, fromAsset, toAsset, feeBps]);

  const regCode = normalizeRegionCode(identity.region);
  const dexStatus = (regionFlags[regCode] ?? DEFAULT_REGION_RULES[regCode]).dexSwap;
  const activeCurve = PAIR_CURVES[chartPair];

  async function handleSwap() {
    if (fromAsset === toAsset || quoteOut <= 0) return;
    setSwapping(true);
    const routeLabel = `70% StableFX Pool + 30% Base Testnet AMM`;
    await executeDexSwap(fromAsset, toAsset, amtNum, quoteOut, routeLabel);
    setSwapping(false);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-600 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-indigo-100 mb-1">
            OnChainOneAMMAndFXRouter · Split-Route Aggregator · Fee: {feeBps} bps
          </div>
          <h1 className="font-display text-2xl font-bold">DEX, Stablecoin FX & Aggregator Router (Testnet)</h1>
          <p className="text-xs text-indigo-100 mt-1">
            Split-route swap engine, stablecoin FX curves (tUSD/tINR/tAED), executable limit/DCA orders, and simulated order book.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-white/15 px-3 py-1.5 rounded-xl shrink-0">
          <ComplianceBadge status={dexStatus} />
          <span className="font-mono font-semibold">
            Fee: {feeBps} bps {ocoDiscountBps > 0 ? `(OCO -${ocoDiscountBps} bps)` : ''}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'swap' as const, label: 'Swap & Split-Route' },
          { id: 'pools' as const, label: 'Liquidity & FX Pools' },
          { id: 'orders' as const, label: 'Limit / DCA & Order Book' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`h-9 rounded-xl px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              tab === t.id
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'swap' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Swap Tokens (Simulated)</span>
              <span>Slippage: {slippage}%</span>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Pay</span>
                <span className="font-mono tabular-nums">
                  Bal: {balances[fromAsset].toLocaleString('en-IN')} {fromAsset}
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={amountIn}
                  onChange={(e) => setAmountIn(e.target.value)}
                  className="flex-1 bg-transparent font-mono tabular-nums text-xl font-bold focus:outline-none"
                />
                <select
                  value={fromAsset}
                  onChange={(e) => setFromAsset(e.target.value as AssetSymbol)}
                  className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-xs font-bold"
                >
                  {(Object.keys(ASSETS) as AssetSymbol[]).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setFromAsset(toAsset);
                  setToAsset(fromAsset);
                }}
                aria-label="Invert pair"
                className="h-8 w-8 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Receive (Estimated)</span>
                <span className="font-mono tabular-nums">≈ {formatDisplayFiat(toInr(toAsset, quoteOut), displayCurrency)}</span>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 font-mono tabular-nums text-xl font-bold text-teal-600 dark:text-teal-400">
                  {quoteOut.toLocaleString('en-IN')}
                </div>
                <select
                  value={toAsset}
                  onChange={(e) => setToAsset(e.target.value as AssetSymbol)}
                  className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-xs font-bold"
                >
                  {(Object.keys(ASSETS) as AssetSymbol[]).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/30 p-3 text-xs space-y-1.5">
              <div className="font-semibold flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300">
                <Layers className="h-3.5 w-3.5" />
                <span>Aggregator Split-Route Infographic</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden flex">
                <div className="bg-indigo-600 h-full" style={{ width: '70%' }} />
                <div className="bg-teal-500 h-full" style={{ width: '30%' }} />
              </div>
              <div className="flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-300">
                <span>70% StableFX Pool</span>
                <span>30% Base Testnet AMM</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">Slippage:</span>
              {['0.1', '0.5', '1.0'].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSlippage(sp)}
                  className={`rounded-md px-2 py-1 font-mono cursor-pointer ${
                    slippage === sp
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  {sp}%
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={swapping || fromAsset === toAsset}
              onClick={handleSwap}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:opacity-95 disabled:opacity-50 text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {swapping ? 'Routing Swap...' : `Swap ${fromAsset} → ${toAsset}`}
            </button>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-bold">{activeCurve.label}</div>
                <div className="text-xs text-slate-500">7-day simulated reference oracle feed</div>
              </div>
              <div className="flex items-center gap-2">
                {Object.keys(PAIR_CURVES).map((pairKey) => (
                  <button
                    key={pairKey}
                    type="button"
                    onClick={() => setChartPair(pairKey as keyof typeof PAIR_CURVES)}
                    className={`h-7 rounded-md px-2 text-[11px] font-mono font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      chartPair === pairKey
                        ? 'bg-indigo-600 text-white'
                        : 'border border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    {pairKey}
                  </button>
                ))}
                <div className="font-mono tabular-nums text-base font-bold text-teal-600 dark:text-teal-400 pl-2">
                  {activeCurve.current}
                </div>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activeCurve.series}>
                  <XAxis dataKey="t" tick={{ fontSize: 11 }} stroke="#64748B" />
                  <YAxis domain={activeCurve.domain} tick={{ fontSize: 11 }} stroke="#64748B" />
                  <Tooltip />
                  <Area type="monotone" dataKey="p" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.18} strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'pools' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pools.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="text-base font-bold">
                  {p.tokenA} / {p.tokenB}
                </div>
                <span className="text-xs font-mono font-semibold text-teal-600 dark:text-teal-400">
                  {p.isStableFx ? 'Stablecoin FX' : 'AMM'} · {p.aprSimPct}% APR (Sim)
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono tabular-nums bg-slate-50 dark:bg-slate-950 p-3 rounded-xl">
                <div>Reserve A: {p.reserveA.toLocaleString('en-IN')} {p.tokenA}</div>
                <div>Reserve B: {p.reserveB.toLocaleString('en-IN')} {p.tokenB}</div>
              </div>
              <div className="text-xs font-mono text-slate-500">
                Your LP Shares: <strong className="text-slate-900 dark:text-white">{p.myLpShares}</strong>
              </div>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={lpInput[p.id] ?? '50'}
                  onChange={(e) => setLpInput((s) => ({ ...s, [p.id]: e.target.value }))}
                  className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() => addDexLiquidity(p.id, parseFloat(lpInput[p.id] || '0'))}
                  className="h-9 rounded-lg bg-indigo-600 text-white px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Add {p.tokenA}
                </button>
                {p.myLpShares > 0 && (
                  <button
                    type="button"
                    onClick={() => removeDexLiquidity(p.id)}
                    className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'orders' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="text-sm font-bold">Place Limit or DCA Order</div>
            <div className="flex gap-2">
              {(['Limit', 'DCA'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setOrderKind(k)}
                  className={`h-8 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    orderKind === k ? 'bg-indigo-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {k} Order
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <input
                type="number"
                value={amountIn}
                onChange={(e) => setAmountIn(e.target.value)}
                placeholder="tUSD Amount"
                className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono"
              />
              <input
                type="number"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                placeholder="Target USD Price"
                className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                placeDexOrder(orderKind, 'tUSD', 'tETH', parseFloat(amountIn) || 100, parseFloat(targetPrice) || 3250)
              }
              className="h-9 rounded-lg bg-teal-600 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Submit {orderKind} Order
            </button>

            <div className="divide-y divide-slate-200 dark:divide-slate-800 pt-2">
              {dexOrders.map((o) => (
                <div key={o.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div>
                    <div className="font-semibold">
                      {o.kind}: {o.amountIn} {o.fromAsset} → {o.toAsset}
                    </div>
                    <div className="text-slate-500">
                      Target @{o.targetPrice} · Status: {o.status}
                    </div>
                  </div>
                  {o.status === 'Open' ? (
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => fillDexOrder(o.id)}
                        className="h-7 rounded-md bg-teal-600 text-white px-2.5 text-[11px] font-sans font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Simulate Fill
                      </button>
                      <button
                        type="button"
                        onClick={() => cancelDexOrder(o.id)}
                        className="h-7 rounded-md border border-slate-300 dark:border-slate-700 px-2.5 text-[11px] font-sans font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <span className={o.status === 'Filled' ? 'text-teal-600 font-semibold' : 'text-slate-400'}>
                      {o.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="text-sm font-bold">Simulated Order Book (tETH / tUSD)</div>
            <div className="grid grid-cols-2 gap-4 text-xs font-mono tabular-nums">
              <div className="space-y-1">
                <div className="text-teal-600 font-bold">Bids (Buyers)</div>
                {[
                  ['3,370.50', '4.20 tETH'],
                  ['3,365.00', '8.80 tETH'],
                  ['3,358.25', '12.40 tETH'],
                ].map(([p, sz]) => (
                  <div key={p} className="flex justify-between bg-teal-500/8 px-2 py-1 rounded">
                    <span className="text-teal-700 dark:text-teal-300">{p}</span>
                    <span>{sz}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <div className="text-red-500 font-bold">Asks (Sellers)</div>
                {[
                  ['3,374.10', '3.10 tETH'],
                  ['3,379.80', '7.50 tETH'],
                  ['3,388.00', '15.00 tETH'],
                ].map(([p, sz]) => (
                  <div key={p} className="flex justify-between bg-red-500/8 px-2 py-1 rounded">
                    <span className="text-red-600 dark:text-red-400">{p}</span>
                    <span>{sz}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function MarketsExplorerModule() {
  const { markets, submitMarketListing } = useOnChainOneStore();
  const [watchlist, setWatchlist] = useState<string[]>(['tUSD', 'tINR', 'OCO']);
  const [selectedSymbol, setSelectedSymbol] = useState('OCO');
  const [sortBy, setSortBy] = useState<'marketCapUsd' | 'change24hPct'>('marketCapUsd');
  const [newSym, setNewSym] = useState('');
  const [newName, setNewName] = useState('');
  const [newAbout, setNewAbout] = useState('');

  const sorted = [...markets].sort((a, b) => b[sortBy] - a[sortBy]);
  const selected = markets.find((m) => m.symbol === selectedSymbol) ?? markets[0];
  const chartData = selected.sparkline.map((v, idx) => ({ day: `D${idx + 1}`, price: v }));
  const totalVol = markets.reduce((s, m) => s + m.volume24hUsd, 0);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-gradient-to-r from-teal-600 via-cyan-600 to-indigo-600 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-teal-100 mb-1">
            Verified Token Registry · Watchlist · 7-Day Trend Indexer
          </div>
          <h1 className="font-display text-2xl font-bold">Markets Explorer & Verified Registry</h1>
          <p className="text-xs text-teal-100 mt-1">
            Sortable testnet directory with watchlist, 7-day charts, verified badges, and project listing submission.
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={() => setSortBy('marketCapUsd')}
            className={`h-9 rounded-xl px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              sortBy === 'marketCapUsd' ? 'bg-white text-indigo-700 font-bold' : 'bg-white/15 border border-white/25'
            }`}
          >
            Sort: Market Cap
          </button>
          <button
            type="button"
            onClick={() => setSortBy('change24hPct')}
            className={`h-9 rounded-xl px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              sortBy === 'change24hPct' ? 'bg-white text-indigo-700 font-bold' : 'bg-white/15 border border-white/25'
            }`}
          >
            Sort: 24h %
          </button>
        </div>
      </div>

      {/* Markets KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-teal-600">Simulated 24h Volume</div>
          <div className="font-mono tabular-nums text-2xl font-bold mt-1">${(totalVol / 1e6).toFixed(2)}M</div>
        </div>
        <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-indigo-600">Watchlist Assets</div>
          <div className="font-mono tabular-nums text-2xl font-bold mt-1">{watchlist.length} Starred</div>
        </div>
        <div className="rounded-xl border border-violet-200 dark:border-violet-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-violet-600">Verified Listings</div>
          <div className="font-mono tabular-nums text-2xl font-bold mt-1">
            {markets.filter((m) => m.verified).length} / {markets.length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2 pr-2">Watch</th>
                <th className="py-2 pr-3">Asset</th>
                <th className="py-2 pr-3 text-right">Price (USD)</th>
                <th className="py-2 pr-3 text-right">24h %</th>
                <th className="py-2 text-right">24h Vol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {sorted.map((m) => {
                const watched = watchlist.includes(m.symbol);
                return (
                  <tr
                    key={m.symbol}
                    onClick={() => setSelectedSymbol(m.symbol)}
                    className={`cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 ${
                      selectedSymbol === m.symbol ? 'bg-indigo-50/40 dark:bg-indigo-950/20' : ''
                    }`}
                  >
                    <td className="py-3 pr-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() =>
                          setWatchlist((w) =>
                            w.includes(m.symbol) ? w.filter((x) => x !== m.symbol) : [...w, m.symbol]
                          )
                        }
                        className="cursor-pointer"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            watched ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    </td>
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-1.5 font-bold">
                        <span>{m.symbol}</span>
                        {m.verified && <ShieldCheck className="h-3.5 w-3.5 text-teal-500" />}
                        {m.isNew && (
                          <span className="text-[10px] text-indigo-600 font-semibold">NEW</span>
                        )}
                      </div>
                      <div className="text-slate-500">{m.name}</div>
                    </td>
                    <td className="py-3 pr-3 text-right font-mono tabular-nums font-semibold">
                      ${m.priceUsd.toLocaleString('en-US', { maximumFractionDigits: 4 })}
                    </td>
                    <td
                      className={`py-3 pr-3 text-right font-mono tabular-nums font-semibold ${
                        m.change24hPct >= 0 ? 'text-teal-600' : 'text-red-500'
                      }`}
                    >
                      {m.change24hPct >= 0 ? '+' : ''}
                      {m.change24hPct}%
                    </td>
                    <td className="py-3 text-right font-mono tabular-nums text-slate-500">
                      ${(m.volume24hUsd / 1e6).toFixed(2)}M
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-bold text-base">
                {selected.symbol} · {selected.name}
              </div>
              <span className="font-mono tabular-nums text-sm font-bold text-teal-600">
                ${selected.priceUsd}
              </span>
            </div>
            <p className="text-xs text-slate-500">{selected.about}</p>
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="#64748B" />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Tooltip />
                  <Area type="monotone" dataKey="price" stroke="#0D9488" fill="#0D9488" fillOpacity={0.18} strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Plus className="h-4 w-4 text-indigo-500" />
              <span>Submit Project for Listing</span>
            </div>
            <input
              type="text"
              value={newSym}
              onChange={(e) => setNewSym(e.target.value)}
              placeholder="Symbol (e.g. tSOL)"
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
            />
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Project Name"
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
            />
            <input
              type="text"
              value={newAbout}
              onChange={(e) => setNewAbout(e.target.value)}
              placeholder="Short summary (test-only)"
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (newSym.trim() && newName.trim()) {
                  submitMarketListing(newSym.trim(), newName.trim(), newAbout || 'Community testnet token');
                  setNewSym('');
                  setNewName('');
                  setNewAbout('');
                }
              }}
              className="w-full h-9 rounded-lg bg-indigo-600 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Submit to Testnet Registry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
