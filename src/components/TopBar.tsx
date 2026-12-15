import { Menu, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { NavSection, NetworkMode } from '../types/treasury';

interface TopBarProps {
  activeSection: NavSection;
  networkMode: NetworkMode;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenMobileSidebar: () => void;
  onOpenNewPayout: () => void;
}

const SECTION_META: Record<NavSection, { title: string; context: string }> = {
  overview: {
    title: 'Overview',
    context: 'Unified Liquidity & Multi-Chain Settlement',
  },
  treasury: {
    title: 'Treasury & Wallets',
    context: 'MPC Custody Vaults & Asset Allocation',
  },
  'batch-payouts': {
    title: 'Batch Payouts',
    context: 'Multi-Recipient Payroll & Vendor Disbursement',
  },
  'token-streams': {
    title: 'Token Streams',
    context: 'Continuous Vesting & Retainer Schedules',
  },
  'developer-apis': {
    title: 'Developer APIs',
    context: 'Settlement Keys & Webhook Telemetry',
  },
  'audit-ledger': {
    title: 'Audit Ledger',
    context: 'Immutable Governance & Policy Trail',
  },
};

export function TopBar({
  activeSection,
  networkMode,
  darkMode,
  onToggleDarkMode,
  onOpenMobileSidebar,
  onOpenNewPayout,
}: TopBarProps) {
  const meta = SECTION_META[activeSection];

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF]/95 dark:bg-[#0F172A]/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
      {/* Left: Mobile menu + Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B]"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap">
            Meridian Treasury
          </span>
          <span className="hidden sm:inline text-[#CBD5E1] dark:text-[#334155]" aria-hidden="true">
            /
          </span>
          <h1 className="font-semibold text-[#0F172A] dark:text-[#F8FAFC] truncate">
            {meta.title}
          </h1>
          <span className="hidden md:inline text-[#CBD5E1] dark:text-[#334155]" aria-hidden="true">
            ·
          </span>
          <span className="hidden md:inline text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
            {networkMode === 'testnet' ? `Testnet Sandbox · ${meta.context}` : meta.context}
          </span>
        </div>
      </div>

      {/* Right: Theme Toggle + Primary Action */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-3 text-xs font-medium text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-[#475569]" />}
          <span className="hidden sm:inline">{darkMode ? 'Light' : 'Dark'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenNewPayout}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white px-4 text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
        >
          <span>New Payout</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" />
        </button>
      </div>
    </header>
  );
}
