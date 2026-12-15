import React, { useState } from 'react';
import {
  Briefcase,
  Download,
  Gavel,
  Scale,
  Star,
} from 'lucide-react';
import { AssetSymbol, formatDisplayFiat, toInr } from '../../lib/config';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

export function FreelancerEscrowModule() {
  const {
    jobs,
    arbitratorStakedOco,
    balances,
    displayCurrency,
    createJob,
    fundMilestone,
    deliverMilestone,
    releaseMilestoneAction,
    openJobDispute,
    stakeArbitratorOco,
    voteOnDispute,
    rateFreelancer,
  } = useOnChainOneStore();

  const [title, setTitle] = useState('Landing Page Accessibility & Mobile QA');
  const [freelancerHandle, setFreelancerHandle] = useState('ananya.design');
  const [budget, setBudget] = useState('400');
  const [asset, setAsset] = useState<AssetSymbol>('tUSD');
  const [deliverableNotes, setDeliverableNotes] = useState<Record<string, string>>({});
  const [disputeReasons, setDisputeReasons] = useState<Record<string, string>>({});
  const [stakeAmt, setStakeAmt] = useState('100');

  const lockedInr = jobs.reduce(
    (s, j) =>
      s +
      j.milestones
        .filter((m) => m.status === 'Funded' || m.status === 'Delivered')
        .reduce((ms, m) => ms + toInr(j.asset, m.amount), 0),
    0
  );
  const releasedInr = jobs.reduce(
    (s, j) =>
      s +
      j.milestones
        .filter((m) => m.status === 'Released')
        .reduce((ms, m) => ms + toInr(j.asset, m.amount), 0),
    0
  );

  function exportProofOfIncomeCsv() {
    const headers = ['JobID', 'Title', 'Client', 'Freelancer', 'Asset', 'Budget', 'INR_Equiv', 'ReleasedMilestones'];
    const rows = jobs.map((j) => {
      const released = j.milestones.filter((m) => m.status === 'Released').reduce((s, m) => s + m.amount, 0);
      return [
        j.id,
        `"${j.title}"`,
        j.clientHandle,
        j.freelancerHandle,
        j.asset,
        j.budget,
        Math.round(toInr(j.asset, j.budget)),
        released,
      ].join(',');
    });
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'onchainone-freelancer-proof-of-income.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-gradient-to-r from-indigo-600 via-violet-600 to-teal-600 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-indigo-100 mb-1">
            MilestoneEscrowAndArbitration · Partial 50%/100% Release · OCO Staked Jury
          </div>
          <h1 className="font-display text-2xl font-bold">
            Freelancer Marketplace, Milestone Escrow & Arbitration
          </h1>
          <p className="text-xs text-indigo-100 mt-1">
            Lock funds in neutral milestone contracts, submit custom deliverable links, resolve disputes via staked OCO arbitrators, and export proof-of-income.
          </p>
        </div>
        <button
          type="button"
          onClick={exportProofOfIncomeCsv}
          className="h-10 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 px-4 text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>Export Proof-of-Income CSV</span>
        </button>
      </div>

      {/* Infographic Summary & Escrow Flow */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            1. Funds Locked in Escrow
          </div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1">
            {formatDisplayFiat(lockedInr, displayCurrency)}
          </div>
        </div>
        <div className="rounded-xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
            2. Released Freelancer Pay
          </div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1">
            {formatDisplayFiat(releasedInr, displayCurrency)}
          </div>
        </div>
        <div className="rounded-xl border border-violet-200 dark:border-violet-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-violet-600 dark:text-violet-400">
            3. Arbitrator OCO Stake
          </div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1">
            {arbitratorStakedOco.toLocaleString('en-IN')} OCO
          </div>
        </div>
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
            4. Active Escrow Contracts
          </div>
          <div className="font-mono tabular-nums text-xl font-bold mt-1">{jobs.length} Contracts</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Briefcase className="h-4 w-4 text-indigo-500" />
              <span>Post Escrow Job Contract</span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Job title"
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs"
            />
            <input
              type="text"
              value={freelancerHandle}
              onChange={(e) => setFreelancerHandle(e.target.value)}
              placeholder="Freelancer @handle"
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
            />
            <div className="flex gap-2">
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
              />
              <select
                value={asset}
                onChange={(e) => setAsset(e.target.value as AssetSymbol)}
                className="h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs font-semibold"
              >
                <option value="tUSD">tUSD</option>
                <option value="tINR">tINR</option>
                <option value="tAED">tAED</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() =>
                createJob(title, freelancerHandle.replace(/^@/, ''), parseFloat(budget) || 200, asset)
              }
              className="w-full h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Create 2-Milestone Escrow Job
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Scale className="h-4 w-4 text-teal-500" />
              <span>OCO Staked Arbitrator Jury</span>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 text-xs space-y-1">
              <div className="text-slate-500">Your Arbitrator Stake</div>
              <div className="font-mono tabular-nums text-xl font-bold text-indigo-600 dark:text-teal-400">
                {arbitratorStakedOco.toLocaleString('en-IN')} OCO
              </div>
              <div className="text-[11px] text-slate-500">
                Available wallet balance: {balances.OCO.toLocaleString('en-IN')} OCO
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                value={stakeAmt}
                onChange={(e) => setStakeAmt(e.target.value)}
                className="flex-1 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-xs font-mono"
              />
              <button
                type="button"
                onClick={() => stakeArbitratorOco(parseFloat(stakeAmt) || 0)}
                className="h-9 rounded-lg bg-teal-600 text-white px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Stake OCO
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
          {jobs.map((job) => {
            const releasedCount = job.milestones.filter((m) => m.status === 'Released').length;
            const progressPct = Math.round((releasedCount / Math.max(1, job.milestones.length)) * 100);
            return (
              <div
                key={job.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-base font-bold text-slate-900 dark:text-white">
                      {job.title}
                    </div>
                    <div className="text-xs text-slate-500">
                      Client: <span className="font-mono">@{job.clientHandle}</span> · Freelancer:{' '}
                      <span className="font-mono">@{job.freelancerHandle}</span> · Progress:{' '}
                      <span className="font-mono font-semibold text-teal-600 dark:text-teal-400">{progressPct}%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono tabular-nums text-sm font-bold">
                      {job.budget} {job.asset}
                    </div>
                    <div className="font-mono tabular-nums text-[11px] text-teal-600 dark:text-teal-400">
                      ≈ {formatDisplayFiat(toInr(job.asset, job.budget), displayCurrency)}
                    </div>
                  </div>
                </div>

                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-teal-500 rounded-full transition-all"
                    style={{ width: `${Math.max(5, progressPct)}%` }}
                  />
                </div>

                <div className="space-y-2.5">
                  {job.milestones.map((ms) => {
                    const noteKey = `${job.id}:${ms.id}`;
                    return (
                      <div
                        key={ms.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 space-y-2 text-xs"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {ms.title} — {ms.amount} {job.asset}
                            </div>
                            <div className="text-slate-500">
                              Status: <span className="font-semibold">{ms.status}</span>
                              {ms.deliverableNote ? ` · Note: ${ms.deliverableNote}` : ''}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {ms.status === 'Pending Fund' && (
                              <button
                                type="button"
                                onClick={() => fundMilestone(job.id, ms.id)}
                                className="h-8 rounded-lg bg-indigo-600 text-white px-2.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Fund Escrow
                              </button>
                            )}
                            {ms.status === 'Funded' && (
                              <button
                                type="button"
                                onClick={() =>
                                  deliverMilestone(
                                    job.id,
                                    ms.id,
                                    deliverableNotes[noteKey]?.trim() || 'Submitted final specs & PR bundle'
                                  )
                                }
                                className="h-8 rounded-lg border border-indigo-500 text-indigo-600 dark:text-indigo-300 px-2.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Mark Delivered
                              </button>
                            )}
                            {(ms.status === 'Funded' || ms.status === 'Delivered') && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => releaseMilestoneAction(job.id, ms.id, 50)}
                                  className="h-8 rounded-lg border border-teal-500 text-teal-600 dark:text-teal-300 px-2.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  Partial 50%
                                </button>
                                <button
                                  type="button"
                                  onClick={() => releaseMilestoneAction(job.id, ms.id, 100)}
                                  className="h-8 rounded-lg bg-teal-600 text-white px-2.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  Release 100%
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        {ms.status === 'Funded' && (
                          <input
                            type="text"
                            value={deliverableNotes[noteKey] ?? ''}
                            onChange={(e) =>
                              setDeliverableNotes((s) => ({ ...s, [noteKey]: e.target.value }))
                            }
                            placeholder="Optional deliverable link or commit note (e.g., figma.com/file/... or PR #42)"
                            className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-[11px]"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {job.dispute ? (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold flex items-center gap-1.5 text-amber-800 dark:text-amber-200">
                        <Gavel className="h-4 w-4" />
                        <span>Active Arbitration Panel Dispute</span>
                      </span>
                      <span className="font-mono tabular-nums">
                        Votes: Client {job.dispute.votesForClient} vs Freelancer{' '}
                        {job.dispute.votesForFreelancer}
                      </span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">Reason: {job.dispute.reason}</p>
                    {job.dispute.resolved ? (
                      <div className="font-semibold text-teal-700 dark:text-teal-300">
                        Ruling: {job.dispute.ruling}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => voteOnDispute(job.id, 'Client')}
                          className="h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Arbitrator Vote: Client
                        </button>
                        <button
                          type="button"
                          onClick={() => voteOnDispute(job.id, 'Freelancer')}
                          className="h-8 rounded-lg bg-indigo-600 text-white px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Arbitrator Vote: Freelancer
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500">Rate Attestation:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => rateFreelancer(job.id, star)}
                          className="cursor-pointer"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              (job.ratingGiven ?? 0) >= star
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300 dark:text-slate-600'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={disputeReasons[job.id] ?? ''}
                        onChange={(e) =>
                          setDisputeReasons((s) => ({ ...s, [job.id]: e.target.value }))
                        }
                        placeholder="Dispute reason (optional)"
                        className="h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          openJobDispute(
                            job.id,
                            disputeReasons[job.id] || 'Scope clarification requested by party'
                          )
                        }
                        className="h-8 rounded-lg border border-red-400/50 text-red-600 dark:text-red-400 px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Open Dispute
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
