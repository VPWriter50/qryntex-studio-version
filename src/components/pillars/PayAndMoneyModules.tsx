import { useState } from 'react';
import {
  QrCode,
  Copy,
  Check,
  Smartphone,
  CreditCard,
  Send,
  Store,
  CheckCircle2,
  ArrowRightLeft,
  Pause,
  Play,
  Plus,
} from 'lucide-react';
import {
  INITIAL_CURRENCY_WALLETS,
  INITIAL_SPLIT_BILLS,
  INITIAL_SUBSCRIPTIONS,
  REMITTANCE_PROVIDERS,
} from '../../data/superappData';
import {
  CurrencyWallet,
  ModuleId,
  SplitBillGroup,
  SubscriptionMandate,
} from '../../types/superapp';
import { formatUsd } from '../../utils/formatters';

interface PayAndMoneyModulesProps {
  activeModule: ModuleId;
  onNotifyActivity: (title: string, amountUsd: number) => void;
}

const CORRIDOR_RATES: Record<string, { code: string; symbol: string; midMarket: number }> = {
  'USD → INR': { code: 'INR', symbol: '₹', midMarket: 84.12 },
  'USD → EUR': { code: 'EUR', symbol: '€', midMarket: 0.926 },
  'USD → GBP': { code: 'GBP', symbol: '£', midMarket: 0.787 },
  'USD → BRL': { code: 'BRL', symbol: 'R$', midMarket: 5.82 },
};

export function PayAndMoneyModules({
  activeModule,
  onNotifyActivity,
}: PayAndMoneyModulesProps) {
  // 1. QR/Link P2P + On-Ramp state
  const [p2pMode, setP2pMode] = useState<'p2p' | 'upi' | 'card'>('p2p');
  const [p2pHandle, setP2pHandle] = useState('@sofia.base');
  const [p2pAmount, setP2pAmount] = useState('450');
  const [p2pMemo, setP2pMemo] = useState('Design & Audit Retainer');
  const [copiedLink, setCopiedLink] = useState(false);
  const [p2pToast, setP2pToast] = useState<string | null>(null);

  // 2. Merchant Checkout state
  const [merchantName, setMerchantName] = useState('Meridian Cloud Compute');
  const [checkoutAmount, setCheckoutAmount] = useState('1290');
  const [checkoutMethod, setCheckoutMethod] = useState<'usdc' | 'upi' | 'card'>('usdc');
  const [checkoutPaid, setCheckoutPaid] = useState(false);

  // 3. Global Remittance state
  const [remitSendUsd, setRemitSendUsd] = useState('10000');
  const [corridor, setCorridor] = useState('USD → INR');
  const [remitSentBanner, setRemitSentBanner] = useState<string | null>(null);

  // 4. Multi-Currency Wallets + FX Swap state
  const [wallets, setWallets] = useState<CurrencyWallet[]>(INITIAL_CURRENCY_WALLETS);
  const [swapFrom, setSwapFrom] = useState('USD');
  const [swapTo, setSwapTo] = useState('EUR');
  const [swapAmount, setSwapAmount] = useState('25000');

  // 5. Programmable Subscriptions state
  const [subscriptions, setSubscriptions] = useState<SubscriptionMandate[]>(INITIAL_SUBSCRIPTIONS);
  const [newSubVendor, setNewSubVendor] = useState('');
  const [newSubAmount, setNewSubAmount] = useState('490');

  // 6. Split Bills state
  const [splitGroups, setSplitGroups] = useState<SplitBillGroup[]>(INITIAL_SPLIT_BILLS);
  const [newSplitTitle, setNewSplitTitle] = useState('');
  const [newSplitTotal, setNewSplitTotal] = useState('');

  const showNotice = (msg: string) => {
    setP2pToast(msg);
    setTimeout(() => setP2pToast(null), 3000);
  };

  if (activeModule === 'qr-p2p-pay') {
    const amt = Math.max(0, parseFloat(p2pAmount) || 0);
    const payLink = `https://meridian.pay/req/${encodeURIComponent(p2pHandle)}?amt=${amt}`;
    return (
      <div className="space-y-6">
        {p2pToast && (
          <div className="flex items-center gap-2 rounded-xl border border-[#059669]/30 bg-[#ECFDF5] dark:bg-emerald-500/10 px-4 py-3 text-xs font-medium text-[#059669] dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{p2pToast}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Send / UPI & Card On-Ramp */}
          <section className="lg:col-span-7 rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                QR &amp; Link P2P Settlement with UPI / Card On-Ramp
              </h2>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
                Zero-fee wallet transfers or instant fiat-to-USDC funding via UPI and Visa/Mastercard.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#F3F4F6] dark:bg-[#1E293B] p-1 text-xs font-semibold">
              {[
                { id: 'p2p', label: 'P2P Instant', icon: Send },
                { id: 'upi', label: 'UPI On-Ramp', icon: Smartphone },
                { id: 'card', label: 'Card On-Ramp', icon: CreditCard },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setP2pMode(t.id as 'p2p' | 'upi' | 'card')}
                    className={`flex items-center justify-center gap-1.5 rounded-md py-2 transition-colors cursor-pointer ${
                      p2pMode === t.id
                        ? 'bg-[#FFFFFF] dark:bg-[#0F172A] text-[#2563EB] dark:text-[#60A5FA] shadow-xs'
                        : 'text-[#6B7280] dark:text-[#94A3B8]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1] mb-1">
                  {p2pMode === 'upi' ? 'UPI Virtual Payment Address' : p2pMode === 'card' ? 'Funding Destination Vault' : 'Recipient Handle / Wallet'}
                </label>
                <input
                  type="text"
                  value={p2pMode === 'upi' ? 'elena.treasury@okicici' : p2pHandle}
                  onChange={(e) => setP2pHandle(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-sm text-[#0F172A] dark:text-[#F8FAFC]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1] mb-1">
                  Amount (USD / USDC)
                </label>
                <input
                  type="number"
                  min="1"
                  value={p2pAmount}
                  onChange={(e) => setP2pAmount(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 font-mono tabular-nums text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1] mb-1">
                Payment Note
              </label>
              <input
                type="text"
                value={p2pMemo}
                onChange={(e) => setP2pMemo(e.target.value)}
                className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-sm text-[#0F172A] dark:text-[#F8FAFC]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#090D16] px-4 py-3 text-xs">
              <div className="space-y-0.5">
                <div className="text-[#6B7280] dark:text-[#94A3B8]">
                  Settlement Rail:{' '}
                  <strong className="text-[#0F172A] dark:text-[#F8FAFC]">
                    {p2pMode === 'upi' ? 'NPCI UPI → Base USDC Mint' : p2pMode === 'card' ? 'Visa Direct → USDC' : 'Base L2 Instant'}
                  </strong>
                </div>
                <div className="font-mono text-[#059669] dark:text-emerald-400">
                  On-Ramp Fee: {p2pMode === 'card' ? formatUsd(amt * 0.0085) : '$0.00 (Zero Fee)'} · ETA ~1.6s
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onNotifyActivity(
                    p2pMode === 'p2p' ? `P2P Transfer to ${p2pHandle}` : `${p2pMode.toUpperCase()} On-Ramp`,
                    amt
                  );
                  showNotice(
                    p2pMode === 'p2p'
                      ? `Settled ${formatUsd(amt)} USDC to ${p2pHandle}`
                      : `Minted ${formatUsd(amt)} USDC via ${p2pMode.toUpperCase()}`
                  );
                }}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-4 text-xs font-semibold text-white cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{p2pMode === 'p2p' ? 'Execute P2P Send' : 'Fund & Mint USDC'}</span>
              </button>
            </div>
          </section>

          {/* Right: Shareable Payment Link & QR */}
          <section className="lg:col-span-5 rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col items-center justify-between text-center space-y-4">
            <div className="w-full text-left">
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Dynamic Payment Request QR
              </h3>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
                Accepts USDC, UPI, or Card from any browser or wallet.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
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

            <div className="w-full space-y-2">
              <div className="font-mono tabular-nums text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {formatUsd(amt)}
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 py-2 text-xs font-mono text-[#4B5563] dark:text-[#CBD5E1]">
                <span className="truncate">{payLink}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(payLink);
                    setCopiedLink(true);
                    setTimeout(() => setCopiedLink(false), 1500);
                  }}
                  className="inline-flex items-center gap-1 text-[#2563EB] shrink-0 cursor-pointer"
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedLink ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (activeModule === 'merchant-checkout') {
    const amt = Math.max(0, parseFloat(checkoutAmount) || 0);
    const fee = checkoutMethod === 'usdc' ? amt * 0.004 : checkoutMethod === 'upi' ? 0 : amt * 0.024;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Store className="h-4 w-4 text-[#2563EB]" />
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Merchant Checkout Configurator
            </h2>
          </div>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
            Accept global stablecoins, UPI, and cards in one unified checkout session with T+0 USDC settlement.
          </p>

          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1] mb-1">
                Merchant Display Name
              </label>
              <input
                type="text"
                value={merchantName}
                onChange={(e) => {
                  setMerchantName(e.target.value);
                  setCheckoutPaid(false);
                }}
                className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-sm text-[#0F172A] dark:text-[#F8FAFC]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1] mb-1">
                Invoice Subtotal (USD)
              </label>
              <input
                type="number"
                value={checkoutAmount}
                onChange={(e) => {
                  setCheckoutAmount(e.target.value);
                  setCheckoutPaid(false);
                }}
                className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 font-mono tabular-nums text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
              />
            </div>

            <div className="rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#090D16] p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#6B7280] dark:text-[#94A3B8]">Merchant Processing Fee</span>
                <span className="font-mono tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatUsd(fee)} ({checkoutMethod === 'usdc' ? '0.40%' : checkoutMethod === 'upi' ? '0.00%' : '2.40%'})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280] dark:text-[#94A3B8]">Net Treasury Settlement</span>
                <span className="font-mono tabular-nums font-semibold text-[#059669] dark:text-emerald-400">
                  {formatUsd(Math.max(0, amt - fee))} USDC
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Live Hosted Checkout Preview */}
        <section className="lg:col-span-6 rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5E7EB] dark:border-[#1E293B] pb-3">
            <div>
              <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">Hosted Checkout Preview</div>
              <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {merchantName}
              </div>
            </div>
            <div className="font-mono tabular-nums text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {formatUsd(amt)}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
            {[
              { id: 'usdc', label: 'USDC (Base)' },
              { id: 'upi', label: 'UPI QR' },
              { id: 'card', label: 'Card / Apple Pay' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setCheckoutMethod(m.id as 'usdc' | 'upi' | 'card');
                  setCheckoutPaid(false);
                }}
                className={`rounded-lg border py-2.5 px-2 transition-colors cursor-pointer ${
                  checkoutMethod === m.id
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#93C5FD]'
                    : 'border-[#E5E7EB] dark:border-[#1E293B] text-[#4B5563] dark:text-[#94A3B8]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {checkoutPaid ? (
            <div className="flex items-center justify-between rounded-xl border border-[#059669]/30 bg-[#ECFDF5] dark:bg-emerald-500/10 p-4 text-xs text-[#059669] dark:text-emerald-400">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-4 w-4" />
                <span>Checkout Settled · Webhook HTTP 200 Dispatched</span>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutPaid(false)}
                className="underline font-medium cursor-pointer"
              >
                Reset
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setCheckoutPaid(true);
                onNotifyActivity(`Merchant Checkout (${merchantName})`, amt);
              }}
              className="h-11 w-full rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Simulate Customer Payment · {formatUsd(amt)}
            </button>
          )}
        </section>
      </div>
    );
  }

  if (activeModule === 'global-remittance') {
    const sendAmt = Math.max(0, parseFloat(remitSendUsd) || 0);
    const rateInfo = CORRIDOR_RATES[corridor] ?? CORRIDOR_RATES['USD → INR'];
    const quotes = REMITTANCE_PROVIDERS.map((q) => {
      const effectiveRate = rateInfo.midMarket * (1 - q.fxMarkupBps / 10000);
      const netSendUsd = Math.max(0, sendAmt - q.flatFeeUsd);
      const recipientGets = netSendUsd * effectiveRate;
      const totalCostUsd = q.flatFeeUsd + sendAmt * (q.fxMarkupBps / 10000);
      return { ...q, effectiveRate, recipientGets, totalCostUsd };
    });
    const swiftCost = quotes[quotes.length - 1]?.totalCostUsd ?? 0;
    const meridianCost = quotes[0]?.totalCostUsd ?? 0;
    const savingsVsSwift = Math.max(0, swiftCost - meridianCost);

    return (
      <div className="space-y-6">
        {remitSentBanner && (
          <div className="flex items-center gap-2 rounded-xl border border-[#059669]/30 bg-[#ECFDF5] dark:bg-emerald-500/10 px-4 py-3 text-xs font-medium text-[#059669] dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            <span>{remitSentBanner}</span>
          </div>
        )}

        <section className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Global Remittance Fee &amp; FX Comparator
              </h2>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
                Live mid-market comparison across stablecoin clearing rails, fintech corridors, and legacy SWIFT wires.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-[11px] font-medium text-[#6B7280] dark:text-[#94A3B8] mb-1">
                  Send Amount (USD)
                </label>
                <input
                  type="number"
                  min="10"
                  value={remitSendUsd}
                  onChange={(e) => setRemitSendUsd(e.target.value)}
                  className="h-10 w-40 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 font-mono tabular-nums text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#6B7280] dark:text-[#94A3B8] mb-1">
                  Corridor
                </label>
                <select
                  value={corridor}
                  onChange={(e) => setCorridor(e.target.value)}
                  className="h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  {Object.keys(CORRIDOR_RATES).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quotes.map((q) => (
              <div
                key={q.provider}
                className={`rounded-xl border p-5 flex flex-col justify-between space-y-4 ${
                  q.isMeridian
                    ? 'border-[#2563EB] bg-[#EFF6FF]/45 dark:bg-[#2563EB]/10'
                    : 'border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {q.provider}
                    </h3>
                    {q.isMeridian && (
                      <span className="rounded-full bg-[#ECFDF5] dark:bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-[#059669] dark:text-emerald-400">
                        Save {formatUsd(savingsVsSwift)}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-1">
                    {q.rail} · ETA {q.eta}
                  </div>
                </div>

                <div className="space-y-1.5 text-xs border-t border-[#E5E7EB] dark:border-[#1E293B] pt-3">
                  <div className="flex justify-between">
                    <span className="text-[#6B7280] dark:text-[#94A3B8]">Recipient Receives</span>
                    <span className="font-mono tabular-nums font-bold text-sm text-[#0F172A] dark:text-[#F8FAFC]">
                      {rateInfo.symbol}
                      {q.recipientGets.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7280] dark:text-[#94A3B8]">FX Markup + Flat Fee</span>
                    <span className="font-mono tabular-nums text-[#374151] dark:text-[#CBD5E1]">
                      {q.fxMarkupBps} bps + {formatUsd(q.flatFeeUsd)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7280] dark:text-[#94A3B8]">Total Hidden &amp; Explicit Cost</span>
                    <span className="font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {formatUsd(q.totalCostUsd)}
                    </span>
                  </div>
                </div>

                {q.isMeridian && (
                  <button
                    type="button"
                    onClick={() => {
                      onNotifyActivity(`Global Remittance (${corridor})`, sendAmt);
                      setRemitSentBanner(
                        `Dispatched ${formatUsd(sendAmt)} via Meridian Instant Rail (${rateInfo.symbol}${q.recipientGets.toLocaleString('en-US', { maximumFractionDigits: 2 })} delivered)`
                      );
                      setTimeout(() => setRemitSentBanner(null), 3500);
                    }}
                    className="h-10 w-full rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    Send via Meridian Instant Rail
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (activeModule === 'multi-currency-wallets') {
    const fromWallet = wallets.find((w) => w.code === swapFrom) ?? wallets[0];
    const toWallet = wallets.find((w) => w.code === swapTo) ?? wallets[1];
    const amtFrom = Math.max(0, parseFloat(swapAmount) || 0);
    const receivedTo = (amtFrom * fromWallet.usdRate) / toWallet.usdRate;

    const handleSwap = (e: React.FormEvent) => {
      e.preventDefault();
      if (swapFrom === swapTo || !(amtFrom > 0) || amtFrom > fromWallet.balance) return;
      setWallets((prev) =>
        prev.map((w) => {
          if (w.code === swapFrom) return { ...w, balance: w.balance - amtFrom };
          if (w.code === swapTo) return { ...w, balance: w.balance + receivedTo };
          return w;
        })
      );
      onNotifyActivity(`FX Swap ${swapFrom} → ${swapTo}`, amtFrom * fromWallet.usdRate);
    };

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {wallets.map((w) => (
            <div
              key={w.code}
              className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {w.name}
                </span>
                <span className="font-mono text-xs font-semibold text-[#059669] dark:text-emerald-400">
                  {w.apy}% APY
                </span>
              </div>
              <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {w.symbol}
                {w.balance.toLocaleString('en-US', { maximumFractionDigits: 2 })}
              </div>
              <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] font-mono truncate">
                ≈ {formatUsd(w.balance * w.usdRate)} · {w.ibanOrAddress}
              </div>
            </div>
          ))}
        </div>

        <section className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6">
          <div className="flex items-center gap-2 mb-4">
            <ArrowRightLeft className="h-4 w-4 text-[#2563EB]" />
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Zero-Spread Institutional FX Conversion
            </h2>
          </div>

          <form onSubmit={handleSwap} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-[#6B7280] dark:text-[#94A3B8] mb-1">
                Sell Currency
              </label>
              <select
                value={swapFrom}
                onChange={(e) => setSwapFrom(e.target.value)}
                className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]"
              >
                {wallets.map((w) => (
                  <option key={w.code} value={w.code}>
                    {w.code} ({w.tokenTicker})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-[#6B7280] dark:text-[#94A3B8] mb-1">
                Amount ({swapFrom})
              </label>
              <input
                type="number"
                min="1"
                value={swapAmount}
                onChange={(e) => setSwapAmount(e.target.value)}
                className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 font-mono tabular-nums text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-[#6B7280] dark:text-[#94A3B8] mb-1">
                Receive Currency
              </label>
              <select
                value={swapTo}
                onChange={(e) => setSwapTo(e.target.value)}
                className="w-full h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]"
              >
                {wallets.map((w) => (
                  <option key={w.code} value={w.code}>
                    {w.code} ({w.tokenTicker})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                disabled={swapFrom === swapTo || amtFrom > fromWallet.balance}
                className="h-10 w-full rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 text-xs font-semibold text-white cursor-pointer"
              >
                Convert → {toWallet.symbol}
                {receivedTo.toLocaleString('en-US', { maximumFractionDigits: 2 })}
              </button>
            </div>
          </form>
        </section>
      </div>
    );
  }

  if (activeModule === 'programmable-subscriptions') {
    const handleAddSub = (e: React.FormEvent) => {
      e.preventDefault();
      const amt = Math.max(1, parseFloat(newSubAmount) || 0);
      if (!newSubVendor.trim()) return;
      setSubscriptions((prev) => [
        {
          id: `SUB-${Date.now()}`,
          vendor: newSubVendor.trim(),
          plan: 'Programmable Allowance Mandate',
          amountUsd: amt,
          cadence: 'Monthly',
          asset: 'USDC',
          nextCharge: '2027-01-14',
          capUsd: Math.round(amt * 1.25),
          status: 'Active',
        },
        ...prev,
      ]);
      setNewSubVendor('');
    };

    return (
      <section className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 border-b border-[#E5E7EB] dark:border-[#1E293B]">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Programmable Subscriptions &amp; Spend Mandates
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
              Smart-contract enforced recurring vendor allowances with hard maximum caps.
            </p>
          </div>

          <form onSubmit={handleAddSub} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Vendor name"
              value={newSubVendor}
              onChange={(e) => setNewSubVendor(e.target.value)}
              className="h-9 w-44 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
            />
            <input
              type="number"
              placeholder="USD/mo"
              value={newSubAmount}
              onChange={(e) => setNewSubAmount(e.target.value)}
              className="h-9 w-28 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 font-mono tabular-nums text-xs text-[#0F172A] dark:text-[#F8FAFC]"
            />
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-3.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Mandate</span>
            </button>
          </form>
        </div>

        <div className="divide-y divide-[#E5E7EB] dark:divide-[#1E293B]">
          {subscriptions.map((sub) => (
            <div key={sub.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4">
              <div>
                <div className="font-semibold text-sm text-[#0F172A] dark:text-[#F8FAFC]">
                  {sub.vendor} <span className="text-xs font-normal text-[#6B7280]">· {sub.plan}</span>
                </div>
                <div className="mt-1 text-xs text-[#6B7280] dark:text-[#94A3B8] font-mono">
                  {sub.cadence} · Cap {formatUsd(sub.capUsd)} · Next charge {sub.nextCharge}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right font-mono tabular-nums">
                  <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {formatUsd(sub.amountUsd)}
                  </div>
                  <div className="text-[11px] text-[#6B7280]">{sub.asset}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSubscriptions((prev) =>
                      prev.map((s) =>
                        s.id === sub.id
                          ? { ...s, status: s.status === 'Active' ? 'Paused' : 'Active' }
                          : s
                      )
                    )
                  }
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E5E7EB] dark:border-[#1E293B] px-3 text-xs font-medium text-[#374151] dark:text-[#CBD5E1] cursor-pointer"
                >
                  {sub.status === 'Active' ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{sub.status === 'Active' ? 'Pause' : 'Resume'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // 6. Split Bills
  const handleCreateSplit = (e: React.FormEvent) => {
    e.preventDefault();
    const total = Math.max(10, parseFloat(newSplitTotal) || 0);
    if (!newSplitTitle.trim()) return;
    const share = Number((total / 3).toFixed(2));
    setSplitGroups((prev) => [
      {
        id: `SPL-${Date.now()}`,
        title: newSplitTitle.trim(),
        totalUsd: total,
        createdAt: new Date().toISOString().slice(0, 10),
        participants: [
          { name: 'Elena Vance (You)', handle: '@elena.mrd', shareUsd: share, settled: true },
          { name: 'Marcus Chen', handle: '@mchen.eth', shareUsd: share, settled: false },
          { name: 'Sofia Lindqvist', handle: '@sofia.base', shareUsd: share, settled: false },
        ],
      },
      ...prev,
    ]);
    setNewSplitTitle('');
    setNewSplitTotal('');
  };

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              Split Bills &amp; Group Expense Clearing
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
              Divide shared travel, cloud, or team expenses and settle shares in one click.
            </p>
          </div>
          <form onSubmit={handleCreateSplit} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Expense title"
              value={newSplitTitle}
              onChange={(e) => setNewSplitTitle(e.target.value)}
              className="h-9 w-48 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 text-xs text-[#0F172A] dark:text-[#F8FAFC]"
            />
            <input
              type="number"
              placeholder="Total USD"
              value={newSplitTotal}
              onChange={(e) => setNewSplitTotal(e.target.value)}
              className="h-9 w-28 rounded-lg border border-[#E5E7EB] dark:border-[#1E293B] bg-[#F9FAFB] dark:bg-[#0F172A] px-3 font-mono tabular-nums text-xs text-[#0F172A] dark:text-[#F8FAFC]"
            />
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-3.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create Split</span>
            </button>
          </form>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {splitGroups.map((group) => (
          <section
            key={group.id}
            className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-4"
          >
            <div className="flex items-start justify-between border-b border-[#E5E7EB] dark:border-[#1E293B] pb-3">
              <div>
                <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {group.title}
                </h3>
                <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
                  Created {group.createdAt} · {group.participants.length} participants
                </div>
              </div>
              <div className="font-mono tabular-nums text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {formatUsd(group.totalUsd)}
              </div>
            </div>

            <div className="space-y-2.5">
              {group.participants.map((p) => (
                <div key={p.handle} className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">{p.name}</span>{' '}
                    <span className="font-mono text-[#6B7280]">{p.handle}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {formatUsd(p.shareUsd)}
                    </span>
                    {p.settled ? (
                      <span className="text-[#059669] dark:text-emerald-400 font-semibold">
                        Settled
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSplitGroups((prev) =>
                            prev.map((g) =>
                              g.id === group.id
                                ? {
                                    ...g,
                                    participants: g.participants.map((part) =>
                                      part.handle === p.handle ? { ...part, settled: true } : part
                                    ),
                                  }
                                : g
                            )
                          );
                          onNotifyActivity(`Split Settled (${p.name})`, p.shareUsd);
                        }}
                        className="rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
                      >
                        Settle Share
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
