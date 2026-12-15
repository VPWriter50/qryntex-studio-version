import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CircleDollarSign,
  Coins,
  Droplets,
  Eye,
  EyeOff,
  Globe,
  Layers,
  LineChart,
  Lock,
  Megaphone,
  Package,
  SearchCode,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Store,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import {
  ADMIN_MODULE_REGISTRY,
  ASSET_LIST,
  CORE_CONTRACTS,
  formatDisplayFiat,
  normalizeRegionCode,
  REGION_LIST,
  toInr,
} from '../../lib/config';
import { RouteId } from '../../types/onchainone';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

const MODULE_ICONS: Record<string, typeof Wallet> = {
  home: Layers,
  'money-account': Wallet,
  'send-pay': Send,
  faucet: Droplets,
  onboarding: UserCheck,
  freelancer: Briefcase,
  payroll: Users,
  merchant: Store,
  remittance: Globe,
  treasury: Building2,
  'supply-chain': Package,
  dex: LineChart,
  markets: BarChart3,
  'paper-trading': TrendingUp,
  reputation: Award,
  'savings-circles': CircleDollarSign,
  tax: Calculator,
  quests: Trophy,
  transparency: BarChart3,
  'oco-token': Coins,
  explorer: SearchCode,
  learn: BookOpen,
  privacy: Lock,
  settings: Settings,
};

export function HomeLandingModule() {
  const {
    identity,
    balances,
    transactions,
    blocks,
    jobs,
    streams,
    circles,
    quests,
    seasonPoints,
    displayCurrency,
    privacyPrefs,
    adminConfig,
    setPrivacyPref,
    navigate,
    claimDailyFaucet,
  } = useOnChainOneStore();

  const [sectionFilter, setSectionFilter] = useState<string>('All');
  const [faucetLoading, setFaucetLoading] = useState(false);

  const masked = privacyPrefs.hideBalances;
  const totalInr = ASSET_LIST.reduce((sum, a) => sum + toInr(a.symbol, balances[a.symbol]), 0);
  const currentRegion = REGION_LIST.find((r) => r.code === normalizeRegionCode(identity.region)) ?? REGION_LIST[0];
  const completedQuests = quests.filter((q) => q.completed).length;

  const sections = ['All', 'Core Account', 'Work & Ops', 'DEX & Markets', 'Credit & Tax', 'Ecosystem & Trust', 'System & Admin'];

  const directoryItems = useMemo(() => {
    const items = ADMIN_MODULE_REGISTRY.filter((m) => m.id !== 'home');
    if (sectionFilter === 'All') return items;
    return items.filter((m) => m.section === sectionFilter);
  }, [sectionFilter]);

  async function handleQuickFaucet() {
    setFaucetLoading(true);
    await claimDailyFaucet();
    setFaucetLoading(false);
  }

  return (
    <div className="space-y-8">
      {/* Live Admin Homepage Announcement */}
      {adminConfig.homepageAnnouncement.trim() && (
        <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/40 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-indigo-900 dark:text-indigo-200">
          <div className="flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>{adminConfig.homepageAnnouncement}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="font-semibold text-indigo-700 dark:text-teal-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Manage in Admin →
          </button>
        </div>
      )}

      {/* Split Hero Focal Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span>Base Sepolia Testnet</span>
              <span aria-hidden="true">·</span>
              <span>Non-Custodial ERC-4337</span>
              <span aria-hidden="true">·</span>
              <span>Zero Real Monetary Value</span>
              <span aria-hidden="true">·</span>
              <span>14 Open Regions</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight text-balance">
              One Non-Custodial Smart Account for Payments, Global Work & On-Chain Finance
            </h1>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Built in India for global builders alongside UPI and traditional payment rails—never a depository institution, never collects seed phrases or private keys, and uses Sponsored paymaster gas across 24 interactive testnet modules.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('money-account')}
                className="h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-5 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Wallet className="h-4 w-4" />
                <span>Open Money Account</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleQuickFaucet}
                disabled={faucetLoading || !adminConfig.faucetEnabled}
                className="h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-indigo-400 px-4 text-xs font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <Droplets className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span>
                  {!adminConfig.faucetEnabled
                    ? 'Faucet Paused by Admin'
                    : faucetLoading
                    ? 'Minting Test Tokens...'
                    : 'Claim Daily Test Faucet'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('admin')}
                className="h-11 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-rose-400 px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldAlert className="h-4 w-4 text-rose-500" />
                <span>Admin Control Center</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span>Active Region: <strong className="text-slate-800 dark:text-slate-200">{currentRegion.label}</strong></span>
              <span aria-hidden="true">·</span>
              <span>Gas Mode: <strong className="text-teal-600 dark:text-teal-400">{adminConfig.sponsoredGasEnabled ? 'Sponsored Paymaster' : 'Standard Sim Fee'}</strong></span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => navigate('learn')}
                className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer"
              >
                Read 8-Chapter Testnet Playbook →
              </button>
            </div>
          </div>
        </div>

        {/* Live Smart Account Snapshot Card */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-indigo-300">Active Smart Account</div>
              <div className="text-lg font-bold tracking-tight mt-0.5">@{identity.username}</div>
              <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                {identity.smartAccountAddress.slice(0, 10)}...{identity.smartAccountAddress.slice(-6)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPrivacyPref('hideBalances', !masked)}
              className="h-9 rounded-lg border border-white/15 bg-white/10 hover:bg-white/15 px-3 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {masked ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{masked ? 'Show' : 'Mask'}</span>
            </button>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-300">Combined Test Portfolio Value ({displayCurrency})</div>
            <div className="font-mono tabular-nums text-3xl sm:text-4xl font-bold tracking-tight">
              {masked ? '••••••' : formatDisplayFiat(totalInr, displayCurrency)}
            </div>
            <div className="text-[11px] text-teal-300 font-mono">
              Human Verification Score: {identity.humanScore}/100 · Test Funds Only
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-white/10 text-xs">
            {ASSET_LIST.map((a) => (
              <div key={a.symbol} className="rounded-lg bg-white/5 px-2.5 py-2">
                <div className="text-[11px] text-slate-400 font-semibold">{a.symbol}</div>
                <div className="font-mono tabular-nums font-bold text-white mt-0.5">
                  {masked
                    ? '••••'
                    : balances[a.symbol].toLocaleString('en-US', {
                        maximumFractionDigits: a.symbol === 'tETH' || a.symbol === 'tBTC' ? 3 : 0,
                      })}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate('send-pay')}
              className="h-9 rounded-lg bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              Send / Scan QR
            </button>
            <button
              type="button"
              onClick={() => navigate('dex')}
              className="h-9 rounded-lg border border-white/20 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              Swap on DEX
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Live Ecosystem KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500">Money Account Assets</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
            {masked ? '••••••' : formatDisplayFiat(totalInr, displayCurrency)}
          </div>
          <div className="text-[11px] text-teal-600 dark:text-teal-400">6 test tokens across 14 open regions</div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500">Simulated Block & Ledger</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
            #{blocks[0]?.number.toLocaleString('en-US')}
          </div>
          <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
            {transactions.length} recorded test receipts
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500">Work, Streams & Circles</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
            {jobs.length} Escrows · {streams.filter((s) => s.active).length} Streams
          </div>
          <div className="text-[11px] text-slate-500 font-mono tabular-nums">
            {circles.length} rotating savings circles active
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500">Genesis Testnet Campaign</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
            {seasonPoints.toLocaleString('en-US')} pts
          </div>
          <div className="text-[11px] text-amber-600 dark:text-amber-400 font-mono tabular-nums">
            {completedQuests}/{quests.length} core missions completed
          </div>
        </div>
      </section>

      {/* Interactive Feature & Section Directory (All 24 Modules, Live Admin Status Synced) */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Complete Platform Directory & Section Switchboard
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Jump directly to any module across Core Account, Work & Commerce, DEX & Markets, Credit & Tax, Ecosystem, or Admin Controls.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {sections.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSectionFilter(sec)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sectionFilter === sec
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-teal-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {directoryItems.map((item) => {
            const Icon = MODULE_ICONS[item.id] ?? Layers;
            const cfg = adminConfig.moduleConfigs[item.id];
            const status = cfg?.status ?? item.defaultStatus;
            const statusTone =
              status === 'Active'
                ? 'text-teal-600 dark:text-teal-400'
                : status === 'Simulated'
                ? 'text-indigo-600 dark:text-indigo-400'
                : status === 'Maintenance'
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-red-600 dark:text-red-400';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id as RouteId)}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-600 p-5 flex flex-col justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">{item.section}</span>
                    <span className={`font-mono font-semibold ${statusTone}`}>{status}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-indigo-600 dark:text-teal-400 shrink-0" />
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{item.label}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.summary}</p>
                  {cfg?.notice && (
                    <div className="text-[11px] font-mono text-amber-600 dark:text-amber-300">
                      Notice: {cfg.notice}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-indigo-600 dark:text-teal-400">
                  <span>Open Section</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 8-Layer Shared Core Architecture Map */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              8-Layer Shared Core Architecture (Simulated OpenZeppelin Standards)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Every OnChainOne workflow connects to one shared smart-account identity, stablecoin registry, escrow engine, and event indexer.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('explorer')}
            className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 text-xs font-semibold text-indigo-600 dark:text-teal-400 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SearchCode className="h-3.5 w-3.5" />
            <span>Inspect in Block Explorer</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {CORE_CONTRACTS.map((c) => (
            <div
              key={c.layer}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-1"
            >
              <div className="font-mono text-[11px] font-semibold text-indigo-600 dark:text-teal-400">
                {c.layer}
              </div>
              <div className="font-bold text-slate-900 dark:text-white">{c.name}</div>
              <div className="text-[11px] text-slate-500">{c.standard}</div>
              <div className="font-mono text-[10.5px] text-slate-400 pt-1 truncate">{c.address}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust, Privacy & Admin Shortcuts */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-teal-500" />
              <span>Privacy Policy & Client-Side Data Vault</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Audit exact localStorage bytes, mask balances, enforce Strict Allowlist Mode, export JSON, or erase local records.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('privacy')}
            className="h-9 rounded-lg bg-slate-900 dark:bg-slate-800 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Vault
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <ShieldAlert className="h-4 w-4 text-rose-500" />
              <span>Admin Control Center (/admin)</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manually control modules, mint/burn balances, resolve disputes, tune DEX/remittance fees, and audit everything live.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="h-9 rounded-lg bg-rose-600 hover:bg-rose-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Admin
          </button>
        </div>
      </section>
    </div>
  );
}
