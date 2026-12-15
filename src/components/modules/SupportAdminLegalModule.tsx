import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Download,
  Globe,
  HelpCircle,
  Settings,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  APP_NAME,
  CHAIN_CONFIG,
  FeatureStatus,
  REGION_LIST,
  RegionCode,
} from '../../lib/config';
import { LEARN_GUIDES } from '../../lib/mock/seedData';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { ComplianceBadge } from '../ui/SharedPrimitives';

export function LearnHelpModule() {
  const { addToast, navigate } = useOnChainOneStore();
  const [supportMsg, setSupportMsg] = useState('');
  const [selectedGuideId, setSelectedGuideId] = useState(LEARN_GUIDES[0].id);

  const activeGuide = LEARN_GUIDES.find((g) => g.id === selectedGuideId) ?? LEARN_GUIDES[0];

  return (
    <div className="space-y-6">
      {/* Colorful Hero Header */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 p-6 text-white shadow-lg">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold mb-2">
          <BookOpen className="h-3.5 w-3.5" />
          8-Chapter Interactive Testnet Playbook
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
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
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold mb-2">
          <Settings className="h-3.5 w-3.5" />
          Account & Chain Adapter Controls
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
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
              className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Account JSON</span>
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-xs font-semibold whitespace-nowrap cursor-pointer"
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

export function AdminComplianceModule() {
  const {
    regionFlags,
    sanctionsBlockedList,
    incidentBanner,
    updateRegionFlag,
    setIncidentBanner,
    addToast,
  } = useOnChainOneStore();

  const [testTarget, setTestTarget] = useState('sanctioned.demo');
  const [bannerDraft, setBannerDraft] = useState(
    'Scheduled Testnet Maintenance Simulation: Partner off-ramps paused for 15 minutes.'
  );

  const cycleStatus = (cur: FeatureStatus): FeatureStatus =>
    cur === 'Available' ? 'Simulated' : 'Available';

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-700 via-purple-700 to-teal-700 p-6 text-white shadow-lg">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold mb-2">
          <Globe className="h-3.5 w-3.5" />
          14 Unrestricted Regions · Open Testnet Matrix
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
          Compliance & Regional Admin Console (/admin Demo)
        </h1>
        <p className="text-xs text-indigo-100 mt-1">
          All 14 regions (IND, EU, UAE, UK, MALAY, JAP, SKOREA, HK, AUS, NZ, SINGAPORE, USA, CANADA, LATAM) enjoy open testnet access—toggle Available vs Simulated modes, test sanctions screening, and control incident banners.
        </p>
      </div>

      {/* Unrestricted 14-Region Rules Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 overflow-x-auto">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <ShieldAlert className="h-4 w-4 text-indigo-500" />
          <span>14-Region Open Access Feature Matrix (Click Badges to Cycle Available / Simulated)</span>
        </div>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <th className="py-2 pr-3">Region</th>
              <th className="py-2 pr-3">Fiat On-Ramp</th>
              <th className="py-2 pr-3">INR Off-Ramp</th>
              <th className="py-2 pr-3">DEX Swap</th>
              <th className="py-2 pr-3">Savings Circles</th>
              <th className="py-2">Paper Trading</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {REGION_LIST.map((reg) => {
              const row = regionFlags[reg.code] ?? {
                fiatOnRamp: 'Simulated' as FeatureStatus,
                remittanceOffRamp: 'Simulated' as FeatureStatus,
                dexSwap: 'Available' as FeatureStatus,
                savingsCircles: 'Simulated' as FeatureStatus,
                paperTrading: 'Available' as FeatureStatus,
              };
              const keys = [
                'fiatOnRamp',
                'remittanceOffRamp',
                'dexSwap',
                'savingsCircles',
                'paperTrading',
              ] as const;
              return (
                <tr key={reg.code}>
                  <td className="py-2.5 pr-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                    {reg.label}
                  </td>
                  {keys.map((k) => (
                    <td key={k} className="py-2.5 pr-3">
                      <button
                        type="button"
                        onClick={() => updateRegionFlag(reg.code, k, cycleStatus(row[k]))}
                        className="cursor-pointer"
                      >
                        <ComplianceBadge status={row[k]} />
                      </button>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <ShieldCheck className="h-4 w-4 text-teal-500" />
            <span>Sanctions Screening Check (Mock)</span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={testTarget}
              onChange={(e) => setTestTarget(e.target.value)}
              className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
            />
            <button
              type="button"
              onClick={() => {
                const hit = sanctionsBlockedList.includes(testTarget.trim().toLowerCase());
                addToast(
                  hit
                    ? `BLOCKED: "${testTarget}" matched demo screening list`
                    : `CLEARED: "${testTarget}" passed screening check`,
                  hit ? 'error' : 'success'
                );
              }}
              className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Screen Address
            </button>
          </div>
          <div className="text-[11px] font-mono text-slate-500">
            Blocked Demo Entries: {sanctionsBlockedList.join(', ')}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="text-sm font-bold text-slate-900 dark:text-white">Global Incident Banner Toggle</div>
          <input
            type="text"
            value={bannerDraft}
            onChange={(e) => setBannerDraft(e.target.value)}
            className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIncidentBanner(bannerDraft)}
              className="h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white px-4 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              Show Incident Banner
            </button>
            <button
              type="button"
              onClick={() => setIncidentBanner(null)}
              className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              Clear Banner
            </button>
          </div>
          {incidentBanner && (
            <div className="text-[11px] text-amber-600 dark:text-amber-300 font-medium">
              Active Banner: {incidentBanner}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function LegalDocView({ kind }: { kind: 'terms' | 'privacy' | 'risk' }) {
  const map = {
    terms: {
      title: 'Terms of Use (Template — requires legal review)',
      body: `${APP_NAME} is provided strictly as a TESTNET-ONLY software demonstration. Test tokens (tUSD, tINR, tAED, tETH, tBTC, OCO) have zero real value, cannot be redeemed for fiat currency, and do not represent deposits or securities.`,
    },
    privacy: {
      title: 'Privacy Policy (Template — requires legal review)',
      body: `This testnet build stores your simulated smart account state locally in browser localStorage. We never request, transmit, or store private keys, seed phrases, Aadhaar/PAN numbers, or real payment credentials.`,
    },
    risk: {
      title: 'Risk Disclosure (Template — requires legal review)',
      body: `Experimental smart contracts, paper-trading synthetics, savings circles, and tax estimates are simulated for educational evaluation. Production launch across IND, EU, UAE, UK, MALAY, JAP, SKOREA, HK, AUS, NZ, SINGAPORE, USA, CANADA, and LATAM requires independent smart-contract audits and applicable regional licensing.`,
    },
  }[kind];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 max-w-3xl">
      <div className="inline-flex rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:text-amber-200">
        Template — requires legal review
      </div>
      <h1 className="text-xl font-bold text-slate-900 dark:text-white">{map.title}</h1>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{map.body}</p>
    </div>
  );
}
