import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Droplets,
  Lock,
  PiggyBank,
  Plus,
  QrCode,
  Shield,
  Trophy,
  Users,
  Wallet,
} from 'lucide-react';
import {
  ASSET_LIST,
  DEFAULT_REGION_RULES,
  formatInr,
  normalizeRegionCode,
  toInr,
} from '../../lib/config';
import { getCopy } from '../../lib/i18n/translations';
import { LedgerTx } from '../../types/onchainone';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { BalanceCard, ComplianceBadge } from '../ui/SharedPrimitives';

const ACCOUNT_VELOCITY_SERIES = [
  { day: 'Mon', inrK: 42 },
  { day: 'Tue', inrK: 68 },
  { day: 'Wed', inrK: 55 },
  { day: 'Thu', inrK: 94 },
  { day: 'Fri', inrK: 118 },
  { day: 'Sat', inrK: 142 },
  { day: 'Sun', inrK: 165 },
];

export function HomeMoneyModule({
  onOpenReceipt,
}: {
  onOpenReceipt: (tx: LedgerTx) => void;
}) {
  const {
    identity,
    balances,
    transactions,
    vaults,
    subAccounts,
    guardians,
    quests,
    seasonPoints,
    dailySpendingLimitInr,
    dailySpentInr,
    allowlistHandles,
    navigate,
    depositVault,
    approveSubAccountRequest,
    addGuardian,
    setDailyLimitInr,
    toggleAllowlist,
    claimDailyFaucet,
    addToast,
  } = useOnChainOneStore();

  const t = getCopy();
  const [tab, setTab] = useState<'activity' | 'vaults' | 'controls' | 'subaccounts' | 'recovery' | 'topup'>('activity');
  const [vaultAmounts, setVaultAmounts] = useState<Record<string, string>>({
    'VLT-01': '100',
    'VLT-02': '5000',
  });
  const [newGuardianName, setNewGuardianName] = useState('');
  const [newGuardianHandle, setNewGuardianHandle] = useState('');
  const [newAllowHandle, setNewAllowHandle] = useState('');
  const [limitInput, setLimitInput] = useState(String(dailySpendingLimitInr));
  const [upiDemoAmount, setUpiDemoAmount] = useState('2500');

  const totalInr = ASSET_LIST.reduce((sum, a) => sum + toInr(a.symbol, balances[a.symbol]), 0);
  const vaultsTotalInr = vaults.reduce((sum, v) => sum + toInr(v.asset, v.balance), 0);
  const completedQuests = quests.filter((q) => q.completed).length;
  const limitPct = Math.min(100, Math.round((dailySpentInr / Math.max(1, dailySpendingLimitInr)) * 100));
  const regionCode = normalizeRegionCode(identity.region);
  const regionRule = DEFAULT_REGION_RULES[regionCode];

  const allocationData = useMemo(
    () =>
      ASSET_LIST.map((a) => {
        const inrVal = toInr(a.symbol, balances[a.symbol]);
        return {
          symbol: a.symbol,
          name: a.name,
          value: Math.round(inrVal),
          sharePct: totalInr > 0 ? Math.round((inrVal / totalInr) * 100) : 0,
          color: a.color,
        };
      }),
    [balances, totalInr]
  );

  return (
    <div className="space-y-6">
      {/* Colorful Money Account Hero Banner */}
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-600 via-cyan-700 to-teal-600 text-white p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-indigo-100">
              <span className="font-semibold">{t.moneyAccount}</span>
              <span>·</span>
              <span>{t.smartAccountTag}</span>
              <span>·</span>
              <span>Region: {regionCode} (Open Access)</span>
            </div>
            <div className="font-mono tabular-nums text-3xl sm:text-4xl font-bold tracking-tight">
              {formatInr(totalInr)}
            </div>
            <div className="text-xs text-indigo-100 font-mono">
              @{identity.username} · {identity.smartAccountAddress.slice(0, 10)}...
              {identity.smartAccountAddress.slice(-6)} · {t.totalBalanceInr}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('faucet')}
              className="h-10 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 px-4 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Droplets className="h-3.5 w-3.5" />
              <span>{t.faucet}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('quests')}
              className="h-10 rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 px-4 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trophy className="h-3.5 w-3.5" />
              <span>Campaign ({seasonPoints} pts)</span>
            </button>
          </div>
        </div>

        {/* Vibrant Quick Actions */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {[
            { label: t.send, icon: ArrowUpRight, accent: 'bg-cyan-400/25 text-white', route: 'send-pay' as const },
            { label: t.receive, icon: ArrowDownLeft, accent: 'bg-emerald-400/25 text-white', route: 'send-pay' as const },
            { label: t.pay, icon: QrCode, accent: 'bg-amber-400/25 text-white', route: 'merchant' as const },
            { label: t.save, icon: PiggyBank, accent: 'bg-violet-400/25 text-white', action: () => setTab('vaults') },
            { label: t.swap, icon: ArrowLeftRight, accent: 'bg-indigo-300/25 text-white', route: 'dex' as const },
            { label: t.work, icon: Briefcase, accent: 'bg-teal-300/25 text-white', route: 'freelancer' as const },
          ].map((qa) => {
            const Icon = qa.icon;
            return (
              <button
                key={qa.label}
                type="button"
                onClick={() => (qa.route ? navigate(qa.route) : qa.action?.())}
                className="rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 p-3 flex flex-col items-center gap-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span className={`h-9 w-9 rounded-lg flex items-center justify-center ${qa.accent}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span>{qa.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Card Infographic Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Savings Vaults (Sim)
          </div>
          <div className="font-mono text-2xl font-bold">{formatInr(vaultsTotalInr)}</div>
          <div className="text-[11px] text-slate-500">{vaults.length} active auto-yield goals</div>
        </div>
        <div className="rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
            Daily Limit Safety Used
          </div>
          <div className="font-mono text-2xl font-bold">{limitPct}%</div>
          <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-teal-500 rounded-full" style={{ width: `${limitPct}%` }} />
          </div>
        </div>
        <div className="rounded-2xl border border-violet-200 dark:border-violet-900/50 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-violet-600 dark:text-violet-400">
            Human Integrity Score
          </div>
          <div className="font-mono text-2xl font-bold">{identity.humanScore} / 100</div>
          <div className="text-[11px] text-slate-500">Passkey + {guardians.length} Social Guardians</div>
        </div>
        <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
            Testnet Campaign Quests
          </div>
          <div className="font-mono text-2xl font-bold">
            {completedQuests} / {quests.length}
          </div>
          <div className="text-[11px] text-slate-500 font-mono">{seasonPoints} Season Points</div>
        </div>
      </div>

      {/* Infographic Charts Row: Portfolio Allocation Donut + Activity Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold">Portfolio Allocation (INR Share)</h2>
              <p className="text-xs text-slate-500">Distribution across your 6 test assets</p>
            </div>
            <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-teal-400">
              6 Assets
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-3">
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    dataKey="value"
                    nameKey="symbol"
                    innerRadius={42}
                    outerRadius={68}
                    paddingAngle={2}
                  >
                    {allocationData.map((entry) => (
                      <Cell key={entry.symbol} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1.5 text-xs">
              {allocationData.map((item) => (
                <div key={item.symbol} className="flex items-center justify-between font-mono">
                  <span className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-xs shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="font-semibold">{item.symbol}</span>
                  </span>
                  <span className="text-slate-500">{item.sharePct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold">7-Day On-Chain Volume Curve (₹ Thousands Sim)</h2>
              <p className="text-xs text-slate-500">
                Payments, escrow releases, remittances & DEX test volume
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-400">
              {transactions.length} Logged Txs
            </span>
          </div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ACCOUNT_VELOCITY_SERIES}>
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="inrK"
                  stroke="#0D9488"
                  fill="#0D9488"
                  fillOpacity={0.18}
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Multi-Currency Balances Grid with Allocation Progress Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ASSET_LIST.map((a) => {
          const slice = allocationData.find((d) => d.symbol === a.symbol);
          return (
            <BalanceCard
              key={a.symbol}
              symbol={a.symbol}
              amount={balances[a.symbol]}
              sharePct={slice?.sharePct ?? 0}
              onClick={() => navigate(a.symbol === 'OCO' ? 'oco-token' : 'dex')}
            />
          );
        })}
      </div>

      {/* Sub-Section Switcher */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="flex overflow-x-auto border-b border-slate-200 dark:border-slate-800 px-3 pt-2 gap-1">
          {[
            { id: 'activity' as const, label: t.recentActivity },
            { id: 'vaults' as const, label: 'Savings Vaults (Sim)' },
            { id: 'controls' as const, label: 'Limits & Allowlists' },
            { id: 'subaccounts' as const, label: 'Family & Business' },
            { id: 'recovery' as const, label: 'Social Recovery' },
            { id: 'topup' as const, label: 'Partner Top-Up (Sim)' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'border-indigo-600 text-indigo-600 dark:text-teal-400 dark:border-teal-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="p-5">
          {tab === 'activity' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Click any row for a plain-language receipt & mock explorer proof.</span>
                <button
                  type="button"
                  onClick={() => navigate('explorer')}
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Open Full Block Explorer →
                </button>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {transactions.slice(0, 8).map((tx) => (
                  <button
                    key={tx.id}
                    type="button"
                    onClick={() => onOpenReceipt(tx)}
                    className="w-full py-3 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 px-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {tx.title}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {tx.type} · {tx.from} → {tx.to} · {tx.timestamp}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono tabular-nums text-sm font-bold text-slate-900 dark:text-white">
                        {tx.amount.toLocaleString('en-IN', { maximumFractionDigits: 4 })} {tx.asset}
                      </div>
                      <div className="font-mono text-[11px] text-teal-600 dark:text-teal-400">
                        ≈ {formatInr(tx.inrEquivalent)}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === 'vaults' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vaults.map((v) => {
                const pct = Math.min(100, Math.round((v.balance / v.goalAmount) * 100));
                return (
                  <div
                    key={v.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {v.name}
                        </div>
                        <div className="text-xs text-teal-600 dark:text-teal-400 font-semibold">
                          Simulated Yield: {v.simApyPct}% · Round-ups:{' '}
                          {v.roundUpEnabled ? 'On' : 'Off'}
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold">{pct}%</span>
                    </div>

                    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-teal-500 rounded-full" style={{ width: `${pct}%` }} />
                    </div>

                    <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-slate-300">
                      <span>
                        Saved: {v.balance.toLocaleString('en-IN')} {v.asset}
                      </span>
                      <span>
                        Goal: {v.goalAmount.toLocaleString('en-IN')} {v.asset}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="number"
                        value={vaultAmounts[v.id] ?? '100'}
                        onChange={(e) =>
                          setVaultAmounts((s) => ({ ...s, [v.id]: e.target.value }))
                        }
                        className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 font-mono text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => depositVault(v.id, parseFloat(vaultAmounts[v.id] || '0'))}
                        className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Deposit {v.asset}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'controls' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Lock className="h-4 w-4 text-indigo-500" />
                  <span>{t.spendingLimit}</span>
                </div>
                <p className="text-xs text-slate-500">
                  Protects your smart account from oversized transfers. Used today:{' '}
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {formatInr(dailySpentInr)} / {formatInr(dailySpendingLimitInr)}
                  </span>
                </p>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={limitInput}
                    onChange={(e) => setLimitInput(e.target.value)}
                    className="flex-1 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = parseFloat(limitInput);
                      if (val > 0) {
                        setDailyLimitInr(val);
                        addToast(`Daily limit updated to ${formatInr(val)}`, 'success');
                      }
                    }}
                    className="h-10 rounded-lg bg-indigo-600 text-white px-4 text-xs font-semibold cursor-pointer"
                  >
                    Update Limit
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm font-bold">Trusted Recipient Allowlist</div>
                <div className="flex flex-wrap gap-2">
                  {allowlistHandles.map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => toggleAllowlist(h)}
                      className="rounded-lg border border-teal-500/30 bg-teal-500/10 px-2.5 py-1 text-xs font-mono font-semibold text-teal-700 dark:text-teal-300 cursor-pointer"
                      title="Click to remove"
                    >
                      @{h} ×
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newAllowHandle}
                    onChange={(e) => setNewAllowHandle(e.target.value)}
                    placeholder="Add @handle to allowlist"
                    className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const clean = newAllowHandle.trim().replace(/^@/, '');
                      if (clean) {
                        toggleAllowlist(clean);
                        setNewAllowHandle('');
                      }
                    }}
                    className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3 text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'subaccounts' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subAccounts.map((sa) => (
                <div
                  key={sa.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <Users className="h-4 w-4 text-indigo-500" />
                      <span>{sa.name}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500">{sa.role}</span>
                  </div>
                  <div className="font-mono text-lg font-bold">
                    {sa.balance.toLocaleString('en-IN')} {sa.allowanceAsset}{' '}
                    <span className="text-xs font-normal text-teal-600 dark:text-teal-400">
                      (≈ {formatInr(toInr(sa.allowanceAsset, sa.balance))})
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    Approval threshold: {sa.approvalThreshold} {sa.allowanceAsset}
                  </div>
                  {sa.pendingApprovalAmount ? (
                    <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 flex items-center justify-between gap-2 text-xs">
                      <div>
                        <div className="font-semibold text-amber-800 dark:text-amber-200">
                          Pending Approval: {sa.pendingApprovalAmount} {sa.allowanceAsset}
                        </div>
                        <div className="text-amber-700/80 dark:text-amber-300/80">
                          {sa.pendingReason}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => approveSubAccountRequest(sa.id)}
                        className="h-8 rounded-lg bg-indigo-600 text-white px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Approve
                      </button>
                    </div>
                  ) : (
                    <div className="text-xs text-teal-600 dark:text-teal-400 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>No pending approval requests</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === 'recovery' && (
            <div className="space-y-4">
              <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                <Shield className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
                <span>
                  2-of-{Math.max(2, guardians.length)} Social Recovery Guardians can rotate your
                  device passkey if your phone is lost. Zero seed phrases ever exist.
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {guardians.map((g) => (
                  <div
                    key={g.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{g.name}</div>
                      <div className="font-mono text-slate-500">@{g.handle}</div>
                    </div>
                    <span className="text-teal-600 dark:text-teal-400 font-semibold">Active</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newGuardianName}
                  onChange={(e) => setNewGuardianName(e.target.value)}
                  placeholder="Guardian display name"
                  className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
                />
                <input
                  type="text"
                  value={newGuardianHandle}
                  onChange={(e) => setNewGuardianHandle(e.target.value)}
                  placeholder="@handle"
                  className="sm:w-44 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newGuardianName.trim() && newGuardianHandle.trim()) {
                      addGuardian(newGuardianName.trim(), newGuardianHandle.trim().replace(/^@/, ''));
                      setNewGuardianName('');
                      setNewGuardianHandle('');
                    }
                  }}
                  className="h-9 rounded-lg bg-indigo-600 text-white px-4 text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Guardian</span>
                </button>
              </div>
            </div>
          )}

          {tab === 'topup' && (
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-indigo-950/20 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Wallet className="h-4 w-4 text-indigo-600" />
                  <span>UPI / Virtual Account Top-Up (Simulated, via licensed partners later)</span>
                </div>
                <ComplianceBadge status={regionRule.fiatOnRamp} />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                OnChainOne is designed as an option alongside UPI and traditional financial rails—not
                a replacement. In production, Rupees and regional currencies enter at the edges strictly
                through licensed partners. Here, this simulated top-up uses the testnet faucet.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <input
                  type="number"
                  value={upiDemoAmount}
                  onChange={(e) => setUpiDemoAmount(e.target.value)}
                  className="w-40 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 font-mono text-sm"
                />
                <button
                  type="button"
                  onClick={claimDailyFaucet}
                  className="h-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold cursor-pointer"
                >
                  Simulate Partner UPI Mint (Faucet Drip)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
