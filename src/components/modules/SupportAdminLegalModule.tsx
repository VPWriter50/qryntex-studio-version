import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Database,
  Download,
  EyeOff,
  FileText,
  Globe,
  HelpCircle,
  KeyRound,
  Lock,
  Scale,
  Settings,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  APP_NAME,
  CHAIN_CONFIG,
  REGION_LIST,
  RegionCode,
} from '../../lib/config';
import { LEARN_GUIDES } from '../../lib/mock/seedData';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

export function LearnHelpModule() {
  const { addToast, navigate } = useOnChainOneStore();
  const [supportMsg, setSupportMsg] = useState('');
  const [selectedGuideId, setSelectedGuideId] = useState(LEARN_GUIDES[0].id);

  const activeGuide = LEARN_GUIDES.find((g) => g.id === selectedGuideId) ?? LEARN_GUIDES[0];

  return (
    <div className="space-y-6">
      {/* Colorful Hero Header — Zero-Pill Kicker */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 p-6 text-white shadow-lg">
        <div className="text-[11px] font-mono text-cyan-100 mb-1">
          8-Chapter Interactive Testnet Playbook · Scam Protection · Walkthroughs
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight">
          Detailed Testnet Guides, Safety Tips & Help Center
        </h1>
        <p className="text-xs text-cyan-100 mt-1 max-w-2xl">
          Explore step-by-step plain-English walkthroughs for every core system, scam protection checklists, and quick-launch module links.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-100">
        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong>Scam & Seed-Phrase Warning:</strong> {APP_NAME} never asks for a seed phrase or
          private key, and there is no OCO token sale. Never send real funds to any testnet demo
          address.
        </div>
      </div>

      {/* Featured Interactive Guide Inspector */}
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-teal-400">
              {activeGuide.category}
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{activeGuide.title}</h2>
          </div>
          <button
            type="button"
            onClick={() => navigate(activeGuide.route)}
            className="h-9 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Launch Module</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{activeGuide.summary}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {activeGuide.steps.map((step, idx) => (
            <div
              key={step}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-1.5"
            >
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-600 dark:text-teal-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Step {idx + 1}</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 8-Chapter Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {LEARN_GUIDES.map((g) => {
          const isSelected = g.id === activeGuide.id;
          return (
            <div
              key={g.id}
              onClick={() => setSelectedGuideId(g.id)}
              className={`rounded-2xl border p-5 space-y-2.5 transition-all cursor-pointer ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-teal-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{g.category}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(g.route);
                  }}
                  className="text-[11px] font-semibold text-indigo-600 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open →
                </button>
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">{g.title}</div>
              <p className="text-xs text-slate-500 leading-relaxed">{g.summary}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <HelpCircle className="h-4 w-4 text-indigo-500" />
          <span>Contact Testnet Support (Simulated)</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={supportMsg}
            onChange={(e) => setSupportMsg(e.target.value)}
            placeholder="Describe your question or bug report..."
            className="flex-1 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
          />
          <button
            type="button"
            onClick={() => {
              if (!supportMsg.trim()) return;
              addToast('Support ticket logged in local testnet sandbox', 'success');
              setSupportMsg('');
            }}
            className="h-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Send Support Note
          </button>
        </div>
      </div>
    </div>
  );
}

export function SettingsDeveloperModule() {
  const {
    identity,
    balances,
    transactions,
    connectRealTestnetFlag,
    toggleRealTestnetFlag,
    setRegion,
    navigate,
    resetDemoData,
  } = useOnChainOneStore();

  function exportAllJson() {
    const data = { identity, balances, transactions, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'onchainone-account-export.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-slate-800 to-teal-700 p-6 text-white shadow-lg">
        <div className="text-[11px] font-mono text-slate-200 mb-1">
          Account & Chain Adapter Controls · 14 Global Regions · JSON Backup
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight">
          Settings, Data Export & Developer Chain Adapter
        </h1>
        <p className="text-xs text-slate-200 mt-1">
          Manage your global region across 14 open regions, export JSON backups, and inspect the simulated Chain Adapter ready for Base Sepolia.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Settings className="h-4 w-4 text-indigo-500" />
            <span>Account & Regional Preferences</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold">App Language</label>
              <div className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 flex items-center justify-between font-medium">
                <span>English (Global Standard)</span>
                <span className="text-[11px] font-mono text-teal-600 dark:text-teal-400">EN</span>
              </div>
            </div>
            <div className="space-y-1">
              <label className="font-semibold">Region Mode (All 14 Unrestricted)</label>
              <select
                value={identity.region}
                onChange={(e) => setRegion(e.target.value as RegionCode)}
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5"
              >
                {REGION_LIST.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={exportAllJson}
              className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Account JSON</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('privacy')}
              className="h-9 rounded-lg border border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 px-4 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Open Privacy Vault</span>
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reset Demo Data
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Code2 className="h-4 w-4 text-teal-500" />
              <span>Developer Chain Adapter (/src/lib/chain/adapter.ts)</span>
            </div>
            <button
              type="button"
              onClick={toggleRealTestnetFlag}
              className={`h-8 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                connectRealTestnetFlag
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              {connectRealTestnetFlag
                ? 'Base Sepolia Preview Flag: ON (Coming Soon)'
                : 'Connect real testnet (coming soon)'}
            </button>
          </div>
          <div className="rounded-xl bg-slate-950 text-teal-300 p-3.5 text-[11px] font-mono space-y-1">
            <div>Network: {CHAIN_CONFIG.targetNetworkName} (Chain ID {CHAIN_CONFIG.chainId})</div>
            <div>Adapter: {CHAIN_CONFIG.adapterMode}</div>
            <div>Methods: createAccount · getBalances · transfer · createEscrow · releaseMilestone · openDispute · swap · addLiquidity · stream</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LegalDocView({ kind }: { kind: 'terms' | 'privacy' | 'risk' }) {
  const {
    identity,
    balances,
    transactions,
    vaults,
    jobs,
    guardians,
    privacyPrefs,
    setPrivacyPref,
    navigate,
    eraseAllLocalData,
  } = useOnChainOneStore();

  const [eraseConfirm, setEraseConfirm] = useState(false);

  const storageBytes = useMemo(() => {
    try {
      const raw = localStorage.getItem('onchainone-testnet-store-v2') ?? '';
      return new Blob([raw]).size;
    } catch {
      return 0;
    }
  }, [transactions.length, vaults.length, jobs.length, privacyPrefs]);

  function exportPersonalDataJson() {
    const data = {
      exportedAt: new Date().toISOString(),
      environment: 'TESTNET_ONLY_ZERO_VALUE',
      identity,
      privacyPrefs,
      balances,
      vaults,
      guardians,
      transactions,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onchainone-privacy-export-${identity.username}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Unified Trust, Privacy & Legal Header */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-700 via-slate-800 to-teal-700 p-6 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-amber-200">
              Template — requires legal review · Non-Custodial Zero-Key Architecture
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              {kind === 'privacy'
                ? 'Privacy Policy & Client-Side Data Vault'
                : kind === 'terms'
                ? 'Terms of Use (Testnet Platform)'
                : 'Risk & Compliance Disclosure Matrix'}
            </h1>
            <p className="text-xs text-slate-200 max-w-2xl">
              Transparent disclosure of local-only storage, zero seed-phrase collection, 14-region privacy principles, and interactive consent controls.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-white/25 bg-black/25 p-1 gap-1 self-start lg:self-center">
            {[
              { id: 'privacy' as const, label: 'Privacy & Vault', icon: Lock },
              { id: 'terms' as const, label: 'Terms of Use', icon: FileText },
              { id: 'risk' as const, label: 'Risk Disclosure', icon: Scale },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = kind === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.id)}
                  className={`h-8 rounded-lg px-3 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'bg-white text-indigo-700 shadow-xs' : 'text-white/85 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3">
        <span>
          <strong>Legal Notice:</strong> All policies below are marked <em>"Template — requires legal review"</em> by qualified counsel in applicable jurisdictions prior to any mainnet launch.
        </span>
      </div>

      {kind === 'privacy' && (
        <div className="space-y-6">
          {/* Interactive Consent & Privacy Vault + Storage Inventory */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                <Lock className="h-4 w-4 text-indigo-500" />
                <span>Interactive Consent & Privacy Controls</span>
              </div>
              <p className="text-xs text-slate-500">
                Changes take effect immediately across your Money Account, Send/Pay, and Testnet Campaign views.
              </p>

              <div className="space-y-3">
                {[
                  {
                    key: 'hideBalances' as const,
                    title: 'Balance Privacy Masking',
                    desc: 'Mask fiat totals and asset quantities across cards and activity feeds.',
                    icon: EyeOff,
                    activeLabel: 'Masked',
                    inactiveLabel: 'Visible',
                  },
                  {
                    key: 'strictAllowlistMode' as const,
                    title: 'Strict Allowlist Transfer Guard',
                    desc: 'Require recipients to be saved in your trusted allowlist before signing sends.',
                    icon: ShieldCheck,
                    activeLabel: 'Enforced',
                    inactiveLabel: 'Warn Only',
                  },
                  {
                    key: 'leaderboardOptIn' as const,
                    title: 'Campaign Leaderboard Handle Visibility',
                    desc: 'Show your @username on simulated Season 1 campaign leaderboards.',
                    icon: Globe,
                    activeLabel: 'Opted In',
                    inactiveLabel: 'Private',
                  },
                  {
                    key: 'telemetryOptIn' as const,
                    title: 'Local Performance Diagnostics (Sim)',
                    desc: 'Allow simulated client-side UX metrics inside your local browser session.',
                    icon: Database,
                    activeLabel: 'Enabled',
                    inactiveLabel: 'Off',
                  },
                ].map((ctrl) => {
                  const Icon = ctrl.icon;
                  const on = privacyPrefs[ctrl.key];
                  return (
                    <div
                      key={ctrl.key}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-center justify-between gap-4 text-xs"
                    >
                      <div className="flex items-start gap-2.5">
                        <Icon className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{ctrl.title}</div>
                          <div className="text-slate-500">{ctrl.desc}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPrivacyPref(ctrl.key, !on)}
                        className={`h-8 rounded-lg px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                          on
                            ? 'bg-teal-600 text-white'
                            : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {on ? ctrl.activeLabel : ctrl.inactiveLabel}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <Database className="h-4 w-4 text-teal-500" />
                    <span>Live Browser Storage Inventory</span>
                  </div>
                  <span className="font-mono tabular-nums text-xs font-semibold text-indigo-600 dark:text-teal-400">
                    {(storageBytes / 1024).toFixed(1)} KB Local
                  </span>
                </div>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs font-mono">
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">Storage Key</span>
                    <span>onchainone-testnet-store-v2</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">Logged Testnet Txs</span>
                    <span className="tabular-nums">{transactions.length} records</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">Goal Vaults & Escrow Jobs</span>
                    <span className="tabular-nums">{vaults.length} vaults · {jobs.length} jobs</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">Private Keys / Seed Phrases</span>
                    <span className="text-teal-600 dark:text-teal-400 font-bold">0 stored (Never collected)</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">Aadhaar / PAN / Card Numbers</span>
                    <span className="text-teal-600 dark:text-teal-400 font-bold">0 stored (Never collected)</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={exportPersonalDataJson}
                    className="flex-1 h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3 text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export My Data (JSON)</span>
                  </button>
                  {!eraseConfirm ? (
                    <button
                      type="button"
                      onClick={() => setEraseConfirm(true)}
                      className="h-9 rounded-lg border border-red-400/60 text-red-600 dark:text-red-400 px-3 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Erase Local Data</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        eraseAllLocalData();
                        setEraseConfirm(false);
                      }}
                      className="h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Confirm Full Wipe
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-teal-500/5 p-5 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <KeyRound className="h-4 w-4 text-teal-500" />
                  <span>Zero-Private-Key Guarantee</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  In production, signing keys reside inside your hardware secure enclave via WebAuthn Passkeys. In this testnet sandbox, all signatures are simulated in-browser with zero key generation or export.
                </p>
              </div>
            </div>
          </div>

          {/* 7-Section Privacy Policy Clauses */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Privacy Policy Sections (Template — requires legal review)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {[
                {
                  title: '1. Data Minimization & Testnet Scope',
                  body: `${APP_NAME} collects zero government IDs, zero tax documents, and zero live financial credentials. Any email or @username entered during onboarding is a non-verified test alias stored exclusively on your device.`,
                },
                {
                  title: '2. Client-Side Only Persistence',
                  body: 'Your account balances, simulated blocks, escrow milestones, and credit consents live solely in your browser localStorage. No external tracking pixels or third-party ad SDKs are loaded.',
                },
                {
                  title: '3. Non-Custodial Hardware Passkey Boundary',
                  body: 'We never ask for, process, or retain 12/24-word seed phrases or raw private keys. Social Recovery relies on 2-of-N guardian attestations rather than centralized password resets.',
                },
                {
                  title: '4. 14-Region Privacy Principles',
                  body: 'Designed with data-minimization principles compatible with India DPDP Act, EU & UK GDPR, UAE PDPL, Singapore PDPA, Australia/NZ Privacy Acts, Canada PIPEDA, US state privacy frameworks, and LATAM LGPD.',
                },
                {
                  title: '5. Granular Consent for Attestations',
                  body: 'On-chain credit scores and verifiable credentials remain strictly opt-in. Partners only see score summaries when explicitly toggled to Consent Granted.',
                },
                {
                  title: '6. Portability & Right to Erasure',
                  body: 'You may export your complete state as portable JSON or clear all browser records instantaneously using the Erase Local Data control above.',
                },
              ].map((sec) => (
                <div
                  key={sec.title}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5"
                >
                  <div className="font-bold text-slate-900 dark:text-white">{sec.title}</div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {kind === 'terms' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Terms of Use — Testnet Platform (Template — requires legal review)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {[
              {
                title: '1. Testnet-Only Software Demonstration',
                body: `${APP_NAME} operates solely as a simulated, educational financial workspace. No real blockchain transactions, custody, or fiat settlements occur in this build.`,
              },
              {
                title: '2. Zero Monetary Value & No Token Sale',
                body: 'Test assets (tUSD, tINR, tAED, tETH, tBTC, OCO) hold zero real monetary value, cannot be traded for real currency, and are not offered in any token sale or public investment offering.',
              },
              {
                title: '3. Money Account (Not a Depository Institution)',
                body: `${APP_NAME} is non-custodial software providing a self-managed smart-account interface alongside existing payment rails such as UPI and traditional wire transfers.`,
              },
              {
                title: '4. Licensed Partner Edge Connections',
                body: 'In future production deployments, regional fiat on-ramps and remittance off-ramps across IND, EU, UAE, UK, MALAY, JAP, SKOREA, HK, AUS, NZ, SINGAPORE, USA, CANADA, and LATAM connect strictly through licensed partners.',
              },
              {
                title: '5. Escrow & Staked Arbitration Rules',
                body: 'Milestone escrow releases and OCO arbitrator dispute rulings in this workspace demonstrate neutral contract logic using simulated testnet balances only.',
              },
              {
                title: '6. Acceptable Use & Sanctions Simulation',
                body: 'Users may test compliance flows such as daily spending limits, allowlists, and mock screening rules without impacting any real financial or legal status.',
              },
            ].map((clause) => (
              <div
                key={clause.title}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5"
              >
                <div className="font-bold text-slate-900 dark:text-white">{clause.title}</div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{clause.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === 'risk' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Risk & Compliance Disclosure Matrix (Template — requires legal review)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {[
              {
                title: 'Smart Contract & Paymaster Simulation',
                level: 'Architectural Risk',
                body: 'Production ERC-4337 smart accounts, escrows, and swap routers require independent security audits, formal verification, and paymaster rate limits.',
              },
              {
                title: 'Paper Trading & Synthetic Assets',
                level: 'Simulated, no value, not securities',
                body: 'Synthetic indices and commodities use mocked price feeds for educational simulation and do not constitute brokerage, derivatives, or investment advice.',
              },
              {
                title: 'Rotating Savings Circles (Chit-Style)',
                level: 'Simulated; legal review required before launch',
                body: 'Community rotating pools are subject to strict local statutes (such as the Chit Funds Act in India) and require appropriate regulatory approval prior to live operation.',
              },
              {
                title: 'India VDA Tax & 1% TDS Estimator',
                level: 'Educational Demo Only',
                body: 'Tax figures under Section 115BBH / 194S are illustrative simulations on valueless test balances. Consult a qualified Chartered Accountant for real filings.',
              },
              {
                title: 'AMM Liquidity & FX Spreads',
                level: 'Slippage & Volatility Risk',
                body: 'Constant-product and stable-curve FX pools are exposed to impermanent loss and slippage during large simulated trades.',
              },
              {
                title: 'No Deposit Insurance or Custody Guarantee',
                level: 'Non-Custodial Boundary',
                body: 'Self-custodied smart accounts place signing authority on the user’s passkey and configured 2-of-N recovery guardians.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">{item.title}</span>
                  <span className="font-mono text-[10.5px] font-semibold text-amber-600 dark:text-amber-400 shrink-0">
                    {item.level}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
