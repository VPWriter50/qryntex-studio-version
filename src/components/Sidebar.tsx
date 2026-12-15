import {
  LayoutDashboard,
  Vault,
  Layers,
  Activity,
  Code2,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
  Globe,
  FlaskConical,
  X,
} from 'lucide-react';
import { NavSection, NetworkMode } from '../types/treasury';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  networkMode: NetworkMode;
  onChangeNetwork: (mode: NetworkMode) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  pendingMultiSigCount: number;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'treasury', label: 'Treasury & Wallets', icon: Vault },
  { id: 'batch-payouts', label: 'Batch Payouts', icon: Layers },
  { id: 'token-streams', label: 'Token Streams', icon: Activity },
  { id: 'developer-apis', label: 'Developer APIs', icon: Code2 },
  { id: 'audit-ledger', label: 'Audit Ledger', icon: ShieldCheck },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  networkMode,
  onChangeNetwork,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  pendingMultiSigCount,
}: SidebarProps) {
  const sidebarWidth = collapsed ? 'lg:w-[76px]' : 'lg:w-64';

  const content = (
    <div className="flex h-full flex-col justify-between bg-[#FFFFFF] dark:bg-[#0F172A] border-r border-[#E2E8F0] dark:border-[#1E293B] select-none">
      {/* Top Brand + Collapse Control */}
      <div>
        <div className="flex h-16 items-center justify-between px-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <div className={`flex items-center gap-2.5 overflow-hidden ${collapsed ? 'lg:justify-center lg:w-full' : ''}`}>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4F46E5] text-white font-semibold text-sm tracking-tight">
              M
            </div>
            {!collapsed && (
              <span className="text-[15px] font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap">
                Meridian
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  onCloseMobile();
                }}
                title={collapsed ? item.label : undefined}
                className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                  collapsed ? 'lg:justify-center lg:px-0' : 'justify-between'
                } ${
                  isActive
                    ? 'bg-[#EEF2FF] text-[#4F46E5] dark:bg-[#4F46E5]/15 dark:text-[#A5B4FC]'
                    : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1E293B]/70 dark:hover:text-[#F8FAFC]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 ${
                      isActive
                        ? 'text-[#4F46E5] dark:text-[#818CF8]'
                        : 'text-[#64748B] group-hover:text-[#0F172A] dark:text-[#94A3B8] dark:group-hover:text-[#F8FAFC]'
                    }`}
                  />
                  {!collapsed && (
                    <span className="truncate whitespace-nowrap">{item.label}</span>
                  )}
                </span>
                {!collapsed && item.id === 'overview' && pendingMultiSigCount > 0 && (
                  <span className="font-mono tabular-nums text-[11px] font-medium text-[#4F46E5] dark:text-[#A5B4FC]">
                    {pendingMultiSigCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Prominent Mainnet / Testnet Network Switcher */}
      <div className="p-3 border-t border-[#E2E8F0] dark:border-[#1E293B]">
        {collapsed ? (
          <button
            type="button"
            onClick={() => onChangeNetwork(networkMode === 'mainnet' ? 'testnet' : 'mainnet')}
            title={`Environment: ${networkMode === 'mainnet' ? 'Mainnet' : 'Testnet'} (Click to switch)`}
            className={`mx-auto flex h-10 w-10 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              networkMode === 'mainnet'
                ? 'border-[#E2E8F0] bg-[#F8FAFC] text-[#4F46E5] hover:bg-[#EEF2FF] dark:border-[#1E293B] dark:bg-[#1E293B]/60 dark:text-[#818CF8]'
                : 'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400'
            }`}
          >
            {networkMode === 'mainnet' ? <Globe className="h-4 w-4" /> : <FlaskConical className="h-4 w-4" />}
          </button>
        ) : (
          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#090D16]/70 p-2.5 space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                Settlement Network
              </span>
              <span
                className={`text-[11px] font-mono font-medium ${
                  networkMode === 'mainnet'
                    ? 'text-[#16A34A] dark:text-emerald-400'
                    : 'text-[#D97706] dark:text-amber-400'
                }`}
              >
                {networkMode === 'mainnet' ? 'Production' : 'Sandbox'}
              </span>
            </div>

            <div
              role="group"
              aria-label="Network environment switcher"
              className="grid grid-cols-2 gap-1 rounded-lg bg-[#E2E8F0]/70 dark:bg-[#1E293B] p-1"
            >
              <button
                type="button"
                onClick={() => onChangeNetwork('mainnet')}
                className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  networkMode === 'mainnet'
                    ? 'bg-[#FFFFFF] text-[#0F172A] shadow-xs dark:bg-[#4F46E5] dark:text-white'
                    : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                <Globe className="h-3.5 w-3.5 shrink-0" />
                <span>Mainnet</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeNetwork('testnet')}
                className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  networkMode === 'testnet'
                    ? 'bg-[#FFFFFF] text-amber-700 shadow-xs dark:bg-amber-500/20 dark:text-amber-300'
                    : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                <span>Testnet</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Rail */}
      <aside className={`hidden lg:block shrink-0 transition-all duration-200 ${sidebarWidth}`}>
        <div className={`fixed inset-y-0 left-0 z-30 transition-all duration-200 ${sidebarWidth}`}>
          {content}
        </div>
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[85vw] h-full">{content}</aside>
        </div>
      )}
    </>
  );
}
