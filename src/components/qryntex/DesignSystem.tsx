import React, { useState } from 'react';
import {
  HelpCircle,
  Info,
  AlertTriangle,
  ShieldAlert,
  Clock,
  Database,
  X,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { CapabilityStatus, PreflightRequest } from '../../types/qryntex';

export function CapabilityBadge({
  status,
  context,
}: {
  status: CapabilityStatus;
  context?: string;
}) {
  const styles: Record<CapabilityStatus, string> = {
    LIVE: 'text-emerald-700 dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/8',
    TESTNET: 'text-blue-700 dark:text-blue-400 border-blue-500/30 bg-blue-500/8',
    'READ ONLY': 'text-slate-600 dark:text-slate-300 border-slate-400/30 bg-slate-500/8',
    SIMULATION: 'text-violet-700 dark:text-violet-300 border-violet-500/30 bg-violet-500/8',
    LOCAL: 'text-teal-700 dark:text-teal-300 border-teal-500/30 bg-teal-500/8',
    RESEARCH: 'text-amber-700 dark:text-amber-300 border-amber-500/30 bg-amber-500/8',
    PLANNED: 'text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800',
  };

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide whitespace-nowrap ${styles[status]}`}
      >
        {status}
      </span>
      {context && (
        <span className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] truncate">
          {context}
        </span>
      )}
    </span>
  );
}

export function SectionHeader({
  title,
  description,
  capability,
  context,
  guideId,
  onOpenGuide,
  rightSlot,
}: {
  title: string;
  description: string;
  capability: CapabilityStatus;
  context: string;
  guideId: string;
  onOpenGuide: (id: string) => void;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0] dark:border-[#1E293B]">
      <div className="space-y-1.5 min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] text-balance">
            {title}
          </h1>
          <CapabilityBadge status={capability} context={context} />
        </div>
        <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] max-w-3xl leading-relaxed">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => onOpenGuide(guideId)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#2563EB]/30 bg-[#2563EB]/8 hover:bg-[#2563EB]/15 px-3.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>How to use this</span>
        </button>
        {rightSlot}
      </div>
    </div>
  );
}

export function DataSourceBanner({
  source,
  freshness,
  coverageNote,
  isSample = true,
}: {
  source: string;
  freshness: string;
  coverageNote: string;
  isSample?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] px-4 py-2.5 text-[11.5px] text-[#475569] dark:text-[#94A3B8]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="inline-flex items-center gap-1.5">
          <Database className="h-3.5 w-3.5 text-[#3B82F6]" />
          <span>
            Source: <strong className="text-[#0F172A] dark:text-[#E2E8F0]">{source}</strong>
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[#14B8A6]" />
          <span>Updated: {freshness}</span>
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
        {isSample && (
          <span className="font-mono font-semibold text-violet-700 dark:text-violet-300">
            Illustrative Sample Data
          </span>
        )}
        <span aria-hidden="true">·</span>
        <span>{coverageNote}</span>
      </div>
    </div>
  );
}

export function TooltipHint({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex items-center ml-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        aria-label="Field explanation"
        className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[#64748B] hover:text-[#3B82F6] cursor-pointer"
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      {open && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-40 w-60 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] p-2.5 text-[11px] font-normal leading-relaxed text-[#334155] dark:text-[#CBD5E1] shadow-lg">
          {text}
        </span>
      )}
    </span>
  );
}

export function EmptyState({
  title,
  explanation,
  actionLabel,
  onAction,
}: {
  title: string;
  explanation: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-xl border border-dashed border-[#CBD5E1] dark:border-[#1E293B] bg-[#F8FAFC]/60 dark:bg-[#0B1120]/50 p-8 text-center space-y-2">
      <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{title}</div>
      <p className="text-xs text-[#64748B] dark:text-[#94A3B8] max-w-md mx-auto leading-relaxed">
        {explanation}
      </p>
      {actionLabel && onAction && (
        <div className="pt-2">
          <button
            type="button"
            onClick={onAction}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export function ConfirmPreflightModal({
  request,
  onClose,
}: {
  request: PreflightRequest | null;
  onClose: () => void;
}) {
  const [acknowledged, setAcknowledged] = useState(false);

  if (!request) return null;

  const isTestnet = request.capability === 'TESTNET';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#1E293B] px-6 py-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Preflight Review: {request.title}
              </h3>
              <CapabilityBadge status={request.capability} />
            </div>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Environment: {request.networkLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preflight review"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
            {request.summary}
          </p>

          <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-4 space-y-2 text-xs">
            {request.parameters.map((p) => (
              <div key={p.label} className="flex items-center justify-between gap-4">
                <span className="text-[#64748B] dark:text-[#94A3B8]">{p.label}</span>
                <span className="font-mono tabular-nums font-medium text-[#0F172A] dark:text-[#F8FAFC] text-right">
                  {p.value}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 border-t border-[#E2E8F0] dark:border-[#1E293B] pt-2">
              <span className="text-[#64748B] dark:text-[#94A3B8]">Estimated Network Cost</span>
              <span className="font-mono font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                {request.estimatedCost}
              </span>
            </div>
          </div>

          {request.warnings.length > 0 && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/8 p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span>Before You Confirm</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-[11.5px] text-amber-800 dark:text-amber-200/90">
                {request.warnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {isTestnet && (
            <label className="flex items-start gap-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] p-3 text-xs text-[#334155] dark:text-[#CBD5E1] cursor-pointer">
              <input
                type="checkbox"
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
                className="mt-0.5 rounded border-slate-400 text-[#2563EB]"
              />
              <span>
                I understand this is an experimental Base Sepolia testnet / preview action. Testnet assets have no monetary value, and Qryntex does not act as a bank, custodian, or live payment processor.
              </span>
            </label>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#E2E8F0] dark:border-[#1E293B] px-6 py-4 bg-[#F8FAFC] dark:bg-[#060911]">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] px-4 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isTestnet && !acknowledged}
            onClick={() => {
              request.onConfirm();
              setAcknowledged(false);
              onClose();
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 disabled:cursor-not-allowed px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{request.confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function HonestBoundaryNotice({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] px-4 py-3 text-xs">
      <ShieldAlert className="h-4 w-4 text-[#3B82F6] shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{title}: </span>
        <span className="text-[#475569] dark:text-[#94A3B8]">{body}</span>
      </div>
    </div>
  );
}
