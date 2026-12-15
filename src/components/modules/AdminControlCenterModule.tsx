import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Coins,
  Database,
  Download,
  Droplets,
  FileCode2,
  Globe,
  Layers,
  LineChart,
  Lock,
  Megaphone,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Store,
  Trash2,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import {
  ADMIN_MODULE_REGISTRY,
  ASSET_LIST,
  AssetSymbol,
  FeatureStatus,
  formatDisplayFiat,
  REGION_LIST,
  toInr,
} from '../../lib/config';
import { REMITTANCE_CORRIDORS, SEED_SOCIAL_ENGAGEMENTS, SEED_SOCIAL_FOLLOWS } from '../../lib/mock/seedData';
import { LedgerTx, ModuleAdminStatus, RouteId, SocialPlatform } from '../../types/onchainone';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { ComplianceBadge } from '../ui/SharedPrimitives';

type AdminTab =
  | 'overview'
  | 'modules'
  | 'treasury'
  | 'identity'
  | 'work'
  | 'markets'
  | 'ecosystem'
  | 'system';

const TAB_ITEMS: { id: AdminTab; label: string; icon: typeof Sliders }[] = [
  { id: 'overview', label: 'Overview & Global', icon: Sliders },
  { id: 'modules', label: 'Modules (24)', icon: Layers },
  { id: 'treasury', label: 'Treasury & Faucet', icon: Wallet },
  { id: 'identity', label: 'Identity & Security', icon: UserCheck },
  { id: 'work', label: 'Work & Commerce', icon: Briefcase },
  { id: 'markets', label: 'DEX, Markets & FX', icon: LineChart },
  { id: 'ecosystem', label: 'Campaign, OCO & Regions', icon: Globe },
  { id: 'system', label: 'Audit & Snapshots', icon: Database },
];

export function AdminControlCenterModule() {
  const store = useOnChainOneStore();
  const {
    identity,
    balances,
    transactions,
    blocks,
    vaults,
    subAccounts,
    guardians,
    jobs,
    teamMembers,
    streams,
    payrollApprovals,
    merchantProducts,
    merchantOrders,
    subscriptions,
    supplyInvoices,
    pools,
    dexOrders,
    markets,
    synthCashTusd,
    synthAssets,
    remittances,
    circles,
    creditConsents,
    quests,
    socialFollows: rawFollows,
    socialEngagements: rawEngagements,
    seasonPoints,
    referralCount,
    stakedOco,
    proposals,
    allowlistHandles,
    sanctionsBlockedList,
    regionFlags,
    incidentBanner,
    dailySpendingLimitInr,
    dailySpentInr,
    displayCurrency,
    connectRealTestnetFlag,
    adminConfig,
    adminAuditLog,
  } = store;

  const [tab, setTab] = useState<AdminTab>('overview');

  // Global / Overview state
  const [bannerDraft, setBannerDraft] = useState(
    incidentBanner ?? 'Scheduled Testnet Maintenance Simulation: Partner off-ramps paused for 15 minutes.'
  );
  const [announcementDraft, setAnnouncementDraft] = useState(adminConfig.homepageAnnouncement);

  // Module switchboard search
  const [moduleSearch, setModuleSearch] = useState('');
  const [moduleSectionFilter, setModuleSectionFilter] = useState('All');

  // Treasury manual mint/burn
  const [adjAsset, setAdjAsset] = useState<AssetSymbol>('tUSD');
  const [adjMode, setAdjMode] = useState<'mint' | 'burn' | 'set'>('mint');
  const [adjAmount, setAdjAmount] = useState('1000');
  const [adjNote, setAdjNote] = useState('Manual Admin treasury test allocation');
  const [limitDraft, setLimitDraft] = useState(String(dailySpendingLimitInr));

  // Identity & sanctions manual override
  const [idUsernameDraft, setIdUsernameDraft] = useState(identity.username);
  const [idContactDraft, setIdContactDraft] = useState(identity.contact);
  const [idScoreDraft, setIdScoreDraft] = useState(String(identity.humanScore));
  const [newBadgeDraft, setNewBadgeDraft] = useState('Core Admin Tester');
  const [sanctionInput, setSanctionInput] = useState('');
  const [screenCheckInput, setScreenCheckInput] = useState('sanctioned.demo');
  const [allowInput, setAllowInput] = useState('');

  // Custom tx injector
  const [txTitle, setTxTitle] = useState('Admin Test Settlement Event');
  const [txType, setTxType] = useState<LedgerTx['type']>('Admin Override');
  const [txAsset, setTxAsset] = useState<AssetSymbol>('tUSD');
  const [txAmount, setTxAmount] = useState('250');
  const [txFrom, setTxFrom] = useState('treasury.admin');
  const [txTo, setTxTo] = useState(identity.username);

  // Governance proposal creator
  const [propTitle, setPropTitle] = useState('');
  const [propSummary, setPropSummary] = useState('');
  const [stakedOcoDraft, setStakedOcoDraft] = useState(String(stakedOco));

  // Campaign manual override
  const [pointsDraft, setPointsDraft] = useState(String(seasonPoints));
  const [refDraft, setRefDraft] = useState(String(referralCount));
  const [socialPostPlatform, setSocialPostPlatform] = useState<SocialPlatform>('twitter');
  const [socialPostTitle, setSocialPostTitle] = useState('');
  const [socialPostExcerpt, setSocialPostExcerpt] = useState('');

  const socialFollows = rawFollows?.length ? rawFollows : SEED_SOCIAL_FOLLOWS;
  const socialEngagements = rawEngagements?.length ? rawEngagements : SEED_SOCIAL_ENGAGEMENTS;

  // Paper cash override
  const [paperCashDraft, setPaperCashDraft] = useState(String(synthCashTusd));

  // Audit log filter
  const [auditFilter, setAuditFilter] = useState('');

  const totalBalanceInr = useMemo(
    () => ASSET_LIST.reduce((sum, a) => sum + toInr(a.symbol, balances[a.symbol]), 0),
    [balances]
  );

  const activeModuleCount = useMemo(
    () =>
      ADMIN_MODULE_REGISTRY.filter((m) => {
        const s = adminConfig.moduleConfigs[m.id]?.status ?? m.defaultStatus;
        return s === 'Active' || s === 'Simulated';
      }).length,
    [adminConfig.moduleConfigs]
  );

  const filteredModules = useMemo(() => {
    const q = moduleSearch.trim().toLowerCase();
    return ADMIN_MODULE_REGISTRY.filter((m) => {
      if (moduleSectionFilter !== 'All' && m.section !== moduleSectionFilter) return false;
      if (!q) return true;
      return (
        m.label.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.section.toLowerCase().includes(q)
      );
    });
  }, [moduleSearch, moduleSectionFilter]);

  const filteredAudit = useMemo(() => {
    const q = auditFilter.trim().toLowerCase();
    if (!q) return adminAuditLog;
    return adminAuditLog.filter(
      (a) =>
        a.section.toLowerCase().includes(q) ||
        a.action.toLowerCase().includes(q) ||
        a.detail.toLowerCase().includes(q)
    );
  }, [adminAuditLog, auditFilter]);

  function exportFullStateJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      identity,
      balances,
      adminConfig,
      adminAuditLog,
      regionFlags,
      transactions,
      vaults,
      jobs,
      streams,
      merchantProducts,
      merchantOrders,
      pools,
      markets,
      proposals,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onchainone-admin-snapshot-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    store.addToast('Exported complete Admin platform snapshot JSON', 'success');
  }

  function exportAuditCsv() {
    const header = 'ID,Timestamp,Section,Action,Detail';
    const rows = adminAuditLog.map(
      (a) => `${a.id},"${a.timestamp}","${a.section}","${a.action}","${a.detail.replace(/"/g, '""')}"`
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'onchainone-admin-audit-log.csv';
    a.click();
    URL.revokeObjectURL(url);
    store.addToast('Exported Admin Audit CSV', 'success');
  }

  const cycleRegionStatus = (cur: FeatureStatus): FeatureStatus =>
    cur === 'Available' ? 'Simulated' : 'Available';

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950 to-rose-950 text-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono text-rose-200">
            Admin Control Center (/admin) · Full Manual Governance · 24 Modules · 14 Open Regions
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Platform Control Center & Manual Operations
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl">
            Control every feature and section manually—toggle module availability, mint or burn test balances, configure faucet drips, override escrow disputes, adjust DEX & FX parameters, inject blocks, and audit every action.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={exportFullStateJson}
            className="h-9 rounded-lg bg-white text-slate-900 hover:bg-slate-100 px-3.5 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Full Snapshot</span>
          </button>
          <button
            type="button"
            onClick={() => store.navigate('home')}
            className="h-9 rounded-lg border border-white/25 bg-white/10 hover:bg-white/15 px-3.5 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Return to Home</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Live 4-Card Admin KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-slate-500">Active Modules</div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1 text-slate-900 dark:text-white">
            {activeModuleCount} / {ADMIN_MODULE_REGISTRY.length}
          </div>
          <div className="text-[11px] text-teal-600 dark:text-teal-400">
            {adminConfig.globalMaintenanceMode ? 'Global Maintenance ON' : 'All systems nominal'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-slate-500">Wallet Liquidity ({displayCurrency})</div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1 text-slate-900 dark:text-white">
            {formatDisplayFiat(totalBalanceInr, displayCurrency)}
          </div>
          <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-mono">
            Faucet: {adminConfig.faucetEnabled ? 'Enabled' : 'Paused'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-slate-500">Ledger & Block Height</div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1 text-slate-900 dark:text-white">
            #{blocks[0]?.number.toLocaleString('en-US')}
          </div>
          <div className="text-[11px] text-slate-500 font-mono tabular-nums">
            {transactions.length} txs · {adminAuditLog.length} admin events
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-slate-500">Security & Compliance</div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1 text-slate-900 dark:text-white">
            {sanctionsBlockedList.length} Blocked · {allowlistHandles.length} Trusted
          </div>
          <div className="text-[11px] text-amber-600 dark:text-amber-400 font-mono">
            Human Score: {identity.humanScore}/100
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable 8-Tab Navigation */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {TAB_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`h-9 rounded-lg px-3 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: GLOBAL OVERVIEW & EMERGENCY CONTROLS */}
      {/* ===================================================================== */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Sliders className="h-4 w-4 text-indigo-500" />
              <span>Master Platform Switches</span>
            </div>

            <div className="space-y-3 text-xs">
              {[
                {
                  key: 'globalMaintenanceMode' as const,
                  title: 'Global Maintenance Lock',
                  desc: 'Shows maintenance screen across all non-Admin routes while leaving /admin accessible.',
                  on: adminConfig.globalMaintenanceMode,
                  onColor: 'bg-red-600 text-white',
                },
                {
                  key: 'faucetEnabled' as const,
                  title: 'Daily Testnet Faucet Active',
                  desc: 'Allow users on Home & Faucet pages to claim configured daily test token drips.',
                  on: adminConfig.faucetEnabled,
                  onColor: 'bg-teal-600 text-white',
                },
                {
                  key: 'sponsoredGasEnabled' as const,
                  title: 'ERC-4337 Paymaster Gas Sponsorship',
                  desc: 'Sponsor simulated gas fees across transfers, swaps, escrows, and payroll.',
                  on: adminConfig.sponsoredGasEnabled,
                  onColor: 'bg-indigo-600 text-white',
                },
                {
                  key: 'socialTasksEnabled' as const,
                  title: 'Campaign Social Tasks (X / Telegram / LinkedIn)',
                  desc: 'Enable channel follow checks and 3x+ recurring Like, Repost & Comment rewards.',
                  on: adminConfig.socialTasksEnabled ?? true,
                  onColor: 'bg-purple-600 text-white',
                },
              ].map((sw) => (
                <div
                  key={sw.key}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{sw.title}</div>
                    <div className="text-slate-500 mt-0.5">{sw.desc}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => store.adminSetGlobalFlag(sw.key, !sw.on)}
                    className={`h-8 rounded-lg px-3.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      sw.on
                        ? sw.onColor
                        : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {sw.on ? 'Enabled' : 'Off'}
                  </button>
                </div>
              ))}

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Developer Base Sepolia Preview Flag</div>
                  <div className="text-slate-500 mt-0.5">Toggles the coming-soon Base Sepolia adapter preview badge in Settings.</div>
                </div>
                <button
                  type="button"
                  onClick={store.toggleRealTestnetFlag}
                  className={`h-8 rounded-lg px-3.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    connectRealTestnetFlag
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {connectRealTestnetFlag ? 'Preview ON' : 'Sim Only'}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Megaphone className="h-4 w-4 text-indigo-500" />
                <span>Home Page Announcement Strip</span>
              </div>
              <input
                type="text"
                value={announcementDraft}
                onChange={(e) => setAnnouncementDraft(e.target.value)}
                placeholder="Enter Home Page announcement text..."
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => store.adminSetHomepageAnnouncement(announcementDraft)}
                  className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Save Home Announcement
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnnouncementDraft('');
                    store.adminSetHomepageAnnouncement('');
                  }}
                  className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <span>Global Top Incident Banner Control</span>
              </div>
              <input
                type="text"
                value={bannerDraft}
                onChange={(e) => setBannerDraft(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => store.setIncidentBanner(bannerDraft)}
                  className="h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Broadcast Incident Banner
                </button>
                <button
                  type="button"
                  onClick={() => store.setIncidentBanner(null)}
                  className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear Banner
                </button>
              </div>
              {incidentBanner && (
                <div className="text-xs font-medium text-red-600 dark:text-red-400">
                  Live across app: {incidentBanner}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: 24-MODULE SWITCHBOARD (EVERY SECTION & FEATURE) */}
      {/* ===================================================================== */}
      {tab === 'modules' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Feature & Section Switchboard (All {ADMIN_MODULE_REGISTRY.length} Platform Modules)
              </h2>
              <p className="text-xs text-slate-500">
                Set any section to Active, Simulated, Maintenance, or Disabled, attach custom Admin notices, and jump straight to test.
              </p>
            </div>
            <button
              type="button"
              onClick={store.adminResetAllModules}
              className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restore All Default States</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={moduleSearch}
                onChange={(e) => setModuleSearch(e.target.value)}
                placeholder="Filter modules by name, ID, or group..."
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-8 pr-3 text-xs"
              />
            </div>
            <select
              value={moduleSectionFilter}
              onChange={(e) => setModuleSectionFilter(e.target.value)}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-semibold"
            >
              {['All', 'Core Account', 'Work & Ops', 'DEX & Markets', 'Credit & Tax', 'Ecosystem & Trust', 'System & Admin'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                  <th className="py-2 pr-3">Module & Section</th>
                  <th className="py-2 pr-3">Operational Mode</th>
                  <th className="py-2 pr-3">Admin Banner Notice (Shown in Module)</th>
                  <th className="py-2 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredModules.map((mod) => {
                  const cfg = adminConfig.moduleConfigs[mod.id] ?? {
                    status: mod.defaultStatus,
                    notice: '',
                  };
                  return (
                    <tr key={mod.id} className="hover:bg-slate-50 dark:hover:bg-slate-950/60">
                      <td className="py-3 pr-3 min-w-[220px]">
                        <div className="font-bold text-slate-900 dark:text-white">{mod.label}</div>
                        <div className="text-[11px] text-slate-500">
                          {mod.section} · <span className="font-mono">/{mod.id}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-3">
                        <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 gap-0.5 bg-slate-50 dark:bg-slate-950">
                          {(['Active', 'Simulated', 'Maintenance', 'Disabled'] as ModuleAdminStatus[]).map((st) => {
                            const selected = cfg.status === st;
                            const activeStyle =
                              st === 'Active'
                                ? 'bg-teal-600 text-white'
                                : st === 'Simulated'
                                ? 'bg-indigo-600 text-white'
                                : st === 'Maintenance'
                                ? 'bg-amber-600 text-white'
                                : 'bg-red-600 text-white';
                            return (
                              <button
                                key={st}
                                type="button"
                                onClick={() => store.adminSetModuleConfig(mod.id, { status: st })}
                                className={`h-7 rounded-md px-2 text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                                  selected ? activeStyle : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                                }`}
                              >
                                {st}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                      <td className="py-3 pr-3 min-w-[220px]">
                        <input
                          type="text"
                          value={cfg.notice}
                          onChange={(e) => store.adminSetModuleConfig(mod.id, { notice: e.target.value })}
                          placeholder="Optional inline banner note..."
                          className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-[11px]"
                        />
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => store.navigate(mod.id as RouteId)}
                          className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-[11px] font-semibold text-indigo-600 dark:text-teal-400 hover:bg-indigo-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                        >
                          Open →
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: TREASURY, BALANCES, FAUCET & VAULTS */}
      {/* ===================================================================== */}
      {tab === 'treasury' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Manual Mint / Burn / Exact Balance Override */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Coins className="h-4 w-4 text-indigo-500" />
                <span>Manual Mint, Burn & Exact Balance Control</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs">
                {ASSET_LIST.map((a) => (
                  <div
                    key={a.symbol}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5"
                  >
                    <div className="text-[11px] text-slate-500">{a.symbol}</div>
                    <div className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                      {balances[a.symbol].toLocaleString('en-US', { maximumFractionDigits: 4 })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs">
                <select
                  value={adjAsset}
                  onChange={(e) => setAdjAsset(e.target.value as AssetSymbol)}
                  className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-semibold"
                >
                  {ASSET_LIST.map((a) => (
                    <option key={a.symbol} value={a.symbol}>{a.symbol}</option>
                  ))}
                </select>
                <select
                  value={adjMode}
                  onChange={(e) => setAdjMode(e.target.value as 'mint' | 'burn' | 'set')}
                  className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-semibold"
                >
                  <option value="mint">Mint (+)</option>
                  <option value="burn">Burn (-)</option>
                  <option value="set">Set Exact (=)</option>
                </select>
                <input
                  type="number"
                  value={adjAmount}
                  onChange={(e) => setAdjAmount(e.target.value)}
                  className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono"
                />
              </div>

              <input
                type="text"
                value={adjNote}
                onChange={(e) => setAdjNote(e.target.value)}
                placeholder="Audit reason..."
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
              />

              <button
                type="button"
                onClick={() => store.adminAdjustBalance(adjAsset, adjMode, parseFloat(adjAmount) || 0, adjNote)}
                className="w-full h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
              >
                Apply Balance Override & Write Ledger Proof
              </button>
            </div>

            {/* Faucet Allocation Config + Spending Limit Guard */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <Droplets className="h-4 w-4 text-teal-500" />
                    <span>Faucet Drip Amounts (Per Claim)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => store.adminSetGlobalFlag('faucetEnabled', !adminConfig.faucetEnabled)}
                    className={`h-7 rounded-md px-2.5 text-xs font-semibold cursor-pointer ${
                      adminConfig.faucetEnabled ? 'bg-teal-600 text-white' : 'bg-red-600 text-white'
                    }`}
                  >
                    {adminConfig.faucetEnabled ? 'Faucet ON' : 'Faucet PAUSED'}
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  {ASSET_LIST.map((a) => (
                    <div key={a.symbol} className="space-y-1">
                      <label className="font-semibold text-slate-500">{a.symbol} Drip</label>
                      <input
                        type="number"
                        value={adminConfig.faucetDripAmounts[a.symbol]}
                        onChange={(e) => store.adminSetFaucetAmount(a.symbol, parseFloat(e.target.value) || 0)}
                        className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Daily Spending Limit & Counter Control
                </div>
                <div className="text-xs text-slate-500 font-mono tabular-nums">
                  Current Spent Today: {formatDisplayFiat(dailySpentInr, displayCurrency)} / Cap: {formatDisplayFiat(dailySpendingLimitInr, displayCurrency)}
                </div>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="number"
                    value={limitDraft}
                    onChange={(e) => setLimitDraft(e.target.value)}
                    className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => store.setDailyLimitInr(Math.max(0, parseFloat(limitDraft) || 0))}
                    className="h-9 rounded-lg bg-indigo-600 text-white px-3.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Set Cap (INR)
                  </button>
                  <button
                    type="button"
                    onClick={store.adminResetDailySpent}
                    className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Reset Spent to 0
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Savings Vaults & Sub-Accounts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Savings Vaults Manual Control ({vaults.length})
              </div>
              <div className="space-y-2.5 text-xs">
                {vaults.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{v.name}</div>
                      <div className="font-mono text-slate-500 tabular-nums">
                        {v.balance} / {v.goalAmount} {v.asset} · APY {v.simApyPct}%
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => store.adminUpdateVault(v.id, { balance: v.balance + 100 })}
                        className="h-7 rounded-md bg-teal-600 text-white px-2.5 font-semibold cursor-pointer"
                      >
                        +100 Bal
                      </button>
                      <button
                        type="button"
                        onClick={() => store.adminUpdateVault(v.id, { simApyPct: Number((v.simApyPct + 1).toFixed(1)) })}
                        className="h-7 rounded-md border border-slate-300 dark:border-slate-700 px-2.5 font-semibold cursor-pointer"
                      >
                        +1% APY
                      </button>
                      <button
                        type="button"
                        onClick={() => store.adminDeleteVault(v.id)}
                        className="h-7 w-7 rounded-md border border-red-400/50 text-red-600 inline-flex items-center justify-center cursor-pointer"
                        aria-label={`Delete vault ${v.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Family & Business Sub-Accounts ({subAccounts.length})
              </div>
              <div className="space-y-2.5 text-xs">
                {subAccounts.map((sa) => (
                  <div
                    key={sa.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">
                          {sa.name} ({sa.role})
                        </div>
                        <div className="font-mono text-slate-500 tabular-nums">
                          Balance: {sa.balance} {sa.allowanceAsset} · Limit: {sa.approvalThreshold}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => store.adminResolveSubAccount(sa.id, 'topup', 500)}
                        className="h-7 rounded-md bg-indigo-600 text-white px-2.5 font-semibold cursor-pointer"
                      >
                        +500 Top-Up
                      </button>
                    </div>
                    {sa.pendingApprovalAmount && (
                      <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                        <span className="text-amber-600 dark:text-amber-400 font-semibold">
                          Pending: {sa.pendingApprovalAmount} {sa.allowanceAsset} ({sa.pendingReason})
                        </span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => store.adminResolveSubAccount(sa.id, 'approve')}
                            className="h-7 rounded-md bg-teal-600 text-white px-2.5 font-semibold cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => store.adminResolveSubAccount(sa.id, 'reject')}
                            className="h-7 rounded-md border border-red-400 text-red-600 px-2.5 font-semibold cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: IDENTITY, GUARDIANS, SANCTIONS & CREDIT CONSENTS */}
      {/* ===================================================================== */}
      {tab === 'identity' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <UserCheck className="h-4 w-4 text-indigo-500" />
              <span>Smart Account Identity & Human Score Override</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold">@Username</label>
                <input
                  type="text"
                  value={idUsernameDraft}
                  onChange={(e) => setIdUsernameDraft(e.target.value)}
                  className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold">Contact Alias</label>
                <input
                  type="text"
                  value={idContactDraft}
                  onChange={(e) => setIdContactDraft(e.target.value)}
                  className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <label className="font-semibold">Human Verification Score (0–100)</label>
                <span className="font-mono font-bold text-teal-600">{idScoreDraft}/100</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={idScoreDraft}
                onChange={(e) => setIdScoreDraft(e.target.value)}
                className="w-full"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                store.adminUpdateIdentity({
                  username: idUsernameDraft.trim() || identity.username,
                  contact: idContactDraft.trim() || identity.contact,
                  humanScore: Math.min(100, Math.max(0, Number(idScoreDraft) || 0)),
                })
              }
              className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold cursor-pointer"
            >
              Save Identity & Score
            </button>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="font-bold">Attestation Badges ({identity.badges.length})</div>
              <div className="flex flex-wrap gap-1.5">
                {identity.badges.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() =>
                      store.adminUpdateIdentity({
                        badges: identity.badges.filter((x) => x !== b),
                      })
                    }
                    className="h-7 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                    title="Click to revoke badge"
                  >
                    <span>{b}</span>
                    <span className="text-red-500">×</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newBadgeDraft}
                  onChange={(e) => setNewBadgeDraft(e.target.value)}
                  className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newBadgeDraft.trim() || identity.badges.includes(newBadgeDraft.trim())) return;
                    store.adminUpdateIdentity({
                      badges: [...identity.badges, newBadgeDraft.trim()],
                    });
                  }}
                  className="h-8 rounded-lg bg-teal-600 text-white px-3 text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  Grant Badge
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            {/* Sanctions Screening Manager */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <ShieldCheck className="h-4 w-4 text-red-500" />
                <span>Sanctions Blocklist & Screening Guard</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={screenCheckInput}
                  onChange={(e) => setScreenCheckInput(e.target.value)}
                  placeholder="Test handle or 0x..."
                  className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    const hit = sanctionsBlockedList.includes(screenCheckInput.trim().toLowerCase());
                    store.addToast(
                      hit
                        ? `BLOCKED: "${screenCheckInput}" is in screening list`
                        : `CLEARED: "${screenCheckInput}" passed screening`,
                      hit ? 'error' : 'success'
                    );
                  }}
                  className="h-9 rounded-lg bg-slate-900 dark:bg-slate-800 text-white px-3.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  Screen Now
                </button>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={sanctionInput}
                  onChange={(e) => setSanctionInput(e.target.value)}
                  placeholder="Add blocked handle / 0x address..."
                  className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    store.adminAddSanction(sanctionInput);
                    setSanctionInput('');
                  }}
                  className="h-9 rounded-lg bg-red-600 text-white px-3.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  Block Handle
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {sanctionsBlockedList.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => store.adminRemoveSanction(item)}
                    className="h-7 rounded-md border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/30 px-2.5 text-[11px] font-mono text-red-700 dark:text-red-300 cursor-pointer"
                  >
                    {item} ×
                  </button>
                ))}
              </div>
            </div>

            {/* Allowlist + Guardians + Credit Consents */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 text-xs">
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                Trusted Allowlist, Guardians & Credit Consents
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={allowInput}
                  onChange={(e) => setAllowInput(e.target.value)}
                  placeholder="Add trusted @handle..."
                  className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!allowInput.trim()) return;
                    store.toggleAllowlist(allowInput.trim().replace(/^@/, ''));
                    setAllowInput('');
                  }}
                  className="h-8 rounded-lg bg-indigo-600 text-white px-3 font-semibold cursor-pointer"
                >
                  Toggle Allowlist
                </button>
              </div>
              <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="font-semibold text-slate-500">Social Recovery Guardians ({guardians.length})</div>
                {guardians.map((g) => (
                  <div key={g.id} className="flex items-center justify-between">
                    <span>{g.name} (@{g.handle})</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => store.adminToggleGuardianVerified(g.id)}
                        className={`h-6 rounded px-2 font-semibold cursor-pointer ${
                          g.verified ? 'bg-teal-600 text-white' : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      >
                        {g.verified ? 'Verified' : 'Unverified'}
                      </button>
                      <button
                        type="button"
                        onClick={() => store.adminRemoveGuardian(g.id)}
                        className="h-6 rounded border border-red-400/50 text-red-600 px-2 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="font-semibold text-slate-500">Credit Lender Consents</div>
                {creditConsents.map((c) => (
                  <div key={c.lenderName} className="flex items-center justify-between">
                    <span>{c.lenderName}</span>
                    <button
                      type="button"
                      onClick={() => store.toggleCreditConsent(c.lenderName)}
                      className={`h-6 rounded px-2 font-semibold cursor-pointer ${
                        c.allowed ? 'bg-teal-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {c.allowed ? 'Granted' : 'Revoked'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: WORK, ESCROW, PAYROLL, MERCHANT & SUPPLY CHAIN */}
      {/* ===================================================================== */}
      {tab === 'work' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Escrow & Arbitration Control */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Briefcase className="h-4 w-4 text-indigo-500" />
                <span>Freelancer Escrow & Dispute Overrides ({jobs.length})</span>
              </div>
              <div className="space-y-3 text-xs">
                {jobs.map((j) => (
                  <div
                    key={j.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">{j.title}</span>
                      <span className="font-mono text-indigo-600">{j.budget} {j.asset}</span>
                    </div>
                    {j.milestones.map((m) => (
                      <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-200 dark:border-slate-800">
                        <span>{m.title} ({m.status})</span>
                        <select
                          value={m.status === 'Approved' || m.status === 'Disputed' ? 'Funded' : m.status}
                          onChange={(e) =>
                            store.adminForceMilestoneStatus(
                              j.id,
                              m.id,
                              e.target.value as 'Pending Fund' | 'Funded' | 'Delivered' | 'Released'
                            )
                          }
                          className="h-7 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 font-semibold"
                        >
                          <option value="Pending Fund">Pending Fund</option>
                          <option value="Funded">Funded</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Released">Released</option>
                        </select>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => store.adminForceResolveDispute(j.id, 'Admin Override: 100% Released to Freelancer')}
                        className="h-7 rounded bg-teal-600 text-white px-2.5 font-semibold cursor-pointer"
                      >
                        Rule for Freelancer
                      </button>
                      <button
                        type="button"
                        onClick={() => store.adminForceResolveDispute(j.id, 'Admin Override: Refunded to Client')}
                        className="h-7 rounded bg-amber-600 text-white px-2.5 font-semibold cursor-pointer"
                      >
                        Rule Refund to Client
                      </button>
                    </div>
                    {j.dispute?.ruling && (
                      <div className="text-[11px] font-mono text-teal-600 dark:text-teal-400">
                        Ruling: {j.dispute.ruling}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Payroll, Streams & Supply Chain */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Users className="h-4 w-4 text-teal-500" />
                  <span>Payroll Streams & Multi-Sig Queue</span>
                </div>
                <div className="space-y-2 text-xs">
                  {streams.map((st) => (
                    <div key={st.id} className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5">
                      <span>{st.recipientName} ({st.totalAmount} {st.asset})</span>
                      <button
                        type="button"
                        onClick={() => store.toggleStreamActive(st.id)}
                        className={`h-7 rounded px-2.5 font-semibold inline-flex items-center gap-1 cursor-pointer ${
                          st.active ? 'bg-amber-500 text-white' : 'bg-teal-600 text-white'
                        }`}
                      >
                        {st.active ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                        <span>{st.active ? 'Pause' : 'Resume'}</span>
                      </button>
                    </div>
                  ))}
                  {payrollApprovals.map((pa) => (
                    <div key={pa.id} className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5">
                      <span>{pa.title} ({pa.approvals}/{pa.requiredApprovals})</span>
                      {pa.executed ? (
                        <span className="text-teal-600 font-bold">Executed</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => store.adminForceExecutePayroll(pa.id)}
                          className="h-7 rounded bg-indigo-600 text-white px-2.5 font-semibold cursor-pointer"
                        >
                          Force Execute
                        </button>
                      )}
                    </div>
                  ))}
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="font-semibold text-slate-500">Team Roster ({teamMembers.length})</div>
                    {teamMembers.map((tm) => (
                      <div key={tm.id} className="flex items-center justify-between">
                        <span>{tm.name} · {tm.monthlySalary} {tm.asset}</span>
                        <button
                          type="button"
                          onClick={() => store.adminRemoveTeamMember(tm.id)}
                          className="text-red-500 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Supply Chain Invoices ({supplyInvoices.length})
                </div>
                <div className="space-y-2 text-xs">
                  {supplyInvoices.map((inv) => (
                    <div key={inv.id} className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5">
                      <span>{inv.id} · {inv.faceValueTusd} tUSD ({inv.buyerHandle})</span>
                      <select
                        value={inv.status}
                        onChange={(e) =>
                          store.adminAdvanceSupplyInvoice(
                            inv.id,
                            e.target.value as 'Created' | 'Funded by Financier' | 'Settled by Buyer'
                          )
                        }
                        className="h-7 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 font-semibold"
                      >
                        <option value="Created">Created</option>
                        <option value="Funded by Financier">Funded by Financier</option>
                        <option value="Settled by Buyer">Settled by Buyer</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Merchant Storefront SKUs & Orders */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Store className="h-4 w-4 text-amber-500" />
                <span>Merchant Storefront SKUs, Orders & Subscriptions (@localstore.demo)</span>
              </div>
              <button
                type="button"
                onClick={() => store.triggerTestWebhook('checkout.completed')}
                className="h-8 rounded-lg border border-slate-300 dark:border-slate-700 px-3 text-xs font-semibold cursor-pointer"
              >
                Fire Test Webhook
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <div className="font-semibold text-slate-500">Catalog SKUs</div>
                {merchantProducts.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5">
                    <span className="font-semibold truncate">{p.name}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <input
                        type="number"
                        value={p.price}
                        onChange={(e) => store.adminUpdateMerchantProduct(p.id, { price: parseFloat(e.target.value) || 0 })}
                        className="w-20 h-7 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 font-mono"
                      />
                      <span className="font-mono">{p.asset}</span>
                      <button
                        type="button"
                        onClick={() => store.adminDeleteMerchantProduct(p.id)}
                        className="text-red-500 cursor-pointer"
                        aria-label={`Delete SKU ${p.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-slate-500">Orders & Subscriptions</div>
                {merchantOrders.map((o) => (
                  <div key={o.id} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5">
                    <span>{o.id} · {o.productName} ({o.amount} {o.asset})</span>
                    <button
                      type="button"
                      onClick={() => store.adminSetOrderStatus(o.id, o.status === 'Settled' ? 'Refunded' : 'Settled')}
                      className={`h-7 rounded px-2.5 font-semibold cursor-pointer ${
                        o.status === 'Settled' ? 'bg-teal-600 text-white' : 'bg-amber-600 text-white'
                      }`}
                    >
                      {o.status}
                    </button>
                  </div>
                ))}
                {subscriptions.map((sub) => (
                  <div key={sub.id} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5">
                    <span>{sub.planName} (@{sub.customerHandle})</span>
                    <button
                      type="button"
                      onClick={() => store.advanceSubscriptionDunning(sub.id)}
                      className="h-7 rounded border border-slate-300 dark:border-slate-700 px-2.5 font-semibold cursor-pointer"
                    >
                      {sub.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 6: DEX POOLS, MARKETS, SYNTHETICS, REMITTANCE & CIRCLES */}
      {/* ===================================================================== */}
      {tab === 'markets' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* DEX Pools & Orders */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <LineChart className="h-4 w-4 text-indigo-500" />
                <span>DEX Liquidity Pools & Open Orders</span>
              </div>
              <div className="space-y-2 text-xs">
                {pools.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5">
                    <div>
                      <div className="font-bold">{p.tokenA} / {p.tokenB}</div>
                      <div className="font-mono text-slate-500">
                        Reserves: {p.reserveA.toLocaleString()} / {p.reserveB.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500">APR %</span>
                      <input
                        type="number"
                        step="0.1"
                        value={p.aprSimPct}
                        onChange={(e) => store.adminUpdatePool(p.id, { aprSimPct: parseFloat(e.target.value) || 0 })}
                        className="w-16 h-7 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 font-mono"
                      />
                    </div>
                  </div>
                ))}
                {dexOrders.map((ord) => (
                  <div key={ord.id} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-800 p-2.5">
                    <span className="font-mono">
                      {ord.kind}: {ord.amountIn} {ord.fromAsset} → {ord.toAsset} ({ord.status})
                    </span>
                    {ord.status === 'Open' && (
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => store.fillDexOrder(ord.id)}
                          className="h-7 rounded bg-teal-600 text-white px-2 font-semibold cursor-pointer"
                        >
                          Fill
                        </button>
                        <button
                          type="button"
                          onClick={() => store.cancelDexOrder(ord.id)}
                          className="h-7 rounded border border-red-400 text-red-600 px-2 font-semibold cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Synthetic Paper Trading Control */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <TrendingUp className="h-4 w-4 text-violet-500" />
                  <span>Synthetic Paper Trading Controls</span>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => store.adminAdjustSynthMarket('ALL', 'shockPct', 8)}
                    className="h-7 rounded bg-teal-600 text-white px-2.5 text-[11px] font-semibold cursor-pointer"
                  >
                    +8% Rally
                  </button>
                  <button
                    type="button"
                    onClick={() => store.adminAdjustSynthMarket('ALL', 'shockPct', -8)}
                    className="h-7 rounded bg-red-600 text-white px-2.5 text-[11px] font-semibold cursor-pointer"
                  >
                    -8% Dip
                  </button>
                </div>
              </div>
              <div className="flex gap-2 text-xs">
                <input
                  type="number"
                  value={paperCashDraft}
                  onChange={(e) => setPaperCashDraft(e.target.value)}
                  className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono"
                />
                <button
                  type="button"
                  onClick={() => store.adminAdjustSynthMarket('ALL', 'setCash', parseFloat(paperCashDraft) || 0)}
                  className="h-8 rounded-lg bg-indigo-600 text-white px-3 font-semibold whitespace-nowrap cursor-pointer"
                >
                  Set Paper Cash (tUSD)
                </button>
              </div>
              <div className="space-y-1.5 text-xs">
                {synthAssets.map((sa) => (
                  <div key={sa.symbol} className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-950 p-2">
                    <span className="font-mono font-bold">{sa.symbol}</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={sa.priceUsd}
                        onChange={(e) => store.adminAdjustSynthMarket(sa.symbol, 'setPrice', parseFloat(e.target.value) || 1)}
                        className="w-24 h-7 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 font-mono"
                      />
                      <span className={`font-mono ${sa.changePct >= 0 ? 'text-teal-600' : 'text-red-500'}`}>
                        {sa.changePct >= 0 ? '+' : ''}{sa.changePct}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Markets Directory + Remittance Corridors + Circles */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Markets Explorer Directory ({markets.length})
              </div>
              <div className="space-y-2 text-xs">
                {markets.map((m) => (
                  <div key={m.symbol} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5">
                    <div>
                      <span className="font-bold">{m.symbol}</span> · <span className="text-slate-500">{m.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => store.adminToggleMarketVerified(m.symbol)}
                        className={`h-7 rounded px-2 font-semibold cursor-pointer ${
                          m.verified ? 'bg-teal-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {m.verified ? 'Verified' : 'Unverified'}
                      </button>
                      <button
                        type="button"
                        onClick={() => store.adminDeleteMarketListing(m.symbol)}
                        className="text-red-500 cursor-pointer"
                        aria-label={`Delete ${m.symbol}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
              <div className="space-y-2">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Remittance Corridor Spread Overrides & History
                </div>
                <div className="max-h-40 overflow-y-auto space-y-1.5 text-xs pr-1">
                  {REMITTANCE_CORRIDORS.slice(0, 6).map((c) => {
                    const effFee = adminConfig.corridorFeeOverrides[c.id] ?? c.simFeePct;
                    return (
                      <div key={c.id} className="flex items-center justify-between rounded bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5">
                        <span>{c.label}</span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-500">Fee %</span>
                          <input
                            type="number"
                            step="0.01"
                            value={effFee}
                            onChange={(e) => store.adminSetCorridorFeeOverride(c.id, parseFloat(e.target.value) || 0)}
                            className="w-16 h-7 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-1.5 font-mono"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                {remittances.slice(0, 3).map((r) => (
                  <div key={r.id} className="flex items-center justify-between text-xs pt-1">
                    <span>{r.id} ({r.corridor})</span>
                    <select
                      value={r.stage}
                      onChange={(e) => store.adminSetRemittanceStage(r.id, e.target.value as typeof r.stage)}
                      className="h-7 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 font-semibold"
                    >
                      <option value="On-Ramp (Sim)">On-Ramp (Sim)</option>
                      <option value="On-Chain Transit">On-Chain Transit</option>
                      <option value="INR Off-Ramp (Sim)">INR Off-Ramp (Sim)</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="font-bold text-sm">Savings Circles Control ({circles.length})</div>
                {circles.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded bg-slate-50 dark:bg-slate-950 p-2">
                    <span>{c.name} (Round {c.currentRound}/{c.totalRounds})</span>
                    <button
                      type="button"
                      onClick={() => store.advanceCircleRound(c.id)}
                      className="h-7 rounded bg-indigo-600 text-white px-2.5 font-semibold cursor-pointer"
                    >
                      Advance Round
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 7: CAMPAIGN, OCO GOVERNANCE, BLOCK INJECTOR & 14-REGION MATRIX */}
      {/* ===================================================================== */}
      {tab === 'ecosystem' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Genesis Campaign & Quests */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span>Genesis Campaign Missions & Season Points</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold">Season Points</label>
                  <input
                    type="number"
                    value={pointsDraft}
                    onChange={(e) => setPointsDraft(e.target.value)}
                    className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold">Verified Referrals</label>
                  <input
                    type="number"
                    value={refDraft}
                    onChange={(e) => setRefDraft(e.target.value)}
                    className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => store.adminSetCampaignStats(Number(pointsDraft) || 0, Number(refDraft) || 0)}
                className="h-8 rounded-lg bg-indigo-600 text-white px-3.5 text-xs font-semibold cursor-pointer"
              >
                Update Campaign Totals
              </button>

              <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                {quests.map((q) => (
                  <div key={q.id} className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-950 p-2">
                    <span>{q.title} (+{q.points} pts)</span>
                    <button
                      type="button"
                      onClick={() => store.adminToggleQuest(q.id)}
                      className={`h-7 rounded px-2.5 font-semibold cursor-pointer ${
                        q.completed ? 'bg-teal-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {q.completed ? 'Completed' : 'Incomplete'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Tasks Manual Control (Twitter / Telegram / LinkedIn + 3x+ Like/Repost/Comment) */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Users className="h-4 w-4 text-indigo-500" />
                  <span>Social Tasks Control (Follows & 3x+ Engagements)</span>
                </div>
                <button
                  type="button"
                  onClick={store.adminResetSocialTasks}
                  className="h-7 rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset Social Tasks</span>
                </button>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-slate-600 dark:text-slate-300">Official Channel Follow Overrides</div>
                {socialFollows.map((f) => (
                  <div
                    key={f.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 dark:text-white truncate">{f.title}</div>
                      <div className="font-mono text-[11px] text-slate-500 truncate">{f.channelHandle} · {f.url}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => store.adminToggleSocialFollow(f.id)}
                      className={`h-7 rounded px-2.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                        f.verified ? 'bg-teal-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {f.verified ? 'Verified' : 'Unverified'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="font-semibold text-slate-600 dark:text-slate-300">
                  Like / Repost / Comment Counters (Min 3x+)
                </div>
                {socialEngagements.map((eng) => (
                  <div
                    key={eng.id}
                    className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{eng.title}</div>
                      <div className="font-mono tabular-nums text-[11px] text-slate-500">
                        Count: {eng.count}/{eng.minRequired}+ · {eng.milestoneClaimed ? '3x Bonus Met' : 'In Progress'}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => store.adminSetSocialEngagementCount(eng.kind, Math.max(0, eng.count - 1))}
                        className="h-7 w-7 rounded border border-slate-300 dark:border-slate-700 font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        onClick={() => store.adminSetSocialEngagementCount(eng.kind, eng.count + 1)}
                        className="h-7 w-7 rounded bg-indigo-600 text-white font-bold cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => store.adminSetSocialEngagementCount(eng.kind, 3)}
                        className="h-7 rounded bg-teal-600 text-white px-2 font-semibold cursor-pointer"
                      >
                        Set 3x
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="font-semibold text-slate-600 dark:text-slate-300">Publish New Social Campaign Post</div>
                <div className="flex gap-2">
                  <select
                    value={socialPostPlatform}
                    onChange={(e) => setSocialPostPlatform(e.target.value as SocialPlatform)}
                    className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2"
                  >
                    <option value="twitter">X (Twitter)</option>
                    <option value="telegram">Telegram</option>
                    <option value="linkedin">LinkedIn</option>
                  </select>
                  <input
                    type="text"
                    value={socialPostTitle}
                    onChange={(e) => setSocialPostTitle(e.target.value)}
                    placeholder="Campaign post headline..."
                    className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={socialPostExcerpt}
                    onChange={(e) => setSocialPostExcerpt(e.target.value)}
                    placeholder="Post summary / call to like, repost & comment..."
                    className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      store.adminAddSocialPost(socialPostPlatform, socialPostTitle, socialPostExcerpt);
                      setSocialPostTitle('');
                      setSocialPostExcerpt('');
                    }}
                    className="h-8 rounded-lg bg-indigo-600 text-white px-3 font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Publish Post</span>
                  </button>
                </div>
              </div>
            </div>

            {/* OCO Staking & Governance + Block Tx Injector */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 text-xs">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Award className="h-4 w-4 text-emerald-500" />
                  <span>OCO Staking & Governance Proposals</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={stakedOcoDraft}
                    onChange={(e) => setStakedOcoDraft(e.target.value)}
                    className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => store.adminSetStakedOco(Number(stakedOcoDraft) || 0)}
                    className="h-8 rounded-lg bg-teal-600 text-white px-3 font-semibold cursor-pointer"
                  >
                    Set Staked OCO
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={propTitle}
                    onChange={(e) => setPropTitle(e.target.value)}
                    placeholder="New OIP title..."
                    className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      store.adminCreateProposal(propTitle, propSummary);
                      setPropTitle('');
                      setPropSummary('');
                    }}
                    className="h-8 rounded-lg bg-indigo-600 text-white px-3 font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add OIP</span>
                  </button>
                </div>
                {proposals.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded bg-slate-50 dark:bg-slate-950 p-2">
                    <span className="truncate pr-2 font-semibold">{p.id}: {p.title}</span>
                    <div className="flex gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => store.adminInjectGovernanceVotes(p.id, 'For', 5000)}
                        className="h-6 rounded bg-teal-600 text-white px-2 cursor-pointer"
                      >
                        +5k For
                      </button>
                      <button
                        type="button"
                        onClick={() => store.adminInjectGovernanceVotes(p.id, 'Against', 5000)}
                        className="h-6 rounded bg-red-600 text-white px-2 cursor-pointer"
                      >
                        +5k Against
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 text-xs">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <FileCode2 className="h-4 w-4 text-indigo-500" />
                  <span>Manual Block & Ledger Tx Injector (Explorer & Tax)</span>
                </div>
                <input
                  type="text"
                  value={txTitle}
                  onChange={(e) => setTxTitle(e.target.value)}
                  placeholder="Transaction title"
                  className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5"
                />
                <div className="grid grid-cols-3 gap-2">
                  <select
                    value={txType}
                    onChange={(e) => setTxType(e.target.value as LedgerTx['type'])}
                    className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2"
                  >
                    <option value="Admin Override">Admin Override</option>
                    <option value="DEX Swap">DEX Swap</option>
                    <option value="Transfer">Transfer</option>
                    <option value="Merchant Checkout">Merchant Checkout</option>
                    <option value="Remittance">Remittance</option>
                  </select>
                  <select
                    value={txAsset}
                    onChange={(e) => setTxAsset(e.target.value as AssetSymbol)}
                    className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2"
                  >
                    {ASSET_LIST.map((a) => (
                      <option key={a.symbol} value={a.symbol}>{a.symbol}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={txFrom}
                    onChange={(e) => setTxFrom(e.target.value)}
                    placeholder="From handle"
                    className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono"
                  />
                  <input
                    type="text"
                    value={txTo}
                    onChange={(e) => setTxTo(e.target.value)}
                    placeholder="To handle"
                    className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    store.adminInjectCustomTx({
                      title: txTitle,
                      type: txType,
                      asset: txAsset,
                      amount: parseFloat(txAmount) || 0,
                      from: txFrom,
                      to: txTo,
                    })
                  }
                  className="w-full h-9 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white font-semibold cursor-pointer"
                >
                  Append Block & Inject Ledger Receipt
                </button>
              </div>
            </div>
          </div>

          {/* 14-Region Open Access Geo-Matrix */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 overflow-x-auto">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <ShieldAlert className="h-4 w-4 text-indigo-500" />
                <span>14-Region Open Access Feature Matrix (Click Any Pill to Toggle)</span>
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => store.adminBulkSetRegionFlags('fiatOnRamp', 'Available')}
                  className="h-7 rounded border border-slate-300 dark:border-slate-700 px-2.5 font-semibold cursor-pointer"
                >
                  All On-Ramps Available
                </button>
                <button
                  type="button"
                  onClick={() => store.adminBulkSetRegionFlags('fiatOnRamp', 'Simulated')}
                  className="h-7 rounded border border-slate-300 dark:border-slate-700 px-2.5 font-semibold cursor-pointer"
                >
                  All On-Ramps Simulated
                </button>
              </div>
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
                  const row = regionFlags[reg.code];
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
                            onClick={() => store.updateRegionFlag(reg.code, k, cycleRegionStatus(row[k]))}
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
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 8: AUDIT LOG & SYSTEM SNAPSHOTS */}
      {/* ===================================================================== */}
      {tab === 'system' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Activity className="h-4 w-4 text-indigo-500" />
                  <span>Admin Operations Audit Trail ({adminAuditLog.length})</span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={exportAuditCsv}
                    className="h-8 rounded-lg border border-slate-300 dark:border-slate-700 px-3 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={store.adminClearAuditLog}
                    className="h-8 rounded-lg border border-red-400/50 text-red-600 px-3 text-xs font-semibold cursor-pointer"
                  >
                    Clear Log
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={auditFilter}
                onChange={(e) => setAuditFilter(e.target.value)}
                placeholder="Search audit actions, sections, or details..."
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
              />

              <div className="max-h-96 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {filteredAudit.length === 0 ? (
                  <div className="py-8 text-center text-slate-500">
                    No admin audit events recorded yet. Perform any manual override to log it here.
                  </div>
                ) : (
                  filteredAudit.map((entry) => (
                    <div key={entry.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white">{entry.action}</span>
                        <span className="text-slate-400 mx-1.5">·</span>
                        <span className="text-indigo-600 dark:text-teal-400 font-semibold">{entry.section}</span>
                        <div className="text-slate-500 mt-0.5">{entry.detail}</div>
                      </div>
                      <div className="font-mono text-[11px] text-slate-400 shrink-0">{entry.timestamp}</div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Lock className="h-4 w-4 text-rose-500" />
                <span>System Recovery & Data Controls</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Manage browser persistence for the entire simulated Base Sepolia ledger (`onchainone-testnet-store-v2`).
              </p>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={exportFullStateJson}
                  className="w-full h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Full Platform JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => store.adminResetAllModules()}
                  className="w-full h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Reset Module Switches Only
                </button>
                <button
                  type="button"
                  onClick={() => store.resetDemoData()}
                  className="w-full h-9 rounded-lg border border-amber-400/60 text-amber-700 dark:text-amber-300 text-xs font-semibold cursor-pointer"
                >
                  Reset Seed Demo Balances & Activity
                </button>
                <button
                  type="button"
                  onClick={() => store.eraseAllLocalData()}
                  className="w-full h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Full LocalStorage Wipe (Erase All)</span>
                </button>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 text-[11px] text-slate-500 flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
                <span>All changes made in Admin persist locally and take immediate effect across every route.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
