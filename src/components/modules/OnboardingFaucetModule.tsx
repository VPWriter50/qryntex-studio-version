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
import {
  Award,
  CheckCircle2,
  Droplets,
  Fingerprint,
  Globe,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  APP_NAME,
  ASSETS,
  AssetSymbol,
  DEFAULT_REGION_RULES,
  formatInr,
  normalizeRegionCode,
  REGION_LIST,
  RegionCode,
  toInr,
} from '../../lib/config';
import { getCopy } from '../../lib/i18n/translations';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { ComplianceBadge } from '../ui/SharedPrimitives';

export function OnboardingIdentityView() {
  const {
    identity,
    completeOnboarding,
    setRegion,
    addToast,
  } = useOnChainOneStore();
  const t = getCopy();

  const [contact, setContact] = useState(identity.contact);
  const [username, setUsername] = useState(identity.username);
  const [region, setReg] = useState<RegionCode>(normalizeRegionCode(identity.region));
  const [consent, setConsent] = useState(identity.testConsentAccepted);
  const [passkeyDone, setPasskeyDone] = useState(true);
  const [vouchDone, setVouchDone] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const computedScore = 40 + (passkeyDone ? 30 : 0) + (vouchDone ? 16 : 0) + (consent ? 10 : 0);

  async function handleSaveAccount(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) {
      addToast('Please accept the test-only, zero-value disclosure to continue.', 'warning');
      return;
    }
    const cleaned = username.trim().toLowerCase().replace(/[^a-z0-9.]/g, '');
    if (cleaned.length < 3) {
      addToast('Username must be at least 3 letters/numbers.', 'warning');
      return;
    }
    setSubmitting(true);
    await completeOnboarding({
      contact: contact.trim() || 'demo@onchainone.test',
      username: cleaned,
      region,
      humanScore: computedScore,
    });
    setSubmitting(false);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-600 via-violet-600 to-teal-600 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>ERC-4337 Non-Custodial Smart Account · English · Zero Seed Phrases</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {t.onboardingWelcome} {APP_NAME}
          </h1>
          <p className="text-sm text-indigo-100 leading-relaxed">
            One passkey-protected smart account and @username for payments, freelancer escrow,
            payroll, remittance corridors, and DEX experiments. Unrestricted testnet access across all
            14 global regions (IND, EU, UAE, UK, MALAY, JAP, SKOREA, HK, AUS, NZ, Singapore, USA,
            Canada & LATAM).
          </p>
        </div>

        <div className="rounded-xl bg-slate-950/30 border border-white/20 p-4 min-w-[240px] space-y-2 text-xs">
          <div className="text-indigo-200 font-semibold">{t.humanVerification}</div>
          <div className="font-mono tabular-nums text-3xl font-bold">{computedScore} / 100</div>
          <div className="h-2 rounded-full bg-white/20 overflow-hidden">
            <div className="h-full bg-teal-400 rounded-full" style={{ width: `${computedScore}%` }} />
          </div>
          <div className="text-indigo-100">
            Higher verified scores unlock Genesis Campaign badges & action-verified rewards.
          </div>
        </div>
      </div>

      {/* Visual Architecture Flow Infographic */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { step: '01. Device Passkey', desc: 'Biometric enclave signs operations—no 12-word phrase', color: 'border-indigo-200 dark:border-indigo-900/50 text-indigo-600 dark:text-indigo-400' },
          { step: '02. @Username Map', desc: 'Human-readable handle bound to your smart account', color: 'border-cyan-200 dark:border-cyan-900/50 text-cyan-600 dark:text-cyan-400' },
          { step: '03. Paymaster Gas', desc: 'Fees sponsored automatically on Base Sepolia Sim', color: 'border-teal-200 dark:border-teal-900/50 text-teal-600 dark:text-teal-400' },
          { step: '04. Social Guardians', desc: '2-of-N trusted peers rotate lost device keys safely', color: 'border-violet-200 dark:border-violet-900/50 text-violet-600 dark:text-violet-400' },
        ].map((item) => (
          <div
            key={item.step}
            className={`rounded-xl border bg-white dark:bg-slate-900 p-4 space-y-1 ${item.color}`}
          >
            <div className="text-xs font-bold">{item.step}</div>
            <p className="text-xs text-slate-600 dark:text-slate-400">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSaveAccount}
          className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Smart Account Setup & @Username Claim
            </h2>
            <span className="text-xs font-mono text-teal-600 dark:text-teal-400 font-semibold">
              Gas: Sponsored
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Email or Phone (Test Alias Only)
              </label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="name@onchainone.test"
                className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.claimUsername}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-mono text-slate-400">
                  @
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-7 pr-3 font-mono text-sm font-semibold"
                />
              </div>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Global Region Context (All 14 Regions Unrestricted)
              </label>
              <select
                value={region}
                onChange={(e) => {
                  const next = e.target.value as RegionCode;
                  setReg(next);
                  setRegion(next);
                }}
                className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-semibold"
              >
                {REGION_LIST.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.label} — {r.currency} ({r.corridorHint})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3">
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              Zero-Private-Key Verification Checks (Simulated)
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPasskeyDone((v) => !v)}
                className={`h-9 rounded-lg border px-3 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  passkeyDone
                    ? 'border-teal-500/40 bg-teal-500/10 text-teal-700 dark:text-teal-300'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600'
                }`}
              >
                <Fingerprint className="h-3.5 w-3.5" />
                <span>{passkeyDone ? 'Device Passkey Verified (+30)' : 'Verify Device Passkey'}</span>
              </button>

              <button
                type="button"
                onClick={() => setVouchDone((v) => !v)}
                className={`h-9 rounded-lg border px-3 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  vouchDone
                    ? 'border-teal-500/40 bg-teal-500/10 text-teal-700 dark:text-teal-300'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600'
                }`}
              >
                <UserCheck className="h-3.5 w-3.5" />
                <span>{vouchDone ? 'Peer Vouch Attested (+16)' : 'Add Peer Vouch Check'}</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              We never ask for or store seed phrases or raw private keys. Passkey credentials live on
              your device hardware enclave (simulated in this build).
            </p>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
            <span>
              I understand {APP_NAME} is a <strong>TESTNET-ONLY</strong> prototype. All tokens
              (tUSD, tINR, tAED, OCO) have <strong>zero real monetary value</strong> and there is no
              token sale.
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:opacity-95 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>
              {submitting ? 'Deploying Simulated Smart Account...' : 'Save Smart Account & Update @Handle'}
            </span>
          </button>
        </form>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Active Identity & Attestation Profile
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Handle</span>
                <span className="font-mono font-semibold">@{identity.username}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800 gap-2">
                <span className="text-slate-500 shrink-0">Smart Account</span>
                <span className="font-mono truncate">{identity.smartAccountAddress}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Auth Mode</span>
                <span className="font-semibold text-teal-600 dark:text-teal-400">
                  {identity.passkeyLabel}
                </span>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                On-Chain Reputation Badges (Simulated)
              </div>
              <div className="flex flex-wrap gap-2">
                {identity.badges.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1 rounded-md border border-teal-500/30 bg-teal-500/10 px-2.5 py-1 text-[11px] font-semibold text-teal-700 dark:text-teal-300"
                  >
                    <Award className="h-3 w-3" />
                    <span>{b}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-cyan-500" />
                <span>Unrestricted Region Access ({region})</span>
              </span>
              <ComplianceBadge status={DEFAULT_REGION_RULES[region].dexSwap} />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {DEFAULT_REGION_RULES[region].complianceNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestnetFaucetView() {
  const { balances, lastFaucetClaimMs, adminConfig, claimDailyFaucet, navigate } = useOnChainOneStore();
  const [claiming, setClaiming] = useState(false);

  const drip: { asset: AssetSymbol; amount: number }[] = (
    ['tUSD', 'tINR', 'tAED', 'tETH', 'tBTC', 'OCO'] as AssetSymbol[]
  ).map((asset) => ({
    asset,
    amount: adminConfig.faucetDripAmounts[asset] ?? 0,
  }));

  const dripChartData = drip.map((d) => ({
    asset: d.asset,
    inrValue: Math.round(toInr(d.asset, d.amount)),
    color: ASSETS[d.asset].color,
  }));

  async function handleClaim() {
    setClaiming(true);
    await claimDailyFaucet();
    setClaiming(false);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-gradient-to-r from-teal-600 via-cyan-600 to-indigo-600 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-100">
            <Droplets className="h-4 w-4" />
            <span>
              Base Sepolia Test Faucet (Simulated · Zero Value)
              {!adminConfig.faucetEnabled ? ' · PAUSED BY ADMIN' : ''}
            </span>
          </div>
          <h1 className="text-2xl font-bold">Daily Testnet Funds Faucet</h1>
          <p className="text-xs text-teal-100">
            Mint free simulated stablecoins and native test assets to try every {APP_NAME} feature.
          </p>
        </div>

        <button
          type="button"
          disabled={claiming || !adminConfig.faucetEnabled}
          onClick={handleClaim}
          className="h-11 px-5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 disabled:opacity-60 text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Droplets className="h-4 w-4" />
          <span>
            {!adminConfig.faucetEnabled
              ? 'Faucet Paused by Admin'
              : claiming
              ? 'Minting Test Tokens...'
              : 'Claim Daily Test Funds'}
          </span>
        </button>
      </div>

      {/* Drip Value Chart Infographic */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm font-bold">Faucet Mint Breakdown (INR Equivalent per Claim)</div>
          <span className="font-mono text-xs text-teal-600 font-semibold">
            Total Drop ≈ {formatInr(dripChartData.reduce((s, x) => s + x.inrValue, 0))} (Test)
          </span>
        </div>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dripChartData}>
              <XAxis dataKey="asset" tick={{ fontSize: 11 }} stroke="#64748B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
              <Tooltip />
              <Bar dataKey="inrValue" radius={[6, 6, 0, 0]}>
                {dripChartData.map((d) => (
                  <Cell key={d.asset} fill={d.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {drip.map((item) => {
          const meta = ASSETS[item.asset];
          return (
            <div
              key={item.asset}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span
                    className="h-6 w-6 rounded-md text-white text-[10px] font-bold flex items-center justify-center"
                    style={{ backgroundColor: meta.color }}
                  >
                    {item.asset.slice(0, 3)}
                  </span>
                  <span>
                    +{item.amount.toLocaleString('en-IN')} {item.asset}
                  </span>
                </span>
                <span className="text-[11px] font-mono text-teal-600 dark:text-teal-400">
                  +{formatInr(toInr(item.asset, item.amount))}
                </span>
              </div>
              <div className="text-xs text-slate-500">{meta.description}</div>
              <div className="pt-1 border-t border-slate-100 dark:border-slate-800 flex justify-between text-[11px] font-mono text-slate-500">
                <span>Current Balance:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {balances[item.asset].toLocaleString('en-IN', { maximumFractionDigits: 4 })}{' '}
                  {item.asset}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <CheckCircle2 className="h-4 w-4 text-teal-500" />
          <span>
            Last faucet claim:{' '}
            {lastFaucetClaimMs ? new Date(lastFaucetClaimMs).toLocaleTimeString() : 'Ready now'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => navigate('quests')}
          className="font-semibold text-indigo-600 dark:text-teal-400 hover:underline cursor-pointer"
        >
          Go to Genesis Testnet Campaign →
        </button>
      </div>
    </div>
  );
}
