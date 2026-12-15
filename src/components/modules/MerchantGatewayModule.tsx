import React, { useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Coffee,
  Copy,
  Download,
  RefreshCcw,
  RotateCcw,
  Store,
  Webhook,
} from 'lucide-react';
import { AssetSymbol, formatInr, toInr } from '../../lib/config';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

export function MerchantGatewayModule() {
  const {
    merchantProducts,
    merchantOrders,
    webhooks,
    subscriptions,
    addMerchantProduct,
    buyMerchantProduct,
    refundMerchantOrder,
    advanceSubscriptionDunning,
    addToast,
  } = useOnChainOneStore();

  const [prodName, setProdName] = useState('Monsoon Ginger Tea Tin');
  const [prodDesc, setProdDesc] = useState('250g Assam leaf + spice pouch');
  const [prodPrice, setProdPrice] = useState('320');
  const [prodAsset, setProdAsset] = useState<AssetSymbol>('tINR');
  const [buyingId, setBuyingId] = useState<string | null>(null);

  const widgetSnippet = `<script src="https://onchainone.test/embed.js"></script>\n<onchainone-checkout merchant="@chaishop.demo" asset="tINR" amount="180" network="base-sepolia-sim" />`;

  const settledInr = merchantOrders
    .filter((o) => o.status === 'Settled')
    .reduce((s, o) => s + toInr(o.asset, o.amount), 0);

  function exportSettlementReport() {
    const header = 'OrderID,Product,Buyer,Amount,Asset,INR_Equiv,Status,TxHash,Timestamp';
    const rows = merchantOrders.map((o) =>
      [o.id, `"${o.productName}"`, o.buyerHandle, o.amount, o.asset, Math.round(toInr(o.asset, o.amount)), o.status, o.txHash, `"${o.timestamp}"`].join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'onchainone-merchant-settlement.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Merchant Gateway & Live Demo Chai Shop</h1>
          <p className="text-xs text-amber-50 mt-1">
            Instant merchant checkout, embeddable HTML snippet, escrow refunds, webhook logs, and subscription dunning (Testnet).
          </p>
        </div>
        <button
          type="button"
          onClick={exportSettlementReport}
          className="h-10 rounded-xl bg-white text-orange-700 hover:bg-orange-50 px-4 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>Settlement Report CSV</span>
        </button>
      </div>

      {/* Merchant KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-amber-600">Settled Sales (INR)</div>
          <div className="font-mono text-xl font-bold mt-1">{formatInr(settledInr)}</div>
        </div>
        <div className="rounded-xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-teal-600">Orders Processed</div>
          <div className="font-mono text-xl font-bold mt-1">{merchantOrders.length}</div>
        </div>
        <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-indigo-600">Webhooks Delivered</div>
          <div className="font-mono text-xl font-bold mt-1">{webhooks.length} (200 OK)</div>
        </div>
        <div className="rounded-xl border border-violet-200 dark:border-violet-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-violet-600">Active Catalog SKUs</div>
          <div className="font-mono text-xl font-bold mt-1">{merchantProducts.length}</div>
        </div>
      </div>

      {/* Live Demo Chai Shop Storefront */}
      <div className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-teal-500/10 to-amber-500/10 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Coffee className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Live Storefront: Demo Chai Shop (@chaishop.demo)
            </h2>
          </div>
          <span className="text-xs font-mono text-teal-700 dark:text-teal-300 font-semibold">
            Gas: Sponsored · Zero Card MDR
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {merchantProducts.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                  {p.category}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">{p.name}</div>
                <p className="text-xs text-slate-500">{p.description}</p>
              </div>
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="font-mono text-base font-bold">
                  {p.price} {p.asset}{' '}
                  <span className="text-xs font-normal text-teal-600 dark:text-teal-400">
                    (≈ {formatInr(toInr(p.asset, p.price))})
                  </span>
                </div>
                <button
                  type="button"
                  disabled={buyingId === p.id}
                  onClick={async () => {
                    setBuyingId(p.id);
                    await buyMerchantProduct(p.id);
                    setBuyingId(null);
                  }}
                  className="w-full h-9 rounded-lg bg-gradient-to-r from-indigo-600 to-teal-600 hover:opacity-95 text-white text-xs font-semibold cursor-pointer"
                >
                  {buyingId === p.id ? 'Processing...' : 'Buy with OnChainOne'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Product + Embeddable Snippet */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Store className="h-4 w-4 text-indigo-500" />
            <span>Create Merchant Product / Checkout Link</span>
          </div>
          <input
            type="text"
            value={prodName}
            onChange={(e) => setProdName(e.target.value)}
            placeholder="Product name"
            className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
          />
          <input
            type="text"
            value={prodDesc}
            onChange={(e) => setProdDesc(e.target.value)}
            placeholder="Description"
            className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
          />
          <div className="flex gap-2">
            <input
              type="number"
              value={prodPrice}
              onChange={(e) => setProdPrice(e.target.value)}
              className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
            />
            <select
              value={prodAsset}
              onChange={(e) => setProdAsset(e.target.value as AssetSymbol)}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs font-semibold"
            >
              <option value="tINR">tINR</option>
              <option value="tUSD">tUSD</option>
              <option value="tAED">tAED</option>
            </select>
            <button
              type="button"
              onClick={() =>
                addMerchantProduct(prodName, prodDesc, parseFloat(prodPrice) || 100, prodAsset)
              }
              className="h-9 rounded-lg bg-indigo-600 text-white px-4 text-xs font-semibold cursor-pointer"
            >
              Add Product
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Code2 className="h-4 w-4 text-teal-500" />
              <span>Embeddable Checkout Widget</span>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(widgetSnippet);
                addToast('Copied embed snippet', 'success');
              }}
              className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </button>
          </div>
          <pre className="rounded-xl bg-slate-950 text-teal-300 p-3 text-[11px] font-mono overflow-x-auto">
            {widgetSnippet}
          </pre>
        </div>
      </div>

      {/* Orders + Webhooks + Subscriptions Dunning */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="text-sm font-bold">Merchant Orders & Escrow Refunds</div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {merchantOrders.map((o) => (
              <div key={o.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-semibold">{o.productName}</div>
                  <div className="text-slate-500 font-mono">
                    {o.id} · @{o.buyerHandle} · {o.amount} {o.asset} ({o.status})
                  </div>
                </div>
                {o.status === 'Settled' ? (
                  <button
                    type="button"
                    onClick={() => refundMerchantOrder(o.id)}
                    className="h-8 rounded-lg border border-amber-500/40 text-amber-700 dark:text-amber-300 px-2.5 font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Refund Escrow</span>
                  </button>
                ) : (
                  <span className="text-slate-400 font-semibold">Refunded</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold">
              <RefreshCcw className="h-4 w-4 text-indigo-500" />
              <span>Recurring Subscriptions & Dunning</span>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {subscriptions.map((sub) => (
                <div key={sub.id} className="py-2 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold">{sub.planName}</div>
                    <div className="font-mono text-slate-500">
                      @{sub.customerHandle} · {sub.amount} {sub.asset}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => advanceSubscriptionDunning(sub.id)}
                    className={`rounded-md border px-2.5 py-1 font-semibold cursor-pointer ${
                      sub.status === 'Active'
                        ? 'border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300'
                        : sub.status === 'Past Due'
                        ? 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                        : 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300'
                    }`}
                  >
                    {sub.status} (Cycle)
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Webhook className="h-4 w-4 text-teal-500" />
              <span>Simulated Webhook Delivery Log</span>
            </div>
            <div className="space-y-1.5">
              {webhooks.slice(0, 4).map((w) => (
                <div
                  key={w.id}
                  className="rounded-lg bg-slate-50 dark:bg-slate-950 px-3 py-2 flex items-center justify-between text-[11px] font-mono"
                >
                  <span>{w.event}</span>
                  <span className="text-teal-600 inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> {w.statusCode} · {w.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
