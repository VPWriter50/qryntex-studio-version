import React, { useEffect, useMemo, useState } from 'react';
import {
  Home,
  Send,
  Briefcase,
  Users,
  Store,
  Globe,
  ArrowLeftRight,
  LineChart,
  TrendingUp,
  Building2,
  Package,
  Award,
  CircleDollarSign,
  Calculator,
  Trophy,
  BarChart3,
  Coins,
  SearchCode,
  BookOpen,
  Settings,
  ShieldAlert,
  Droplets,
  UserCheck,
  Search,
  Sun,
  Moon,
  RotateCcw,
  Menu,
  X,
  Grid,
  PanelLeftClose,
  PanelLeftOpen,
  Eye,
  EyeOff,
  Lock,
  Sparkles,
  Wallet,
} from 'lucide-react';
import {
  APP_NAME,
  DISPLAY_CURRENCIES,
  DisplayCurrency,
  normalizeRegionCode,
  REGION_LIST,
  RegionCode,
} from '../../lib/config';
import { getCopy } from '../../lib/i18n/translations';
import { RouteId } from '../../types/onchainone';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { TestnetBanner, ToastStack } from '../ui/SharedPrimitives';
import { ModuleGuideAndFaq } from '../ui/ModuleGuideAndFaq';

interface NavEntry {
  id: RouteId;
  label: string;
  icon: typeof Home;
  color: string;
  group: 'core' | 'work' | 'markets' | 'finance' | 'ecosystem' | 'system';
}

export const NAV_ENTRIES: NavEntry[] = [
  { id: 'home', label: 'Home Hub', icon: Home, color: 'text-indigo-500', group: 'core' },
  { id: 'money-account', label: 'Money Account', icon: Wallet, color: 'text-indigo-500', group: 'core' },
  { id: 'send-pay', label: 'Send, QR & Pay', icon: Send, color: 'text-cyan-500', group: 'core' },
  { id: 'faucet', label: 'Daily Test Faucet', icon: Droplets, color: 'text-teal-500', group: 'core' },
  { id: 'onboarding', label: 'Identity & Passkey', icon: UserCheck, color: 'text-violet-500', group: 'core' },

  { id: 'freelancer', label: 'Freelancer Escrow', icon: Briefcase, color: 'text-indigo-500', group: 'work' },
  { id: 'payroll', label: 'Payroll & Streams', icon: Users, color: 'text-teal-500', group: 'work' },
  { id: 'merchant', label: 'Merchant Storefront', icon: Store, color: 'text-amber-500', group: 'work' },
  { id: 'remittance', label: 'Remittance Corridors', icon: Globe, color: 'text-cyan-500', group: 'work' },
  { id: 'treasury', label: 'Business Treasury', icon: Building2, color: 'text-violet-500', group: 'work' },
  { id: 'supply-chain', label: 'Supply Chain Demo', icon: Package, color: 'text-emerald-500', group: 'work' },

  { id: 'dex', label: 'DEX & FX Pools', icon: ArrowLeftRight, color: 'text-indigo-500', group: 'markets' },
  { id: 'markets', label: 'Markets Explorer', icon: LineChart, color: 'text-teal-500', group: 'markets' },
  { id: 'paper-trading', label: 'Paper Trading (Sim)', icon: TrendingUp, color: 'text-violet-500', group: 'markets' },

  { id: 'reputation', label: 'Reputation & Credit', icon: Award, color: 'text-amber-500', group: 'finance' },
  { id: 'savings-circles', label: 'Savings Circles (Sim)', icon: CircleDollarSign, color: 'text-emerald-500', group: 'finance' },
  { id: 'tax', label: 'India VDA Tax Tool', icon: Calculator, color: 'text-rose-500', group: 'finance' },

  { id: 'quests', label: 'Testnet Campaign', icon: Trophy, color: 'text-amber-500', group: 'ecosystem' },
  { id: 'transparency', label: 'Transparency Stats', icon: BarChart3, color: 'text-cyan-500', group: 'ecosystem' },
  { id: 'oco-token', label: 'OCO Token (Test)', icon: Coins, color: 'text-emerald-500', group: 'ecosystem' },
  { id: 'explorer', label: 'Mock Block Explorer', icon: SearchCode, color: 'text-indigo-500', group: 'ecosystem' },

  { id: 'learn', label: 'Testnet Guides & FAQ', icon: BookOpen, color: 'text-teal-500', group: 'system' },
  { id: 'privacy', label: 'Privacy Policy & Vault', icon: Lock, color: 'text-indigo-500', group: 'system' },
  { id: 'settings', label: 'Settings & Developer', icon: Settings, color: 'text-slate-500', group: 'system' },
  { id: 'admin', label: 'Admin Control Center', icon: ShieldAlert, color: 'text-rose-500', group: 'system' },
];

const LEGAL_META: Partial<Record<RouteId, { label: string; groupTitle: string }>> = {
  terms: { label: 'Terms of Use (Template)', groupTitle: 'Trust, Legal & Privacy' },
  privacy: { label: 'Privacy Policy & Data Vault', groupTitle: 'Trust, Legal & Privacy' },
  risk: { label: 'Risk Disclosure (Template)', groupTitle: 'Trust, Legal & Privacy' },
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    activeRoute,
    navigate,
    darkMode,
    setDarkMode,
    sidebarCollapsed,
    toggleSidebar,
    displayCurrency,
    setDisplayCurrency,
    privacyPrefs,
    adminConfig,
    setPrivacyPref,
    identity,
    setRegion,
    claimDailyFaucet,
    resetDemoData,
  } = useOnChainOneStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const t = getCopy();
  const currentRegion = normalizeRegionCode(identity.region);

  // Ctrl+K / Cmd+K global command palette shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return NAV_ENTRIES;
    return NAV_ENTRIES.filter((n) => n.label.toLowerCase().includes(q));
  }, [searchQuery]);

  const groups: { key: NavEntry['group']; title: string }[] = [
    { key: 'core', title: t.navGroups.core },
    { key: 'work', title: t.navGroups.work },
    { key: 'markets', title: t.navGroups.markets },
    { key: 'finance', title: t.navGroups.finance },
    { key: 'ecosystem', title: t.navGroups.ecosystem },
    { key: 'system', title: t.navGroups.system },
  ];

  const activeNav = NAV_ENTRIES.find((n) => n.id === activeRoute);
  const activeGroupTitle = activeNav
    ? groups.find((g) => g.key === activeNav.group)?.title ?? 'Workspace'
    : LEGAL_META[activeRoute]?.groupTitle ?? 'Workspace';
  const activeRouteLabel = activeNav?.label ?? LEGAL_META[activeRoute]?.label ?? 'Money Account';

  const quickActions = [
    {
      id: 'qa-faucet',
      label: 'Claim Daily Faucet (1,000 tUSD · 25k tINR · 1k tAED)',
      onRun: async () => {
        await claimDailyFaucet();
      },
    },
    {
      id: 'qa-mask',
      label: privacyPrefs.hideBalances ? 'Show Portfolio Balances' : 'Mask Portfolio Balances (Privacy Mode)',
      onRun: () => setPrivacyPref('hideBalances', !privacyPrefs.hideBalances),
    },
    {
      id: 'qa-privacy',
      label: 'Open Privacy Policy & Client-Side Data Vault',
      onRun: () => navigate('privacy'),
    },
    {
      id: 'qa-theme',
      label: darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      onRun: () => setDarkMode(!darkMode),
    },
    {
      id: 'qa-reset',
      label: 'Reset Local Testnet Demo State',
      onRun: () => resetDemoData(),
    },
  ];

  const renderSidebar = (isMobileDrawer: boolean) => {
    const collapsed = !isMobileDrawer && sidebarCollapsed;
    return (
      <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
        <div
          className={`h-14 px-3.5 flex items-center border-b border-slate-200 dark:border-slate-800 ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              navigate('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2.5 cursor-pointer"
            title={APP_NAME}
          >
            <span className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-600 via-cyan-600 to-teal-500 text-white font-bold text-sm flex items-center justify-center shrink-0">
              O
            </span>
            {!collapsed && (
              <span className="font-display font-bold text-base tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
                {APP_NAME}
              </span>
            )}
          </button>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-slate-500 cursor-pointer"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            !collapsed && (
              <button
                type="button"
                onClick={toggleSidebar}
                className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            )
          )}
        </div>

        <nav className="flex-1 overflow-y-auto p-2.5 space-y-3">
          {groups.map((grp) => (
            <div key={grp.key} className="space-y-1">
              {!collapsed && (
                <div className="px-2.5 pt-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                  {grp.title}
                </div>
              )}
              {NAV_ENTRIES.filter((n) => n.group === grp.key).map((item) => {
                const Icon = item.icon;
                const isActive = activeRoute === item.id;
                const modStatus = adminConfig.moduleConfigs[item.id]?.status;
                const modLocked = modStatus === 'Maintenance' || modStatus === 'Disabled';
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    onClick={() => {
                      navigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between rounded-xl py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      collapsed ? 'justify-center px-0' : 'gap-2 px-2.5'
                    } ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : item.color}`} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </span>
                    {!collapsed && modLocked && (
                      <span className="text-[9.5px] font-mono text-amber-500 shrink-0">
                        {modStatus === 'Disabled' ? 'OFF' : 'MAINT'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-2.5 border-t border-slate-200 dark:border-slate-800 space-y-2">
          {!isMobileDrawer && collapsed && (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={resetDemoData}
            title={t.resetDemo}
            className={`w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center whitespace-nowrap cursor-pointer ${
              collapsed ? '' : 'gap-1.5 px-2.5'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
            {!collapsed && <span>{t.resetDemo}</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      <TestnetBanner
        onFaucetClick={() => navigate('faucet')}
        onPrivacyClick={() => navigate('privacy')}
      />

      <div className="flex flex-1 min-w-0">
        {/* Collapsible Desktop Sidebar */}
        <aside
          className={`hidden lg:block shrink-0 transition-all duration-200 ${
            sidebarCollapsed ? 'w-[72px]' : 'w-64'
          }`}
        >
          <div className="sticky top-0 h-screen">{renderSidebar(false)}</div>
        </aside>

        {/* Mobile Slide-Over Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-10 w-72 max-w-[85vw] h-full">{renderSidebar(true)}</aside>
          </div>
        )}

        {/* Main Column */}
        <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
          {/* English-only Top Bar */}
          <header className="sticky top-0 z-20 h-13 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shrink-0 cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={toggleSidebar}
                className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="h-4 w-4" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex h-9 items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs text-slate-500 hover:border-indigo-500 w-36 sm:w-64 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <Search className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{t.searchPlaceholder}</span>
                </span>
                <kbd className="hidden md:inline-block rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  ⌘K
                </kbd>
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => navigate('quests')}
                className="hidden xl:inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500/15 to-indigo-500/15 border border-amber-500/30 px-3 text-xs font-semibold text-amber-800 dark:text-amber-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                <span>Campaign</span>
              </button>

              {/* Display Fiat Currency Switcher */}
              <select
                aria-label="Display currency selector"
                value={displayCurrency}
                onChange={(e) => setDisplayCurrency(e.target.value as DisplayCurrency)}
                className="hidden sm:block h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-mono font-semibold cursor-pointer"
              >
                {DISPLAY_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>

              {/* 14-Region Unrestricted Selector */}
              <select
                aria-label="Region selector"
                value={currentRegion}
                onChange={(e) => setRegion(e.target.value as RegionCode)}
                className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold cursor-pointer max-w-[110px] sm:max-w-none"
              >
                {REGION_LIST.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.label}
                  </option>
                ))}
              </select>

              {/* Balance Privacy Mask Toggle */}
              <button
                type="button"
                onClick={() => setPrivacyPref('hideBalances', !privacyPrefs.hideBalances)}
                aria-label={privacyPrefs.hideBalances ? 'Show balances' : 'Mask balances'}
                title={privacyPrefs.hideBalances ? 'Show balances' : 'Mask balances'}
                className={`h-9 w-9 inline-flex items-center justify-center rounded-lg border cursor-pointer shrink-0 ${
                  privacyPrefs.hideBalances
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {privacyPrefs.hideBalances ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate('onboarding')}
                className="hidden md:inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>@{identity.username}</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle dark mode"
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shrink-0 cursor-pointer"
              >
                {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </header>

          {/* Main Content + Contextual Breadcrumb + Per-Module User Guide, Use Cases & FAQs */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1380px] w-full mx-auto">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className="font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
                >
                  {APP_NAME}
                </button>
                <span>/</span>
                <span>{activeGroupTitle}</span>
                <span>/</span>
                <span className="font-semibold text-indigo-600 dark:text-teal-400 truncate">
                  {activeRouteLabel}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span>Display: {displayCurrency}</span>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => navigate('privacy')}
                  className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Non-Custodial Privacy Vault
                </button>
              </div>
            </div>

            {(() => {
              const modCfg = adminConfig.moduleConfigs[activeRoute];
              const isLocked =
                activeRoute !== 'admin' &&
                (adminConfig.globalMaintenanceMode ||
                  modCfg?.status === 'Maintenance' ||
                  modCfg?.status === 'Disabled');

              if (isLocked) {
                return (
                  <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4 my-6">
                    <ShieldAlert className="h-10 w-10 text-amber-500 mx-auto" />
                    <div className="space-y-1">
                      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {adminConfig.globalMaintenanceMode
                          ? 'Platform Global Maintenance Mode Active'
                          : `${activeRouteLabel} is currently in ${modCfg?.status} Mode`}
                      </h2>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        {modCfg?.notice ||
                          'This section was paused or placed into maintenance from the Admin Control Center. Re-enable it anytime in /admin.'}
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate('admin')}
                        className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold cursor-pointer"
                      >
                        Open Admin Control Center
                      </button>
                      {activeRoute !== 'home' && (
                        <button
                          type="button"
                          onClick={() => navigate('home')}
                          className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-xs font-semibold cursor-pointer"
                        >
                          Back to Home
                        </button>
                      )}
                    </div>
                  </div>
                );
              }

              return (
                <>
                  {modCfg?.notice && activeRoute !== 'admin' && (
                    <div className="mb-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2">
                      <span>Admin Notice: {modCfg.notice}</span>
                      <button
                        type="button"
                        onClick={() => navigate('admin')}
                        className="font-semibold underline shrink-0 cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  )}
                  {children}
                  <ModuleGuideAndFaq route={activeRoute} onNavigate={navigate} />
                </>
              );
            })()}
          </main>

          {/* Footer with Legal Templates */}
          <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 sm:px-6 py-4 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-3">
            <div>
              {APP_NAME} · Testnet-Only Non-Custodial Platform · English · Open across IND, EU, UAE, UK, MALAY, JAP, SKOREA, HK, AUS, NZ, Singapore, USA, Canada & LATAM.
            </div>
            <div className="flex flex-wrap items-center gap-4 font-semibold">
              <button type="button" onClick={() => navigate('terms')} className="hover:text-indigo-600 whitespace-nowrap cursor-pointer">
                {t.terms}
              </button>
              <button type="button" onClick={() => navigate('privacy')} className="hover:text-indigo-600 whitespace-nowrap cursor-pointer">
                {t.privacy}
              </button>
              <button type="button" onClick={() => navigate('risk')} className="hover:text-indigo-600 whitespace-nowrap cursor-pointer">
                {t.riskDisclosure}
              </button>
              <button type="button" onClick={() => navigate('admin')} className="hover:text-indigo-600 whitespace-nowrap cursor-pointer">
                /admin
              </button>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile Bottom Tab Navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-5 text-[11px] font-semibold"
      >
        {[
          { id: 'home' as const, label: 'Home', icon: Home },
          { id: 'send-pay' as const, label: 'Pay', icon: Send },
          { id: 'freelancer' as const, label: 'Work', icon: Briefcase },
          { id: 'quests' as const, label: 'Campaign', icon: Trophy },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeRoute === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 cursor-pointer ${
                active ? 'text-indigo-600 dark:text-teal-400' : 'text-slate-500'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-slate-500 cursor-pointer"
        >
          <Grid className="h-4 w-4" />
          <span>All (23)</span>
        </button>
      </nav>

      {/* Command Palette (Ctrl/Cmd + K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 p-4 bg-slate-950/60"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800 px-4 py-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to any module, Privacy Vault, or run a quick action..."
                className="flex-1 bg-transparent text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs text-slate-400 cursor-pointer"
              >
                Esc
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800">
              {!searchQuery.trim() && (
                <div className="p-2 bg-slate-50/70 dark:bg-slate-950/60 space-y-1">
                  <div className="px-2 py-1 text-[10.5px] font-semibold text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-indigo-500" />
                    <span>Quick Actions</span>
                  </div>
                  {quickActions.map((qa) => (
                    <button
                      key={qa.id}
                      type="button"
                      onClick={() => {
                        qa.onRun();
                        setSearchOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs font-semibold text-indigo-700 dark:text-teal-300 hover:bg-indigo-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <span>{qa.label}</span>
                      <span className="font-mono text-[10px] text-slate-400">Run</span>
                    </button>
                  ))}
                </div>
              )}
              {searchResults.map((res) => {
                const Icon = res.icon;
                return (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      navigate(res.id);
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className={`h-4 w-4 ${res.color}`} />
                      <span>{res.label}</span>
                    </span>
                    <span className="font-mono text-[10.5px] text-slate-400 capitalize">
                      {res.group}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <ToastStack />
    </div>
  );
}
