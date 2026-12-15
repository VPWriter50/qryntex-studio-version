import { useState, useMemo } from 'react';
import { ShieldCheck, ShieldAlert, Search, CheckCircle2, AlertTriangle, Download } from 'lucide-react';
import { RESERVE_CUSTODIANS, TOKEN_AUDITS } from '../../data/superappData';
import { ModuleId } from '../../types/superapp';
import { downloadCsv, formatUsd, truncateAddress } from '../../utils/formatters';

interface TrustAndIntelModulesProps {
  activeModule: ModuleId;
}

export function TrustAndIntelModules({ activeModule }: TrustAndIntelModulesProps) {
  const [query, setQuery] = useState('');

  const filteredTokens = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOKEN_AUDITS;
    return TOKEN_AUDITS.filter(
      (t) =>
        t.symbol.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.contract.toLowerCase().includes(q)
    );
  }, [query]);

  if (activeModule === 'token-rating-hub') {
    return (
      <div className="space-y-6">
        <section className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Token Rating &amp; Rug-Risk Intelligence Hub
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
              Real-time smart contract bytecode checks, LP lock verification, and whale concentration scoring.
            </p>
          </div>
          <div className="relative sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#9CA3AF]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search symbol or 0x contract..."
              className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] pl-8 pr-3 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
            />
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTokens.map((token) => {
            const isHighRisk = token.rugRisk === 'High Risk';
            return (
              <section
                key={token.symbol}
                className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {token.symbol}
                      </span>
                      <span className="text-xs text-[#6B7280]">{token.name} · {token.chain}</span>
                    </div>
                    <div className="font-mono text-xs text-[#6B7280] mt-0.5">
                      {truncateAddress(token.contract, 10, 8)}
                    </div>
                  </div>

                  <div className="text-right">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isHighRisk
                          ? 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400'
                          : 'bg-[#ECFDF5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400'
                      }`}
                    >
                      {isHighRisk ? <ShieldAlert className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
                      <span>{token.rugRisk}</span>
                    </span>
                    <div className="font-mono tabular-nums text-xs font-semibold mt-1 text-[#0F172A] dark:text-[#F8FAFC]">
                      Safety Score: {token.safetyScore}/100
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 border-t border-[#E5E7EB] dark:border-[#1E293B] pt-4 text-xs">
                  <div>
                    <div className="text-[#6B7280]">LP Locked</div>
                    <div className="font-mono tabular-nums font-semibold mt-0.5">{token.liquidityLockedPct}%</div>
                  </div>
                  <div>
                    <div className="text-[#6B7280]">Top-10 Holders</div>
                    <div className="font-mono tabular-nums font-semibold mt-0.5">{token.top10HolderPct}%</div>
                  </div>
                  <div>
                    <div className="text-[#6B7280]">Mint Control</div>
                    <div className="font-semibold mt-0.5">
                      {token.mintRenounced ? 'Renounced' : 'Admin Active'}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] flex items-center gap-1.5">
                  {isHighRisk ? (
                    <AlertTriangle className="h-3.5 w-3.5 text-red-600 shrink-0" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] shrink-0" />
                  )}
                  <span>Verification: {token.auditBy}</span>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  // 18. Live Proof-of-Reserve Registry
  const totalHeld = RESERVE_CUSTODIANS.reduce((s, c) => s + c.heldUsd, 0);
  const totalLiab = RESERVE_CUSTODIANS.reduce((s, c) => s + c.liabilitiesUsd, 0);
  const ratio = ((totalHeld / totalLiab) * 100).toFixed(2);

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-[#059669]/30 bg-[#ECFDF5]/60 dark:bg-emerald-500/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#059669] text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Live Cryptographic Proof-of-Reserve Registry
            </h2>
            <p className="text-xs text-[#065F46] dark:text-emerald-300">
              Aggregate Reserve Backing: <strong className="font-mono">{ratio}%</strong> · {formatUsd(totalHeld)} held against {formatUsd(totalLiab)} client liabilities
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            const rows = RESERVE_CUSTODIANS.map((c) => [
              c.id,
              c.custodian,
              c.assetClass,
              c.auditFirm,
              String(c.heldUsd),
              String(c.liabilitiesUsd),
              c.proofHash,
            ]);
            downloadCsv('meridian-proof-of-reserve.csv', [
              ['ID', 'Custodian', 'Asset Class', 'Auditor', 'Held USD', 'Liabilities USD', 'Proof Hash'],
              ...rows,
            ]);
          }}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#059669] hover:bg-[#047857] px-3.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export Attestations</span>
        </button>
      </section>

      <section className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A]/60 text-[11.5px] font-semibold text-[#6B7280]">
                <th className="py-3 pl-6 pr-3">Qualified Custodian</th>
                <th className="py-3 px-3">Asset Class &amp; Auditor</th>
                <th className="py-3 px-3 text-right">Reserves Held</th>
                <th className="py-3 px-3 text-right">Liabilities</th>
                <th className="py-3 px-3 text-right">Ratio</th>
                <th className="py-3 pl-3 pr-6 text-right">Oracle Digest</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#1E293B] text-[13px]">
              {RESERVE_CUSTODIANS.map((c) => (
                <tr key={c.id}>
                  <td className="py-4 pl-6 pr-3">
                    <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{c.custodian}</div>
                    <div className="text-xs text-[#6B7280]">{c.chainOrLocation}</div>
                  </td>
                  <td className="py-4 px-3 text-xs">
                    <div className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">{c.assetClass}</div>
                    <div className="text-[#6B7280]">{c.auditFirm}</div>
                  </td>
                  <td className="py-4 px-3 text-right font-mono tabular-nums font-semibold">
                    {formatUsd(c.heldUsd)}
                  </td>
                  <td className="py-4 px-3 text-right font-mono tabular-nums text-[#6B7280]">
                    {formatUsd(c.liabilitiesUsd)}
                  </td>
                  <td className="py-4 px-3 text-right font-mono tabular-nums font-semibold text-[#059669]">
                    {((c.heldUsd / c.liabilitiesUsd) * 100).toFixed(2)}%
                  </td>
                  <td className="py-4 pl-3 pr-6 text-right font-mono text-xs text-[#6B7280]">
                    <div>{c.proofHash}</div>
                    <div className="text-[11px]">{c.lastVerified}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
