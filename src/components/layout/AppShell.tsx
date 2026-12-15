import React, { useMemo, useState } from 'react';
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
} from 'lucide-react';
import { APP_NAME, normalizeRegionCode, REGION_LIST, RegionCode } from '../../lib/config';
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
  { id: 'home', label: 'Money Account', icon: Home, color: 'text-indigo-500', group: 'core' },
  { id: 'send-pay', label: 'Send, QR & Pay', icon: Send, color: 'text-cyan-500', group: 'core' },
  { id: 'faucet', label: 'Daily Test Faucet', icon: Droplets, color: 'text-teal-500', group: 'core' },
  { id: 'onboarding', label: 'Identity & Passkey', icon: UserCheck, color: 'text-violet-500', group: 'core' },

  { id: 'freelancer', label: 'Freelancer Escrow', icon: Briefcase, color: 'text-indigo-500', group: 'work' },
  { id: 'payroll', label: 'Payroll & Streams', icon: Users, color: 'text-teal-500', group: 'work' },
  { id: 'merchant', label: 'Merchant & Chai Shop', icon: Store, color: 'text-amber-500', group: 'work' },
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
  { id: 'settings', label: 'Settings & Developer', icon: Settings, color: 'text-slate-500', group: 'system' },
  { id: 'admin', label: 'Compliance Admin', icon: ShieldAlert, color: 'text-rose-500', group: 'system' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    activeRoute,
    navigate,
    darkMode,
    setDarkMode,
    sidebarCollapsed,
    toggleSidebar,
    identity,
    setRegion,
    resetDemoData,
  } = useOnChainOneStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const t = getCopy();
  const currentRegion = normalizeRegionCode(identity.region);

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
              <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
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
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    onClick={() => {
                      navigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center rounded-xl py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      collapsed ? 'justify-center px-0' : 'gap-2.5 px-2.5'
                    } ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : item.color}`} />
                    {!collapsed && <span className="truncate">{item.label}</span>}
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
            className={`w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center cursor-pointer ${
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
      <TestnetBanner onFaucetClick={() => navigate('faucet')} />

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
          <header className="sticky top-0 z-20 h-14 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={toggleSidebar}
                className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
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
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs text-slate-500 hover:border-indigo-500 w-44 sm:w-72 cursor-pointer"
              >
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{t.searchPlaceholder}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => navigate('quests')}
                className="hidden md:inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500/15 to-indigo-500/15 border border-amber-500/30 px-3 text-xs font-semibold text-amber-800 dark:text-amber-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                <span>Campaign</span>
              </button>

              {/* 14-Region Unrestricted Selector */}
              <select
                aria-label="Region selector"
                value={currentRegion}
                onChange={(e) => setRegion(e.target.value as RegionCode)}
                className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs font-semibold cursor-pointer"
              >
                {REGION_LIST.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => navigate('onboarding')}
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>@{identity.username}</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle dark mode"
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </header>

          {/* Main Content + Per-Module User Guide, Use Cases & FAQs */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1380px] w-full mx-auto">
            {children}
            <ModuleGuideAndFaq route={activeRoute} onNavigate={navigate} />
          </main>

          {/* Footer with Legal Templates */}
          <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 sm:px-6 py-4 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-3">
            <div>
              {APP_NAME} · Testnet-Only Non-Custodial Platform · English · Open across IND, EU, UAE, UK, MALAY, JAP, SKOREA, HK, AUS, NZ, Singapore, USA, Canada & LATAM.
            </div>
            <div className="flex items-center gap-4 font-semibold">
              <button type="button" onClick={() => navigate('terms')} className="hover:text-indigo-600 cursor-pointer">
                {t.terms}
              </button>
              <button type="button" onClick={() => navigate('privacy')} className="hover:text-indigo-600 cursor-pointer">
                {t.privacy}
              </button>
              <button type="button" onClick={() => navigate('risk')} className="hover:text-indigo-600 cursor-pointer">
                {t.riskDisclosure}
              </button>
              <button type="button" onClick={() => navigate('admin')} className="hover:text-indigo-600 cursor-pointer">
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
          <span>All (22)</span>
        </button>
      </nav>

      {/* Search All Modules Modal */}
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
                placeholder="Jump to any OnChainOne module or Testnet Campaign..."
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
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800">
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
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Icon className={`h-4 w-4 ${res.color}`} />
                    <span>{res.label}</span>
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
