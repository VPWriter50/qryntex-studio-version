import React, { useState } from 'react';
import {
  AlertCircle,
  CalendarClock,
  Camera,
  CheckCircle2,
  Copy,
  Link2,
  QrCode,
  Send,
  ShieldAlert,
  Split,
} from 'lucide-react';
import { AssetSymbol, formatDisplayFiat, toInr } from '../../lib/config';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';
import { AmountInput, AssetSelect } from '../ui/SharedPrimitives';

export function SendPayModule() {
  const {
    identity,
    balances,
    paymentLinks,
    scheduledPayments,
    allowlistHandles,
    displayCurrency,
    privacyPrefs,
    sendTransfer,
    createPaymentLink,
    createSplitBill,
    payPaymentLink,
    addScheduledPayment,
    addToast,
  } = useOnChainOneStore();

  const [toHandle, setToHandle] = useState('ananya.design');
  const [asset, setAsset] = useState<AssetSymbol>('tINR');
  const [amount, setAmount] = useState('250');
  const [memo, setMemo] = useState('Coffee & design sprint split');
  const [confirmStep, setConfirmStep] = useState(false);
  const [sending, setSending] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);

  // Custom Receive QR Parameters
  const [qrAmount, setQrAmount] = useState('450');
  const [qrAsset, setQrAsset] = useState<AssetSymbol>('tINR');
  const [qrMemo, setQrMemo] = useState('Design coffee split');

  // Shareable Payment Links
  const [linkTitle, setLinkTitle] = useState('Freelance UI Quick Deposit');
  const [linkAmount, setLinkAmount] = useState('120');
  const [linkAsset, setLinkAsset] = useState<AssetSymbol>('tUSD');

  // Group Split Bill
  const [splitTitle, setSplitTitle] = useState('Team Lunch & Coffee Split');
  const [splitTotal, setSplitTotal] = useState('1200');
  const [splitAsset, setSplitAsset] = useState<AssetSymbol>('tINR');
  const [splitHandles, setSplitHandles] = useState('ananya.design, rohan.dev, priya.qa');

  // Recurring & Scheduled
  const [schedTo, setSchedTo] = useState('family.aarav');
  const [schedAmount, setSchedAmount] = useState('1500');
  const [schedAsset, setSchedAsset] = useState<AssetSymbol>('tINR');
  const [schedCadence, setSchedCadence] = useState<'Weekly' | 'Monthly'>('Weekly');

  const numAmount = parseFloat(amount) || 0;
  const cleanHandle = toHandle.trim().replace(/^@/, '');
  const isKnownContact = allowlistHandles.includes(cleanHandle);

  const parsedSplitHandles = splitHandles
    .split(',')
    .map((h) => h.trim().replace(/^@/, ''))
    .filter(Boolean);
  const perPersonSplit =
    parsedSplitHandles.length > 0
      ? Number(((parseFloat(splitTotal) || 0) / parsedSplitHandles.length).toFixed(2))
      : 0;

  const customQrUri = `onchainone://pay/@${identity.username}?amount=${qrAmount || '0'}&asset=${qrAsset}&memo=${encodeURIComponent(qrMemo || 'Transfer')}`;

  async function handleConfirmSend() {
    setSending(true);
    const ok = await sendTransfer({
      to: cleanHandle,
      asset,
      amount: numAmount,
      memo,
    });
    setSending(false);
    if (ok) setConfirmStep(false);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-cyan-200 dark:border-cyan-900/50 bg-gradient-to-r from-cyan-600 via-indigo-600 to-violet-600 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-cyan-100 mb-1">
            PaymentRouterAndStreams · Gas: Sponsored · Mode: Non-Custodial Testnet
          </div>
          <h1 className="font-display text-2xl font-bold">Send, Receive, QR, Split Bills & Payment Links</h1>
          <p className="text-xs text-cyan-100 mt-1">
            Instant @username transfers, custom-amount QR URI, group split bills, and recurring schedules.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setScannerOpen((v) => !v)}
          className="h-10 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 px-4 text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Camera className="h-4 w-4" />
          <span>{scannerOpen ? 'Close Mock QR Scanner' : 'Open Camera QR Scanner (Mock)'}</span>
        </button>
      </div>

      {/* Visual Payment Pipeline Infographic */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { title: '1. @Username Resolution', detail: 'Resolves readable handles without raw hex copy-paste errors', border: 'border-cyan-200 dark:border-cyan-900/50 text-cyan-600 dark:text-cyan-400' },
          { title: '2. Safety & Limit Guard', detail: 'Screens allowlist, daily limit, and blocked demo addresses', border: 'border-indigo-200 dark:border-indigo-900/50 text-indigo-600 dark:text-indigo-400' },
          { title: '3. Sponsored Passkey Settle', detail: 'Pays zero gas and issues instant plain-language proof', border: 'border-teal-200 dark:border-teal-900/50 text-teal-600 dark:text-teal-400' },
        ].map((step) => (
          <div key={step.title} className={`rounded-xl border bg-white dark:bg-slate-900 p-4 space-y-1 ${step.border}`}>
            <div className="text-xs font-bold">{step.title}</div>
            <p className="text-xs text-slate-600 dark:text-slate-400">{step.detail}</p>
          </div>
        ))}
      </div>

      {scannerOpen && (
        <div className="rounded-2xl border border-indigo-300 dark:border-indigo-800 bg-slate-900 text-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-teal-400">Camera Preview Mock</div>
            <div className="text-sm font-bold">Point at any OnChainOne QR or pick a demo QR code:</div>
            <p className="text-xs text-slate-400">
              No camera hardware permission needed in test sandbox.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Scan @localstore.demo (₹180)', to: 'localstore.demo', amt: '180', sym: 'tINR' as const },
              { label: 'Scan @ananya.design (50 tUSD)', to: 'ananya.design', amt: '50', sym: 'tUSD' as const },
            ].map((qr) => (
              <button
                key={qr.label}
                type="button"
                onClick={() => {
                  setToHandle(qr.to);
                  setAmount(qr.amt);
                  setAsset(qr.sym);
                  setScannerOpen(false);
                  addToast(`Scanned QR for @${qr.to}`, 'success');
                }}
                className="h-9 rounded-lg bg-teal-600 hover:bg-teal-700 px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {qr.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Send by @Username or Address</h2>
            <span className="text-xs font-mono text-teal-600 dark:text-teal-400 font-semibold">
              Gas: Sponsored
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: '@ananya.design', val: 'ananya.design' },
              { label: '@localstore.demo', val: 'localstore.demo' },
              { label: '@dubai.sender', val: 'dubai.sender' },
              { label: 'Test Blocked Address', val: 'sanctioned.demo' },
            ].map((c) => (
              <button
                key={c.val}
                type="button"
                onClick={() => setToHandle(c.val)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-mono cursor-pointer ${
                  cleanHandle === c.val
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Recipient @username or 0x address
              </label>
              <input
                type="text"
                value={toHandle}
                onChange={(e) => setToHandle(e.target.value)}
                className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-sm"
              />
            </div>
            <AssetSelect label="Asset" value={asset} onChange={setAsset} />
          </div>

          <AmountInput
            value={amount}
            onChange={setAmount}
            asset={asset}
            maxAmount={balances[asset]}
          />

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Note / Memo (Plain-Language Receipt)
            </label>
            <input
              type="text"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm"
            />
          </div>

          {!isKnownContact && cleanHandle && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 flex items-start gap-2 text-xs text-amber-800 dark:text-amber-200">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                {privacyPrefs.strictAllowlistMode
                  ? `Strict Allowlist Guard is active: @${cleanHandle} must be added to your allowlist in Money Account → Limits before sending.`
                  : `First-time or non-allowlisted recipient @${cleanHandle}. Verify spelling before confirming.`}
              </span>
            </div>
          )}

          {!confirmStep ? (
            <button
              type="button"
              onClick={() => setConfirmStep(true)}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:opacity-95 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Review Transfer ({formatDisplayFiat(toInr(asset, numAmount), displayCurrency)})</span>
            </button>
          ) : (
            <div className="rounded-xl border border-indigo-300 dark:border-indigo-700 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-800 dark:text-indigo-200">
                <AlertCircle className="h-4 w-4" />
                <span>Safety Confirmation — Final Check</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Send{' '}
                <strong className="font-mono tabular-nums">
                  {numAmount} {asset} (≈ {formatDisplayFiat(toInr(asset, numAmount), displayCurrency)})
                </strong>{' '}
                to <strong className="font-mono">@{cleanHandle}</strong>. Test funds only;
                transfers cannot be reversed once settled on simulated chain.
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={sending}
                  onClick={handleConfirmSend}
                  className="flex-1 h-10 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {sending ? 'Signing with Passkey...' : 'Confirm & Sign Transfer'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmStep(false)}
                  className="h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Receive & Custom Amount QR</h2>
            <QrCode className="h-4 w-4 text-indigo-500" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <input
              type="number"
              value={qrAmount}
              onChange={(e) => setQrAmount(e.target.value)}
              placeholder="Amount"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 font-mono text-xs"
            />
            <select
              value={qrAsset}
              onChange={(e) => setQrAsset(e.target.value as AssetSymbol)}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold"
            >
              <option value="tINR">tINR</option>
              <option value="tUSD">tUSD</option>
              <option value="tAED">tAED</option>
            </select>
            <input
              type="text"
              value={qrMemo}
              onChange={(e) => setQrMemo(e.target.value)}
              placeholder="Memo"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs"
            />
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 flex flex-col items-center text-center space-y-3">
            <svg viewBox="0 0 120 120" className="w-36 h-36 rounded-lg bg-white p-2 border border-slate-200">
              <rect x="8" y="8" width="28" height="28" fill="#0F172A" />
              <rect x="14" y="14" width="16" height="16" fill="#FFFFFF" />
              <rect x="18" y="18" width="8" height="8" fill="#4F46E5" />
              <rect x="84" y="8" width="28" height="28" fill="#0F172A" />
              <rect x="90" y="14" width="16" height="16" fill="#FFFFFF" />
              <rect x="94" y="18" width="8" height="8" fill="#0D9488" />
              <rect x="8" y="84" width="28" height="28" fill="#0F172A" />
              <rect x="14" y="90" width="16" height="16" fill="#FFFFFF" />
              <rect x="18" y="94" width="8" height="8" fill="#4F46E5" />
              <rect x="46" y="14" width="10" height="10" fill="#0F172A" />
              <rect x="64" y="20" width="8" height="16" fill="#0F172A" />
              <rect x="46" y="46" width="28" height="28" fill="#4F46E5" rx="4" />
              <rect x="54" y="54" width="12" height="12" fill="#FFFFFF" rx="2" />
              <rect x="16" y="48" width="16" height="8" fill="#0F172A" />
              <rect x="84" y="52" width="24" height="8" fill="#0F172A" />
              <rect x="50" y="88" width="16" height="16" fill="#0F172A" />
              <rect x="76" y="84" width="28" height="28" fill="#0D9488" rx="3" />
            </svg>
            <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">
              @{identity.username} · {qrAmount || '0'} {qrAsset}
            </div>
            <div className="font-mono text-[10.5px] text-slate-500 break-all">
              {customQrUri}
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(customQrUri);
                addToast('Copied custom payment QR URI', 'success');
              }}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Request QR URI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Group Split Bill Builder */}
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-bold">
            <Split className="h-4 w-4 text-indigo-500" />
            <span>Group Split Bill Links</span>
          </div>
          <span className="font-mono tabular-nums text-xs font-semibold text-teal-600 dark:text-teal-400">
            {parsedSplitHandles.length} participants · {perPersonSplit} {splitAsset} each
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <input
            type="text"
            value={splitTitle}
            onChange={(e) => setSplitTitle(e.target.value)}
            placeholder="Split bill description"
            className="sm:col-span-4 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
          />
          <input
            type="number"
            value={splitTotal}
            onChange={(e) => setSplitTotal(e.target.value)}
            placeholder="Total amount"
            className="sm:col-span-2 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
          />
          <select
            value={splitAsset}
            onChange={(e) => setSplitAsset(e.target.value as AssetSymbol)}
            className="sm:col-span-2 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold"
          >
            <option value="tINR">tINR</option>
            <option value="tUSD">tUSD</option>
            <option value="tAED">tAED</option>
          </select>
          <input
            type="text"
            value={splitHandles}
            onChange={(e) => setSplitHandles(e.target.value)}
            placeholder="Comma-separated @handles"
            className="sm:col-span-4 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono text-xs"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Generates individual shareable payment links for each participant automatically.
          </span>
          <button
            type="button"
            onClick={() =>
              createSplitBill(splitTitle, parseFloat(splitTotal) || 100, splitAsset, parsedSplitHandles)
            }
            className="h-10 rounded-lg bg-gradient-to-r from-indigo-600 to-teal-600 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Dispatch {parsedSplitHandles.length} Split Links
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 text-base font-bold">
            <Link2 className="h-4 w-4 text-indigo-500" />
            <span>Shareable Payment Links</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              value={linkTitle}
              onChange={(e) => setLinkTitle(e.target.value)}
              placeholder="Link purpose"
              className="sm:col-span-2 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
            />
            <div className="flex gap-1">
              <input
                type="number"
                value={linkAmount}
                onChange={(e) => setLinkAmount(e.target.value)}
                className="w-20 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 font-mono text-xs"
              />
              <select
                value={linkAsset}
                onChange={(e) => setLinkAsset(e.target.value as AssetSymbol)}
                className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-1.5 text-xs font-semibold"
              >
                <option value="tUSD">tUSD</option>
                <option value="tINR">tINR</option>
                <option value="tAED">tAED</option>
              </select>
            </div>
          </div>
          <button
            type="button"
            onClick={() => createPaymentLink(linkTitle, parseFloat(linkAmount) || 50, linkAsset)}
            className="h-9 rounded-lg bg-indigo-600 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Create Payment Link
          </button>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {paymentLinks.map((pl) => (
              <div key={pl.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="font-semibold truncate">{pl.title}</div>
                  <div className="font-mono tabular-nums text-slate-500">
                    {pl.amount} {pl.asset} (≈ {formatDisplayFiat(toInr(pl.asset, pl.amount), displayCurrency)}) · @{pl.recipientHandle}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {pl.status === 'Active' ? (
                    <button
                      type="button"
                      onClick={() => payPaymentLink(pl.id)}
                      className="h-8 rounded-lg bg-teal-600 text-white px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Pay Link
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-teal-600 font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Paid
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 text-base font-bold">
            <CalendarClock className="h-4 w-4 text-teal-500" />
            <span>Recurring & Scheduled Payments</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <input
              type="text"
              value={schedTo}
              onChange={(e) => setSchedTo(e.target.value)}
              placeholder="@handle"
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs font-mono"
            />
            <input
              type="number"
              value={schedAmount}
              onChange={(e) => setSchedAmount(e.target.value)}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs font-mono"
            />
            <select
              value={schedAsset}
              onChange={(e) => setSchedAsset(e.target.value as AssetSymbol)}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold"
            >
              <option value="tINR">tINR</option>
              <option value="tUSD">tUSD</option>
              <option value="tAED">tAED</option>
            </select>
            <select
              value={schedCadence}
              onChange={(e) => setSchedCadence(e.target.value as 'Weekly' | 'Monthly')}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2 text-xs font-semibold"
            >
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>
          <button
            type="button"
            onClick={() =>
              addScheduledPayment(
                schedTo.replace(/^@/, ''),
                parseFloat(schedAmount) || 500,
                schedAsset,
                schedCadence
              )
            }
            className="h-9 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Schedule Smart-Account Pull
          </button>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {scheduledPayments.map((sp) => (
              <div key={sp.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-mono font-semibold">
                    @{sp.toHandle} · {sp.cadence}
                  </div>
                  <div className="text-slate-500">Next execution: {sp.nextRun}</div>
                </div>
                <div className="font-mono tabular-nums font-bold">
                  {sp.amount} {sp.asset}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
