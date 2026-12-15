import { useState } from 'react';
import {
  Network,
  FileSearch,
  Database,
  FlaskConical,
  Plus,
  Coins,
  HelpCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  EvidenceNode,
  IntelligenceSubView,
  NetworkEnv,
  PreflightRequest,
  ResearchBrief,
} from '../../../types/qryntex';
import { EVIDENCE_EDGES, EVIDENCE_NODES } from '../../../data/qryntexData';
import {
  CapabilityBadge,
  DataSourceBanner,
  HonestBoundaryNotice,
  SectionHeader,
} from '../DesignSystem';

interface IntelligenceDivisionProps {
  subView: IntelligenceSubView;
  onChangeSubView: (view: IntelligenceSubView) => void;
  networkEnv: NetworkEnv;
  briefs: ResearchBrief[];
  onAddBrief: (brief: ResearchBrief) => void;
  qryntexTestBalance: number;
  onMintTestTokens: (amount: number) => void;
  onRequestPreflight: (req: PreflightRequest) => void;
  onOpenGuide: (guideId: string) => void;
}

export function IntelligenceDivision({
  subView,
  onChangeSubView,
  networkEnv,
  briefs,
  onAddBrief,
  qryntexTestBalance,
  onMintTestTokens,
  onRequestPreflight,
  onOpenGuide,
}: IntelligenceDivisionProps) {
  const [selectedNode, setSelectedNode] = useState<EvidenceNode>(EVIDENCE_NODES[0]);
  const [briefTitle, setBriefTitle] = useState('');
  const [briefTopic, setBriefTopic] = useState('Base Protocol Diligence');
  const [briefObs, setBriefObs] = useState('');
  const [briefQuestions, setBriefQuestions] = useState('');
  const [mintAmt, setMintAmt] = useState('500');

  const isMainnetRO = networkEnv === 'base-mainnet';

  const sourceBackedCount = EVIDENCE_NODES.filter((n) => n.observationKind === 'Source-Backed').length;
  const aiCount = EVIDENCE_NODES.filter((n) => n.observationKind === 'AI Synthesis').length;
  const questionCount = EVIDENCE_NODES.filter((n) => n.observationKind === 'Open Question').length;
  const totalNodes = EVIDENCE_NODES.length || 1;

  const handleCreateBrief = (e: React.FormEvent) => {
    e.preventDefault();
    if (!briefTitle.trim() || !briefObs.trim()) return;
    onAddBrief({
      id: `RB-${Math.floor(22 + Math.random() * 70)}`,
      title: briefTitle.trim(),
      projectOrTopic: briefTopic,
      confidence: 'Moderate',
      observations: briefObs.trim(),
      openQuestions: briefQuestions.trim() || 'Pending primary document verification.',
      updatedAt: `${new Date().toISOString().slice(0, 10)} ${new Date().toISOString().slice(11, 16)} UTC`,
    });
    setBriefTitle('');
    setBriefObs('');
    setBriefQuestions('');
  };

  const handleMintPreflight = () => {
    const qty = Math.max(10, Math.min(5000, parseFloat(mintAmt) || 500));
    if (isMainnetRO) {
      onRequestPreflight({
        title: 'Test Token Studio Blocked on Base Mainnet',
        capability: 'READ ONLY',
        networkLabel: 'Base Mainnet (Read-Only)',
        summary:
          'QRYN-test minting only operates on Base Sepolia. Switch to Base Sepolia in the environment selector to request experimental test tokens.',
        parameters: [{ label: 'Requested Mint', value: `${qty} QRYN-test` }],
        estimatedCost: 'Blocked (Read-Only)',
        warnings: ['Base Mainnet write interactions are disabled across Qryntex.'],
        confirmLabel: 'Understood',
        onConfirm: () => {},
      });
      return;
    }

    onRequestPreflight({
      title: 'Request Experimental QRYN-test Tokens',
      capability: 'TESTNET',
      networkLabel: 'Base Sepolia Testnet (Experimental)',
      summary:
        'Requests experimental QRYN-test tokens for Base Sepolia workflow testing inside Payments and Markets.',
      parameters: [
        { label: 'Token Symbol', value: 'QRYN-test' },
        { label: 'Testnet Contract', value: '0x7712...91bA (Base Sepolia)' },
        { label: 'Requested Amount', value: `${qty} QRYN-test` },
        { label: 'Monetary Value', value: '$0.00 (None Intended)' },
      ],
      estimatedCost: '~0.00005 Sepolia ETH (Testnet)',
      warnings: [
        'QRYN-test is strictly experimental and has zero monetary or redeemable value.',
        'Minting test tokens does not represent a reward, allocation, or mainnet entitlement.',
      ],
      confirmLabel: 'Mint Experimental QRYN-test',
      onConfirm: () => onMintTestTokens(qty),
    });
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="05. Intelligence · Evidence Graph, Diligence & Base Sepolia Lab"
        description="Separate primary source-backed facts from AI synthesis and open questions, audit feed freshness, and test experimental QRYN tokens on Base Sepolia."
        capability={
          subView === 'testnet-lab'
            ? isMainnetRO
              ? 'READ ONLY'
              : 'TESTNET'
            : subView === 'research'
            ? 'LOCAL'
            : subView === 'data-quality'
            ? 'READ ONLY'
            : 'RESEARCH'
        }
        context="Evidence Before Claims · Transparent Provenance"
        guideId="intelligence-workspace"
        onOpenGuide={onOpenGuide}
      />

      <div className="flex flex-wrap gap-1.5 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-3">
        {[
          { id: 'dashboard', label: 'Intelligence Hub' },
          { id: 'diligence', label: 'Project Diligence' },
          { id: 'evidence-graph', label: 'Evidence Graph' },
          { id: 'research', label: 'Research Workspace' },
          { id: 'data-quality', label: 'Data Quality' },
          { id: 'testnet-lab', label: 'Base Sepolia Lab & QRYN' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubView(tab.id as IntelligenceSubView)}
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

      {subView === 'dashboard' && (
        <div className="space-y-6">
          <HonestBoundaryNotice
            title="Evidence Provenance Rule"
            body="Qryntex distinguishes Source-Backed Observations, AI-Synthesized Conclusions, and unresolved Open Questions. Never treat an AI summary as audited proof."
          />

          {/* Provenance Composition Bar Infographic */}
          <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Active Claim Provenance Breakdown
              </h2>
              <span className="font-mono text-xs text-[#64748B]">
                {totalNodes} Active Graph Nodes
              </span>
            </div>
            <div className="h-3 w-full rounded-md overflow-hidden flex bg-[#E2E8F0] dark:bg-[#1E293B]">
              <div style={{ width: `${(sourceBackedCount / totalNodes) * 100}%` }} className="bg-[#14B8A6]" title="Source-Backed" />
              <div style={{ width: `${(aiCount / totalNodes) * 100}%` }} className="bg-violet-500" title="AI Synthesis" />
              <div style={{ width: `${(questionCount / totalNodes) * 100}%` }} className="bg-amber-500" title="Open Question" />
            </div>
            <div className="flex flex-wrap gap-6 text-xs font-mono">
              <span className="text-[#14B8A6]">Source-Backed: {sourceBackedCount}</span>
              <span className="text-violet-500">AI Synthesis: {aiCount}</span>
              <span className="text-amber-500">Open Questions: {questionCount}</span>
            </div>
          </section>

          <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Capital &amp; Ecosystem Intelligence Snapshot (Illustrative)
              </h2>
              <button
                type="button"
                onClick={() => onChangeSubView('evidence-graph')}
                className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                Inspect Evidence Graph →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] border border-[#E2E8F0] dark:border-[#1E293B] p-4 space-y-1.5">
                <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Base Native Liquidity &amp; Epoch Incentives
                </div>
                <p className="text-[#64748B] dark:text-[#94A3B8]">
                  <strong>Source-Backed:</strong> Router contract 0xcF77...32a1 verified on Basescan.
                </p>
                <p className="text-[#64748B] dark:text-[#94A3B8]">
                  <strong>Open Question:</strong> Top-10 veAERO multi-sig voter independence remains unverified.
                </p>
              </div>
              <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] border border-[#E2E8F0] dark:border-[#1E293B] p-4 space-y-1.5">
                <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Institutional Stablecoin &amp; T-Bill RWA Settlement
                </div>
                <p className="text-[#64748B] dark:text-[#94A3B8]">
                  <strong>Source-Backed:</strong> Native CCTP USDC avoids lock-and-mint bridge risk on Base.
                </p>
                <p className="text-[#64748B] dark:text-[#94A3B8]">
                  <strong>Open Question:</strong> Off-chain banking cutoffs create weekend redemption delays.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {subView === 'diligence' && (
        <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileSearch className="h-4 w-4 text-[#3B82F6]" />
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Project Diligence Dossier · Aerodrome &amp; Base Liquidity Hub
              </h2>
            </div>
            <CapabilityBadge status="RESEARCH" context="Confidence: Medium-High" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] border border-[#E2E8F0] dark:border-[#1E293B] p-4 space-y-2">
              <div className="font-semibold text-[#14B8A6]">Source-Backed Observations</div>
              <ul className="list-disc pl-4 space-y-1 text-[#475569] dark:text-[#94A3B8]">
                <li>Verified immutable swap router deployed on Base Mainnet.</li>
                <li>Public DeFiLlama TVL methodology excludes recursive borrowed leverage.</li>
              </ul>
            </div>
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/8 p-4 space-y-2">
              <div className="font-semibold text-amber-700 dark:text-amber-300">
                Contradictory Info &amp; Open Questions
              </div>
              <p className="text-amber-800 dark:text-amber-200/90">
                Forum reports describe decentralized epoch voting, whereas wallet clustering suggests 39.5%+ concentration among top 10 lockers.
              </p>
            </div>
          </div>
        </section>
      )}

      {subView === 'evidence-graph' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <section className="xl:col-span-8 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4 text-[#3B82F6]" />
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Interactive Evidence &amp; Provenance Graph
                </h2>
              </div>
              <span className="text-xs text-[#64748B]">Click any node to inspect provenance</span>
            </div>

            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-2 overflow-x-auto">
              <svg viewBox="0 0 680 290" className="w-full min-w-[540px] h-72">
                {EVIDENCE_EDGES.map((edge) => {
                  const fromNode = EVIDENCE_NODES.find((n) => n.id === edge.from);
                  const toNode = EVIDENCE_NODES.find((n) => n.id === edge.to);
                  if (!fromNode || !toNode) return null;
                  const midX = (fromNode.x + toNode.x) / 2;
                  const midY = (fromNode.y + toNode.y) / 2;
                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <line
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke="#475569"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                      />
                      <text
                        x={midX}
                        y={midY - 6}
                        textAnchor="middle"
                        className="fill-[#64748B] text-[10px] font-mono"
                      >
                        {edge.relation}
                      </text>
                    </g>
                  );
                })}

                {EVIDENCE_NODES.map((node) => {
                  const isSelected = selectedNode.id === node.id;
                  const fill =
                    node.observationKind === 'Source-Backed'
                      ? '#14B8A6'
                      : node.observationKind === 'AI Synthesis'
                      ? '#8B5CF6'
                      : '#F59E0B';
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={node.x - 86}
                        y={node.y - 24}
                        width="172"
                        height="48"
                        rx="10"
                        fill={isSelected ? '#1E3A8A' : '#0F172A'}
                        stroke={isSelected ? '#60A5FA' : fill}
                        strokeWidth={isSelected ? '2.5' : '1.5'}
                      />
                      <text
                        x={node.x}
                        y={node.y - 4}
                        textAnchor="middle"
                        fill="#F8FAFC"
                        className="text-[10.5px] font-semibold"
                      >
                        {node.label.slice(0, 26)}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + 12}
                        textAnchor="middle"
                        fill={fill}
                        className="text-[9.5px] font-mono"
                      >
                        {node.observationKind}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          <section className="xl:col-span-4 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Selected Node Inspector
              </h3>
              <span className="font-mono text-[10.5px] font-semibold text-[#3B82F6]">
                {selectedNode.confidence} Confidence
              </span>
            </div>
            <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {selectedNode.label}
            </div>
            <div className="text-[11px] font-mono text-[#14B8A6]">
              Classification: {selectedNode.observationKind} · Type: {selectedNode.type}
            </div>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {selectedNode.summary}
            </p>
            <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] border border-[#E2E8F0] dark:border-[#1E293B] p-3 text-[11px]">
              <span className="text-[#64748B]">Primary Source Reference: </span>
              <span className="font-mono text-[#0F172A] dark:text-[#F8FAFC]">
                {selectedNode.sourceRef}
              </span>
            </div>
          </section>
        </div>
      )}

      {subView === 'research' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleCreateBrief}
            className="lg:col-span-5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-3 text-xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                New Local Research Brief
              </h2>
              <CapabilityBadge status="LOCAL" />
            </div>
            <div>
              <label className="block font-medium mb-1">Brief Title</label>
              <input
                type="text"
                required
                value={briefTitle}
                onChange={(e) => setBriefTitle(e.target.value)}
                placeholder="e.g. Base Bridge Finality Latency Brief"
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Topic / Asset</label>
              <input
                type="text"
                value={briefTopic}
                onChange={(e) => setBriefTopic(e.target.value)}
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Source-Backed Observations</label>
              <textarea
                required
                rows={3}
                value={briefObs}
                onChange={(e) => setBriefObs(e.target.value)}
                placeholder="Document verifiable facts with citations..."
                className="w-full rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-2.5"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Unresolved Open Questions</label>
              <textarea
                rows={2}
                value={briefQuestions}
                onChange={(e) => setBriefQuestions(e.target.value)}
                placeholder="List gaps, disputed claims, or items needing primary review..."
                className="w-full rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-2.5"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] font-semibold text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Save Brief Locally</span>
            </button>
          </form>

          <section className="lg:col-span-7 space-y-4">
            {briefs.map((b) => (
              <div
                key={b.id}
                className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-2.5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-sm text-[#0F172A] dark:text-[#F8FAFC]">
                    {b.title}
                  </div>
                  <CapabilityBadge status="LOCAL" context={b.confidence} />
                </div>
                <div className="text-[11px] font-mono text-[#64748B]">
                  {b.id} · {b.projectOrTopic} · Updated {b.updatedAt}
                </div>
                <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] p-3">
                  <strong className="text-[#14B8A6]">Source-Backed Observations: </strong>
                  <span className="text-[#334155] dark:text-[#CBD5E1]">{b.observations}</span>
                </div>
                <div className="rounded-lg bg-amber-500/8 p-3">
                  <strong className="text-amber-600 dark:text-amber-300 flex items-center gap-1">
                    <HelpCircle className="h-3.5 w-3.5" />
                    Open Questions:
                  </strong>
                  <span className="text-[#334155] dark:text-[#CBD5E1]">{b.openQuestions}</span>
                </div>
              </div>
            ))}
          </section>
        </div>
      )}

      {subView === 'data-quality' && (
        <section className="space-y-4">
          <DataSourceBanner
            source="Qryntex Feed Monitor (Illustrative Telemetry)"
            freshness="Checked 45s ago"
            coverageNote="Flags delayed RWA daily NAV feeds and unverified off-chain attestations"
          />
          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] dark:border-[#1E293B] flex items-center gap-2">
              <Database className="h-4 w-4 text-[#3B82F6]" />
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Provider Freshness &amp; Coverage Completeness Bars
              </h2>
            </div>
            <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
              {[
                { name: 'Base Sepolia Testnet RPC', status: 'Healthy', lag: '1.2s', pct: 98, gap: 'Experimental testnet only' },
                { name: 'Base Mainnet Read-Only Indexer', status: 'Healthy', lag: '1 min', pct: 95, gap: 'Sample snapshot; write disabled' },
                { name: 'Circle USDC Attestation Summary', status: 'Partial', lag: 'Monthly PDF', pct: 68, gap: 'Intraday bank reserves unverified' },
                { name: 'OUSG Daily NAV Feed', status: 'Delayed (Expected)', lag: '14 hrs', pct: 45, gap: 'Updates once per US business day' },
              ].map((feed) => (
                <div key={feed.name} className="p-4 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{feed.name}</div>
                      <div className="text-[#64748B]">{feed.gap}</div>
                    </div>
                    <div className="flex items-center gap-3 font-mono">
                      <span className="text-[#64748B]">Lag: {feed.lag}</span>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          feed.status === 'Healthy'
                            ? 'text-teal-700 dark:text-teal-300'
                            : 'text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        <span>{feed.status}</span>
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden">
                    <div
                      className={feed.status === 'Healthy' ? 'h-full bg-[#14B8A6]' : 'h-full bg-amber-500'}
                      style={{ width: `${feed.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {subView === 'testnet-lab' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-6 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-[#3B82F6]" />
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Test Token Studio · QRYN-test
                </h2>
              </div>
              <CapabilityBadge status={isMainnetRO ? 'READ ONLY' : 'TESTNET'} />
            </div>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Request experimental <strong>QRYN-test</strong> tokens on Base Sepolia to practice QR requests, swaps, and preflight reviews. QRYN-test has zero monetary value.
            </p>
            <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] border border-[#E2E8F0] dark:border-[#1E293B] p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#64748B]">
                <Coins className="h-4 w-4 text-[#3B82F6]" />
                <span>Current Base Sepolia Balance</span>
              </div>
              <span className="font-mono tabular-nums text-base font-bold text-[#3B82F6]">
                {qryntexTestBalance.toLocaleString()} QRYN-test
              </span>
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                value={mintAmt}
                onChange={(e) => setMintAmt(e.target.value)}
                className="flex-1 h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] px-3 font-mono text-xs"
              />
              <button
                type="button"
                onClick={handleMintPreflight}
                className="h-9 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-4 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
              >
                Review Mint Preflight
              </button>
            </div>
          </section>

          <section className="lg:col-span-6 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
            <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Base Network &amp; QRYN Contract Registry
            </h2>
            <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
              <div className="py-3.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Base Sepolia (Chain ID 84532)</span>
                  <CapabilityBadge status="TESTNET" context="Write Supported" />
                </div>
                <div className="font-mono text-[11px] text-[#64748B]">
                  QRYN-test Lab Contract: 0x7712e9C4b3F21A88d9E01542C3a199401a3291bA
                </div>
              </div>
              <div className="py-3.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Base Mainnet (Chain ID 8453)</span>
                  <CapabilityBadge status="READ ONLY" context="Write Disabled" />
                </div>
                <div className="font-mono text-[11px] text-[#64748B]">
                  Inspection only. No Qryntex write transactions are submitted on Mainnet.
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
