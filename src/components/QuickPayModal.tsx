import { useState, useEffect } from 'react';
import { X, QrCode, Send, Smartphone, CreditCard, CheckCircle2, Copy, Check } from 'lucide-react';
import { formatUsd } from '../utils/formatters';

interface QuickPayModalProps {
  open: boolean;
  onClose: () => void;
  onExecuteQuickPay: (recipient: string, amountUsd: number, method: string) => void;
}

export function QuickPayModal({ open, onClose, onExecuteQuickPay }: QuickPayModalProps) {
  const [tab, setTab] = useState<'send' | 'receive' | 'onramp'>('send');
  const [recipient, setRecipient] = useState('@marcus.eth');
  const [amount, setAmount] = useState('250');
  const [rail, setRail] = useState<'USDC (Base)' | 'UPI Instant' | 'Card Express'>('USDC (Base)');
  const [copied, setCopied] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const numAmount = Math.max(0, parseFloat(amount) || 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!(numAmount > 0)) return;
    onExecuteQuickPay(
      tab === 'onramp' ? 'Self Treasury (On-Ramp)' : recipient,
      numAmount,
      tab === 'onramp' ? rail : 'Quick Pay P2P'
    );
    setSuccessMsg(
      tab === 'onramp'
        ? `On-ramped ${formatUsd(numAmount)} USDC via ${rail}`
        : `Sent ${formatUsd(numAmount)} instantly to ${recipient}`
    );
    setTimeout(() => {
      setSuccessMsg(null);
      onClose();
    }, 950);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-pay-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E7EB] dark:border-[#1E293B] px-6 py-4">
          <div className="flex items-center gap-2">
            <QrCode className="h-4 w-4 text-[#2563EB]" />
            <h2 id="quick-pay-title" className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Quick Pay &amp; Scan QR
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quick Pay modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] dark:hover:bg-[#1E293B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-6 pt-4">
          <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#F3F4F6] dark:bg-[#1E293B] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTab('send')}
              className={`rounded-md py-1.5 transition-colors cursor-pointer ${
                tab === 'send'
                  ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#2563EB] dark:text-[#60A5FA] shadow-xs'
                  : 'text-[#6B7280] dark:text-[#94A3B8]'
              }`}
            >
              Send P2P
            </button>
            <button
              type="button"
              onClick={() => setTab('receive')}
              className={`rounded-md py-1.5 transition-colors cursor-pointer ${
                tab === 'receive'
                  ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#2563EB] dark:text-[#60A5FA] shadow-xs'
                  : 'text-[#6B7280] dark:text-[#94A3B8]'
              }`}
            >
              Scan / My QR
            </button>
            <button
              type="button"
              onClick={() => setTab('onramp')}
              className={`rounded-md py-1.5 transition-colors cursor-pointer ${
                tab === 'onramp'
                  ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#2563EB] dark:text-[#60A5FA] shadow-xs'
                  : 'text-[#6B7280] dark:text-[#94A3B8]'
              }`}
            >
              UPI / Card
            </button>
          </div>
        </div>

        <div className="p-6">
          {successMsg && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-200 dark:border-emerald-500/30 bg-[#ECFDF5] dark:bg-emerald-500/10 px-3 py-2.5 text-xs font-medium text-[#059669] dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {tab === 'receive' ? (
            <div className="flex flex-col items-center text-center space-y-4">
              {/* Deterministic Geometric SVG QR */}
              <div className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-white p-4">
                <svg viewBox="0 0 120 120" className="h-36 w-36 text-[#0F172A]" aria-label="Receive QR Code">
                  <rect width="120" height="120" fill="#FFFFFF" />
                  <rect x="8" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="17" y="17" width="10" height="10" fill="currentColor" />
                  <rect x="84" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="93" y="17" width="10" height="10" fill="currentColor" />
                  <rect x="8" y="84" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="17" y="93" width="10" height="10" fill="currentColor" />
                  <path
                    d="M46 10h8v14h-8zM62 10h12v8H62zM46 34h20v8H46zM10 46h16v8H10zM34 46h12v14H34zM54 48h16v12H54zM78 46h12v16H78zM98 46h14v8H98zM46 68h18v8H46zM72 68h10v14H72zM90 66h22v10H90zM46 86h12v22H46zM66 90h16v8H66zM90 86h22v22H90v-10h12v-4H90z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div className="w-full space-y-2">
                <div className="text-xs font-medium text-[#6B7280] dark:text-[#94A3B8]">
                  Universal Pay Handle &amp; Multi-Chain Address
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#111827] px-3 py-2 text-xs font-mono text-[#0F172A] dark:text-[#F8FAFC]">
                  <span>meridian.pay/elena · 0x3b8D...4E81</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText('https://meridian.pay/elena');
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    }}
                    className="inline-flex items-center gap-1 text-[#2563EB] cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {tab === 'send' ? (
                <div>
                  <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1] mb-1">
                    Recipient Handle, ENS, UPI ID, or Wallet
                  </label>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#111827] px-3 text-sm text-[#0F172A] dark:text-[#F8FAFC]"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1] mb-1">
                    Fiat On-Ramp Method
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRail('UPI Instant')}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold cursor-pointer ${
                        rail === 'UPI Instant'
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]'
                          : 'border-[#E5E7EB] dark:border-[#1E293B] text-[#4B5563] dark:text-[#94A3B8]'
                      }`}
                    >
                      <Smartphone className="h-4 w-4" />
                      <span>UPI Instant</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRail('Card Express')}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold cursor-pointer ${
                        rail === 'Card Express'
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]'
                          : 'border-[#E5E7EB] dark:border-[#1E293B] text-[#4B5563] dark:text-[#94A3B8]'
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>Visa / Mastercard</span>
                    </button>
                  </div>
                </div>
              )}

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label className="font-medium text-[#374151] dark:text-[#CBD5E1]">
                    Amount (USD / USDC)
                  </label>
                  <span className="font-mono text-[#059669] dark:text-emerald-400">
                    Fee: {tab === 'onramp' ? (rail === 'UPI Instant' ? '$0.00' : '0.85%') : '$0.02'}
                  </span>
                </div>
                <input
                  type="number"
                  min="1"
                  step="any"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full h-11 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#111827] px-3 font-mono tabular-nums text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>
                  {tab === 'onramp'
                    ? `Mint ${formatUsd(numAmount)} USDC`
                    : `Send ${formatUsd(numAmount)} Instantly`}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
