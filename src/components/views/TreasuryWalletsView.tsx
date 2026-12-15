import { useState } from 'react';
import { Copy, Check, ArrowUpRight, Shield } from 'lucide-react';
import { VaultWallet } from '../../types/treasury';
import { formatAssetAmount, formatUsd, truncateAddress } from '../../utils/formatters';

interface TreasuryWalletsViewProps {
  wallets: VaultWallet[];
  unifiedBalance: number;
  onOpenNewPayout: () => void;
}

const ASSET_COLORS: Record<string, string> = {
  USDC: '#4F46E5',
  ETH: '#0F172A',
  EURC: '#0EA5E9',
  PYUSD: '#10B981',
  USDT: '#14B8A6',
};

export function TreasuryWalletsView({
  wallets,
  unifiedBalance,
  onOpenNewPayout,
}: TreasuryWalletsViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const assetTotals = wallets.reduce<Record<string, number>>((acc, w) => {
    w.assetBreakdown.forEach((b) => {
      acc[b.asset] = (acc[b.asset] ?? 0) + b.usdValue;
    });
    return acc;
  }, {});

  const totalAssetsUsd = Object.values(assetTotals).reduce((a, b) => a + b, 0) || 1;
  const assetEntries = Object.entries(assetTotals).sort((a, b) => b[1] - a[1]);

  const handleCopy = (id: string, address: string) => {
    navigator.clipboard?.writeText(address);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1400);
  };

  return (
    <div className="space-y-6">
      {/* Unified Asset Composition Bar */}
      <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              Aggregate Multi-Chain Custody
            </div>
            <div className="mt-1 font-mono tabular-nums text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {formatUsd(unifiedBalance)}
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenNewPayout}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] px-3.5 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#4F46E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Initiate Vault Transfer</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Stacked Allocation Bar */}
        <div className="mt-5 h-2.5 w-full rounded-full bg-[#F1F5F9] dark:bg-[#1E293B] overflow-hidden flex">
          {assetEntries.map(([asset, usdVal]) => {
            const pct = (usdVal / totalAssetsUsd) * 100;
            return (
              <div
                key={asset}
                style={{
                  width: `${pct}%`,
                  backgroundColor: ASSET_COLORS[asset] ?? '#64748B',
                }}
                title={`${asset}: ${formatUsd(usdVal)} (${pct.toFixed(1)}%)`}
                className="h-full transition-all"
              />
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          {assetEntries.map(([asset, usdVal]) => {
            const pct = ((usdVal / totalAssetsUsd) * 100).toFixed(1);
            return (
              <div key={asset} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: ASSET_COLORS[asset] ?? '#64748B' }}
                  aria-hidden="true"
                />
                <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{asset}</span>
                <span className="font-mono tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                  {formatUsd(usdVal, true)} ({pct}%)
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vaults Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {wallets.map((wallet) => (
          <section
            key={wallet.id}
            className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col justify-between space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  <span>{wallet.custodyType}</span>
                  <span aria-hidden="true">·</span>
                  <span>{wallet.rail}</span>
                  <span aria-hidden="true">·</span>
                  <span>Active {wallet.lastActivity}</span>
                </div>
                <h3 className="mt-1 text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {wallet.name}
                </h3>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  <span className="font-mono">{truncateAddress(wallet.address, 8, 6)}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(wallet.id, wallet.address)}
                    aria-label={`Copy address for ${wallet.name}`}
                    className="inline-flex h-5 w-5 items-center justify-center rounded hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
                  >
                    {copiedId === wallet.id ? (
                      <Check className="h-3 w-3 text-[#16A34A]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </div>
              </div>

              <div className="text-right">
                <div className="font-mono tabular-nums text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatUsd(wallet.balanceUsd)}
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#4F46E5] dark:text-[#A5B4FC]">
                  <Shield className="h-3 w-3" />
                  <span>{wallet.policyThreshold}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] dark:border-[#1E293B] pt-4 space-y-2">
              {wallet.assetBreakdown.map((item) => (
                <div key={item.asset} className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#334155] dark:text-[#CBD5E1]">
                    {item.asset}
                  </span>
                  <div className="flex items-center gap-4 font-mono tabular-nums">
                    <span className="text-[#64748B] dark:text-[#94A3B8]">
                      {formatAssetAmount(item.amount, item.asset)}
                    </span>
                    <span className="font-medium text-[#0F172A] dark:text-[#F8FAFC] w-24 text-right">
                      {formatUsd(item.usdValue)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
