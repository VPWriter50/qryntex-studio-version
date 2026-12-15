import { useState } from 'react';
import {
  CapabilityStatus,
  DealFlowRecord,
  DealFlowStage,
  DivisionId,
  LearningCampaign,
  MarketAssetRecord,
  WalletAllowanceRecord,
} from '../../types/qryntex';
import { formatUsd } from '../../utils/formatters';

/* 1. Interactive 6-Division Ecosystem Architecture Map (Product Overview) */
export function ArchitectureHubInfographic({
  onNavigate,
}: {
  onNavigate: (division: DivisionId, subView?: string) => void;
}) {
  const [hovered, setHovered] = useState<DivisionId | null>(null);

  const nodes: {
    id: DivisionId;
    label: string;
    sub: string;
    status: CapabilityStatus;
    x: number;
    y: number;
    accent: string;
  }[] = [
    { id: 'payments', label: '01. Payments', sub: 'QR · Remit Sim · Escrow', status: 'TESTNET', x: 120, y: 66, accent: '#3B82F6' },
    { id: 'business', label: '02. Business', sub: '8-Stage DealFlow · PO', status: 'LOCAL', x: 520, y: 66, accent: '#14B8A6' },
    { id: 'markets', label: '03. Markets', sub: 'Assets · Stablecoins · DEX', status: 'READ ONLY', x: 100, y: 180, accent: '#8B5CF6' },
    { id: 'identity-trust', label: '04. Identity & Trust', sub: 'Approval Guard · Terms', status: 'TESTNET', x: 540, y: 180, accent: '#10B981' },
    { id: 'intelligence', label: '05. Intelligence', sub: 'Evidence Graph · QRYN Lab', status: 'RESEARCH', x: 120, y: 294, accent: '#F59E0B' },
    { id: 'community', label: '06. Community', sub: 'Campaigns · Local Progress', status: 'LOCAL', x: 520, y: 294, accent: '#EC4899' },
  ];

  const cx = 320;
  const cy = 180;

  return (
    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div>
          <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Interactive System Architecture Map
          </div>
          <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
            Click any division node to jump straight into its workspace
          </div>
        </div>
        <span className="font-mono text-[10.5px] text-[#3B82F6] whitespace-nowrap">
          Base Ecosystem
        </span>
      </div>

      <div className="my-2 overflow-x-auto">
        <svg viewBox="0 0 640 360" className="w-full min-w-[460px] h-auto">
          <defs>
            <radialGradient id="qryntexCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Blueprint Rings */}
          <circle cx={cx} cy={cy} r="138" fill="none" stroke="currentColor" className="text-[#E2E8F0] dark:text-[#1E293B]" strokeDasharray="3 4" />
          <circle cx={cx} cy={cy} r="88" fill="url(#qryntexCoreGlow)" />

          {/* Connecting Lines */}
          {nodes.map((n) => {
            const isHot = hovered === n.id;
            return (
              <g key={`edge-${n.id}`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={n.x}
                  y2={n.y}
                  stroke={isHot ? n.accent : '#475569'}
                  strokeOpacity={isHot ? 0.95 : 0.45}
                  strokeWidth={isHot ? 2.2 : 1.25}
                  strokeDasharray={n.status === 'READ ONLY' ? '4 3' : undefined}
                />
                <circle
                  cx={(cx + n.x) / 2}
                  cy={(cy + n.y) / 2}
                  r="3"
                  fill={n.accent}
                  opacity={isHot ? 1 : 0.6}
                />
              </g>
            );
          })}

          {/* Central Core Hub */}
          <g
            onClick={() => onNavigate('dashboard')}
            className="cursor-pointer"
          >
            <rect
              x={cx - 72}
              y={cy - 40}
              width="144"
              height="80"
              rx="14"
              fill="#0F172A"
              stroke="#3B82F6"
              strokeWidth="2"
            />
            <text
              x={cx}
              y={cy - 10}
              textAnchor="middle"
              fill="#F8FAFC"
              className="text-[12px] font-bold tracking-tight"
            >
              QRYNTEX CORE
            </text>
            <text
              x={cx}
              y={cy + 7}
              textAnchor="middle"
              fill="#60A5FA"
              className="text-[9.5px] font-mono"
            >
              Preflight · Evidence
            </text>
            <text
              x={cx}
              y={cy + 22}
              textAnchor="middle"
              fill="#94A3B8"
              className="text-[9px] font-mono"
            >
              Sepolia / Mainnet RO
            </text>
          </g>

          {/* 6 Clickable Division Nodes */}
          {nodes.map((n) => {
            const isHot = hovered === n.id;
            return (
              <g
                key={n.id}
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onNavigate(n.id)}
                className="cursor-pointer"
              >
                <rect
                  x={n.x - 86}
                  y={n.y - 30}
                  width="172"
                  height="60"
                  rx="10"
                  fill={isHot ? '#172554' : '#0F172A'}
                  stroke={n.accent}
                  strokeWidth={isHot ? '2.2' : '1.3'}
                />
                <text
                  x={n.x}
                  y={n.y - 7}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  className="text-[11px] font-semibold"
                >
                  {n.label}
                </text>
                <text
                  x={n.x}
                  y={n.y + 8}
                  textAnchor="middle"
                  fill="#94A3B8"
                  className="text-[9.5px]"
                >
                  {n.sub}
                </text>
                <text
                  x={n.x}
                  y={n.y + 22}
                  textAnchor="middle"
                  fill={n.accent}
                  className="text-[8.5px] font-mono font-semibold"
                >
                  {n.status}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
        <span>Solid lines: Write / Local workflows · Dashed lines: Read-Only feeds</span>
        <span className="font-mono text-[#14B8A6]">Click center for Dashboard</span>
      </div>
    </div>
  );
}

/* 2. Cross-Division Data Flow Pipeline Infographic (Main Dashboard) */
export function CrossDivisionFlowDiagram({
  onNavigate,
}: {
  onNavigate: (division: DivisionId, subView?: string) => void;
}) {
  const stages: {
    step: string;
    division: string;
    target: DivisionId;
    subView: string;
    color: string;
  }[] = [
    { step: '01. Counterparty', division: 'Business', target: 'business', subView: 'dealflow', color: '#14B8A6' },
    { step: '02. Allowance Check', division: 'Identity & Trust', target: 'identity-trust', subView: 'permissions', color: '#10B981' },
    { step: '03. Escrow / Preflight', division: 'Payments', target: 'payments', subView: 'escrow-recurring', color: '#3B82F6' },
    { step: '04. Asset & Pool Check', division: 'Markets', target: 'markets', subView: 'explorer-detail', color: '#8B5CF6' },
    { step: '05. Evidence Graph', division: 'Intelligence', target: 'intelligence', subView: 'evidence-graph', color: '#F59E0B' },
    { step: '06. Reconciliation', division: 'Business', target: 'business', subView: 'procurement-invoices', color: '#06B6D4' },
  ];

  return (
    <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Connected Platform Execution Flow
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            How Qryntex links commercial records, wallet hygiene, evidence verification, and Base Sepolia preflight checks.
          </p>
        </div>
        <span className="font-mono text-[11px] text-[#3B82F6]">Click any stage to open</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {stages.map((s, idx) => (
          <button
            key={s.step}
            type="button"
            onClick={() => onNavigate(s.target, s.subView)}
            className="group text-left rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] hover:border-[#3B82F6] p-3 transition-colors cursor-pointer space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span
                className="inline-block h-1.5 w-7 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              <span className="font-mono text-[10px] text-[#64748B]">
                {idx < stages.length - 1 ? '→' : '✓'}
              </span>
            </div>
            <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#3B82F6]">
              {s.step}
            </div>
            <div className="text-[11px] text-[#64748B]">{s.division}</div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* 3. Base Sample Liquidity Donut & Depth Infographic (Dashboard & Markets) */
export function BaseLiquidityBreakdownChart({
  assets,
  onSelectAsset,
}: {
  assets: MarketAssetRecord[];
  onSelectAsset?: (symbol: string) => void;
}) {
  const totalLiquidity = assets.reduce((s, a) => s + a.liquidityBaseUsd, 0) || 1;
  const colors = ['#3B82F6', '#14B8A6', '#8B5CF6', '#F59E0B', '#EC4899'];

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Base L2 Sampled Liquidity Distribution
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Illustrative Base pool depth across tracked assets (Read-Only sample)
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] tabular-nums">
          {formatUsd(totalLiquidity, true)}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        {/* Donut SVG */}
        <div className="sm:col-span-5 flex justify-center">
          <svg viewBox="0 0 140 140" className="w-36 h-36">
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="currentColor"
              className="text-[#E2E8F0] dark:text-[#1E293B]"
              strokeWidth="16"
            />
            {assets.map((asset, idx) => {
              const frac = asset.liquidityBaseUsd / totalLiquidity;
              const dashLen = frac * circumference;
              const offset = -cumulative * circumference;
              cumulative += frac;
              return (
                <circle
                  key={asset.symbol}
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={colors[idx % colors.length]}
                  strokeWidth="16"
                  strokeDasharray={`${dashLen} ${circumference}`}
                  strokeDashoffset={offset}
                  transform="rotate(-90 70 70)"
                  onClick={() => onSelectAsset?.(asset.symbol)}
                  className="cursor-pointer transition-opacity hover:opacity-80"
                />
              );
            })}
            <text
              x="70"
              y="66"
              textAnchor="middle"
              className="fill-[#0F172A] dark:fill-[#F8FAFC] text-[13px] font-mono font-bold"
            >
              {formatUsd(totalLiquidity, true)}
            </text>
            <text
              x="70"
              y="82"
              textAnchor="middle"
              className="fill-[#64748B] text-[9px]"
            >
              Sample Pool TVL
            </text>
          </svg>
        </div>

        {/* Share Bars */}
        <div className="sm:col-span-7 space-y-2.5">
          {assets.map((asset, idx) => {
            const pct = (asset.liquidityBaseUsd / totalLiquidity) * 100;
            const color = colors[idx % colors.length];
            return (
              <button
                key={asset.symbol}
                type="button"
                onClick={() => onSelectAsset?.(asset.symbol)}
                className="w-full text-left space-y-1 cursor-pointer group"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#3B82F6]">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span>{asset.symbol}</span>
                    <span className="text-[11px] text-[#64748B]">· {asset.category}</span>
                  </span>
                  <span className="font-mono tabular-nums text-[11.5px] text-[#475569] dark:text-[#CBD5E1]">
                    {formatUsd(asset.liquidityBaseUsd, true)} ({pct.toFixed(1)}%)
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${Math.max(3, pct)}%`, backgroundColor: color }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 4. Remittance Cost Breakdown Stacked Horizontal Infographic (Payments) */
export function RemittanceBreakdownChart({ amountUsd }: { amountUsd: number }) {
  const amt = Math.max(0, amountUsd);
  const models = [
    { name: 'Tokenized Rail Model (Sim)', flat: 0.25, bps: 5, eta: 'Seconds (Sim)', colorA: '#2563EB', colorB: '#14B8A6' },
    { name: 'Digital Fintech Benchmark', flat: 4.15, bps: 42, eta: '4–12 hrs (Sample)', colorA: '#8B5CF6', colorB: '#6366F1' },
    { name: 'Traditional Correspondent Wire', flat: 35.0, bps: 260, eta: '2–4 days (Sample)', colorA: '#F59E0B', colorB: '#EF4444' },
  ];

  const maxTotal = Math.max(
    1,
    ...models.map((m) => m.flat + (amt * m.bps) / 10000)
  );

  return (
    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
          Visual Cost Decomposition (Flat Fee vs FX Spread)
        </span>
        <span className="text-[11px] text-[#64748B]">
          Illustrative model for {formatUsd(amt)} transfer
        </span>
      </div>

      <div className="space-y-3">
        {models.map((m) => {
          const spreadFee = (amt * m.bps) / 10000;
          const totalFee = m.flat + spreadFee;
          const flatPct = (m.flat / maxTotal) * 100;
          const spreadPct = (spreadFee / maxTotal) * 100;

          return (
            <div key={m.name} className="space-y-1 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[#334155] dark:text-[#CBD5E1]">
                  {m.name}
                </span>
                <span className="font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatUsd(totalFee)} total · {m.eta}
                </span>
              </div>
              <div className="h-3 w-full rounded bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden flex">
                <div
                  title={`Flat fee: ${formatUsd(m.flat)}`}
                  style={{ width: `${Math.max(1.5, flatPct)}%`, backgroundColor: m.colorA }}
                />
                <div
                  title={`FX spread (${m.bps} bps): ${formatUsd(spreadFee)}`}
                  style={{ width: `${spreadPct}%`, backgroundColor: m.colorB }}
                />
              </div>
              <div className="flex items-center gap-4 text-[10.5px] font-mono text-[#64748B]">
                <span>Flat: {formatUsd(m.flat)}</span>
                <span>Spread ({m.bps} bps): {formatUsd(spreadFee)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 5. Business 8-Stage Pipeline Funnel & Value Chart */
export function DealFlowFunnelChart({
  deals,
  stages,
}: {
  deals: DealFlowRecord[];
  stages: DealFlowStage[];
}) {
  const maxUsd = Math.max(
    1,
    ...stages.map((st) =>
      deals.filter((d) => d.stage === st).reduce((s, d) => s + d.amountUsd, 0)
    )
  );

  return (
    <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            8-Stage DealFlow Value &amp; Stage Distribution
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Visualizes committed USD volume and active records across every procurement stage
          </p>
        </div>
        <span className="font-mono text-xs text-[#14B8A6] tabular-nums">
          {deals.length} Connected Records
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 items-end pt-2">
        {stages.map((stage, i) => {
          const matching = deals.filter((d) => d.stage === stage);
          const stageUsd = matching.reduce((s, d) => s + d.amountUsd, 0);
          const barHeight = stageUsd > 0 ? Math.max(16, (stageUsd / maxUsd) * 86) : 6;
          return (
            <div key={stage} className="space-y-2 text-center">
              <div className="h-24 flex flex-col justify-end items-center rounded-lg bg-[#F8FAFC] dark:bg-[#060911] p-2">
                <div className="font-mono text-[10px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-1 tabular-nums">
                  {stageUsd > 0 ? formatUsd(stageUsd, true) : '$0'}
                </div>
                <div
                  className={`w-full rounded-sm transition-all ${
                    stage === 'Reconciliation'
                      ? 'bg-[#14B8A6]'
                      : stageUsd > 0
                      ? 'bg-[#2563EB]'
                      : 'bg-[#CBD5E1] dark:bg-[#1E293B]'
                  }`}
                  style={{ height: `${barHeight}px` }}
                />
              </div>
              <div>
                <div className="font-mono text-[10px] text-[#64748B]">0{i + 1}</div>
                <div className="text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                  {stage}
                </div>
                <div className="font-mono text-[10px] text-[#3B82F6]">
                  {matching.length} deals
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* 6. Interactive Markets Asset Chart with Hover Inspector & Volume Bars */
export function AssetInteractiveChart({ asset }: { asset: MarketAssetRecord }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const series = asset.series7d;
  const labels = ['Day -6', 'Day -5', 'Day -4', 'Day -3', 'Day -2', 'Day -1', 'Latest'];

  const minVal = Math.min(...series);
  const maxVal = Math.max(...series);
  const span = maxVal - minVal || maxVal * 0.01 || 1;

  // Deterministic illustrative relative volume bars (scaled from liquidityBaseUsd)
  const volWeights = [0.68, 0.82, 0.74, 0.91, 1.08, 0.96, 1.15];
  const baseVol = asset.liquidityBaseUsd * 0.14;

  const points = series.map((val, idx) => {
    const x = 32 + (idx / Math.max(1, series.length - 1)) * 496;
    const y = 130 - ((val - minVal) / span) * 96;
    return { x, y, val, label: labels[idx], vol: baseVol * volWeights[idx] };
  });

  const linePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints = `32,145 ${linePoints} 528,145`;
  const activePoint = hoverIdx !== null ? points[hoverIdx] : points[points.length - 1];

  return (
    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            7-Day Trajectory &amp; Sample Volume Profile
          </span>
          <span className="ml-2 text-[#64748B]">
            ({activePoint.label}:{' '}
            <strong className="font-mono text-[#3B82F6]">
              {formatUsd(activePoint.val)}
            </strong>{' '}
            · Sample Vol {formatUsd(activePoint.vol, true)})
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
          Low {formatUsd(minVal)} / High {formatUsd(maxVal)}
        </span>
      </div>

      <svg viewBox="0 0 560 190" className="w-full h-48 select-none">
        <defs>
          <linearGradient id="assetAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal Reference Grid */}
        {[34, 82, 130].map((yPos) => (
          <line
            key={yPos}
            x1="28"
            y1={yPos}
            x2="532"
            y2={yPos}
            stroke="currentColor"
            className="text-[#E2E8F0] dark:text-[#1E293B]"
            strokeDasharray="3 3"
          />
        ))}

        {/* Volume Histogram Bars at bottom */}
        {points.map((p, idx) => {
          const barH = 14 + volWeights[idx] * 16;
          return (
            <rect
              key={`vol-${idx}`}
              x={p.x - 10}
              y={178 - barH}
              width="20"
              height={barH}
              rx="2"
              fill={hoverIdx === idx ? '#14B8A6' : '#334155'}
              opacity={hoverIdx === idx ? 0.85 : 0.35}
            />
          );
        })}

        {/* Area & Line */}
        <polygon points={areaPoints} fill="url(#assetAreaFill)" />
        <polyline
          fill="none"
          stroke="#3B82F6"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={linePoints}
        />

        {/* Hover vertical crosshair */}
        <line
          x1={activePoint.x}
          y1="20"
          x2={activePoint.x}
          y2="145"
          stroke="#60A5FA"
          strokeWidth="1"
          strokeDasharray="2 2"
        />

        {/* Interactive Point Targets */}
        {points.map((p, idx) => (
          <g
            key={p.label}
            onMouseEnter={() => setHoverIdx(idx)}
            onClick={() => setHoverIdx(idx)}
            className="cursor-pointer"
          >
            <circle
              cx={p.x}
              cy={p.y}
              r={hoverIdx === idx ? '5.5' : '3.5'}
              fill={hoverIdx === idx ? '#14B8A6' : '#2563EB'}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <rect x={p.x - 24} y="15" width="48" height="165" fill="transparent" />
          </g>
        ))}
      </svg>

      <div className="flex justify-between px-4 font-mono text-[10px] text-[#64748B]">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}

/* 7. Wallet Allowance Risk Gauge & Approval Anatomy (Identity & Trust) */
export function AllowanceRiskInfographic({
  allowances,
}: {
  allowances: WalletAllowanceRecord[];
}) {
  const highCount = allowances.filter((a) => a.riskLevel === 'High').length;
  const elevatedCount = allowances.filter((a) => a.riskLevel === 'Elevated').length;
  const lowCount = allowances.filter((a) => a.riskLevel === 'Low').length;

  return (
    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Approval Guard Risk Anatomy
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            How ERC-20 spending approvals grant contract access—and why capping or revoking reduces exposure
          </p>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
          <span className="text-red-500 font-semibold">{highCount} High</span>
          <span className="text-amber-500 font-semibold">{elevatedCount} Elevated</span>
          <span className="text-[#14B8A6] font-semibold">{lowCount} Scoped</span>
        </div>
      </div>

      {/* Visual Flow Infographic */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
        {[
          { step: '1. Token Owner', title: 'Your Public Wallet', detail: 'Holds QRYN-test / USDC-test', tone: '#3B82F6' },
          { step: '2. Approval Tx', title: 'Spending Allowance', detail: 'Grants cap (e.g. 5,000 or ∞)', tone: '#8B5CF6' },
          { step: '3. Spender Contract', title: 'Router or Escrow', detail: 'Can transfer up to approved cap', tone: highCount > 0 ? '#EF4444' : '#14B8A6' },
          { step: '4. Guard Action', title: 'Revoke to 0', detail: 'Ends contract transfer access', tone: '#14B8A6' },
        ].map((item) => (
          <div
            key={item.step}
            className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] p-3.5 space-y-1"
          >
            <div className="font-mono text-[10px] font-semibold" style={{ color: item.tone }}>
              {item.step}
            </div>
            <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{item.title}</div>
            <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{item.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 8. Community Learning Mastery Ring & Skill Path Infographic */
export function CommunityMasteryInfographic({
  campaigns,
}: {
  campaigns: LearningCampaign[];
}) {
  const total = campaigns.length || 1;
  const done = campaigns.filter((c) => c.completed).length;
  const pct = Math.round((done / total) * 100);
  const r = 42;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  return (
    <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-4 flex items-center gap-4">
        <svg viewBox="0 0 110 110" className="w-24 h-24 shrink-0">
          <circle
            cx="55"
            cy="55"
            r={r}
            fill="none"
            stroke="currentColor"
            className="text-[#E2E8F0] dark:text-[#1E293B]"
            strokeWidth="10"
          />
          <circle
            cx="55"
            cy="55"
            r={r}
            fill="none"
            stroke="#14B8A6"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            transform="rotate(-90 55 55)"
          />
          <text
            x="55"
            y="53"
            textAnchor="middle"
            className="fill-[#0F172A] dark:fill-[#F8FAFC] font-mono text-[15px] font-bold"
          >
            {pct}%
          </text>
          <text
            x="55"
            y="68"
            textAnchor="middle"
            className="fill-[#64748B] text-[9px]"
          >
            Complete
          </text>
        </svg>
        <div className="space-y-1">
          <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Walkthrough Mastery Path
          </div>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            {done} of {total} guided tracks finished locally
          </p>
        </div>
      </div>

      <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {campaigns.map((c, idx) => (
          <div
            key={c.id}
            className={`rounded-lg border p-3 text-xs space-y-1 ${
              c.completed
                ? 'border-teal-500/40 bg-teal-500/8'
                : 'border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911]'
            }`}
          >
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-[#64748B]">Track 0{idx + 1}</span>
              <span className={c.completed ? 'text-[#14B8A6] font-semibold' : 'text-[#64748B]'}>
                {c.completed ? 'Done' : 'Pending'}
              </span>
            </div>
            <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC] line-clamp-2">
              {c.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
