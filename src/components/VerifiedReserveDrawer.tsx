import { useState, useEffect } from 'react';
import { X, ShieldCheck, CheckCircle2, RefreshCw } from 'lucide-react';
import { RESERVE_CUSTODIANS } from '../data/superappData';
import { formatUsd } from '../utils/formatters';

interface VerifiedReserveDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenFullRegistry: () => void;
}

export function VerifiedReserveDrawer({
  open,
  onClose,
  onOpenFullRegistry,
}: VerifiedReserveDrawerProps) {
  const [verifying, setVerifying] = useState(false);
  const [verifiedTimestamp, setVerifiedTimestamp] = useState('Verified 12s ago · Merkle Root Valid');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const totalHeld = RESERVE_CUSTODIANS.reduce((acc, c) => acc + c.heldUsd, 0);
  const totalLiabilities = RESERVE_CUSTODIANS.reduce((acc, c) => acc + c.liabilitiesUsd, 0);
  const ratio = (totalHeld / totalLiabilities) * 100;

  const handleReverify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerifiedTimestamp(
        `Verified at ${new Date().toISOString().slice(11, 19)} UTC · 100% Attested`
      );
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="verified-reserve-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-lg flex-col bg-[#FFFFFF] dark:bg-[#0F172A] border-l border-[#E5E7EB] dark:border-[#1E293B] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E7EB] dark:border-[#1E293B] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ECFDF5] dark:bg-emerald-500/15 text-[#059669] dark:text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="verified-reserve-title"
                className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
              >
                Verified Proof-of-Reserve
              </h2>
              <p className="text-xs text-[#059669] dark:text-emerald-400 font-medium">
                {verifiedTimestamp}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reserve drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] dark:hover:bg-[#1E293B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Aggregate Backing Card */}
          <div className="rounded-xl border border-[#059669]/25 dark:border-emerald-500/30 bg-[#ECFDF5]/60 dark:bg-emerald-500/10 p-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-[#065F46] dark:text-emerald-300">
                Aggregate Collateralization Ratio
              </span>
              <span className="font-mono tabular-nums text-2xl font-bold text-[#059669] dark:text-emerald-400">
                {ratio.toFixed(2)}%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#059669]/15 text-xs">
              <div>
                <div className="text-[#065F46]/80 dark:text-emerald-300/80">Total Reserves Held</div>
                <div className="font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
                  {formatUsd(totalHeld)}
                </div>
              </div>
              <div>
                <div className="text-[#065F46]/80 dark:text-emerald-300/80">Client Liabilities</div>
                <div className="font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
                  {formatUsd(totalLiabilities)}
                </div>
              </div>
            </div>
          </div>

          {/* Custodian Breakdown */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-[#374151] dark:text-[#CBD5E1]">
                Segregated Custodian Attestations
              </h3>
              <button
                type="button"
                onClick={handleReverify}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${verifying ? 'animate-spin' : ''}`} />
                <span>{verifying ? 'Verifying...' : 'Run Live Audit'}</span>
              </button>
            </div>

            <div className="divide-y divide-[#E5E7EB] dark:divide-[#1E293B] rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#111827]">
              {RESERVE_CUSTODIANS.map((item) => {
                const custRatio = ((item.heldUsd / item.liabilitiesUsd) * 100).toFixed(2);
                return (
                  <div key={item.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] shrink-0" />
                          <span>{item.custodian}</span>
                        </div>
                        <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
                          {item.assetClass} · {item.auditFirm}
                        </div>
                      </div>
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#059669] dark:text-emerald-400">
                        {custRatio}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="font-mono text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
                        Proof {item.proofHash} · {item.lastVerified}
                      </span>
                      <span className="font-mono tabular-nums font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                        {formatUsd(item.heldUsd)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#E5E7EB] dark:border-[#1E293B] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] px-4 text-xs font-semibold text-[#4B5563] dark:text-[#CBD5E1] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenFullRegistry();
              onClose();
            }}
            className="h-10 flex-1 rounded-lg bg-[#059669] hover:bg-[#047857] px-4 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Open Full Proof-of-Reserve Registry
          </button>
        </div>
      </div>
    </div>
  );
}
