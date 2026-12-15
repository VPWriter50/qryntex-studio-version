import { useState, useMemo, useEffect } from 'react';
import { X, ArrowRight, ShieldAlert, Clock, CheckCircle2, Fuel } from 'lucide-react';
import {
  AssetSymbol,
  NetworkMode,
  SettlementRail,
  TransactionRecord,
  MultiSigProposal,
} from '../types/treasury';
import { ASSET_PRICES_USD, KNOWN_VENDORS, RAIL_CONFIGS } from '../data/mockInfrastructure';
import { formatAssetAmount, formatUsd, truncateAddress } from '../utils/formatters';

interface NewPayoutDrawerProps {
  open: boolean;
  onClose: () => void;
  networkMode: NetworkMode;
  availableBalanceUsd: number;
  onSubmitPayout: (payload: {
    transaction: TransactionRecord;
    multiSigProposal?: MultiSigProposal;
  }) => void;
}

export function NewPayoutDrawer({
  open,
  onClose,
  networkMode,
  availableBalanceUsd,
  onSubmitPayout,
}: NewPayoutDrawerProps) {
  const availableRails = useMemo(
    () => RAIL_CONFIGS.filter((r) => r.networkMode === networkMode),
    [networkMode]
  );

  const [selectedVendorIdx, setSelectedVendorIdx] = useState<string>('0');
  const [customVendorName, setCustomVendorName] = useState('');
  const [customAddress, setCustomAddress] = useState('');
  const [asset, setAsset] = useState<AssetSymbol>('USDC');
  const [rail, setRail] = useState<SettlementRail>(availableRails[0]?.rail ?? 'Base');
  const [amountInput, setAmountInput] = useState('25000');
  const [memo, setMemo] = useState('Q4 Infrastructure Settlement');
  const [executionMode, setExecutionMode] = useState<'instant' | 'multisig'>('instant');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  useEffect(() => {
    setRail(availableRails[0]?.rail ?? 'Base');
  }, [availableRails]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const isCustomVendor = selectedVendorIdx === 'custom';
  const activeVendor = !isCustomVendor ? KNOWN_VENDORS[Number(selectedVendorIdx)] : null;
  const recipientName = isCustomVendor
    ? customVendorName.trim() || 'External Counterparty'
    : activeVendor?.name ?? 'Counterparty';
  const recipientAddress = isCustomVendor
    ? customAddress.trim()
    : activeVendor?.address ?? '';

  const numericAmount = Math.max(0, parseFloat(amountInput) || 0);
  const amountUsd = numericAmount * ASSET_PRICES_USD[asset];
  const railMeta = availableRails.find((r) => r.rail === rail) ?? availableRails[0];

  const networkGasFeeUsd = railMeta?.baseFeeUsd ?? 0.04;
  const protocolFeeUsd = amountUsd * ((railMeta?.bpsFee ?? 1.5) / 10000);
  const totalFeeUsd = networkGasFeeUsd + protocolFeeUsd;
  const totalDebitUsd = amountUsd + totalFeeUsd;

  const requiresMultiSigPolicy = amountUsd >= 100000 || executionMode === 'multisig';
  const isAddressValid = /^0x[a-fA-F0-9]{10,}$/.test(recipientAddress) || recipientAddress.length >= 20;
  const canSubmit = numericAmount > 0 && isAddressValid && totalDebitUsd <= availableBalanceUsd;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    const now = new Date();
    const utcTimestamp = `${now.toISOString().slice(0, 10)} ${now.toISOString().slice(11, 19)} UTC`;
    const randomHex = Array.from({ length: 40 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
    const txId = `${networkMode === 'mainnet' ? 'TX' : 'TST'}-${Math.floor(90500 + Math.random() * 900)}`;

    const transaction: TransactionRecord = {
      id: txId,
      vendorName: recipientName,
      vendorCategory: isCustomVendor ? 'External Settlement' : activeVendor?.category ?? 'Vendor',
      walletAddress: recipientAddress,
      rail,
      asset,
      amountUsd,
      assetAmount: numericAmount,
      direction: 'outbound',
      status: requiresMultiSigPolicy ? 'Pending' : 'Settled',
      timestamp: utcTimestamp,
      txHash: `0x${randomHex}`,
      feeUsd: Number(totalFeeUsd.toFixed(2)),
      settlementTime: requiresMultiSigPolicy
        ? 'Pending 1/3 Multi-Sig'
        : railMeta.settlementTime.split(' ')[0],
      memo: memo.trim() || 'Treasury Disbursement',
    };

    let multiSigProposal: MultiSigProposal | undefined;
    if (requiresMultiSigPolicy) {
      multiSigProposal = {
        id: `${networkMode === 'mainnet' ? 'MS' : 'TMS'}-${Math.floor(420 + Math.random() * 90)}`,
        title: `${recipientName} Payout`,
        recipientName,
        recipientAddress,
        amountUsd,
        asset,
        rail,
        approvalsCurrent: 1,
        approvalsRequired: 3,
        expiresIn: '24h 00m',
        initiatedBy: 'Elena Vance (VP Treasury)',
        riskNote:
          amountUsd >= 100000
            ? 'Triggered policy quorum (>= $100,000 threshold)'
            : 'Manual Multi-Sig quorum selected',
        signers: [
          { name: 'Elena Vance', role: 'VP Treasury', address: '0x91aB...4C12', signed: true, signedAt: 'Just now' },
          { name: 'Marcus Chen', role: 'Controller', address: '0x42eF...89A0', signed: false },
          { name: 'David Alverez', role: 'Chief Risk Officer', address: '0x77cD...19B4', signed: false },
        ],
      };
    }

    onSubmitPayout({ transaction, multiSigProposal });
    setSubmittedNotice(
      requiresMultiSigPolicy
        ? `Queued ${txId} for Multi-Sig quorum (${formatUsd(amountUsd)})`
        : `Settled ${txId} on ${rail} (${formatUsd(amountUsd)})`
    );

    setTimeout(() => {
      setSubmittedNotice(null);
      onClose();
    }, 950);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="new-payout-title">
      <div
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-lg flex-col bg-[#FFFFFF] dark:bg-[#0F172A] border-l border-[#E2E8F0] dark:border-[#1E293B] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#1E293B] px-6 py-4">
          <div>
            <h2 id="new-payout-title" className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              New Institutional Payout
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              {networkMode === 'mainnet' ? 'Production Clearing' : 'Testnet Sandbox'} · Available{' '}
              <span className="font-mono tabular-nums font-medium text-[#0F172A] dark:text-[#E2E8F0]">
                {formatUsd(availableBalanceUsd)}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payout drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-[#F8FAFC] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {submittedNotice && (
            <div className="flex items-center gap-2.5 rounded-lg border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{submittedNotice}</span>
            </div>
          )}

          {/* Counterparty Selection */}
          <div className="space-y-2">
            <label htmlFor="payout-vendor" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Verified Counterparty / Vendor
            </label>
            <select
              id="payout-vendor"
              value={selectedVendorIdx}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedVendorIdx(val);
                if (val !== 'custom' && networkMode === 'mainnet') {
                  const v = KNOWN_VENDORS[Number(val)];
                  if (v) setRail(v.preferredRail);
                }
              }}
              className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-3 text-sm text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              {KNOWN_VENDORS.map((vendor, index) => (
                <option key={vendor.address} value={String(index)}>
                  {vendor.name} ({truncateAddress(vendor.address)})
                </option>
              ))}
              <option value="custom">Custom Wallet Address...</option>
            </select>

            {isCustomVendor ? (
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <input
                  type="text"
                  placeholder="Recipient legal entity or vendor name"
                  value={customVendorName}
                  onChange={(e) => setCustomVendorName(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-3 text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <input
                  type="text"
                  placeholder="Destination address (0x...)"
                  value={customAddress}
                  onChange={(e) => setCustomAddress(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-3 font-mono text-xs text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-lg bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] px-3 py-2 text-xs">
                <span className="text-[#64748B] dark:text-[#94A3B8]">{activeVendor?.category}</span>
                <span className="font-mono text-[#0F172A] dark:text-[#E2E8F0]">
                  {truncateAddress(recipientAddress, 8, 6)}
                </span>
              </div>
            )}
          </div>

          {/* Asset & Settlement Rail */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="payout-asset" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                Settlement Asset
              </label>
              <select
                id="payout-asset"
                value={asset}
                onChange={(e) => setAsset(e.target.value as AssetSymbol)}
                className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-3 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="USDC">USDC (USD Coin)</option>
                <option value="USDT">USDT (Tether)</option>
                <option value="EURC">EURC (Euro Coin)</option>
                <option value="PYUSD">PYUSD (PayPal USD)</option>
                <option value="ETH">ETH (Native Ether)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="payout-rail" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                Settlement Rail
              </label>
              <select
                id="payout-rail"
                value={rail}
                onChange={(e) => setRail(e.target.value as SettlementRail)}
                className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-3 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {availableRails.map((r) => (
                  <option key={r.rail} value={r.rail}>
                    {r.rail}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="payout-amount" className="text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                Amount ({asset})
              </label>
              <span className="font-mono tabular-nums text-xs text-[#64748B] dark:text-[#94A3B8]">
                ≈ {formatUsd(amountUsd)}
              </span>
            </div>
            <div className="relative">
              <input
                id="payout-amount"
                type="number"
                step="any"
                min="0"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                className="w-full h-11 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] pl-3 pr-16 font-mono tabular-nums text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                {asset}
              </span>
            </div>
            <div className="flex items-center gap-2 pt-1">
              {[10000, 25000, 75000, 150000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmountInput(asset === 'ETH' ? String((preset / 3420).toFixed(2)) : String(preset))}
                  className="rounded-md border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] px-2.5 py-1 font-mono tabular-nums text-[11px] font-medium text-[#475569] dark:text-[#94A3B8] hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:text-[#A5B4FC] transition-colors cursor-pointer"
                >
                  {formatUsd(preset, true)}
                </button>
              ))}
            </div>
          </div>

          {/* Memo */}
          <div className="space-y-1.5">
            <label htmlFor="payout-memo" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Accounting Reference / Memo
            </label>
            <input
              id="payout-memo"
              type="text"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="Invoice ID or cost center reference"
              className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-3 text-sm text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          {/* Execution Policy */}
          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Approval Routing
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setExecutionMode('instant')}
                disabled={amountUsd >= 100000}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  !requiresMultiSigPolicy
                    ? 'border-[#2563EB] bg-[#EEF2FF]/70 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#A5B4FC]'
                    : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                <div className="font-semibold">Instant Policy Key</div>
                <div className="text-[11px] opacity-80 mt-0.5">Under $100K limit</div>
              </button>
              <button
                type="button"
                onClick={() => setExecutionMode('multisig')}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  requiresMultiSigPolicy
                    ? 'border-[#2563EB] bg-[#EEF2FF]/70 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#A5B4FC]'
                    : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                <div className="font-semibold">Multi-Sig Quorum</div>
                <div className="text-[11px] opacity-80 mt-0.5">3-of-3 Signer Approval</div>
              </button>
            </div>
            {amountUsd >= 100000 && (
              <p className="flex items-center gap-1.5 text-[11px] text-[#D97706] dark:text-amber-400 pt-1">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span>Transfers ≥ $100,000 automatically route to Multi-Sig Pending Approvals.</span>
              </p>
            )}
          </div>

          {/* Exact Fee & Settlement Time Preview */}
          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#1E293B] pb-2.5">
              <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Fee &amp; Settlement Preview
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] dark:text-[#818CF8]">
                <Clock className="h-3.5 w-3.5" />
                {requiresMultiSigPolicy ? 'Upon 3/3 Quorum' : railMeta?.settlementTime}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#64748B] dark:text-[#94A3B8]">Recipient Receives</span>
                <span className="font-mono tabular-nums font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatAssetAmount(numericAmount, asset)} ({formatUsd(amountUsd)})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-[#64748B] dark:text-[#94A3B8]">
                  <Fuel className="h-3 w-3" />
                  Network Gas ({rail})
                </span>
                <span className="font-mono tabular-nums text-[#0F172A] dark:text-[#E2E8F0]">
                  {formatUsd(networkGasFeeUsd)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#64748B] dark:text-[#94A3B8]">
                  Clearing Fee ({railMeta?.bpsFee ?? 0} bps)
                </span>
                <span className="font-mono tabular-nums text-[#0F172A] dark:text-[#E2E8F0]">
                  {formatUsd(protocolFeeUsd)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#64748B] dark:text-[#94A3B8]">Finality Guarantee</span>
                <span className="font-mono text-[#475569] dark:text-[#CBD5E1]">
                  {railMeta?.finalityBlocks}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#E2E8F0] dark:border-[#1E293B] pt-2.5 text-[13px] font-semibold">
                <span className="text-[#0F172A] dark:text-[#F8FAFC]">Total Treasury Debit</span>
                <span className="font-mono tabular-nums text-[#4F46E5] dark:text-[#A5B4FC]">
                  {formatUsd(totalDebitUsd)}
                </span>
              </div>
            </div>
          </div>
        </form>

        {/* Drawer Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#E2E8F0] dark:border-[#1E293B] px-6 py-4 bg-[#FFFFFF] dark:bg-[#0F172A]">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] px-4 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-45 disabled:cursor-not-allowed px-5 text-xs sm:text-[13px] font-semibold text-white transition-colors cursor-pointer"
          >
            <span>
              {requiresMultiSigPolicy
                ? 'Queue for Multi-Sig Approval'
                : `Execute Payout · ${formatUsd(totalDebitUsd)}`}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
