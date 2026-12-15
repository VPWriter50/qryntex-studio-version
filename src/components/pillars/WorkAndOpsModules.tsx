import { useState } from 'react';
import {
  CheckCircle2,
  Send,
  Scale,
  FileSpreadsheet,
  Truck,
  AlertTriangle,
} from 'lucide-react';
import {
  INITIAL_ESCROWS,
  INITIAL_INVOICES,
  INITIAL_PAYROLL_WORKERS,
  INITIAL_SHIPMENTS,
} from '../../data/superappData';
import {
  EscrowContract,
  ModuleId,
  PayrollWorker,
  SupplyChainShipment,
  TokenizedInvoice,
} from '../../types/superapp';
import { NetworkDataset } from '../../types/treasury';
import { formatUsd } from '../../utils/formatters';
import { OverviewView } from '../views/OverviewView';

interface WorkAndOpsModulesProps {
  activeModule: ModuleId;
  dataset: NetworkDataset;
  onApproveMultiSig: (id: string) => void;
  onRejectMultiSig: (id: string) => void;
  onOpenNewPayout: () => void;
  onOpenQuickPay: () => void;
  onOpenVerifiedReserve: () => void;
  onNavigateModule: (pillar: 'pay-money' | 'work-ops' | 'markets-credit' | 'trust-intel' | 'ecosystem', module: ModuleId) => void;
  reserveRatioPct: number;
  onNotifyActivity: (title: string, amountUsd: number) => void;
}

export function WorkAndOpsModules({
  activeModule,
  dataset,
  onApproveMultiSig,
  onRejectMultiSig,
  onOpenNewPayout,
  onOpenQuickPay,
  onOpenVerifiedReserve,
  onNavigateModule,
  reserveRatioPct,
  onNotifyActivity,
}: WorkAndOpsModulesProps) {
  const [workers, setWorkers] = useState<PayrollWorker[]>(INITIAL_PAYROLL_WORKERS);
  const [escrows, setEscrows] = useState<EscrowContract[]>(INITIAL_ESCROWS);
  const [invoices, setInvoices] = useState<TokenizedInvoice[]>(INITIAL_INVOICES);
  const [shipments, setShipments] = useState<SupplyChainShipment[]>(INITIAL_SHIPMENTS);

  if (activeModule === 'smb-treasury') {
    return (
      <OverviewView
        dataset={dataset}
        onApproveMultiSig={onApproveMultiSig}
        onRejectMultiSig={onRejectMultiSig}
        onOpenNewPayout={onOpenNewPayout}
        onOpenQuickPay={onOpenQuickPay}
        onOpenVerifiedReserve={onOpenVerifiedReserve}
        onNavigateModule={onNavigateModule}
        reserveRatioPct={reserveRatioPct}
      />
    );
  }

  if (activeModule === 'global-payroll') {
    const readyWorkers = workers.filter((w) => w.status === 'Ready');
    const readyNetTotal = readyWorkers.reduce((s, w) => s + w.netUsd, 0);

    const handleDisburseAll = () => {
      if (readyWorkers.length === 0) return;
      setWorkers((prev) => prev.map((w) => ({ ...w, status: 'Paid' })));
      onNotifyActivity(`Global Payroll Batch (${readyWorkers.length} staff)`, readyNetTotal);
    };

    return (
      <section className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b border-[#E5E7EB] dark:border-[#1E293B]">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Global Contractor &amp; FTE Payroll
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
              Automated local tax withholding with instant USDC, EURC, UPI, and PIX settlement.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDisburseAll}
            disabled={readyWorkers.length === 0}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 px-4 text-xs font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
            <span>
              {readyWorkers.length > 0
                ? `Disburse Ready (${formatUsd(readyNetTotal)})`
                : 'All Payroll Disbursed'}
            </span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A]/60 text-[11.5px] font-semibold text-[#6B7280] dark:text-[#94A3B8]">
                <th className="py-3 pl-6 pr-3">Team Member</th>
                <th className="py-3 px-3">Jurisdiction &amp; Rail</th>
                <th className="py-3 px-3 text-right">Gross</th>
                <th className="py-3 px-3 text-right">Tax Withheld</th>
                <th className="py-3 px-3 text-right">Net Payout</th>
                <th className="py-3 pl-3 pr-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#1E293B] text-[13px]">
              {workers.map((w) => (
                <tr key={w.id}>
                  <td className="py-3.5 pl-6 pr-3">
                    <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{w.name}</div>
                    <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{w.role}</div>
                  </td>
                  <td className="py-3.5 px-3 text-xs">
                    <div className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">{w.country}</div>
                    <div className="font-mono text-[#6B7280]">{w.rail} · {w.asset}</div>
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                    {formatUsd(w.grossUsd)}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono tabular-nums text-[#6B7280]">
                    -{formatUsd(w.taxWithheldUsd)}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {formatUsd(w.netUsd)}
                  </td>
                  <td className="py-3.5 pl-3 pr-6 text-right">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        w.status === 'Paid'
                          ? 'border-emerald-200 dark:border-emerald-500/25 bg-[#ECFDF5] dark:bg-emerald-500/10 text-[#059669] dark:text-emerald-400'
                          : 'border-blue-200 dark:border-blue-500/25 bg-[#EFF6FF] dark:bg-blue-500/10 text-[#2563EB] dark:text-blue-400'
                      }`}
                    >
                      {w.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (activeModule === 'freelance-escrow') {
    const handleVote = (id: string, side: 'client' | 'contractor') => {
      setEscrows((prev) =>
        prev.map((esc) => {
          if (esc.id !== id) return esc;
          const nextClient = side === 'client' ? esc.juryVotesForClient + 1 : esc.juryVotesForClient;
          const nextContractor =
            side === 'contractor' ? esc.juryVotesForContractor + 1 : esc.juryVotesForContractor;
          const resolved = nextClient + nextContractor >= esc.juryRequired || nextContractor >= 3 || nextClient >= 3;
          return {
            ...esc,
            juryVotesForClient: nextClient,
            juryVotesForContractor: nextContractor,
            status: resolved ? 'Released' : esc.status,
          };
        })
      );
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Freelance Milestone Escrow &amp; Dispute Jury
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
              Smart-contract milestone custody backed by a 3-of-5 cryptographic peer arbitration jury.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {escrows.map((esc) => (
            <section
              key={esc.id}
              className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                    <Scale className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span className="font-mono">{esc.id}</span>
                    <span>·</span>
                    <span>{esc.asset}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-1">
                    {esc.projectTitle}
                  </h3>
                  <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
                    {esc.client} → {esc.contractor}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-mono tabular-nums text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {formatUsd(esc.amountUsd)}
                  </div>
                  <span
                    className={`inline-block mt-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      esc.status === 'Released'
                        ? 'bg-[#ECFDF5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400'
                        : esc.status === 'Disputed'
                        ? 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400'
                        : 'bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-400'
                    }`}
                  >
                    {esc.status}
                  </span>
                </div>
              </div>

              <div className="rounded-lg bg-[#F9FAFB] dark:bg-[#090D16] border border-[#E5E7EB] dark:border-[#1E293B] p-3 text-xs text-[#374151] dark:text-[#CBD5E1]">
                {esc.milestone}
              </div>

              {esc.status === 'Disputed' && (
                <div className="rounded-lg border border-amber-200 dark:border-amber-500/25 bg-amber-50/70 dark:bg-amber-500/10 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-amber-900 dark:text-amber-300">
                    <span className="inline-flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>Active 3-of-5 Jury Arbitration</span>
                    </span>
                    <span className="font-mono tabular-nums">
                      Client {esc.juryVotesForClient} : {esc.juryVotesForContractor} Contractor
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleVote(esc.id, 'client')}
                      className="flex-1 h-8 rounded-md border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] text-xs font-medium cursor-pointer"
                    >
                      Jury Vote: Refund Client
                    </button>
                    <button
                      type="button"
                      onClick={() => handleVote(esc.id, 'contractor')}
                      className="flex-1 h-8 rounded-md bg-[#2563EB] text-xs font-semibold text-white cursor-pointer"
                    >
                      Jury Vote: Release Contractor
                    </button>
                  </div>
                </div>
              )}

              {esc.status !== 'Released' && esc.status !== 'Disputed' && (
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setEscrows((prev) =>
                        prev.map((e) => (e.id === esc.id ? { ...e, status: 'Disputed' } : e))
                      )
                    }
                    className="h-9 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] px-3 text-xs font-medium text-[#4B5563] dark:text-[#CBD5E1] cursor-pointer"
                  >
                    Open Dispute
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEscrows((prev) =>
                        prev.map((e) => (e.id === esc.id ? { ...e, status: 'Released' } : e))
                      );
                      onNotifyActivity(`Escrow Released (${esc.contractor})`, esc.amountUsd);
                    }}
                    className="h-9 flex-1 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white cursor-pointer"
                  >
                    Approve &amp; Release Milestone
                  </button>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    );
  }

  if (activeModule === 'invoice-financing') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Tokenized B2B Invoice Financing
          </h2>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
            Unlock 85%–88% instant stablecoin liquidity against verified investment-grade receivables.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {invoices.map((inv) => {
            const advanceUsd = inv.faceValueUsd * (inv.advanceRatePct / 100);
            return (
              <section
                key={inv.id}
                className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[#6B7280]">
                      <FileSpreadsheet className="h-3.5 w-3.5 text-[#2563EB]" />
                      {inv.id}
                    </span>
                    <span className="font-mono font-semibold text-[#059669] dark:text-emerald-400">
                      Rating {inv.rating}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {inv.issuer}
                  </h3>
                  <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                    Debtor: <strong className="text-[#0F172A] dark:text-[#E2E8F0]">{inv.debtor}</strong>
                  </div>
                </div>

                <div className="space-y-2 border-t border-[#E5E7EB] dark:border-[#1E293B] pt-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#6B7280] dark:text-[#94A3B8]">Invoice Face Value</span>
                    <span className="font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {formatUsd(inv.faceValueUsd)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7280] dark:text-[#94A3B8]">
                      Instant Advance ({inv.advanceRatePct}%)
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {formatUsd(advanceUsd)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7280] dark:text-[#94A3B8]">Discount Yield / Maturity</span>
                    <span className="font-mono tabular-nums">
                      {inv.discountApyPct}% APY · {inv.dueDate}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={inv.status !== 'Available'}
                  onClick={() => {
                    setInvoices((prev) =>
                      prev.map((item) =>
                        item.id === inv.id ? { ...item, status: 'Financed' } : item
                      )
                    );
                    onNotifyActivity(`Invoice Advance (${inv.id})`, advanceUsd);
                  }}
                  className={`h-10 w-full rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    inv.status === 'Available'
                      ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                      : 'border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] text-[#059669] dark:text-emerald-400 cursor-default'
                  }`}
                >
                  {inv.status === 'Available'
                    ? `Finance Advance · ${formatUsd(advanceUsd)}`
                    : 'Financed & Active'}
                </button>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  // 11. Supply Chain Milestone Tracker
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
          Supply Chain Milestone &amp; Auto-Settlement Tracker
        </h2>
        <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
          Oracle-verified customs and port telemetry that automatically unlocks escrow upon delivery.
        </p>
      </div>

      <div className="space-y-4">
        {shipments.map((ship) => {
          const allVerified = ship.checkpoints.every((c) => c.verified);
          return (
            <section
              key={ship.id}
              className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                    <Truck className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span className="font-mono">{ship.id}</span>
                    <span>·</span>
                    <span>{ship.carrier}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-1">
                    {ship.title} ({ship.origin} → {ship.destination})
                  </h3>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-[11px] text-[#6B7280] dark:text-[#94A3B8]">Locked Escrow</div>
                    <div className="font-mono tabular-nums text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {formatUsd(ship.escrowValueUsd)}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={allVerified}
                    onClick={() => {
                      setShipments((prev) =>
                        prev.map((s) => {
                          if (s.id !== ship.id) return s;
                          const nextIdx = s.checkpoints.findIndex((c) => !c.verified);
                          if (nextIdx === -1) return s;
                          const updatedCps = s.checkpoints.map((cp, idx) =>
                            idx === nextIdx
                              ? {
                                  ...cp,
                                  verified: true,
                                  timestamp: `${new Date().toISOString().slice(0, 10)} Verified`,
                                }
                              : cp
                          );
                          if (nextIdx === s.checkpoints.length - 1) {
                            onNotifyActivity(`Supply Chain Escrow Released (${s.id})`, s.escrowValueUsd);
                          }
                          return { ...s, currentStep: nextIdx, checkpoints: updatedCps };
                        })
                      );
                    }}
                    className={`h-9 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      allVerified
                        ? 'bg-[#ECFDF5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400 cursor-default'
                        : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                    }`}
                  >
                    {allVerified ? 'Escrow Released' : 'Verify Next Checkpoint'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {ship.checkpoints.map((cp, idx) => (
                  <div
                    key={cp.label}
                    className={`rounded-lg border p-3.5 text-xs ${
                      cp.verified
                        ? 'border-[#059669]/30 bg-[#ECFDF5]/60 dark:bg-emerald-500/10'
                        : 'border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#090D16]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
                        Step 0{idx + 1}
                      </span>
                      {cp.verified && <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />}
                    </div>
                    <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{cp.label}</div>
                    <div className="font-mono text-[11px] text-[#6B7280] dark:text-[#94A3B8] mt-1">
                      {cp.timestamp}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
