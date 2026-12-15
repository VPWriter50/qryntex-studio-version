import { useState, useMemo } from 'react';
import {
  Search,
  Copy,
  Check,
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  X,
} from 'lucide-react';
import { AssetSymbol, TransactionRecord, TransactionStatus } from '../types/treasury';
import {
  downloadCsv,
  formatAssetAmount,
  formatUsd,
  truncateAddress,
} from '../utils/formatters';

interface TransactionLedgerProps {
  transactions: TransactionRecord[];
}

export function TransactionLedger({ transactions }: TransactionLedgerProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | TransactionStatus>('All');
  const [assetFilter, setAssetFilter] = useState<'All' | AssetSymbol>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTx, setSelectedTx] = useState<TransactionRecord | null>(null);

  const filteredTransactions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((tx) => {
      if (statusFilter !== 'All' && tx.status !== statusFilter) return false;
      if (assetFilter !== 'All' && tx.asset !== assetFilter) return false;
      if (!q) return true;
      return (
        tx.vendorName.toLowerCase().includes(q) ||
        tx.walletAddress.toLowerCase().includes(q) ||
        tx.id.toLowerCase().includes(q) ||
        tx.memo.toLowerCase().includes(q) ||
        tx.rail.toLowerCase().includes(q)
      );
    });
  }, [transactions, search, statusFilter, assetFilter]);

  const handleCopy = (e: React.MouseEvent, id: string, value: string) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1400);
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Timestamp',
      'Counterparty',
      'Wallet Address',
      'Direction',
      'Rail',
      'Asset',
      'Asset Amount',
      'USD Value',
      'Fee USD',
      'Status',
      'Memo',
      'Tx Hash',
    ];
    const rows = filteredTransactions.map((tx) => [
      tx.id,
      tx.timestamp,
      tx.vendorName,
      tx.walletAddress,
      tx.direction,
      tx.rail,
      tx.asset,
      String(tx.assetAmount),
      String(tx.amountUsd),
      String(tx.feeUsd),
      tx.status,
      tx.memo,
      tx.txHash,
    ]);
    downloadCsv('meridian-transaction-ledger.csv', [headers, ...rows]);
  };

  const renderStatusPill = (status: TransactionStatus) => {
    if (status === 'Settled') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-0.5 text-[11.5px] font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
          <CheckCircle2 className="h-3 w-3 shrink-0" />
          <span>Settled</span>
        </span>
      );
    }
    if (status === 'Pending') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 px-2.5 py-0.5 text-[11.5px] font-medium text-amber-700 dark:text-amber-400 whitespace-nowrap">
          <Clock className="h-3 w-3 shrink-0" />
          <span>Pending</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 dark:border-red-500/25 bg-red-50 dark:bg-red-500/10 px-2.5 py-0.5 text-[11.5px] font-medium text-red-700 dark:text-red-400 whitespace-nowrap">
        <AlertCircle className="h-3 w-3 shrink-0" />
        <span>Failed</span>
      </span>
    );
  };

  return (
    <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 sm:px-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div>
          <h2 className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Transaction Ledger
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
            Showing{' '}
            <span className="font-mono tabular-nums font-medium text-[#0F172A] dark:text-[#E2E8F0]">
              {filteredTransactions.length}
            </span>{' '}
            of{' '}
            <span className="font-mono tabular-nums">{transactions.length}</span> settlements · Click any row to inspect proof
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-initial sm:w-60">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#94A3B8]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter vendor, 0x, or memo..."
              aria-label="Filter transactions"
              className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] pl-8 pr-3 text-xs text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          {/* Status Segmented Filter */}
          <div className="inline-flex rounded-lg bg-[#F1F5F9] dark:bg-[#1E293B] p-1">
            {(['All', 'Settled', 'Pending', 'Failed'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Asset Dropdown */}
          <select
            aria-label="Filter by asset"
            value={assetFilter}
            onChange={(e) => setAssetFilter(e.target.value as 'All' | AssetSymbol)}
            className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] px-2.5 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          >
            <option value="All">All Assets</option>
            <option value="USDC">USDC</option>
            <option value="USDT">USDT</option>
            <option value="EURC">EURC</option>
            <option value="PYUSD">PYUSD</option>
            <option value="ETH">ETH</option>
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] px-3 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A]/60 text-[11.5px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
              <th className="py-3 pl-6 pr-3 whitespace-nowrap">Counterparty &amp; Address</th>
              <th className="py-3 px-3 whitespace-nowrap">Reference / Memo</th>
              <th className="py-3 px-3 whitespace-nowrap">Rail &amp; Asset</th>
              <th className="py-3 px-3 text-right whitespace-nowrap">Amount (USD)</th>
              <th className="py-3 px-3 text-right whitespace-nowrap">Fee</th>
              <th className="py-3 px-3 whitespace-nowrap">Status</th>
              <th className="py-3 pl-3 pr-6 text-right whitespace-nowrap">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-[13px]">
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center">
                  <p className="text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    No matching settlements found
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                    Adjust your search query or clear active status/asset filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setStatusFilter('All');
                      setAssetFilter('All');
                    }}
                    className="mt-3 inline-flex h-8 items-center rounded-md border border-[#E2E8F0] dark:border-[#1E293B] px-3 text-xs font-medium text-[#2563EB] dark:text-[#A5B4FC] hover:bg-[#EEF2FF] dark:hover:bg-[#2563EB]/10 cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </td>
              </tr>
            ) : (
              filteredTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  onClick={() => setSelectedTx(tx)}
                  className="hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]/45 transition-colors cursor-pointer"
                >
                  <td className="py-3.5 pl-6 pr-3">
                    <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {tx.vendorName}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <span className="font-mono">{truncateAddress(tx.walletAddress, 6, 4)}</span>
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, tx.id, tx.walletAddress)}
                        aria-label={`Copy address for ${tx.vendorName}`}
                        title="Copy full address"
                        className="inline-flex h-5 w-5 items-center justify-center rounded hover:bg-[#E2E8F0] dark:hover:bg-[#334155] text-[#64748B] dark:text-[#94A3B8] cursor-pointer"
                      >
                        {copiedId === tx.id ? (
                          <Check className="h-3 w-3 text-[#16A34A]" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  </td>

                  <td className="py-3.5 px-3 max-w-[240px]">
                    <div className="truncate font-medium text-[#334155] dark:text-[#E2E8F0]">
                      {tx.memo}
                    </div>
                    <div className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] font-mono mt-0.5">
                      {tx.id} · {tx.vendorCategory}
                    </div>
                  </td>

                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <div className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {tx.rail}
                    </div>
                    <div
                      className={`font-mono text-xs font-semibold ${
                        tx.asset === 'USDC'
                          ? 'text-[#2563EB] dark:text-blue-400'
                          : tx.asset === 'EURC'
                          ? 'text-[#0891B2] dark:text-cyan-400'
                          : tx.asset === 'ETH'
                          ? 'text-[#7C3AED] dark:text-violet-400'
                          : 'text-[#059669] dark:text-emerald-400'
                      }`}
                    >
                      {formatAssetAmount(tx.assetAmount, tx.asset)}
                    </div>
                  </td>

                  <td className="py-3.5 px-3 text-right whitespace-nowrap">
                    <span
                      className={`font-mono tabular-nums font-semibold ${
                        tx.direction === 'inbound'
                          ? 'text-[#16A34A] dark:text-emerald-400'
                          : 'text-[#0F172A] dark:text-[#F8FAFC]'
                      }`}
                    >
                      {tx.direction === 'inbound' ? '+' : '-'}
                      {formatUsd(tx.amountUsd)}
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-right whitespace-nowrap font-mono tabular-nums text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {formatUsd(tx.feeUsd)}
                  </td>

                  <td className="py-3.5 px-3 whitespace-nowrap">
                    {renderStatusPill(tx.status)}
                  </td>

                  <td className="py-3.5 pl-3 pr-6 text-right whitespace-nowrap">
                    <div className="font-mono tabular-nums text-xs text-[#334155] dark:text-[#CBD5E1]">
                      {tx.timestamp.replace(' UTC', '')}
                    </div>
                    <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      {tx.settlementTime}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Transaction Proof Modal */}
      {selectedTx && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedTx(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  <span className="font-mono">{selectedTx.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedTx.rail}</span>
                </div>
                <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
                  {selectedTx.vendorName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                aria-label="Close transaction proof"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] px-4 py-3">
              <div>
                <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Settlement Value</div>
                <div className="font-mono tabular-nums text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
                  {selectedTx.direction === 'inbound' ? '+' : '-'}
                  {formatUsd(selectedTx.amountUsd)}
                </div>
              </div>
              {renderStatusPill(selectedTx.status)}
            </div>

            <dl className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B] dark:text-[#94A3B8]">Asset Amount</dt>
                <dd className="font-mono tabular-nums font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatAssetAmount(selectedTx.assetAmount, selectedTx.asset)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B] dark:text-[#94A3B8]">Wallet Address</dt>
                <dd className="font-mono text-[#0F172A] dark:text-[#F8FAFC] break-all text-right">
                  {selectedTx.walletAddress}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B] dark:text-[#94A3B8]">Clearing &amp; Gas Fee</dt>
                <dd className="font-mono tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatUsd(selectedTx.feeUsd)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B] dark:text-[#94A3B8]">Finality / Timing</dt>
                <dd className="font-mono text-[#0F172A] dark:text-[#F8FAFC]">
                  {selectedTx.settlementTime}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B] dark:text-[#94A3B8]">Memo</dt>
                <dd className="text-[#0F172A] dark:text-[#F8FAFC] text-right">{selectedTx.memo}</dd>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                <dt className="text-[#64748B] dark:text-[#94A3B8] mb-1">Transaction Hash</dt>
                <dd className="flex items-center justify-between gap-2 rounded-md bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] px-2.5 py-2 font-mono text-[11px] text-[#334155] dark:text-[#CBD5E1]">
                  <span className="truncate">{selectedTx.txHash}</span>
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, 'modal-hash', selectedTx.txHash)}
                    className="shrink-0 text-[#4F46E5] dark:text-[#A5B4FC] hover:underline cursor-pointer inline-flex items-center gap-1"
                  >
                    {copiedId === 'modal-hash' ? <Check className="h-3.5 w-3.5" /> : <ExternalLink className="h-3.5 w-3.5" />}
                  </button>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </section>
  );
}
