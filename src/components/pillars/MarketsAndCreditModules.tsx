import { useState } from 'react';
import {
  ArrowLeftRight,
  FlaskConical,
  CopyCheck,
  TrendingUp,
  BadgePercent,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import {
  INITIAL_COPY_VAULTS,
  INITIAL_CREDIT_POOLS,
  INITIAL_YIELD_VAULTS,
} from '../../data/superappData';
import { CopyVault, CreditPool, ModuleId, YieldVault } from '../../types/superapp';
import { formatUsd } from '../../utils/formatters';

interface MarketsAndCreditModulesProps {
  activeModule: ModuleId;
  onNotifyActivity: (title: string, amountUsd: number) => void;
}

const PAPER_ASSETS = [
  { symbol: 'OUSG', name: 'Ondo Short-Term US Gov Bond', price: 108.42, changePct: '+0.04%' },
  { symbol: 'NVDAx', name: 'Tokenized NVIDIA Equity', price: 142.85, changePct: '+2.34%' },
  { symbol: 'PAXG', name: 'Paxos Tokenized Gold', price: 2684.2, changePct: '+0.61%' },
  { symbol: 'ETH', name: 'Ethereum Spot Index', price: 3420.0, changePct: '+1.85%' },
];

export function MarketsAndCreditModules({
  activeModule,
  onNotifyActivity,
}: MarketsAndCreditModulesProps) {
  // 12. Spot DEX state
  const [dexMode, setDexMode] = useState<'lite' | 'pro'>('lite');
  const [dexSide, setDexSide] = useState<'buy' | 'sell'>('buy');
  const [dexPair, setDexPair] = useState<'ETH / USDC' | 'BTC / USDC' | 'SOL / USDC'>('ETH / USDC');
  const [dexInputUsd, setDexInputUsd] = useState('15000');
  const [dexSlippage, setDexSlippage] = useState('0.10%');
  const [dexNotice, setDexNotice] = useState<string | null>(null);

  // 13. Paper Trading Sandbox state
  const [paperCash, setPaperCash] = useState(64250);
  const [paperPositions, setPaperPositions] = useState<
    { symbol: string; units: number; avgEntry: number }[]
  >([
    { symbol: 'OUSG', units: 200, avgEntry: 107.9 },
    { symbol: 'NVDAx', units: 95, avgEntry: 136.5 },
  ]);
  const [paperAsset, setPaperAsset] = useState('NVDAx');
  const [paperQty, setPaperQty] = useState('15');

  // 14. Copy Vaults state
  const [copyVaults, setCopyVaults] = useState<CopyVault[]>(INITIAL_COPY_VAULTS);

  // 15. Yield Vaults state
  const [yieldVaults, setYieldVaults] = useState<YieldVault[]>(INITIAL_YIELD_VAULTS);

  // 16. Credit Lending state
  const [creditPools, setCreditPools] = useState<CreditPool[]>(INITIAL_CREDIT_POOLS);

  if (activeModule === 'spot-dex') {
    const pairPrice =
      dexPair === 'ETH / USDC' ? 3420.0 : dexPair === 'BTC / USDC' ? 98450.0 : 218.4;
    const baseTicker = dexPair.split(' / ')[0];
    const amtUsd = Math.max(0, parseFloat(dexInputUsd) || 0);
    const outUnits = amtUsd / pairPrice;

    const asks = [
      { price: (pairPrice * 1.0012).toFixed(2), size: '14.20', total: '$48,622' },
      { price: (pairPrice * 1.0008).toFixed(2), size: '9.85', total: '$33,714' },
      { price: (pairPrice * 1.0003).toFixed(2), size: '22.40', total: '$76,631' },
    ];
    const bids = [
      { price: (pairPrice * 0.9997).toFixed(2), size: '18.10', total: '$61,883' },
      { price: (pairPrice * 0.9992).toFixed(2), size: '31.50', total: '$107,643' },
      { price: (pairPrice * 0.9986).toFixed(2), size: '12.00', total: '$40,982' },
    ];

    const executeDex = () => {
      if (!(amtUsd > 0)) return;
      onNotifyActivity(`Spot DEX ${dexSide.toUpperCase()} ${dexPair}`, amtUsd);
      setDexNotice(
        `Filled ${outUnits.toFixed(4)} ${baseTicker} @ ${formatUsd(pairPrice)} (MEV Protected)`
      );
      setTimeout(() => setDexNotice(null), 3200);
    };

    return (
      <div className="space-y-6">
        {dexNotice && (
          <div className="flex items-center gap-2 rounded-xl border border-[#059669]/30 bg-[#ECFDF5] dark:bg-emerald-500/10 px-4 py-3 text-xs font-medium text-[#059669] dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            <span>{dexNotice}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Lite / Pro Institutional Spot DEX
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
              Zero-gas intent routing in Lite mode or live CLOB orderbook execution in Pro mode.
            </p>
          </div>

          <div className="inline-flex rounded-lg bg-[#F3F4F6] dark:bg-[#1E293B] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setDexMode('lite')}
              className={`rounded-md px-3.5 py-1.5 cursor-pointer ${
                dexMode === 'lite'
                  ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#2563EB] dark:text-[#60A5FA] shadow-xs'
                  : 'text-[#6B7280] dark:text-[#94A3B8]'
              }`}
            >
              Lite Swap
            </button>
            <button
              type="button"
              onClick={() => setDexMode('pro')}
              className={`rounded-md px-3.5 py-1.5 cursor-pointer ${
                dexMode === 'pro'
                  ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#2563EB] dark:text-[#60A5FA] shadow-xs'
                  : 'text-[#6B7280] dark:text-[#94A3B8]'
              }`}
            >
              Pro Orderbook
            </button>
          </div>
        </div>

        {dexMode === 'lite' ? (
          <div className="max-w-lg mx-auto rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Instant Intent Swap
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#059669] dark:text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>MEV Shield On</span>
              </span>
            </div>

            <div className="space-y-3">
              <div className="rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#090D16] p-3.5">
                <div className="flex justify-between text-xs text-[#6B7280] mb-1">
                  <span>Pay (USDC)</span>
                  <span>Slippage: {dexSlippage}</span>
                </div>
                <input
                  type="number"
                  value={dexInputUsd}
                  onChange={(e) => setDexInputUsd(e.target.value)}
                  className="w-full bg-transparent font-mono tabular-nums text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none"
                />
              </div>

              <div className="rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#090D16] p-3.5">
                <div className="flex justify-between text-xs text-[#6B7280] mb-1">
                  <span>Receive Market</span>
                  <select
                    value={dexPair}
                    onChange={(e) => setDexPair(e.target.value as typeof dexPair)}
                    className="bg-transparent font-semibold text-[#2563EB] focus:outline-none"
                  >
                    <option value="ETH / USDC">ETH / USDC</option>
                    <option value="BTC / USDC">BTC / USDC</option>
                    <option value="SOL / USDC">SOL / USDC</option>
                  </select>
                </div>
                <div className="font-mono tabular-nums text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {outUnits.toFixed(4)} {baseTicker}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>Max Slippage</span>
              <div className="flex gap-1.5">
                {['0.05%', '0.10%', '0.50%'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setDexSlippage(s)}
                    className={`rounded px-2 py-0.5 font-mono cursor-pointer ${
                      dexSlippage === s
                        ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold'
                        : 'bg-[#F3F4F6] dark:bg-[#1E293B]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={executeDex}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" />
              <span>Execute Swap · {formatUsd(amtUsd)}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-5 rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  CLOB Depth · {dexPair}
                </span>
                <span className="font-mono tabular-nums text-xs font-semibold text-[#2563EB]">
                  Mid {formatUsd(pairPrice)}
                </span>
              </div>

              <div className="space-y-1 font-mono tabular-nums text-xs">
                <div className="grid grid-cols-3 text-[11px] text-[#6B7280] pb-1">
                  <span>Price (USDC)</span>
                  <span className="text-right">Size ({baseTicker})</span>
                  <span className="text-right">Notional</span>
                </div>
                {asks.map((a) => (
                  <div key={a.price} className="grid grid-cols-3 py-1 text-red-600 dark:text-red-400">
                    <span>{a.price}</span>
                    <span className="text-right">{a.size}</span>
                    <span className="text-right text-[#6B7280] dark:text-[#94A3B8]">{a.total}</span>
                  </div>
                ))}
                <div className="border-y border-[#E5E7EB] dark:border-[#1E293B] py-1.5 text-center font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Spread: $0.45 (0.01%)
                </div>
                {bids.map((b) => (
                  <div key={b.price} className="grid grid-cols-3 py-1 text-[#059669] dark:text-emerald-400">
                    <span>{b.price}</span>
                    <span className="text-right">{b.size}</span>
                    <span className="text-right text-[#6B7280] dark:text-[#94A3B8]">{b.total}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="lg:col-span-7 rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <select
                  value={dexPair}
                  onChange={(e) => setDexPair(e.target.value as typeof dexPair)}
                  className="h-9 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  <option value="ETH / USDC">ETH / USDC</option>
                  <option value="BTC / USDC">BTC / USDC</option>
                  <option value="SOL / USDC">SOL / USDC</option>
                </select>

                <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#F3F4F6] dark:bg-[#1E293B] p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setDexSide('buy')}
                    className={`rounded-md px-4 py-1 cursor-pointer ${
                      dexSide === 'buy' ? 'bg-[#059669] text-white' : 'text-[#6B7280]'
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    type="button"
                    onClick={() => setDexSide('sell')}
                    className={`rounded-md px-4 py-1 cursor-pointer ${
                      dexSide === 'sell' ? 'bg-red-600 text-white' : 'text-[#6B7280]'
                    }`}
                  >
                    Sell
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#6B7280] mb-1">
                    Order Value (USDC)
                  </label>
                  <input
                    type="number"
                    value={dexInputUsd}
                    onChange={(e) => setDexInputUsd(e.target.value)}
                    className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 font-mono tabular-nums text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B7280] mb-1">
                    Estimated Fill ({baseTicker})
                  </label>
                  <div className="flex items-center h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#090D16] px-3 font-mono tabular-nums text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {outUnits.toFixed(4)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={executeDex}
                className={`h-10 w-full rounded-lg text-xs font-semibold text-white cursor-pointer ${
                  dexSide === 'buy' ? 'bg-[#059669] hover:bg-[#047857]' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                Place {dexSide.toUpperCase()} Market Order · {formatUsd(amtUsd)}
              </button>
            </section>
          </div>
        )}
      </div>
    );
  }

  if (activeModule === 'paper-trading-sandbox') {
    const selectedMeta = PAPER_ASSETS.find((a) => a.symbol === paperAsset) ?? PAPER_ASSETS[0];
    const qty = Math.max(0, parseFloat(paperQty) || 0);
    const orderCost = qty * selectedMeta.price;

    const holdingsValue = paperPositions.reduce((sum, pos) => {
      const m = PAPER_ASSETS.find((a) => a.symbol === pos.symbol);
      return sum + pos.units * (m?.price ?? pos.avgEntry);
    }, 0);
    const totalEquity = paperCash + holdingsValue;

    const handlePaperTrade = (side: 'buy' | 'sell') => {
      if (!(qty > 0)) return;
      if (side === 'buy') {
        if (orderCost > paperCash) return;
        setPaperCash((c) => c - orderCost);
        setPaperPositions((prev) => {
          const existing = prev.find((p) => p.symbol === paperAsset);
          if (!existing) return [...prev, { symbol: paperAsset, units: qty, avgEntry: selectedMeta.price }];
          const newUnits = existing.units + qty;
          const newAvg = (existing.units * existing.avgEntry + orderCost) / newUnits;
          return prev.map((p) => (p.symbol === paperAsset ? { ...p, units: newUnits, avgEntry: newAvg } : p));
        });
      } else {
        const existing = paperPositions.find((p) => p.symbol === paperAsset);
        if (!existing || existing.units < qty) return;
        setPaperCash((c) => c + orderCost);
        setPaperPositions((prev) =>
          prev
            .map((p) => (p.symbol === paperAsset ? { ...p, units: p.units - qty } : p))
            .filter((p) => p.units > 0.0001)
        );
      }
    };

    return (
      <div className="space-y-6">
        {/* Violet Sandbox Mode Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#7C3AED]/30 bg-[#F5F3FF] dark:bg-[#7C3AED]/10 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7C3AED] text-white">
              <FlaskConical className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Tokenized Asset Paper-Trading Sandbox
                </h2>
                <span className="rounded-full bg-[#7C3AED] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                  Simulation Mode
                </span>
              </div>
              <p className="text-xs text-[#5B21B6] dark:text-[#C4B5FD] mt-0.5">
                Practice allocating across tokenized US T-Bills, equities, and commodities with zero real capital risk.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 font-mono tabular-nums">
            <div>
              <div className="text-[11px] text-[#6D28D9] dark:text-[#C4B5FD]">Simulated Equity</div>
              <div className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                {formatUsd(totalEquity)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#6D28D9] dark:text-[#C4B5FD]">Available Cash</div>
              <div className="text-lg font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                {formatUsd(paperCash)}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Paper Order Ticket */}
          <section className="lg:col-span-5 rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Simulated RWA Order Ticket
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-1">
                  Tokenized Asset
                </label>
                <select
                  value={paperAsset}
                  onChange={(e) => setPaperAsset(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  {PAPER_ASSETS.map((a) => (
                    <option key={a.symbol} value={a.symbol}>
                      {a.symbol} — {a.name} ({formatUsd(a.price)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-1">
                  Units ({paperAsset})
                </label>
                <input
                  type="number"
                  min="1"
                  value={paperQty}
                  onChange={(e) => setPaperQty(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 font-mono tabular-nums text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                />
              </div>

              <div className="flex justify-between text-xs pt-1">
                <span className="text-[#6B7280]">Estimated Order Notional</span>
                <span className="font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatUsd(orderCost)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => handlePaperTrade('buy')}
                disabled={orderCost > paperCash}
                className="h-10 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-45 text-xs font-semibold text-white cursor-pointer"
              >
                Simulate Buy
              </button>
              <button
                type="button"
                onClick={() => handlePaperTrade('sell')}
                className="h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] text-xs font-semibold text-[#374151] dark:text-[#CBD5E1] hover:bg-[#F9FAFB] dark:hover:bg-[#1E293B] cursor-pointer"
              >
                Simulate Sell
              </button>
            </div>
          </section>

          {/* Simulated Holdings */}
          <section className="lg:col-span-7 rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E5E7EB] dark:border-[#1E293B]">
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Simulated Portfolio Positions
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A]/60 text-[11.5px] font-semibold text-[#6B7280]">
                    <th className="py-3 pl-6 pr-3">Asset</th>
                    <th className="py-3 px-3 text-right">Units</th>
                    <th className="py-3 px-3 text-right">Mark Price</th>
                    <th className="py-3 px-3 text-right">Market Value</th>
                    <th className="py-3 pl-3 pr-6 text-right">Unrealized P&amp;L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#1E293B] text-[13px]">
                  {paperPositions.map((pos) => {
                    const meta = PAPER_ASSETS.find((a) => a.symbol === pos.symbol);
                    const mark = meta?.price ?? pos.avgEntry;
                    const value = pos.units * mark;
                    const pnl = (mark - pos.avgEntry) * pos.units;
                    return (
                      <tr key={pos.symbol}>
                        <td className="py-3.5 pl-6 pr-3">
                          <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{pos.symbol}</div>
                          <div className="text-xs text-[#6B7280]">{meta?.name}</div>
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono tabular-nums">{pos.units}</td>
                        <td className="py-3.5 px-3 text-right font-mono tabular-nums">{formatUsd(mark)}</td>
                        <td className="py-3.5 px-3 text-right font-mono tabular-nums font-semibold">
                          {formatUsd(value)}
                        </td>
                        <td
                          className={`py-3.5 pl-3 pr-6 text-right font-mono tabular-nums font-semibold ${
                            pnl >= 0 ? 'text-[#059669]' : 'text-red-600'
                          }`}
                        >
                          {pnl >= 0 ? '+' : ''}
                          {formatUsd(pnl)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (activeModule === 'copy-trading-vaults') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Verified Copy-Trading Strategy Vaults
          </h2>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
            Mirror audited quantitative strategies with real-time on-chain drawdown limits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {copyVaults.map((vault) => (
            <section
              key={vault.id}
              className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#2563EB]">
                    <CopyCheck className="h-3.5 w-3.5" />
                    <span>{vault.riskTier}</span>
                  </span>
                  <span className="font-mono font-semibold text-[#059669]">
                    +{vault.roi90dPct}% (90D)
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-2">
                  {vault.manager}
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
                  {vault.strategyName}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 border-y border-[#E5E7EB] dark:border-[#1E293B] py-3 text-xs">
                <div>
                  <div className="text-[#6B7280]">Sharpe</div>
                  <div className="font-mono tabular-nums font-semibold mt-0.5">{vault.sharpe}</div>
                </div>
                <div>
                  <div className="text-[#6B7280]">Max DD</div>
                  <div className="font-mono tabular-nums font-semibold mt-0.5">-{vault.maxDrawdownPct}%</div>
                </div>
                <div>
                  <div className="text-[#6B7280]">My Stake</div>
                  <div className="font-mono tabular-nums font-semibold text-[#2563EB] mt-0.5">
                    {formatUsd(vault.myAllocationUsd, true)}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCopyVaults((prev) =>
                      prev.map((v) =>
                        v.id === vault.id ? { ...v, myAllocationUsd: v.myAllocationUsd + 5000 } : v
                      )
                    );
                    onNotifyActivity(`Allocated to ${vault.manager}`, 5000);
                  }}
                  className="flex-1 h-9 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white cursor-pointer"
                >
                  Allocate +$5K
                </button>
                {vault.myAllocationUsd > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setCopyVaults((prev) =>
                        prev.map((v) =>
                          v.id === vault.id
                            ? { ...v, myAllocationUsd: Math.max(0, v.myAllocationUsd - 5000) }
                            : v
                        )
                      )
                    }
                    className="h-9 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] px-3 text-xs font-medium cursor-pointer"
                  >
                    Withdraw
                  </button>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  if (activeModule === 'risk-yield-vaults') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Risk-Labeled Institutional Yield Vaults
          </h2>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
            Transparent separation between sovereign Treasury yields, delta-neutral basis, and LP strategies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {yieldVaults.map((yv) => (
            <section
              key={yv.id}
              className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      yv.riskGrade.startsWith('Tier A')
                        ? 'bg-[#ECFDF5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400'
                        : yv.riskGrade.startsWith('Tier B')
                        ? 'bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-400'
                        : 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400'
                    }`}
                  >
                    {yv.riskGrade}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums font-bold text-sm text-[#059669]">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {yv.apyPct}% APY
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-3">
                  {yv.name}
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
                  {yv.protocol} · {yv.underlying}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-[#E5E7EB] dark:border-[#1E293B] pt-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Vault TVL</span>
                  <span className="font-mono tabular-nums font-medium">{formatUsd(yv.tvlUsd, true)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Redemption Terms</span>
                  <span className="font-medium">{yv.lockup}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">My Position</span>
                  <span className="font-mono tabular-nums font-semibold text-[#2563EB]">
                    {formatUsd(yv.myDepositUsd)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setYieldVaults((prev) =>
                    prev.map((item) =>
                      item.id === yv.id
                        ? { ...item, myDepositUsd: item.myDepositUsd + 10000, tvlUsd: item.tvlUsd + 10000 }
                        : item
                    )
                  );
                  onNotifyActivity(`Deposited to ${yv.name}`, 10000);
                }}
                className="h-10 w-full rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white cursor-pointer"
              >
                Deposit +$10,000 USDC
              </button>
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 16. On-Chain Credit Score P2P Lending
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF6FF] dark:bg-[#2563EB]/15 text-[#2563EB]">
            <BadgePercent className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xs font-medium text-[#6B7280] dark:text-[#94A3B8]">
              Meridian On-Chain Credit Score
            </div>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="font-mono tabular-nums text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                784
              </span>
              <span className="font-mono text-xs text-[#6B7280]">/ 850 · Prime Tier AA</span>
            </div>
          </div>
        </div>
        <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] sm:text-right">
          <div>Unsecured Credit Line Unlocked: <strong className="font-mono text-[#059669]">$500,000</strong></div>
          <div>0 Late Settlements · 42 Verified Treasury Epochs</div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {creditPools.map((pool) => (
          <section
            key={pool.id}
            className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[#6B7280]">Score {pool.creditScore}</span>
                <span className="font-mono font-semibold text-[#059669]">{pool.aprPct}% APR</span>
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-2">
                {pool.borrower}
              </h3>
              <p className="text-xs text-[#6B7280] mt-0.5">
                {pool.sector} · {pool.termDays}D Term
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Pool Capacity</span>
                <span className="font-mono tabular-nums font-medium">{formatUsd(pool.poolSizeUsd, true)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Collateral Ratio</span>
                <span className="font-mono tabular-nums">{pool.collateralRatioPct}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#F3F4F6] dark:bg-[#1E293B] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#2563EB]"
                  style={{ width: `${pool.fundedPct}%` }}
                />
              </div>
              <div className="text-right font-mono text-[11px] text-[#6B7280]">
                {pool.fundedPct}% Funded
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setCreditPools((prev) =>
                  prev.map((p) =>
                    p.id === pool.id ? { ...p, fundedPct: Math.min(100, p.fundedPct + 5) } : p
                  )
                );
                onNotifyActivity(`Supplied P2P Credit (${pool.borrower})`, 25000);
              }}
              className="h-10 w-full rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white cursor-pointer"
            >
              Lend +$25,000 USDC
            </button>
          </section>
        ))}
      </div>
    </div>
  );
}
