import { useState, useMemo } from 'react';
import { CashFlowPoint } from '../types/treasury';
import { formatUsd } from '../utils/formatters';

interface CashFlowChartProps {
  seriesByRange: Record<'7D' | '30D' | '90D' | '1Y', CashFlowPoint[]>;
}

type RangeKey = '7D' | '30D' | '90D' | '1Y';
type ChartMode = 'inflow-outflow' | 'net';

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx.toFixed(2)} ${p0.y.toFixed(2)}, ${cx.toFixed(2)} ${p1.y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }
  return d;
}

export function CashFlowChart({ seriesByRange }: CashFlowChartProps) {
  const [range, setRange] = useState<RangeKey>('30D');
  const [mode, setMode] = useState<ChartMode>('inflow-outflow');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const data = seriesByRange[range];

  const width = 760;
  const height = 248;
  const padLeft = 58;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const { maxVal, minVal, inflowPts, outflowPts, netPts, gridTicks } = useMemo(() => {
    const values =
      mode === 'inflow-outflow'
        ? data.flatMap((d) => [d.inflow, d.outflow])
        : data.map((d) => d.net);

    const rawMax = Math.max(...values, 100);
    const rawMin = mode === 'net' ? Math.min(0, ...values) : 0;
    const span = Math.max(rawMax - rawMin, 1);
    const paddedMax = rawMax + span * 0.12;
    const paddedMin = rawMin;

    const toX = (i: number) =>
      data.length <= 1 ? padLeft + plotW / 2 : padLeft + (i / (data.length - 1)) * plotW;
    const toY = (v: number) =>
      padTop + plotH - ((v - paddedMin) / Math.max(paddedMax - paddedMin, 1)) * plotH;

    const inPts = data.map((d, i) => ({ x: toX(i), y: toY(d.inflow) }));
    const outPts = data.map((d, i) => ({ x: toX(i), y: toY(d.outflow) }));
    const nPts = data.map((d, i) => ({ x: toX(i), y: toY(d.net) }));

    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const val = paddedMin + t * (paddedMax - paddedMin);
      return { val, y: toY(val) };
    });

    return {
      maxVal: paddedMax,
      minVal: paddedMin,
      inflowPts: inPts,
      outflowPts: outPts,
      netPts: nPts,
      gridTicks: ticks,
    };
  }, [data, mode, plotH, plotW]);

  const activeIdx = hoverIdx !== null && hoverIdx < data.length ? hoverIdx : data.length - 1;
  const activePoint = data[activeIdx];
  const primaryPts = mode === 'inflow-outflow' ? inflowPts : netPts;
  const primaryPath = buildSmoothPath(primaryPts);
  const secondaryPath = mode === 'inflow-outflow' ? buildSmoothPath(outflowPts) : '';

  const baselineY = padTop + plotH - ((0 - minVal) / Math.max(maxVal - minVal, 1)) * plotH;
  const areaPath =
    primaryPts.length > 0
      ? `${primaryPath} L ${primaryPts[primaryPts.length - 1].x.toFixed(2)} ${baselineY.toFixed(2)} L ${primaryPts[0].x.toFixed(2)} ${baselineY.toFixed(2)} Z`
      : '';
  const secondaryAreaPath =
    mode === 'inflow-outflow' && outflowPts.length > 0
      ? `${secondaryPath} L ${outflowPts[outflowPts.length - 1].x.toFixed(2)} ${baselineY.toFixed(2)} L ${outflowPts[0].x.toFixed(2)} ${baselineY.toFixed(2)} Z`
      : '';

  const totals = useMemo(() => {
    const totalInflow = data.reduce((acc, d) => acc + d.inflow, 0);
    const totalOutflow = data.reduce((acc, d) => acc + d.outflow, 0);
    return {
      inflow: totalInflow,
      outflow: totalOutflow,
      net: totalInflow - totalOutflow,
    };
  }, [data]);

  const primaryStroke = mode === 'net' ? '#059669' : '#2563EB';

  return (
    <section className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-5 sm:p-6 flex flex-col justify-between">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB] dark:border-[#1E293B]">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Treasury Cash Flow
            </h2>
            <span className="rounded-md bg-blue-50 dark:bg-blue-500/15 px-2 py-0.5 text-[11px] font-mono font-semibold text-[#2563EB] dark:text-blue-400">
              {range} Window
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">
            <span className="text-[#6B7280] dark:text-[#94A3B8]">
              Inflows{' '}
              <strong className="font-mono tabular-nums font-semibold text-[#2563EB] dark:text-blue-400">
                {formatUsd(totals.inflow, true)}
              </strong>
            </span>
            <span className="text-[#6B7280] dark:text-[#94A3B8]">
              Outflows{' '}
              <strong className="font-mono tabular-nums font-semibold text-[#EA580C] dark:text-orange-400">
                {formatUsd(totals.outflow, true)}
              </strong>
            </span>
            <span className="text-[#6B7280] dark:text-[#94A3B8]">
              Net{' '}
              <strong className="font-mono tabular-nums font-semibold text-[#059669] dark:text-emerald-400">
                +{formatUsd(totals.net, true)}
              </strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex rounded-lg bg-[#F3F4F6] dark:bg-[#1E293B] p-1">
            <button
              type="button"
              onClick={() => setMode('inflow-outflow')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'inflow-outflow'
                  ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                  : 'text-[#6B7280] dark:text-[#94A3B8]'
              }`}
            >
              In / Out
            </button>
            <button
              type="button"
              onClick={() => setMode('net')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'net'
                  ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#059669] dark:text-emerald-400 shadow-xs'
                  : 'text-[#6B7280] dark:text-[#94A3B8]'
              }`}
            >
              Net Flow
            </button>
          </div>

          <div className="inline-flex rounded-lg bg-[#F3F4F6] dark:bg-[#1E293B] p-1">
            {(['7D', '30D', '90D', '1Y'] as RangeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setRange(key);
                  setHoverIdx(null);
                }}
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  range === key
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white shadow-xs'
                    : 'text-[#6B7280] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Readout */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-[#374151] dark:text-[#CBD5E1]">
            <span
              className={`h-2.5 w-2.5 rounded-xs ${mode === 'net' ? 'bg-[#059669]' : 'bg-[#2563EB]'}`}
              aria-hidden="true"
            />
            <span>{mode === 'inflow-outflow' ? 'Gross Inflows' : 'Net Liquidity Flow'}</span>
          </span>
          {mode === 'inflow-outflow' && (
            <span className="inline-flex items-center gap-1.5 text-[#374151] dark:text-[#CBD5E1]">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#F97316]" aria-hidden="true" />
              <span>Settlement Outflows</span>
            </span>
          )}
        </div>

        {activePoint && (
          <div className="flex items-center gap-3 font-mono tabular-nums text-[12px] text-[#4B5563] dark:text-[#CBD5E1]">
            <span className="font-sans font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {activePoint.date}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#2563EB] dark:text-blue-400">
              In: {formatUsd(activePoint.inflow, true)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#EA580C] dark:text-orange-400">
              Out: {formatUsd(activePoint.outflow, true)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#059669] dark:text-emerald-400">
              Net: {activePoint.net >= 0 ? '+' : ''}
              {formatUsd(activePoint.net, true)}
            </span>
          </div>
        )}
      </div>

      {/* Vivid Interactive SVG Area Chart */}
      <div className="relative mt-3 w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-[230px] sm:h-[250px] overflow-visible select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id="meridianInflowGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
              <stop offset="65%" stopColor="#06B6D4" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="meridianOutflowGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="meridianNetGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {gridTicks.map((tick, idx) => (
            <g key={idx}>
              <line
                x1={padLeft}
                y1={tick.y}
                x2={width - padRight}
                y2={tick.y}
                className="stroke-[#E5E7EB] dark:stroke-[#1E293B]"
                strokeWidth="1"
                strokeDasharray={idx === 0 ? undefined : '3 3'}
              />
              <text
                x={padLeft - 8}
                y={tick.y + 3.5}
                textAnchor="end"
                className="fill-[#6B7280] dark:fill-[#94A3B8] text-[10px] font-mono tabular-nums"
              >
                {formatUsd(tick.val, true)}
              </text>
            </g>
          ))}

          {/* Primary Area */}
          <path
            d={areaPath}
            fill={mode === 'net' ? 'url(#meridianNetGrad)' : 'url(#meridianInflowGrad)'}
          />

          {/* Secondary Outflow Area & Curve */}
          {mode === 'inflow-outflow' && secondaryAreaPath && (
            <path d={secondaryAreaPath} fill="url(#meridianOutflowGrad)" />
          )}
          {mode === 'inflow-outflow' && secondaryPath && (
            <path
              d={secondaryPath}
              fill="none"
              stroke="#F97316"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}

          {/* Primary Line */}
          <path
            d={primaryPath}
            fill="none"
            stroke={primaryStroke}
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Active Hover Crosshair & Nodes */}
          {primaryPts[activeIdx] && (
            <g>
              <line
                x1={primaryPts[activeIdx].x}
                y1={padTop}
                x2={primaryPts[activeIdx].x}
                y2={padTop + plotH}
                stroke={primaryStroke}
                strokeOpacity="0.35"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              {mode === 'inflow-outflow' && outflowPts[activeIdx] && (
                <circle
                  cx={outflowPts[activeIdx].x}
                  cy={outflowPts[activeIdx].y}
                  r="4"
                  className="fill-[#FFFFFF] dark:fill-[#111827]"
                  stroke="#F97316"
                  strokeWidth="2.2"
                />
              )}
              <circle
                cx={primaryPts[activeIdx].x}
                cy={primaryPts[activeIdx].y}
                r="4.8"
                className="fill-[#FFFFFF] dark:fill-[#111827]"
                stroke={primaryStroke}
                strokeWidth="2.5"
              />
            </g>
          )}

          {data.map((d, i) => {
            const showLabel =
              data.length <= 8 ||
              i === 0 ||
              i === data.length - 1 ||
              i % Math.ceil(data.length / 6) === 0;
            if (!showLabel) return null;
            return (
              <text
                key={d.date}
                x={primaryPts[i].x}
                y={height - 6}
                textAnchor="middle"
                className="fill-[#6B7280] dark:fill-[#94A3B8] text-[10px] font-mono"
              >
                {d.date}
              </text>
            );
          })}

          {data.map((d, i) => {
            const sliceW = plotW / Math.max(data.length - 1, 1);
            const xStart = i === 0 ? padLeft : primaryPts[i].x - sliceW / 2;
            const w = i === 0 || i === data.length - 1 ? sliceW / 2 : sliceW;
            return (
              <rect
                key={`hit-${d.date}`}
                x={Math.max(padLeft, xStart)}
                y={padTop}
                width={Math.max(w, 16)}
                height={plotH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(i)}
              />
            );
          })}
        </svg>
      </div>
    </section>
  );
}
