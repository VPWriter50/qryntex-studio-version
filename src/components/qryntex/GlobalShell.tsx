import React, { useEffect, useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  ArrowLeftRight,
  Briefcase,
  CandlestickChart,
  ShieldCheck,
  Microscope,
  Users,
  Search,
  Bell,
  Wallet,
  Sun,
  Moon,
  HelpCircle,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Globe,
} from 'lucide-react';
import {
  ActivityNotification,
  CapabilityStatus,
  DivisionId,
  NetworkEnv,
} from '../../types/qryntex';
import { CapabilityBadge } from './DesignSystem';

export interface DivisionNavConfig {
  id: DivisionId;
  shortLabel: string;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: CapabilityStatus;
  subItems?: { id: string; label: string; capability: CapabilityStatus }[];
}

export const QRYNTEX_DIVISIONS: DivisionNavConfig[] = [
  { id: 'landing', shortLabel: 'Overview', label: 'Product Overview', icon: Compass },
  { id: 'dashboard', shortLabel: 'Dashboard', label: 'Main Dashboard', icon: LayoutDashboard },
  {
    id: 'payments',
    shortLabel: 'Payments',
    label: '01. Payments',
    icon: ArrowLeftRight,
    badge: 'SIMULATION',
    subItems: [
      { id: 'overview', label: 'Payments Overview', capability: 'SIMULATION' },
      { id: 'qr-p2p', label: 'QR, P2P & Checkout', capability: 'TESTNET' },
      { id: 'remittance-sim', label: 'Transfer & Remit Sim', capability: 'SIMULATION' },
      { id: 'escrow-recurring', label: 'Escrow, Recurring & Swap', capability: 'TESTNET' },
    ],
  },
  {
    id: 'business',
    shortLabel: 'Business',
    label: '02. Business',
    icon: Briefcase,
    badge: 'LOCAL',
    subItems: [
      { id: 'overview', label: 'Business Overview', capability: 'LOCAL' },
      { id: 'dealflow', label: 'DealFlow Lifecycle', capability: 'LOCAL' },
      { id: 'procurement-invoices', label: 'Invoices & Procurement', capability: 'LOCAL' },
    ],
  },
  {
    id: 'markets',
    shortLabel: 'Markets',
    label: '03. Markets',
    icon: CandlestickChart,
    badge: 'READ ONLY',
    subItems: [
      { id: 'overview', label: 'Markets Overview', capability: 'READ ONLY' },
      { id: 'explorer-detail', label: 'Asset Explorer & Detail', capability: 'READ ONLY' },
      { id: 'portfolio', label: 'Portfolio Context', capability: 'READ ONLY' },
      { id: 'defi-explorer', label: 'DeFi & DEX Explorer', capability: 'TESTNET' },
    ],
  },
  {
    id: 'identity-trust',
    shortLabel: 'Identity & Trust',
    label: '04. Identity & Trust',
    icon: ShieldCheck,
    badge: 'TESTNET',
    subItems: [
      { id: 'overview', label: 'Identity & Trust Hub', capability: 'TESTNET' },
      { id: 'permissions', label: 'Allowance & Approval Guard', capability: 'TESTNET' },
      { id: 'security', label: 'Security Centre', capability: 'RESEARCH' },
      { id: 'trust-disclaimers', label: 'Trust & Disclaimers', capability: 'LIVE' },
      { id: 'privacy', label: 'Privacy Centre', capability: 'LOCAL' },
      { id: 'user-guide', label: 'User Guide & FAQ', capability: 'LIVE' },
    ],
  },
  {
    id: 'intelligence',
    shortLabel: 'Intelligence',
    label: '05. Intelligence',
    icon: Microscope,
    badge: 'RESEARCH',
    subItems: [
      { id: 'dashboard', label: 'Intelligence Hub', capability: 'RESEARCH' },
      { id: 'diligence', label: 'Project Diligence', capability: 'RESEARCH' },
      { id: 'evidence-graph', label: 'Evidence Graph', capability: 'RESEARCH' },
      { id: 'research', label: 'Research Workspace', capability: 'LOCAL' },
      { id: 'data-quality', label: 'Data Quality', capability: 'READ ONLY' },
      { id: 'testnet-lab', label: 'Base Sepolia Lab & QRYN', capability: 'TESTNET' },
    ],
  },
  {
    id: 'community',
    shortLabel: 'Community',
    label: '06. Community',
    icon: Users,
    badge: 'LOCAL',
    subItems: [
      { id: 'overview', label: 'Campaigns & Progress', capability: 'LOCAL' },
    ],
  },
];

interface GlobalShellProps {
  activeDivision: DivisionId;
  activeSubView: string;
  onNavigate: (division: DivisionId, subView?: string) => void;
  networkEnv: NetworkEnv;
  onChangeNetworkEnv: (env: NetworkEnv) => void;
  walletConnected: boolean;
  walletAddress: string;
  onToggleWallet: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  notifications: ActivityNotification[];
  onOpenGuide: (guideId: string) => void;
  children: React.ReactNode;
}

export function GlobalShell({
  activeDivision,
  activeSubView,
  onNavigate,
  networkEnv,
  onChangeNetworkEnv,
  walletConnected,
  walletAddress,
  onToggleWallet,
  darkMode,
  onToggleDarkMode,
  notifications,
  onOpenGuide,
  children,
}: GlobalShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  // Cmd+K / Ctrl+K shortcut for fast navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setNotifOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const items: {
      label: string;
      division: DivisionId;
      subView?: string;
      capability?: CapabilityStatus;
      group: string;
    }[] = [];
    QRYNTEX_DIVISIONS.forEach((div) => {
      items.push({ label: div.label, division: div.id, capability: div.badge, group: 'Division' });
      div.subItems?.forEach((sub) => {
        items.push({
          label: sub.label,
          division: div.id,
          subView: sub.id,
          capability: sub.capability,
          group: div.shortLabel,
        });
      });
    });
    if (!q) return items.slice(0, 12);
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const widthClass = collapsed ? 'lg:w-[74px]' : 'lg:w-64';

  const activeIndex = QRYNTEX_DIVISIONS.findIndex((d) => d.id === activeDivision);
  const prevDivision = activeIndex > 0 ? QRYNTEX_DIVISIONS[activeIndex - 1] : null;
  const nextDivision =
    activeIndex >= 0 && activeIndex < QRYNTEX_DIVISIONS.length - 1
      ? QRYNTEX_DIVISIONS[activeIndex + 1]
      : null;

  const activeDivConfig = QRYNTEX_DIVISIONS.find((d) => d.id === activeDivision);
  const activeSubObj = activeDivConfig?.subItems?.find((s) => s.id === activeSubView);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#FFFFFF] dark:bg-[#0B1120] border-r border-[#E2E8F0] dark:border-[#1E293B] select-none">
      <div className="flex-1 overflow-y-auto">
        {/* Brand + Collapse */}
        <div className="flex h-15 items-center justify-between px-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <button
            type="button"
            onClick={() => {
              onNavigate('landing');
              setMobileOpen(false);
            }}
            className={`flex items-center gap-2.5 overflow-hidden cursor-pointer ${
              collapsed ? 'lg:justify-center lg:w-full' : ''
            }`}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white font-bold text-sm">
              Q
            </span>
            {!collapsed && (
              <span className="text-[15px] font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap">
                Qryntex
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
            className="hidden lg:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] dark:hover:text-[#F8FAFC] dark:hover:bg-[#1E293B] cursor-pointer"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close mobile menu"
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-md text-[#64748B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Divisions */}
        <nav className="p-2.5 space-y-1" aria-label="Qryntex Navigation">
          {QRYNTEX_DIVISIONS.map((div, idx) => {
            const Icon = div.icon;
            const isActive = activeDivision === div.id;
            const showDivider = idx === 2;

            return (
              <div key={div.id}>
                {showDivider && !collapsed && (
                  <div className="px-2.5 pt-3 pb-1 text-[11px] font-medium text-[#64748B]">
                    Six Product Divisions
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(div.id, div.subItems?.[0]?.id);
                    setMobileOpen(false);
                  }}
                  title={collapsed ? div.label : undefined}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    collapsed ? 'lg:justify-center' : 'justify-between'
                  } ${
                    isActive
                      ? 'bg-[#2563EB]/12 text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1E293B]/60 dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="truncate whitespace-nowrap">{div.label}</span>}
                  </span>
                  {!collapsed && div.subItems && (
                    <ChevronRight
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        isActive ? 'rotate-90 opacity-90' : 'opacity-40'
                      }`}
                    />
                  )}
                </button>

                {/* Progressive Disclosure Sub-Nav for Active Division */}
                {!collapsed && isActive && div.subItems && (
                  <div className="mt-1 ml-4 pl-3 border-l border-[#E2E8F0] dark:border-[#1E293B] space-y-0.5">
                    {div.subItems.map((sub) => {
                      const subActive = activeSubView === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            onNavigate(div.id, sub.id);
                            setMobileOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-[11.5px] transition-colors cursor-pointer ${
                            subActive
                              ? 'font-semibold text-[#0F172A] dark:text-[#F8FAFC] bg-[#F1F5F9] dark:bg-[#1E293B]'
                              : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                          }`}
                        >
                          <span className="truncate">{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Base Ecosystem Environment Selector */}
      <div className="p-3 border-t border-[#E2E8F0] dark:border-[#1E293B]">
        {collapsed ? (
          <button
            type="button"
            onClick={() =>
              onChangeNetworkEnv(networkEnv === 'base-sepolia' ? 'base-mainnet' : 'base-sepolia')
            }
            title={`Network: ${networkEnv === 'base-sepolia' ? 'Base Sepolia (Write)' : 'Base Mainnet (Read-Only)'}`}
            className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-[#3B82F6] cursor-pointer"
          >
            <Globe className="h-4 w-4" />
          </button>
        ) : (
          <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-2.5 space-y-2">
            <div className="flex items-center justify-between text-[10.5px]">
              <span className="font-medium text-[#64748B]">Base Environment</span>
              <span
                className={`font-mono font-semibold ${
                  networkEnv === 'base-sepolia'
                    ? 'text-[#3B82F6]'
                    : 'text-[#64748B] dark:text-[#94A3B8]'
                }`}
              >
                {networkEnv === 'base-sepolia' ? 'Testnet Write' : 'Read-Only'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1 rounded-md bg-[#E2E8F0]/70 dark:bg-[#1E293B] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => onChangeNetworkEnv('base-sepolia')}
                className={`rounded py-1 transition-colors whitespace-nowrap cursor-pointer ${
                  networkEnv === 'base-sepolia'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#64748B] dark:text-[#94A3B8]'
                }`}
              >
                Base Sepolia
              </button>
              <button
                type="button"
                onClick={() => onChangeNetworkEnv('base-mainnet')}
                className={`rounded py-1 transition-colors whitespace-nowrap cursor-pointer ${
                  networkEnv === 'base-mainnet'
                    ? 'bg-[#FFFFFF] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC]'
                    : 'text-[#64748B] dark:text-[#94A3B8]'
                }`}
              >
                Mainnet (RO)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-[#060911] text-[#0F172A] dark:text-[#F1F5F9]">
      {/* Desktop Left Sidebar */}
      <aside className={`hidden lg:block shrink-0 transition-all duration-200 ${widthClass}`}>
        <div className={`fixed inset-y-0 left-0 z-30 transition-all duration-200 ${widthClass}`}>
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-68 max-w-[85vw] h-full">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Global Top Header */}
        <header className="sticky top-0 z-20 flex h-15 items-center justify-between gap-4 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF]/95 dark:bg-[#0B1120]/95 backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile navigation"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 text-xs text-[#64748B] dark:text-[#94A3B8] hover:border-[#3B82F6] transition-colors w-44 sm:w-64 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Quick Jump...</span>
              </span>
              <kbd className="hidden sm:inline font-mono text-[10px] text-[#64748B]">⌘K</kbd>
            </button>

            {/* Clean Breadcrumb Trail */}
            <nav
              aria-label="Breadcrumb"
              className="hidden xl:flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap"
            >
              <button
                type="button"
                onClick={() => onNavigate('landing')}
                className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] cursor-pointer"
              >
                Qryntex
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {activeDivConfig?.label}
              </span>
              {activeSubObj && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="text-[#3B82F6] font-medium">{activeSubObj.label}</span>
                </>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onChangeNetworkEnv(networkEnv === 'base-sepolia' ? 'base-mainnet' : 'base-sepolia')
              }
              className={`hidden md:inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                networkEnv === 'base-sepolia'
                  ? 'border-blue-500/30 bg-blue-500/10 text-[#2563EB] dark:text-[#60A5FA]'
                  : 'border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] text-[#64748B] dark:text-[#94A3B8]'
              }`}
            >
              <span className="font-mono text-[11px]">
                {networkEnv === 'base-sepolia' ? 'Base Sepolia · Testnet' : 'Base Mainnet · Read-Only'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleWallet}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                walletConnected
                  ? 'border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300'
                  : 'border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111A2E] text-[#0F172A] dark:text-[#F8FAFC]'
              }`}
            >
              <Wallet className="h-3.5 w-3.5" />
              <span className="font-mono">
                {walletConnected ? walletAddress : 'Connect Testnet Wallet'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setNotifOpen((o) => !o)}
              aria-label="Global notifications and activity"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB] font-mono text-[9px] font-bold text-white">
                  {notifications.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('identity-trust', 'user-guide')}
              aria-label="Help and User Guide"
              title="Open User Guide & Documentation"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Fast 1-Click Quick Division Switcher Strip */}
        <div className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {QRYNTEX_DIVISIONS.map((div) => {
              const Icon = div.icon;
              const isCurrent = activeDivision === div.id;
              return (
                <button
                  key={`quick-${div.id}`}
                  type="button"
                  onClick={() => onNavigate(div.id, div.subItems?.[0]?.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B]/60 hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{div.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenGuide('dashboard-overview')}
            className="hidden md:inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Platform Guide &amp; Boundaries
          </button>
        </div>

        {/* Workspace Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto flex flex-col justify-between gap-8">
          <div>{children}</div>

          {/* Easy Sequential Previous / Next Division Stepper */}
          <footer className="pt-6 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4 text-xs">
            <div>
              {prevDivision ? (
                <button
                  type="button"
                  onClick={() => onNavigate(prevDivision.id, prevDivision.subItems?.[0]?.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] px-3.5 py-2 font-semibold text-[#475569] dark:text-[#CBD5E1] hover:border-[#3B82F6] whitespace-nowrap cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous: {prevDivision.label}</span>
                </button>
              ) : (
                <span className="text-[#64748B]">
                  {networkEnv === 'base-sepolia'
                    ? 'Base Sepolia Testnet Write Environment'
                    : 'Base Mainnet Read-Only Mode'}
                </span>
              )}
            </div>

            {nextDivision && (
              <button
                type="button"
                onClick={() => onNavigate(nextDivision.id, nextDivision.subItems?.[0]?.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] px-3.5 py-2 font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:border-[#3B82F6] whitespace-nowrap cursor-pointer"
              >
                <span>Next: {nextDivision.label}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            )}
          </footer>
        </main>
      </div>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] dark:border-[#1E293B] px-4 py-3">
              <Search className="h-4 w-4 text-[#64748B]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to any Qryntex division, workflow, or guide..."
                className="flex-1 bg-transparent text-sm text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs text-[#64748B] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
              >
                Esc
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
              {searchResults.map((res, idx) => (
                <button
                  key={`${res.division}-${res.subView ?? idx}`}
                  type="button"
                  onClick={() => {
                    onNavigate(res.division, res.subView);
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]/60 cursor-pointer"
                >
                  <div>
                    <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {res.label}
                    </div>
                    <div className="text-[11px] text-[#64748B]">{res.group}</div>
                  </div>
                  {res.capability && <CapabilityBadge status={res.capability} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Global Activity / Notifications Drawer */}
      {notifOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          onClick={() => setNotifOpen(false)}
        >
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]" aria-hidden="true" />
          <div
            className="relative z-10 w-full max-w-sm h-full bg-[#FFFFFF] dark:bg-[#0B1120] border-l border-[#E2E8F0] dark:border-[#1E293B] p-5 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Global Activity &amp; Notices
              </h3>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
              {notifications.map((n) => (
                <div key={n.id} className="py-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <CapabilityBadge status={n.capability} />
                    <span className="font-mono text-[10.5px] text-[#64748B]">{n.timestamp}</span>
                  </div>
                  <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {n.title}
                  </div>
                  <p className="text-[11.5px] text-[#475569] dark:text-[#94A3B8]">{n.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
