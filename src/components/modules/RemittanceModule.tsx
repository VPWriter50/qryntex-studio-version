import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, Globe, Send } from 'lucide-react';
import {
  DEFAULT_REGION_RULES,
  formatDisplayFiat,
  formatInr,
  normalizeRegionCode,
} from '../../lib/config';
import { REMITTANCE_CORRIDORS } from '../../lib/mock/seedData';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { ComplianceBadge, StatusTimeline } from '../ui/SharedPrimitives';

export function RemittanceModule() {
  const {
    identity,
    balances,
    remittances,
    regionFlags,
    displayCurrency,
    adminConfig,
    executeRemittance,
  } = useOnChainOneStore();

  const [corridorId, setCorridorId] = useState(REMITTANCE_CORRIDORS[0].id);
  const [sendAmount, setSendAmount] = useState('1000');
  const [recipientHandle, setRecipientHandle] = useState(identity.username);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [sending, setSending] = useState(false);

  const corridor = REMITTANCE_CORRIDORS.find((c) => c.id === corridorId) ?? REMITTANCE_CORRIDORS[0];
  const effectiveSimFeePct = adminConfig.corridorFeeOverrides[corridor.id] ?? corridor.simFeePct;
  const amt = parseFloat(sendAmount) || 0;
  const grossInr = amt * corridor.rateToInr;
  const simReceiveInr = Math.round(grossInr * (1 - effectiveSimFeePct / 100));
  const wireReceiveInr = Math.round(grossInr * (1 - corridor.wireFeePct / 100));
  const wiseReceiveInr = Math.round(grossInr * (1 - corridor.wiseFeePct / 100));
  const wuReceiveInr = Math.round(grossInr * (1 - corridor.wuFeePct / 100));

  const regCode = normalizeRegionCode(identity.region);
  const regionStatus = (regionFlags[regCode] ?? DEFAULT_REGION_RULES[regCode]).remittanceOffRamp;

  const compareChartData = [
    { name: 'OnChainOne', payout: simReceiveInr, color: '#0D9488' },
    { name: 'Wise (Ref)', payout: wiseReceiveInr, color: '#4F46E5' },
    { name: 'Western Union', payout: wuReceiveInr, color: '#F59E0B' },
    { name: 'Traditional Wire', payout: wireReceiveInr, color: '#64748B' },
  ];

  const totalSentCount = remittances.length;
  const totalSavedInr = remittances.reduce((s, r) => s + r.feeSavedInr, 0);

  async function handleSend() {
    setSending(true);
    await executeRemittance(corridor.id, amt, recipientHandle.replace(/^@/, ''));
    setSending(false);
    setStep(3);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-cyan-200 dark:border-cyan-900/50 bg-gradient-to-r from-cyan-600 via-teal-600 to-emerald-600 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-cyan-100 mb-1">
            StableFX Remittance · 13 Inbound Corridors · Edge Off-Ramps Simulated
          </div>
          <h1 className="font-display text-2xl font-bold">Global Remittance Corridors (All 13 Inbound Routes)</h1>
          <p className="text-xs text-cyan-100 mt-1">
            Open corridors from UAE, USA, EU, UK, Singapore, Malaysia, Japan, South Korea, HK, Australia, NZ, Canada & LATAM → India.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-white/15 px-3 py-1.5 rounded-xl shrink-0">
          <span>Off-Ramp ({regCode}):</span>
          <ComplianceBadge status={regionStatus} />
        </div>
      </div>

      {/* Corridor Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-cyan-200 dark:border-cyan-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">Active Routes</div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1">{REMITTANCE_CORRIDORS.length} Corridors</div>
        </div>
        <div className="rounded-xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">Selected Spread</div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1">{effectiveSimFeePct}% (Sim)</div>
        </div>
        <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Completed Transfers</div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1">{totalSentCount}</div>
        </div>
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Est. Wire Savings</div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1">
            {formatDisplayFiat(totalSavedInr, displayCurrency)}
          </div>
        </div>
      </div>

      {/* 13 Global Corridor Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {REMITTANCE_CORRIDORS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setCorridorId(c.id);
              setStep(1);
            }}
            className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
              corridor.id === c.id
                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-500/50'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <Globe className="h-3.5 w-3.5 text-cyan-500 shrink-0" />
              <span className="truncate">{c.label}</span>
            </div>
            <div className="mt-1 font-mono tabular-nums text-[11px] text-teal-600 dark:text-teal-400">
              1 {c.sendAsset} ≈ ₹{c.rateToInr}
            </div>
          </button>
        ))}
      </div>

      {/* 3-Step Flow + Interactive Comparison BarChart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>Step {step} of 3 · {corridor.label}</span>
            <span className="font-mono tabular-nums text-slate-500">
              Available: {balances[corridor.sendAsset].toLocaleString('en-IN')} {corridor.sendAsset}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold">Send Amount ({corridor.sendAsset})</label>
              <input
                type="number"
                value={sendAmount}
                onChange={(e) => setSendAmount(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-base font-bold"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">Recipient @Username in India</label>
              <input
                type="text"
                value={recipientHandle}
                onChange={(e) => setRecipientHandle(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-sm"
              />
            </div>
          </div>

          <div className="rounded-xl bg-teal-500/10 border border-teal-500/25 p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                Recipient Receives (Simulated tINR)
              </div>
              <div className="font-mono tabular-nums text-2xl font-bold text-teal-700 dark:text-teal-300">
                {formatInr(simReceiveInr)}
              </div>
            </div>
            <div className="text-right text-xs font-mono text-slate-500">
              <div>Est. Fee: {effectiveSimFeePct}%</div>
              <div>Arrival: {corridor.eta}</div>
            </div>
          </div>

          <StatusTimeline
            steps={['1. On-Ramp (Sim)', '2. Stablecoin Transit', '3. INR Off-Ramp (Sim)', '4. Delivered']}
            currentIndex={step === 1 ? 0 : step === 2 ? 1 : 3}
          />

          <div className="flex gap-2">
            {step === 1 && (
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 h-11 rounded-xl bg-indigo-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Preview Corridor Route</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {step >= 2 && (
              <button
                type="button"
                disabled={sending}
                onClick={handleSend}
                className="flex-1 h-11 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{sending ? 'Settling Remittance...' : 'Confirm & Send Test Remittance'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold">Illustrative Cost & Payout Infographic</h2>
            <p className="text-xs text-slate-500">
              Simulated recipient INR payout for {amt} {corridor.sendAsset} (benchmark illustration).
            </p>
          </div>

          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={compareChartData} layout="vertical">
                <XAxis type="number" hide domain={['dataMin - 1000', 'auto']} />
                <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11 }} stroke="#64748B" />
                <Tooltip />
                <Bar dataKey="payout" radius={[0, 6, 6, 0]}>
                  {compareChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {[
              { name: 'OnChainOne (Testnet Sim)', payout: simReceiveInr, pct: effectiveSimFeePct, eta: '~4 sec', highlight: true },
              { name: 'Wise (Illustrative Ref)', payout: wiseReceiveInr, pct: corridor.wiseFeePct, eta: '1–4 hrs', highlight: false },
              { name: 'Western Union (Illustrative Ref)', payout: wuReceiveInr, pct: corridor.wuFeePct, eta: 'Same day', highlight: false },
              { name: 'Traditional Wire Transfer', payout: wireReceiveInr, pct: corridor.wireFeePct, eta: '1–3 days', highlight: false },
            ].map((row) => (
              <div
                key={row.name}
                className={`rounded-xl border p-2.5 flex items-center justify-between text-xs ${
                  row.highlight
                    ? 'border-teal-500/40 bg-teal-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                }`}
              >
                <div>
                  <div className="font-bold">{row.name}</div>
                  <div className="text-slate-500">
                    Fee ~{row.pct}% · ETA: {row.eta}
                  </div>
                </div>
                <div className="font-mono tabular-nums text-sm font-bold">{formatInr(row.payout)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="text-sm font-bold">Recipient Payout Tracker & History</div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {remittances.map((r) => (
            <div key={r.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <div className="font-semibold">
                  {r.corridor} → @{r.recipientHandle}
                </div>
                <div className="font-mono text-slate-500">
                  {r.sendAmount} {r.sendAsset} · Saved ~{formatDisplayFiat(r.feeSavedInr, displayCurrency)} vs wire · {r.createdAt}
                </div>
              </div>
              <div className="text-right font-mono tabular-nums">
                <div className="font-bold text-teal-600 dark:text-teal-400">
                  +{formatInr(r.receiveInr)} ({r.stage})
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
