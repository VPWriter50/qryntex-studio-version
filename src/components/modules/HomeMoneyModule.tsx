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
  Download,
  Droplets,
  Eye,
  EyeOff,
  Lock,
  PiggyBank,
  Plus,
  QrCode,
  Shield,
  ShieldCheck,
  Trophy,
  Users,
  Wallet,
} from 'lucide-react';
import {
  ASSET_LIST,
  AssetSymbol,
  DEFAULT_REGION_RULES,
  formatDisplayFiat,
  normalizeRegionCode,
  toInr,
} from '../../lib/config';
import { getCopy } from '../../lib/i18n/translations';
import { LedgerTx } from '../../types/onchainone';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { BalanceCard, ComplianceBadge } from '../ui/SharedPrimitives';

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
    displayCurrency,
    privacyPrefs,
    setPrivacyPref,
    navigate,
    depositVault,
    withdrawVault,
    createVault,
    approveSubAccountRequest,
    createSubAccount,
    addGuardian,
    simulateRecoveryVote,
    setDailyLimitInr,
    toggleAllowlist,
    claimDailyFaucet,
    addToast,
  } = useOnChainOneStore();

  const t = getCopy();
  const [tab, setTab] = useState<'activity' | 'vaults' | 'controls' | 'subaccounts' | 'recovery' | 'topup'>('activity');
  const [activityFilter, setActivityFilter] = useState<'All' | 'Transfer' | 'Escrow' | 'Payroll' | 'DEX' | 'Remittance'>('All');
  const [vaultAmounts, setVaultAmounts] = useState<Record<string, string>>({
    'VLT-01': '100',
    'VLT-02': '5000',
  });
  const [newVaultName, setNewVaultName] = useState('');
  const [newVaultAsset, setNewVaultAsset] = useState<AssetSymbol>('tINR');
  const [newVaultGoal, setNewVaultGoal] = useState('25000');

  const [newSubName, setNewSubName] = useState('');
  const [newSubRole, setNewSubRole] = useState<'Family' | 'Business'>('Family');
  const [newSubAsset, setNewSubAsset] = useState<AssetSymbol>('tINR');
  const [newSubThreshold, setNewSubThreshold] = useState('3000');

  const [newGuardianName, setNewGuardianName] = useState('');
  const [newGuardianHandle, setNewGuardianHandle] = useState('');
  const [newAllowHandle, setNewAllowHandle] = useState('');
  const [limitInput, setLimitInput] = useState(String(dailySpendingLimitInr));
  const [upiDemoAmount, setUpiDemoAmount] = useState('2500');

  const masked = privacyPrefs.hideBalances;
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

  // Dynamic 7-day volume curve combining baseline + live ledger transactions
  const velocitySeries = useMemo(() => {
    const todayExtraK = Math.round(
      transactions.slice(0, 8).reduce((s, tx) => s + tx.inrEquivalent, 0) / 1000
    );
    return [
      { day: 'Mon', inrK: 42 },
      { day: 'Tue', inrK: 68 },
      { day: 'Wed', inrK: 55 },
      { day: 'Thu', inrK: 94 },
      { day: 'Fri', inrK: 118 },
      { day: 'Sat', inrK: 142 },
      { day: 'Today', inrK: Math.max(120, todayExtraK) },
    ];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    if (activityFilter === 'All') return transactions;
    if (activityFilter === 'Transfer') {
      return transactions.filter(
        (tx) => tx.type === 'Transfer' || tx.type === 'Faucet' || tx.type === 'Merchant Checkout' || tx.type === 'Payment Link' || tx.type === 'Vault Deposit' || tx.type === 'Vault Withdraw'
      );
    }
    if (activityFilter === 'Escrow') {
      return transactions.filter((tx) => tx.type === 'Escrow Fund' || tx.type === 'Escrow Release');
    }
    if (activityFilter === 'Payroll') {
      return transactions.filter((tx) => tx.type === 'Payroll' || tx.type === 'Stream Claim');
    }
    if (activityFilter === 'DEX') {
      return transactions.filter((tx) => tx.type === 'DEX Swap' || tx.type === 'Liquidity');
    }
    return transactions.filter((tx) => tx.type === 'Remittance');
  }, [transactions, activityFilter]);

  function exportActivityCsv() {
    const header = 'ID,Type,Title,From,To,Amount,Asset,INR_Equivalent,Timestamp,Hash';
    const rows = filteredTransactions.map(
      (tx) =>
        `${tx.id},"${tx.type}","${tx.title.replace(/"/g, '""')}",${tx.from},${tx.to},${tx.amount},${tx.asset},${tx.inrEquivalent.toFixed(2)},"${tx.timestamp}",${tx.txHash}`
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onchainone-activity-${identity.username}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Downloaded testnet activity CSV', 'success');
  }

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
            <div className="flex items-center gap-3">
              <h1 className="font-display font-mono tabular-nums text-3xl sm:text-4xl font-bold tracking-tight">
                {masked ? '••••••' : formatDisplayFiat(totalInr, displayCurrency)}
              </h1>
              <button
                type="button"
                onClick={() => setPrivacyPref('hideBalances', !masked)}
                aria-label={masked ? 'Reveal balance' : 'Hide balance'}
                className="h-8 w-8 rounded-lg bg-white/15 hover:bg-white/25 inline-flex items-center justify-center text-white cursor-pointer"
              >
                {masked ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <div className="text-xs text-indigo-100 font-mono">
              @{identity.username} · {identity.smartAccountAddress.slice(0, 10)}...
              {identity.smartAccountAddress.slice(-6)} · Display: {displayCurrency}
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
          <div className="font-mono tabular-nums text-2xl font-bold">
            {masked ? '••••••' : formatDisplayFiat(vaultsTotalInr, displayCurrency)}
          </div>
          <div className="text-[11px] text-slate-500">{vaults.length} active auto-yield goals</div>
        </div>
        <div className="rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
            Daily Limit Safety Used
          </div>
          <div className="font-mono tabular-nums text-2xl font-bold">{limitPct}%</div>
          <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-teal-500 rounded-full" style={{ width: `${limitPct}%` }} />
          </div>
        </div>
        <div className="rounded-2xl border border-violet-200 dark:border-violet-900/50 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-violet-600 dark:text-violet-400">
            Human Integrity Score
          </div>
          <div className="font-mono tabular-nums text-2xl font-bold">{identity.humanScore} / 100</div>
          <div className="text-[11px] text-slate-500">Passkey + {guardians.length} Social Guardians</div>
        </div>
        <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
            Testnet Campaign Quests
          </div>
          <div className="font-mono tabular-nums text-2xl font-bold">
            {completedQuests} / {quests.length}
          </div>
          <div className="text-[11px] text-slate-500 font-mono tabular-nums">{seasonPoints} Season Points</div>
        </div>
      </div>

      {/* Infographic Charts Row: Portfolio Allocation Donut + Activity Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold">Portfolio Allocation ({displayCurrency} Share)</h2>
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
                <div key={item.symbol} className="flex items-center justify-between font-mono tabular-nums">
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
            <span className="font-mono tabular-nums text-xs font-semibold text-teal-600 dark:text-teal-400">
              {transactions.length} Logged Txs
            </span>
          </div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={velocitySeries}>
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
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', 'Transfer', 'Escrow', 'Payroll', 'DEX', 'Remittance'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActivityFilter(cat)}
                      className={`h-8 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                        activityFilter === cat
                          ? 'bg-indigo-600 text-white'
                          : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={exportActivityCsv}
                    className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('explorer')}
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Full Explorer →
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredTransactions.slice(0, 10).map((tx) => (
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
                        {masked
                          ? `•••• ${tx.asset}`
                          : `${tx.amount.toLocaleString('en-IN', { maximumFractionDigits: 4 })} ${tx.asset}`}
                      </div>
                      <div className="font-mono tabular-nums text-[11px] text-teal-600 dark:text-teal-400">
                        {masked ? '≈ ••••' : `≈ ${formatDisplayFiat(tx.inrEquivalent, displayCurrency)}`}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === 'vaults' && (
            <div className="space-y-5">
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
                        <span className="font-mono tabular-nums text-xs font-bold">{pct}%</span>
                      </div>

                      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-teal-500 rounded-full" style={{ width: `${pct}%` }} />
                      </div>

                      <div className="flex justify-between text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        <span>
                          Saved: {masked ? '••••' : v.balance.toLocaleString('en-IN')} {v.asset}
                        </span>
                        <span>
                          Goal: {v.goalAmount.toLocaleString('en-IN')} {v.asset}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <input
                          type="number"
                          value={vaultAmounts[v.id] ?? '100'}
                          onChange={(e) =>
                            setVaultAmounts((s) => ({ ...s, [v.id]: e.target.value }))
                          }
                          className="w-28 flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 font-mono text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => depositVault(v.id, parseFloat(vaultAmounts[v.id] || '0'))}
                          className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Deposit {v.asset}
                        </button>
                        <button
                          type="button"
                          onClick={() => withdrawVault(v.id, parseFloat(vaultAmounts[v.id] || '0'))}
                          className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Withdraw
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-4 space-y-3">
                <div className="text-xs font-bold">Create New Goal Vault (ERC-4626 Sim)</div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    value={newVaultName}
                    onChange={(e) => setNewVaultName(e.target.value)}
                    placeholder="Goal name (e.g., Studio Equipment)"
                    className="sm:col-span-2 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
                  />
                  <select
                    value={newVaultAsset}
                    onChange={(e) => setNewVaultAsset(e.target.value as AssetSymbol)}
                    className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold"
                  >
                    <option value="tINR">tINR</option>
                    <option value="tUSD">tUSD</option>
                    <option value="tAED">tAED</option>
                  </select>
                  <input
                    type="number"
                    value={newVaultGoal}
                    onChange={(e) => setNewVaultGoal(e.target.value)}
                    placeholder="Goal amount"
                    className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (newVaultName.trim()) {
                      createVault(newVaultName.trim(), newVaultAsset, parseFloat(newVaultGoal) || 10000);
                      setNewVaultName('');
                    }
                  }}
                  className="h-9 rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-4 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Create Vault</span>
                </button>
              </div>
            </div>
          )}

          {tab === 'controls' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <Lock className="h-4 w-4 text-indigo-500" />
                    <span>{t.spendingLimit}</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Protects your smart account from oversized transfers. Used today:{' '}
                    <span className="font-mono tabular-nums font-semibold text-slate-800 dark:text-slate-200">
                      {formatDisplayFiat(dailySpentInr, displayCurrency)} / {formatDisplayFiat(dailySpendingLimitInr, displayCurrency)}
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
                          addToast(`Daily limit updated to ${formatDisplayFiat(val, displayCurrency)}`, 'success');
                        }
                      }}
                      className="h-10 rounded-lg bg-indigo-600 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Update Limit
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <ShieldCheck className="h-4 w-4 text-teal-500" />
                      <span>Strict Allowlist Guard</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Block sends to unverified recipients not in your allowlist.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPrivacyPref('strictAllowlistMode', !privacyPrefs.strictAllowlistMode)}
                    className={`h-8 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      privacyPrefs.strictAllowlistMode
                        ? 'bg-teal-600 text-white'
                        : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {privacyPrefs.strictAllowlistMode ? 'Enabled' : 'Disabled'}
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
                    className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'subaccounts' && (
            <div className="space-y-5">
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
                    <div className="font-mono tabular-nums text-lg font-bold">
                      {masked ? '••••' : sa.balance.toLocaleString('en-IN')} {sa.allowanceAsset}{' '}
                      <span className="text-xs font-normal text-teal-600 dark:text-teal-400">
                        ({masked ? '≈ ••••' : `≈ ${formatDisplayFiat(toInr(sa.allowanceAsset, sa.balance), displayCurrency)}`})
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

              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-4 space-y-3">
                <div className="text-xs font-bold">Create Family or Business Sub-Account</div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    value={newSubName}
                    onChange={(e) => setNewSubName(e.target.value)}
                    placeholder="Sub-account label"
                    className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
                  />
                  <select
                    value={newSubRole}
                    onChange={(e) => setNewSubRole(e.target.value as 'Family' | 'Business')}
                    className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold"
                  >
                    <option value="Family">Family</option>
                    <option value="Business">Business</option>
                  </select>
                  <select
                    value={newSubAsset}
                    onChange={(e) => setNewSubAsset(e.target.value as AssetSymbol)}
                    className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold"
                  >
                    <option value="tINR">tINR</option>
                    <option value="tUSD">tUSD</option>
                    <option value="tAED">tAED</option>
                  </select>
                  <input
                    type="number"
                    value={newSubThreshold}
                    onChange={(e) => setNewSubThreshold(e.target.value)}
                    placeholder="Threshold"
                    className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (newSubName.trim()) {
                      createSubAccount(newSubName.trim(), newSubRole, newSubAsset, parseFloat(newSubThreshold) || 2000);
                      setNewSubName('');
                    }
                  }}
                  className="h-9 rounded-lg bg-indigo-600 text-white px-4 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Create Sub-Account</span>
                </button>
              </div>
            </div>
          )}

          {tab === 'recovery' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 max-w-2xl">
                  <Shield className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
                  <span>
                    2-of-{Math.max(2, guardians.length)} Social Recovery Guardians can rotate your
                    device passkey if your phone is lost. Zero seed phrases ever exist.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={simulateRecoveryVote}
                  className="h-9 rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Simulate 2-of-{Math.max(2, guardians.length)} Recovery Drill
                </button>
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
                  className="h-9 rounded-lg bg-indigo-600 text-white px-4 text-xs font-semibold inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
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
                  className="h-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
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
