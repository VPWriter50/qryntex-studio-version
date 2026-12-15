import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Info,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ASSET_LIST,
  ASSETS,
  AssetSymbol,
  FeatureStatus,
  formatDisplayFiat,
  TESTNET_BANNER_TEXT,
  toInr,
} from '../../lib/config';
import { LedgerTx } from '../../types/onchainone';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

export function TestnetBanner({
  onFaucetClick,
  onPrivacyClick,
}: {
  onFaucetClick?: () => void;
  onPrivacyClick?: () => void;
}) {
  const { identity, incidentBanner } = useOnChainOneStore();
  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-amber-500/15 via-indigo-500/10 to-teal-500/15 border-b border-amber-500/25 px-3 sm:px-4 py-1 text-[11px] text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-medium min-w-0">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span className="truncate">{TESTNET_BANNER_TEXT}</span>
          <span className="hidden md:inline text-slate-600 dark:text-slate-300 shrink-0">
            · Gas: Sponsored · Region: {identity.region} (Open Access)
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {onPrivacyClick && (
            <button
              type="button"
              onClick={onPrivacyClick}
              className="hidden sm:inline font-semibold text-slate-700 dark:text-slate-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Privacy Vault
            </button>
          )}
          {onFaucetClick && (
            <button
              type="button"
              onClick={onFaucetClick}
              className="font-semibold text-indigo-700 dark:text-teal-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Test Funds →
            </button>
          )}
        </div>
      </div>

      {incidentBanner && (
        <div className="bg-red-600 text-white px-4 py-1.5 text-xs font-medium flex items-center justify-center gap-2">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>{incidentBanner}</span>
        </div>
      )}
    </div>
  );
}

export function ComplianceBadge({ status }: { status: FeatureStatus }) {
  const cls =
    status === 'Available'
      ? 'text-teal-700 dark:text-teal-300 border-teal-500/30 bg-teal-500/10'
      : 'text-indigo-700 dark:text-indigo-300 border-indigo-500/30 bg-indigo-500/10';

  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-[10.5px] font-semibold whitespace-nowrap shrink-0 ${cls}`}
    >
      {status}
    </span>
  );
}

export function BalanceCard({
  symbol,
  amount,
  sharePct,
  onClick,
}: {
  symbol: AssetSymbol;
  amount: number;
  sharePct?: number;
  onClick?: () => void;
}) {
  const { displayCurrency, privacyPrefs } = useOnChainOneStore();
  const meta = ASSETS[symbol];
  const inr = toInr(symbol, amount);
  const masked = privacyPrefs.hideBalances;

  return (
    <button
      type="button"
      onClick={onClick}
      className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500/60 p-4 transition-all space-y-2.5 cursor-pointer"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="h-7 w-7 rounded-lg text-white text-[11px] font-bold flex items-center justify-center shrink-0"
            style={{ backgroundColor: meta.color }}
          >
            {meta.symbol.slice(0, 3)}
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {meta.symbol}
          </span>
        </div>
        <span className="text-[11px] text-slate-400">
          {meta.isStablecoin ? 'Test Stablecoin' : 'Test Asset'}
        </span>
      </div>

      <div className="font-mono tabular-nums text-xl font-bold text-slate-900 dark:text-white">
        {masked
          ? `•••••• ${meta.symbol}`
          : `${amount.toLocaleString('en-IN', { maximumFractionDigits: 4 })} ${meta.symbol}`}
      </div>

      <div className="flex items-center justify-between text-xs font-mono tabular-nums">
        <span className="text-teal-600 dark:text-teal-400 font-semibold">
          {masked ? '≈ •••••' : `≈ ${formatDisplayFiat(inr, displayCurrency)}`}
        </span>
        {typeof sharePct === 'number' && (
          <span className="text-slate-500">{sharePct}% share</span>
        )}
      </div>

      {typeof sharePct === 'number' && (
        <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{ width: `${Math.max(4, Math.min(100, sharePct))}%`, backgroundColor: meta.color }}
          />
        </div>
      )}
    </button>
  );
}

export function AssetSelect({
  value,
  onChange,
  label,
}: {
  value: AssetSymbol;
  onChange: (sym: AssetSymbol) => void;
  label?: string;
}) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as AssetSymbol)}
        className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-semibold text-slate-900 dark:text-slate-100"
      >
        {ASSET_LIST.map((a) => (
          <option key={a.symbol} value={a.symbol}>
            {a.symbol} — {a.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export function AmountInput({
  value,
  onChange,
  asset,
  maxAmount,
  label,
}: {
  value: string;
  onChange: (val: string) => void;
  asset: AssetSymbol;
  maxAmount?: number;
  label?: string;
}) {
  const { displayCurrency } = useOnChainOneStore();
  const num = parseFloat(value) || 0;
  const inr = toInr(asset, num);

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          {label ?? `Amount (${asset})`}
        </span>
        {typeof maxAmount === 'number' && (
          <button
            type="button"
            onClick={() => onChange(String(maxAmount))}
            className="font-mono tabular-nums text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Max: {maxAmount.toLocaleString('en-IN', { maximumFractionDigits: 4 })}
          </button>
        )}
      </div>
      <div className="relative">
        <input
          type="number"
          min="0"
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-11 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 pr-16 font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-white"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs font-semibold text-slate-500">
          {asset}
        </span>
      </div>
      <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
        Equivalent: {formatDisplayFiat(inr, displayCurrency)} · Gas: Sponsored
      </div>
    </div>
  );
}

export function StatusTimeline({
  steps,
  currentIndex,
}: {
  steps: string[];
  currentIndex: number;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {steps.map((step, i) => {
        const done = i <= currentIndex;
        return (
          <div
            key={step}
            className={`rounded-lg border p-2.5 text-xs ${
              done
                ? 'border-teal-500/40 bg-teal-500/10 text-teal-800 dark:text-teal-200'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-500'
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold">
              <CheckCircle2
                className={`h-3.5 w-3.5 shrink-0 ${
                  done ? 'text-teal-500' : 'text-slate-400'
                }`}
              />
              <span className="truncate">{step}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function TxReceiptModal({
  tx,
  onClose,
  onViewExplorer,
}: {
  tx: LedgerTx | null;
  onClose: () => void;
  onViewExplorer: (txHash: string) => void;
}) {
  const { displayCurrency } = useOnChainOneStore();
  if (!tx) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Plain-Language Receipt (Testnet)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close receipt"
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs">
          <div className="rounded-xl bg-teal-500/10 border border-teal-500/25 p-4 space-y-1">
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {tx.title}
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {tx.plainReceipt}
            </p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Amount</span>
              <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                {tx.amount.toLocaleString('en-IN')} {tx.asset} (≈ {formatDisplayFiat(tx.inrEquivalent, displayCurrency)})
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">From → To</span>
              <span className="font-mono">
                {tx.from} → {tx.to}
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Network Fee</span>
              <span className="font-mono text-teal-600 dark:text-teal-400 font-semibold">
                {tx.gasLabel}
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Block · Time</span>
              <span className="font-mono tabular-nums">
                #{tx.blockNumber} · {tx.timestamp}
              </span>
            </div>
            <div className="flex justify-between py-2 gap-3">
              <span className="text-slate-500 shrink-0">Proof Hash</span>
              <span className="font-mono truncate text-slate-600 dark:text-slate-300">
                {tx.txHash}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onViewExplorer(tx.txHash);
              onClose();
            }}
            className="w-full h-10 rounded-lg bg-gradient-to-r from-indigo-600 to-teal-600 hover:opacity-95 text-white font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View on Mock Block Explorer</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
}: {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center space-y-2">
      <div className="text-sm font-semibold text-slate-900 dark:text-white">{title}</div>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-2 inline-flex h-9 items-center rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function LoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-2.5 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-12 rounded-lg bg-slate-200/70 dark:bg-slate-800/70" />
      ))}
    </div>
  );
}

export function ToastStack() {
  const { toasts, dismissToast } = useOnChainOneStore();
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium shadow-lg ${
            t.tone === 'error'
              ? 'border-red-500/40 bg-red-50 dark:bg-red-950 text-red-800 dark:text-red-200'
              : t.tone === 'warning'
              ? 'border-amber-500/40 bg-amber-50 dark:bg-amber-950 text-amber-800 dark:text-amber-200'
              : 'border-teal-500/40 bg-white dark:bg-slate-900 text-slate-900 dark:text-white'
          }`}
        >
          <span className="flex items-center gap-2">
            <Info className="h-4 w-4 text-indigo-500 shrink-0" />
            <span>{t.message}</span>
          </span>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            className="text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
