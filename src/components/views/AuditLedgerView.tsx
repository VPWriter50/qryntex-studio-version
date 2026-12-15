import { useState, useMemo } from 'react';
import { Download, Search } from 'lucide-react';
import { AuditEntry } from '../../types/treasury';
import { downloadCsv } from '../../utils/formatters';

interface AuditLedgerViewProps {
  logs: AuditEntry[];
}

export function AuditLedgerView({ logs }: AuditLedgerViewProps) {
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'All' | AuditEntry['severity']>('All');

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((entry) => {
      if (severityFilter !== 'All' && entry.severity !== severityFilter) return false;
      if (!q) return true;
      return (
        entry.actor.toLowerCase().includes(q) ||
        entry.action.toLowerCase().includes(q) ||
        entry.resource.toLowerCase().includes(q) ||
        entry.verificationHash.toLowerCase().includes(q)
      );
    });
  }, [logs, search, severityFilter]);

  const handleExport = () => {
    const headers = [
      'Audit ID',
      'Timestamp',
      'Actor',
      'Role',
      'Action',
      'Resource',
      'Severity',
      'IP Address',
      'Verification Hash',
    ];
    const rows = filteredLogs.map((l) => [
      l.id,
      l.timestamp,
      l.actor,
      l.actorRole,
      l.action,
      l.resource,
      l.severity,
      l.ipAddress,
      l.verificationHash,
    ]);
    downloadCsv('meridian-audit-ledger.csv', [headers, ...rows]);
  };

  return (
    <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div>
          <h2 className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Immutable Governance &amp; Audit Ledger
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
            Cryptographically chained records of every policy edit, signature, and settlement event.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative sm:w-60">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#94A3B8]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actor, action, hash..."
              className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] pl-8 pr-3 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
            />
          </div>

          <div className="inline-flex rounded-lg bg-[#F1F5F9] dark:bg-[#1E293B] p-1">
            {(['All', 'Standard', 'Policy', 'Critical'] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverityFilter(sev)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  severityFilter === sev
                    ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExport}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] px-3 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Audit CSV</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A]/60 text-[11.5px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
              <th className="py-3 pl-6 pr-3">Timestamp &amp; ID</th>
              <th className="py-3 px-3">Actor &amp; Role</th>
              <th className="py-3 px-3">Action &amp; Resource</th>
              <th className="py-3 px-3">Severity</th>
              <th className="py-3 pl-3 pr-6 text-right">Origin &amp; Digest</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-[13px]">
            {filteredLogs.map((entry) => (
              <tr key={entry.id}>
                <td className="py-3.5 pl-6 pr-3 whitespace-nowrap">
                  <div className="font-mono tabular-nums text-xs text-[#0F172A] dark:text-[#F8FAFC]">
                    {entry.timestamp}
                  </div>
                  <div className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {entry.id}
                  </div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    {entry.actor}
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {entry.actorRole}
                  </div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="font-mono text-xs font-medium text-[#4F46E5] dark:text-[#A5B4FC]">
                    {entry.action}
                  </div>
                  <div className="text-xs text-[#334155] dark:text-[#CBD5E1] mt-0.5">
                    {entry.resource}
                  </div>
                </td>
                <td className="py-3.5 px-3">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      entry.severity === 'Critical'
                        ? 'border-red-200 dark:border-red-500/25 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400'
                        : entry.severity === 'Policy'
                        ? 'border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400'
                        : 'border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] text-[#475569] dark:text-[#94A3B8]'
                    }`}
                  >
                    {entry.severity}
                  </span>
                </td>
                <td className="py-3.5 pl-3 pr-6 text-right font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                  <div>{entry.ipAddress}</div>
                  <div>{entry.verificationHash}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
