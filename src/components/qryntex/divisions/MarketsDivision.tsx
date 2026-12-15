import { useState } from 'react';
import {
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Layers,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import {
  DivisionId,
  MarketAssetRecord,
  MarketsSubView,
  NetworkEnv,
  PreflightRequest,
} from '../../../types/qryntex';
import { MARKET_ASSETS } from '../../../data/qryntexData';
import {
  CapabilityBadge,
  DataSourceBanner,
  EmptyState,
  HonestBoundaryNotice,
  SectionHeader,
  TooltipHint,
} from '../DesignSystem';
import {
  AssetInteractiveChart,
  BaseLiquidityBreakdownChart,
} from '../Infographics';
import { formatUsd } from '../../../utils/formatters';

interface MarketsDivisionProps {
  subView: MarketsSubView;
  onChangeSubView: (view: MarketsSubView) => void;
  networkEnv: NetworkEnv;
  watchlist: string[];
  onToggleWatchlist: (symbol: string) => void;
  qryntexTestBalance: number;
  onRequestPreflight: (req: PreflightRequest) => void;
  onOpenGuide: (guideId: string) => void;
  onNavigate: (division: DivisionId, subView?: string) => void;
}

export function MarketsDivision({
  subView,
  onChangeSubView,
  networkEnv,
  watchlist,
  onToggleWatchlist,
  qryntexTestBalance,
  onRequestPreflight,
  onOpenGuide,
  onNavigate,
}: MarketsDivisionProps) {
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | MarketAssetRecord['category']>('ALL');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('ETH');
  const [watchlistOnly, setWatchlistOnly] = useState(false);
  const [dexPair, setDexPair] = useState('QRYN-test / USDC-test');
  const [dexInputAmt, setDexInputAmt] = useState('150');

  const filteredAssets = MARKET_ASSETS.filter((a) => {
    if (categoryFilter !== 'ALL' && a.category !== categoryFilter) return false;
    if (watchlistOnly && !watchlist.includes(a.symbol)) return false;
    return true;
  });

  const activeAsset =
    MARKET_ASSETS.find((a) => a.symbol === selectedSymbol) ?? MARKET_ASSETS[0];

  const isMainnetRO = networkEnv === 'base-mainnet';

  const triggerTestnetDexPreflight = () => {
    const parsedAmt = Math.max(1, parseFloat(dexInputAmt) || 0);
    if (isMainnetRO) {
      onRequestPreflight({
        title: 'Base Mainnet DEX Inspection Only',
        capability: 'READ ONLY',
        networkLabel: 'Base Mainnet (Read-Only)',
        summary:
          'Qryntex displays Base Mainnet liquidity and routing metrics in read-only mode. Order execution is disabled on Mainnet.',
        parameters: [
          { label: 'Selected Venue', value: dexPair },
          { label: 'Mode', value: 'Read-Only Inspection' },
        ],
        estimatedCost: 'Blocked (Read-Only)',
        warnings: ['Switch to Base Sepolia in the bottom environment selector to practice testnet swaps.'],
        confirmLabel: 'Understood',
        onConfirm: () => {},
      });
      return;
    }

    onRequestPreflight({
      title: 'Base Sepolia DEX Swap Experiment',
      capability: 'TESTNET',
      networkLabel: 'Base Sepolia Testnet (Experimental)',
      summary:
        'Review illustrative swap routing parameters on Base Sepolia. Testnet tokens have zero monetary value.',
      parameters: [
        { label: 'Experimental Pair', value: dexPair },
        { label: 'Input Amount', value: `${parsedAmt.toFixed(2)} QRYN-test` },
        { label: 'Illustrative Slippage Cap', value: '0.50%' },
        { label: 'Estimated Output', value: `${(parsedAmt * 0.997).toFixed(2)} USDC-test (Sample)` },
      ],
      estimatedCost: '~0.00014 Sepolia ETH (Testnet Gas)',
      warnings: [
        'Base Sepolia pools are experimental test environments with no live market price discovery.',
        'Qryntex is not a regulated exchange or broker-dealer.',
      ],
      confirmLabel: 'Confirm Testnet Experiment',
      onConfirm: () => {},
    });
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="03. Markets · Ecosystem Assets, Stablecoins & DeFi Research"
        description="Inspect Base market structure, interactive price and volume trajectories, stablecoin reserve attestation disclosures, tokenized RWA research, and DeFi liquidity."
        capability={subView === 'defi-explorer' && !isMainnetRO ? 'TESTNET' : 'READ ONLY'}
        context="Illustrative Sample Feed · Base Mainnet Read-Only"
        guideId="markets-intelligence"
        onOpenGuide={onOpenGuide}
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('intelligence', 'data-quality')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111A2E] px-3 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#3B82F6] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Inspect Data Quality</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#3B82F6]" />
          </button>
        }
      />

      <div className="flex flex-wrap gap-1.5 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-3">
        {[
          { id: 'overview', label: 'Markets Overview' },
          { id: 'explorer-detail', label: 'Asset Explorer & Detail' },
          { id: 'portfolio', label: 'Portfolio Context' },
          { id: 'defi-explorer', label: 'DeFi, Liquidity & DEX Explorer' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubView(tab.id as MarketsSubView)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subView === tab.id
                ? 'bg-[#2563EB] text-white'
                : 'border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] text-[#475569] dark:text-[#94A3B8]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <DataSourceBanner
        source="Illustrative Base L2 Read-Only Indexer + Issuer Research Notes"
        freshness="1–4 mins ago (Daily NAV for OUSG)"
        coverageNote="Sample dataset for workflow demonstration · Not investment advice"
      />

      {subView === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-7">
              <BaseLiquidityBreakdownChart
                assets={MARKET_ASSETS}
                onSelectAsset={(sym) => {
                  setSelectedSymbol(sym);
                  onChangeSubView('explorer-detail');
                }}
              />
            </div>

            <div className="xl:col-span-5 grid grid-cols-1 gap-4">
              <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#64748B]">Watched Assets (Local)</span>
                  <CapabilityBadge status="LOCAL" />
                </div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {watchlist.length} Tracked
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {watchlist.length > 0 ? watchlist.join(', ') : 'No assets starred yet'}
                </p>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#64748B]">Stablecoin &amp; RWA Notes</span>
                  <CapabilityBadge status="RESEARCH" />
                </div>
                <div className="font-mono tabular-nums text-lg font-semibold text-[#14B8A6]">
                  USDC · EURC · OUSG
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Native CCTP issuance verified on Base; OUSG KYC allowlists limit DEX liquidity.
                </p>
              </div>
            </div>
          </div>

          <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Base Ecosystem Coverage Snapshot (Sample)
              </h2>
              <button
                type="button"
                onClick={() => onChangeSubView('explorer-detail')}
                className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                Open Interactive Charts →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] text-[11px] font-semibold text-[#64748B]">
                    <th className="py-3 pl-6 pr-3">Asset</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3 text-right">Sample Price</th>
                    <th className="py-3 px-3 text-right">24h Delta</th>
                    <th className="py-3 px-3 text-right">Base Liquidity</th>
                    <th className="py-3 pl-3 pr-6">Coverage Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
                  {MARKET_ASSETS.map((asset) => (
                    <tr
                      key={asset.symbol}
                      onClick={() => {
                        setSelectedSymbol(asset.symbol);
                        onChangeSubView('explorer-detail');
                      }}
                      className="hover:bg-[#F8FAFC] dark:hover:bg-[#111A2E]/60 cursor-pointer"
                    >
                      <td className="py-3.5 pl-6 pr-3">
                        <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                          {asset.symbol}
                        </div>
                        <div className="text-[11px] text-[#64748B]">{asset.name}</div>
                      </td>
                      <td className="py-3.5 px-3 text-[#475569] dark:text-[#94A3B8]">
                        {asset.category}
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums font-semibold">
                        {formatUsd(asset.priceUsd)}
                      </td>
                      <td
                        className={`py-3.5 px-3 text-right font-mono tabular-nums font-semibold ${
                          asset.change24hPct >= 0 ? 'text-[#14B8A6]' : 'text-red-500'
                        }`}
                      >
                        {asset.change24hPct >= 0 ? '+' : ''}
                        {asset.change24hPct}%
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                        {formatUsd(asset.liquidityBaseUsd, true)}
                      </td>
                      <td className="py-3.5 pl-3 pr-6 text-[#64748B] dark:text-[#94A3B8]">
                        {asset.coverageNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {subView === 'explorer-detail' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <section className="xl:col-span-5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Asset Explorer
              </h2>
              <button
                type="button"
                onClick={() => setWatchlistOnly((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                  watchlistOnly
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-300'
                    : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B]'
                }`}
              >
                <Star className="h-3 w-3" />
                <span>Watchlist Only</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'L1 / L2', 'Stablecoin', 'DeFi', 'RWA Research'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F1F5F9] dark:bg-[#060911] text-[#64748B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredAssets.length === 0 ? (
              <EmptyState
                title="No assets match your filter"
                explanation="Clear the Watchlist Only toggle or choose ALL categories to inspect all sample assets."
                actionLabel="Reset Filters"
                onAction={() => {
                  setCategoryFilter('ALL');
                  setWatchlistOnly(false);
                }}
              />
            ) : (
              <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
                {filteredAssets.map((asset) => {
                  const isSelected = activeAsset.symbol === asset.symbol;
                  const isStarred = watchlist.includes(asset.symbol);
                  return (
                    <div
                      key={asset.symbol}
                      className={`flex items-center justify-between gap-3 py-3 px-2 rounded-lg transition-colors ${
                        isSelected
                          ? 'bg-[#2563EB]/8 dark:bg-[#2563EB]/15'
                          : 'hover:bg-[#F8FAFC] dark:hover:bg-[#111A2E]/60'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedSymbol(asset.symbol)}
                        className="flex-1 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            {asset.symbol}
                          </span>
                          <span className="text-[11px] text-[#64748B]">{asset.category}</span>
                        </div>
                        <div className="text-[11px] text-[#64748B]">{asset.name}</div>
                      </button>

                      <div className="flex items-center gap-3">
                        <div className="text-right font-mono tabular-nums text-xs">
                          <div className="font-semibold">{formatUsd(asset.priceUsd)}</div>
                          <div className={asset.change24hPct >= 0 ? 'text-[#14B8A6]' : 'text-red-500'}>
                            {asset.change24hPct >= 0 ? '+' : ''}
                            {asset.change24hPct}%
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleWatchlist(asset.symbol)}
                          aria-label={`Toggle watchlist for ${asset.symbol}`}
                          className="p-1 text-[#64748B] hover:text-amber-400 cursor-pointer"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              isStarred ? 'fill-amber-400 text-amber-400' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="xl:col-span-7 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {activeAsset.name} ({activeAsset.symbol})
                  </h2>
                  <CapabilityBadge status="READ ONLY" context="Sample Feed" />
                </div>
                <p className="text-xs text-[#64748B] mt-1">
                  Source: {activeAsset.source} · Freshness: {activeAsset.freshness}
                </p>
              </div>
              <div className="text-right font-mono tabular-nums">
                <div className="text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatUsd(activeAsset.priceUsd)}
                </div>
                <div
                  className={`inline-flex items-center gap-1 text-xs font-semibold ${
                    activeAsset.change24hPct >= 0 ? 'text-[#14B8A6]' : 'text-red-500'
                  }`}
                >
                  {activeAsset.change24hPct >= 0 ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  )}
                  <span>{activeAsset.change24hPct}% (24h Sample)</span>
                </div>
              </div>
            </div>

            {/* Interactive SVG Chart with Volume Histogram & Hover Crosshair */}
            <AssetInteractiveChart asset={activeAsset} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] p-4 space-y-2 border border-[#E2E8F0] dark:border-[#1E293B]">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    Top-10 Holder Concentration
                    <TooltipHint text="Percentage of sampled supply held by the top 10 observed addresses. Exchange or bridge custody wallets may inflate concentration." />
                  </span>
                  <span className="font-mono font-bold text-[#3B82F6]">
                    {activeAsset.holdersTop10Pct}%
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden flex">
                  <div
                    className="h-full bg-[#3B82F6]"
                    style={{ width: `${Math.min(100, activeAsset.holdersTop10Pct)}%` }}
                  />
                  <div
                    className="h-full bg-[#14B8A6]/40"
                    style={{ width: `${Math.max(0, 100 - activeAsset.holdersTop10Pct)}%` }}
                  />
                </div>
                <div className="flex justify-between font-mono text-[10.5px] text-[#64748B]">
                  <span>Top 10: {activeAsset.holdersTop10Pct}%</span>
                  <span>Remaining Float: {(100 - activeAsset.holdersTop10Pct).toFixed(1)}%</span>
                </div>
                <p className="text-[11px] text-[#64748B]">{activeAsset.issuerOrChainNote}</p>
              </div>

              <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] p-4 space-y-2 border border-[#E2E8F0] dark:border-[#1E293B]">
                <div className="flex items-center gap-1.5 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
                  <span>Coverage &amp; Limitations Note</span>
                </div>
                <p className="text-[11.5px] text-[#475569] dark:text-[#94A3B8]">
                  {activeAsset.coverageNote}
                </p>
                <div className="font-mono text-[11px] text-[#64748B]">
                  Base Liquidity: {formatUsd(activeAsset.liquidityBaseUsd, true)} · MCap:{' '}
                  {formatUsd(activeAsset.marketCapUsd, true)}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {subView === 'portfolio' && (
        <div className="space-y-6">
          <HonestBoundaryNotice
            title="Portfolio Separation Guarantee"
            body="Qryntex strictly separates read-only Base Mainnet research snapshots from experimental Base Sepolia test balances. Testnet tokens have zero monetary value."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Base Sepolia Experimental Wallet
                </h2>
                <CapabilityBadge status="TESTNET" context="No Monetary Value" />
              </div>
              <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-semibold">QRYN-test</div>
                    <div className="text-[#64748B]">Experimental Workflow Token</div>
                  </div>
                  <div className="font-mono tabular-nums font-bold text-[#3B82F6]">
                    {qryntexTestBalance.toLocaleString()} QRYN-test
                  </div>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-semibold">USDC-test</div>
                    <div className="text-[#64748B]">Testnet Settlement Sample</div>
                  </div>
                  <div className="font-mono tabular-nums font-bold">2,500.00 USDC-test</div>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Base Mainnet Context (Sample Read-Only)
                </h2>
                <CapabilityBadge status="READ ONLY" />
              </div>
              <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-semibold">ETH (Canonical Base)</div>
                    <div className="text-[#64748B]">Sample Watch Address</div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="font-semibold">1.2500 ETH</div>
                    <div className="text-[#64748B]">{formatUsd(1.25 * 3420.5)}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-semibold">USDC (Native Base)</div>
                    <div className="text-[#64748B]">Sample Watch Address</div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="font-semibold">4,800.00 USDC</div>
                    <div className="text-[#64748B]">$4,800.00</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {subView === 'defi-explorer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#3B82F6]" />
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Base DeFi Venues &amp; Liquidity Inspection
                </h2>
              </div>
              <CapabilityBadge status="READ ONLY" />
            </div>

            <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
              {[
                {
                  protocol: 'Aerodrome Finance (Base)',
                  pool: 'ETH / USDC Volatile & Concentrated Pools',
                  tvl: '$482M (Sample)',
                  note: 'High Base DEX depth; gauge emissions require veAERO concentration check.',
                },
                {
                  protocol: 'Uniswap v3 (Base)',
                  pool: 'USDC / EURC 0.05% Tier',
                  tvl: '$29.4M (Sample)',
                  note: 'Concentrated FX stablecoin liquidity; monitor tick range utilization.',
                },
                {
                  protocol: 'Morpho Blue (Base Research)',
                  pool: 'ETH / USDC Lending Vaults',
                  tvl: '$194M (Sample)',
                  note: 'Curator risk parameters vary per market; inspect oracle dependencies.',
                },
              ].map((item) => (
                <div key={item.protocol} className="py-3.5 space-y-1">
                  <div className="flex items-center justify-between font-semibold">
                    <span className="text-[#0F172A] dark:text-[#F8FAFC]">{item.protocol}</span>
                    <span className="font-mono text-[#14B8A6]">{item.tvl}</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#3B82F6]">{item.pool}</div>
                  <p className="text-[#64748B] dark:text-[#94A3B8]">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                DEX Routing Experiment
              </h2>
              <CapabilityBadge status={isMainnetRO ? 'READ ONLY' : 'TESTNET'} />
            </div>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Practice reviewing pool depth, slippage caps, and preflight parameters before confirming any testnet swap.
            </p>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-medium mb-1">Experimental Pool Pair</label>
                <select
                  value={dexPair}
                  onChange={(e) => setDexPair(e.target.value)}
                  className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3"
                >
                  <option value="QRYN-test / USDC-test">QRYN-test / USDC-test</option>
                  <option value="ETH-test / QRYN-test">ETH-test / QRYN-test</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Test Input Amount</label>
                <input
                  type="number"
                  value={dexInputAmt}
                  onChange={(e) => setDexInputAmt(e.target.value)}
                  className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono"
                />
              </div>
              <button
                type="button"
                onClick={triggerTestnetDexPreflight}
                className="h-10 w-full rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white cursor-pointer"
              >
                {isMainnetRO ? 'Inspect Read-Only Route' : 'Review Testnet Swap Preflight'}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
