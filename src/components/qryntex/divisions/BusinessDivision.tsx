import { useState } from 'react';
import { ArrowRight, Plus, CheckCircle2, FileText, PackageCheck } from 'lucide-react';
import {
  BusinessSubView,
  DealFlowRecord,
  DealFlowStage,
  DivisionId,
} from '../../../types/qryntex';
import {
  CapabilityBadge,
  EmptyState,
  HonestBoundaryNotice,
  SectionHeader,
  TooltipHint,
} from '../DesignSystem';
import { DealFlowFunnelChart } from '../Infographics';
import { formatUsd, truncateAddress } from '../../../utils/formatters';

interface BusinessDivisionProps {
  subView: BusinessSubView;
  onChangeSubView: (view: BusinessSubView) => void;
  deals: DealFlowRecord[];
  onCreateDeal: (deal: DealFlowRecord) => void;
  onAdvanceDeal: (dealId: string, evidenceNote?: string) => void;
  onOpenGuide: (guideId: string) => void;
  onNavigate: (division: DivisionId, subView?: string) => void;
}

const DEALFLOW_STAGES: DealFlowStage[] = [
  'Counterparty',
  'Work / RFQ',
  'Quotation',
  'Purchase Order',
  'Delivery',
  'Evidence',
  'Invoice',
  'Reconciliation',
];

export function BusinessDivision({
  subView,
  onChangeSubView,
  deals,
  onCreateDeal,
  onAdvanceDeal,
  onOpenGuide,
  onNavigate,
}: BusinessDivisionProps) {
  const [newTitle, setNewTitle] = useState('');
  const [newCounterparty, setNewCounterparty] = useState('');
  const [newAmount, setNewAmount] = useState('4500');
  const [stageFilter, setStageFilter] = useState<'ALL' | DealFlowStage>('ALL');
  const [evidenceInput, setEvidenceInput] = useState<Record<string, string>>({});

  const totalPipelineUsd = deals.reduce((s, d) => s + d.amountUsd, 0);
  const reconciledUsd = deals.filter((d) => d.reconciled).reduce((s, d) => s + d.amountUsd, 0);

  const visibleDeals =
    stageFilter === 'ALL' ? deals : deals.filter((d) => d.stage === stageFilter);

  const handleAddDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCounterparty.trim()) return;
    const idNum = Math.floor(109 + Math.random() * 800);
    onCreateDeal({
      id: `DF-${idNum}`,
      title: newTitle.trim(),
      counterparty: newCounterparty.trim(),
      counterpartyAddress: '0x4E5b2e1dc63F6b91cb6Cd759936495434C7e972F',
      stage: 'Counterparty',
      amountUsd: Math.max(100, parseFloat(newAmount) || 0),
      asset: 'USDC-test',
      rfqRef: `RFQ-2026-0${idNum}`,
      quoteRef: 'Pending',
      poRef: 'Pending',
      deliveryRef: 'Pending',
      evidenceNote: 'Awaiting delivery verification',
      invoiceRef: 'Pending',
      reconciled: false,
      updatedAt: `${new Date().toISOString().slice(0, 10)} ${new Date().toISOString().slice(11, 16)} UTC`,
    });
    setNewTitle('');
    setNewCounterparty('');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="02. Business · DealFlow & Operations Division"
        description="Trace connected commercial records from Counterparty onboarding through RFQ, Quotation, Purchase Order, Delivery Evidence, Invoice, and Reconciliation."
        capability="LOCAL"
        context="Browser Local Records · Not a statutory ERP or payroll processor"
        guideId="business-dealflow"
        onOpenGuide={onOpenGuide}
      />

      <div className="flex flex-wrap gap-1.5 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-3">
        {[
          { id: 'overview', label: 'Business Overview' },
          { id: 'dealflow', label: 'DealFlow Lifecycle (8 Stages)' },
          { id: 'procurement-invoices', label: 'Invoices, Procurement & Payroll' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubView(tab.id as BusinessSubView)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subView === tab.id
                ? 'bg-[#2563EB] text-white'
                : 'border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] text-[#475569] dark:text-[#94A3B8]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <HonestBoundaryNotice
        title="Workflow Relationship Preview"
        body="This workspace demonstrates how procurement, delivery evidence, and invoicing connect cleanly. It does not file taxes, replace statutory accounting ERPs, or settle live commercial banking."
      />

      {subView === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5">
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>SME Treasury Context</span>
                <CapabilityBadge status="LOCAL" />
              </div>
              <div className="mt-2 font-mono tabular-nums text-2xl font-semibold">
                {formatUsd(totalPipelineUsd)}
              </div>
              <div className="text-xs text-[#64748B] mt-1">
                Tracked experimental DealFlow commitments
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5">
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>Reconciled Volume</span>
                <CapabilityBadge status="LOCAL" />
              </div>
              <div className="mt-2 font-mono tabular-nums text-2xl font-semibold text-[#14B8A6]">
                {formatUsd(reconciledUsd)}
              </div>
              <div className="text-xs text-[#64748B] mt-1">
                Verified delivery evidence + invoice matched
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 flex flex-col justify-between">
              <div className="text-xs text-[#64748B]">Cross-Division Safety Link</div>
              <p className="text-xs text-[#334155] dark:text-[#CBD5E1] mt-1">
                Inspect counterparty wallet allowances before running Base Sepolia settlements.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('identity-trust', 'permissions')}
                className="mt-3 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline text-left cursor-pointer"
              >
                Open Allowance Inspector →
              </button>
            </div>
          </div>

          <DealFlowFunnelChart deals={deals} stages={DEALFLOW_STAGES} />
        </div>
      )}

      {subView === 'dealflow' && (
        <div className="space-y-6">
          <DealFlowFunnelChart deals={deals} stages={DEALFLOW_STAGES} />

          {/* Create DealFlow Record */}
          <form
            onSubmit={handleAddDeal}
            className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
          >
            <div className="sm:col-span-4">
              <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                Engagement / Work Title
                <TooltipHint text="Short description of the service, shipment, or procurement scope." />
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Base Indexer Node Setup"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 text-xs"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                Counterparty / Supplier
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Meridian Labs Partner"
                value={newCounterparty}
                onChange={(e) => setNewCounterparty(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                Est. Value (USD)
              </label>
              <input
                type="number"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Create Deal</span>
              </button>
            </div>
          </form>

          {/* Fast Stage Filter Bar */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(['ALL', ...DEALFLOW_STAGES] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                  stageFilter === st
                    ? 'bg-[#2563EB] text-white'
                    : 'border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] text-[#64748B]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {visibleDeals.length === 0 ? (
            <EmptyState
              title="No DealFlow records in this stage"
              explanation="Select ALL stages or advance an earlier record to inspect engagements here."
              actionLabel="Show All Deals"
              onAction={() => setStageFilter('ALL')}
            />
          ) : (
            <div className="space-y-4">
              {visibleDeals.map((deal) => {
                const stageIdx = DEALFLOW_STAGES.indexOf(deal.stage);
                const isComplete = deal.stage === 'Reconciliation';
                return (
                  <section
                    key={deal.id}
                    className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#64748B]">
                          <span className="font-mono">{deal.id}</span>
                          <span aria-hidden="true">·</span>
                          <span>{deal.counterparty}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{truncateAddress(deal.counterpartyAddress)}</span>
                        </div>
                        <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
                          {deal.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right font-mono tabular-nums">
                          <div className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            {formatUsd(deal.amountUsd)}
                          </div>
                          <div className="text-[11px] text-[#64748B]">{deal.asset}</div>
                        </div>
                        <CapabilityBadge status={isComplete ? 'LIVE' : 'LOCAL'} context={deal.stage} />
                      </div>
                    </div>

                    <div className="grid grid-cols-4 lg:grid-cols-8 gap-1.5">
                      {DEALFLOW_STAGES.map((st, idx) => (
                        <div
                          key={st}
                          className={`rounded px-2 py-1.5 text-center text-[10.5px] font-medium ${
                            idx < stageIdx || (isComplete && idx === stageIdx)
                              ? 'bg-teal-500/15 text-teal-700 dark:text-teal-300'
                              : idx === stageIdx
                              ? 'bg-[#2563EB] text-white font-semibold'
                              : 'bg-[#F1F5F9] dark:bg-[#060911] text-[#64748B]'
                          }`}
                        >
                          {st}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 rounded-lg bg-[#F8FAFC] dark:bg-[#060911] p-3 text-[11px]">
                      <div>
                        <span className="text-[#64748B]">RFQ: </span>
                        <span className="font-mono font-medium">{deal.rfqRef}</span>
                      </div>
                      <div>
                        <span className="text-[#64748B]">Quote: </span>
                        <span className="font-mono font-medium">{deal.quoteRef}</span>
                      </div>
                      <div>
                        <span className="text-[#64748B]">PO: </span>
                        <span className="font-mono font-medium">{deal.poRef}</span>
                      </div>
                      <div>
                        <span className="text-[#64748B]">Delivery: </span>
                        <span className="font-mono font-medium">{deal.deliveryRef}</span>
                      </div>
                      <div>
                        <span className="text-[#64748B]">Invoice: </span>
                        <span className="font-mono font-medium">{deal.invoiceRef}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <div className="flex-1 flex items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                        <PackageCheck className="h-4 w-4 text-[#14B8A6] shrink-0" />
                        <span>Evidence: {deal.evidenceNote}</span>
                      </div>

                      {!isComplete ? (
                        <div className="flex items-center gap-2">
                          {deal.stage === 'Delivery' && (
                            <input
                              type="text"
                              placeholder="Add delivery evidence note..."
                              value={evidenceInput[deal.id] ?? ''}
                              onChange={(e) =>
                                setEvidenceInput((prev) => ({ ...prev, [deal.id]: e.target.value }))
                              }
                              className="h-8 w-48 rounded-md border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-2.5 text-xs"
                            />
                          )}
                          <button
                            type="button"
                            onClick={() => onAdvanceDeal(deal.id, evidenceInput[deal.id])}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-3 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                          >
                            <span>Advance to {DEALFLOW_STAGES[stageIdx + 1]}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14B8A6]">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Lifecycle Reconciled</span>
                        </span>
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      )}

      {subView === 'procurement-invoices' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#3B82F6]" />
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Connected Invoices, Purchase Orders &amp; Delivery Returns
                </h2>
              </div>
              <CapabilityBadge status="LOCAL" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] text-[11px] font-semibold text-[#64748B]">
                    <th className="py-3 pl-6 pr-3">Deal &amp; Counterparty</th>
                    <th className="py-3 px-3">PO / RFQ</th>
                    <th className="py-3 px-3">Invoice Ref</th>
                    <th className="py-3 px-3 text-right">Amount</th>
                    <th className="py-3 pl-3 pr-6 text-right">Reconciliation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
                  {deals.map((d) => (
                    <tr key={d.id}>
                      <td className="py-3.5 pl-6 pr-3">
                        <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{d.counterparty}</div>
                        <div className="text-[#64748B]">{d.title}</div>
                      </td>
                      <td className="py-3.5 px-3 font-mono">{d.poRef} · {d.rfqRef}</td>
                      <td className="py-3.5 px-3 font-mono">{d.invoiceRef}</td>
                      <td className="py-3.5 px-3 text-right font-mono tabular-nums font-semibold">
                        {formatUsd(d.amountUsd)}
                      </td>
                      <td className="py-3.5 pl-3 pr-6 text-right">
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            d.reconciled
                              ? 'text-teal-700 dark:text-teal-300'
                              : 'text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {d.reconciled ? 'Reconciled' : d.stage}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Contractor &amp; Payroll Workflow Records (Sample)
              </h3>
              <CapabilityBadge status="SIMULATION" context="Illustrative HR Workflow" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {[
                { name: 'Liam O’Connor (Ireland)', role: 'Protocol Engineering', amount: '$6,800 (Sim)', status: 'Verified Work Log' },
                { name: 'Sofia Lindqvist (Sweden)', role: 'Cryptography Advisor', amount: '$5,400 (Sim)', status: 'Awaiting Invoice' },
                { name: 'Aarav Mehta (India)', role: 'Frontend Architecture', amount: '$4,200 (Sim)', status: 'Reconciled' },
              ].map((w) => (
                <div key={w.name} className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] p-4 space-y-1 border border-[#E2E8F0] dark:border-[#1E293B]">
                  <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{w.name}</div>
                  <div className="text-[#64748B]">{w.role}</div>
                  <div className="font-mono font-semibold text-[#3B82F6] pt-1">{w.amount} · {w.status}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
