import React, { useEffect, useState } from 'react';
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
  Activity,
  Building2,
  CheckCircle2,
  Download,
  Pause,
  Play,
  Plus,
  ShieldCheck,
  Upload,
  Users,
} from 'lucide-react';
import { ASSET_LIST, AssetSymbol, formatDisplayFiat, toInr } from '../../lib/config';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

const TEAM_COLORS = ['#4F46E5', '#0D9488', '#7C3AED', '#0891B2', '#F59E0B'];

export function PayrollModule() {
  const {
    teamMembers,
    streams,
    payrollApprovals,
    displayCurrency,
    addTeamMember,
    runPayrollBatch,
    approvePayrollItem,
    startStream,
    claimStream,
    toggleStreamActive,
    addToast,
  } = useOnChainOneStore();

  const [nowMs, setNowMs] = useState(Date.now());
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [role, setRole] = useState('Engineer');
  const [splitPct, setSplitPct] = useState('10');
  const [salary, setSalary] = useState('800');
  const [asset, setAsset] = useState<AssetSymbol>('tUSD');

  const [streamHandle, setStreamHandle] = useState('meera.ops');
  const [streamName, setStreamName] = useState('Meera Iyer');
  const [streamAsset, setStreamAsset] = useState<AssetSymbol>('tUSD');
  const [streamAmount, setStreamAmount] = useState('300');

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const totalSplitPct = teamMembers.reduce((s, m) => s + m.splitPct, 0);

  const splitChartData = teamMembers.map((m, idx) => ({
    name: m.name.split(' ')[0],
    inrValue: Math.round(toInr(m.asset, m.monthlySalary)),
    splitPct: m.splitPct,
    color: TEAM_COLORS[idx % TEAM_COLORS.length],
  }));

  function exportRosterCsv() {
    const header = 'Name,Handle,Role,SplitPct,MonthlySalary,Asset,INR_Equiv';
    const rows = teamMembers.map((m) =>
      [m.name, m.handle, m.role, m.splitPct, m.monthlySalary, m.asset, Math.round(toInr(m.asset, m.monthlySalary))].join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'onchainone-payroll-roster.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleCsvImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    addTeamMember('Vikram Joshi (CSV)', 'vikram.csv', 'QA Engineer', 15, 750, 'tUSD');
    addToast(`Imported sample contributor from ${file.name}`, 'success');
    e.target.value = '';
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-gradient-to-r from-teal-600 via-emerald-600 to-indigo-600 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-teal-100 mb-1">
            PaymentRouterAndStreams · Multi-Sig Signer Queue · Gas: Sponsored
          </div>
          <h1 className="font-display text-2xl font-bold">Payroll, % Splits & Live Salary Streams</h1>
          <p className="text-xs text-teal-100 mt-1">
            1-click batch payroll, % split payouts, multi-sig approval queue, and pausable per-second salary streams (Testnet).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="h-10 rounded-xl bg-white/15 border border-white/25 px-3.5 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer">
            <Upload className="h-3.5 w-3.5" />
            <span>Import CSV</span>
            <input type="file" accept=".csv" onChange={handleCsvImport} className="hidden" />
          </label>
          <button
            type="button"
            onClick={exportRosterCsv}
            className="h-10 rounded-xl bg-white/15 border border-white/25 px-3.5 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={runPayrollBatch}
            className="h-10 rounded-xl bg-white text-teal-700 hover:bg-teal-50 px-4 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Run 1-Click Batch Payroll</span>
          </button>
        </div>
      </div>

      {/* Live Per-Second Salary Streams */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-bold">
            <Activity className="h-4 w-4 text-teal-500" />
            <span>Live Per-Second Salary Streams</span>
          </div>
          <span className="text-xs font-mono text-teal-600 dark:text-teal-400 font-semibold">
            Accruing every second · Gas: Sponsored
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {streams.map((st, idx) => {
            const elapsedSec = st.active ? Math.max(0, (nowMs - st.startedAtMs) / 1000) : 0;
            const accrued = st.active
              ? Math.min(st.totalAmount, st.claimedAmount + elapsedSec * st.perSecondRate)
              : st.claimedAmount;
            const claimable = Math.max(0, accrued - st.claimedAmount);
            return (
              <div
                key={st.id}
                className={`rounded-xl border p-4 space-y-2.5 ${
                  idx % 2 === 0
                    ? 'border-teal-200 dark:border-teal-900/50 bg-teal-500/5'
                    : 'border-indigo-200 dark:border-indigo-900/50 bg-indigo-500/5'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold">{st.recipientName}</div>
                    <div className="font-mono text-xs text-slate-500">
                      @{st.recipientHandle} · {st.active ? 'Streaming' : 'Paused'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-semibold text-teal-600 dark:text-teal-400">
                      +{st.perSecondRate} {st.asset}/sec
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleStreamActive(st.id)}
                      className="h-7 rounded-md border border-slate-300 dark:border-slate-700 px-2 text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {st.active ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      <span>{st.active ? 'Pause' : 'Resume'}</span>
                    </button>
                  </div>
                </div>
                <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                  {accrued.toFixed(5)} {st.asset}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                  <span>Claimable: {claimable.toFixed(4)} {st.asset}</span>
                  <span>Cap: {st.totalAmount} {st.asset}</span>
                </div>
                <button
                  type="button"
                  disabled={claimable <= 0}
                  onClick={() => claimStream(st.id)}
                  className="w-full h-9 rounded-lg bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Claim Accrued Stream ({claimable.toFixed(4)} {st.asset})
                </button>
              </div>
            );
          })}
        </div>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-5 gap-2">
          <input
            type="text"
            value={streamName}
            onChange={(e) => setStreamName(e.target.value)}
            placeholder="Recipient Name"
            className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
          />
          <input
            type="text"
            value={streamHandle}
            onChange={(e) => setStreamHandle(e.target.value)}
            placeholder="@handle"
            className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
          />
          <input
            type="number"
            value={streamAmount}
            onChange={(e) => setStreamAmount(e.target.value)}
            className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
          />
          <select
            value={streamAsset}
            onChange={(e) => setStreamAsset(e.target.value as AssetSymbol)}
            className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold"
          >
            <option value="tUSD">tUSD</option>
            <option value="tINR">tINR</option>
          </select>
          <button
            type="button"
            onClick={() =>
              startStream(
                streamHandle.replace(/^@/, ''),
                streamName || streamHandle,
                streamAsset,
                parseFloat(streamAmount) || 100
              )
            }
            className="h-9 rounded-lg bg-indigo-600 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start 30-Day Stream
          </button>
        </div>
      </div>

      {/* Team Split Chart + Multi-Sig Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-base font-bold">
              <Users className="h-4 w-4 text-indigo-500" />
              <span>Team Workspace & Monthly Allocation ({displayCurrency} Equiv.)</span>
            </div>
            <span
              className={`font-mono tabular-nums text-xs font-semibold ${
                totalSplitPct === 100
                  ? 'text-teal-600 dark:text-teal-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {teamMembers.length} Contributors · Total Split: {totalSplitPct}%
            </span>
          </div>

          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
            {splitChartData.map((d) => (
              <div
                key={d.name}
                style={{ width: `${Math.min(100, d.splitPct)}%`, backgroundColor: d.color }}
                title={`${d.name}: ${d.splitPct}%`}
              />
            ))}
          </div>

          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={splitChartData}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
                <Tooltip />
                <Bar dataKey="inrValue" radius={[6, 6, 0, 0]}>
                  {splitChartData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                  <th className="py-2 pr-3">Member</th>
                  <th className="py-2 pr-3">Role</th>
                  <th className="py-2 pr-3">Split %</th>
                  <th className="py-2 text-right">Monthly Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {teamMembers.map((m) => (
                  <tr key={m.id}>
                    <td className="py-2.5 pr-3">
                      <div className="font-semibold">{m.name}</div>
                      <div className="font-mono text-slate-500">@{m.handle}</div>
                    </td>
                    <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">{m.role}</td>
                    <td className="py-2.5 pr-3 font-mono tabular-nums font-semibold">{m.splitPct}%</td>
                    <td className="py-2.5 text-right font-mono tabular-nums">
                      <div className="font-bold">
                        {m.monthlySalary.toLocaleString('en-IN')} {m.asset}
                      </div>
                      <div className="text-[11px] text-teal-600 dark:text-teal-400">
                        ≈ {formatDisplayFiat(toInr(m.asset, m.monthlySalary), displayCurrency)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs"
            />
            <input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@handle"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs font-mono"
            />
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Role"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs"
            />
            <input
              type="number"
              value={splitPct}
              onChange={(e) => setSplitPct(e.target.value)}
              placeholder="%"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs font-mono"
            />
            <div className="flex gap-1">
              <input
                type="number"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="w-16 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-mono"
              />
              <select
                value={asset}
                onChange={(e) => setAsset(e.target.value as AssetSymbol)}
                className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-1 text-xs"
              >
                <option value="tUSD">tUSD</option>
                <option value="tINR">tINR</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() => {
                if (name.trim() && handle.trim()) {
                  addTeamMember(
                    name.trim(),
                    handle.trim().replace(/^@/, ''),
                    role,
                    parseFloat(splitPct) || 10,
                    parseFloat(salary) || 500,
                    asset
                  );
                  setName('');
                  setHandle('');
                }
              }}
              className="h-9 rounded-lg bg-indigo-600 text-white text-xs font-semibold inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2 text-base font-bold">
            <ShieldCheck className="h-4 w-4 text-teal-500" />
            <span>Multi-Sig Approval Queue</span>
          </div>
          {payrollApprovals.map((pa) => (
            <div
              key={pa.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2.5 text-xs"
            >
              <div className="font-bold">{pa.title}</div>
              <div className="font-mono tabular-nums text-lg font-bold">
                {pa.totalAmount.toLocaleString('en-IN')} {pa.asset}
              </div>
              <div className="text-slate-500">
                Signers: {pa.approvals} / {pa.requiredApprovals} required
              </div>
              {pa.executed ? (
                <div className="inline-flex items-center gap-1 font-semibold text-teal-600">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Executed On-Chain (Sim)</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => approvePayrollItem(pa.id)}
                  className="w-full h-9 rounded-lg bg-indigo-600 text-white font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sign & Execute Approval ({pa.approvals + 1}/{pa.requiredApprovals})
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TreasuryModule() {
  const { balances, transactions, displayCurrency, runPayrollBatch, navigate } = useOnChainOneStore();

  const totalTreasuryInr = ASSET_LIST.reduce(
    (sum, a) => sum + toInr(a.symbol, balances[a.symbol]),
    0
  );

  const reserveChartData = ASSET_LIST.map((a) => ({
    symbol: a.symbol,
    inrValue: Math.round(toInr(a.symbol, balances[a.symbol])),
    color: a.color,
  }));

  function exportAccountingCsv() {
    const header = 'ID,Timestamp,Type,From,To,Asset,Amount,INR_Equivalent,TxHash';
    const rows = transactions.map((tx) =>
      [tx.id, `"${tx.timestamp}"`, tx.type, tx.from, tx.to, tx.asset, tx.amount, Math.round(tx.inrEquivalent), tx.txHash].join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'onchainone-treasury-accounting.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-violet-200 dark:border-violet-900/50 bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-violet-100 mb-1">
            Operating Multi-Asset Reserve · ERC-4626 Sim · Risk-Labeled Allocations
          </div>
          <h1 className="font-display text-2xl font-bold">Business Treasury & Risk-Labeled Yield (Simulated)</h1>
          <p className="text-xs text-violet-100 mt-1">
            Multi-currency operating reserves, bulk payouts, accounting CSV exports, and transparent risk-labeled yield simulations.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportAccountingCsv}
            className="h-10 rounded-xl bg-white/15 border border-white/25 px-4 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Export Accounting CSV</span>
          </button>
          <button
            type="button"
            onClick={runPayrollBatch}
            className="h-10 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 px-4 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Execute Bulk Payout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <Building2 className="h-4 w-4" />
              <span>Operating Multi-Currency Treasury Reserve (Testnet)</span>
            </div>
            <div className="font-mono tabular-nums text-3xl font-bold">
              {formatDisplayFiat(totalTreasuryInr, displayCurrency)}
            </div>
            <p className="text-xs text-slate-500">
              Live sum of operating test stablecoins and reserve tokens.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('payroll')}
            className="h-10 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Team Payroll & Approvals →
          </button>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <div className="text-sm font-bold">Treasury Reserve Breakdown (INR Value)</div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reserveChartData}>
                <XAxis dataKey="symbol" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
                <Tooltip />
                <Bar dataKey="inrValue" radius={[6, 6, 0, 0]}>
                  {reserveChartData.map((r) => (
                    <Cell key={r.symbol} fill={r.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            name: 'ERC-4626 T-Bill Reserve Sim',
            risk: 'Low Risk (Simulated)',
            apy: '4.5% Sim APY',
            cls: 'border-emerald-200 dark:border-emerald-900/50',
            note: 'Simulated short-duration treasury bill wrapper on Base Sepolia. Zero real yield.',
          },
          {
            name: 'tUSD / tINR StableFX LP Sim',
            risk: 'Medium Risk (Simulated)',
            apy: '3.8% Sim APR',
            cls: 'border-cyan-200 dark:border-cyan-900/50',
            note: 'Automated FX liquidity fees from cross-border test swaps.',
          },
          {
            name: 'Supply Chain Invoice Discount Pool',
            risk: 'Credit Risk (Simulated)',
            apy: '8.2% Sim Yield',
            cls: 'border-amber-200 dark:border-amber-900/50',
            note: 'Funds verified exporter invoices at a 4% discount until buyer settlement.',
          },
        ].map((opt) => (
          <div
            key={opt.name}
            className={`rounded-2xl border bg-white dark:bg-slate-900 p-5 space-y-2.5 ${opt.cls}`}
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-amber-600 dark:text-amber-400">{opt.risk}</span>
              <span className="font-mono font-bold text-teal-600 dark:text-teal-400">{opt.apy}</span>
            </div>
            <div className="text-sm font-bold">{opt.name}</div>
            <p className="text-xs text-slate-500 leading-relaxed">{opt.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
