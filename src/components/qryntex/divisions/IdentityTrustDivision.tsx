import { useState } from 'react';
import {
  ShieldCheck,
  KeyRound,
  AlertTriangle,
  Lock,
  Trash2,
  BookOpen,
  ChevronDown,
  Search,
  CheckCircle2,
} from 'lucide-react';
import {
  IdentitySubView,
  NetworkEnv,
  PreflightRequest,
  WalletAllowanceRecord,
} from '../../../types/qryntex';
import {
  CapabilityBadge,
  EmptyState,
  HonestBoundaryNotice,
  SectionHeader,
  TooltipHint,
} from '../DesignSystem';
import { AllowanceRiskInfographic } from '../Infographics';
import { truncateAddress } from '../../../utils/formatters';

interface IdentityTrustDivisionProps {
  subView: IdentitySubView;
  onChangeSubView: (view: IdentitySubView) => void;
  networkEnv: NetworkEnv;
  walletConnected: boolean;
  walletAddress: string;
  onToggleWallet: () => void;
  allowances: WalletAllowanceRecord[];
  onRevokeAllowance: (id: string) => void;
  onRequestPreflight: (req: PreflightRequest) => void;
  onClearLocalData: () => void;
  onOpenGuide: (guideId: string) => void;
}

export function IdentityTrustDivision({
  subView,
  onChangeSubView,
  networkEnv,
  walletConnected,
  walletAddress,
  onToggleWallet,
  allowances,
  onRevokeAllowance,
  onRequestPreflight,
  onClearLocalData,
  onOpenGuide,
}: IdentityTrustDivisionProps) {
  const [ackTerms, setAckTerms] = useState(true);
  const [ackTestnet, setAckTestnet] = useState(true);
  const [expandedTerm, setExpandedTerm] = useState<string | null>('stage');
  const [guideSearch, setGuideSearch] = useState('');
  const [clearedBanner, setClearedBanner] = useState(false);

  const handleRevoke = (item: WalletAllowanceRecord) => {
    if (item.network === 'Base Mainnet' || networkEnv === 'base-mainnet') {
      onRequestPreflight({
        title: 'Base Mainnet Revocation Blocked (Read-Only)',
        capability: 'READ ONLY',
        networkLabel: 'Base Mainnet (Read-Only)',
        summary:
          'Qryntex never submits write transactions on Base Mainnet. To revoke a live Mainnet approval, use your external wallet or a verified block explorer approval tool.',
        parameters: [
          { label: 'Spender Contract', value: truncateAddress(item.spenderContract) },
          { label: 'Token', value: item.tokenSymbol },
          { label: 'Current Allowance', value: item.allowanceAmount },
        ],
        estimatedCost: 'Blocked (Read-Only)',
        warnings: ['Switch to Base Sepolia to practice experimental testnet allowance revocation.'],
        confirmLabel: 'Understood',
        onConfirm: () => {},
      });
      return;
    }

    onRequestPreflight({
      title: 'Revoke Base Sepolia Token Allowance',
      capability: 'TESTNET',
      networkLabel: 'Base Sepolia Testnet (Experimental)',
      summary:
        'Sets the spender spending limit back to 0 on Base Sepolia so this contract can no longer transfer experimental tokens on your behalf.',
      parameters: [
        { label: 'Spender', value: item.spenderName },
        { label: 'Contract', value: truncateAddress(item.spenderContract) },
        { label: 'Token', value: item.tokenSymbol },
        { label: 'New Allowance', value: '0 (Revoked)' },
      ],
      estimatedCost: '~0.00008 Sepolia ETH (Testnet)',
      warnings: [
        'Revoking prevents future transfers by this spender without changing past transactions.',
        'Testnet approvals involve experimental tokens with no monetary value.',
      ],
      confirmLabel: 'Confirm Revoke on Base Sepolia',
      onConfirm: () => onRevokeAllowance(item.id),
    });
  };

  const faqEntries = [
    {
      q: 'Does Qryntex ever ask for my seed phrase or private key?',
      a: 'No. Never enter a 12/24-word recovery phrase, private key, or wallet password into Qryntex or any web form. Qryntex only uses public wallet address context.',
    },
    {
      q: 'What is the difference between Base Sepolia and Base Mainnet in Qryntex?',
      a: 'Base Sepolia is the supported experimental testnet write environment where you can test workflows safely. Base Mainnet is strictly read-only—you can inspect data, but Qryntex will never submit live Mainnet transactions.',
    },
    {
      q: 'Do QRYN test tokens or Community points have financial value?',
      a: 'No. QRYN-test tokens on Base Sepolia and simulated learning points stored in your browser have zero intended monetary value, and there are no promised airdrops or future token allocations.',
    },
    {
      q: 'How does Qryntex handle AI summaries vs evidence?',
      a: 'Every intelligence workspace separates primary Source-Backed Observations from AI-Synthesized Conclusions and tracks unresolved Open Questions separately.',
    },
    {
      q: 'Where is my Business DealFlow and Research Brief data saved?',
      a: 'Those workflows are labeled LOCAL and stored only in your browser state during this session. You can inspect or clear them anytime in the Privacy Centre.',
    },
  ].filter(
    (item) =>
      !guideSearch.trim() ||
      item.q.toLowerCase().includes(guideSearch.toLowerCase()) ||
      item.a.toLowerCase().includes(guideSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <SectionHeader
        title="04. Identity & Trust · Wallet Hygiene, Disclaimers & Privacy"
        description="Inspect token spending permissions with Approval Guard, review plain-language regulatory boundaries, manage local browser data, and consult the User Guide."
        capability={subView === 'trust-disclaimers' || subView === 'user-guide' ? 'LIVE' : 'TESTNET'}
        context="Never requests private keys or seed phrases"
        guideId="identity-trust"
        onOpenGuide={onOpenGuide}
      />

      <div className="flex flex-wrap gap-1.5 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-3">
        {[
          { id: 'overview', label: 'Identity & Wallet Context' },
          { id: 'permissions', label: 'Allowance & Approval Guard' },
          { id: 'security', label: 'Security Centre' },
          { id: 'trust-disclaimers', label: 'Trust & Disclaimers' },
          { id: 'privacy', label: 'Privacy Centre' },
          { id: 'user-guide', label: 'User Guide & FAQ' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubView(tab.id as IdentitySubView)}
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

      <HonestBoundaryNotice
        title="Wallet Safety Rule"
        body="Qryntex only displays public wallet context for Base Sepolia testing and Base Mainnet read-only inspection. It never asks for recovery phrases, private keys, or bank logins."
      />

      {subView === 'overview' && (
        <div className="space-y-6">
          <AllowanceRiskInfographic allowances={allowances} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-[#3B82F6]" />
                  <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    Connected Public Wallet Context
                  </h2>
                </div>
                <CapabilityBadge status="TESTNET" />
              </div>
              <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B] text-xs">
                <div className="flex justify-between py-2.5">
                  <span className="text-[#64748B]">Status</span>
                  <span className="font-semibold text-[#14B8A6]">
                    {walletConnected ? 'Public Address Connected' : 'Disconnected'}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#64748B]">Address</span>
                  <span className="font-mono font-semibold">
                    {walletConnected ? walletAddress : 'None'}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#64748B]">Active Boundary</span>
                  <span className="font-mono">
                    {networkEnv === 'base-sepolia' ? 'Base Sepolia (Write)' : 'Base Mainnet (Read-Only)'}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onToggleWallet}
                  className="h-9 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-4 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                >
                  {walletConnected ? 'Disconnect Public Context' : 'Connect Testnet Wallet Context'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeSubView('permissions')}
                  className="h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] px-4 text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  Inspect Allowances →
                </button>
              </div>
            </section>

            <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  QRYN Test-Token Disclosure
                </h2>
                <CapabilityBadge status="TESTNET" context="Zero Financial Value" />
              </div>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Experimental <strong>QRYN-test</strong> tokens exist solely for testing Qryntex workflows on Base Sepolia. Holding, minting, or transferring QRYN-test does not entitle any user to mainnet tokens, airdrops, equity, yield, or monetary compensation.
              </p>
              <button
                type="button"
                onClick={() => onChangeSubView('trust-disclaimers')}
                className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                Read Full Trust &amp; Disclaimer Centre →
              </button>
            </section>
          </div>
        </div>
      )}

      {subView === 'permissions' && (
        <div className="space-y-6">
          <AllowanceRiskInfographic allowances={allowances} />

          <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  Wallet Permission &amp; Allowance Inspector (Approval Guard)
                  <TooltipHint text="Token allowances grant external smart contracts permission to move tokens on your behalf. Unlimited approvals increase exposure if a contract is compromised." />
                </h2>
                <p className="text-xs text-[#64748B]">
                  Review active approvals and revoke risky Base Sepolia spending caps after preflight verification.
                </p>
              </div>
              <CapabilityBadge status="TESTNET" context="Base Sepolia Revoke Enabled" />
            </div>

            {allowances.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  title="No active spending allowances found"
                  explanation="All tracked Base Sepolia approvals have been revoked or cleared."
                />
              </div>
            ) : (
              <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
                {allowances.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                          {item.spenderName}
                        </span>
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            item.riskLevel === 'High'
                              ? 'text-red-600 dark:text-red-400'
                              : item.riskLevel === 'Elevated'
                              ? 'text-amber-700 dark:text-amber-300'
                              : 'text-teal-700 dark:text-teal-300'
                          }`}
                        >
                          · {item.riskLevel} Risk
                        </span>
                        <CapabilityBadge
                          status={item.network === 'Base Sepolia' ? 'TESTNET' : 'READ ONLY'}
                          context={item.network}
                        />
                      </div>
                      <div className="font-mono text-xs text-[#64748B]">
                        Contract: {item.spenderContract} · Token: {item.tokenSymbol} · Cap:{' '}
                        <strong className="text-[#0F172A] dark:text-[#F8FAFC]">
                          {item.allowanceAmount}
                        </strong>
                      </div>
                      <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{item.riskReason}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRevoke(item)}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                        item.network === 'Base Sepolia'
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'border border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B]'
                      }`}
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>
                        {item.network === 'Base Sepolia' ? 'Revoke Allowance' : 'Read-Only (Mainnet)'}
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {subView === 'security' && (
        <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#14B8A6]" />
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Security Centre &amp; Signing Hygiene Checklist
              </h2>
            </div>
            <CapabilityBadge status="RESEARCH" context="Educational Controls" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {[
              {
                title: '01. Verify Network Before Signing',
                desc: 'Confirm your wallet indicates Base Sepolia (Chain ID 84532) before approving any experimental interaction.',
              },
              {
                title: '02. Avoid Unlimited Spending Caps',
                desc: 'Use Approval Guard to replace infinite token allowances with exact transaction amounts.',
              },
              {
                title: '03. Separate Custody from Experimentation',
                desc: 'Never connect hardware or production treasury wallets to experimental preview environments.',
              },
              {
                title: '04. Audit Status Honesty',
                desc: 'Qryntex does not claim third-party smart-contract audits or security certifications.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] border border-[#E2E8F0] dark:border-[#1E293B] p-4 space-y-1"
              >
                <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{item.title}</div>
                <p className="text-[#64748B] dark:text-[#94A3B8]">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {subView === 'trust-disclaimers' && (
        <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            Plain-Language Trust &amp; Regulatory Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {[
              {
                id: 'stage',
                title: '01. Product Stage & Non-Custodial Boundary',
                summary:
                  'Qryntex is a preview & research interface. It is not a bank, custodian, licensed exchange, broker, or payment processor.',
                detail:
                  'No fiat funds are held, transmitted, or insured (no FDIC/SIPC coverage). All simulated payment models and business DealFlow records execute locally in browser state.',
              },
              {
                id: 'network',
                title: '02. Base Sepolia vs Base Mainnet Rules',
                summary:
                  'Base Sepolia is the only supported write testnet. Base Mainnet is strictly read-only.',
                detail:
                  'Testnet tokens (QRYN-test, USDC-test, Sepolia ETH) are experimental instruments with zero monetary value. Qryntex blocks transaction submission when Base Mainnet mode is active.',
              },
              {
                id: 'ai',
                title: '03. Data Freshness & AI Limitations',
                summary:
                  'Market feeds shown here are illustrative samples. AI summaries may omit context or lag behind on-chain events.',
                detail:
                  'Every intelligence brief explicitly separates Source-Backed Observations from AI Synthesis and unresolved Open Questions so users can verify primary documents directly.',
              },
              {
                id: 'tokens',
                title: '04. No Promised Tokens, Yields, or Airdrops',
                summary:
                  'Participation in Community campaigns or Testnet Lab workflows creates no entitlement to future tokens or financial value.',
                detail:
                  'Campaign completion badges and simulated learning points exist purely for structured self-guided education.',
              },
            ].map((block) => {
              const isOpen = expandedTerm === block.id;
              return (
                <div
                  key={block.id}
                  className="rounded-lg bg-[#F8FAFC] dark:bg-[#060911] border border-[#E2E8F0] dark:border-[#1E293B] p-4 space-y-2"
                >
                  <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {block.title}
                  </div>
                  <p className="text-[#334155] dark:text-[#CBD5E1]">{block.summary}</p>
                  <button
                    type="button"
                    onClick={() => setExpandedTerm(isOpen ? null : block.id)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2563EB] dark:text-[#60A5FA] cursor-pointer"
                  >
                    <span>{isOpen ? 'Hide Detailed Terms' : 'Read Detailed Terms'}</span>
                    <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <p className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B] text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
                      {block.detail}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2 space-y-2 text-xs">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={ackTerms}
                onChange={(e) => setAckTerms(e.target.checked)}
              />
              <span>
                I acknowledge Qryntex is not a regulated financial institution, exchange, custodian, or audited protocol.
              </span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={ackTestnet}
                onChange={(e) => setAckTestnet(e.target.checked)}
              />
              <span>
                I understand Base Sepolia assets and simulated points carry zero monetary value.
              </span>
            </label>
          </div>
        </section>
      )}

      {subView === 'privacy' && (
        <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-[#14B8A6]" />
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Privacy Centre &amp; Local Data Controls
              </h2>
            </div>
            <CapabilityBadge status="LOCAL" />
          </div>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            Qryntex stores your theme preference, watchlist, Business DealFlow drafts, Research Briefs, and Campaign completion flags solely inside your browser. No private keys, KYC documents, or personal banking credentials are collected.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClearLocalData();
                setClearedBanner(true);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 text-xs font-semibold text-red-600 dark:text-red-400 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset &amp; Clear Local Browser Records</span>
            </button>
            {clearedBanner && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#14B8A6]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Local session records reset to defaults.</span>
              </span>
            )}
          </div>
        </section>
      )}

      {subView === 'user-guide' && (
        <section className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#3B82F6]" />
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                Detailed User Guide, Glossary &amp; FAQ
              </h2>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={guideSearch}
                onChange={(e) => setGuideSearch(e.target.value)}
                placeholder="Search guide & FAQ..."
                className="w-full h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#060911] pl-8 pr-3 text-xs"
              />
            </div>
          </div>

          <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
            {faqEntries.map((item) => (
              <div key={item.q} className="py-4 space-y-1">
                <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {item.q}
                </div>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
