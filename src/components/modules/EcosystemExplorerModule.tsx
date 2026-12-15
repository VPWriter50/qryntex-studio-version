import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Award,
  Blocks,
  CheckCircle2,
  Coins,
  Copy,
  Flame,
  SearchCode,
  ShieldCheck,
  Sparkles,
  Trophy,
  Vote,
} from 'lucide-react';
import { CORE_CONTRACTS, formatInr } from '../../lib/config';
import { CAMPAIGN_TRACKS, TRANSPARENCY_SERIES } from '../../lib/mock/seedData';
import { LedgerTx } from '../../types/onchainone';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

export function QuestsReferralsModule() {
  const {
    identity,
    quests,
    claimedTrackBadges,
    seasonPoints,
    referralCount,
    navigate,
    claimCampaignBadge,
    simulateReferralCompletion,
    addToast,
  } = useOnChainOneStore();

  const refUrl = `https://onchainone.test/?ref=${identity.username}`;
  const completedCount = quests.filter((q) => q.completed).length;
  const campaignPct = Math.min(
    100,
    Math.round(((completedCount + claimedTrackBadges.length) / (quests.length + CAMPAIGN_TRACKS.length)) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Genesis Testnet Campaign Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 p-6 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold">
              <Flame className="h-3.5 w-3.5 text-amber-300" />
              Season 1 · Genesis Testnet Campaign (Zero Financial Value)
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Genesis Testnet Campaign, Missions & Verified Referrals
            </h1>
            <p className="text-xs text-indigo-100 leading-relaxed">
              Complete interactive 4-track product missions across all 14 unrestricted global regions to earn Season Points and non-monetary Genesis Builder Badges.
            </p>
            <div className="pt-1 space-y-1">
              <div className="flex justify-between text-[11px] font-mono tabular-nums">
                <span>Campaign Completion</span>
                <span>{campaignPct}% ({claimedTrackBadges.length}/{CAMPAIGN_TRACKS.length} Track Badges Claimed)</span>
              </div>
              <div className="h-2 rounded-full bg-black/25 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-300 to-emerald-300 rounded-full" style={{ width: `${campaignPct}%` }} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-black/20 border border-white/15 px-5 py-4 text-right shrink-0">
            <div className="text-[11px] text-indigo-100 font-semibold">Your Season Points</div>
            <div className="font-mono tabular-nums text-3xl font-bold text-white">
              {seasonPoints.toLocaleString('en-IN')} <span className="text-sm font-normal text-amber-200">pts</span>
            </div>
            <div className="text-[11px] text-emerald-200 mt-0.5">
              {identity.badges.length} Badges Unlocked
            </div>
          </div>
        </div>
      </div>

      {/* 4-Track Genesis Campaign Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Sparkles className="h-4 w-4 text-indigo-500" />
            <span>4-Track Genesis Testnet Campaign</span>
          </div>
          <span className="text-xs text-slate-500 font-mono">14 Regions Eligible · No Restrictions</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAMPAIGN_TRACKS.map((track) => {
            const isClaimed = claimedTrackBadges.includes(track.id);
            return (
              <div
                key={track.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 flex flex-col justify-between"
                style={{ borderTopWidth: '3px', borderTopColor: track.color }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{track.title}</div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{track.summary}</p>
                    </div>
                    <span
                      className="rounded-lg px-2.5 py-1 text-[11px] font-mono font-bold text-white shrink-0"
                      style={{ backgroundColor: track.color }}
                    >
                      +{track.rewardPts} pts
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {track.steps.map((st, idx) => (
                      <div
                        key={st.label}
                        className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 px-3 py-2 text-xs"
                      >
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          {idx + 1}. {st.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => navigate(st.route)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Go & Test</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 truncate">
                    <Award className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                    {track.badgeName}
                  </span>
                  {isClaimed ? (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-teal-500/15 text-teal-700 dark:text-teal-300 px-3 py-1.5 text-[11px] font-bold whitespace-nowrap shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Badge Claimed
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => claimCampaignBadge(track.id, track.badgeName, track.rewardPts)}
                      className="h-8 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3 text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Claim Track Badge
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quests & Verified Referrals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Trophy className="h-4 w-4 text-amber-500" />
            <span>Action-Verified Testnet Quests ({completedCount}/{quests.length})</span>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {quests.map((q) => (
              <div key={q.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{q.title}</div>
                  <div className="text-slate-500">{q.description}</div>
                </div>
                {q.completed ? (
                  <span className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400 font-semibold whitespace-nowrap shrink-0">
                    <CheckCircle2 className="h-4 w-4" /> +{q.points} pts
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate(q.targetRoute)}
                    className="h-8 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Go (+{q.points})
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="text-sm font-bold text-slate-900 dark:text-white">Action-Verified Referral Link</div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 font-mono text-xs truncate">
              {refUrl}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(refUrl);
                  addToast('Copied referral link', 'success');
                }}
                className="flex-1 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" /> Copy Link
              </button>
              <button
                type="button"
                onClick={simulateReferralCompletion}
                className="flex-1 h-9 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                Sim Referral (+150)
              </button>
            </div>
            <div className="text-xs text-slate-500 font-mono tabular-nums">
              Verified referrals completed: {referralCount}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-teal-500" />
              <span>Anti-Bot Integrity Explainer</span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              Referrals only credit after the invitee passes Passkey verification (Human Score ≥ 70)
              and completes a real on-chain test action—filtering out automated sybil farms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TransparencyModule() {
  const latest = TRANSPARENCY_SERIES[TRANSPARENCY_SERIES.length - 1];
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-teal-600 p-6 text-white shadow-lg">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold mb-2">
          <ShieldCheck className="h-3.5 w-3.5" />
          Open Testnet Telemetry
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
          Public Transparency & Telemetry Dashboard (Testnet)
        </h1>
        <p className="text-xs text-cyan-100 mt-1">
          Simulated protocol health comparing raw wallets vs human-verified active users, daily tx count, and 30-day cohort retention.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Human-Verified Active', val: latest.verifiedUsers.toLocaleString('en-IN'), color: 'text-teal-600 dark:text-teal-400' },
          { label: 'Daily Sponsored Txs', val: latest.txCount.toLocaleString('en-IN'), color: 'text-indigo-600 dark:text-indigo-400' },
          { label: 'Daily Sim Volume', val: `₹${latest.volumeInrCr} Cr`, color: 'text-cyan-600 dark:text-cyan-400' },
          { label: '7-Day Verified Retention', val: '76%', color: 'text-emerald-600 dark:text-emerald-400' },
        ].map((k) => (
          <div key={k.label} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-[11px] text-slate-500">{k.label}</div>
            <div className={`font-mono tabular-nums text-xl font-bold mt-1 ${k.color}`}>{k.val}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="text-sm font-bold text-slate-900 dark:text-white">Daily Active Accounts: Raw vs Human-Verified</div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TRANSPARENCY_SERIES}>
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
                <Tooltip />
                <Area type="monotone" dataKey="rawUsers" stroke="#94A3B8" fill="#94A3B8" fillOpacity={0.15} />
                <Area type="monotone" dataKey="verifiedUsers" stroke="#0D9488" fill="#0D9488" fillOpacity={0.28} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="text-sm font-bold text-slate-900 dark:text-white">Daily Simulated Transactions (Sponsored Gas)</div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TRANSPARENCY_SERIES}>
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#64748B" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
                <Tooltip />
                <Bar dataKey="txCount" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="text-sm font-bold text-slate-900 dark:text-white">30-Day Testnet Retention Cohorts</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2 pr-4">Cohort</th>
                <th className="py-2 pr-4">Day 1</th>
                <th className="py-2 pr-4">Day 7</th>
                <th className="py-2 pr-4">Day 14</th>
                <th className="py-2">Day 30</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ['Nov Cohort (Verified)', '100%', '68%', '54%', '46%'],
                ['Dec Week 1 (Verified)', '100%', '72%', '59%', '—'],
                ['Dec Week 2 (Verified)', '100%', '76%', '—', '—'],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i} className="py-2.5 pr-4">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function OcoTokenModule() {
  const {
    balances,
    stakedOco,
    proposals,
    stakeOcoTokens,
    voteOnProposal,
  } = useOnChainOneStore();

  const [stakeAmt, setStakeAmt] = useState('200');
  const tier =
    stakedOco >= 1500
      ? 'Tier 3 · -8 bps DEX Discount + Arbitrator'
      : stakedOco >= 500
      ? 'Tier 2 · -4 bps DEX Discount + Arbitrator'
      : 'Tier 1 · Standard';

  const tierProgress = Math.min(100, Math.round((stakedOco / 1500) * 100));
  const ocoSplit = [
    { name: 'Staked OCO', value: stakedOco, color: '#10B981' },
    { name: 'Liquid OCO', value: balances.OCO, color: '#4F46E5' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 p-6 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold">
              <Coins className="h-3.5 w-3.5" />
              Utility & Governance Only · No Token Sale
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Native Utility Token: OCO (Testnet-Only · No Sale)
            </h1>
            <p className="text-xs text-emerald-100">
              Stablecoins (tUSD, tINR, tAED) are the payment currency; OCO powers DEX fee discounts, arbitrator staking, and governance voting.
            </p>
          </div>
          <span className="rounded-xl border border-amber-300/40 bg-amber-500/20 px-3.5 py-2 text-xs font-mono font-semibold text-amber-100 whitespace-nowrap shrink-0">
            Zero Value · No Token Sale
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Coins className="h-4 w-4 text-emerald-500" />
            <span>Staking & Fee-Discount Tier</span>
          </div>

          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ocoSplit} dataKey="value" nameKey="name" innerRadius={40} outerRadius={64} paddingAngle={4}>
                  {ocoSplit.map((s) => (
                    <Cell key={s.name} fill={s.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-4 space-y-2 font-mono">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Currently Staked</span>
              <span>Wallet: {balances.OCO.toLocaleString('en-IN')} OCO</span>
            </div>
            <div className="text-2xl font-bold tabular-nums text-indigo-600 dark:text-teal-400">
              {stakedOco.toLocaleString('en-IN')} OCO
            </div>
            <div className="text-xs text-teal-600 dark:text-teal-400 font-semibold">{tier}</div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full" style={{ width: `${tierProgress}%` }} />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Tier 1 (0)</span>
              <span>Tier 2 (500)</span>
              <span>Tier 3 (1,500)</span>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="number"
              value={stakeAmt}
              onChange={(e) => setStakeAmt(e.target.value)}
              className="flex-1 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 font-mono tabular-nums text-sm"
            />
            <button
              type="button"
              onClick={() => stakeOcoTokens(parseFloat(stakeAmt) || 0)}
              className="h-10 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Stake OCO
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Vote className="h-4 w-4 text-teal-500" />
            <span>Testnet Governance Proposals</span>
          </div>
          {proposals.map((p) => {
            const totalVotes = Math.max(1, p.votesFor + p.votesAgainst);
            const forPct = Math.round((p.votesFor / totalVotes) * 100);
            return (
              <div
                key={p.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3 text-xs"
              >
                <div className="font-bold text-sm text-slate-900 dark:text-white">
                  {p.id}: {p.title}
                </div>
                <p className="text-slate-500">{p.summary}</p>
                <div className="space-y-1">
                  <div className="h-2 rounded-full bg-rose-500/20 overflow-hidden">
                    <div className="h-full bg-teal-500 rounded-full" style={{ width: `${forPct}%` }} />
                  </div>
                  <div className="flex justify-between font-mono tabular-nums text-[11px] text-slate-500">
                    <span>For: {p.votesFor.toLocaleString('en-IN')} ({forPct}%)</span>
                    <span>Against: {p.votesAgainst.toLocaleString('en-IN')} ({100 - forPct}%)</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                  {p.userVoted ? (
                    <span className="text-teal-600 dark:text-teal-400 font-semibold">
                      ✓ Voted {p.userVoted} ({stakedOco} OCO weight)
                    </span>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => voteOnProposal(p.id, 'For')}
                        className="h-8 rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-3 font-semibold whitespace-nowrap cursor-pointer"
                      >
                        Vote For
                      </button>
                      <button
                        type="button"
                        onClick={() => voteOnProposal(p.id, 'Against')}
                        className="h-8 rounded-lg border border-slate-300 dark:border-slate-700 px-3 font-semibold whitespace-nowrap cursor-pointer"
                      >
                        Against
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MockExplorerModule({
  onOpenReceipt,
}: {
  onOpenReceipt: (tx: LedgerTx) => void;
}) {
  const { blocks, transactions, selectedExplorerTxHash } = useOnChainOneStore();
  const [query, setQuery] = useState(selectedExplorerTxHash ?? '');

  const filteredTxs = transactions.filter((t) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      t.txHash.toLowerCase().includes(q) ||
      t.from.toLowerCase().includes(q) ||
      t.to.toLowerCase().includes(q) ||
      t.title.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-900 to-cyan-800 p-6 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold">
              <Blocks className="h-3.5 w-3.5" />
              In-Browser Simulated Block Indexer
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Mock Block Explorer (Base Sepolia Simulated)
            </h1>
            <p className="text-xs text-slate-200">
              Inspect simulated blocks, tx hashes, Sponsored gas proofs, and the 8-layer Shared Core contract suite.
            </p>
          </div>
          <div className="relative w-full lg:w-80">
            <SearchCode className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by 0x tx hash, @handle, or title..."
              className="w-full h-10 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-300 pl-9 pr-3 text-xs font-mono focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Latest Block Height', val: `#${blocks[0]?.number ?? 19482315}`, accent: 'text-indigo-600 dark:text-indigo-400' },
          { label: 'Logged Testnet Txs', val: String(transactions.length), accent: 'text-cyan-600 dark:text-cyan-400' },
          { label: 'Sponsored Gas Txs', val: '100% Paymaster', accent: 'text-teal-600 dark:text-teal-400' },
          { label: 'Shared Core Layers', val: `${CORE_CONTRACTS.length} Contracts`, accent: 'text-violet-600 dark:text-violet-400' },
        ].map((k) => (
          <div key={k.label} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-[11px] text-slate-500">{k.label}</div>
            <div className={`font-mono tabular-nums text-lg font-bold mt-1 ${k.accent}`}>{k.val}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="text-sm font-bold text-slate-900 dark:text-white">Latest Simulated Blocks</div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {blocks.slice(0, 8).map((b) => (
              <div key={b.number} className="py-2.5 text-xs font-mono">
                <div className="flex justify-between font-bold">
                  <span className="text-slate-900 dark:text-white">Block #{b.number}</span>
                  <span className="text-teal-600 dark:text-teal-400">{b.txCount} tx</span>
                </div>
                <div className="text-[11px] text-slate-500 truncate">{b.hash}</div>
                <div className="text-[11px] text-slate-400">Gas: {b.gasUsed} · {b.timestamp}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Simulated Transactions ({filteredTxs.length})
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-96 overflow-y-auto">
            {filteredTxs.map((tx) => (
              <button
                key={tx.id}
                type="button"
                onClick={() => onOpenReceipt(tx)}
                className="w-full py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 px-2 rounded-lg text-xs cursor-pointer"
              >
                <div className="flex justify-between gap-2 font-semibold text-slate-900 dark:text-white">
                  <span className="truncate">{tx.title}</span>
                  <span className="font-mono tabular-nums shrink-0">
                    {tx.amount} {tx.asset} (≈ {formatInr(tx.inrEquivalent)})
                  </span>
                </div>
                <div className="font-mono text-[11px] text-slate-500 truncate">
                  {tx.txHash} · Block #{tx.blockNumber} · {tx.gasLabel}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 8-Layer Shared Core Contracts Registry */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="text-sm font-bold text-slate-900 dark:text-white">
          8-Layer Shared Core Contracts (OpenZeppelin Reference Architecture)
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2 pr-3">Layer</th>
                <th className="py-2 pr-3">Contract</th>
                <th className="py-2 pr-3">Simulated Address</th>
                <th className="py-2">Standard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {CORE_CONTRACTS.map((c) => (
                <tr key={c.address}>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">{c.layer}</td>
                  <td className="py-2.5 pr-3 font-mono">{c.name}</td>
                  <td className="py-2.5 pr-3 font-mono text-indigo-600 dark:text-teal-400">{c.address}</td>
                  <td className="py-2.5 text-slate-500">{c.standard}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
