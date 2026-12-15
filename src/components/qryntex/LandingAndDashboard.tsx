import { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  ArrowLeftRight,
  Briefcase,
  CandlestickChart,
  Microscope,
  Users,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import {
  ActivityNotification,
  CapabilityStatus,
  DealFlowRecord,
  DivisionId,
  LearningCampaign,
  NetworkEnv,
  PaymentWorkflowRecord,
} from '../../types/qryntex';
import { CONNECTED_JOURNEYS, MARKET_ASSETS } from '../../data/qryntexData';
import {
  CapabilityBadge,
  DataSourceBanner,
  HonestBoundaryNotice,
  SectionHeader,
} from './DesignSystem';
import {
  ArchitectureHubInfographic,
  BaseLiquidityBreakdownChart,
  CrossDivisionFlowDiagram,
} from './Infographics';
import { formatUsd } from '../../utils/formatters';

export function ProductLandingView({
  onNavigate,
  onOpenGuide,
}: {
  onNavigate: (division: DivisionId, subView?: string) => void;
  onOpenGuide: (guideId: string) => void;
}) {
  const divisions: {
    id: DivisionId;
    title: string;
    sub: string;
    badge: CapabilityStatus;
    icon: typeof ArrowLeftRight;
    desc: string;
    quickLinks: { label: string; subView: string }[];
  }[] = [
    {
      id: 'payments',
      title: '01. Payments',
      sub: 'QR, P2P, Remit Sim & Escrow',
      badge: 'SIMULATION',
      icon: ArrowLeftRight,
      desc: 'Test QR payment payloads, remittance spread models, split bills, recurring obligations, and Base Sepolia milestone escrows.',
      quickLinks: [
        { label: 'QR & P2P', subView: 'qr-p2p' },
        { label: 'Remit Model', subView: 'remittance-sim' },
        { label: 'Escrow & Swap', subView: 'escrow-recurring' },
      ],
    },
    {
      id: 'business',
      title: '02. Business',
      sub: 'DealFlow & Procurement',
      badge: 'LOCAL',
      icon: Briefcase,
      desc: 'Trace connected commercial workflows from Counterparty onboarding through RFQ, Quotation, PO, Delivery Evidence, and Reconciliation.',
      quickLinks: [
        { label: 'DealFlow (8 Stages)', subView: 'dealflow' },
        { label: 'Invoices & Payroll', subView: 'procurement-invoices' },
      ],
    },
    {
      id: 'markets',
      title: '03. Markets',
      sub: 'Assets, Stablecoins & DeFi',
      badge: 'READ ONLY',
      icon: CandlestickChart,
      desc: 'Inspect Base pool depth, 7-day sample trajectories, Top-10 holder concentration, stablecoin reserve notes, and RWA research.',
      quickLinks: [
        { label: 'Asset Explorer', subView: 'explorer-detail' },
        { label: 'Portfolio Split', subView: 'portfolio' },
        { label: 'DeFi & DEX', subView: 'defi-explorer' },
      ],
    },
    {
      id: 'identity-trust',
      title: '04. Identity & Trust',
      sub: 'Allowance Guard & Disclosures',
      badge: 'TESTNET',
      icon: ShieldCheck,
      desc: 'Inspect token spending permissions, revoke unlimited Base Sepolia approvals, manage local privacy, and read plain-language terms.',
      quickLinks: [
        { label: 'Approval Guard', subView: 'permissions' },
        { label: 'Trust Centre', subView: 'trust-disclaimers' },
        { label: 'User Guide', subView: 'user-guide' },
      ],
    },
    {
      id: 'intelligence',
      title: '05. Intelligence',
      sub: 'Evidence Graph & Sepolia Lab',
      badge: 'RESEARCH',
      icon: Microscope,
      desc: 'Separate primary source-backed facts from AI summaries and open questions, audit feed freshness, and test QRYN-test tokens.',
      quickLinks: [
        { label: 'Evidence Graph', subView: 'evidence-graph' },
        { label: 'Data Quality', subView: 'data-quality' },
        { label: 'Sepolia Lab', subView: 'testnet-lab' },
      ],
    },
    {
      id: 'community',
      title: '06. Community',
      sub: 'Guided Learning Campaigns',
      badge: 'LOCAL',
      icon: Users,
      desc: 'Complete non-financial Base Sepolia walkthroughs with local progress tracking and zero promised token rewards or allocations.',
      quickLinks: [{ label: 'Active Campaigns', subView: 'overview' }],
    },
  ];

  const capabilityLegend: { status: CapabilityStatus; desc: string; sharePct: number; color: string }[] = [
    { status: 'TESTNET', desc: 'Supported experimental Base Sepolia blockchain interaction', sharePct: 24, color: '#3B82F6' },
    { status: 'READ ONLY', desc: 'Information can be inspected; no transactions submitted', sharePct: 22, color: '#64748B' },
    { status: 'LOCAL', desc: 'Stored solely inside your local browser state', sharePct: 20, color: '#14B8A6' },
    { status: 'RESEARCH', desc: 'Evidence-gathering & diligence documentation', sharePct: 16, color: '#F59E0B' },
    { status: 'SIMULATION', desc: 'Illustrative workflow without external financial execution', sharePct: 10, color: '#8B5CF6' },
    { status: 'LIVE', desc: 'Verified operational UI / documentation capability', sharePct: 6, color: '#10B981' },
    { status: 'PLANNED', desc: 'Scoped on roadmap; not yet implemented', sharePct: 2, color: '#475569' },
  ];

  return (
    <div className="space-y-8">
      {/* 2-Column Hero Split with Interactive Architecture Infographic */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-6 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              Base Ecosystem · Base Sepolia Write · Base Mainnet Read-Only
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] text-balance">
              Web3 intelligence, financial workflows, and business infrastructure—grounded in evidence.
            </h1>

            <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed max-w-xl">
              Qryntex unifies six connected divisions so commercial records, wallet permissions, primary research, and testnet preflight checks operate as one coherent system.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Main Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('identity-trust', 'trust-disclaimers')}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111A2E] px-4 text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#3B82F6] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 text-[#14B8A6]" />
                <span>Trust Centre</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenGuide('dashboard-overview')}
                className="inline-flex h-10 items-center gap-2 rounded-lg px-2 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>How to use Qryntex</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-5 border-t border-[#E2E8F0] dark:border-[#1E293B] text-xs">
            {[
              'Intelligence before action',
              'Evidence before claims',
              'Transparency before trust',
              'User control before automation',
              'Education before execution',
              'One connected six-division platform',
            ].map((pillarText) => (
              <div
                key={pillarText}
                className="flex items-center gap-2 text-[#334155] dark:text-[#CBD5E1] font-medium"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#3B82F6] shrink-0" />
                <span>{pillarText}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-6">
          <ArchitectureHubInfographic onNavigate={onNavigate} />
        </div>
      </section>

      <HonestBoundaryNotice
        title="Product Stage & Regulatory Disclosure"
        body="Qryntex is an experimental Base Sepolia testnet and research interface. It is not a bank, regulated exchange, payment processor, custodian, licensed financial institution, or audited protocol. Testnet assets have no monetary value."
      />

      {/* Detailed 6 Divisions Directory with Direct Sub-Workflow Links */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Six Connected Divisions &amp; Fast Workflow Jump
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Open any division overview or jump directly into a specific workflow module below.
            </p>
          </div>
          <span className="text-xs font-mono text-[#64748B]">28 Connected Preview Views</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {divisions.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.id}
                className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <CapabilityBadge status={d.badge} />
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate(d.id)}
                      className="text-left text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#3B82F6] cursor-pointer"
                    >
                      {d.title}
                    </button>
                    <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">{d.sub}</div>
                  </div>
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {d.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {d.quickLinks.map((ql) => (
                      <button
                        key={ql.subView}
                        type="button"
                        onClick={() => onNavigate(d.id, ql.subView)}
                        className="rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] hover:border-[#3B82F6] px-2 py-1 text-[11px] font-medium text-[#334155] dark:text-[#CBD5E1] whitespace-nowrap cursor-pointer"
                      >
                        {ql.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(d.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    <span>Open</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Capability Status Spectrum Infographic */}
      <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Capability Transparency Spectrum
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Every view in Qryntex displays its true technical maturity so simulated, local, read-only, and Base Sepolia workflows are never confused.
            </p>
          </div>
          <span className="font-mono text-xs text-[#64748B]">7 Status Classifications</span>
        </div>

        {/* Visual Spectrum Bar */}
        <div className="h-3 w-full rounded-md overflow-hidden flex bg-[#E2E8F0] dark:bg-[#1E293B]">
          {capabilityLegend.map((item) => (
            <div
              key={`bar-${item.status}`}
              title={`${item.status}: ${item.desc}`}
              style={{ width: `${item.sharePct}%`, backgroundColor: item.color }}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {capabilityLegend.map((item) => (
            <div
              key={item.status}
              className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] p-3 space-y-1.5 border border-[#E2E8F0] dark:border-[#1E293B]"
            >
              <CapabilityBadge status={item.status} />
              <p className="text-[11.5px] text-[#475569] dark:text-[#94A3B8]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function MainDashboardView({
  networkEnv,
  deals,
  paymentRecords,
  campaigns,
  notifications,
  onNavigate,
  onOpenGuide,
}: {
  networkEnv: NetworkEnv;
  deals: DealFlowRecord[];
  paymentRecords: PaymentWorkflowRecord[];
  campaigns: LearningCampaign[];
  notifications: ActivityNotification[];
  onNavigate: (division: DivisionId, subView?: string) => void;
  onOpenGuide: (guideId: string) => void;
}) {
  const [capFilter, setCapFilter] = useState<'ALL' | CapabilityStatus>('ALL');

  const completedCampaigns = campaigns.filter((c) => c.completed).length;
  const openDeals = deals.filter((d) => !d.reconciled).length;
  const totalDealUsd = deals.reduce((s, d) => s + d.amountUsd, 0);

  const capabilityItems: {
    name: string;
    division: DivisionId;
    subView: string;
    status: CapabilityStatus;
    context: string;
  }[] = [
    { name: 'QR & P2P Payment Preview', division: 'payments', subView: 'qr-p2p', status: 'TESTNET', context: 'Base Sepolia' },
    { name: 'Transfer & Remit Fee Simulator', division: 'payments', subView: 'remittance-sim', status: 'SIMULATION', context: 'No live rails' },
    { name: '8-Stage Business DealFlow', division: 'business', subView: 'dealflow', status: 'LOCAL', context: 'Browser state' },
    { name: 'Base Asset & Stablecoin Explorer', division: 'markets', subView: 'explorer-detail', status: 'READ ONLY', context: 'Sample feed' },
    { name: 'Approval Guard & Allowance Revoke', division: 'identity-trust', subView: 'permissions', status: 'TESTNET', context: 'Base Sepolia' },
    { name: 'Evidence Graph & Project Diligence', division: 'intelligence', subView: 'evidence-graph', status: 'RESEARCH', context: 'Source-linked' },
    { name: 'Guided Learning Campaigns', division: 'community', subView: 'overview', status: 'LOCAL', context: 'Simulated points' },
  ];

  const filteredCapabilities =
    capFilter === 'ALL'
      ? capabilityItems
      : capabilityItems.filter((c) => c.status === capFilter);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Qryntex Workspace Dashboard"
        description="Unified executive overview across Base network boundaries, cross-division execution flow, Base sampled liquidity, Business DealFlow, and connected journeys."
        capability={networkEnv === 'base-sepolia' ? 'TESTNET' : 'READ ONLY'}
        context={
          networkEnv === 'base-sepolia'
            ? 'Base Sepolia (Write Testnet)'
            : 'Base Mainnet (Read-Only)'
        }
        guideId="dashboard-overview"
        onOpenGuide={onOpenGuide}
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('identity-trust', 'trust-disclaimers')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111A2E] px-3 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#14B8A6]" />
            <span>Trust Centre</span>
          </button>
        }
      />

      <DataSourceBanner
        source="Qryntex Local State + Illustrative Base Ecosystem Indexer"
        freshness="Synced 1 min ago"
        coverageNote="Sample market feeds · Base Mainnet write actions disabled"
      />

      {/* Platform & Operational Status Strip with Mini Progress Visuals */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Network Boundary</span>
            <CapabilityBadge status={networkEnv === 'base-sepolia' ? 'TESTNET' : 'READ ONLY'} />
          </div>
          <div className="font-mono text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {networkEnv === 'base-sepolia' ? 'Base Sepolia (84532)' : 'Base Mainnet (8453)'}
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden">
            <div
              className={`h-full rounded-full ${
                networkEnv === 'base-sepolia' ? 'w-full bg-[#3B82F6]' : 'w-1/2 bg-[#64748B]'
              }`}
            />
          </div>
          <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
            {networkEnv === 'base-sepolia' ? 'Experimental write enabled' : 'Inspection only · Write locked'}
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Business DealFlow</span>
            <CapabilityBadge status="LOCAL" />
          </div>
          <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {formatUsd(totalDealUsd, true)}
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#14B8A6]"
              style={{ width: `${Math.round(((deals.length - openDeals) / Math.max(1, deals.length)) * 100)}%` }}
            />
          </div>
          <div className="text-[11px] text-[#3B82F6]">
            {openDeals} active · {deals.length - openDeals} reconciled
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Data Provider Health</span>
            <CapabilityBadge status="READ ONLY" />
          </div>
          <div className="font-mono tabular-nums text-2xl font-semibold text-[#14B8A6]">
            4 / 5 Feeds
          </div>
          <div className="grid grid-cols-5 gap-1 h-1.5">
            <div className="rounded-full bg-[#14B8A6]" />
            <div className="rounded-full bg-[#14B8A6]" />
            <div className="rounded-full bg-[#14B8A6]" />
            <div className="rounded-full bg-[#14B8A6]" />
            <div className="rounded-full bg-amber-500" />
          </div>
          <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
            1 daily-NAV RWA feed delayed (expected)
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Learning Progress</span>
            <CapabilityBadge status="LOCAL" />
          </div>
          <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {completedCampaigns} / {campaigns.length}
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden">
            <div
              className="h-full rounded-full bg-violet-500"
              style={{ width: `${Math.round((completedCampaigns / Math.max(1, campaigns.length)) * 100)}%` }}
            />
          </div>
          <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
            Non-monetary local campaign records
          </div>
        </div>
      </div>

      {/* Interactive Cross-Division Data Flow Infographic */}
      <CrossDivisionFlowDiagram onNavigate={onNavigate} />

      {/* Base Liquidity Donut Infographic + Feature Capability Matrix */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-6">
          <BaseLiquidityBreakdownChart
            assets={MARKET_ASSETS}
            onSelectAsset={() => onNavigate('markets', 'explorer-detail')}
          />
        </div>

        <section className="xl:col-span-6 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Feature Capability Matrix
              </h2>
              <p className="text-xs text-[#64748B]">
                Filter platform workflows by real execution status.
              </p>
            </div>
            <div className="flex flex-wrap gap-1 rounded-lg bg-[#F1F5F9] dark:bg-[#060911] p-1 text-[11px] font-semibold">
              {(['ALL', 'TESTNET', 'READ ONLY', 'SIMULATION', 'LOCAL', 'RESEARCH'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setCapFilter(s)}
                  className={`rounded px-2 py-1 whitespace-nowrap cursor-pointer ${
                    capFilter === s
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#64748B] dark:text-[#94A3B8]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
            {filteredCapabilities.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => onNavigate(item.division, item.subView)}
                className="flex w-full items-center justify-between gap-3 py-2.5 text-left hover:bg-[#F8FAFC] dark:hover:bg-[#111A2E]/60 px-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-[#64748B]">{item.context}</div>
                </div>
                <CapabilityBadge status={item.status} />
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Watchlist & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Market Watchlist Highlights (Sample)
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('markets', 'explorer-detail')}
              className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              Explore All →
            </button>
          </div>
          <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
            {MARKET_ASSETS.slice(0, 4).map((asset) => (
              <button
                key={asset.symbol}
                type="button"
                onClick={() => onNavigate('markets', 'explorer-detail')}
                className="flex w-full items-center justify-between py-2.5 text-left text-xs hover:bg-[#F8FAFC] dark:hover:bg-[#111A2E]/60 px-2 rounded cursor-pointer"
              >
                <div>
                  <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {asset.symbol}{' '}
                    <span className="font-normal text-[#64748B]">· {asset.category}</span>
                  </div>
                  <div className="text-[11px] text-[#64748B]">{asset.freshness}</div>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {formatUsd(asset.priceUsd)}
                  </div>
                  <div className={asset.change24hPct >= 0 ? 'text-[#14B8A6]' : 'text-red-500'}>
                    {asset.change24hPct >= 0 ? '+' : ''}
                    {asset.change24hPct}%
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Recent Workflow Activity ({paymentRecords.length + notifications.length} items)
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('payments', 'overview')}
              className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              Open Ledger →
            </button>
          </div>
          <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
            {paymentRecords.slice(0, 4).map((rec) => (
              <div key={rec.id} className="flex items-center justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <div className="font-medium text-[#0F172A] dark:text-[#F8FAFC] truncate">
                    {rec.type} · {rec.counterparty}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    {rec.timestamp} · {rec.amountLabel}
                  </div>
                </div>
                <CapabilityBadge status={rec.capability} />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Six Connected Cross-Division Journeys */}
      <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Connected Cross-Division User Journeys
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Follow guided end-to-end workflows linking Business, Markets, Identity &amp; Trust, Intelligence, Payments, and Community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {CONNECTED_JOURNEYS.map((journey) => (
            <div
              key={journey.id}
              className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {journey.title}
                </div>
                <p className="text-[11.5px] text-[#475569] dark:text-[#94A3B8] mt-1">
                  {journey.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {journey.steps.map((step, i) => (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => onNavigate(step.division, step.subView)}
                    className="inline-flex items-center gap-1 rounded border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111A2E] px-2 py-1 text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA] hover:border-[#3B82F6] whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {i + 1}. {step.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
