import {
  Landmark,
  TrendingUp,
  Activity,
  ShieldCheck,
  QrCode,
  ArrowUpRight,
  Globe2,
  ArrowLeftRight,
  Users,
} from 'lucide-react';
import { NetworkDataset } from '../../types/treasury';
import { ModuleId, PillarId } from '../../types/superapp';
import { formatUsd } from '../../utils/formatters';
import { CashFlowChart } from '../CashFlowChart';
import { MultiSigWidget } from '../MultiSigWidget';
import { TransactionLedger } from '../TransactionLedger';

interface OverviewViewProps {
  dataset: NetworkDataset;
  onApproveMultiSig: (id: string) => void;
  onRejectMultiSig: (id: string) => void;
  onOpenNewPayout?: () => void;
  onOpenQuickPay?: () => void;
  onOpenVerifiedReserve?: () => void;
  onNavigateModule?: (pillar: PillarId, module: ModuleId) => void;
  reserveRatioPct?: number;
}

export function OverviewView({
  dataset,
  onApproveMultiSig,
  onRejectMultiSig,
  onOpenNewPayout,
  onOpenQuickPay,
  onOpenVerifiedReserve,
  onNavigateModule,
  reserveRatioPct = 102.42,
}: OverviewViewProps) {
  const kpis = [
    {
      label: 'Unified Balance',
      value: formatUsd(dataset.unifiedBalance),
      subtext: dataset.unifiedBalanceDelta,
      icon: Landmark,
      cardBg:
        'bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/70 dark:from-blue-950/35 dark:via-[#111827] dark:to-indigo-950/25',
      iconWrap: 'bg-blue-100 text-[#2563EB] dark:bg-blue-500/20 dark:text-blue-400',
      subColor: 'text-[#2563EB] dark:text-blue-400',
      sparkStroke: '#2563EB',
      sparkPoints: '0,22 18,18 36,20 54,13 72,15 90,7 108,4',
    },
    {
      label: '30D Net Flow',
      value: `+${formatUsd(dataset.netFlow30d)}`,
      subtext: dataset.netFlowDelta,
      icon: TrendingUp,
      cardBg:
        'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 dark:from-emerald-950/35 dark:via-[#111827] dark:to-teal-950/25',
      iconWrap: 'bg-emerald-100 text-[#059669] dark:bg-emerald-500/20 dark:text-emerald-400',
      subColor: 'text-[#059669] dark:text-emerald-400',
      sparkStroke: '#059669',
      sparkPoints: '0,24 18,21 36,16 54,19 72,11 90,9 108,3',
    },
    {
      label: 'Active Streams',
      value: String(dataset.activeStreamsCount),
      subtext: dataset.activeStreamsRunRate,
      icon: Activity,
      cardBg:
        'bg-gradient-to-br from-violet-50/90 via-white to-fuchsia-50/65 dark:from-violet-950/35 dark:via-[#111827] dark:to-fuchsia-950/20',
      iconWrap: 'bg-violet-100 text-[#7C3AED] dark:bg-violet-500/20 dark:text-violet-400',
      subColor: 'text-[#7C3AED] dark:text-violet-400',
      sparkStroke: '#7C3AED',
      sparkPoints: '0,18 18,16 36,15 54,12 72,12 90,8 108,6',
    },
    {
      label: 'Infra Uptime',
      value: dataset.infraUptime,
      subtext: dataset.infraSubtext,
      icon: ShieldCheck,
      cardBg:
        'bg-gradient-to-br from-amber-50/85 via-white to-orange-50/65 dark:from-amber-950/25 dark:via-[#111827] dark:to-orange-950/20',
      iconWrap: 'bg-amber-100 text-[#D97706] dark:bg-amber-500/20 dark:text-amber-400',
      subColor: 'text-[#059669] dark:text-emerald-400',
      sparkStroke: '#D97706',
      sparkPoints: '0,10 18,8 36,9 54,6 72,7 90,5 108,4',
    },
  ];

  const quickActions = [
    {
      label: 'Quick Pay / QR',
      icon: QrCode,
      onClick: () => onOpenQuickPay?.(),
    },
    {
      label: 'New Payout',
      icon: ArrowUpRight,
      onClick: () => onOpenNewPayout?.(),
    },
    {
      label: 'Remit FX',
      icon: Globe2,
      onClick: () => onNavigateModule?.('pay-money', 'global-remittance'),
    },
    {
      label: 'Spot DEX',
      icon: ArrowLeftRight,
      onClick: () => onNavigateModule?.('markets-credit', 'spot-dex'),
    },
    {
      label: 'Run Payroll',
      icon: Users,
      onClick: () => onNavigateModule?.('work-ops', 'global-payroll'),
    },
  ];

  const gaugePct = Math.min(100, (reserveRatioPct / 110) * 100);
  const circumference = 2 * Math.PI * 34;
  const strokeDashoffset = circumference * (1 - gaugePct / 100);

  return (
    <div className="space-y-6">
      {/* Row 1: Executive Hero Bento Strip */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        {/* Left 8 Cols: Cobalt-Indigo-Violet Treasury Command Card */}
        <section className="xl:col-span-8 rounded-2xl bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#6D28D9] p-6 text-white shadow-sm flex flex-col justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-blue-100/90">
                Consolidated Multi-Chain Treasury Liquidity
              </div>
              <div className="mt-1.5 font-mono tabular-nums text-3xl sm:text-4xl font-bold tracking-tight">
                {formatUsd(dataset.unifiedBalance)}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-blue-100">
                <span className="rounded-md bg-white/15 px-2 py-0.5 font-mono font-semibold text-white">
                  {dataset.unifiedBalanceDelta}
                </span>
                <span>Across Ethereum, Base, Arbitrum, Solana &amp; Polygon</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {quickActions.map((act) => {
                const Icon = act.icon;
                return (
                  <button
                    key={act.label}
                    type="button"
                    onClick={act.onClick}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 px-3 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-xs"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{act.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Multi-Color Liquidity Composition Strip */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-[11px] text-blue-100/90">
              <span>Asset Composition</span>
              <span className="font-mono">USDC 69% · ETH 21% · EURC 6% · PYUSD 4%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden flex gap-0.5 p-0.5">
              <div className="h-full rounded-l-full bg-[#38BDF8]" style={{ width: '69%' }} />
              <div className="h-full bg-[#A78BFA]" style={{ width: '21%' }} />
              <div className="h-full bg-[#34D399]" style={{ width: '6%' }} />
              <div className="h-full rounded-r-full bg-[#FBBF24]" style={{ width: '4%' }} />
            </div>
          </div>
        </section>

        {/* Right 4 Cols: Vibrant Emerald Proof-of-Reserve Card */}
        <section className="xl:col-span-4 rounded-2xl border border-[#059669]/30 dark:border-emerald-500/30 bg-gradient-to-br from-[#ECFDF5] via-[#FFFFFF] to-[#F0FDFA] dark:from-emerald-950/40 dark:via-[#111827] dark:to-teal-950/30 p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#059669]/12 dark:bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#059669] dark:text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Live Proof-of-Reserve</span>
              </span>
              <div className="font-mono tabular-nums text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] pt-1">
                {reserveRatioPct.toFixed(2)}%
              </div>
              <p className="text-xs text-[#065F46] dark:text-emerald-300/90">
                Fully collateralized by T-Bills, USDC &amp; qualified cold MPC
              </p>
            </div>

            {/* Radial Backing Gauge */}
            <svg viewBox="0 0 84 84" className="h-20 w-20 shrink-0 -rotate-90" aria-hidden="true">
              <circle
                cx="42"
                cy="42"
                r="34"
                fill="none"
                className="stroke-[#D1FAE5] dark:stroke-emerald-950"
                strokeWidth="7"
              />
              <circle
                cx="42"
                cy="42"
                r="34"
                fill="none"
                stroke="#059669"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
          </div>

          <button
            type="button"
            onClick={() => onOpenVerifiedReserve?.()}
            className="h-9 w-full rounded-lg bg-[#059669] hover:bg-[#047857] text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Inspect Custodian Attestations
          </button>
        </section>
      </div>

      {/* Row 2: 4-Card Colorful Sparkline KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className={`rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] p-5 ${kpi.cardBg}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#4B5563] dark:text-[#94A3B8]">
                  {kpi.label}
                </span>
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${kpi.iconWrap}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-3 flex items-end justify-between gap-3">
                <div>
                  <div className="font-mono tabular-nums text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                    {kpi.value}
                  </div>
                  <div className={`mt-1 text-xs font-semibold ${kpi.subColor}`}>
                    {kpi.subtext}
                  </div>
                </div>

                {/* Mini Sparkline */}
                <svg viewBox="0 0 110 28" className="h-7 w-24 shrink-0 overflow-visible" aria-hidden="true">
                  <polyline
                    fill="none"
                    stroke={kpi.sparkStroke}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={kpi.sparkPoints}
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 3: Cash-Flow Chart (8 cols) + Multi-Sig Pending Approvals (4 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-8 flex flex-col [&>section]:flex-1">
          <CashFlowChart seriesByRange={dataset.cashFlowSeries} />
        </div>
        <div className="xl:col-span-4 flex flex-col [&>section]:flex-1">
          <MultiSigWidget
            proposals={dataset.multiSigProposals}
            onApprove={onApproveMultiSig}
            onReject={onRejectMultiSig}
          />
        </div>
      </div>

      {/* Row 4: Filterable Transaction Ledger */}
      <TransactionLedger transactions={dataset.transactions} />
    </div>
  );
}
