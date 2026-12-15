import { useState, useEffect } from 'react';
import { Play, Pause, Plus, X } from 'lucide-react';
import { AssetSymbol, NetworkMode, SettlementRail, TokenStream } from '../../types/treasury';
import { RAIL_CONFIGS } from '../../data/mockInfrastructure';
import { formatUsd, truncateAddress } from '../../utils/formatters';

interface TokenStreamsViewProps {
  networkMode: NetworkMode;
  streams: TokenStream[];
  onToggleStreamStatus: (id: string) => void;
  onCreateStream: (stream: TokenStream) => void;
}

export function TokenStreamsView({
  networkMode,
  streams,
  onToggleStreamStatus,
  onCreateStream,
}: TokenStreamsViewProps) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const availableRails = RAIL_CONFIGS.filter((r) => r.networkMode === networkMode);
  const [recipientName, setRecipientName] = useState('');
  const [recipientRole, setRecipientRole] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [rail, setRail] = useState<SettlementRail>(availableRails[0]?.rail ?? 'Base');
  const [asset, setAsset] = useState<AssetSymbol>('USDC');
  const [monthlyRate, setMonthlyRate] = useState('12000');

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const totalRunRateMonthly = streams
    .filter((s) => s.status === 'Active')
    .reduce((acc, s) => acc + s.rateMonthly, 0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const monthly = Math.max(100, parseFloat(monthlyRate) || 0);
    if (!recipientName.trim() || !walletAddress.trim()) return;
    const annualTotal = monthly * 12;
    const newStream: TokenStream = {
      id: `${networkMode === 'mainnet' ? 'STR' : 'TSTR'}-${Math.floor(105 + Math.random() * 800)}`,
      recipientName: recipientName.trim(),
      recipientRole: recipientRole.trim() || 'Continuous Retainer',
      walletAddress: walletAddress.trim(),
      rail,
      asset,
      totalAllocated: annualTotal,
      streamedBase: 0,
      ratePerSecond: monthly / (30 * 24 * 3600),
      rateMonthly: monthly,
      startDate: '2026-12-14',
      endDate: '2027-12-14',
      status: 'Active',
    };
    onCreateStream(newStream);
    setRecipientName('');
    setRecipientRole('');
    setWalletAddress('');
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6">
        <div className="flex flex-wrap items-center gap-8">
          <div>
            <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              Active Monthly Stream Run-Rate
            </div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {formatUsd(totalRunRateMonthly)} <span className="text-xs font-sans font-normal text-[#64748B]">/ month</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              Live Contracts
            </div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
              {streams.filter((s) => s.status === 'Active').length}{' '}
              <span className="text-xs font-sans font-normal text-[#64748B]">
                of {streams.length} total
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] px-4 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Create Token Stream</span>
        </button>
      </div>

      {/* Streams Table */}
      <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A]/60 text-[11.5px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                <th className="py-3 pl-6 pr-3">Recipient &amp; Address</th>
                <th className="py-3 px-3">Rail &amp; Schedule</th>
                <th className="py-3 px-3 text-right">Monthly Rate</th>
                <th className="py-3 px-3 text-right">Live Streamed</th>
                <th className="py-3 px-3">Progress</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 pl-3 pr-6 text-right">Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-[13px]">
              {streams.map((stream) => {
                const accrued =
                  stream.status === 'Active'
                    ? stream.streamedBase + stream.ratePerSecond * elapsedSeconds
                    : stream.streamedBase;
                const pct = Math.min(100, (accrued / stream.totalAllocated) * 100);

                return (
                  <tr key={stream.id}>
                    <td className="py-4 pl-6 pr-3">
                      <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        {stream.recipientName}
                      </div>
                      <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {stream.recipientRole} ·{' '}
                        <span className="font-mono">{truncateAddress(stream.walletAddress)}</span>
                      </div>
                    </td>
                    <td className="py-4 px-3">
                      <div className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                        {stream.rail} · {stream.asset}
                      </div>
                      <div className="font-mono text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
                        {stream.startDate} → {stream.endDate}
                      </div>
                    </td>
                    <td className="py-4 px-3 text-right font-mono tabular-nums font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {formatUsd(stream.rateMonthly)}
                    </td>
                    <td className="py-4 px-3 text-right">
                      <div className="font-mono tabular-nums font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                        {formatUsd(accrued)}
                      </div>
                      <div className="font-mono tabular-nums text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                        of {formatUsd(stream.totalAllocated)}
                      </div>
                    </td>
                    <td className="py-4 px-3 w-36">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 rounded-full bg-[#F1F5F9] dark:bg-[#1E293B] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#4F46E5]"
                            style={{ width: `${pct.toFixed(1)}%` }}
                          />
                        </div>
                        <span className="font-mono tabular-nums text-[11px] text-[#64748B] dark:text-[#94A3B8] w-9 text-right">
                          {pct.toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-3">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium ${
                          stream.status === 'Active'
                            ? 'border-emerald-200 dark:border-emerald-500/25 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                            : 'border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {stream.status}
                      </span>
                    </td>
                    <td className="py-4 pl-3 pr-6 text-right">
                      <button
                        type="button"
                        onClick={() => onToggleStreamStatus(stream.id)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E8F0] dark:border-[#1E293B] px-2.5 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] cursor-pointer"
                      >
                        {stream.status === 'Active' ? (
                          <>
                            <Pause className="h-3 w-3" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" />
                            <span>Resume</span>
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create Stream Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowCreateModal(false)}
        >
          <form
            onSubmit={handleCreate}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Create Programmable Token Stream
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                  Recipient Name
                </label>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Trail of Bits Security"
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] px-3 text-sm text-[#0F172A] dark:text-[#F8FAFC]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                  Role / Engagement
                </label>
                <input
                  type="text"
                  value={recipientRole}
                  onChange={(e) => setRecipientRole(e.target.value)}
                  placeholder="e.g. Protocol Security Retainer"
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] px-3 text-sm text-[#0F172A] dark:text-[#F8FAFC]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                  Destination Wallet
                </label>
                <input
                  type="text"
                  required
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  placeholder="0x..."
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] px-3 font-mono text-xs text-[#0F172A] dark:text-[#F8FAFC]"
                />
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Rail
                  </label>
                  <select
                    value={rail}
                    onChange={(e) => setRail(e.target.value as SettlementRail)}
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] px-2 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    {availableRails.map((r) => (
                      <option key={r.rail} value={r.rail}>
                        {r.rail}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Asset
                  </label>
                  <select
                    value={asset}
                    onChange={(e) => setAsset(e.target.value as AssetSymbol)}
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] px-2 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    <option value="USDC">USDC</option>
                    <option value="EURC">EURC</option>
                    <option value="PYUSD">PYUSD</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                    Monthly USD
                  </label>
                  <input
                    type="number"
                    min="100"
                    value={monthlyRate}
                    onChange={(e) => setMonthlyRate(e.target.value)}
                    className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] px-2 font-mono tabular-nums text-xs text-[#0F172A] dark:text-[#F8FAFC]"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] px-4 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] px-4 text-xs font-semibold text-white cursor-pointer"
              >
                Deploy Stream Contract
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
