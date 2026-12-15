import { useState } from 'react';
import { QrCode, Send, ArrowLeftRight, Repeat, Split, Scale } from 'lucide-react';
import {
  NetworkEnv,
  PaymentWorkflowRecord,
  PaymentsSubView,
  PreflightRequest,
} from '../../../types/qryntex';
import {
  CapabilityBadge,
  EmptyState,
  HonestBoundaryNotice,
  SectionHeader,
  TooltipHint,
} from '../DesignSystem';
import { RemittanceBreakdownChart } from '../Infographics';
import { formatUsd, truncateAddress } from '../../../utils/formatters';

interface PaymentsDivisionProps {
  subView: PaymentsSubView;
  onChangeSubView: (view: PaymentsSubView) => void;
  networkEnv: NetworkEnv;
  records: PaymentWorkflowRecord[];
  onAddRecord: (rec: PaymentWorkflowRecord) => void;
  onRequestPreflight: (req: PreflightRequest) => void;
  onOpenGuide: (guideId: string) => void;
}

export function PaymentsDivision({
  subView,
  onChangeSubView,
  networkEnv,
  records,
  onAddRecord,
  onRequestPreflight,
  onOpenGuide,
}: PaymentsDivisionProps) {
  const [qrRecipient, setQrRecipient] = useState('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
  const [qrLabel, setQrLabel] = useState('Northstar Design Studio');
  const [qrAmount, setQrAmount] = useState('250');
  const [qrMode, setQrMode] = useState<'testnet' | 'simulation'>('testnet');

  const [remitUsd, setRemitUsd] = useState('2500');
  const [remitCorridor, setRemitCorridor] = useState<'USD → EUR' | 'USD → GBP' | 'USD → INR'>('USD → EUR');

  const [escrowTitle, setEscrowTitle] = useState('Smart Contract Audit Milestone 1');
  const [escrowAmt, setEscrowAmt] = useState('1200');
  const [swapAmt, setSwapAmt] = useState('500');

  const [recurringVendor, setRecurringVendor] = useState('Base RPC Archive Node (Test)');
  const [recurringAmt, setRecurringAmt] = useState('120');

  const [splitTitle, setSplitTitle] = useState('Q4 Research Offsite Dinner');
  const [splitTotal, setSplitTotal] = useState('240');
  const [splitMembers, setSplitMembers] = useState('4');

  const isMainnetReadOnly = networkEnv === 'base-mainnet';

  const testnetCount = records.filter((r) => r.capability === 'TESTNET').length;
  const simCount = records.filter((r) => r.capability === 'SIMULATION').length;
  const localCount = records.filter((r) => r.capability === 'LOCAL').length;

  const triggerPaymentAction = (
    type: PaymentWorkflowRecord['type'],
    counterparty: string,
    amountLabel: string,
    asset: string,
    capability: PaymentWorkflowRecord['capability'],
    note: string
  ) => {
    const isTestnet = capability === 'TESTNET';
    if (isTestnet && isMainnetReadOnly) {
      onRequestPreflight({
        title: 'Base Mainnet is Read-Only',
        capability: 'READ ONLY',
        networkLabel: 'Base Mainnet (Read-Only)',
        summary:
          'Qryntex blocks write interactions on Base Mainnet. Switch to Base Sepolia in the environment selector or run this workflow as a Local Simulation.',
        parameters: [
          { label: 'Requested Action', value: type },
          { label: 'Counterparty', value: counterparty },
        ],
        estimatedCost: 'Blocked (Read-Only)',
        warnings: ['No Base Mainnet transactions can be submitted from Qryntex.'],
        confirmLabel: 'Understood',
        onConfirm: () => {},
      });
      return;
    }

    onRequestPreflight({
      title: `${type} Confirmation`,
      capability,
      networkLabel:
        capability === 'TESTNET'
          ? 'Base Sepolia Testnet (Experimental)'
          : 'Local Browser Simulation (No Chain Execution)',
      summary:
        capability === 'TESTNET'
          ? 'Review experimental Base Sepolia parameters carefully. Testnet tokens have zero monetary value.'
          : 'This action records an illustrative simulation locally in your browser. No real funds or external rails are used.',
      parameters: [
        { label: 'Workflow Type', value: type },
        { label: 'Counterparty', value: counterparty },
        { label: 'Amount & Asset', value: `${amountLabel} (${asset})` },
        { label: 'Storage / Rail', value: capability === 'TESTNET' ? 'Base Sepolia' : 'Browser Local' },
      ],
      estimatedCost: capability === 'TESTNET' ? '~0.0001 Sepolia ETH (Testnet)' : '$0.00 (Simulation)',
      warnings: [
        'Qryntex is not a bank, payment processor, or licensed money transmitter.',
        capability === 'TESTNET'
          ? 'Base Sepolia assets are experimental and have no intended financial value.'
          : 'Simulation figures are illustrative and do not reflect live banking or FX settlement.',
      ],
      confirmLabel: capability === 'TESTNET' ? 'Confirm Testnet Preview' : 'Save Simulation Record',
      onConfirm: () => {
        onAddRecord({
          id: `PAY-${Math.floor(3045 + Math.random() * 500)}`,
          type,
          counterparty,
          amountLabel,
          asset,
          capability,
          networkOrStorage: capability === 'TESTNET' ? 'Base Sepolia' : 'Browser Local',
          status: capability === 'TESTNET' ? 'Testnet Confirmed' : 'Simulated',
          timestamp: `${new Date().toISOString().slice(0, 10)} ${new Date().toISOString().slice(11, 16)} UTC`,
          note,
        });
      },
    });
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="01. Payments · Experimentation & Workflow Division"
        description="Test QR requests, P2P previews, illustrative remittance spread comparisons, recurring obligation records, split bills, and Base Sepolia milestone escrows."
        capability={subView === 'qr-p2p' || subView === 'escrow-recurring' ? 'TESTNET' : 'SIMULATION'}
        context="Distinguishes Local Simulation vs Base Sepolia Testnet"
        guideId="payments-workflow"
        onOpenGuide={onOpenGuide}
      />

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-3">
        {[
          { id: 'overview', label: 'Payments Overview' },
          { id: 'qr-p2p', label: 'QR, P2P & Checkout' },
          { id: 'remittance-sim', label: 'Transfer & Remit Simulator' },
          { id: 'escrow-recurring', label: 'Escrow, Recurring, Split & Swap' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubView(tab.id as PaymentsSubView)}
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
        title="No Live Banking or Fiat Rails"
        body="Payments in Qryntex operate strictly as browser simulations or Base Sepolia experimental testnet workflows. Do not use this preview for live commercial settlement."
      />

      {subView === 'overview' && (
        <div className="space-y-6">
          {/* Workflow Mix Breakdown Infographic */}
          <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Payment Activity Composition
                </h2>
                <p className="text-xs text-[#64748B]">
                  Proportion of Base Sepolia testnet previews vs local FX simulations vs local obligation drafts
                </p>
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#3B82F6]">
                {records.length} Total Entries
              </span>
            </div>

            <div className="h-3 w-full rounded-md overflow-hidden flex bg-[#E2E8F0] dark:bg-[#1E293B]">
              <div style={{ width: `${(testnetCount / Math.max(1, records.length)) * 100}%` }} className="bg-[#2563EB]" title="Base Sepolia Testnet" />
              <div style={{ width: `${(simCount / Math.max(1, records.length)) * 100}%` }} className="bg-violet-500" title="Local Simulation" />
              <div style={{ width: `${(localCount / Math.max(1, records.length)) * 100}%` }} className="bg-[#14B8A6]" title="Browser Local Record" />
            </div>

            <div className="flex flex-wrap gap-6 text-xs font-mono tabular-nums text-[#475569] dark:text-[#94A3B8]">
              <span>Base Sepolia Testnet: <strong className="text-[#3B82F6]">{testnetCount}</strong></span>
              <span>FX / Remit Simulation: <strong className="text-violet-500">{simCount}</strong></span>
              <span>Local Records: <strong className="text-[#14B8A6]">{localCount}</strong></span>
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'QR & P2P Requests', cap: 'TESTNET' as const, view: 'qr-p2p' as const, desc: 'Generate request QR & test Base Sepolia transfers' },
              { title: 'Remittance Fee Model', cap: 'SIMULATION' as const, view: 'remittance-sim' as const, desc: 'Illustrative FX spread & fee decomposition' },
              { title: 'Milestone Escrow & Swap', cap: 'TESTNET' as const, view: 'escrow-recurring' as const, desc: 'Conditional escrow & testnet swap preflight' },
              { title: 'Recurring & Split Bills', cap: 'LOCAL' as const, view: 'escrow-recurring' as const, desc: 'Browser-local obligation & group split logs' },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onChangeSubView(card.view)}
                className="text-left rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] hover:border-[#3B82F6] p-5 space-y-2 cursor-pointer"
              >
                <CapabilityBadge status={card.cap} />
                <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {card.title}
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{card.desc}</p>
              </button>
            ))}
          </div>

          <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Payment &amp; Simulation Activity Ledger
              </h2>
            </div>
            {records.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  title="No payment workflows recorded yet"
                  explanation="Create a QR request, remittance simulation, or escrow test to see entries appear here."
                  actionLabel="Open QR & P2P Workflow"
                  onAction={() => onChangeSubView('qr-p2p')}
                />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] text-[11px] font-semibold text-[#64748B]">
                      <th className="py-3 pl-6 pr-3">Workflow</th>
                      <th className="py-3 px-3">Counterparty</th>
                      <th className="py-3 px-3">Capability</th>
                      <th className="py-3 px-3 text-right">Amount</th>
                      <th className="py-3 pl-3 pr-6 text-right">Status &amp; Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
                    {records.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#111A2E]/40">
                        <td className="py-3.5 pl-6 pr-3">
                          <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{r.type}</div>
                          <div className="font-mono text-[11px] text-[#64748B]">{r.id} · {r.note}</div>
                        </td>
                        <td className="py-3.5 px-3 text-[#334155] dark:text-[#CBD5E1]">{r.counterparty}</td>
                        <td className="py-3.5 px-3">
                          <CapabilityBadge status={r.capability} context={r.networkOrStorage} />
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono tabular-nums font-semibold">
                          {r.amountLabel}
                        </td>
                        <td className="py-3.5 pl-3 pr-6 text-right">
                          <div className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">{r.status}</div>
                          <div className="font-mono text-[11px] text-[#64748B]">{r.timestamp}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {subView === 'qr-p2p' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                P2P Request &amp; Checkout Preview
              </h2>
              <CapabilityBadge status={qrMode === 'testnet' ? 'TESTNET' : 'SIMULATION'} />
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#F1F5F9] dark:bg-[#060911] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setQrMode('testnet')}
                className={`rounded-md py-1.5 whitespace-nowrap cursor-pointer ${
                  qrMode === 'testnet' ? 'bg-[#2563EB] text-white' : 'text-[#64748B]'
                }`}
              >
                Base Sepolia Testnet
              </button>
              <button
                type="button"
                onClick={() => setQrMode('simulation')}
                className={`rounded-md py-1.5 whitespace-nowrap cursor-pointer ${
                  qrMode === 'simulation' ? 'bg-violet-600 text-white' : 'text-[#64748B]'
                }`}
              >
                Local Simulation
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                  Counterparty Label
                  <TooltipHint text="Human-readable name for the recipient record in your activity table." />
                </label>
                <input
                  type="text"
                  value={qrLabel}
                  onChange={(e) => setQrLabel(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                  Destination Address (0x...)
                  <TooltipHint text="Public EVM address on Base Sepolia. Never enter private keys or seed phrases." />
                </label>
                <input
                  type="text"
                  value={qrRecipient}
                  onChange={(e) => setQrRecipient(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-medium text-[#334155] dark:text-[#CBD5E1] mb-1">
                  Experimental Amount (QRYN-test)
                </label>
                <input
                  type="number"
                  value={qrAmount}
                  onChange={(e) => setQrAmount(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono tabular-nums text-sm font-semibold"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                triggerPaymentAction(
                  'P2P Transfer',
                  qrLabel,
                  `${qrAmount} QRYN-test`,
                  'QRYN-test',
                  qrMode === 'testnet' ? 'TESTNET' : 'SIMULATION',
                  `Destination ${truncateAddress(qrRecipient)}`
                )
              }
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Review Preflight &amp; Confirm</span>
            </button>
          </section>

          <section className="lg:col-span-5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              <QrCode className="h-4 w-4 text-[#3B82F6]" />
              <span>Checkout &amp; QR Payload Inspector</span>
            </div>

            <div className="mx-auto rounded-xl border border-[#E2E8F0] bg-white p-4">
              <svg viewBox="0 0 120 120" className="h-36 w-36 text-[#0F172A]">
                <rect width="120" height="120" fill="#FFFFFF" />
                <rect x="8" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="17" y="17" width="10" height="10" fill="currentColor" />
                <rect x="84" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="93" y="17" width="10" height="10" fill="currentColor" />
                <rect x="8" y="84" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="17" y="93" width="10" height="10" fill="currentColor" />
                <path
                  d="M48 12h10v12H48zM66 12h10v8H66zM46 32h22v10H46zM12 48h14v8H12zM32 46h12v16H32zM54 50h14v14H54zM78 48h14v12H78zM98 48h14v10H98zM48 70h16v8H48zM74 68h10v16H74zM92 68h20v10H92zM48 88h12v20H48zM68 92h14v8H68zM92 88h20v20H92v-8h10v-4H92z"
                  fill="currentColor"
                />
              </svg>
            </div>

            {/* Detailed Payload Metadata */}
            <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] border-t border-[#E2E8F0] dark:border-[#1E293B] text-[11.5px]">
              <div className="flex justify-between py-2">
                <span className="text-[#64748B]">Chain Target</span>
                <span className="font-mono font-medium">
                  {qrMode === 'testnet' ? 'Base Sepolia (84532)' : 'Local Simulator'}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[#64748B]">Recipient</span>
                <span className="font-mono">{truncateAddress(qrRecipient)}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[#64748B]">Payload Value</span>
                <span className="font-mono font-semibold text-[#3B82F6]">{qrAmount} QRYN-test ($0.00)</span>
              </div>
            </div>
          </section>
        </div>
      )}

      {subView === 'remittance-sim' && (
        <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Cross-Border Transfer &amp; Remittance Cost Simulator
                </h2>
                <CapabilityBadge status="SIMULATION" context="Illustrative Model Only" />
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                Compare illustrative FX spreads across correspondent wires vs tokenized clearing models. No live fiat rails are connected.
              </p>
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                value={remitUsd}
                onChange={(e) => setRemitUsd(e.target.value)}
                className="h-9 w-32 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono text-xs"
              />
              <select
                value={remitCorridor}
                onChange={(e) => setRemitCorridor(e.target.value as typeof remitCorridor)}
                className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 text-xs"
              >
                <option value="USD → EUR">USD → EUR</option>
                <option value="USD → GBP">USD → GBP</option>
                <option value="USD → INR">USD → INR</option>
              </select>
            </div>
          </div>

          {/* Interactive Stacked Horizontal Breakdown Infographic */}
          <RemittanceBreakdownChart amountUsd={parseFloat(remitUsd) || 0} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Tokenized Rail Model (Illustrative)', bps: 5, flat: 0.25, eta: 'Seconds (Sim)' },
              { name: 'Digital Fintech Benchmark (Sample)', bps: 42, flat: 4.15, eta: '4–12 hrs (Sample)' },
              { name: 'Traditional Wire Benchmark (Sample)', bps: 260, flat: 35, eta: '2–4 days (Sample)' },
            ].map((m, idx) => {
              const amt = Math.max(0, parseFloat(remitUsd) || 0);
              const fee = m.flat + (amt * m.bps) / 10000;
              return (
                <div
                  key={m.name}
                  className={`rounded-lg border p-4 space-y-2 ${
                    idx === 0
                      ? 'border-[#3B82F6]/40 bg-[#2563EB]/6'
                      : 'border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911]'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{m.name}</div>
                  <div className="font-mono tabular-nums text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    Est. Cost: {formatUsd(fee)}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    Spread: {m.bps} bps · Flat: {formatUsd(m.flat)} · {m.eta}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              triggerPaymentAction(
                'Remittance Sim',
                `Corridor ${remitCorridor}`,
                `$${remitUsd} (Sim)`,
                'Simulated USD',
                'SIMULATION',
                'Illustrative remittance fee model saved'
              )
            }
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-4 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
          >
            <span>Log Remittance Simulation</span>
          </button>
        </section>
      )}

      {subView === 'escrow-recurring' && (
        <div className="space-y-6">
          {/* Escrow State Flow Infographic */}
          <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Milestone Escrow State Machine (Base Sepolia Experimental)
              </div>
              <CapabilityBadge status="TESTNET" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {[
                { step: '01. Lock Testnet Deposit', detail: 'Preflight checks exact USDC-test cap' },
                { step: '02. Deliverable Submitted', detail: 'Contractor attaches evidence digest' },
                { step: '03. Mutual Sign-Off', detail: 'Both parties confirm milestone scope' },
                { step: '04. Escrow Released', detail: 'Contract unlocks testnet tokens' },
              ].map((s) => (
                <div key={s.step} className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] border border-[#E2E8F0] dark:border-[#1E293B] p-3 space-y-1">
                  <div className="font-semibold text-[#3B82F6]">{s.step}</div>
                  <div className="text-[11px] text-[#64748B]">{s.detail}</div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Scale className="h-4 w-4 text-[#3B82F6]" />
                  <span>Milestone Escrow Experiment</span>
                </div>
                <CapabilityBadge status="TESTNET" />
              </div>
              <input
                type="text"
                value={escrowTitle}
                onChange={(e) => setEscrowTitle(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 text-xs"
              />
              <input
                type="number"
                value={escrowAmt}
                onChange={(e) => setEscrowAmt(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  triggerPaymentAction(
                    'Milestone Escrow',
                    escrowTitle,
                    `${escrowAmt} USDC-test`,
                    'USDC-test',
                    'TESTNET',
                    'Base Sepolia experimental escrow lock'
                  )
                }
                className="h-9 w-full rounded-lg bg-[#2563EB] text-xs font-semibold text-white cursor-pointer"
              >
                Preflight Testnet Escrow
              </button>
            </section>

            <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ArrowLeftRight className="h-4 w-4 text-[#14B8A6]" />
                  <span>Swap &amp; Liquidity Experiment</span>
                </div>
                <CapabilityBadge status="TESTNET" />
              </div>
              <div className="text-xs text-[#64748B]">
                Swap QRYN-test → USDC-test on Base Sepolia experimental pool (illustrative ratio 1 QRYN-test = 1.00 USDC-test).
              </div>
              <input
                type="number"
                value={swapAmt}
                onChange={(e) => setSwapAmt(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  triggerPaymentAction(
                    'DEX Experiment',
                    'Base Sepolia Test Pool',
                    `${swapAmt} QRYN-test → USDC-test`,
                    'QRYN-test',
                    'TESTNET',
                    'Experimental swap preflight'
                  )
                }
                className="h-9 w-full rounded-lg bg-[#2563EB] text-xs font-semibold text-white cursor-pointer"
              >
                Preflight Testnet Swap
              </button>
            </section>

            <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Repeat className="h-4 w-4 text-violet-500" />
                  <span>Recurring Payment Obligation</span>
                </div>
                <CapabilityBadge status="LOCAL" />
              </div>
              <input
                type="text"
                value={recurringVendor}
                onChange={(e) => setRecurringVendor(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 text-xs"
              />
              <input
                type="number"
                value={recurringAmt}
                onChange={(e) => setRecurringAmt(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  triggerPaymentAction(
                    'Recurring Obligation',
                    recurringVendor,
                    `$${recurringAmt}/mo (Local)`,
                    'Local Record',
                    'LOCAL',
                    'Saved recurring obligation reminder locally'
                  )
                }
                className="h-9 w-full rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold cursor-pointer"
              >
                Save Local Obligation Record
              </button>
            </section>

            <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Split className="h-4 w-4 text-amber-500" />
                  <span>Split Bills &amp; Group Record</span>
                </div>
                <CapabilityBadge status="LOCAL" />
              </div>
              <input
                type="text"
                value={splitTitle}
                onChange={(e) => setSplitTitle(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={splitTotal}
                  onChange={(e) => setSplitTotal(e.target.value)}
                  placeholder="Total"
                  className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono text-xs"
                />
                <input
                  type="number"
                  value={splitMembers}
                  onChange={(e) => setSplitMembers(e.target.value)}
                  placeholder="Members"
                  className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono text-xs"
                />
              </div>
              <div className="text-[11px] font-mono text-[#64748B]">
                Per member share:{' '}
                <strong className="text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatUsd((parseFloat(splitTotal) || 0) / Math.max(1, parseInt(splitMembers, 10) || 1))}
                </strong>
              </div>
              <button
                type="button"
                onClick={() =>
                  triggerPaymentAction(
                    'Split Bill',
                    `${splitTitle} (${splitMembers} members)`,
                    `$${splitTotal} (Local)`,
                    'Local Record',
                    'LOCAL',
                    `${formatUsd((parseFloat(splitTotal) || 0) / Math.max(1, parseInt(splitMembers, 10) || 1))} per member`
                  )
                }
                className="h-9 w-full rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] text-xs font-semibold cursor-pointer"
              >
                Record Local Split Bill
              </button>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
