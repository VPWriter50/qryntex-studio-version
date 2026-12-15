import { useState, useMemo } from 'react';
import { Plus, Trash2, Send, CheckCircle2 } from 'lucide-react';
import {
  AssetSymbol,
  BatchRecipient,
  BatchRun,
  NetworkMode,
  SettlementRail,
} from '../../types/treasury';
import { RAIL_CONFIGS } from '../../data/mockInfrastructure';
import { formatUsd, truncateAddress } from '../../utils/formatters';

interface BatchPayoutsViewProps {
  networkMode: NetworkMode;
  batchHistory: BatchRun[];
  onExecuteBatch: (batch: BatchRun) => void;
}

const INITIAL_DRAFT: BatchRecipient[] = [
  {
    id: 'R-1',
    vendorName: 'Cloudflare Enterprise',
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    asset: 'USDC',
    rail: 'Base',
    amountUsd: 24500,
    department: 'Infrastructure',
  },
  {
    id: 'R-2',
    vendorName: 'Chainlink Labs',
    walletAddress: '0x28C6c06298d514Db089934071355E5743bf21d60',
    asset: 'USDC',
    rail: 'Base',
    amountUsd: 18750,
    department: 'Oracles & Data',
  },
  {
    id: 'R-3',
    vendorName: 'AWS EMEA Settlement',
    walletAddress: '0xDFd5293D8e347dFe59E90eFd55b2956a1343963d',
    asset: 'USDC',
    rail: 'Base',
    amountUsd: 31200,
    department: 'Cloud Compute',
  },
];

export function BatchPayoutsView({
  networkMode,
  batchHistory,
  onExecuteBatch,
}: BatchPayoutsViewProps) {
  const availableRails = useMemo(
    () => RAIL_CONFIGS.filter((r) => r.networkMode === networkMode),
    [networkMode]
  );

  const [batchName, setBatchName] = useState('Mid-Month Vendor & Ops Disbursement');
  const [rail, setRail] = useState<SettlementRail>(availableRails[0]?.rail ?? 'Base');
  const [asset, setAsset] = useState<AssetSymbol>('USDC');
  const [recipients, setRecipients] = useState<BatchRecipient[]>(INITIAL_DRAFT);

  const [newVendor, setNewVendor] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newDept, setNewDept] = useState('Engineering');
  const [executedBanner, setExecutedBanner] = useState<string | null>(null);

  const effectiveRail = availableRails.find((r) => r.rail === rail) ?? availableRails[0];
  const totalUsd = recipients.reduce((sum, r) => sum + r.amountUsd, 0);
  const feeUsd = Number(
    (
      (effectiveRail?.baseFeeUsd ?? 0.04) * 1.4 +
      totalUsd * ((effectiveRail?.bpsFee ?? 1.5) / 10000)
    ).toFixed(2)
  );
  const individualFeesSaved = Number(
    (Math.max(0, recipients.length - 1) * (effectiveRail?.baseFeeUsd ?? 0.04)).toFixed(2)
  );

  const handleAddRecipient = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(newAmount);
    if (!newVendor.trim() || !newAddress.trim() || !(amt > 0)) return;
    setRecipients((prev) => [
      ...prev,
      {
        id: `R-${Date.now()}`,
        vendorName: newVendor.trim(),
        walletAddress: newAddress.trim(),
        asset,
        rail: effectiveRail.rail,
        amountUsd: amt,
        department: newDept.trim() || 'Operations',
      },
    ]);
    setNewVendor('');
    setNewAddress('');
    setNewAmount('');
  };

  const handleRunBatch = () => {
    if (recipients.length === 0 || totalUsd <= 0) return;
    const now = new Date();
    const batch: BatchRun = {
      id: `${networkMode === 'mainnet' ? 'BAT' : 'TBAT'}-${Math.floor(210 + Math.random() * 80)}`,
      name: batchName.trim() || 'Institutional Batch Disbursement',
      recipientsCount: recipients.length,
      totalUsd,
      asset,
      rail: effectiveRail.rail,
      feeUsd,
      executedAt: `${now.toISOString().slice(0, 10)} ${now.toISOString().slice(11, 19)} UTC`,
      status: 'Settled',
    };
    onExecuteBatch(batch);
    setExecutedBanner(`Batch ${batch.id} settled across ${batch.recipientsCount} recipients (${formatUsd(batch.totalUsd)})`);
    setTimeout(() => setExecutedBanner(null), 4000);
  };

  return (
    <div className="space-y-6">
      {executedBanner && (
        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-800 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{executedBanner}</span>
        </div>
      )}

      {/* Batch Builder */}
      <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <div className="flex-1 max-w-md space-y-1">
            <label htmlFor="batch-name" className="block text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              Batch Schedule Name
            </label>
            <input
              id="batch-name"
              type="text"
              value={batchName}
              onChange={(e) => setBatchName(e.target.value)}
              className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] px-3 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor="batch-rail" className="block text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8] mb-1">
                Settlement Rail
              </label>
              <select
                id="batch-rail"
                value={effectiveRail.rail}
                onChange={(e) => setRail(e.target.value as SettlementRail)}
                className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] px-3 text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]"
              >
                {availableRails.map((r) => (
                  <option key={r.rail} value={r.rail}>
                    {r.rail}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="batch-asset" className="block text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8] mb-1">
                Asset
              </label>
              <select
                id="batch-asset"
                value={asset}
                onChange={(e) => setAsset(e.target.value as AssetSymbol)}
                className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] px-3 text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]"
              >
                <option value="USDC">USDC</option>
                <option value="EURC">EURC</option>
                <option value="PYUSD">PYUSD</option>
                <option value="USDT">USDT</option>
              </select>
            </div>
            <button
              type="button"
              onClick={handleRunBatch}
              disabled={recipients.length === 0}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-45 px-4 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Execute Batch ({recipients.length})</span>
            </button>
          </div>
        </div>

        {/* Recipients Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] text-[11.5px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                <th className="py-2.5 pr-3">Recipient</th>
                <th className="py-2.5 px-3">Wallet Address</th>
                <th className="py-2.5 px-3">Cost Center</th>
                <th className="py-2.5 px-3 text-right">Amount ({asset})</th>
                <th className="py-2.5 pl-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-[13px]">
              {recipients.map((rec) => (
                <tr key={rec.id}>
                  <td className="py-3 pr-3 font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    {rec.vendorName}
                  </td>
                  <td className="py-3 px-3 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {truncateAddress(rec.walletAddress, 8, 6)}
                  </td>
                  <td className="py-3 px-3 text-xs text-[#475569] dark:text-[#CBD5E1]">
                    {rec.department}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    <input
                      type="number"
                      min="1"
                      step="any"
                      aria-label={`Amount for ${rec.vendorName}`}
                      value={rec.amountUsd}
                      onChange={(e) => {
                        const val = Math.max(0, parseFloat(e.target.value) || 0);
                        setRecipients((prev) =>
                          prev.map((item) =>
                            item.id === rec.id ? { ...item, amountUsd: val } : item
                          )
                        );
                      }}
                      className="w-32 h-8 rounded-md border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] px-2 text-right font-mono tabular-nums text-xs text-[#0F172A] dark:text-[#F8FAFC]"
                    />
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        setRecipients((prev) => prev.filter((item) => item.id !== rec.id))
                      }
                      aria-label={`Remove ${rec.vendorName}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#94A3B8] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Recipient Inline Row */}
        <form
          onSubmit={handleAddRecipient}
          className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2 border-t border-dashed border-[#E2E8F0] dark:border-[#1E293B]"
        >
          <input
            type="text"
            placeholder="Vendor or contractor name"
            value={newVendor}
            onChange={(e) => setNewVendor(e.target.value)}
            className="sm:col-span-3 h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] px-3 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
          />
          <input
            type="text"
            placeholder="Wallet address (0x...)"
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
            className="sm:col-span-4 h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] px-3 font-mono text-xs text-[#0F172A] dark:text-[#F8FAFC]"
          />
          <input
            type="text"
            placeholder="Cost center"
            value={newDept}
            onChange={(e) => setNewDept(e.target.value)}
            className="sm:col-span-2 h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] px-3 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
          />
          <input
            type="number"
            min="1"
            step="any"
            placeholder="Amount USD"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
            className="sm:col-span-2 h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] px-3 font-mono tabular-nums text-xs text-[#0F172A] dark:text-[#F8FAFC]"
          />
          <button
            type="submit"
            className="sm:col-span-1 inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#4F46E5] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
        </form>

        {/* Batch Summary Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-[#F8FAFC] dark:bg-[#090D16] border border-[#E2E8F0] dark:border-[#1E293B] px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-4 text-[#64748B] dark:text-[#94A3B8]">
            <span>
              Settlement ETA:{' '}
              <strong className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                {effectiveRail.settlementTime}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Multicall Gas Saved:{' '}
              <strong className="font-mono tabular-nums text-[#16A34A] dark:text-emerald-400">
                {formatUsd(individualFeesSaved)}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono tabular-nums">
            <span className="text-[#64748B] dark:text-[#94A3B8]">
              Batch Fee: <strong className="text-[#0F172A] dark:text-[#F8FAFC]">{formatUsd(feeUsd)}</strong>
            </span>
            <span className="text-sm font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
              Total: {formatUsd(totalUsd + feeUsd)}
            </span>
          </div>
        </div>
      </section>

      {/* Historical Batch Runs */}
      <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <h2 className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Executed Batch Runs
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A]/60 text-[11.5px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                <th className="py-3 pl-6 pr-3">Batch ID &amp; Title</th>
                <th className="py-3 px-3">Rail &amp; Asset</th>
                <th className="py-3 px-3 text-right">Recipients</th>
                <th className="py-3 px-3 text-right">Total Disbursed</th>
                <th className="py-3 px-3 text-right">Batch Fee</th>
                <th className="py-3 pl-3 pr-6 text-right">Executed At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-[13px]">
              {batchHistory.map((batch) => (
                <tr key={batch.id}>
                  <td className="py-3.5 pl-6 pr-3">
                    <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {batch.name}
                    </div>
                    <div className="font-mono text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
                      {batch.id}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-xs">
                    {batch.rail} · <span className="font-mono">{batch.asset}</span>
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                    {batch.recipientsCount}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {formatUsd(batch.totalUsd)}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono tabular-nums text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {formatUsd(batch.feeUsd)}
                  </td>
                  <td className="py-3.5 pl-3 pr-6 text-right font-mono tabular-nums text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {batch.executedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
