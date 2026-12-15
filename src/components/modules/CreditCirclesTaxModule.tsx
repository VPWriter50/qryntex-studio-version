import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  Calculator,
  CircleDollarSign,
  Copy,
  Download,
  Lock,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { AssetSymbol, DEFAULT_REGION_RULES, formatDisplayFiat, formatInr, toInr } from '../../lib/config';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { ComplianceBadge } from '../ui/SharedPrimitives';

export function ReputationCreditModule() {
  const {
    identity,
    transactions,
    jobs,
    creditConsents,
    privacyPrefs,
    setPrivacyPref,
    toggleCreditConsent,
    addToast,
  } = useOnChainOneStore();

  const score = Math.min(
    900,
    540 + identity.humanScore * 2 + transactions.length * 8 + jobs.length * 15
  );

  const factorData = [
    { factor: 'Base Smart Acct', pts: 540, color: '#6366F1' },
    { factor: 'Human Score', pts: identity.humanScore * 2, color: '#0D9488' },
    { factor: 'Tx History', pts: Math.min(120, transactions.length * 8), color: '#0891B2' },
    { factor: 'Escrow Track', pts: Math.min(90, jobs.length * 15), color: '#7C3AED' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-teal-600 to-emerald-600 p-6 text-white shadow-lg">
        <div className="text-[11px] font-mono text-teal-100 mb-1">
          UsernameAndAttestationRegistry · Consent-Gated Credentials
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight">
          On-Chain Reputation & Portable Credit Layer
        </h1>
        <p className="text-xs text-teal-100 mt-1 max-w-2xl">
          Score derived from settled test payment history, completed escrow milestones, and human verification — shared only with your explicit consent.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 dark:text-teal-400">
            <Award className="h-4 w-4" />
            <span>On-Chain Repayment & Work Score (Testnet)</span>
          </div>
          <div className="font-mono tabular-nums text-5xl font-bold text-slate-900 dark:text-white">
            {score} <span className="text-lg text-slate-400">/ 900</span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 via-cyan-500 to-teal-500 rounded-full"
              style={{ width: `${Math.round((score / 900) * 100)}%` }}
            />
          </div>
          <div className="text-xs text-slate-500 space-y-1">
            <div>· Verified transactions: {transactions.length}</div>
            <div>· Human score contribution: {identity.humanScore}/100</div>
            <div>· Freelancer escrow history: {jobs.length} active/settled contracts</div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 flex items-center justify-between gap-2 text-xs">
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Public Leaderboard Handle</div>
              <div className="text-[11px] text-slate-500">Allow @handle on Season 1 rank</div>
            </div>
            <button
              type="button"
              onClick={() => setPrivacyPref('leaderboardOptIn', !privacyPrefs.leaderboardOptIn)}
              className={`h-8 rounded-lg px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                privacyPrefs.leaderboardOptIn
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {privacyPrefs.leaderboardOptIn ? 'Visible' : 'Private'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(
                `OnChainOne Verifiable Credential | @${identity.username} | Score ${score}/900 (Testnet Sim)`
              );
              addToast('Copied shareable verifiable credential proof', 'success');
            }}
            className="w-full h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Share Verifiable Credential Proof</span>
          </button>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Score Factor Contribution Breakdown
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={factorData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <XAxis type="number" tick={{ fontSize: 11 }} stroke="#64748B" />
                  <YAxis type="category" dataKey="factor" width={110} tick={{ fontSize: 11 }} stroke="#64748B" />
                  <Tooltip />
                  <Bar dataKey="pts" radius={[0, 6, 6, 0]}>
                    {factorData.map((entry) => (
                      <Cell key={entry.factor} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Lock className="h-4 w-4 text-indigo-500" />
              <span>Lender & Partner Consent Controls</span>
            </div>
            <p className="text-xs text-slate-500">
              You own your on-chain attestations. Toggle which external protocols or licensed credit partners can read your score summary.
            </p>
            <div className="space-y-3">
              {creditConsents.map((c) => (
                <div
                  key={c.lenderName}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{c.lenderName}</div>
                    <div className="text-slate-500">{c.purpose}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCreditConsent(c.lenderName)}
                    className={`h-8 rounded-lg px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      c.allowed
                        ? 'bg-teal-600 text-white'
                        : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {c.allowed ? 'Consent Granted' : 'Grant Access'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SavingsCirclesModule() {
  const {
    identity,
    circles,
    regionFlags,
    displayCurrency,
    createCircle,
    joinCircle,
    contributeToCircle,
    advanceCircleRound,
  } = useOnChainOneStore();

  const [name, setName] = useState('Bengaluru Tech Circle (Sim)');
  const [amount, setAmount] = useState('1500');
  const [asset, setAsset] = useState<AssetSymbol>('tINR');
  const status = (regionFlags[identity.region] ?? DEFAULT_REGION_RULES[identity.region]).savingsCircles;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 p-6 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-emerald-100">
              <span>Community Savings Pool Demo</span>
              <span>·</span>
              <ComplianceBadge status={status} />
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Rotating Savings Circles (Chit-Style Demo)
            </h1>
            <p className="text-xs text-emerald-100">
              Transparent rotating pot tracker where community members contribute test stablecoins across scheduled rounds.
            </p>
          </div>

          <div className="rounded-xl border border-amber-300/40 bg-amber-500/20 px-3.5 py-2 text-xs font-semibold text-amber-100 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>Simulated; legal review required before launch</span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="text-sm font-bold text-slate-900 dark:text-white">Create Simulated Savings Circle</div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="sm:col-span-2 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
          />
          <div className="flex gap-1">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 font-mono tabular-nums text-xs"
            />
            <select
              value={asset}
              onChange={(e) => setAsset(e.target.value as AssetSymbol)}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold"
            >
              <option value="tINR">tINR</option>
              <option value="tUSD">tUSD</option>
            </select>
          </div>
          <button
            type="button"
            onClick={() => createCircle(name, parseFloat(amount) || 1000, asset)}
            className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Create Circle
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {circles.map((c) => {
          const pct = Math.min(100, Math.round((c.currentRound / c.totalRounds) * 100));
          return (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-base text-slate-900 dark:text-white">
                  <CircleDollarSign className="h-4 w-4 text-teal-500" />
                  <span>{c.name}</span>
                </div>
                <span className="font-mono tabular-nums text-xs font-semibold text-teal-600 dark:text-teal-400">
                  Round {c.currentRound}/{c.totalRounds}
                </span>
              </div>

              <div className="space-y-1">
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <div className="text-[11px] text-slate-400 font-mono tabular-nums">Cycle Progress: {pct}%</div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono tabular-nums bg-slate-50 dark:bg-slate-950 p-3 rounded-xl">
                <div>
                  Contribution: {c.contributionAmount} {c.asset}
                </div>
                <div>
                  Pot: {c.potAmount} {c.asset} ({formatDisplayFiat(toInr(c.asset, c.potAmount), displayCurrency)})
                </div>
              </div>

              <div className="text-xs text-slate-500">
                Members: {c.members.map((m) => `@${m}`).join(', ')}
              </div>

              <div className="flex flex-wrap gap-2">
                {!c.joined ? (
                  <button
                    type="button"
                    onClick={() => joinCircle(c.id)}
                    className="flex-1 h-9 rounded-lg border border-indigo-500 text-indigo-600 dark:text-indigo-300 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Join Circle
                  </button>
                ) : c.myPaidThisRound ? (
                  <div className="flex-1 flex items-center text-xs font-semibold text-teal-600 dark:text-teal-400">
                    ✓ Contributed for Round {c.currentRound}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => contributeToCircle(c.id)}
                    className="flex-1 h-9 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Contribute {c.contributionAmount} {c.asset}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => advanceCircleRound(c.id)}
                  className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3 text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="h-3 w-3" />
                  <span>Advance Round</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function IndiaTaxToolModule() {
  const { transactions } = useOnChainOneStore();
  const [gainMarginPct, setGainMarginPct] = useState('18');
  const [tdsThresholdInr, setTdsThresholdInr] = useState('10000');

  const summary = useMemo(() => {
    const taxableVolume = transactions
      .filter((t) => ['DEX Swap', 'Merchant Checkout', 'Transfer', 'Remittance', 'Payment Link'].includes(t.type))
      .reduce((s, t) => s + t.inrEquivalent, 0);
    const margin = (parseFloat(gainMarginPct) || 0) / 100;
    const estGains = taxableVolume * margin;
    const vdaTax30 = Math.round(estGains * 0.3);
    const cess4 = Math.round(vdaTax30 * 0.04);
    const thresh = parseFloat(tdsThresholdInr) || 10000;
    const tds1Pct = taxableVolume > thresh ? Math.round(taxableVolume * 0.01) : 0;
    return { taxableVolume, estGains, vdaTax30, cess4, tds1Pct };
  }, [transactions, gainMarginPct, tdsThresholdInr]);

  const taxChartData = [
    { item: 'Tx Volume', inr: Math.round(summary.taxableVolume), color: '#4F46E5' },
    { item: 'Est. Gains', inr: Math.round(summary.estGains), color: '#0891B2' },
    { item: '30% Tax+Cess', inr: Math.round(summary.vdaTax30 + summary.cess4), color: '#F59E0B' },
    { item: '1% TDS 194S', inr: Math.round(summary.tds1Pct), color: '#0D9488' },
  ];

  function exportAccountantCsv() {
    const header = 'TxID,Date,Type,Asset,Amount,INR_Equiv,Est_1Pct_TDS_INR,TxHash';
    const rows = transactions.map((t) =>
      [
        t.id,
        `"${t.timestamp}"`,
        t.type,
        t.asset,
        t.amount,
        Math.round(t.inrEquivalent),
        Math.round(t.inrEquivalent * 0.01),
        t.txHash,
      ].join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'onchainone-india-vda-tax-summary.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-indigo-600 p-6 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-amber-100">
              Educational Ledger Compliance Preview · Section 115BBH & 194S (Sim)
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              India VDA Tax & 1% TDS Estimator (Educational Demo)
            </h1>
            <p className="text-xs text-amber-100">
              Imports your simulated wallet ledger to illustrate 30% VDA gains & 1% TDS calculations. Testnet funds have zero tax liability.
            </p>
          </div>
          <button
            type="button"
            onClick={exportAccountantCsv}
            className="h-10 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 px-4 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>Download Accountant CSV</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
        Disclaimer: Educational simulation only — not tax or legal advice. Real-world Indian tax
        compliance depends on your CA review and licensed exchange/VASP filings.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Simulated Tx Volume', val: formatInr(summary.taxableVolume), accent: 'text-indigo-600 dark:text-indigo-400' },
          { label: 'Est. VDA Gains (Configurable)', val: formatInr(summary.estGains), accent: 'text-cyan-600 dark:text-cyan-400' },
          { label: '30% VDA Tax + 4% Cess (Sim)', val: formatInr(summary.vdaTax30 + summary.cess4), accent: 'text-amber-600 dark:text-amber-400' },
          { label: '1% TDS Section 194S (Sim)', val: formatInr(summary.tds1Pct), accent: 'text-teal-600 dark:text-teal-400' },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1"
          >
            <div className="text-xs text-slate-500">{card.label}</div>
            <div className={`font-mono tabular-nums text-xl font-bold ${card.accent}`}>
              {card.val}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            VDA Volume vs Estimated Tax & TDS Breakdown (₹ Simulated)
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taxChartData}>
                <XAxis dataKey="item" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
                <Tooltip formatter={(v) => formatInr(Number(v ?? 0))} />
                <Bar dataKey="inr" radius={[8, 8, 0, 0]}>
                  {taxChartData.map((entry) => (
                    <Cell key={entry.item} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Calculator className="h-4 w-4 text-indigo-500" />
            <span>Configurable Estimator Assumptions</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold">Assumed Realized Gain Margin (%)</label>
              <input
                type="number"
                value={gainMarginPct}
                onChange={(e) => setGainMarginPct(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono tabular-nums"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Annual 1% TDS Threshold (₹)</label>
              <input
                type="number"
                value={tdsThresholdInr}
                onChange={(e) => setTdsThresholdInr(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono tabular-nums"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
