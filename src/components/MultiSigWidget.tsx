import { useState } from 'react';
import { Check, X, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { MultiSigProposal } from '../types/treasury';
import { formatUsd, truncateAddress } from '../utils/formatters';

interface MultiSigWidgetProps {
  proposals: MultiSigProposal[];
  onApprove: (proposalId: string) => void;
  onReject: (proposalId: string) => void;
}

export function MultiSigWidget({ proposals, onApprove, onReject }: MultiSigWidgetProps) {
  const [expandedId, setExpandedId] = useState<string | null>(proposals[0]?.id ?? null);

  return (
    <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-5 sm:p-6 flex flex-col">
      <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div>
          <h2 className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Multi-Sig Pending Approvals
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
            {proposals.length} {proposals.length === 1 ? 'proposal' : 'proposals'} awaiting quorum
          </p>
        </div>
        <span className="font-mono tabular-nums text-xs font-semibold text-[#2563EB] dark:text-[#A5B4FC]">
          {proposals.length} Open
        </span>
      </div>

      {proposals.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-10 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-3">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
            Quorum Queue Clear
          </p>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 max-w-[240px]">
            All multi-signature treasury transfers have been executed or resolved.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] flex-1">
          {proposals.map((proposal) => {
            const isExpanded = expandedId === proposal.id;
            const progressPct = Math.round(
              (proposal.approvalsCurrent / proposal.approvalsRequired) * 100
            );
            return (
              <div key={proposal.id} className="py-4 first:pt-4 last:pb-0 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <span className="font-mono">{proposal.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{proposal.rail}</span>
                      <span aria-hidden="true">·</span>
                      <span>Expires {proposal.expiresIn}</span>
                    </div>
                    <h3 className="text-[13.5px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-0.5 truncate">
                      {proposal.title}
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5 truncate">
                      {proposal.recipientName}{' '}
                      <span className="font-mono text-[11px]">
                        ({truncateAddress(proposal.recipientAddress)})
                      </span>
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono tabular-nums text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {formatUsd(proposal.amountUsd)}
                    </div>
                    <div className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      {proposal.asset}
                    </div>
                  </div>
                </div>

                {/* Quorum Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#64748B] dark:text-[#94A3B8]">
                      {proposal.riskNote}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#2563EB] dark:text-[#A5B4FC]">
                      {proposal.approvalsCurrent}/{proposal.approvalsRequired} signed
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#F1F5F9] dark:bg-[#1E293B] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : proposal.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] cursor-pointer"
                  >
                    <span>Signers</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onReject(proposal.id)}
                      className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E2E8F0] dark:border-[#1E293B] px-2.5 text-xs font-medium text-[#64748B] hover:text-red-600 hover:border-red-200 dark:text-[#94A3B8] dark:hover:text-red-400 dark:hover:border-red-500/30 transition-colors cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Reject</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onApprove(proposal.id)}
                      className="inline-flex h-8 items-center gap-1 rounded-md bg-[#2563EB] hover:bg-[#4338CA] px-3 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>
                        {proposal.approvalsCurrent + 1 >= proposal.approvalsRequired
                          ? 'Sign & Execute'
                          : 'Sign'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Expandable Signers List */}
                {isExpanded && (
                  <div className="pt-2 border-t border-dashed border-[#E2E8F0] dark:border-[#1E293B] space-y-1.5">
                    {proposal.signers.map((signer) => (
                      <div
                        key={signer.name}
                        className="flex items-center justify-between text-[11.5px]"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-medium text-[#0F172A] dark:text-[#E2E8F0] truncate">
                            {signer.name}
                          </span>
                          <span className="text-[#94A3B8]">·</span>
                          <span className="text-[#64748B] dark:text-[#94A3B8] truncate">
                            {signer.role}
                          </span>
                        </div>
                        <span
                          className={`font-mono shrink-0 ${
                            signer.signed
                              ? 'text-[#16A34A] dark:text-emerald-400'
                              : 'text-[#94A3B8] dark:text-[#64748B]'
                          }`}
                        >
                          {signer.signed ? `Signed ${signer.signedAt ?? ''}` : 'Awaiting'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
