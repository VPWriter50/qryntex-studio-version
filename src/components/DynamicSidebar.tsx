import {
  QrCode,
  Store,
  Globe2,
  Wallet,
  Repeat,
  Split,
  Users,
  Scale,
  FileSpreadsheet,
  Truck,
  Landmark,
  ArrowLeftRight,
  FlaskConical,
  CopyCheck,
  TrendingUp,
  BadgePercent,
  ShieldAlert,
  ShieldCheck,
  Award,
  CircleDollarSign,
  PanelLeftClose,
  PanelLeftOpen,
  Globe,
  X,
} from 'lucide-react';
import { PILLARS } from '../data/superappData';
import { NetworkMode } from '../types/treasury';
import { ModuleId, PillarId } from '../types/superapp';
import { PILLAR_THEMES } from '../utils/pillarTheme';

interface DynamicSidebarProps {
  activePillar: PillarId;
  activeModule: ModuleId;
  onSelectModule: (moduleId: ModuleId) => void;
  networkMode: NetworkMode;
  onChangeNetwork: (mode: NetworkMode) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const MODULE_ICONS: Record<ModuleId, typeof QrCode> = {
  'qr-p2p-pay': QrCode,
  'merchant-checkout': Store,
  'global-remittance': Globe2,
  'multi-currency-wallets': Wallet,
  'programmable-subscriptions': Repeat,
  'split-bills': Split,
  'smb-treasury': Landmark,
  'global-payroll': Users,
  'freelance-escrow': Scale,
  'invoice-financing': FileSpreadsheet,
  'supply-chain-tracker': Truck,
  'spot-dex': ArrowLeftRight,
  'paper-trading-sandbox': FlaskConical,
  'copy-trading-vaults': CopyCheck,
  'risk-yield-vaults': TrendingUp,
  'p2p-credit-lending': BadgePercent,
  'proof-of-reserve': ShieldCheck,
  'token-rating-hub': ShieldAlert,
  'loyalty-cashback': Award,
  'savings-circles': CircleDollarSign,
};

const MODULE_ICON_STYLES: Record<ModuleId, { bg: string; text: string }> = {
  'qr-p2p-pay': { bg: 'bg-blue-100/90 dark:bg-blue-500/20', text: 'text-blue-600 dark:text-blue-400' },
  'merchant-checkout': { bg: 'bg-cyan-100/90 dark:bg-cyan-500/20', text: 'text-cyan-600 dark:text-cyan-400' },
  'global-remittance': { bg: 'bg-emerald-100/90 dark:bg-emerald-500/20', text: 'text-emerald-600 dark:text-emerald-400' },
  'multi-currency-wallets': { bg: 'bg-indigo-100/90 dark:bg-indigo-500/20', text: 'text-indigo-600 dark:text-indigo-400' },
  'programmable-subscriptions': { bg: 'bg-violet-100/90 dark:bg-violet-500/20', text: 'text-violet-600 dark:text-violet-400' },
  'split-bills': { bg: 'bg-amber-100/90 dark:bg-amber-500/20', text: 'text-amber-600 dark:text-amber-400' },
  'smb-treasury': { bg: 'bg-indigo-100/90 dark:bg-indigo-500/20', text: 'text-indigo-600 dark:text-indigo-400' },
  'global-payroll': { bg: 'bg-blue-100/90 dark:bg-blue-500/20', text: 'text-blue-600 dark:text-blue-400' },
  'freelance-escrow': { bg: 'bg-teal-100/90 dark:bg-teal-500/20', text: 'text-teal-600 dark:text-teal-400' },
  'invoice-financing': { bg: 'bg-emerald-100/90 dark:bg-emerald-500/20', text: 'text-emerald-600 dark:text-emerald-400' },
  'supply-chain-tracker': { bg: 'bg-orange-100/90 dark:bg-orange-500/20', text: 'text-orange-600 dark:text-orange-400' },
  'spot-dex': { bg: 'bg-blue-100/90 dark:bg-blue-500/20', text: 'text-blue-600 dark:text-blue-400' },
  'paper-trading-sandbox': { bg: 'bg-violet-100/90 dark:bg-violet-500/20', text: 'text-violet-600 dark:text-violet-400' },
  'copy-trading-vaults': { bg: 'bg-fuchsia-100/90 dark:bg-fuchsia-500/20', text: 'text-fuchsia-600 dark:text-fuchsia-400' },
  'risk-yield-vaults': { bg: 'bg-emerald-100/90 dark:bg-emerald-500/20', text: 'text-emerald-600 dark:text-emerald-400' },
  'p2p-credit-lending': { bg: 'bg-cyan-100/90 dark:bg-cyan-500/20', text: 'text-cyan-600 dark:text-cyan-400' },
  'proof-of-reserve': { bg: 'bg-emerald-100/90 dark:bg-emerald-500/20', text: 'text-emerald-600 dark:text-emerald-400' },
  'token-rating-hub': { bg: 'bg-teal-100/90 dark:bg-teal-500/20', text: 'text-teal-600 dark:text-teal-400' },
  'loyalty-cashback': { bg: 'bg-amber-100/90 dark:bg-amber-500/20', text: 'text-amber-600 dark:text-amber-400' },
  'savings-circles': { bg: 'bg-rose-100/90 dark:bg-rose-500/20', text: 'text-rose-600 dark:text-rose-400' },
};

export function DynamicSidebar({
  activePillar,
  activeModule,
  onSelectModule,
  networkMode,
  onChangeNetwork,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: DynamicSidebarProps) {
  const pillar = PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0];
  const pillarTheme = PILLAR_THEMES[pillar.id];
  const widthClass = collapsed ? 'lg:w-[78px]' : 'lg:w-68';

  const sidebarBody = (
    <div className="flex h-full flex-col justify-between bg-[#FFFFFF] dark:bg-[#0F172A] border-r border-[#E5E7EB] dark:border-[#1E293B] select-none">
      <div>
        {/* Pillar Color Header */}
        <div className={`flex h-16 items-center justify-between px-4 border-b border-[#E5E7EB] dark:border-[#1E293B] ${pillarTheme.softSurface}`}>
          {!collapsed && (
            <div className="min-w-0">
              <div className={`text-[11px] font-mono font-semibold ${pillarTheme.iconText}`}>
                Pillar 0{pillar.number} · {pillar.modules.length} Modules
              </div>
              <div className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                {pillar.label}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`hidden lg:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#6B7280] hover:text-[#0F172A] hover:bg-[#FFFFFF]/80 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#1E293B] cursor-pointer ${
              collapsed ? 'mx-auto' : ''
            }`}
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-md text-[#6B7280]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Dynamic Module List with Colored Icon Badges */}
        <nav className="p-3 space-y-1.5" aria-label="Pillar Modules">
          {pillar.modules.map((mod) => {
            const Icon = MODULE_ICONS[mod.id];
            const iconStyle = MODULE_ICON_STYLES[mod.id];
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  onSelectModule(mod.id);
                  onCloseMobile();
                }}
                title={collapsed ? mod.label : undefined}
                className={`group flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                  collapsed ? 'lg:justify-center lg:px-0' : 'justify-between'
                } ${
                  isActive
                    ? mod.isSandbox
                      ? 'bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white shadow-xs'
                      : `bg-gradient-to-r ${pillarTheme.gradientBg} text-white shadow-xs`
                    : 'text-[#374151] hover:bg-[#F3F4F6] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]/70'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isActive ? 'bg-white/20 text-white' : `${iconStyle.bg} ${iconStyle.text}`
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  {!collapsed && (
                    <span className="truncate whitespace-nowrap font-semibold">
                      {mod.label}
                    </span>
                  )}
                </span>

                {!collapsed && mod.isSandbox && (
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold shrink-0 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#7C3AED]/12 text-[#7C3AED] dark:bg-[#7C3AED]/25 dark:text-[#C4B5FD]'
                    }`}
                  >
                    Sim
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Mainnet / Sandbox Switcher */}
      <div className="p-3 border-t border-[#E5E7EB] dark:border-[#1E293B]">
        {collapsed ? (
          <button
            type="button"
            onClick={() => onChangeNetwork(networkMode === 'mainnet' ? 'testnet' : 'mainnet')}
            title={`Network: ${networkMode === 'mainnet' ? 'Mainnet' : 'Sandbox'}`}
            className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
              networkMode === 'mainnet'
                ? 'border-emerald-200 bg-emerald-50 text-[#059669] dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400'
                : 'border-[#7C3AED]/35 bg-[#F5F3FF] text-[#7C3AED] dark:border-[#7C3AED]/40 dark:bg-[#7C3AED]/15 dark:text-[#C4B5FD]'
            }`}
          >
            {networkMode === 'mainnet' ? <Globe className="h-4 w-4" /> : <FlaskConical className="h-4 w-4" />}
          </button>
        ) : (
          <div className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#090D16]/70 p-2.5 space-y-2">
            <div className="flex items-center justify-between px-1 text-[11px]">
              <span className="font-medium text-[#6B7280] dark:text-[#94A3B8]">
                Execution Network
              </span>
              <span
                className={`font-mono font-semibold ${
                  networkMode === 'mainnet'
                    ? 'text-[#059669] dark:text-emerald-400'
                    : 'text-[#7C3AED] dark:text-[#C4B5FD]'
                }`}
              >
                {networkMode === 'mainnet' ? 'Mainnet' : 'Sandbox'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#E5E7EB]/70 dark:bg-[#1E293B] p-1">
              <button
                type="button"
                onClick={() => onChangeNetwork('mainnet')}
                className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  networkMode === 'mainnet'
                    ? 'bg-gradient-to-r from-[#059669] to-[#0D9488] text-white shadow-xs'
                    : 'text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8]'
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Mainnet</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeNetwork('testnet')}
                className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  networkMode === 'testnet'
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white shadow-xs'
                    : 'text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8]'
                }`}
              >
                <FlaskConical className="h-3.5 w-3.5" />
                <span>Sandbox</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className={`hidden lg:block shrink-0 transition-all duration-200 ${widthClass}`}>
        <div className={`fixed top-16 bottom-0 left-0 z-20 transition-all duration-200 ${widthClass}`}>
          {sidebarBody}
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-68 max-w-[85vw] h-full">{sidebarBody}</aside>
        </div>
      )}
    </>
  );
}
