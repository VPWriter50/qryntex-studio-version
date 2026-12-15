import React, { useMemo, useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Award, Package, RefreshCw, RotateCcw, ShieldAlert, TrendingUp } from 'lucide-react';
import { DEFAULT_REGION_RULES, formatDisplayFiat } from '../../lib/config';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { ComplianceBadge, StatusTimeline } from '../ui/SharedPrimitives';

const SYNTH_COLORS = ['#4F46E5', '#0D9488', '#F59E0B', '#7C3AED', '#0891B2', '#64748B'];

export function PaperTradingModule() {
  const {
    identity,
    synthCashTusd,
    synthAssets,
    synthHoldings,
    regionFlags,
    displayCurrency,
    tradeSynthetic,
    tickSyntheticMarket,
    resetPaperCash,
  } = useOnChainOneStore();

  const [unitsMap, setUnitsMap] = useState<Record<string, string>>({});
  const status = (regionFlags[identity.region] ?? DEFAULT_REGION_RULES[identity.region]).paperTrading;

  const portfolioUsd = synthHoldings.reduce((sum, h) => {
    const asset = synthAssets.find((a) => a.symbol === h.symbol);
    return sum + (asset ? asset.priceUsd * h.units : 0);
  }, 0);

  const costBasisUsd = synthHoldings.reduce((sum, h) => sum + h.avgPriceUsd * h.units, 0);
  const totalPnlUsd = portfolioUsd - costBasisUsd;

  const allocationData = useMemo(() => {
    const slices = synthHoldings.map((h, idx) => {
      const asset = synthAssets.find((a) => a.symbol === h.symbol);
      return {
        name: h.symbol,
        value: Number(((asset ? asset.priceUsd : h.avgPriceUsd) * h.units).toFixed(2)),
        color: SYNTH_COLORS[idx % SYNTH_COLORS.length],
      };
    });
    if (synthCashTusd > 0) {
      slices.push({ name: 'tUSD Cash', value: Number(synthCashTusd.toFixed(2)), color: '#06B6D4' });
    }
    return slices;
  }, [synthHoldings, synthCashTusd, synthAssets]);

  return (
    <div className="space-y-6">
      {/* Colorful Hero Header — Zero-Pill Kicker */}
      <div className="rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 p-6 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-indigo-100">
              <span>PaperTradingSynthEngine · Zero-Risk Simulator</span>
              <span>·</span>
              <ComplianceBadge status={status} />
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Paper Trading & Synthetic Assets Sandbox
            </h1>
            <p className="text-xs text-indigo-100 max-w-2xl">
              Practice building balanced synthetic index & commodity allocations using virtual tUSD test cash with live market tick simulation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="rounded-xl border border-amber-300/40 bg-amber-500/20 px-3.5 py-2 text-xs font-semibold text-amber-100 inline-flex items-center gap-1.5 whitespace-nowrap">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>Simulated, no value, not securities</span>
            </div>
            <button
              type="button"
              onClick={tickSyntheticMarket}
              className="h-9 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 px-3.5 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Simulate Tick</span>
            </button>
            <button
              type="button"
              onClick={resetPaperCash}
              className="h-9 rounded-xl bg-white/15 border border-white/25 text-white hover:bg-white/25 px-3 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Cash</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-cyan-200/70 dark:border-cyan-500/30 bg-white dark:bg-slate-900 p-5">
          <div className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">Virtual Paper Cash</div>
          <div className="font-mono tabular-nums text-2xl font-bold mt-1 text-slate-900 dark:text-white">
            {synthCashTusd.toLocaleString('en-IN')} tUSD
          </div>
          <div className="font-mono tabular-nums text-xs text-teal-600 dark:text-teal-400 mt-0.5">
            ≈ {formatDisplayFiat(synthCashTusd * 84.5, displayCurrency)} (Sim)
          </div>
        </div>
        <div className="rounded-2xl border border-indigo-200/70 dark:border-indigo-500/30 bg-white dark:bg-slate-900 p-5">
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Synthetic Holdings & Unrealized P&L</div>
          <div className="font-mono tabular-nums text-2xl font-bold mt-1 text-slate-900 dark:text-white">
            ${portfolioUsd.toFixed(2)}{' '}
            <span className={`text-sm ${totalPnlUsd >= 0 ? 'text-teal-600 dark:text-teal-400' : 'text-red-500'}`}>
              ({totalPnlUsd >= 0 ? '+' : ''}${totalPnlUsd.toFixed(2)})
            </span>
          </div>
          <div className="font-mono tabular-nums text-xs text-teal-600 dark:text-teal-400 mt-0.5">
            ≈ {formatDisplayFiat(portfolioUsd * 84.5, displayCurrency)} (Sim)
          </div>
        </div>
        <div className="rounded-2xl border border-violet-200/70 dark:border-violet-500/30 bg-white dark:bg-slate-900 p-5">
          <div className="text-xs font-semibold text-violet-600 dark:text-violet-400">Weekly Challenge</div>
          <div className="text-sm font-bold mt-1 flex items-center gap-1.5 text-slate-900 dark:text-white">
            <Award className="h-4 w-4 text-violet-500 shrink-0" />
            <span>Diversified 3-Asset Sim (+200 pts)</span>
          </div>
          <div className="text-xs text-slate-500 mt-1">Rank #4 of 312 testnet participants</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <TrendingUp className="h-4 w-4 text-indigo-500" />
              <span>Simulated Synthetic Market Feed</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Mutable Oracle Feed (Sim)</span>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {synthAssets.map((a) => {
              const u = parseFloat(unitsMap[a.symbol] ?? '1') || 1;
              return (
                <div key={a.symbol} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">
                      {a.symbol} · <span className="font-normal text-slate-500">{a.name}</span>
                    </div>
                    <div className="font-mono tabular-nums text-slate-500 mt-0.5">
                      ${a.priceUsd.toFixed(2)} ·{' '}
                      <span className={a.changePct >= 0 ? 'text-teal-600 dark:text-teal-400 font-semibold' : 'text-red-500 font-semibold'}>
                        {a.changePct >= 0 ? '+' : ''}
                        {a.changePct}%
                      </span>
                      <span className="ml-2 text-[10px] font-sans text-slate-400">
                        · {a.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      type="number"
                      min="0.1"
                      step="0.5"
                      value={unitsMap[a.symbol] ?? '1'}
                      onChange={(e) => setUnitsMap((s) => ({ ...s, [a.symbol]: e.target.value }))}
                      className="w-16 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 font-mono tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => tradeSynthetic(a.symbol, 'Buy', u, a.priceUsd)}
                      className="h-8 rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Buy
                    </button>
                    <button
                      type="button"
                      onClick={() => tradeSynthetic(a.symbol, 'Sell', u, a.priceUsd)}
                      className="h-8 rounded-lg border border-slate-300 dark:border-slate-700 px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Sell
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* Synthetic Allocation Donut Chart */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Virtual Portfolio Allocation (tUSD + Synthetics)
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={42}
                    outerRadius={68}
                    paddingAngle={3}
                  >
                    {allocationData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => `$${Number(val ?? 0).toLocaleString('en-IN')}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
              {allocationData.map((s) => (
                <div key={s.name} className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-950 px-2.5 py-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold truncate">
                    <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                    {s.name}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500">${s.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="text-sm font-bold text-slate-900 dark:text-white">Your Synthetic Holdings & P&L</div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
              {synthHoldings.map((h) => {
                const live = synthAssets.find((a) => a.symbol === h.symbol)?.priceUsd ?? h.avgPriceUsd;
                const pnlUsd = (live - h.avgPriceUsd) * h.units;
                const pnlPct = h.avgPriceUsd > 0 ? ((live - h.avgPriceUsd) / h.avgPriceUsd) * 100 : 0;
                return (
                  <div key={h.symbol} className="py-2 flex items-center justify-between font-mono tabular-nums">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {h.symbol} ({h.units} units)
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Avg ${h.avgPriceUsd.toFixed(2)} · Live ${live.toFixed(2)}
                      </div>
                    </div>
                    <span className={pnlUsd >= 0 ? 'text-teal-600 dark:text-teal-400 font-semibold' : 'text-red-500 font-semibold'}>
                      {pnlUsd >= 0 ? '+' : ''}${pnlUsd.toFixed(2)} ({pnlPct >= 0 ? '+' : ''}{pnlPct.toFixed(1)}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <div className="text-sm font-bold text-slate-900 dark:text-white">Paper-Trading Leaderboard (Testnet)</div>
            {[
              ['#1 @priya.onchain', '+14.8% (Sim)'],
              ['#2 @rohan.onchain', '+11.2% (Sim)'],
              ['#3 @ananya.design', '+9.4% (Sim)'],
              [`#4 @${identity.username}`, `${totalPnlUsd >= 0 ? '+' : ''}$${totalPnlUsd.toFixed(2)} (You)`],
            ].map(([name, ret]) => (
              <div key={name} className="flex justify-between text-xs font-mono tabular-nums py-1">
                <span>{name}</span>
                <span className="text-teal-600 dark:text-teal-400 font-semibold">{ret}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SupplyChainModule() {
  const {
    supplyInvoices,
    displayCurrency,
    createSupplyInvoice,
    fundSupplyInvoice,
    settleSupplyInvoice,
  } = useOnChainOneStore();

  const [role, setRole] = useState<'Exporter' | 'Financier' | 'Buyer'>('Exporter');
  const [buyerHandle, setBuyerHandle] = useState('dubai.retail');
  const [faceVal, setFaceVal] = useState('1500');
  const [discountVal, setDiscountVal] = useState('1440');
  const [dueDate, setDueDate] = useState('2027-02-01');

  const totalFace = supplyInvoices.reduce((s, i) => s + i.faceValueTusd, 0);
  const fundedCount = supplyInvoices.filter((i) => i.status === 'Funded by Financier').length;
  const settledCount = supplyInvoices.filter((i) => i.status === 'Settled by Buyer').length;

  return (
    <div className="space-y-6">
      {/* Colorful Hero Header — Zero-Pill Kicker */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-amber-600 p-6 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-blue-100">
              3-Role Tokenized Trade Finance Demo · Exporter · Financier · Buyer
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Supply Chain Invoice Finance Demo
            </h1>
            <p className="text-xs text-blue-100 max-w-2xl">
              Switch roles between Exporter, Financier, and Buyer to trace tokenized invoice minting, upfront discount funding, and due-date auto-settlement.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-white/25 bg-black/20 p-1 self-start lg:self-center">
            {(['Exporter', 'Financier', 'Buyer'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`h-8 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  role === r ? 'bg-white text-indigo-700 shadow-sm' : 'text-white/85 hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Active Role View', val: role, accent: 'text-indigo-600 dark:text-indigo-400' },
          { label: 'Total Tokenized Value', val: `${totalFace.toLocaleString('en-IN')} tUSD`, accent: 'text-blue-600 dark:text-blue-400' },
          { label: 'Financier Funded', val: `${fundedCount} Invoices`, accent: 'text-amber-600 dark:text-amber-400' },
          { label: 'Buyer Auto-Settled', val: `${settledCount} Invoices`, accent: 'text-teal-600 dark:text-teal-400' },
        ].map((k) => (
          <div key={k.label} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-[11px] font-medium text-slate-500">{k.label}</div>
            <div className={`font-mono tabular-nums text-lg font-bold mt-1 ${k.accent}`}>{k.val}</div>
          </div>
        ))}
      </div>

      {role === 'Exporter' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Package className="h-4 w-4 text-indigo-500" />
            <span>Create On-Chain Export Invoice (Role: Exporter)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              value={buyerHandle}
              onChange={(e) => setBuyerHandle(e.target.value)}
              placeholder="Buyer @handle"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
            />
            <input
              type="number"
              value={faceVal}
              onChange={(e) => setFaceVal(e.target.value)}
              placeholder="Face value tUSD"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono tabular-nums"
            />
            <input
              type="number"
              value={discountVal}
              onChange={(e) => setDiscountVal(e.target.value)}
              placeholder="Discount price tUSD"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono tabular-nums"
            />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
            />
          </div>
          <button
            type="button"
            onClick={() =>
              createSupplyInvoice(
                buyerHandle.replace(/^@/, ''),
                parseFloat(faceVal) || 1000,
                parseFloat(discountVal) || 960,
                dueDate
              )
            }
            className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Mint On-Chain Invoice
          </button>
        </div>
      )}

      <div className="space-y-4">
        {supplyInvoices.map((inv) => {
          const stepIdx =
            inv.status === 'Created' ? 0 : inv.status === 'Funded by Financier' ? 1 : 3;
          const yieldPct = (((inv.faceValueTusd - inv.discountPriceTusd) / inv.discountPriceTusd) * 100).toFixed(2);
          return (
            <div
              key={inv.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-base font-bold text-slate-900 dark:text-white">
                    Invoice {inv.id} · Exporter @{inv.exporterHandle} → Buyer @{inv.buyerHandle}
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-500 mt-0.5">
                    Face Value: {inv.faceValueTusd} tUSD ({formatDisplayFiat(inv.faceValueTusd * 84.5, displayCurrency)}) · Discount Offer: {inv.discountPriceTusd} tUSD (+{yieldPct}% Sim Yield) · Due: {inv.dueDate}
                  </div>
                </div>
                <div className="flex gap-2">
                  {role === 'Financier' && inv.status === 'Created' && (
                    <button
                      type="button"
                      onClick={() => fundSupplyInvoice(inv.id)}
                      className="h-9 rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Fund Discount ({inv.discountPriceTusd} tUSD)
                    </button>
                  )}
                  {role === 'Buyer' && inv.status === 'Funded by Financier' && (
                    <button
                      type="button"
                      onClick={() => settleSupplyInvoice(inv.id)}
                      className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Auto-Settle Face Value ({inv.faceValueTusd} tUSD)
                    </button>
                  )}
                </div>
              </div>

              <StatusTimeline
                steps={['1. Minted by Exporter', '2. Funded by Financier', '3. Goods Delivered', '4. Buyer Settled']}
                currentIndex={stepIdx}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
