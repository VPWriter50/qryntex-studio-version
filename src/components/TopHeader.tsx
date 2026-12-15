import {
  Menu,
  Sun,
  Moon,
  ShieldCheck,
  QrCode,
  CreditCard,
  Briefcase,
  CandlestickChart,
  Shield,
  Sparkles,
} from 'lucide-react';
import { PILLARS } from '../data/superappData';
import { PillarId } from '../types/superapp';
import { PILLAR_THEMES } from '../utils/pillarTheme';

interface TopHeaderProps {
  activePillar: PillarId;
  onSelectPillar: (pillarId: PillarId) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenMobileSidebar: () => void;
  onOpenVerifiedReserve: () => void;
  onOpenQuickPay: () => void;
  reserveRatioPct: number;
}

const PILLAR_ICONS: Record<PillarId, typeof CreditCard> = {
  'pay-money': CreditCard,
  'work-ops': Briefcase,
  'markets-credit': CandlestickChart,
  'trust-intel': Shield,
  ecosystem: Sparkles,
};

export function TopHeader({
  activePillar,
  onSelectPillar,
  darkMode,
  onToggleDarkMode,
  onOpenMobileSidebar,
  onOpenVerifiedReserve,
  onOpenQuickPay,
  reserveRatioPct,
}: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF]/95 dark:bg-[#0F172A]/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Mobile Sidebar Toggle + Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F9FAFB] dark:hover:bg-[#1E293B] cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onSelectPillar('work-ops')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#7C3AED] text-white font-bold text-sm tracking-tight shadow-xs group-hover:scale-[1.03] transition-transform">
              M
            </span>
            <span className="text-[15.5px] font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              Meridian
            </span>
          </button>
        </div>

        {/* Center: Colorful 5-Pillar Top Navigation Switcher */}
        <nav
          aria-label="5-Pillar Navigation Switcher"
          className="hidden xl:flex items-center gap-1 rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#090D16]/70 p-1 overflow-x-auto"
        >
          {PILLARS.map((pillar) => {
            const isActive = activePillar === pillar.id;
            const theme = PILLAR_THEMES[pillar.id];
            const Icon = PILLAR_ICONS[pillar.id];

            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onSelectPillar(pillar.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? theme.activeTab
                    : 'text-[#4B5563] dark:text-[#94A3B8] hover:bg-[#FFFFFF] dark:hover:bg-[#1E293B] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-white' : theme.iconText}`} />
                <span>{pillar.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Verified Reserve Drawer Trigger + Quick Pay / Scan QR + Dark Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenVerifiedReserve}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#059669]/35 dark:border-emerald-500/35 bg-gradient-to-r from-[#ECFDF5] to-[#F0FDFA] dark:from-emerald-500/15 dark:to-teal-500/10 px-3 text-xs font-semibold text-[#059669] dark:text-emerald-400 hover:brightness-95 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Verified Reserve</span>
            <span className="font-mono tabular-nums text-[11px] font-bold">
              {reserveRatioPct.toFixed(1)}%
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenQuickPay}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#4F46E5] hover:brightness-110 px-3.5 text-xs font-semibold text-white transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            <QrCode className="h-4 w-4 shrink-0" />
            <span>Quick Pay</span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] text-[#4B5563] dark:text-[#CBD5E1] hover:bg-[#F9FAFB] dark:hover:bg-[#1E293B] transition-colors shrink-0 cursor-pointer"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-[#4F46E5]" />}
          </button>
        </div>
      </div>

      {/* Responsive Compact 5-Pillar Bar for < XL viewports */}
      <nav
        aria-label="5-Pillar Mobile Switcher"
        className="xl:hidden flex items-center gap-1.5 px-4 sm:px-6 pb-2.5 overflow-x-auto"
      >
        {PILLARS.map((pillar) => {
          const isActive = activePillar === pillar.id;
          const theme = PILLAR_THEMES[pillar.id];
          const Icon = PILLAR_ICONS[pillar.id];
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onSelectPillar(pillar.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? theme.activeTab
                  : 'bg-[#F3F4F6] dark:bg-[#1E293B] text-[#4B5563] dark:text-[#94A3B8]'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-white' : theme.iconText}`} />
              <span>{pillar.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
