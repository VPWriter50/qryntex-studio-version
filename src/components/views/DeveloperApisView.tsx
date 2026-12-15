import { useState } from 'react';
import { Copy, Check, Plus, KeyRound, Send, Power } from 'lucide-react';
import { ApiKeyItem, NetworkMode, WebhookEndpoint } from '../../types/treasury';

interface DeveloperApisViewProps {
  networkMode: NetworkMode;
  apiKeys: ApiKeyItem[];
  webhooks: WebhookEndpoint[];
  onCreateApiKey: (key: ApiKeyItem) => void;
  onToggleApiKey: (id: string) => void;
  onTestWebhook: (id: string) => void;
}

export function DeveloperApisView({
  networkMode,
  apiKeys,
  webhooks,
  onCreateApiKey,
  onToggleApiKey,
  onTestWebhook,
}: DeveloperApisViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newLabel, setNewLabel] = useState('');
  const [newScope, setNewScope] = useState<ApiKeyItem['scope']>('Read & Write');
  const [webhookPingNotice, setWebhookPingNotice] = useState<string | null>(null);

  const handleCopy = (id: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1400);
  };

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    const prefixBase = networkMode === 'mainnet' ? 'mk_live_' : 'mk_test_';
    const randA = Math.random().toString(16).slice(2, 6);
    const randB = Math.random().toString(16).slice(2, 6);
    onCreateApiKey({
      id: `KEY-${Date.now()}`,
      label: newLabel.trim(),
      prefix: `${prefixBase}${randA}...${randB}`,
      scope: newScope,
      createdAt: new Date().toISOString().slice(0, 10),
      lastUsed: 'Never',
      requests24h: 0,
      active: true,
    });
    setNewLabel('');
  };

  const curlSnippet = `curl -X POST https://api.meridian-clearing.io/v1/payouts \\
  -H "Authorization: Bearer ${networkMode === 'mainnet' ? 'mk_live_98f2...' : 'mk_test_61c4...'}" \\
  -H "X-Meridian-Network: ${networkMode}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "recipient": "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
    "asset": "USDC",
    "rail": "${networkMode === 'mainnet' ? 'base' : 'base-sepolia'}",
    "amount": "25000.00"
  }'`;

  return (
    <div className="space-y-6">
      {/* API Keys */}
      <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <div>
            <h2 className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {networkMode === 'mainnet' ? 'Production API Keys' : 'Sandbox Testnet API Keys'}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Scoped bearer credentials with hardware-enforced velocity caps.
            </p>
          </div>

          <form onSubmit={handleCreateKey} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="New key label (e.g. ERP Worker)"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="h-9 w-52 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A] px-3 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
            />
            <select
              value={newScope}
              onChange={(e) => setNewScope(e.target.value as ApiKeyItem['scope'])}
              className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] px-2.5 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
            >
              <option value="Read Only">Read Only</option>
              <option value="Read & Write">Read &amp; Write</option>
              <option value="Treasury Signer">Treasury Signer</option>
            </select>
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] px-3.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Generate Key</span>
            </button>
          </form>
        </div>

        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
          {apiKeys.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <KeyRound className="h-4 w-4 text-[#4F46E5] dark:text-[#818CF8]" />
                  <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {item.label}
                  </span>
                  <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    · {item.scope}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  <span className="font-mono text-[#0F172A] dark:text-[#E2E8F0]">
                    {item.prefix}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.prefix)}
                    className="inline-flex items-center gap-1 text-[#4F46E5] dark:text-[#A5B4FC] hover:underline cursor-pointer"
                  >
                    {copiedId === item.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                  </button>
                  <span aria-hidden="true">·</span>
                  <span>Created {item.createdAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>Last used {item.lastUsed}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <div className="font-mono tabular-nums text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {item.requests24h.toLocaleString()} req / 24h
                  </div>
                  <div
                    className={`text-[11px] font-medium ${
                      item.active
                        ? 'text-[#16A34A] dark:text-emerald-400'
                        : 'text-[#94A3B8]'
                    }`}
                  >
                    {item.active ? 'Active' : 'Revoked'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleApiKey(item.id)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E8F0] dark:border-[#1E293B] px-2.5 text-xs font-medium text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] cursor-pointer"
                >
                  <Power className="h-3 w-3" />
                  <span>{item.active ? 'Revoke' : 'Restore'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Webhooks + Quickstart Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-7 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Webhook Event Endpoints
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                HMAC-SHA256 signed settlement and multi-sig event delivery.
              </p>
            </div>
            {webhookPingNotice && (
              <span className="text-xs font-mono text-[#16A34A] dark:text-emerald-400">
                {webhookPingNotice}
              </span>
            )}
          </div>

          <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
            {webhooks.map((wh) => (
              <div key={wh.id} className="py-4 first:pt-2 last:pb-0 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                      {wh.url}
                    </div>
                    <div className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      Events: <span className="font-mono">{wh.events.join(', ')}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onTestWebhook(wh.id);
                      setWebhookPingNotice(`HTTP 200 Delivered · 68ms`);
                      setTimeout(() => setWebhookPingNotice(null), 2500);
                    }}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E8F0] dark:border-[#1E293B] px-2.5 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:border-[#4F46E5] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-3 w-3" />
                    <span>Test Ping</span>
                  </button>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                  <span className="text-[#16A34A] dark:text-emerald-400">
                    {wh.successRate}% delivery
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{wh.lastDelivery}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="xl:col-span-5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#0F172A] text-[#E2E8F0] p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              Settlement API Quickstart
            </h3>
            <button
              type="button"
              onClick={() => handleCopy('curl-snippet', curlSnippet)}
              className="inline-flex items-center gap-1 text-xs text-[#A5B4FC] hover:text-white cursor-pointer"
            >
              {copiedId === 'curl-snippet' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedId === 'curl-snippet' ? 'Copied' : 'Copy cURL'}</span>
            </button>
          </div>
          <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-slate-300">
            <code>{curlSnippet}</code>
          </pre>
        </section>
      </div>
    </div>
  );
}
